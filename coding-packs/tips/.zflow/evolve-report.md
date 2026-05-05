# EVOLVE Report — TIP-008

[CORE] TIP-ID: TIP-008
[DECISION] Status: PASS

## What worked
- Verification-first TIP can use a dated report artifact test to satisfy Red Gate.
- Existing unit/source tests covered most product behavior even when live OCR was blocked.
- Browser screenshot plus direct API curl provided enough evidence to classify blocked live OCR accurately.

## What did not work
- Headless synthetic file assignment did not move the Next.js client into preview/result state.
- Missing `GEMINI_API_KEY` prevents live OCR and also short-circuits invalid-file/oversize API branches in live tests.

## Reusable lessons
1. For verification-only TIPs, create the report-contract test first and let the report artifact close the loop.
2. When browser file upload is unreliable, stand up a temporary local HTTP image server and record whether React state actually changes; if not, fall back to source tests plus direct API calls.
3. For OCR routes that guard on missing API key first, rely on unit tests for invalid-file and oversize paths unless a test key is provided.

## Suggested follow-up
- Once a real `GEMINI_API_KEY` is available, rerun TIP-008 and promote BLOCKED items to PASS/FAIL with real OCR evidence.
