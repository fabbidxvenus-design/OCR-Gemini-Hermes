import { z } from 'zod';

export const ConfidenceSchema = z.enum(['high', 'medium', 'low']).nullable();

export const FieldValueSchema = z.object({
  value: z.string().min(1).nullable(),
  confidence: ConfidenceSchema,
  raw_text: z.string().min(1).nullable(),
});

export const SizeQuantityRowSchema = z.object({
  size: z.string().min(1).nullable(),
  quantity: z.string().min(1).nullable(),
  raw_text: z.string().min(1).nullable(),
});

export const OcrResultSchema = z.object({
  document_type: z.enum(['shipping_label', 'carton_label', 'invoice', 'unknown']),
  languages_detected: z.array(z.string()),
  raw_text: z.string(),
  fields: z.object({
    contract_number: FieldValueSchema,
    order_number: FieldValueSchema,
    product_code: FieldValueSchema,
    barcode: FieldValueSchema,
    carton_number: FieldValueSchema,
    country_of_origin: FieldValueSchema,
    inspection_stamp: FieldValueSchema,
  }),
  tables: z.object({
    size_quantity: z.array(SizeQuantityRowSchema),
  }),
  image_quality: z.string().nullable(),
  warnings: z.array(z.string()),
});

export type Confidence = z.infer<typeof ConfidenceSchema>;
export type FieldValue = z.infer<typeof FieldValueSchema>;
export type OcrResult = z.infer<typeof OcrResultSchema>;
export type SizeQuantityRow = z.infer<typeof SizeQuantityRowSchema>;

export const CANONICAL_FIELD_NAMES = [
  'contract_number',
  'order_number',
  'product_code',
  'barcode',
  'carton_number',
  'country_of_origin',
  'inspection_stamp',
] as const;

export type CanonicalFieldName = (typeof CANONICAL_FIELD_NAMES)[number];

export function createEmptyFieldValue(rawText: string | null = null): FieldValue {
  return {
    value: null,
    confidence: null,
    raw_text: rawText,
  };
}

export function createEmptyOcrResult(rawText = '', warnings: string[] = []): OcrResult {
  return {
    document_type: 'unknown',
    languages_detected: [],
    raw_text: rawText,
    fields: {
      contract_number: createEmptyFieldValue(),
      order_number: createEmptyFieldValue(),
      product_code: createEmptyFieldValue(),
      barcode: createEmptyFieldValue(),
      carton_number: createEmptyFieldValue(),
      country_of_origin: createEmptyFieldValue(),
      inspection_stamp: createEmptyFieldValue(),
    },
    tables: {
      size_quantity: [],
    },
    image_quality: null,
    warnings,
  };
}
