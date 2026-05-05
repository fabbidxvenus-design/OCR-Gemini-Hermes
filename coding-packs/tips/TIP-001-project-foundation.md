# TIP-001: Project Foundation

## HEADER
- TIP-ID: TIP-001
- Project: OCR-Gemini-Hermes-Generate
- Module: Foundation
- Depends on: None
- Priority: P0
- Estimated effort: 45-60 minutes

## CONTEXT
- Working directory: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`
- Read first: `coding-packs/BUILDER-HANDOFF.md`, `coding-packs/02-TASK-GRAPH.md`, `coding-packs/00-PROJECT-CONTEXT.md`, `coding-packs/01-REQUIREMENTS-MATRIX.md`
- Tech stack: Next.js App Router + TypeScript + Tailwind CSS + Zod + Vitest
- Gemini model: `gemini-2.5-flash-lite`
- Sample image: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`
- Policy: no hallucination; absent/unreadable/uncertain OCR fields must be `null` + warning.


## TASK
Initialize the greenfield Next.js application foundation inside the working directory. Create the baseline project structure, package scripts, TypeScript config, Tailwind CSS, Vitest, and environment template required for the rest of the OCR POC.

## SPECIFICATIONS

### Required implementation
1. Initialize a Next.js App Router project in the working directory, not in a nested app folder.
2. Use TypeScript.
3. Configure Tailwind CSS.
4. Configure Vitest for unit tests.
5. Create folders: `components/`, `lib/`, `test/`, `app/api/ocr/`.
6. Create `.env.example`:
   ```text
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-2.5-flash-lite
   ```
7. Create/update `.gitignore` to exclude `.env`, `.env.local`, `.vercel`, `node_modules`, `.next`.
8. Create basic `app/page.tsx`, `app/layout.tsx`, `app/globals.css` so the app builds.
9. Add npm scripts: `dev`, `build`, `start`, `lint`, `test`.

### Dependencies allowed
- Next.js, React, React DOM
- TypeScript
- Tailwind CSS
- Vitest
- ESLint config compatible with Next.js

## VALIDATION REQUIREMENTS
Run:
```bash
npm run lint
npm run test
npm run build
```
If any command is unavailable, add it. If any command fails because the freshly generated template needs config fixes, fix it in this TIP.

## ERROR HANDLING
- Do not commit or create real API keys.
- If npm scaffolding prompts, choose defaults matching the stack contract.
- If Tailwind setup differs by current Next.js version, use the current generated convention and document it in Completion Report.

## ACCEPTANCE CRITERIA
Given an empty working directory, when TIP-001 is complete, then a Next.js + TypeScript + Tailwind app exists at the working directory root.

Given dependencies are installed, when running `npm run lint`, `npm run test`, and `npm run build`, then all commands complete successfully or documented template-only warnings are explained.

Given `.env.example` exists, when inspecting it, then it contains `GEMINI_API_KEY` and `GEMINI_MODEL=gemini-2.5-flash-lite` but no real secret.

## CONSTRAINTS
- DO NOT implement Gemini OCR yet.
- DO NOT build the full UI yet.
- DO NOT add auth, database, or admin features.
- DO NOT place app source outside `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`.

## APPLICABLE STANDARDS
None.

## COMPLETION REPORT
Return a Completion Report using the format in `BUILDER-HANDOFF.md`.
