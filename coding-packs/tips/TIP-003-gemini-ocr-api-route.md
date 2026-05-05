# TIP-003: Gemini OCR API Route

## HEADER
- TIP-ID: TIP-003
- Project: OCR-Gemini-Hermes-Generate
- Module: OCR API
- Depends on: TIP-002
- Priority: P0
- Estimated effort: 60-90 minutes

## CONTEXT
- Working directory: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`
- Read first: `coding-packs/BUILDER-HANDOFF.md`, `coding-packs/02-TASK-GRAPH.md`, `coding-packs/00-PROJECT-CONTEXT.md`, `coding-packs/01-REQUIREMENTS-MATRIX.md`
- Tech stack: Next.js App Router + TypeScript + Tailwind CSS + Zod + Vitest
- Gemini model: `gemini-2.5-flash-lite`
- Sample image: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`
- Policy: no hallucination; absent/unreadable/uncertain OCR fields must be `null` + warning.

- Key files: `app/api/ocr/route.ts`, `lib/gemini.ts`, `lib/ocrPrompt.ts`, `lib/parseGemini.ts`, `lib/ocrSchema.ts`
- Before implementing, verify current docs for Gemini JS/TS SDK (`@google/genai` or official equivalent) and Next.js route handlers.

## TASK
Implement POST `/api/ocr`, a server-only OCR endpoint that accepts an image upload, validates it, calls Gemini 2.5 Flash Lite, parses the model output, and returns the normalized OCR response contract.

## SPECIFICATIONS
Request: POST `multipart/form-data`, field `image`, accepted MIME `image/jpeg`, `image/png`, `image/webp`, max raw upload size 8 MB.

Environment: `GEMINI_API_KEY` required; `GEMINI_MODEL` optional fallback `gemini-2.5-flash-lite`.

Success response:
```json
{"ok": true, "result": {}, "meta": {"model": "gemini-2.5-flash-lite", "duration_ms": 1234, "input_mime": "image/jpeg"}}
```

Error response:
```json
{"ok": false, "error": {"code": "MISSING_API_KEY | INVALID_FILE | FILE_TOO_LARGE | GEMINI_ERROR | PARSE_ERROR", "message": "Human-readable message"}}
```

Implementation requirements:
1. Validate env before Gemini call.
2. Read `formData()` and validate `image` is a File.
3. Validate MIME type and file size.
4. Convert image to base64/inline data as required by current Gemini SDK.
5. Use `buildOcrPrompt()`.
6. Call configured Gemini model server-side only.
7. Parse model text with `parseGeminiOcrResponse()`.
8. Return JSON response.
9. Never return or log `GEMINI_API_KEY`.

## VALIDATION REQUIREMENTS
Run:
```bash
npm run lint
npm run test
npm run build
```
If possible, add route/helper tests for missing API key, invalid file, oversized file.

## ERROR HANDLING
- Missing API key → `500` with `MISSING_API_KEY`.
- Missing/non-file image → `400` with `INVALID_FILE`.
- Unsupported MIME → `400` with `INVALID_FILE`.
- File too large → `413` with `FILE_TOO_LARGE`.
- Gemini exception → `502` with `GEMINI_ERROR`.
- Parser fallback should still usually return `ok: true` with warnings if Gemini provided OCR text; use `PARSE_ERROR` only if there is no usable model text.

## ACCEPTANCE CRITERIA
Given no `GEMINI_API_KEY`, when POST `/api/ocr` is called, then response is `MISSING_API_KEY` and no Gemini call occurs.

Given invalid file input, when POST `/api/ocr` is called, then response is `INVALID_FILE`.

Given a valid image and configured key, when POST `/api/ocr` is called, then server calls Gemini 2.5 Flash Lite and returns `{ ok: true, result, meta }`.

Given the browser receives the response, when inspecting payload, then no API key or secret is present.

## CONSTRAINTS
- DO NOT expose Gemini SDK/client in client components.
- DO NOT store uploaded images permanently.
- DO NOT implement UI export features in this TIP.
- DO NOT commit real `.env.local`.

## APPLICABLE STANDARDS
None.

## COMPLETION REPORT
Return a Completion Report using the format in `BUILDER-HANDOFF.md`.
