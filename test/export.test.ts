import { describe, expect, it } from 'vitest';
import type { OcrResult } from '../lib/ocrSchema';

async function loadExportHelpers() {
  return import('../lib/export');
}

function makeResult(overrides: Partial<OcrResult> = {}): OcrResult {
  return {
    document_type: 'carton_label',
    languages_detected: ['ja', 'en'],
    raw_text: '契約番号: CN-123\nProduct: Widget',
    fields: {
      contract_number: {
        value: 'CN-123',
        confidence: 'high',
        raw_text: '契約番号: CN-123',
      },
      order_number: {
        value: null,
        confidence: null,
        raw_text: null,
      },
      product_code: {
        value: 'SKU, "A-1"',
        confidence: 'medium',
        raw_text: 'SKU, "A-1"',
      },
      barcode: {
        value: '4901234567890',
        confidence: 'high',
        raw_text: '4901234567890',
      },
      carton_number: {
        value: 'CTN-01',
        confidence: 'medium',
        raw_text: 'Carton 01',
      },
      country_of_origin: {
        value: 'Japan',
        confidence: 'high',
        raw_text: 'Made in Japan',
      },
      inspection_stamp: {
        value: 'OK\nQC',
        confidence: 'low',
        raw_text: 'OK\nQC',
      },
    },
    tables: {
      size_quantity: [
        { size: 'M', quantity: '10', raw_text: 'M 10' },
        { size: 'L, Tall', quantity: null, raw_text: 'L, Tall' },
      ],
    },
    image_quality: 'slightly rotated but readable',
    warnings: ['order number unreadable', 'some glare near barcode'],
    ...overrides,
  };
}

describe('TIP-004 export helpers', () => {
  it('AC-001 creates parseable pretty JSON preserving all result data', async () => {
    const { toJsonExport } = await loadExportHelpers();
    const result = makeResult();
    const before = structuredClone(result);

    const output = toJsonExport(result);

    expect(output).toContain('\n  "document_type": "carton_label"');
    expect(JSON.parse(output)).toEqual(result);
    expect(result).toEqual(before);
  });

  it('AC-002 creates TXT containing raw text, warnings, fields, table, languages, and image quality', async () => {
    const { toTxtExport } = await loadExportHelpers();
    const output = toTxtExport(makeResult());

    expect(output).toContain('Document Type: carton_label');
    expect(output).toContain('Languages: ja, en');
    expect(output).toContain('Warnings:');
    expect(output).toContain('- order number unreadable');
    expect(output).toContain('contract_number: CN-123 (confidence: high)');
    expect(output).toContain('Size / Quantity Table:');
    expect(output).toContain('1. size=M | quantity=10 | raw_text=M 10');
    expect(output).toContain('Image Quality: slightly rotated but readable');
    expect(output).toContain('Raw Text:');
    expect(output).toContain('契約番号: CN-123');
  });

  it('AC-003 creates CSV with flattened nested fields and table rows', async () => {
    const { toCsvExport } = await loadExportHelpers();
    const output = toCsvExport(makeResult());
    const rows = output.split('\n');

    expect(rows[0]).toBe('field_path,value,confidence');
    expect(rows).toContain('document_type,carton_label,');
    expect(rows).toContain('fields.contract_number.value,CN-123,high');
    expect(rows).toContain('tables.size_quantity[0].size,M,');
    expect(rows).toContain('tables.size_quantity[0].quantity,10,');
    expect(rows).toContain('tables.size_quantity[1].quantity,,');
  });

  it('AC-004 escapes CSV commas, quotes, newlines, and renders null as empty cells', async () => {
    const { toCsvExport } = await loadExportHelpers();
    const output = toCsvExport(makeResult());

    expect(output).toContain('fields.product_code.value,"SKU, ""A-1""",medium');
    expect(output).toContain('fields.inspection_stamp.value,"OK\nQC",low');
    expect(output).toContain('tables.size_quantity[1].size,"L, Tall",');
    expect(output).toContain('fields.order_number.value,,');
  });

  it('AC-005 does not mutate the input result while exporting every format', async () => {
    const { toJsonExport, toTxtExport, toCsvExport } = await loadExportHelpers();
    const result = makeResult();
    const before = structuredClone(result);

    toJsonExport(result);
    toTxtExport(result);
    toCsvExport(result);

    expect(result).toEqual(before);
  });
});
