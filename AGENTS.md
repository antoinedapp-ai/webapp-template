# AGENTS.md

Full rules: [.github/copilot-instructions.md](.github/copilot-instructions.md). Summary for any coding agent:

- Terminal: Windows `cmd`, not PowerShell.
- Client-side React + Vite + TypeScript app. No backend.
- Keep `src/data` (static data), `src/engine` (pure logic, no React/DOM), `src/components` + `src/pages` (UI, no business rules) separate.
- Every engine function has a Vitest test in `src/test/`.
- **Definition of Done: `npm run check` passes** (lint + typecheck + test + build).
- Do not weaken lint/TS rules or delete tests to make checks pass.
- No secrets or real confidential data in the repo.
- Keep the header (logo, title, version) and the footer (contact email).
- Ask the user before changing anything that alters business results or external references (Domain Impact Rule).

Agents available in [.github/agents](.github/agents): `Planner`, `Implementer`, `Reviewer`.
Skills available in [.github/skills](.github/skills): `porting-excel-to-engine`, `extract-vba`.
