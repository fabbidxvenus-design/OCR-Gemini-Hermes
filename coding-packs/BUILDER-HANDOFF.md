# Vibecode Kit v5.0 — OCR-Gemini-Hermes-Generate Builder Handoff

> BƯỚC 4 (BLUEPRINT)
> Generated: `2026-05-05T10:31:26+07:00`
> Working directory: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`
> Project: Mobile OCR Label Scanner POC

---

## 1. ROLE

Bạn là THỢ THI CÔNG. Chủ thầu và Chủ nhà đã thống nhất Vision.

Nhiệm vụ của bạn: implement theo TIP. Không tự đổi kiến trúc, không thêm feature ngoài TIP.

## 2. 7 ABSOLUTE RULES

1. Implement đúng TIP specification, không freestyle.
2. Không thay đổi tech stack: Next.js + TypeScript + Tailwind CSS + Gemini server route.
3. Không expose `GEMINI_API_KEY` ở client, logs, README public examples, hoặc bundle.
4. Không thêm database/auth/admin/batch OCR trong POC nếu TIP không yêu cầu.
5. Không hallucinate OCR fields: unknown/unreadable/absent fields phải là `null` + warning.
6. Self-test acceptance criteria trước khi báo cáo.
7. Gặp conflict/blocker/API uncertainty → báo cáo chi tiết, không tự quyết định kiến trúc mới.

## 3. PROJECT CONTEXT

Greenfield workspace. Chưa có source code app.

Business goal:
- Web POC mobile-first cho điện thoại.
- User chụp/upload ảnh label/hóa đơn dán trên thùng hàng.
- Backend gọi Gemini 2.5 Flash Lite để OCR.
- App hiển thị raw text + structured extraction.
- Output hỗ trợ copy + export JSON/TXT/CSV.
- Deploy lên internet, ưu tiên Vercel.

Sample image:
`/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`

Sample characteristics:
- Carton label/logistics label.
- Japanese field labels + English/Latin alphanumeric codes.
- Barcode area.
- Size/quantity table.
- Carton number.
- Country-of-origin text.
- Red inspection stamp.
- Mobile-photo imperfections: mild skew, glare, creases/tape/scuffs, small text.

## 4. TECH STACK CONTRACT

| Layer | Technology |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Validation | Zod |
| Testing | Vitest |
| Gemini SDK | Use official Google Gemini JS/TS SDK, preferably `@google/genai` unless current docs indicate otherwise |
| Deployment | Vercel |

Required env vars:

```text
GEMINI_API_KEY=...
GEMINI_MODEL=gemini-2.5-flash-lite
```

## 5. MODULE ARCHITECTURE

Target folder structure:

```text
.coding-space/
├── app/
│   ├── api/
│   │   └── ocr/
│   │       └── route.ts              # POST image → Gemini OCR → normalized JSON
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                      # Mobile-first UI shell
├── components/
│   ├── CapturePanel.tsx              # camera/upload + tips
│   ├── ImagePreview.tsx              # selected image preview + metadata
│   ├── ResultTabs.tsx                # Fields / Raw Text / JSON tabs
│   ├── FieldCards.tsx                # structured result cards
│   ├── ExportActions.tsx             # copy/json/txt/csv
│   └── StatusBanner.tsx              # loading/error/success
├── lib/
│   ├── gemini.ts                     # Gemini client + model config
│   ├── ocrPrompt.ts                  # prompt construction
│   ├── ocrSchema.ts                  # Zod schema + TypeScript types
│   ├── parseGemini.ts                # JSON parse/repair/fallback normalizer
│   ├── image.ts                      # file validation/optional client resize helpers
│   └── export.ts                     # json/txt/csv export helpers
├── test/
│   ├── ocrSchema.test.ts
│   ├── parseGemini.test.ts
│   └── export.test.ts
├── public/
├── .env.example
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── vitest.config.ts
└── README.md
```

## 6. DATA MODEL

Canonical OCR result type:

```ts
type Confidence = 'high' | 'medium' | 'low' | null;

type FieldValue = {
  value: string | null;
  confidence: Confidence;
  raw_text?: string | null;
};

type OcrResult = {
  document_type: 'shipping_label' | 'carton_label' | 'invoice' | 'unknown';
  languages_detected: string[];
  raw_text: string;
  fields: {
    contract_number: FieldValue;
    order_number: FieldValue;
    product_code: FieldValue;
    barcode: {
      human_readable_text: string | null;
      decoded_value: string | null;
      confidence: Confidence;
      raw_text?: string | null;
    };
    carton_number: {
      current: number | null;
      total: number | null;
      raw_text: string | null;
      confidence: Confidence;
    };
    country_of_origin: FieldValue;
    inspection_stamp: {
      present: boolean;
      raw_text: string | null;
      date: string | null;
      confidence: Confidence;
    };
  };
  tables: {
    size_quantity: Array<{
      size: string;
      quantity: number | null;
      confidence: Confidence;
    }>;
  };
  image_quality: {
    blur: 'none' | 'mild' | 'moderate' | 'severe';
    glare: 'none' | 'mild' | 'moderate' | 'severe';
    perspective_skew: 'none' | 'mild' | 'moderate' | 'severe';
    cropping: 'none' | 'mild' | 'moderate' | 'severe';
  };
  warnings: string[];
};
```

Rules:
- Keep original Japanese/English text in `raw_text`.
- Keep exact alphanumeric values when readable.
- Do not infer missing codes.
- Use `null` for absent/unreadable/uncertain fields.
- Add warnings for ambiguity, blur, glare, crop, invalid JSON repair, or Gemini uncertainty.

## 7. API CONTRACT

### POST `/api/ocr`

Request:
- `multipart/form-data`
- field: `image`
- accepted MIME: `image/jpeg`, `image/png`, `image/webp`, optionally `image/heic` only if supported by browser/server path
- max file size target: 8 MB raw upload; client should compress if larger

Success response `200`:

```json
{
  "ok": true,
  "result": { "document_type": "carton_label" },
  "meta": {
    "model": "gemini-2.5-flash-lite",
    "duration_ms": 1234,
    "input_mime": "image/jpeg"
  }
}
```

Error response:

```json
{
  "ok": false,
  "error": {
    "code": "MISSING_API_KEY | INVALID_FILE | FILE_TOO_LARGE | GEMINI_ERROR | PARSE_ERROR",
    "message": "Human-readable error"
  }
}
```

API route requirements:
- Validate API key exists before Gemini call.
- Validate file type and size.
- Convert image to Gemini inline data/base64 as required by SDK.
- Build prompt from `lib/ocrPrompt.ts`.
- Parse/validate Gemini output using `lib/ocrSchema.ts`.
- If Gemini returns non-JSON text, fallback to `raw_text` and warning instead of throwing UI-breaking error.

## 8. GEMINI PROMPT CONTRACT

Prompt must instruct Gemini to:

1. OCR the main white logistics/carton label, not decorative carton branding unless useful.
2. Support Japanese + English/Latin alphanumeric text.
3. Preserve raw text and line breaks as much as possible.
4. Extract structured fields best-effort.
5. Parse size/quantity table into rows.
6. Capture barcode human-readable text if visible; `decoded_value` may be `null` unless confidently decoded.
7. Capture inspection stamp presence/raw text/date if visible.
8. Report image quality issues.
9. Return strict JSON matching schema.
10. Never invent missing/unreadable values; return `null` with warnings.

## 9. COMPONENT TREE

```text
app/page.tsx
└── MainPage
    ├── Header
    ├── CapturePanel
    │   ├── camera file input accept=image/* capture=environment
    │   ├── upload file input
    │   └── capture tips
    ├── ImagePreview
    ├── ScanActionButton
    ├── StatusBanner
    ├── ResultTabs
    │   ├── FieldCards
    │   ├── RawTextPanel
    │   └── JsonPanel
    └── ExportActions
```

State model in page/client component:

```ts
type UiState = {
  imageFile: File | null;
  previewUrl: string | null;
  status: 'idle' | 'ready' | 'scanning' | 'success' | 'error';
  result: OcrResult | null;
  error: string | null;
};
```

## 10. INTEGRATION POINTS

| Integration | Location | Notes |
|---|---|---|
| Gemini API | `lib/gemini.ts`, `app/api/ocr/route.ts` | Server-only |
| Vercel env | Vercel project settings | `GEMINI_API_KEY`, `GEMINI_MODEL` |
| Mobile camera | `CapturePanel.tsx` | `<input type="file" accept="image/*" capture="environment">` |
| Export downloads | `lib/export.ts`, `ExportActions.tsx` | Generate Blob URLs client-side |
| Tests | `test/*.test.ts` | Parser/schema/export helpers |

Before BUILD/TIP implementation, Builder should look up current docs for external APIs/libraries:
- `@google/genai` / Gemini JS SDK
- Next.js App Router route handlers
- Vercel env vars/runtime limits if needed

Use Context Hub (`chub`) if available, per `chub-lookup.md`.

## 11. NON-FUNCTIONAL REQUIREMENTS

- Mobile-first UI with large buttons and readable output.
- HTTPS-compatible camera behavior for deployed Vercel URL.
- No long-term image storage.
- Clear errors for missing env, invalid image, oversized file, Gemini error, JSON parse failure.
- Client-side file size warning/compression target before upload.
- Keep latency reasonable; show loading state immediately.
- Avoid logging image data, OCR identifiers, or API keys.

## 12. ACCEPTANCE CRITERIA

### AC-BP-001: Mobile capture flow
Given the app runs on a mobile browser
When user chooses camera or upload
Then image preview appears and Scan button becomes available.

### AC-BP-002: Gemini server call
Given `GEMINI_API_KEY` is configured
When user scans a valid image
Then `/api/ocr` calls Gemini 2.5 Flash Lite server-side and returns normalized JSON.

### AC-BP-003: Secure key boundary
Given the app is built/deployed
When inspecting client code and browser network response
Then `GEMINI_API_KEY` is never exposed.

### AC-BP-004: Best-effort extraction
Given a Japanese + English label image
When OCR completes
Then raw text is preserved and structured fields are filled only when visible/readable, otherwise `null`.

### AC-BP-005: Export
Given OCR result exists
When user clicks export actions
Then JSON, TXT, and CSV outputs are generated/downloaded and copy works.

### AC-BP-006: Error handling
Given missing env, invalid file, Gemini error, or invalid JSON
When scan is attempted
Then app shows a clear error/fallback and does not crash.

### AC-BP-007: Deploy readiness
Given code is complete
When running build and tests
Then app passes tests/build and can be deployed to Vercel with env vars.

## 13. PRODUCT DOCS / STANDARDS

Product docs: `coding-packs/product/*.md` missing; product context is derived from Scan + RRI + approved Vision.

Applicable standards: `coding-packs/standards/*.md` missing; no additional standards injected.

## 14. COMPLETION REPORT FORMAT

After each TIP, report:

```markdown
### COMPLETION REPORT — TIP-[XXX]

STATUS: DONE / PARTIAL / BLOCKED

FILES CHANGED:
- Created: ...
- Modified: ...

TEST RESULTS:
- Acceptance criteria tested: X/Y passed
- Commands run: ...

ISSUES DISCOVERED:
- ...

DEVIATIONS FROM SPEC:
- ...

SUGGESTIONS FOR CHỦ THẦU:
- ...
```

## Quality Gate: Self-Review

- Completeness: 10/10 blueprint checklist items passed
  - Module architecture: yes
  - Data models: yes
  - API contracts: yes
  - Component tree: yes
  - Integration points: yes
  - Non-functional requirements: yes
  - BUILDER-HANDOFF.md written with 7 absolute rules: yes
  - 02-TASK-GRAPH.md written separately: yes
  - README.md updated with execution order: yes
  - Product docs/standards read or marked missing: marked missing/none
- Cross-reference: Consistent with Scan, RRI, and approved Vision.
- Gaps: No blocking blueprint gaps. Builder must verify current Gemini SDK usage before implementation.
