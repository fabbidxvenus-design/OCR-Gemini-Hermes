# SPEC: TIP-004 Export Helpers

[CORE] Source TIP: `TIP-004-export-helpers.md`
[DECISION] Tier: STANDARD — pure helper module with nested data flattening, CSV escaping, and regression requirements across existing OCR schema/parser/API tests.

## AC-001: JSON export is pretty, parseable, and complete
- Given: a schema-valid `OcrResult` containing document metadata, fields, tables, image quality, warnings, and raw text
- When: `toJsonExport(result)` is called
- Then: the output is valid JSON, pretty-printed with 2-space indentation, and preserves the full result object without mutation

## AC-002: TXT export includes human-readable OCR sections
- Given: an `OcrResult` with raw text, warnings, key fields, table rows, languages, document type, and image quality
- When: `toTxtExport(result)` is called
- Then: the output includes document type, languages, warnings, key field summary, size/quantity table, image quality, and raw text

## AC-003: CSV export flattens fields and table rows
- Given: an `OcrResult` with nested field values and `tables.size_quantity` rows
- When: `toCsvExport(result)` is called
- Then: the output begins with `field_path,value,confidence` and contains flattened rows for nested fields and each table row

## AC-004: CSV export escapes values safely and represents null as empty
- Given: an `OcrResult` containing commas, quotes, newlines, and null values
- When: `toCsvExport(result)` is called
- Then: CSV cells with commas/quotes/newlines are quoted and quotes doubled, while null values are represented as empty cells

## AC-005: Export helpers are pure
- Given: a frozen snapshot clone of a schema-valid `OcrResult`
- When: all export helpers are called
- Then: the original result remains deeply equal to the snapshot and no browser-only APIs or Gemini calls are required
