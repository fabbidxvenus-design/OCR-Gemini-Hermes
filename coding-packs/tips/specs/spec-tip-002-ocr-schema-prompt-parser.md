# SPEC: TIP-002 OCR Schema, Prompt, Parser

[CORE] Plan mode phase: `TIP-002-ocr-schema-prompt-parser.md`
[SPEC] Scope: canonical OCR result schema, Gemini prompt builder, robust parser/normalizer.
[COVERAGE] Target: schema, prompt, parser malformed/partial model output behavior.

## AC-001: Valid full Gemini JSON parses to canonical result
- Given: Gemini returns strict JSON with known document type, languages, raw text, fields, table rows, image quality, and warnings.
- When: `parseGeminiOcrResponse(text)` is called.
- Then: it returns an `OcrResult` accepted by `OcrResultSchema`, preserving explicit nulls and values.

## AC-002: Fenced JSON parses successfully
- Given: Gemini wraps the JSON object in a markdown ```json fence.
- When: `parseGeminiOcrResponse(text)` is called.
- Then: it strips/locates the JSON object and parses successfully.

## AC-003: Malformed model text never throws
- Given: Gemini returns non-JSON prose or malformed text.
- When: `parseGeminiOcrResponse(text)` is called.
- Then: it does not throw, preserves the original model text in `raw_text`, and adds a parse warning.

## AC-004: Missing fields normalize safely
- Given: Gemini returns a partial JSON object with only raw text.
- When: `parseGeminiOcrResponse(text)` is called.
- Then: absent/uncertain canonical fields are `null` or safe defaults, not hallucinated.

## AC-005: Prompt states OCR language and no-hallucination policy
- Given: `buildOcrPrompt()` is inspected.
- When: the prompt text is read.
- Then: it clearly requests Japanese + English/Latin OCR, strict JSON only, raw line preservation, best-effort extraction, and null for missing/unreadable/uncertain fields.
