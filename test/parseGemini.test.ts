import { describe, expect, it } from 'vitest';

const fullSyntheticJson = JSON.stringify({
  document_type: 'carton_label',
  languages_detected: ['ja', 'en'],
  raw_text: 'ORDER: TEST-ORDER-001\n品番: TEST-PRODUCT-9',
  fields: {
    contract_number: { value: 'TEST-CONTRACT-001', confidence: 'high', raw_text: '契約 TEST-CONTRACT-001' },
    order_number: { value: 'TEST-ORDER-001', confidence: 'high', raw_text: 'ORDER: TEST-ORDER-001' },
    product_code: { value: 'TEST-PRODUCT-9', confidence: 'medium', raw_text: '品番: TEST-PRODUCT-9' },
    barcode: { value: null, confidence: null, raw_text: null },
    carton_number: { value: '1/2', confidence: 'low', raw_text: 'CARTON 1/2' },
    country_of_origin: { value: 'Japan', confidence: 'medium', raw_text: 'MADE IN JAPAN' },
    inspection_stamp: { value: null, confidence: null, raw_text: 'unreadable stamp' },
  },
  tables: {
    size_quantity: [
      { size: 'M', quantity: '12', raw_text: 'M 12' },
      { size: 'L', quantity: '8', raw_text: 'L 8' },
    ],
  },
  image_quality: 'clear synthetic test image',
  warnings: ['stamp unreadable'],
});

describe('TIP-002 parseGeminiOcrResponse', () => {
  it('AC-001 parses valid full OCR JSON to a schema-valid result', async () => {
    const { parseGeminiOcrResponse } = await import('../lib/parseGemini');
    const { OcrResultSchema } = await import('../lib/ocrSchema');

    const result = parseGeminiOcrResponse(fullSyntheticJson);

    expect(() => OcrResultSchema.parse(result)).not.toThrow();
    expect(result.document_type).toBe('carton_label');
    expect(result.languages_detected).toEqual(['ja', 'en']);
    expect(result.fields.order_number.value).toBe('TEST-ORDER-001');
    expect(result.fields.barcode.value).toBeNull();
    expect(result.tables.size_quantity).toHaveLength(2);
    expect(result.warnings).toContain('stamp unreadable');
  });

  it('AC-002 parses fenced JSON returned by Gemini', async () => {
    const { parseGeminiOcrResponse } = await import('../lib/parseGemini');

    const fenced = 'Here is the JSON:\n\n```json\n' + fullSyntheticJson + '\n```\n';
    const result = parseGeminiOcrResponse(fenced);

    expect(result.document_type).toBe('carton_label');
    expect(result.fields.contract_number.value).toBe('TEST-CONTRACT-001');
  });

  it('AC-002 parses a JSON object surrounded by non-JSON prose', async () => {
    const { parseGeminiOcrResponse } = await import('../lib/parseGemini');

    const result = parseGeminiOcrResponse('Synthetic preface\n' + fullSyntheticJson + '\nSynthetic suffix');

    expect(result.document_type).toBe('carton_label');
    expect(result.fields.product_code.value).toBe('TEST-PRODUCT-9');
  });

  it('AC-003 returns fallback with warning instead of throwing for malformed text', async () => {
    const { parseGeminiOcrResponse } = await import('../lib/parseGemini');
    const malformed = 'OCR says maybe label text but this is not JSON: { broken';

    const result = parseGeminiOcrResponse(malformed);

    expect(result.document_type).toBe('unknown');
    expect(result.raw_text).toBe(malformed);
    expect(result.fields.order_number.value).toBeNull();
    expect(result.warnings.join(' ')).toMatch(/Failed to parse Gemini JSON/i);
  });

  it('AC-004 normalizes partial JSON without inventing absent fields', async () => {
    const { parseGeminiOcrResponse } = await import('../lib/parseGemini');

    const result = parseGeminiOcrResponse(JSON.stringify({ raw_text: 'Only raw text from synthetic label' }));

    expect(result.document_type).toBe('unknown');
    expect(result.raw_text).toBe('Only raw text from synthetic label');
    expect(result.fields.contract_number.value).toBeNull();
    expect(result.fields.order_number.value).toBeNull();
    expect(result.fields.inspection_stamp.value).toBeNull();
    expect(result.tables.size_quantity).toEqual([]);
    expect(result.warnings.join(' ')).toMatch(/missing|normalized/i);
  });

  it('AC-004 schema validation failure falls back safely and preserves original model text', async () => {
    const { parseGeminiOcrResponse } = await import('../lib/parseGemini');
    const invalidSchema = JSON.stringify({ document_type: 'not_a_real_type', raw_text: 'synthetic raw text' });

    const result = parseGeminiOcrResponse(invalidSchema);

    expect(result.document_type).toBe('unknown');
    expect(result.raw_text).toBe(invalidSchema);
    expect(result.fields.product_code.value).toBeNull();
    expect(result.warnings.join(' ')).toMatch(/schema validation/i);
  });
});
