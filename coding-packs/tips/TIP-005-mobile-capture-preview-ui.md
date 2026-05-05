# TIP-005: Mobile Capture + Preview UI

## HEADER
- TIP-ID: TIP-005
- Project: OCR-Gemini-Hermes-Generate
- Module: Mobile Capture UI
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

- Key files: `app/page.tsx`, `components/CapturePanel.tsx`, `components/ImagePreview.tsx`, `components/StatusBanner.tsx`, optional `lib/image.ts`

## TASK
Build the mobile-first capture/upload and preview UI. This TIP prepares user interaction but does not need to fully integrate OCR results unless TIP-003 is already complete.

## SPECIFICATIONS
Create `CapturePanel.tsx`, `ImagePreview.tsx`, `StatusBanner.tsx`, update `app/page.tsx`.

CapturePanel must provide camera input `<input type="file" accept="image/*" capture="environment">`, upload input `<input type="file" accept="image/*">`, and clear tips: fill frame with white label, avoid glare, keep phone parallel, make barcode/table readable.

ImagePreview must show selected image preview, file name, file size, MIME type if available, and remove/change action.

StatusBanner must show idle/help, ready, scanning, success, and error states.

Page state:
```ts
imageFile: File | null
previewUrl: string | null
status: 'idle' | 'ready' | 'scanning' | 'success' | 'error'
error: string | null
```

Styling: mobile-first, large touch targets, high contrast, cards with spacing, desktop max-width center layout.

## VALIDATION REQUIREMENTS
Run:
```bash
npm run lint
npm run build
```
Manual viewport check at 390px mobile width.

## ERROR HANDLING
- Unsupported file → clear error.
- File >8MB → warning/compression guidance.
- Revoke old object URLs when image changes/unmounts.

## ACCEPTANCE CRITERIA
Given user opens app on mobile, when tapping camera capture, then phone browser can open camera where supported.

Given user selects an image, when selection completes, then preview, filename, size, and Scan button-ready state appear.

Given user removes image, when remove/change action is used, then preview clears and Scan button becomes disabled.

Given a large file is selected, when preview renders, then app shows warning/guidance.

## CONSTRAINTS
- DO NOT implement final OCR result tabs/export here unless TIP-006 is also being done.
- DO NOT expose Gemini key.
- DO NOT add database/auth.

## APPLICABLE STANDARDS
None.

## COMPLETION REPORT
Return a Completion Report using the format in `BUILDER-HANDOFF.md`.
