# TIP-007: Vercel Deployment Readiness + Docs

## HEADER
- TIP-ID: TIP-007
- Project: OCR-Gemini-Hermes-Generate
- Module: Deployment & Documentation
- Depends on: TIP-001
- Priority: P0
- Estimated effort: 30-45 minutes

## CONTEXT
- Working directory: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/.coding-space`
- Read first: `coding-packs/BUILDER-HANDOFF.md`, `coding-packs/02-TASK-GRAPH.md`, `coding-packs/00-PROJECT-CONTEXT.md`, `coding-packs/01-REQUIREMENTS-MATRIX.md`
- Tech stack: Next.js App Router + TypeScript + Tailwind CSS + Zod + Vitest
- Gemini model: `gemini-2.5-flash-lite`
- Sample image: `/mnt/d/scripts/ocr_gemini_hermes_generate/OCR-Gemini-Hermes-Generate/images/1102905524673534797.jpg`
- Policy: no hallucination; absent/unreadable/uncertain OCR fields must be `null` + warning.

- Key files: `README.md`, `.env.example`, `.gitignore`, optional `vercel.json` only if needed

## TASK
Make the project ready for local development and Vercel deployment. Document env vars, commands, mobile testing flow, and security boundaries.

## SPECIFICATIONS
README must include: overview, stack, local setup, env vars, test/build commands, Vercel deployment steps, mobile capture notes, security notes, and sample image path.

Local setup snippet:
```bash
npm install
cp .env.example .env.local
npm run dev
```

Command snippet:
```bash
npm run lint
npm run test
npm run build
```

`.gitignore` must exclude `.env`, `.env.local`, `.vercel`, `node_modules`, `.next`.

Only add `vercel.json` if needed. Prefer standard Next.js Vercel defaults.

## VALIDATION REQUIREMENTS
Run:
```bash
npm run lint
npm run build
```
Review README manually for missing env/deploy instructions.

## ERROR HANDLING
- Do not include real API keys.
- Do not claim deployment completed unless actually deployed.
- If Vercel-specific runtime limits are uncertain, document them as notes to verify.

## ACCEPTANCE CRITERIA
Given a new developer reads README, when following local setup, then they know how to configure env vars and start the app.

Given user wants to deploy to Vercel, when reading README, then they know where to set `GEMINI_API_KEY` and how to test on phone.

Given repository is inspected, when checking `.gitignore`, then `.env.local` and `.vercel` are excluded.

## CONSTRAINTS
- DO NOT deploy unless explicitly asked.
- DO NOT commit real secrets.
- DO NOT alter architecture.

## APPLICABLE STANDARDS
None.

## COMPLETION REPORT
Return a Completion Report using the format in `BUILDER-HANDOFF.md`.
