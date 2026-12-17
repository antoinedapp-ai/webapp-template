---
name: porting-excel-to-engine
description: "Port Excel formulas, lookups and VBA logic into a pure TypeScript engine function with equivalence tests against the spreadsheet. Use when: migrating an Excel calculator/configurator to a web tool, reproducing a spreadsheet result in code, or validating that the code matches the Excel."
---

# Porting Excel logic to a pure engine

Goal: the web tool gives **the same numbers as the Excel**, provably, with the logic isolated in `src/engine/`.

## Rules
- The Excel file is the **source of truth** until the user says otherwise. Do not "improve" formulas silently.
- No real confidential workbooks or prices in the repo. Use anonymised or fake values, or keep the workbook in git-ignored `local-data/`.
- To analyse a workbook (sheets, formulas, VBA), use the [extract-vba](../extract-vba/SKILL.md) skill.
- Apply the **Domain Impact Rule**: any deviation from the Excel result must be agreed with the user.

## Workflow
1. **Inventory inputs and outputs.** Table: Excel cell/name -> meaning -> unit -> type -> allowed values -> TS field name. Ask the user about anything unclear.
2. **Trace formulas.** For each output, list its formula chain (`=SUM(...)`, `VLOOKUP`, `IF`, rounding). Note Excel behaviours: rounding (`ROUND` vs float), blank cells = 0, text-vs-number, `VLOOKUP` approximate match, hidden sheets.
3. **Extract static data** (lookup tables, rates, price lists) into `src/data/` as typed constants.
4. **Capture reference cases from Excel**: at least 5 input sets (default, typical, each boundary, each option on/off). Record the exact Excel outputs. Store as fixtures in the test file with a comment naming the workbook, sheet, cell and date.
5. **Write the equivalence tests first** (`src/test/<name>Equivalence.test.ts`) using `toBeCloseTo(excelValue, 2)`.
6. **Implement the pure function** in `src/engine/` (no React, no DOM). Make the tests pass.
7. **Report differences.** If a value cannot match, explain why (rounding, VBA side effect, missing data) and ask the user. Never adjust expected values to match the code.
8. **Wire the UI** to the engine; keep formulas out of components.

## Pitfalls
- **Baseline + delta shortcuts** (known total for a default config plus adjustments) are fragile. Use them only with explicit user agreement, and test each variation against Excel.
- Float arithmetic: round only where Excel rounds, at the same step.
- Units and currency: keep one unit per field and name it (`priceCzk`, `lengthMm`).
- Date and locale: Excel decimal comma vs JS dot; parse input explicitly.
- VBA macros that mutate cells or call other workbooks are logic too: document and port or consciously drop them.

## Done when
Every reference case from Excel is a passing test, differences are documented and approved, and `npm run check` passes.
