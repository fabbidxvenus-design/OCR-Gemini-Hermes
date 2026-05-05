import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');
const exists = (relativePath: string) => existsSync(path.join(root, relativePath));

describe('TIP-007 Vercel deployment readiness docs', () => {
  it('AC-001 README documents overview, stack, model, and sample image path', () => {
    expect(exists('README.md')).toBe(true);
    const readme = read('README.md');

    expect(readme).toMatch(/OCR Label Scanner POC|OCR-Gemini-Hermes-Generate/i);
    expect(readme).toMatch(/Next\.js/i);
    expect(readme).toMatch(/TypeScript/i);
    expect(readme).toMatch(/Tailwind/i);
    expect(readme).toMatch(/Zod/i);
    expect(readme).toMatch(/Vitest/i);
    expect(readme).toContain('gemini-2.5-flash-lite');
    expect(readme).toContain('/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg');
  });

  it('AC-002 README includes local setup and env configuration flow', () => {
    const readme = read('README.md');

    expect(readme).toContain('npm install');
    expect(readme).toContain('cp .env.example .env.local');
    expect(readme).toContain('npm run dev');
    expect(readme).toContain('GEMINI_API_KEY');
    expect(readme).toContain('GEMINI_MODEL');
    expect(readme).toMatch(/\.env\.local/i);
  });

  it('AC-003 README includes lint, test, and build commands', () => {
    const readme = read('README.md');

    expect(readme).toContain('npm run lint');
    expect(readme).toContain('npm run test');
    expect(readme).toContain('npm run build');
  });

  it('AC-004 README explains Vercel deployment and phone testing without claiming deploy completed', () => {
    const readme = read('README.md');

    expect(readme).toMatch(/Vercel/i);
    expect(readme).toMatch(/Import|New Project/i);
    expect(readme).toMatch(/Environment Variables|env/i);
    expect(readme).toMatch(/GEMINI_API_KEY/i);
    expect(readme).toMatch(/phone|mobile|điện thoại/i);
    expect(readme).not.toMatch(/deployed successfully|deployment completed|already deployed/i);
  });

  it('AC-005 README documents security boundaries and runtime verification notes', () => {
    const readme = read('README.md');

    expect(readme).toMatch(/server-side|server side/i);
    expect(readme).toMatch(/do not expose|never expose|không expose/i);
    expect(readme).toMatch(/no direct.*Gemini.*client|client.*no direct.*Gemini|browser.*server route/i);
    expect(readme).toMatch(/no auth|no database|không auth|không database/i);
    expect(readme).toMatch(/Vercel.*runtime.*verify|runtime.*limit.*verify|verify.*runtime/i);
    expect(readme).not.toMatch(/AIza[0-9A-Za-z_-]{20,}/);
  });

  it('AC-006 .env.example uses placeholders and .gitignore excludes local/deploy artifacts', () => {
    const envExample = read('.env.example');
    const gitignore = read('.gitignore');

    expect(envExample).toContain('GEMINI_API_KEY=your_gemini_api_key_here');
    expect(envExample).toContain('GEMINI_MODEL=gemini-2.5-flash-lite');
    expect(envExample).not.toMatch(/AIza[0-9A-Za-z_-]{20,}/);

    ['.env', '.env.local', '.vercel', 'node_modules', '.next'].forEach((entry) => {
      expect(gitignore).toContain(entry);
    });
  });

  it('AC-007 does not add vercel.json for standard Next.js defaults', () => {
    expect(exists('vercel.json')).toBe(false);
  });
});
