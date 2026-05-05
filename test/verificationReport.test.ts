import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

function todayStamp() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}${mm}${dd}`;
}

describe('TIP-008 verification report', () => {
  it('AC-004 writes a dated verification report with required sections', () => {
    const reportPath = path.join(
      process.cwd(),
      'coding-packs',
      'reports',
      `verify-ocr-poc-${todayStamp()}.md`,
    );

    expect(fs.existsSync(reportPath)).toBe(true);

    const report = fs.readFileSync(reportPath, 'utf8');

    expect(report).toContain('## Environment Summary');
    expect(report).toContain('## Command Summary');
    expect(report).toContain('## Requirement Mapping');
    expect(report).toContain('REQ-001');
    expect(report).toContain('NFR-007');
    expect(report).toMatch(/Verdict: (PASS|PARTIAL|FAIL|BLOCKED)/);
  });
});
