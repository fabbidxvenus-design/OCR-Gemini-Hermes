# OCR-Gemini-Hermes-Generate (.coding-space) — Project Context (Scan Report)

> Vibecode Kit v5.0 — BƯỚC 1 (SCAN)
> Coding workspace: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`
> Coding-packs: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space/coding-packs`
> Scanned: `2026-05-05T09:26:13+07:00`

---

## SCAN REPORT

### SCAN_TYPE

Light scan — workspace did not exist initially; user chose to create and scan empty `.coding-space` folder.

### SOURCE_OF_TRUTH

- [SoT: Code] Coding workspace: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`
- [SoT: Code] Parent repository: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate`
- [SoT: Code] Parent README: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/README.md` — contains only project title: `# OCR-Gemini-Hermes-Generate`
- [SoT: Code] Git remote: `https://github.com/fabbidxvenus-design/OCR-Gemini-Hermes-Generate.git`

### TECH_STACK

- Framework: Not detected — no source files yet
- Language: Not detected
- Styling: Not detected
- Database: Not detected
- Auth: Not detected
- State: Not detected
- Package manager: Not detected — no `package.json`, `pyproject.toml`, `requirements.txt`, `go.mod`, etc. found

### EXISTING_MODULES

None detected. The coding workspace is empty except for generated `coding-packs/` orchestration artifacts.

### ROUTES_OR_PAGES

None detected.

### DATABASE_SCHEMA

No database schema detected.

Checked signals:
- No `prisma/`
- No `supabase/`
- No `migrations/`
- No SQL/schema files detected

### PATTERNS_DETECTED

No implementation patterns detected because the coding workspace has no application code yet.

Expected future patterns to define during RRI/VISION:
- Project type and app architecture
- OCR processing pipeline
- Gemini integration boundary
- Hermes integration/generation output contract
- File input/output strategy
- Secrets/env management
- Error handling and retry policy

### REUSABLE_COMPONENTS

None detected.

### ENVIRONMENT_VARIABLES

No `.env.example` or env template detected.

Likely env questions for next step:
- Gemini API key location/name
- OCR provider and model selection
- Input/output folder paths
- Hermes integration credentials/config, if any

### TESTS

No tests detected.

### CODE_HEALTH

- TypeScript Strict: N/A — no TypeScript config detected
- ESLint: Not configured
- Tests: 0 files / none
- Console.logs: 0 found in workspace source (no source files)
- TODO/FIXME: 0 found in workspace source (no source files)
- Formatting/lint config: Not detected
- CI/CD: Not detected

### ESTIMATED_SIZE

- Files: 0 application files before `coding-packs/` initialization
- LoC: ~0 application LoC
- Components: 0
- API Routes: 0
- Database tables: 0

### AUTO_ANSWERED_REQUIREMENTS_FOR_RRI_SKIP

These items are already answered by scan and can be skipped or shortened in RRI:

| Topic | Auto-answer | Source |
|---|---|---|
| Existing code constraints | None; greenfield/empty workspace | [SoT: Code] `.coding-space` scan |
| Existing framework | None detected | [SoT: Code] `.coding-space` scan |
| Existing DB/auth/state | None detected | [SoT: Code] `.coding-space` scan |
| Existing UI routes/pages | None detected | [SoT: Code] `.coding-space` scan |
| Existing tests/CI | None detected | [SoT: Code] `.coding-space` scan |
| Project title | OCR-Gemini-Hermes-Generate | [SoT: Code] parent README |

### GAPS_DETECTED

- No product requirements yet: target users, workflow, and success criteria are unknown.
- No input/output contract defined for OCR and generation.
- No decision on app form: CLI tool, desktop app, web app, API service, or automation script.
- No Gemini model/API strategy defined.
- No Hermes-specific integration requirements defined.
- No security design for API keys/secrets.
- No acceptance criteria for Phase 1/MVP.
- No tech stack selected.

### CONSTRAINTS

- Workspace is intentionally empty after creation; any implementation must start from a blueprint.
- `coding-packs/` is the single source for Vibecode orchestration artifacts.
- Per Vibecode Contractor-Worker protocol: Chủ thầu should generate requirements/vision/blueprint/TIPs; Builder implements later.

### RISKS_AND_TECH_DEBT

- Project name suggests external API usage (Gemini/Hermes); key handling and rate limits need early design.
- OCR quality depends heavily on file types, language mix, image quality, and post-processing rules.
- If output is meant for Hermes Agent automation, the integration surface must be specified precisely before build.
- Empty workspace means no existing quality gates; build step should introduce tests/linting from TIP-001 onward.

---

## NEXT STEP INPUTS FOR `/vibecode:rri`

Recommended RRI focus areas:

1. Product form: CLI / web app / local automation / API service?
2. Source files: images, PDFs, screenshots, scanned documents, mixed?
3. OCR languages: Vietnamese, English, mixed, handwriting?
4. Gemini role: OCR only, text cleanup, structured extraction, content generation, or all?
5. Hermes role: generate prompts, create files, send messages, schedule jobs, or other?
6. Output format: Markdown, JSON, text, DOCX/PDF, database records?
7. Security: where API keys live; any sensitive data requirements?
8. MVP acceptance criteria: what proves Phase 1 works?

---

## Quality Gate: Self-Review

- Completeness: 13/13 scan items addressed for an empty greenfield workspace
  - Tech stack with versions: N/A and explicitly stated
  - Routes/pages: none detected and explicitly stated
  - Database schema: none detected and explicitly stated
  - Patterns: none detected + future pattern questions listed
  - Code health: metrics listed
  - Context docs: parent README read and incorporated
  - Auto-answered requirements: listed
  - Constraints: listed
  - Risks/tech debt: listed
  - Sources cited with [SoT: ...]: yes
  - Standards subflow: not requested
  - Product subflow: not requested
- Cross-reference: Consistent with actual workspace scan and parent README
- Gaps: Critical product/requirements gaps remain because workspace is empty; proceed to `/vibecode:rri`
- Action needed: User should run RRI/requirements interview before VISION/BLUEPRINT/TIPs
---

# VISION PROPOSAL — BƯỚC 3 (VISION)

> Vibecode Kit v5.0 — BƯỚC 3 (VISION)
> Appended: `2026-05-05T10:29:25+07:00`
> Upstream: `01-REQUIREMENTS-MATRIX.md`
> Sample image: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`

## 1. PROJECT TYPE

Pattern classification: **Custom Mobile AI Utility / POC Web App**.

Closest Vibecode pattern: **Pattern B — SaaS Application**, but scoped down to a single-purpose POC without auth, billing, database, roles, or admin.

Why:
- It is an interactive web application, not a landing page/docs/blog/dashboard.
- It has a core workflow: capture → preview → OCR → structured result → export.
- It needs a server-side API route to protect `GEMINI_API_KEY`.
- It is greenfield, so no existing enterprise module constraints apply.

## 2. PRODUCT VISION

Build a mobile-first web POC that lets a user open a public URL on their phone, capture or upload a shipping/carton label photo, send it to Gemini 2.5 Flash Lite, and receive OCR + best-effort structured extraction.

The POC should prove three things:
1. Mobile browser capture works reliably enough for real carton labels.
2. Gemini 2.5 Flash Lite can OCR mixed Japanese + English/Latin logistics labels.
3. The app can return useful structured data without hallucinating missing fields.

## 3. MVP SCOPE

### IN SCOPE

| Domain | Screen/Capability | Priority | Source |
|---|---|---:|---|
| Mobile capture | Camera capture via mobile browser file input | P0 | REQ-001, REQ-002 |
| Upload | Upload/select existing image for sample testing | P0 | REQ-003 |
| Preview | Display selected image before OCR | P0 | REQ-004 |
| OCR API | Server route calls Gemini 2.5 Flash Lite | P0 | REQ-005, REQ-010 |
| Prompt/schema | Multilingual prompt for Japanese + English labels | P0 | REQ-006, REQ-021 |
| Extraction | Best-effort structured fields, unknown = `null` | P0 | REQ-008 |
| Results UI | Show raw OCR + structured JSON/field cards | P0 | REQ-007 |
| Export | Copy + export JSON/TXT/CSV | P1 | REQ-013, REQ-014 |
| Errors | Loading/error states for Gemini/API/parse failures | P0 | REQ-009 |
| Config | `.env.example` with Gemini key/model | P0 | REQ-011 |
| Deployment | Vercel-ready project | P0 | NFR-007 |
| Smoke tests | Minimal tests for schema/prompt/parser/API helpers | P1 | REQ-020 |

### OUT OF SCOPE FOR POC

| Item | Reason |
|---|---|
| User login/auth | Not needed for single-purpose POC |
| Database persistence | Stateless POC is faster and reduces data/privacy risk |
| Admin dashboard | No multi-user operations yet |
| Batch OCR | First prove one image end-to-end |
| Manual crop/rotate editor | Can be added after OCR baseline works |
| Barcode hardware-grade decoding | Defer; use Gemini/OCR first, optional dedicated decoder later |
| Long-term image storage | Avoid privacy/security overhead in POC |
| Complex analytics/reporting | Not part of validation goal |

## 4. LAYOUT ĐỀ XUẤT

Mobile-first single-page app:

```text
┌─────────────────────────────┐
│ Header                      │
│ OCR Label Scanner POC       │
│ Gemini 2.5 Flash Lite       │
├─────────────────────────────┤
│ Capture Card                │
│ [Take Photo / Upload Image] │
│ Tips: fill frame, no glare  │
├─────────────────────────────┤
│ Preview Card                │
│ [selected image preview]    │
│ [Scan with Gemini]          │
├─────────────────────────────┤
│ Status / Error Banner       │
│ scanning... / errors        │
├─────────────────────────────┤
│ Result Tabs                 │
│ [Fields] [Raw Text] [JSON]  │
├─────────────────────────────┤
│ Field Cards                 │
│ document_type               │
│ contract/order identifiers  │
│ barcode info                │
│ product code                │
│ size/quantity table         │
│ carton number               │
│ country of origin           │
│ inspection stamp            │
│ image quality warnings      │
├─────────────────────────────┤
│ Export Actions              │
│ [Copy] [JSON] [TXT] [CSV]   │
└─────────────────────────────┘
```

Desktop layout can be simple centered max-width container; the primary target is phone.

## 5. STYLE ĐỀ XUẤT

| Area | Proposal |
|---|---|
| Visual style | Clean utility app; high contrast; warehouse-friendly; minimal distractions |
| Font | Inter or system sans-serif for Latin; rely on browser fallback for Japanese glyphs |
| Colors | Blue primary `#2563EB`, neutral gray background, green success, red error |
| Components | Large touch targets, rounded cards, sticky bottom action button on mobile |
| Accessibility | Button labels explicit; loading state text; no color-only error signals |
| Capture UX | Clear instructions: fill the frame with label, avoid glare, keep phone parallel |

## 6. TECH STACK

Chosen stack from RRI:

| Layer | Technology | Rationale |
|---|---|---|
| Framework | Next.js App Router | One project for mobile UI + server API; Vercel-native |
| Language | TypeScript | Safer schema/result handling |
| Styling | Tailwind CSS | Fast mobile-first UI |
| AI SDK | `@google/genai` or official Google Gemini SDK | Server-side Gemini 2.5 Flash Lite call |
| Validation | Zod | Parse/validate Gemini JSON response |
| Tests | Vitest | Lightweight unit tests for parser/schema/export helpers |
| Deployment | Vercel | Public HTTPS URL for mobile camera testing |

Environment variables:

```text
GEMINI_API_KEY=...
GEMINI_MODEL=gemini-2.5-flash-lite
```

## 7. ARCHITECTURE VISION

```text
Mobile Browser
  │
  │ 1. capture/upload image
  ▼
Next.js Client Page
  │
  │ 2. preview + submit multipart/base64 payload
  ▼
Next.js Server Route: /api/ocr
  │
  │ 3. validate file size/type
  │ 4. build multilingual OCR prompt
  │ 5. call Gemini with image inline data
  ▼
Gemini 2.5 Flash Lite
  │
  │ 6. returns JSON-ish OCR/extraction
  ▼
Server Parser/Normalizer
  │
  │ 7. parse JSON, validate with Zod
  │ 8. fallback to raw_text + warnings if needed
  ▼
Client Result UI
  │
  ├─ Fields tab
  ├─ Raw Text tab
  ├─ JSON tab
  └─ Export: copy/json/txt/csv
```

Security boundary:

```text
Browser: never sees GEMINI_API_KEY
Server route: reads process.env.GEMINI_API_KEY
Vercel: stores GEMINI_API_KEY as encrypted env var
```

## 8. SAMPLE IMAGE OBSERVATIONS

Sample analyzed:
`/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`

Observed characteristics:
- Brown carton with a white structured logistics/carton label.
- Label includes Japanese field labels, English/Latin alphanumeric identifiers, numeric codes, barcode, size/quantity table, country-of-origin text, and red inspection stamp.
- Surrounding carton has green branding/printing that should be separated from the main white label.
- Realistic mobile capture issues: mild perspective skew, texture, glare/creases/tape marks, small barcode/text, partial crop of surrounding branding.

Implications:
- Prompt should distinguish `main_label`, `surrounding_box_printing`, `barcode_area`, and `inspection_stamp`.
- Schema should support tables, barcode metadata, stamp presence, image quality warnings, confidence/uncertainty, and raw vs normalized text.
- OCR must handle Japanese + English/Latin and preserve exact alphanumeric codes as much as possible.
- If uncertain, fields must be `null`; do not hallucinate.

## 9. PROPOSED OUTPUT SCHEMA VISION

For POC, use a practical but extensible schema:

```json
{
  "document_type": "shipping_label | carton_label | invoice | unknown",
  "languages_detected": ["Japanese", "English"],
  "raw_text": "string",
  "fields": {
    "contract_number": { "value": "string|null", "confidence": "high|medium|low|null" },
    "order_number": { "value": "string|null", "confidence": "high|medium|low|null" },
    "product_code": { "value": "string|null", "confidence": "high|medium|low|null" },
    "barcode": {
      "human_readable_text": "string|null",
      "decoded_value": "string|null",
      "confidence": "high|medium|low|null"
    },
    "carton_number": {
      "current": "number|null",
      "total": "number|null",
      "raw_text": "string|null",
      "confidence": "high|medium|low|null"
    },
    "country_of_origin": { "value": "string|null", "confidence": "high|medium|low|null" },
    "inspection_stamp": {
      "present": "boolean",
      "raw_text": "string|null",
      "date": "string|null",
      "confidence": "high|medium|low|null"
    }
  },
  "tables": {
    "size_quantity": [
      { "size": "string", "quantity": "number|null", "confidence": "high|medium|low|null" }
    ]
  },
  "image_quality": {
    "blur": "none|mild|moderate|severe",
    "glare": "none|mild|moderate|severe",
    "perspective_skew": "none|mild|moderate|severe",
    "cropping": "none|mild|moderate|severe"
  },
  "warnings": ["string"]
}
```

## 10. KEY DECISIONS TABLE

| Decision | Choice | Rationale |
|---|---|---|
| App type | Mobile-first single-page OCR POC | Directly matches user goal |
| Stack | Next.js + TypeScript + Tailwind | Fast POC + Vercel + server API boundary |
| AI model | Gemini 2.5 Flash Lite | User-selected model |
| API location | Next.js server route | Protects `GEMINI_API_KEY` |
| Persistence | None for MVP | Avoid privacy overhead; simpler POC |
| Extraction policy | Best-effort; unknown = `null` | User does not know all future label forms |
| Languages | Japanese + English | User-confirmed |
| Output | Screen + copy + JSON/TXT/CSV export | User-confirmed |
| Deployment | Vercel | Public HTTPS mobile testing |
| Testing | Parser/schema/export helper smoke tests | Minimum quality gate |

## 11. RISKS / TRADEOFFS

| Risk | Impact | Mitigation |
|---|---|---|
| Gemini returns invalid JSON | UI breaks or loses data | Zod validation + JSON repair/fallback raw text |
| Alphanumeric OCR confusion | Wrong identifiers | Preserve raw text; include confidence; avoid over-normalizing |
| Barcode not decoded reliably | Missing barcode value | Store OCR human-readable text; optional decoder later |
| Large mobile photos | Slow/costly requests | Client-side resize/compress before upload |
| Vercel body size/runtime limits | Upload/API failures | Limit file size; compress; clear error messages |
| Mixed Japanese/English layout | Field mapping errors | Prompt with explicit multilingual and table instructions |
| API key leakage | Security incident | Server-only env; no client exposure |

## 12. APPROVAL GATE

Recommended next step after user approval:

1. `/vibecode:blueprint` — write `BUILDER-HANDOFF.md` and `02-TASK-GRAPH.md`.
2. Then `/vibecode:tip` — generate implementation TIPs for Claude Code.

Do not generate TIPs until this VISION is approved.

## Quality Gate: Self-Review

- Completeness: 6/6 vision checklist items passed
  - Project type classified: yes — Custom Mobile AI Utility / Pattern B-lite
  - Tech stack proposed with rationale: yes
  - Architecture vision with ASCII diagram: yes
  - MVP IN/OUT scope tables: yes
  - Key decisions with rationale: yes
  - Appended to `00-PROJECT-CONTEXT.md`: yes
- Cross-reference: Consistent with Scan (`00-PROJECT-CONTEXT.md`) and RRI (`01-REQUIREMENTS-MATRIX.md`).
- Gaps: No blocking gaps for VISION. Blueprint should refine API contract, file limits, prompt text, and exact component/file structure.
- Action needed: User approval before `/vibecode:blueprint` and TIP generation.
