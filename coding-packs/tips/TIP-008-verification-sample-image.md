# TIP-008: Verification with Sample Image

## HEADER
- TIP-ID: TIP-008
- Project: OCR-Gemini-Hermes-Generate
- Module: Verification
- Depends on: TIP-003, TIP-006, TIP-007
- Priority: P0
- Estimated effort: 45-60 minutes

## CONTEXT
- Working directory: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`
- Read first: `coding-packs/BUILDER-HANDOFF.md`, `coding-packs/02-TASK-GRAPH.md`, `coding-packs/00-PROJECT-CONTEXT.md`, `coding-packs/01-REQUIREMENTS-MATRIX.md`
- Tech stack: Next.js App Router + TypeScript + Tailwind CSS + Zod + Vitest
- Gemini model: `gemini-2.5-flash-lite`
- Sample image: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`
- Policy: no hallucination; absent/unreadable/uncertain OCR fields must be `null` + warning.

- Sample image path: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`
- Report output: `coding-packs/reports/verify-ocr-poc-YYYYMMDD.md`

## TASK
Verify the completed POC against the Scan/RRI/Vision/Blueprint requirements using automated checks and the sample image. Produce a verification report with pass/fail/partial mapping.

## SPECIFICATIONS
Automated checks:
```bash
npm run lint
npm run test
npm run build
```

Functional checks:
1. Start local dev server.
2. Open app in browser.
3. Upload sample image.
4. Run OCR with configured `GEMINI_API_KEY` if available.
5. Confirm raw text, structured fields, warnings, image quality, and size/quantity table if detected.
6. Confirm copy JSON, download JSON, download TXT, download CSV.
7. Confirm error states for missing API key, invalid file, oversized file if testable.
8. Confirm no API key exposure in client-visible code/network payload.

Write report to `coding-packs/reports/verify-ocr-poc-YYYYMMDD.md` with environment summary, command summaries, P0 mapping, sample image result summary without dumping sensitive codes verbatim, issues, refinements, verdict PASS/PARTIAL/FAIL.

## REQUIREMENT MAPPING
Verify at minimum: REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-007, REQ-008, REQ-009, REQ-010, REQ-012, REQ-013, REQ-014, REQ-021, NFR-007.

## ERROR HANDLING
- If `GEMINI_API_KEY` is missing, mark live OCR as BLOCKED but still verify static/build/error-path behavior.
- If Gemini API fails, record exact error category/status without exposing secrets.
- If sample image OCR is poor, report prompt/schema refinement suggestions.

## ACCEPTANCE CRITERIA
Given implementation is complete, when lint/test/build run, then all pass or failures are documented with severity.

Given sample image and Gemini key are available, when OCR is run, then app returns raw text and structured fields without hallucinating missing values.

Given OCR result exists, when export actions are tested, then JSON/TXT/CSV/copy work.

Given verification report is written, when Chủ thầu reads it, then each P0 requirement has pass/fail/partial status.

## CONSTRAINTS
- DO NOT expose real API keys or full sensitive identifiers in report.
- DO NOT make architecture changes; create follow-up issues/TIPs for refinements.
- DO NOT deploy unless separately instructed.

## APPLICABLE STANDARDS
None.

## COMPLETION REPORT
Return a Completion Report using the format in `BUILDER-HANDOFF.md` and include path to verification report.
