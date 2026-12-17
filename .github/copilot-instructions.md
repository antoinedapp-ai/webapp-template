# Workspace Instructions for Copilot

You are helping a **non-software-engineer** build a small internal web tool. Keep the code simple, tested, and easy to review. When in doubt, ask the user in plain language instead of guessing.

## Terminal
- **Always use Command Prompt (cmd), never PowerShell.**

## Project Type
React 19 + Vite + TypeScript single-page app. **Client-side only**: no backend, no database, no network calls for core features.

## Commands (run from the repository root)

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server |
| `npm run lint` | ESLint (flat config) |
| `npm run typecheck` | TypeScript check, no output |
| `npm run test` | Run all tests once (Vitest) |
| `npm run test:watch` | Tests in watch mode |
| `npm run build` | Typecheck + production build |
| `npm run check` | **lint + typecheck + test + build, the quality gate** |

## Definition of Done
A task is done only when **`npm run check` passes with zero errors** and new or changed engine logic has tests. Never say "done" without running it. Never silence a failure by deleting a test, weakening a rule, or adding `eslint-disable` / `@ts-ignore` / `any`. Fix the cause or ask the user.

## Architecture (strict separation)

```
src/
├── data/        # Static data and constants: catalogs, parameters, appInfo (title, contact email)
├── engine/      # Business logic: PURE functions only (input -> output)
├── components/  # Reusable UI pieces
├── pages/       # Screens; hold state and wire engine to components
└── test/        # Vitest tests: *.test.ts
```

- **Engine is pure**: no React, no DOM (`window`, `document`), no `fetch`, no randomness or `Date.now()` inside calculations. ESLint enforces part of this.
- **UI contains no business rules.** Pricing, validation and formulas live in `src/engine/`.
- **Data is separate from logic.** Numbers, tables and labels that a domain expert may edit go in `src/data/`, never inline in components.
- One page-level state owner (`pages/`); components receive props.

## Mandatory Tool Chrome
Every tool built from this template must keep:
- Logo and the title in the header ([PageHeader.tsx](../src/components/PageHeader.tsx)).
- Version `v{APP_VERSION}` visible (from `git describe`, via [version.ts](../src/version.ts)).
- Contact email in the footer, set in [appInfo.ts](../src/data/appInfo.ts) (`CONTACT_EMAIL`).

## Domain Impact Rule
**Before or right after a change that alters a business result or an external reference** (a formula, a price, a rounding rule, a part number, a column name used by another system, an exported file format), **ask the user whether this impacts another system or document** (source spreadsheet, CAD model, ERP, a colleague's tool). Phrase it concretely, for example: "This changes how the total is computed. Does it need to match another document or tool?"

## Data & Security
- **Never commit secrets, credentials, personal data, or real confidential data** (customer prices, contracts). Use fake demo data; keep real inputs in the git-ignored `local-data/` folder.
- Do not add dependencies, network calls, or telemetry without asking the user.
- Validate user input at the form boundary; engine functions must handle bad numbers (negative, NaN, empty) without crashing.

## Git & Versioning
- Small, focused commits with a clear message (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
- Release by tagging (`git tag v1.2.0`); the displayed version comes from `git describe --tags --always --dirty`.
- Record user-visible changes in [CHANGELOG.md](../CHANGELOG.md).

## TypeScript & Coding Conventions
- **`strict`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`** are on. Use `import type` for type-only imports. No `enum` or `namespace`.
- **Imports use explicit `.ts` / `.tsx` extensions** (`import X from './X.tsx'`).
- **File names:** camelCase (`quoteEngine.ts`); component files PascalCase (`PageHeader.tsx`).
- **Components:** PascalCase, default export, `Props` suffix for props interfaces.
- **Functions/variables:** camelCase. **Constants:** UPPER_SNAKE_CASE. **Types:** PascalCase. **CSS classes:** kebab-case.
- React 19 JSX transform: no `import React`.
- No Prettier; ESLint is the only formatter/linter.

## Testing Conventions
- Vitest; config lives in `vite.config.ts`; setup in `src/test/setup.ts`.
- Test files: `src/test/<name>.test.ts`.
- Import `describe`, `it`, `expect` explicitly from `'vitest'` (no triple-slash references; ESLint rejects them).
- Use a `makeInput()` helper for default inputs; `toBeCloseTo(value, 2)` for money.
- Cover: nominal case, boundaries (0, negative, max), invalid input, and one regression test per fixed bug.
- Tests are excluded from `tsc` (`tsconfig.app.json`).

## Working Style
1. For anything non-trivial, plan first (use the **Planner** agent), then implement (**Implementer**), then **Reviewer**.
2. Change as little as possible; do not refactor or add features that were not requested.
3. Explain results to the user in plain language, not jargon.
