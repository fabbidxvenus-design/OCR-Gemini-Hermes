# TIP-006: Result UI + Export Actions

## HEADER
- TIP-ID: TIP-006
- Project: OCR-Gemini-Hermes-Generate
- Module: Results UI
- Depends on: TIP-003, TIP-004, TIP-005
- Priority: P0/P1
- Estimated effort: 60-90 minutes

## CONTEXT
- Working directory: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`
- Read first: `coding-packs/BUILDER-HANDOFF.md`, `coding-packs/02-TASK-GRAPH.md`, `coding-packs/00-PROJECT-CONTEXT.md`, `coding-packs/01-REQUIREMENTS-MATRIX.md`
- Tech stack: Next.js App Router + TypeScript + Tailwind CSS + Zod + Vitest
- Gemini model: `gemini-2.5-flash-lite`
- Sample image: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`
- Policy: no hallucination; absent/unreadable/uncertain OCR fields must be `null` + warning.

- Key files: `app/page.tsx`, `components/ResultTabs.tsx`, `components/FieldCards.tsx`, `components/ExportActions.tsx`, `lib/export.ts`, `lib/ocrSchema.ts`

## TASK
Wire the mobile UI to `/api/ocr`, render OCR results in usable tabs/cards, and implement copy/download actions for JSON/TXT/CSV.

## SPECIFICATIONS
On Scan button click, send selected image as `multipart/form-data` field `image` to `/api/ocr`, show scanning state, then store `OcrResult` or show clear error.

ResultTabs tabs: Fields, Raw Text, JSON.

FieldCards render document type, languages, contract/order/product, barcode, carton number, country of origin, inspection stamp, size/quantity table, image quality, warnings. Null displays as `—` or `Not detected`. Low confidence should be visually marked. Warnings prominent.

ExportActions use `lib/export.ts` helpers to copy JSON and download JSON/TXT/CSV. Suggested filenames: `ocr-result-YYYYMMDD-HHmmss.json|txt|csv`.

## VALIDATION REQUIREMENTS
Run:
```bash
npm run lint
npm run test
npm run build
```
Manual checks: mock/success result renders, copy works, downloads create files, API errors display.

## ERROR HANDLING
- API non-200: parse `{ ok:false }` if possible, else generic error.
- Clipboard failure: show fallback error or select text guidance.
- Download failure: show clear error.
- Missing/null fields must not crash.

## ACCEPTANCE CRITERIA
Given a selected image, when user clicks Scan, then app posts to `/api/ocr` and shows loading state.

Given API returns `{ ok: true, result }`, when response is received, then Fields, Raw Text, and JSON tabs render.

Given OCR result contains null fields, when FieldCards render, then UI displays placeholders and does not crash.

Given OCR result exists, when user clicks export buttons, then copy, JSON, TXT, and CSV outputs work.

Given API returns `{ ok:false }`, when response is received, then a clear error banner is shown.

## CONSTRAINTS
- DO NOT call Gemini directly from client.
- DO NOT add auth/database.
- DO NOT log full OCR results to console in production UI.

## APPLICABLE STANDARDS
None.

## COMPLETION REPORT
Return a Completion Report using the format in `BUILDER-HANDOFF.md`.
