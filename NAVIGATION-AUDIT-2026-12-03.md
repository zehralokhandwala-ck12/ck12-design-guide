# Navigation usability audit — 3 December 2026

Reviewed the live implementation and tested local changes at 1440 px and 390 px widths using the design-critique framework. This is an expert/browser audit, not a study with the two designers.

## Findings corrected

| Issue | Change |
|---|---|
| Active category subheadings had no collapse control | Added an explicit keyboard-operable plus/minus button with expanded state and accessible name. Clicking the active category also toggles its subheadings. Collapse preference persists while navigating in the current page session. Subject groups retain their own collapse control. |
| Pie charts mixed into Graphs | Moved Pie Chart and its palette into a separate Pie Charts category. Existing spec IDs and deep links remain valid. |
| Palette editing hard-coded Graphs | Editor links use each palette's actual category. Old pie editing URLs and historical pie change records resolve to the new category. |
| Global actions and breadcrumb competed on one row | Separated prominent primary actions from the contextual back link and breadcrumb below. |
| Primary links too small/light | Overview, Downloads and Add spec use 17 px bold text and 44 px minimum targets; mobile uses 16 px bold. |
| No clear return from subject/category | Added subject category overview pages and explicit Back to subject / Back to overview links. Breadcrumb ancestors are links; only the current location has aria-current. |
| Grid/axis wording unclear | Changed to Graph grid and axis settings. “Axes” is grammatically valid, but the longer label makes the content explicit. |
| Long download label crowds mobile | Visible label is Downloads; its accessible name and side pane retain the current subject. |
| Taller header could obscure deep-linked cards | Reading scroll offset follows header height, with a small gap above the target card. |
| Opening a subject overview could leave its sidebar closed | The selected subject group opens on its overview. |

## Verification

- Collapse and reopen work with both explicit control and active category link.
- Pie chart deep link resolves to Pie Charts; Graphs no longer renders pie cards.
- Palette add/edit links point to pie-charts; old graphs-category edit URL correctly selects Pie Charts and the original target.
- Subject → category → subject → overview navigation works.
- Desktop screenshot reviewed for toolbar hierarchy, sidebar placement and spacing; mobile screenshot reviewed for wrapping and reading area.
- At 390 px, no page-width overflow; deep-linked grouped-bar card begins below the sticky header.
- Proposal pilot passes with pie category updated; syntax and whitespace checks pass.

## Follow-up opportunities

- Sequence comparison row labels are long on narrow screens. A role-first typography matrix would be easier to scan; keep source-specific roles distinct during that later redesign.
- Authentication-dependent Drive downloads still need checking with both designers' accounts.
- A short task walkthrough with both designers remains useful; automated checks do not establish real-world usability.
