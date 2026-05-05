# OCR-Gemini-Hermes-Generate

Mobile-first OCR Label Scanner POC for capturing or uploading carton labels, shipping labels, and invoices from a phone browser, then extracting best-effort structured data with Gemini.

This project is intentionally small: no auth, no database, no admin dashboard, and no batch OCR in the MVP.

## Overview

The app lets a tester:

1. Open the web app on a phone.
2. Capture or upload a label/invoice photo.
3. Send the image to the local Next.js server route `/api/ocr`.
4. Run OCR with Gemini 2.5 Flash Lite on the server side.
5. Review structured OCR fields, raw text, JSON, warnings, and confidence markers.
6. Copy or download results as JSON, TXT, or CSV.

OCR extraction is best-effort. If a value is absent, unreadable, or uncertain, the app must keep it as `null` and surface warnings instead of hallucinating.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Zod
- Vitest
- Gemini REST API through a server-only adapter
- Model: `gemini-2.5-flash-lite`

## Sample Image

Sample image path for local testing:

```text
/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg
```

## Local Setup

From this workspace:

```bash
cd /mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space
npm install
cp .env.example .env.local
npm run dev
```

Then open:

```text
http://localhost:3000
```

For phone testing on the same Wi-Fi/LAN, start the dev server with a network host:

```bash
npm run dev -- --hostname 0.0.0.0
```

Then open the machine LAN URL from the phone, for example:

```text
http://YOUR_COMPUTER_LAN_IP:3000
```

## Environment Variables

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

Required server-side variables:

```bash
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash-lite
```

Notes:

- Put the real Gemini key only in `.env.local` for local development.
- Put the real Gemini key only in Vercel Environment Variables for deployment.
- Do not commit real secrets.
- Do not expose `GEMINI_API_KEY` to client code.
- Do not prefix this key with `NEXT_PUBLIC_`.

## Validation Commands

Run before handing off or deploying:

```bash
npm run lint
npm run test
npm run build
```

Current lint command uses ESLint flat config via:

```bash
eslint .
```

Do not assume `next lint` is available.

## Vercel Deployment Steps

This repo is ready for standard Next.js deployment on Vercel defaults. A custom `vercel.json` is not required at this time.

1. Push the project to a Git provider connected to Vercel.
2. In Vercel, choose `Add New...` → `Project`.
3. Import this project.
4. Keep the default Framework Preset as `Next.js`.
5. Set the project root to this app workspace if deploying from the parent repository:
   ```text
   .coding-space
   ```
6. Add Environment Variables in Vercel:
   ```text
   GEMINI_API_KEY=[REDACTED]
   GEMINI_MODEL=gemini-2.5-flash-lite
   ```
7. Deploy from the Vercel dashboard.
8. After deployment, open the Vercel URL on a real phone and test:
   - camera capture
   - image upload from library
   - scan request
   - result tabs
   - copy JSON
   - download JSON/TXT/CSV
   - error behavior when API key is missing or OCR fails

Important: this documentation does not claim that deployment has been completed. Deploy only when explicitly requested.

## Mobile Capture Notes

For best OCR results:

- Fill the frame with the white label or invoice area.
- Avoid glare and heavy shadows.
- Keep the phone parallel to the carton or paper surface.
- Make barcode text, order numbers, and size/quantity tables readable.
- Crop or compress images larger than 8MB if OCR upload fails.

On iOS/Android, the app provides camera and upload inputs. Browser behavior can vary by device, browser, and HTTPS availability. For real testing, use the deployed HTTPS Vercel URL when possible.

## Security Boundaries

- `GEMINI_API_KEY` is server-side only.
- Browser/client code posts images only to the local server route `/api/ocr`.
- Client code must not call Gemini directly.
- Client code must not import server-only Gemini adapters.
- Real API keys must never be committed.
- `.env`, `.env.local`, `.vercel`, `node_modules`, and `.next` are ignored by git.
- No auth and no database are included in this MVP.
- OCR results remain in the browser session unless the user copies or downloads them.

## Vercel Runtime Notes to Verify Before Production

This POC is intended for lightweight phone testing. Before production use, verify current Vercel and Gemini limits for:

- request body size / image upload size
- serverless function duration
- concurrency and rate limits
- Gemini API quota and billing
- regional latency for the test users

If those limits are too strict for larger images or slower OCR responses, reduce image size before upload or revisit the deployment architecture.

## Project Structure

```text
app/
  api/ocr/route.ts        # server route for OCR
  page.tsx                # mobile capture/result UI
components/
  CapturePanel.tsx
  ImagePreview.tsx
  StatusBanner.tsx
  ResultTabs.tsx
  FieldCards.tsx
  ExportActions.tsx
lib/
  gemini.ts               # server-only Gemini REST adapter
  ocrApi.ts               # API request handling
  ocrPrompt.ts            # prompt builder
  ocrSchema.ts            # Zod OCR contract
  parseGemini.ts          # robust Gemini JSON parser
  export.ts               # JSON/TXT/CSV export helpers
  image.ts                # image validation helpers
test/
  *.test.ts               # Vitest coverage for contract, parser, API, UI, export, docs
coding-packs/
  tips/                   # zflow TIP specs and state
  reports/                # completion reports
```

## Troubleshooting

### `MISSING_API_KEY`

Set `GEMINI_API_KEY` in `.env.local` locally or in Vercel Environment Variables for deployment, then restart/redeploy.

### Upload fails for a large image

Crop or compress the image. The UI warns for images larger than 8MB.

### Build or install fails because disk is full

Clean local build artifacts such as `.next` and ensure the drive has enough free space before running `npm install` or `npm run build`.
