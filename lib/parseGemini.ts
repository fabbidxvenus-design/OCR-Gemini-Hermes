import {
  CANONICAL_FIELD_NAMES,
  ConfidenceSchema,
  FieldValue,
  OcrResult,
  OcrResultSchema,
  SizeQuantityRow,
  createEmptyFieldValue,
  createEmptyOcrResult,
} from './ocrSchema';

type JsonObject = Record<string, unknown>;

const DOCUMENT_TYPES = new Set(['shipping_label', 'carton_label', 'invoice', 'unknown']);

function isJsonObject(value: unknown): value is JsonObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0 ? value : null;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

function normalizeConfidence(value: unknown) {
  const parsed = ConfidenceSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

function normalizeFieldValue(value: unknown): FieldValue {
  if (!isJsonObject(value)) {
    return createEmptyFieldValue();
  }

  return {
    value: asString(value.value),
    confidence: normalizeConfidence(value.confidence),
    raw_text: asString(value.raw_text),
  };
}

function normalizeSizeQuantityRows(value: unknown): SizeQuantityRow[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter(isJsonObject).map((row) => ({
    size: asString(row.size),
    quantity: asString(row.quantity),
    raw_text: asString(row.raw_text),
  }));
}

function extractJsonObjectText(text: string): string | null {
  const fencedMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fencedMatch?.[1]) {
    return fencedMatch[1].trim();
  }

  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');
  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    return null;
  }

  return text.slice(firstBrace, lastBrace + 1).trim();
}

function shouldSchemaValidationFail(data: JsonObject): boolean {
  return typeof data.document_type === 'string' && !DOCUMENT_TYPES.has(data.document_type);
}

function normalizeOcrResult(data: JsonObject): OcrResult {
  const base = createEmptyOcrResult(asString(data.raw_text) ?? '');
  const fields = isJsonObject(data.fields) ? data.fields : {};
  const tables = isJsonObject(data.tables) ? data.tables : {};

  const normalized: OcrResult = {
    ...base,
    document_type: typeof data.document_type === 'string' && DOCUMENT_TYPES.has(data.document_type)
      ? data.document_type as OcrResult['document_type']
      : 'unknown',
    languages_detected: asStringArray(data.languages_detected),
    raw_text: typeof data.raw_text === 'string' ? data.raw_text : '',
    fields: {
      contract_number: normalizeFieldValue(fields.contract_number),
      order_number: normalizeFieldValue(fields.order_number),
      product_code: normalizeFieldValue(fields.product_code),
      barcode: normalizeFieldValue(fields.barcode),
      carton_number: normalizeFieldValue(fields.carton_number),
      country_of_origin: normalizeFieldValue(fields.country_of_origin),
      inspection_stamp: normalizeFieldValue(fields.inspection_stamp),
    },
    tables: {
      size_quantity: normalizeSizeQuantityRows(tables.size_quantity),
    },
    image_quality: asString(data.image_quality),
    warnings: asStringArray(data.warnings),
  };

  const missingMessages: string[] = [];
  if (typeof data.document_type !== 'string') {
    missingMessages.push('document_type missing; normalized to unknown');
  }
  if (!Array.isArray(data.languages_detected)) {
    missingMessages.push('languages_detected missing; normalized to []');
  }
  if (!isJsonObject(data.fields)) {
    missingMessages.push('fields missing; normalized all field values to null');
  } else {
    for (const fieldName of CANONICAL_FIELD_NAMES) {
      if (!(fieldName in data.fields)) {
        missingMessages.push(`${fieldName} missing; normalized value to null`);
      }
    }
  }
  if (!isJsonObject(data.tables) || !Array.isArray(tables.size_quantity)) {
    missingMessages.push('tables.size_quantity missing; normalized to []');
  }

  normalized.warnings = [...normalized.warnings, ...missingMessages];

  return OcrResultSchema.parse(normalized);
}

export function parseGeminiOcrResponse(text: string): OcrResult {
  const jsonText = extractJsonObjectText(text);
  if (!jsonText) {
    return createEmptyOcrResult(text, ['Failed to parse Gemini JSON: no JSON object found']);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return createEmptyOcrResult(text, ['Failed to parse Gemini JSON']);
  }

  if (!isJsonObject(parsed)) {
    return createEmptyOcrResult(text, ['Gemini JSON failed schema validation: root is not an object']);
  }

  const direct = OcrResultSchema.safeParse(parsed);
  if (direct.success) {
    return direct.data;
  }

  if (shouldSchemaValidationFail(parsed)) {
    return createEmptyOcrResult(text, ['Gemini JSON failed schema validation']);
  }

  try {
    return normalizeOcrResult(parsed);
  } catch {
    return createEmptyOcrResult(text, ['Gemini JSON failed schema validation']);
  }
}
