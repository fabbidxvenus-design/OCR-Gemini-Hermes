# TIP-004: Export Helpers

## HEADER
- TIP-ID: TIP-004
- Project: OCR-Gemini-Hermes-Generate
- Module: Export
- Depends on: TIP-002
- Priority: P1
- Estimated effort: 30-45 minutes

## CONTEXT
- Working directory: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`
- Read first: `coding-packs/BUILDER-HANDOFF.md`, `coding-packs/02-TASK-GRAPH.md`, `coding-packs/00-PROJECT-CONTEXT.md`, `coding-packs/01-REQUIREMENTS-MATRIX.md`
- Tech stack: Next.js App Router + TypeScript + Tailwind CSS + Zod + Vitest
- Gemini model: `gemini-2.5-flash-lite`
- Sample image: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`
- Policy: no hallucination; absent/unreadable/uncertain OCR fields must be `null` + warning.

- Key files: `lib/export.ts`, `test/export.test.ts`, `lib/ocrSchema.ts`

## TASK
Implement pure export helper functions that convert an `OcrResult` into JSON, TXT, and CSV strings. These helpers will be used later by the UI export buttons.

## SPECIFICATIONS
Create `lib/export.ts` with:
- `toJsonExport(result: OcrResult): string`
- `toTxtExport(result: OcrResult): string`
- `toCsvExport(result: OcrResult): string`
- optional browser download helper only if kept separate from pure conversion.

JSON export: pretty print with 2-space indentation and preserve all fields.

TXT export must include document type, languages, warnings, key field summary, size/quantity table, image quality, and raw text.

CSV export must include `field_path,value,confidence`, flatten nested fields and table rows, escape commas/quotes/newlines correctly, and represent `null` as empty string.

## VALIDATION REQUIREMENTS
Tests must cover parseable JSON, TXT raw text/warnings, CSV escaping, null empty cells, and table row flattening.

Run:
```bash
npm run test
npm run lint
```

## ERROR HANDLING
- Helpers should not throw for a schema-valid result.
- Do not mutate input result.

## ACCEPTANCE CRITERIA
Given an `OcrResult`, when `toJsonExport` is called, then output is valid pretty JSON.

Given result with raw text and warnings, when `toTxtExport` is called, then output includes both.

Given result with nested fields and table rows, when `toCsvExport` is called, then output contains flattened rows and valid CSV escaping.

## CONSTRAINTS
- DO NOT implement React UI in this TIP.
- DO NOT call Gemini API.
- DO NOT create browser-only code inside pure export functions.

## APPLICABLE STANDARDS
None.

## COMPLETION REPORT
Return a Completion Report using the format in `BUILDER-HANDOFF.md`.
