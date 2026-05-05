import { describe, expect, it } from 'vitest';

describe('TIP-002 OCR schema and prompt', () => {
  it('AC-004 createEmptyOcrResult returns safe null defaults without hallucination', async () => {
    const { createEmptyOcrResult, OcrResultSchema } = await import('../lib/ocrSchema');

    const result = createEmptyOcrResult('original model text', ['synthetic warning']);

    expect(() => OcrResultSchema.parse(result)).not.toThrow();
    expect(result.document_type).toBe('unknown');
    expect(result.raw_text).toBe('original model text');
    expect(result.fields.contract_number.value).toBeNull();
    expect(result.fields.order_number.value).toBeNull();
    expect(result.fields.product_code.value).toBeNull();
    expect(result.fields.barcode.value).toBeNull();
    expect(result.fields.carton_number.value).toBeNull();
    expect(result.fields.country_of_origin.value).toBeNull();
    expect(result.fields.inspection_stamp.value).toBeNull();
    expect(result.tables.size_quantity).toEqual([]);
    expect(result.warnings).toContain('synthetic warning');
  });

  it('AC-005 buildOcrPrompt states JP/EN OCR, strict JSON, raw text, and null no-hallucination policy', async () => {
    const { buildOcrPrompt } = await import('../lib/ocrPrompt');

    const prompt = buildOcrPrompt();

    expect(prompt).toMatch(/Japanese|日本語/i);
    expect(prompt).toMatch(/English|Latin/i);
    expect(prompt).toMatch(/strict JSON|JSON only/i);
    expect(prompt).toMatch(/raw_text/i);
    expect(prompt).toMatch(/line breaks/i);
    expect(prompt).toMatch(/null/i);
    expect(prompt).toMatch(/missing|unreadable|uncertain/i);
    expect(prompt).toMatch(/never hallucinate|do not hallucinate/i);
    expect(prompt).toMatch(/size.*quantity|quantity.*size/i);
    expect(prompt).toMatch(/barcode/i);
  });
});
