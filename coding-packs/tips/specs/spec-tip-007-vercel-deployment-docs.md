# SPEC: TIP-007 Vercel Deployment Readiness + Docs

[CORE] Source TIP: `TIP-007-vercel-deployment-docs.md`
[DECISION] Tier: STANDARD — deployment/security documentation plus repository readiness checks; no external deploy allowed.

## AC-001: README explains project and stack
- Given: a new developer opens `README.md`
- When: they read the overview
- Then: they see OCR Gemini POC purpose, stack, Gemini 2.5 Flash Lite model, and sample image path

## AC-002: README local setup is actionable
- Given: a developer wants to run locally
- When: they read setup instructions
- Then: they know to run `npm install`, `cp .env.example .env.local`, set env vars, and run `npm run dev`

## AC-003: README includes validation commands
- Given: a developer wants to verify changes
- When: they read validation docs
- Then: they see `npm run lint`, `npm run test`, and `npm run build`

## AC-004: README explains Vercel deployment without claiming deployment happened
- Given: the user wants to deploy to Vercel
- When: they read deployment steps
- Then: they know how to import the project, set `GEMINI_API_KEY` in Vercel env, deploy, and test on a phone; the docs do not claim this repo is already deployed

## AC-005: README documents security boundaries and runtime notes
- Given: someone reviews security posture
- When: they read security notes
- Then: they see server-side-only API key handling, no client Gemini calls, no auth/database in MVP, no real secrets, and uncertain Vercel runtime limits noted as verify-before-production

## AC-006: env and gitignore are safe
- Given: repository files are inspected
- When: checking `.env.example` and `.gitignore`
- Then: `.env.example` contains placeholder values only, and `.gitignore` excludes `.env`, `.env.local`, `.vercel`, `node_modules`, and `.next`

## AC-007: Vercel defaults are preferred
- Given: this is a standard Next.js app
- When: checking project config
- Then: no `vercel.json` is added unless needed
