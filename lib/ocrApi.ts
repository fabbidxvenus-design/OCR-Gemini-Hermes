import { buildOcrPrompt } from './ocrPrompt';
import { parseGeminiOcrResponse } from './parseGemini';
import { DEFAULT_GEMINI_MODEL, callGeminiOcr, getGeminiConfig } from './gemini';

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

const ACCEPTED_IMAGE_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

type ErrorCode = 'MISSING_API_KEY' | 'INVALID_FILE' | 'FILE_TOO_LARGE' | 'GEMINI_ERROR' | 'PARSE_ERROR';

type OcrImage = typeof callGeminiOcr;

type HandleOcrOptions = {
  apiKey?: string;
  model?: string;
  ocrImage?: OcrImage;
};

function jsonResponse(payload: unknown, status = 200): Response {
  return Response.json(payload, { status });
}

function errorResponse(status: number, code: ErrorCode, message: string): Response {
  return jsonResponse({ ok: false, error: { code, message } }, status);
}

function isFileLike(value: unknown): value is File {
  return value instanceof File;
}

export async function handleOcrRequest(request: Request, options: HandleOcrOptions = {}): Promise<Response> {
  const envConfig = getGeminiConfig();
  const apiKey = options.apiKey ?? envConfig.apiKey;
  const model = options.model ?? envConfig.model ?? DEFAULT_GEMINI_MODEL;
  const ocrImage = options.ocrImage ?? callGeminiOcr;
  const startedAt = Date.now();

  if (!apiKey.trim()) {
    return errorResponse(500, 'MISSING_API_KEY', 'Gemini API key is not configured.');
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return errorResponse(400, 'INVALID_FILE', 'Request must be multipart/form-data with an image file.');
  }

  const image = formData.get('image');
  if (!isFileLike(image)) {
    return errorResponse(400, 'INVALID_FILE', 'Missing image file in form field "image".');
  }

  if (!ACCEPTED_IMAGE_MIME_TYPES.has(image.type)) {
    return errorResponse(400, 'INVALID_FILE', 'Unsupported image type. Use JPEG, PNG, or WebP.');
  }

  if (image.size > MAX_IMAGE_BYTES) {
    return errorResponse(413, 'FILE_TOO_LARGE', 'Image is larger than the 8 MB upload limit.');
  }

  const prompt = buildOcrPrompt();
  const arrayBuffer = await image.arrayBuffer();
  const base64Image = Buffer.from(arrayBuffer).toString('base64');

  let modelText: string;
  try {
    modelText = await ocrImage({
      apiKey,
      model,
      prompt,
      mimeType: image.type,
      base64Image,
    });
  } catch {
    return errorResponse(502, 'GEMINI_ERROR', 'Gemini OCR request failed.');
  }

  if (!modelText.trim()) {
    return errorResponse(502, 'PARSE_ERROR', 'Gemini returned no usable OCR text.');
  }

  const result = parseGeminiOcrResponse(modelText);

  return jsonResponse({
    ok: true,
    result,
    meta: {
      model,
      duration_ms: Date.now() - startedAt,
      input_mime: image.type,
    },
  });
}
