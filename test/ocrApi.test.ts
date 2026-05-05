import { describe, expect, it, vi } from 'vitest';

const makeImageFile = (size: number, type = 'image/jpeg') => {
  const bytes = new Uint8Array(size).fill(1);
  return new File([bytes], 'synthetic-label.jpg', { type });
};

const makeFormRequest = (file?: File | string) => {
  const formData = new FormData();
  if (file !== undefined) {
    formData.set('image', file);
  }
  return new Request('http://localhost/api/ocr', {
    method: 'POST',
    body: formData,
  });
};

const readJson = async (response: Response) => JSON.parse(await response.text());

describe('TIP-003 OCR API handler', () => {
  it('AC-001 returns MISSING_API_KEY and does not call Gemini when key is absent', async () => {
    const { handleOcrRequest } = await import('../lib/ocrApi');
    const ocrImage = vi.fn();

    const response = await handleOcrRequest(makeFormRequest(makeImageFile(16)), {
      apiKey: '',
      model: 'gemini-2.5-flash-lite',
      ocrImage,
    });
    const payload = await readJson(response);

    expect(response.status).toBe(500);
    expect(payload).toEqual({ ok: false, error: { code: 'MISSING_API_KEY', message: expect.any(String) } });
    expect(ocrImage).not.toHaveBeenCalled();
  });

  it('AC-002 returns INVALID_FILE when image field is missing', async () => {
    const { handleOcrRequest } = await import('../lib/ocrApi');

    const response = await handleOcrRequest(makeFormRequest(), {
      apiKey: 'test-api-key',
      model: 'gemini-2.5-flash-lite',
      ocrImage: vi.fn(),
    });
    const payload = await readJson(response);

    expect(response.status).toBe(400);
    expect(payload.error.code).toBe('INVALID_FILE');
  });

  it('AC-002 returns INVALID_FILE for unsupported MIME types', async () => {
    const { handleOcrRequest } = await import('../lib/ocrApi');

    const response = await handleOcrRequest(makeFormRequest(makeImageFile(16, 'image/gif')), {
      apiKey: 'test-api-key',
      model: 'gemini-2.5-flash-lite',
      ocrImage: vi.fn(),
    });
    const payload = await readJson(response);

    expect(response.status).toBe(400);
    expect(payload.error.code).toBe('INVALID_FILE');
  });

  it('AC-003 returns FILE_TOO_LARGE for images over 8 MB', async () => {
    const { handleOcrRequest, MAX_IMAGE_BYTES } = await import('../lib/ocrApi');

    const response = await handleOcrRequest(makeFormRequest(makeImageFile(MAX_IMAGE_BYTES + 1)), {
      apiKey: 'test-api-key',
      model: 'gemini-2.5-flash-lite',
      ocrImage: vi.fn(),
    });
    const payload = await readJson(response);

    expect(response.status).toBe(413);
    expect(payload.error.code).toBe('FILE_TOO_LARGE');
  });

  it('AC-004 calls Gemini for valid images and returns ok result with meta', async () => {
    const { handleOcrRequest } = await import('../lib/ocrApi');
    const ocrImage = vi.fn().mockResolvedValue(JSON.stringify({
      document_type: 'shipping_label',
      languages_detected: ['en'],
      raw_text: 'ORDER TEST-123',
      fields: {
        contract_number: { value: null, confidence: null, raw_text: null },
        order_number: { value: 'TEST-123', confidence: 'high', raw_text: 'ORDER TEST-123' },
        product_code: { value: null, confidence: null, raw_text: null },
        barcode: { value: null, confidence: null, raw_text: null },
        carton_number: { value: null, confidence: null, raw_text: null },
        country_of_origin: { value: null, confidence: null, raw_text: null },
        inspection_stamp: { value: null, confidence: null, raw_text: null },
      },
      tables: { size_quantity: [] },
      image_quality: 'synthetic clear image',
      warnings: [],
    }));

    const response = await handleOcrRequest(makeFormRequest(makeImageFile(12, 'image/png')), {
      apiKey: 'test-api-key',
      model: 'gemini-2.5-flash-lite',
      ocrImage,
    });
    const payload = await readJson(response);

    expect(response.status).toBe(200);
    expect(payload.ok).toBe(true);
    expect(payload.result.fields.order_number.value).toBe('TEST-123');
    expect(payload.meta.model).toBe('gemini-2.5-flash-lite');
    expect(payload.meta.input_mime).toBe('image/png');
    expect(payload.meta.duration_ms).toEqual(expect.any(Number));
    expect(ocrImage).toHaveBeenCalledWith(expect.objectContaining({
      apiKey: 'test-api-key',
      model: 'gemini-2.5-flash-lite',
      mimeType: 'image/png',
      prompt: expect.stringMatching(/Japanese|日本語/),
      base64Image: expect.any(String),
    }));
  });

  it('AC-005 never includes API keys in success or error payloads', async () => {
    const { handleOcrRequest } = await import('../lib/ocrApi');
    const secret = 'SECRET_TEST_API_KEY_DO_NOT_LEAK';
    const response = await handleOcrRequest(makeFormRequest(makeImageFile(16)), {
      apiKey: secret,
      model: 'gemini-2.5-flash-lite',
      ocrImage: vi.fn().mockRejectedValue(new Error('upstream failed')),
    });

    expect(await response.text()).not.toContain(secret);
  });

  it('AC-006 maps Gemini exceptions to GEMINI_ERROR', async () => {
    const { handleOcrRequest } = await import('../lib/ocrApi');

    const response = await handleOcrRequest(makeFormRequest(makeImageFile(16)), {
      apiKey: 'test-api-key',
      model: 'gemini-2.5-flash-lite',
      ocrImage: vi.fn().mockRejectedValue(new Error('upstream failed')),
    });
    const payload = await readJson(response);

    expect(response.status).toBe(502);
    expect(payload.error.code).toBe('GEMINI_ERROR');
  });
});
