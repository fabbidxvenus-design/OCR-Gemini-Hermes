import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');
const exists = (relativePath: string) => existsSync(path.join(root, relativePath));

function makeFile(size: number, type: string, name = 'label.jpg'): File {
  return new File([new Uint8Array(size)], name, { type });
}

describe('TIP-005 mobile capture and preview UI', () => {
  it('AC-001 creates capture, preview, and status components wired into the page', () => {
    expect(exists('components/CapturePanel.tsx')).toBe(true);
    expect(exists('components/ImagePreview.tsx')).toBe(true);
    expect(exists('components/StatusBanner.tsx')).toBe(true);

    const page = read('app/page.tsx');
    expect(page).toContain('CapturePanel');
    expect(page).toContain('ImagePreview');
    expect(page).toContain('StatusBanner');
    expect(page).toContain("'use client'");
  });

  it('AC-001 exposes camera and upload file inputs with mobile-friendly image attributes', () => {
    const capturePanel = read('components/CapturePanel.tsx');

    expect(capturePanel).toContain('type="file"');
    expect(capturePanel).toContain('accept="image/*"');
    expect(capturePanel).toContain('capture="environment"');
    expect(capturePanel).toMatch(/Camera|Chụp|camera/i);
    expect(capturePanel).toMatch(/Upload|Tải|Thư viện|library/i);
  });

  it('AC-002 shows label capture guidance for mobile users', () => {
    const capturePanel = read('components/CapturePanel.tsx');

    expect(capturePanel).toMatch(/fill.*frame|lấp đầy khung|full frame/i);
    expect(capturePanel).toMatch(/white label|nhãn trắng/i);
    expect(capturePanel).toMatch(/avoid glare|tránh lóa/i);
    expect(capturePanel).toMatch(/parallel|song song/i);
    expect(capturePanel).toMatch(/barcode|mã vạch/i);
    expect(capturePanel).toMatch(/table|bảng/i);
  });

  it('AC-003 and AC-004 support selected image metadata plus remove or change actions', () => {
    const preview = read('components/ImagePreview.tsx');
    const page = read('app/page.tsx');

    expect(preview).toContain('<Image');
    expect(preview).toContain('file.name');
    expect(preview).toContain('formatFileSize');
    expect(preview).toContain('file.type');
    expect(preview).toMatch(/Remove|Xóa|Change|Đổi/i);
    expect(page).toContain('imageFile');
    expect(page).toContain('previewUrl');
    expect(page).toContain('setImageFile(null)');
    expect(page).toMatch(/disabled=\{[^}]*!imageFile/);
  });

  it('AC-005 validates unsupported and oversized files with safe guidance', async () => {
    const { MAX_IMAGE_BYTES, validateImageFile } = await import('../lib/image');

    expect(MAX_IMAGE_BYTES).toBe(8 * 1024 * 1024);
    expect(validateImageFile(makeFile(1024, 'application/pdf')).ok).toBe(false);
    expect(validateImageFile(makeFile(MAX_IMAGE_BYTES + 1, 'image/jpeg'))).toMatchObject({
      ok: true,
      warning: expect.stringMatching(/8MB|compress|crop/i),
    });
    expect(validateImageFile(makeFile(1024, 'image/png'))).toEqual({ ok: true, warning: null });
  });

  it('AC-005 and AC-006 show error states and revoke object URLs on change or unmount', () => {
    const page = read('app/page.tsx');
    const statusBanner = read('components/StatusBanner.tsx');

    expect(page).toContain('URL.createObjectURL');
    expect(page).toContain('URL.revokeObjectURL');
    expect(page).toMatch(/return \(\) =>/);
    expect(statusBanner).toContain('idle');
    expect(statusBanner).toContain('ready');
    expect(statusBanner).toContain('scanning');
    expect(statusBanner).toContain('success');
    expect(statusBanner).toContain('error');
    expect(statusBanner).toMatch(/8MB|compress|nén|smaller/i);
  });

  it('AC-007 does not add out-of-scope result tabs, export UI, database, auth, or client Gemini secrets', () => {
    const page = read('app/page.tsx');
    const capturePanel = read('components/CapturePanel.tsx');
    const combined = `${page}\n${capturePanel}`;

    expect(combined).not.toMatch(/GEMINI_API_KEY|AIza[0-9A-Za-z_-]{20,}/);
    expect(combined).not.toMatch(/Export JSON|Export CSV|Export TXT|Result tabs/i);
    expect(combined).not.toMatch(/sign in|login|database|admin/i);
  });
});
