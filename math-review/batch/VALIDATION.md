# Math batch validation — 3 December 2026

These are automated browser and source-review checks, not a user study with the two designers. Browser previews intercepted local specs.js and guide-links.js; other application files came from the existing deployed site. No test record was submitted to GitHub.

## Passed

- All 12 Math categories opened through spec deep links at 1440 px width; target cards existed, no page-width overflow, no captured JavaScript page errors.
- Points, graphs, construction and sequences had no page-width overflow at 390 px width. This checks layout containment, not every visual detail.
- Both new construction screenshots loaded with their grade-specific captions.
- Construction table rendered round joins, centered alignment, black points and links to shared marker rules.
- Downloads opened as a side pane while the construction URL stayed unchanged; Escape closed it.
- Clicking the construction point-color control wrote #000000 to the clipboard. Embedded number-line grade-cell hex values were separately confirmed as copy controls.
- Inline construction editor included new rows, images and grade columns.
- Created an unsaved Text property group with CK12 family, 18 px size and #999999 color; added a Drive link and a small .ai test attachment. Preview contained the grouped values, reference link, attachment name, grade rows and both screenshots without requiring a token.
- Discarded the test draft and canceled editing; no construction draft key remained. No test spec was published.
- In-memory proposal pilot passed graph creation, shared rules, figure, palette insertion, duplicate and stale-order checks.
- JavaScript syntax and git whitespace checks passed.
- All 114 Word media files are byte-identical to their archived website assets.

## Still required before claiming comprehensive workflow verification

- Add-new-spec form and successful save path, using intercepted network writes only.
- Draft reload/restore, token exclusion and file reattachment warning in that workflow.
- Search, sidebar scroll retention, image lightbox and keyboard checks across graph variants.
- Visual review at desktop and narrow sizes; absence of overflow alone is not a usability verdict.
- Authenticated Drive access cannot be established by the automated fetch used here.

## Inventory delta from batch baseline

- Categories 12 → 12; cards 32 → 32.
- Standard property rows 218 → 220: construction measurement-label size and construction point color.
- Grade-comparison rows 41 → 43: construction line/arc join and stroke alignment.
- Unique card image paths 79 → 81: Grade 7 and Grade 8 construction callouts.
- Source figures/media preserved; no deletions.

## Final release checks

- Add-new-spec form: created a graph with the bar/histogram Shape preset, grade scope and screenshot. Intercepted both GitHub reads and writes; the captured record retained 2 px solid stroke, matching #FF6666 fill/stroke and 30% fill opacity. Simulated success cleared the draft. No actual API write occurred.
- Reload and restore recovered the graph name, grade scope and grouped preset. The fake token was absent from stored draft data and empty after reload; the reattachment warning displayed.
- Searching fraction bar returned the corrected number-line property. Construction image preview opened and closed with Escape.
- Graph sidebar listed vertical, horizontal, double and grouped bars, histogram and pie subsections.
- These final checks supersede the first three pending workflow bullets above, within the exercised cases. Full cross-browser/keyboard coverage and a real two-designer usability session remain follow-up work, not claims made by this release.
- Authenticated Drive access and the documented unresolved specification choices remain deferred. Existing approved values are preserved.
