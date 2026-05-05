# TIP-002: OCR Schema, Prompt, Parser

## HEADER
- TIP-ID: TIP-002
- Project: OCR-Gemini-Hermes-Generate
- Module: OCR Contract
- Depends on: TIP-001
- Priority: P0
- Estimated effort: 60-90 minutes

## CONTEXT
- Working directory: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`
- Read first: `coding-packs/BUILDER-HANDOFF.md`, `coding-packs/02-TASK-GRAPH.md`, `coding-packs/00-PROJECT-CONTEXT.md`, `coding-packs/01-REQUIREMENTS-MATRIX.md`
- Tech stack: Next.js App Router + TypeScript + Tailwind CSS + Zod + Vitest
- Gemini model: `gemini-2.5-flash-lite`
- Sample image: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`
- Policy: no hallucination; absent/unreadable/uncertain OCR fields must be `null` + warning.

- Key files to create: `lib/ocrSchema.ts`, `lib/ocrPrompt.ts`, `lib/parseGemini.ts`, `test/ocrSchema.test.ts`, `test/parseGemini.test.ts`

## TASK
Implement the canonical OCR result schema, Gemini prompt builder, and robust parser/normalizer used by both API and UI. This contract must support Japanese + English carton/shipping labels, best-effort extraction, and safe fallback when Gemini returns imperfect JSON.

## SPECIFICATIONS

### `lib/ocrSchema.ts`
Create:
- `ConfidenceSchema`: `'high' | 'medium' | 'low' | null`
- `FieldValueSchema`
- `OcrResultSchema`
- TypeScript exports: `Confidence`, `FieldValue`, `OcrResult`
- Helper `createEmptyOcrResult(rawText?: string, warnings?: string[]): OcrResult`

Canonical structure must include:
- `document_type`: `shipping_label | carton_label | invoice | unknown`
- `languages_detected`: string[]
- `raw_text`: string
- `fields.contract_number`, `fields.order_number`, `fields.product_code`, `fields.barcode`, `fields.carton_number`, `fields.country_of_origin`, `fields.inspection_stamp`
- `tables.size_quantity`
- `image_quality`
- `warnings`

### `lib/ocrPrompt.ts`
Create `buildOcrPrompt(): string` that instructs Gemini to focus on the main white label, support Japanese + English/Latin, preserve raw text/line breaks, extract best-effort structured fields, use `null` for missing/unreadable/uncertain fields, never hallucinate, parse size/quantity tables, capture barcode/stamp information, report image quality, and return strict JSON only.

### `lib/parseGemini.ts`
Create `parseGeminiOcrResponse(text: string): OcrResult`.
It must handle valid JSON, markdown fenced JSON, text before/after JSON object, invalid JSON fallback, and schema validation failure fallback. It must never throw for malformed model text; it returns empty result with warnings.

## VALIDATION REQUIREMENTS
Tests must cover valid full OCR JSON, fenced JSON, invalid text fallback, missing fields normalization/fallback, and unknown/unreadable fields staying `null`.

Run:
```bash
npm run test
npm run lint
```

## ERROR HANDLING
- Parser should preserve original model text in fallback `raw_text`.
- Parser should add warnings like `Failed to parse Gemini JSON` or `Gemini JSON failed schema validation`.
- Do not log sensitive OCR identifiers in tests except synthetic fake data.

## ACCEPTANCE CRITERIA
Given Gemini returns strict valid JSON, when parser is called, then it returns a schema-valid `OcrResult`.

Given Gemini returns fenced JSON, when parser is called, then it strips fences and parses successfully.

Given Gemini returns malformed text, when parser is called, then it does not throw and returns fallback result with warnings.

Given prompt text is inspected, then it clearly states Japanese + English OCR and no-hallucination/null policy.

## CONSTRAINTS
- DO NOT call Gemini API in this TIP.
- DO NOT implement UI.
- DO NOT hardcode real sample OCR values from private images.

## APPLICABLE STANDARDS
None.

## COMPLETION REPORT
Return a Completion Report using the format in `BUILDER-HANDOFF.md`.
