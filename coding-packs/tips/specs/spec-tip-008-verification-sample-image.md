# SPEC: TIP-008 Verification with Sample Image

[SPEC] TIP-ID: TIP-008
[CORE] Plan mode scope: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space/coding-packs/tips`

## AC-001: Automated quality gates are recorded
- Given: the OCR POC workspace is complete
- When: verification runs `npm run lint`, `npm run test`, and `npm run build`
- Then: the final verification report records each command result and any failure severity

## AC-002: Browser verification captures live or blocked OCR status
- Given: the sample image exists and the app can be opened locally
- When: the verifier uploads the sample image and attempts OCR
- Then: the report records whether live OCR succeeded or was BLOCKED because `GEMINI_API_KEY` was unavailable

## AC-003: Export and result UI evidence is recorded
- Given: the app renders the scan/upload flow
- When: verification inspects the UI and export capabilities
- Then: the report records visual evidence or documented browser limitations plus the export-action status

## AC-004: Requirement mapping is explicit
- Given: Scan/RRI/Vision/Blueprint requirements are in scope
- When: the report is written
- Then: REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-007, REQ-008, REQ-009, REQ-010, REQ-012, REQ-013, REQ-014, REQ-021, and NFR-007 each have PASS, PARTIAL, FAIL, or BLOCKED evidence

## AC-005: Sensitive data is protected
- Given: OCR may process label content and Gemini credentials
- When: the final report is produced
- Then: it avoids real secrets and does not dump sensitive identifiers verbatim
