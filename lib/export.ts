import type { CanonicalFieldName, OcrResult, SizeQuantityRow } from './ocrSchema';
import { CANONICAL_FIELD_NAMES } from './ocrSchema';

function formatNullable(value: string | null): string {
  return value ?? '';
}

function formatList(values: string[]): string {
  return values.length > 0 ? values.join(', ') : 'None detected';
}

function formatConfidence(confidence: string | null): string {
  return confidence ?? 'unknown';
}

function formatFieldLine(result: OcrResult, fieldName: CanonicalFieldName): string {
  const field = result.fields[fieldName];
  const value = formatNullable(field.value) || 'null';
  return `${fieldName}: ${value} (confidence: ${formatConfidence(field.confidence)})`;
}

function formatTableRow(row: SizeQuantityRow, index: number): string {
  return `${index + 1}. size=${formatNullable(row.size) || 'null'} | quantity=${
    formatNullable(row.quantity) || 'null'
  } | raw_text=${formatNullable(row.raw_text) || 'null'}`;
}

function csvCell(value: string | null): string {
  const text = value ?? '';
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function csvRow(fieldPath: string, value: string | null, confidence: string | null = null): string {
  return [csvCell(fieldPath), csvCell(value), csvCell(confidence)].join(',');
}

export function toJsonExport(result: OcrResult): string {
  return JSON.stringify(result, null, 2);
}

export function toTxtExport(result: OcrResult): string {
  const lines: string[] = [
    'OCR Export',
    '==========',
    '',
    `Document Type: ${result.document_type}`,
    `Languages: ${formatList(result.languages_detected)}`,
    `Image Quality: ${formatNullable(result.image_quality) || 'null'}`,
    '',
    'Warnings:',
  ];

  if (result.warnings.length === 0) {
    lines.push('- None');
  } else {
    lines.push(...result.warnings.map((warning) => `- ${warning}`));
  }

  lines.push('', 'Key Fields:');
  lines.push(...CANONICAL_FIELD_NAMES.map((fieldName) => formatFieldLine(result, fieldName)));

  lines.push('', 'Size / Quantity Table:');
  if (result.tables.size_quantity.length === 0) {
    lines.push('- None');
  } else {
    lines.push(...result.tables.size_quantity.map((row, index) => formatTableRow(row, index)));
  }

  lines.push('', 'Raw Text:', result.raw_text || '');

  return lines.join('\n');
}

export function toCsvExport(result: OcrResult): string {
  const rows: string[] = ['field_path,value,confidence'];

  rows.push(csvRow('document_type', result.document_type));
  rows.push(csvRow('languages_detected', result.languages_detected.join('; ')));
  rows.push(csvRow('image_quality', result.image_quality));

  for (const fieldName of CANONICAL_FIELD_NAMES) {
    const field = result.fields[fieldName];
    rows.push(csvRow(`fields.${fieldName}.value`, field.value, field.confidence));
    rows.push(csvRow(`fields.${fieldName}.raw_text`, field.raw_text, field.confidence));
  }

  result.tables.size_quantity.forEach((row, index) => {
    const prefix = `tables.size_quantity[${index}]`;
    rows.push(csvRow(`${prefix}.size`, row.size));
    rows.push(csvRow(`${prefix}.quantity`, row.quantity));
    rows.push(csvRow(`${prefix}.raw_text`, row.raw_text));
  });

  result.warnings.forEach((warning, index) => {
    rows.push(csvRow(`warnings[${index}]`, warning));
  });

  rows.push(csvRow('raw_text', result.raw_text));

  return rows.join('\n');
}
