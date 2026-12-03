# Math source reconciliation

Local batch, 3 December 2026. This is a partial audit, not a claim that all screenshots or categories have been verified. B identifiers refer to the extracted Word body blocks in `source-text/`; earlier review P identifiers use a different numbering scheme.

## Corrections implemented locally

| ID | Card | Finding and correction | Evidence |
|---|---|---|---|
| M01-01 | Canvas Size | Replaced hard “Maximum: 500px” with a space-demanding diagram size and explicit advice against heights above 500 px. Removed the duplicate note. The source does not identify standard size as width or height, so neither is invented. | 2025 B15; padding exception B19 |
| M04-01 | Vertex Label | Restored the exact font family Latin Modern Roman CK12. | 2025 B94; Grade 7 B69; Grade 10 B79 |
| M04-02 | Measurement Label | Restored Latin Modern Roman CK12; retained approved grade colors. | 2025 B94; Grade 7 B69; Grade 10 B79 |
| M04-03 | Math Symbols | Restored CK12 in the Regular math-symbol font family. Prime style, size and tracking remain as approved. | 2025 B148; user prime-glyph decision |
| M04-04 | Measurement Label | Replaced wording implying that particular numbers determine alignment with placement-based left/center/right alignment and edit clearance. Existing three alignment screenshots remain attached. | 2025 B98–117; Grade 10 B83–89 |

## Cross-checks and deliberate exclusions

| Topic | Finding | Disposition |
|---|---|---|
| Solid and dashed diagram strokes | 2 px, centered, round cap/join; Grade 7 color #666666; collective/Grade 10 solid #999999 and dashed #bbbbbb. Grade 8 refers to Grade 10. | Current values match. Grade 6 inheritance remains the user-approved Grade 7 rule. Sources: 2025 B26/B41, Grade 7 B20/B30, Grade 8 B23, Grade 10 B18/B32. |
| Dash gap | Tables specify dash 6 pt but no gap. | Do not derive gap from dash length. Screenshot field audit still pending. |
| Point sizes | Historical Grade 10 number-line 4 px conflicts with approved 6 px. Grade 7 construction explicitly 6 px; Grade 8 construction explicitly 6 px. | Preserve user decisions and context-specific grade tables. Sources: 2025 B57/B60/B247, Grade 7 B45, Grade 8 B35, Grade 10 B47. |
| Hollow points | Collective table gives 4 px white fill, black 1 px stroke; no explicit graph endpoint grade mapping. | Keep historical example separate; open endpoint question remains unresolved. Source: 2025 B57. |
| Transform coordinates | Half-pixel recommendations occur in collective and Grade 10 documents. | Do not reintroduce excluded transform-coordinate category. User previously requested exclusion. |
| Length labels and arrows | 10 px spacing, placement-dependent alignment, 60% normal arrowhead / 40% crowded, and radius/diameter exceptions are already represented. | Verified against 2025 B104/B129/B130/B135/B139/B143. No duplicate rows added. |
| Angle markers | Current 3 px, butt cap, miter join, 15–25 px square markers, reduced-radius exception, no redundant 90-degree text match collective source. Grade 7 50/20 arc rule is superseded. | Preserve approved 40 px radius / 10 px gap. Sources: 2025 B164–177; Grade 7 B91–103. |
| Equal and parallel markers | Collective stroke/color/cap/join agree with current tables. Dimensions are user-approved overrides; source text includes 10 px smaller equal marks. | Preserve approved dimensions. Sources: 2025 B206/B214/B221. Screenshot dimensional verification still pending. |
| Vector palette | Fifth listed color is incorrectly called senary in the source. | Preserve approved fifth position for #1590FF; no new question. Source: 2025 B237. |
| Horizontal bar clearance | Collective source distinguishes axis-to-axis-label clearance, label-to-label clearance, and category-label-to-axis-heading clearance. | Do not conflate these three 10 px rules. Orientation-specific screenshot check remains pending. Sources: 2025 B286/B329/B338. |

## Remaining audit

- Finish number-line, graph, construction and sequence comparisons, including Grade 9 and later Grade 6/7/10 blocks.
- Visually inspect screenshot annotations; text extraction alone cannot prove their settings.
- Classify each reference image as current, historic, duplicate display omitted or archive-only.
- Verify resource links separately from merely recording their presence.
- Consolidate unresolved decisions after these checks; do not reopen approved values.

## Validation of this local correction pass

- JavaScript syntax and effective inventory checks passed.
- Same 12 categories, 32 cards, 218 property rows, 41 grade-comparison rows and 79 distinct card image paths; no missing local image paths or shared-rule targets.
- No browser visual check performed for this pass yet.
- No commit or push for this batch.

## Second correction pass — number lines, construction, sequences and graphs

| ID | Finding / action | Evidence |
|---|---|---|
| M09-01 | Renamed Denominator color / size to Fraction bar color / stroke and cap. The magenta callout 4 points to the horizontal fraction bar, not the denominator numeral. Values remain unchanged. | Grade 7 B155 / image6.png; Grade 9 B67 / image9.png, both visually inspected |
| M09-02 | Restored Latin Modern Roman CK12 in number-line font cells; retained approved 14 / 18 px context sizes and #999999. | 2025 B252; Grade 7 B159; Grade 8 B53; Grade 9 B72; Grade 10 B225 |
| M11-01 | Added the missing explicit 18 px measurement-label size. Restored CK12 font family. | Grade 7 B147, Grade 8 B38, Grade 9 B58; Grade 10 B208 confirms vertex font |
| M12-01 | Expanded anonymous callout labels to counter / ordinal, annotation / circle numeral, and result / term. These are paired roles in the existing comparison, not claims that the examples depict the same object. | Grade 6 B25 / image2.png and Grade 10 B119 / image16.png; figures visually inspected |
| M12-02 | Scoped the 4 px sequence point to the Grade 10 example and the 1 px / 20% arrow to the Grade 6 instructions. Added documented centered alignment to the sequence circle stroke. | Grade 10 B116; Grade 6 B57–90 |
| M12-03 | Restored CK12 font family in sequence labels; kept Proxima Nova for Grade 6 annotation. | Grade 6 B25; Grade 10 surrounding diagram font table B79 and sequence styles B119 |
| M10-01 | Restored CK12 font family in mathematical headings and pie numerals / measurement labels. | Grade 10 B265; 2025 B402; Grade 8 B77/B92 |

Visually checked Grade 6 counter dimensions (36 px, 10 / 5 / 20 px clearances), Grade 10 sequence circles (50 px), and factor-tree circles / clearance (40 px / 10 px). They agree with existing example-scoped rows. No dimension changes were needed.

Construction line/arc colors, widths, point diameters and angle-marker exceptions agree with Grade 7 B144, Grade 8 B35, Grade 9 B55 and Grade 10 B205, subject to the already approved Grade 6 inheritance. The construction card still needs an explicit shared-rule presentation for joins, alignment and equal-length marks; these must not be lost just because a grade table emphasizes colors.

Graph comparison: the latest source typography, region-opacity list and solution region agree with the approved effective rules (2025 B301/B311–325/B352/B402). Existing Grade 10 title-case, hyphen and superscript rules are retained (B273/B278/B287/B291). Historical point sizes and bar appearances remain superseded by user decisions. No new strict-inequality or single-line default color was inferred.

The Grade 10 math-symbol sheet URL at B292 differs from the current shared sheet. Its legacy status and accessibility need checking before adding a duplicate resource. Horizontal-bar category-text spacing remains unresolved: the source gives a general axis-label clearance but does not explicitly identify category text on that orientation.

Validation: syntax, effective inventory, whitespace and in-memory authoring pilot checks passed. Inventory now has 219 property rows (+1 measurement-label size), with category/card/grade-row/image counts unchanged. Browser preview intercepted local files without publishing: corrected number-line, construction, sequence and graph content rendered with no page-width overflow at the test viewport. Embedded hex in the number-line grade table was confirmed as a copy button; this pass did not perform a clipboard write test. Source-reference keys were updated for renamed sequence rows. Full visual and narrow-screen regression remains pending.

## Third pass — archive integrity, construction shared rules and downloads

- Compared all 114 embedded media files in the six original Word ZIP packages against website assets using SHA-256. Every file exists and is byte-identical. See `media-integrity.json`. The 115 catalog placements include repeated use of an image; they are not 115 distinct media files.
- Added an explicit black construction-point color, round line/arc joins and centered stroke alignment, supported by Grade 7 B144, Grade 8 B35, Grade 9 B55 and Grade 10 B205. Restricted the general cap row to lines/arcs so it does not conflict with the butt-cap angle exception. Linked shared dashed-line, equal-length and angle-marker cards.
- Current inventory: 220 property rows, 43 grade-comparison rows; all category/card/image counts unchanged and shared links resolve.
- Recorded all 20 hyperlink occurrences (10 unique target IDs) in `resource-links.tsv`. Current source asset references are listed in downloads; grade-document cross-references and the older symbol sheet are distinguished. Automated retrieval of the two explicitly named .ai links, Grade 10 labelling reference and old symbol sheet could not establish access. This does not prove links are broken; authenticated access remains unverified.
- Created `figure-disposition.tsv`: seven omitted placements are exact byte duplicates of displayed images; 28 archive-only placements still require visual disposition. No original was removed or declared obsolete based on appearance alone.
- Browser preview confirms construction shared links and restored rows render. Downloads opened beside the current construction specification; no navigation to the home page was needed. Test selectors were corrected from dialog/button assumptions to the actual aside/link markup.

## Fourth pass — remaining archive screenshots

Visually inspected all 28 previously pending archive-only placements at their original resolution. Each now has a reason in `figure-disposition.tsv`.

- Added Grade 7 image3 and Grade 8 image4 to Construction — Lines. They show useful grade-specific construction callouts and the equal-length-tick context missing from the previously displayed Grade 10 example. Captions describe the applicable grade groups; original files are unchanged.
- Kept the older Grade 7 arc image in the archive because its 50/70/90 px radii contradict the approved 40 px starting radius and 10 px gap.
- Kept repeated line segments, older number-line typography, alternative triangle points, repeated right-angle sizes, grid/tick examples and the older double-bar illustration in the archive. Reasons distinguish visual repetition from proven byte identity.
- Compared current collective angle, number-line and double-bar examples directly where needed. The existing current number-line figure already shows a fraction-bar callout, so another was unnecessary.
- Nothing was removed from the source library. All 114 original media files remain preserved.

Current inventory: 81 distinct card image paths (+2), 32 cards, 220 property rows and 43 grade-comparison rows. Syntax, local asset/shared-link checks and whitespace checks pass. Added-image browser rendering and the remaining end-to-end authoring regression are next; no commit or push yet.
