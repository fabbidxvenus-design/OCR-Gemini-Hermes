# SPEC: TIP-003 Gemini OCR API Route

[CORE] Plan mode phase: `TIP-003-gemini-ocr-api-route.md`
[SPEC] Scope: server-only `/api/ocr` endpoint, image validation, Gemini adapter, response contract.
[COVERAGE] Target: missing API key, invalid file, unsupported MIME, oversized file, success payload, secret non-disclosure, Gemini error handling.

## AC-001: Missing API key blocks Gemini call
- Given: no `GEMINI_API_KEY` is configured.
- When: POST `/api/ocr` receives any request.
- Then: response status is 500, error code is `MISSING_API_KEY`, and Gemini is not called.

## AC-002: Invalid image input is rejected
- Given: `GEMINI_API_KEY` is configured but multipart form data has no file or unsupported file type.
- When: POST `/api/ocr` is called.
- Then: response status is 400 and error code is `INVALID_FILE`.

## AC-003: Oversized uploads are rejected
- Given: `GEMINI_API_KEY` is configured and an image file is larger than 8 MB.
- When: POST `/api/ocr` is called.
- Then: response status is 413 and error code is `FILE_TOO_LARGE`.

## AC-004: Valid image calls Gemini and returns normalized OCR contract
- Given: `GEMINI_API_KEY` and optional `GEMINI_MODEL` are configured, and request contains a JPEG/PNG/WebP file within 8 MB.
- When: POST `/api/ocr` is called.
- Then: server calls Gemini with prompt, MIME, base64 image data, configured model, parses the model text, and returns `{ ok: true, result, meta }`.

## AC-005: Response never exposes secrets
- Given: any success or error response.
- When: payload is inspected.
- Then: it does not include the API key value or secret-bearing config.

## AC-006: Gemini exceptions map to safe gateway error
- Given: Gemini SDK throws.
- When: POST `/api/ocr` is called with a valid image and API key.
- Then: response status is 502 and error code is `GEMINI_ERROR`, with no API key leakage.
