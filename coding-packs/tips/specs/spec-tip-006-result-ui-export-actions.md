# SPEC: TIP-006 Result UI + Export Actions

[CORE] Source TIP: `TIP-006-result-ui-export-actions.md`
[DECISION] Tier: STANDARD — stateful client/API integration, result rendering, copy/download browser actions, and visual verification.

## AC-001: Scan posts selected image to server OCR route
- Given: a selected image file exists
- When: the user clicks Scan
- Then: the client creates `FormData`, appends field `image`, posts to `/api/ocr`, sets scanning state while waiting, and never calls Gemini directly from the browser

## AC-002: Successful OCR response renders result tabs
- Given: `/api/ocr` returns `{ ok: true, result }`
- When: the response is received
- Then: the app stores `OcrResult` and renders tabs for Fields, Raw Text, and JSON

## AC-003: Field cards render schema fields safely
- Given: an `OcrResult` has document type, languages, canonical fields, table rows, image quality, warnings, and null values
- When: FieldCards render
- Then: all required sections are present, null values show `—` or `Not detected`, low confidence is visually marked, and missing/null fields do not crash

## AC-004: Export actions use export helpers
- Given: an OCR result exists
- When: user clicks copy/download buttons
- Then: JSON copy uses `toJsonExport`, downloads use `toJsonExport`, `toTxtExport`, and `toCsvExport`, and suggested filenames follow `ocr-result-YYYYMMDD-HHmmss` with matching extensions

## AC-005: API and browser action errors are shown clearly
- Given: the API returns non-200 or `{ ok:false }`, or clipboard/download fails
- When: the client handles the response/action
- Then: a clear error banner/status is shown without logging full OCR results to production console

## AC-006: Scope constraints are respected
- Given: TIP-006 integrates UI with existing server API/export helpers
- When: implementation is complete
- Then: no Gemini key is exposed, no direct client Gemini call is added, and no auth/database is added
