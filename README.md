# Vibe-coding starter template (React + Vite + TS)

> Starter template for internal web tools, built with AI assistance (vibe coding) in a
> safe, reviewable way. Use it to start your own tool — the steps below take you from an
> empty template to a tool deployed on GitLab Pages.

## 1. Quick start — copy → run → build → deploy

**1. Make your own copy (GitLab).**
On this project page click **Use this template** (top-right) to create a standalone new
project under your own group/user, named after your tool.
- No **Use this template** button? The project isn't flagged as a *Template* yet — ask
  the owner to enable **Settings → General → Advanced → Templates**, or just click
  **Fork** instead. Either way you end up with a copy you own.

**2. Clone your copy.**
```
git clone <your-new-project-url>
cd <your-new-project-name>
```

**3. Install and run it locally.** (Windows: use Command Prompt, not PowerShell.)
```
npm install
npm run dev
```
Open the printed `http://localhost:5173/` URL.

**4. Rename and configure the template bits.**
- `package.json` → `name`.
- `index.html` → `<title>`.
- `src/data/appInfo.ts` → `APP_TITLE` and `CONTACT_EMAIL`.
- `vite.config.ts` → `base`. It defaults to `'./'` (relative), which works under any
  GitLab Pages subpath with no change. Only set `base` (or the `VITE_BASE` env var) if
  you need a fixed absolute path like `/power-conversion/<your-project-name>/`.
- Keep the logo, version number and contact email in the header/footer — they
  are shown on every tool.

**5. Build your tool.**
Replace the demo quote calculator (`src/pages/QuotePage.tsx`, `src/engine/quoteEngine.ts`,
`src/data/demoCatalog.ts`) with your own logic and tests. Keep business logic in
`src/engine` (pure functions), static data in `src/data`, and UI in
`src/components`/`src/pages`. Definition of Done: `npm run check` passes (lint +
typecheck + test + build).

**6. Publish to GitLab Pages.**
Pages deploys **on tags only**. Push your branch, then tag to deploy:
```
git push origin main
git tag v1.0.0
git push origin v1.0.0
```
If the deployed page is blank, the `base` path in `vite.config.ts` is the usual cause
(see `public/404.html`).

## 2. How to work with Copilot
Open Copilot Chat in **Agent** mode and pick a custom agent:

| Step | Agent | What it does |
|---|---|---|
| 1 | **Planner** | Asks you questions and writes a plan. Changes nothing. |
| 2 | **Implementer** | Writes tests first, then code, then runs `npm run check`. |
| 3 | **Reviewer** | Checks the changes against the rules before you commit. |

Migrating an Excel tool? Ask Copilot to use the `extract-vba` skill (analyse the
workbook), then `porting-excel-to-engine` (reproduce its results in code with tests).

## 3. The rules (enforced by the AI instructions and by `npm run check`)
1. **Logic lives in `src/engine`** as pure functions, with tests. Screens only display.
2. **Static data lives in `src/data`**.
3. **Done = `npm run check` passes** (lint, types, tests, build).
4. Never commit secrets or real confidential data. Put real files in `local-data/` (git-ignored).
5. If a change alters results used elsewhere (Excel, CAD, ERP), Copilot must ask you.
6. Small commits; tag releases (`git tag v1.0.0`) and the version appears in the app.

## 4. Folder map
```
src/data         static data and constants
src/engine       pure logic (no React/DOM)
src/components   reusable UI
src/pages        screens (state owner)
src/test         Vitest tests
.github          Copilot instructions, agents, skills
```
