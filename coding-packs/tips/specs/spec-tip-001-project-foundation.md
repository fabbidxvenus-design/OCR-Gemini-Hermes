# SPEC: TIP-001 Project Foundation

[SPEC] [RED] Behavioral specifications derived from `TIP-001-project-foundation.md`.

## AC-001: Project files exist at workspace root
- Given: the working directory is the coding workspace root
- When: the foundation task is complete
- Then: required Next.js root files and folders exist without nesting in another app folder

## AC-002: Package scripts are available
- Given: `package.json` exists
- When: reading npm scripts
- Then: `dev`, `build`, `start`, `lint`, and `test` scripts exist

## AC-003: Environment template is safe
- Given: `.env.example` exists
- When: reading its contents
- Then: it contains `GEMINI_API_KEY` and `GEMINI_MODEL=gemini-2.5-flash-lite` and no real secret

## AC-004: Git ignore protects local secrets and build outputs
- Given: `.gitignore` exists
- When: reading its contents
- Then: `.env`, `.env.local`, `.vercel`, `node_modules`, and `.next` are ignored
