# OCR-Gemini-Hermes-Generate Coding Packs — Vibecode Kit v5.0

> AI Quality Command Center — Coding Packs for Mobile OCR Label Scanner POC
> Generated from Vibecode Kit v5.0 framework

## How to Use

### Power Triangle

```text
CON NGUOI (Chu nha)          ← You: Approve, decide, relay
      |
  ----+----
  |        |
CLAUDE CHAT               CLAUDE CODE
(Chu thau)                (Tho thi cong)
Design, interview         Implement TIPs
Orchestrate               Self-test, report
```

## Current Workflow Status

| Step | Status | Artifact |
|---|---|---|
| 1. SCAN | Done | `00-PROJECT-CONTEXT.md` |
| 2. RRI | Done | `01-REQUIREMENTS-MATRIX.md` |
| 3. VISION | Approved | appended in `00-PROJECT-CONTEXT.md` |
| 4. BLUEPRINT | Done | `BUILDER-HANDOFF.md` |
| 5. TASK GRAPH | Drafted | `02-TASK-GRAPH.md` |
| 6. BUILD | Ready | `tips/TIP-001` through `TIP-008` generated |
| 7. VERIFY | Not started | `reports/verify-*.md` |
| 8. REFINE | Not started | updated TIPs/reports |

## Execution Order

1. Review `00-PROJECT-CONTEXT.md` for Scan + approved Vision.
2. Review `01-REQUIREMENTS-MATRIX.md` for RRI decisions.
3. Review `BUILDER-HANDOFF.md` for architecture contract and builder rules.
4. Review `02-TASK-GRAPH.md` for planned TIP order.
5. Generate TIP files under `tips/`.
6. Paste each TIP into Claude Code in dependency order.
7. Builder returns Completion Report into `reports/`.
8. Run `/vibecode:verify` after implementation.

Recommended TIP order:

```text
TIP-001 Project Foundation
TIP-002 OCR Schema + Prompt + Parser
TIP-003 Gemini OCR API Route
TIP-004 Export Helpers
TIP-005 Mobile Capture + Preview UI
TIP-006 Result UI + Export Actions
TIP-007 Vercel Deployment Readiness + Docs
TIP-008 Verification with Sample Image
```

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Validation | Zod |
| Tests | Vitest |
| AI model | Gemini 2.5 Flash Lite |
| Deployment | Vercel |

## Source Documents

- Scan + Vision: `00-PROJECT-CONTEXT.md`
- Requirements: `01-REQUIREMENTS-MATRIX.md`
- Blueprint / Builder contract: `BUILDER-HANDOFF.md`
- Task graph: `02-TASK-GRAPH.md`
- Sample image: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`

---

*Updated: 2026-05-05T10:31:26+07:00 | Framework: Vibecode Kit v5.0 | Project: OCR-Gemini-Hermes-Generate*
