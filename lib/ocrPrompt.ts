export function buildOcrPrompt(): string {
  return `You are an OCR extraction engine for mobile photos of carton labels, shipping labels, and invoices.

Task:
- Focus on the main white label or invoice-like document in the image.
- Read Japanese (日本語), English, and Latin alphanumeric text.
- Preserve all visible raw text and original line breaks in raw_text.
- Extract structured fields best-effort only when visible and reasonably certain.
- Never hallucinate. Do not hallucinate missing, unreadable, obscured, or uncertain values.
- Use null for every missing, unreadable, obscured, or uncertain field value.
- Capture barcode values when readable; if only a barcode mark is visible but unreadable, keep value null and add a warning.
- Capture inspection stamp information when readable; if a stamp is visible but unreadable, keep value null and add a warning.
- Parse size/quantity tables when present. Preserve each row's raw text.
- Report image quality issues such as blur, glare, crop, low resolution, skew, occlusion, or unreadable regions.

Return strict JSON only. Do not wrap in markdown. Do not include commentary before or after JSON.

Required JSON shape:
{
  "document_type": "shipping_label | carton_label | invoice | unknown",
  "languages_detected": ["ja", "en"],
  "raw_text": "all OCR text with line breaks preserved",
  "fields": {
    "contract_number": { "value": null, "confidence": null, "raw_text": null },
    "order_number": { "value": null, "confidence": null, "raw_text": null },
    "product_code": { "value": null, "confidence": null, "raw_text": null },
    "barcode": { "value": null, "confidence": null, "raw_text": null },
    "carton_number": { "value": null, "confidence": null, "raw_text": null },
    "country_of_origin": { "value": null, "confidence": null, "raw_text": null },
    "inspection_stamp": { "value": null, "confidence": null, "raw_text": null }
  },
  "tables": {
    "size_quantity": [
      { "size": null, "quantity": null, "raw_text": null }
    ]
  },
  "image_quality": null,
  "warnings": []
}

confidence must be "high", "medium", "low", or null. Use null unless the value is visible and supported by raw text.`;
}
