---
name: extract-vba
description: "Analyze Excel workbooks (.xlsm/.xlsb/.xlsx): extract VBA macros, document sheets, formulas, named ranges and data flows. Use when: asked to read/analyze/document any Excel file, extract business logic from a spreadsheet, or reverse-engineer an Excel calculator before porting it to code."
---

# Extract & analyze Excel workbooks

Read-only analysis. **Never modify the workbook.** Workbooks may be confidential: keep them in the git-ignored `local-data/` folder and do not paste real prices or customer data into committed files.

## Tools
| Tool | Purpose | Install |
|---|---|---|
| `olevba` (oletools) | Extract VBA source from `.xlsm` | `pip install oletools` |
| `oleid` | Detect file type and macro presence | included with oletools |
| `unzip` / 7-Zip | `.xlsx`/`.xlsm` are ZIP archives; inspect internal XML | OS / 7-Zip |

Alternative without Python: unzip the file and read `xl/workbook.xml`, `xl/worksheets/sheetN.xml`, `xl/sharedStrings.xml`.

## Phase 1: Reconnaissance
- `oleid "local-data/file.xlsm"`: file type, macros present?
- List ZIP contents; key parts:

| Path | Content |
|---|---|
| `xl/vbaProject.bin` | VBA macros |
| `xl/workbook.xml` | Sheet names, order, hidden state, named ranges |
| `xl/worksheets/sheetN.xml` | Cell values and formulas |
| `xl/sharedStrings.xml` | Text strings |
| `xl/externalLinks/` | Links to other workbooks |
| `xl/connections.xml` | Data connections / Power Query |

- Decide the role: master (drives other files), template (sub-calculator) or standalone.

## Phase 2: Sheet structure
Document every sheet:

| # | Sheet | Purpose | Hidden? | Input range | Calculation range | Output range |
|---|---|---|---|---|---|---|

Check for hidden / `veryHidden` sheets: they often hold lookup tables.

## Phase 3: Cells and columns
- Column inventory per sheet: header, purpose, type, example.
- Named ranges (`<definedName>` in `workbook.xml`): more meaningful than cell addresses.
- Data validations (drop-down lists, min/max): they reveal allowed parameter values.
- Conditional formatting and cell comments: often hold hidden business rules.

## Phase 4: VBA
```bash
olevba "local-data/file.xlsm"
```
For each macro record: trigger (button, `Workbook_Open`, `Worksheet_Change`), cells read, cells written, other workbooks opened, external systems (ADODB, HTTP, file system), hardcoded paths, and any `Application.Calculation = xlManual` / `EnableEvents = False`.

## Phase 5: Data flow
- Inside the workbook: which sheet feeds which (formula references).
- Between workbooks: push/pull macros, external links.
- External dependencies: network paths, databases, web services.
- Undocumented assumptions: magic numbers, fixed ranges, hardcoded paths.

## Deliverable
Write a short analysis (outside any confidential data) with:
1. Overview (file, role, macros yes/no)
2. Sheet table (Phase 2)
3. Inputs -> outputs list with units
4. Macro reference (trigger, reads, writes, externals)
5. Data-flow sketch
6. Business rules summary
7. Risks (hardcoded paths, destructive macros, fixed waits, missing validation)

Next step: use the [porting-excel-to-engine](../porting-excel-to-engine/SKILL.md) skill.

## Troubleshooting
| Symptom | Fix |
|---|---|
| `olevba: command not found` | `pip install oletools`, then reopen the terminal |
| Garbled text in terminal | Redirect to a file: `olevba file.xlsm > local-data/analysis.txt` |
| "not a compound document" | File is `.xlsx` (no macros) |
