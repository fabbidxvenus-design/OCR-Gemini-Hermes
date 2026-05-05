import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');
const exists = (relativePath: string) => existsSync(path.join(root, relativePath));

describe('TIP-006 result UI and export actions', () => {
  it('AC-001 creates result UI components and wires them into the page', () => {
    expect(exists('components/ResultTabs.tsx')).toBe(true);
    expect(exists('components/FieldCards.tsx')).toBe(true);
    expect(exists('components/ExportActions.tsx')).toBe(true);

    const page = read('app/page.tsx');
    expect(page).toContain('ResultTabs');
    expect(page).toContain('ExportActions');
    expect(page).toContain('OcrResult');
  });

  it('AC-001 posts selected image to /api/ocr with FormData and scanning state', () => {
    const page = read('app/page.tsx');

    expect(page).toContain('new FormData()');
    expect(page).toContain("formData.append('image', imageFile)");
    expect(page).toContain("fetch('/api/ocr'");
    expect(page).toContain("method: 'POST'");
    expect(page).toContain('setStatus(\'scanning\')');
    expect(page).not.toMatch(/generativelanguage|GEMINI_API_KEY|GoogleGenAI|callGemini/i);
  });

  it('AC-002 renders Fields, Raw Text, and JSON result tabs on success', () => {
    const resultTabs = read('components/ResultTabs.tsx');
    const page = read('app/page.tsx');

    expect(page).toContain('setResult(payload.result)');
    expect(page).toContain("setStatus('success')");
    expect(resultTabs).toContain('Fields');
    expect(resultTabs).toContain('Raw Text');
    expect(resultTabs).toContain('JSON');
    expect(resultTabs).toContain('FieldCards');
    expect(resultTabs).toContain('toJsonExport');
  });

  it('AC-003 FieldCards renders required OCR sections, placeholders, warnings, and low confidence marks', () => {
    const fieldCards = read('components/FieldCards.tsx');

    [
      'document_type',
      'languages_detected',
      'contract_number',
      'order_number',
      'product_code',
      'barcode',
      'carton_number',
      'country_of_origin',
      'inspection_stamp',
      'size_quantity',
      'image_quality',
      'warnings',
    ].forEach((marker) => expect(fieldCards).toContain(marker));

    expect(fieldCards).toMatch(/Not detected|—/);
    expect(fieldCards).toMatch(/confidence.*low|low.*confidence|text-amber|border-amber/i);
  });

  it('AC-004 ExportActions copies JSON and downloads JSON, TXT, and CSV helper outputs', () => {
    const exportActions = read('components/ExportActions.tsx');

    expect(exportActions).toContain('toJsonExport');
    expect(exportActions).toContain('toTxtExport');
    expect(exportActions).toContain('toCsvExport');
    expect(exportActions).toContain('navigator.clipboard.writeText');
    expect(exportActions).toContain('new Blob');
    expect(exportActions).toContain('URL.createObjectURL');
    expect(exportActions).toMatch(/ocr-result-.+\.json/);
    expect(exportActions).toMatch(/ocr-result-.+\.txt/);
    expect(exportActions).toMatch(/ocr-result-.+\.csv/);
  });

  it('AC-005 handles API, clipboard, and download errors clearly without console dumping results', () => {
    const page = read('app/page.tsx');
    const exportActions = read('components/ExportActions.tsx');

    expect(page).toContain('response.ok');
    expect(page).toContain('payload.ok');
    expect(page).toMatch(/catch(?: \(.*\))? \{/);
    expect(page).toMatch(/setError\(/);
    expect(exportActions).toMatch(/catch(?: \(.*\))? \{/);
    expect(exportActions).toMatch(/setMessage|setError/);
    expect(`${page}\n${exportActions}`).not.toMatch(/console\.log\(.*result|console\.debug\(.*result/i);
  });

  it('AC-006 keeps client scope safe: no direct Gemini, auth, database, or exposed key', () => {
    const combined = ['app/page.tsx', 'components/ResultTabs.tsx', 'components/FieldCards.tsx', 'components/ExportActions.tsx']
      .filter(exists)
      .map(read)
      .join('\n');

    expect(combined).not.toMatch(/GEMINI_API_KEY|AIza[0-9A-Za-z_-]{20,}/);
    expect(combined).not.toMatch(/generativelanguage|GoogleGenAI|callGemini/i);
    expect(combined).not.toMatch(/sign in|login|database|admin/i);
  });
});
