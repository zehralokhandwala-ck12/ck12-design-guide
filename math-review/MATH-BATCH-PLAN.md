# Math documentation — consolidated change batch

Started 3 December 2026. **Local work only; one consolidated push after implementation and validation.** Previously published decisions are the baseline, not changes waiting to be published again.

## Release scope

The source-backed correction batch is ready for one consolidated release. The list below retains the broader audit backlog; unchecked items are not claimed complete. Scope and evidence: [change list](batch/CHANGE-LIST.md), [validation](batch/VALIDATION.md), [source reconciliation](batch/SOURCE-RECONCILIATION.md).

Explicit follow-ups: authenticated Drive access, unresolved graph endpoint / strict-boundary / single-line-color / horizontal-category-clearance decisions, exhaustive cross-browser accessibility testing and a two-designer usability session. They do not change the approved corrections in this batch.

## Current status

- [x] Phase 1: effective website inventory and local reference checks.
- [ ] Phase 2: finish source-by-source reconciliation and assemble one decision list.
- [ ] Phase 3: implement approved content and table changes consistently.
- [ ] Phase 4: verify screenshot placement and resource availability.
- [ ] Phase 5: finish the Math authoring workflow checks.
- [ ] Phase 6: regression testing, review summary and one GitHub push.

Inventory: **12 categories, 32 cards, 218 property rows, 41 grade-comparison rows, six source documents and 115 cataloged source-figure placements**. There are 79 distinct image paths referenced by current Math cards. These are different measures: archive coverage does not require every historic duplicate to appear on a card.

The initial local check found no missing referenced image files or broken shared-rule IDs. It does not prove that all rules have been extracted, images are correctly captioned, or Drive links are accessible.

Artifacts: [inventory](batch/inventory.json), [property ledger](batch/properties.tsv). Regenerate from the repository root with `node scripts/audit-math.cjs`. The ledger contains the effective values after graph updates and published edits; reader-only formatting is not counted as new content.

Second local pass: clarified fraction-bar and sequence roles, restored remaining source-backed CK12 font names, and added the missing construction measurement-label size. Current inventory: 220 property rows, 43 grade-comparison rows and 81 distinct card image paths; baseline counts below remain for comparison.

Partial source audit and local corrections: [reconciliation ledger](batch/SOURCE-RECONCILIATION.md). Canvas guidance, exact CK12 label font names and placement-based measurement alignment corrected; screenshot-level verification remains pending.

## Category checklist

Counts are stored standard property rows / grade-comparison rows, before display transformations. Each task below is a check or proposed change, not a claim that the source is wrong.

| ID | Category | Cards | Rows | Remaining work |
|---|---|---:|---:|---|
| M01 | Canvas & padding | 1 | 4 / 0 | Distinguish width/height from general canvas size; verify padding dimensions and complex-graph exceptions against text and figures. Avoid turning an advisory maximum into a hard restriction. |
| M02 | Lines | 2 | 13 / 0 | Make stroke width, color, cap, join, alignment and dash units consistent; verify grade tables generated from paired color rows; establish whether dash gap is actually specified. |
| M03 | Points | 1 | 1 / 6 | Present diagram, construction, number-line, vector and hollow points as separate contexts; preserve the approved grade sizes; resolve graph open endpoints without confusing them with the historical hollow-point example. |
| M04 | Diagram labelling | 4 | 24 / 0 | Separate font family, named font style, size, color and placement; reconcile graph/ordinary/construction label contexts; preserve exact prime tracking and pt units. |
| M05 | Angle markers | 1 | 9 / 0 | Verify grade applicability of radius/gap, right-angle markers and arrowhead exceptions; show reduced-size exceptions beside the relevant property. |
| M06 | Equal-length marks | 1 | 8 / 0 | Keep tick height, spacing, stroke and grade colors distinct; retain 15 px default and 10 px small-diagram exception; verify examples depict the named setting. |
| M07 | Parallel markers | 1 | 7 / 0 | Retain all-grade 10 px dimension and 7 px space-limited exception; distinguish dimension from stroke width; verify grade colors. |
| M08 | Vectors | 2 | 11 / 0 | Verify arrow geometry, point treatment and ordered palette; preserve #1590FF in fifth position; distinguish vector palette from equation-line palette. |
| M09 | Number lines | 2 | 8 / 8 | Keep 10 / 6 / 6 px point rule separate from graph points; compare graph-context 14 px and standalone 18 px typography; verify what “denominator” rows refer to before renaming them. |
| M10 | Graphs | 14 | 115 / 3 | Preserve all recent approvals; finish open-endpoint/source questions; distinguish undocumented strict inequalities; check horizontal-label clearance; reconcile shared/override behavior, presets and historic illustrations. |
| M11 | Construction | 2 | 7 / 11 | Preserve Grade 6 construction-point 6 px approval; compare line/marker/label settings by grade; ensure inherited rules and exceptions appear together. |
| M12 | Sequences | 1 | 11 / 13 | Separate counter tiles, sequences and factor-tree examples where warranted; preserve grade coverage and example-specific dimensions rather than making them universal defaults. |

## Previously approved values to preserve

- Diagram/plotted points: Grades 6–7 **10 px**, Grades 8–9 **6 px**, Grade 10+ **4 px**.
- Number-line points: Grades 6–7 **10 px**, Grade 8+ **6 px**; point color **#000000**.
- Grade 6 construction points: **6 px**, matching Grade 7.
- Grade 6 geometry outlines follow Grade 7 rules.
- Grade 7 arcs: **40 px radius, 10 px gap**, with smaller arcs allowed for canvas/diagram complexity.
- Equal-length tick marks: **15 px height**, **5 px spacing**, **10 px height** for smaller diagrams.
- Parallel-marker dimension: **10 px across grades**, **7 px** when space is limited.
- Prime glyph: Illustrator tracking **100**, size **18 pt**, named style **10 Bold Italic**.
- Number-line typography: **14 px in graph context**, **18 px standalone**, approved color **#999999**.
- Graph equation text: **#999999**, with **#666666** when filled regions reduce visibility. This is distinct from plotted-line colors.
- Plotted line geometry: **2 px**, round cap/join, **Arrow 7 at 60%**. Solid ordinary lines and supplied inclusive-inequality examples. No strict-inequality dash rule has been approved.
- Bars: **2 px solid outline**, approved palette color, matching fill at **30% opacity**.
- Grouped bars: **4 px within and between category groups**. Ordinary ungrouped bar gap remains **1.5× bar width**.
- Histograms: share approved bar appearance/typography and graph axes/grid; **0 px bin gap** overrides other spacing.
- Pie measurement numerals: **#000000 inside and outside**. Preserve the approved pie, multiline and multicolor-bar palette orders.
- Vector palette: **#1590FF fifth**, consistently in Math and Physics.
- Grade 9 transform-coordinate category stays excluded, as requested.

## Decision queue — consolidate after source audit

Do not reopen approved values. A decision is needed only when the source and prior decisions do not resolve the context.

| ID | Topic | Current status | Work before asking |
|---|---|---|---|
| D01 | Open endpoints on plotted graphs | Unresolved | Compare the hollow-point example, grade diagram sizes and graph-specific evidence. Specify diameter, fill, outline and grade scope as separate questions. |
| D02 | Strict inequality boundaries | Intentionally unresolved | User rejected adding a dashed style from outside the documents. Keep strict cases outside the approved example scope; do not publish a mathematically misleading universal solid-boundary rule. Do not ask the same question again without new evidence. |
| D03 | Horizontal bar label clearance | Flagged for source verification | Check whether the existing 10 px axis-label rule covers the exact text role. Ask only if the role remains ambiguous. |
| D04 | Single plotted-line color | Unconfirmed default | Check whether the approved ordered multiline palette also specifies a single-line default. Do not infer a mandatory color from one screenshot. |
| D05 | Earlier-category ambiguities | Audit pending | Canvas dimension labels, dash gaps, denominator terminology and sequence example scope are checks, not yet confirmed missing specs. |

For each final question include the source location, screenshot when relevant, current website value, proposed interpretation and effect on grades. Keep answered decisions in a dated ledger.

## Shared implementation changes

- [ ] Stable table hierarchy: one row per comparable text element; consistent family/style/size/color columns; top-aligned headers and visible row boundaries.
- [ ] Consistent terminology: stroke width, cap, join, fill color, outline color, opacity and explicit units. Preserve named font styles such as “10 Bold Italic.”
- [ ] Grade differences in tables, with no repeated warning panels restating table values.
- [ ] Distinguish shared rules, overrides, example-only values, not-applicable fields and unresolved fields.
- [ ] Keep all hex codes copyable, including short hex and values embedded in notes/grade cells.
- [ ] Preserve deep links, property IDs and search destinations when reorganizing cards.
- [ ] Keep sidebar subsections and scroll highlighting usable throughout each category.
- [ ] Reconcile older audit notes that still describe now-approved rules as pending.

## References and assets

- [ ] Reconcile all six Word documents against the source coverage ledger, including table cells and screenshot annotations.
- [x] Give every source figure a disposition: current card example, historic alternative, duplicate display omitted, or archival evidence. Do not delete originals to reduce UI duplication.
- [ ] Check caption relevance, image grouping and approved values versus historic screenshots.
- [ ] Recheck .ai/resource links from Word relationships against Math/shared downloads; distinguish “listed” from “accessible to both designers.”
- [x] Verify subject downloads open/close without leaving the current spec; full scroll-retention walkthrough remains a follow-up.
- [ ] Record unavailable files or permissions; do not claim a Drive download works based on URL presence alone.

## Editing and verification

- [ ] Add/edit a Math spec with typography, shape, stroke, grade scope, image, Drive link and .ai attachment.
- [ ] Check old and newly grouped properties; compare preview with published rendering.
- [ ] Check presets use effective approved values, retain grade context and do not become silent live links.
- [ ] Verify draft restore, credential exclusion, reattachment notice, cancel/discard and successful-save cleanup.
- [ ] Test all category/variant navigation, search, color copy, image preview and grade comparisons at desktop and narrow widths.
- [ ] Run repository validation and compare final inventory with baseline; explain each added/removed row or image reference.
- [x] Do not publish fabricated test specs. Used local previews and intercepted save responses.
- [x] Record expert/browser testing separately from the two designers’ real task walkthrough.

## Single-push release gate

1. Every changed spec has a source or user decision; unresolved items are explicitly scoped.
2. Finish applicable checks above and document any deliberate deferrals.
3. Produce one final change list: content, navigation, references, editing, outstanding decisions and validation evidence.
4. Review the local diff and protect any unrelated workspace changes.
5. Commit the complete batch and push once. Verify GitHub Pages is serving it before claiming it is live.

No commit or push has been made for this batch at inventory stage.
