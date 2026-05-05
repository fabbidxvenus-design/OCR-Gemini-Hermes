import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const exists = (relativePath: string) => existsSync(path.join(root, relativePath));
const read = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');

describe('TIP-001 foundation', () => {
  it('AC-001 creates required Next.js foundation files at workspace root', () => {
    [
      'app/page.tsx',
      'app/layout.tsx',
      'app/globals.css',
      'app/api/ocr',
      'components',
      'lib',
      'test',
      'tsconfig.json',
      'next.config.ts',
      'tailwind.config.ts',
      'postcss.config.js',
    ].forEach((relativePath) => expect(exists(relativePath), `${relativePath} should exist`).toBe(true));
  });

  it('AC-002 exposes required package scripts', () => {
    const pkg = JSON.parse(read('package.json'));
    ['dev', 'build', 'start', 'lint', 'test'].forEach((script) => {
      expect(pkg.scripts?.[script], `script ${script} should exist`).toEqual(expect.any(String));
    });
  });

  it('AC-003 provides a safe Gemini env template', () => {
    const env = read('.env.example');
    expect(env).toContain('GEMINI_API_KEY=your_gemini_api_key_here');
    expect(env).toContain('GEMINI_MODEL=gemini-2.5-flash-lite');
    expect(env).not.toMatch(/AIza[0-9A-Za-z_-]{20,}/);
  });

  it('AC-004 ignores local secrets and build outputs', () => {
    const gitignore = read('.gitignore');
    ['.env', '.env.local', '.vercel', 'node_modules', '.next'].forEach((entry) => {
      expect(gitignore).toContain(entry);
    });
  });
});
