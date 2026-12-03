# Math graph pilot — 2 December 2026

## Source check

Reviewed graph sections and Word tables in Math Spec 2025 and Grade 10, plus the graph cross-references in Grades 6–9. Visually checked the Grade 9 horizontal/grouped examples and Grade 10 histogram. Existing curated figures remain available.

- Grade 6 and 7 bar sections refer to Grade 10 details and Grade 9 examples.
- Grade 8 Linear & Bar Graph does the same.
- Grade 9 Linear & Bar Graph refers to Grade 10 details.
- Math 2025 says to follow common graph rules for bar axes, labels and markers.
- Math 2025 gives a 1.5× bar-width gap and specifically a 4 px same-category gap for double bars. It does not explicitly generalize that latter rule to three or more bars.
- Historic figures illustrate style/placement; user-approved palette and color decisions remain authoritative.

## Changes

1. Separate vertical, horizontal, double, grouped (3+ series), and histogram cards. Keep shared bar rules in the existing `bar-graph` card so prior links and edit history still resolve.
2. Move variant screenshots to the relevant cards, keeping the Grade 10 annotation reference with shared rules. No source image is deleted.
3. Show explicit shared-rule links and grade applicability. Histogram does not silently inherit the ordinary bar gap.
4. Restore the CK12 font-family suffix omitted from the site's graph tables, and restore the Math 2025 inequality axis-numeral style, 10 Bold. Preserve the approved equation text colors.
5. Provide editable Math graph presets for category labels, axis stroke and the three approved graph palettes. Presets copy current guide values and do not silently synchronize later edits.
6. Add contextual, collapsed review questions rather than inventing values.

## Coverage matrix

“Listed” means a working rule exists, not that every possible setting or grade has been independently verified. “Review” means the source or applicability is incomplete. A linked rule must be read with its exceptions.

| Type | Axes/grid | Typography | Points | Stroke/arrow details | Fill/palette | Spacing | References |
|---|---|---|---|---|---|---|---|
| Linear | Axis rule linked; grid rule separately available | Listed; CK12 suffix restored | 4 px / black listed; grade coverage review | Equation-line treatment review | Equation text color approved | Label offset listed in notes | Existing figures |
| Function/inequality | Specific grid color/opacity listed; other geometry review | Listed; 10 Bold restored for axis numerals | Review | Boundary treatment review | Region shades and opacity listed | Review | Existing figures |
| Multi-line | Review applicability | Equation text follows graph label color rule | Review | Width/dash/arrowheads review | Ordered seven-color palette approved | Review | Existing example |
| Vertical bar | Common graph rules linked | Shared bar rules | Not presumed applicable | 2 px solid outline approved | Approved multicolor palette linked; 30% fill opacity approved | Ordinary bar gap listed | Three examples |
| Horizontal bar | Common graph rules linked | Shared bar rules; horizontal-specific text offset review | Not presumed applicable | 2 px solid outline approved | Palette linked; 30% fill opacity approved | Ordinary bar gap; label clearance review | Horizontal example |
| Double bar | Common graph rules linked | Shared bar rules | Not presumed applicable | 2 px solid outline approved | Palette linked; 30% fill opacity approved | 4 px within category documented | Double-bar example |
| Grouped bar, 3+ | Common graph rules linked | Shared bar rules | Not presumed applicable | 2 px solid outline approved | Palette linked; 30% fill opacity approved | 4 px within group approved; 4 px between groups approved | Three-series example |
| Histogram | Shared graph axes/grid | Shared bar typography | Not presumed applicable | 2 px solid outline | Shared palette; 30% fill | 0 px gap approved; adjacent bins touch | Two examples |
| Pie | Axes/grid not part of the documented pie rules | Listed, including inside/outside distinction | Leader points listed | Segment/leader/angle marker rules listed | Ordered eight-color palette approved | Placement cases illustrated | Existing examples retained |

## Decisions approved — 2 December 2026

- Use 4 px between adjacent bars within the same category for all grouped bars, including double bars and groups of three or more. This does not set the gap between category groups.
- Histogram bins use a 0 px gap: adjacent bins touch. Do not inherit the ordinary bar graph 1.5× gap.

Further review should establish bar outline/fill opacity and histogram inheritance. No new defaults for those properties have been introduced.

## Validation scope

Validate unique IDs, preservation of the nine prior bar/histogram references, direct navigation to every new card, sidebar links, search, contributor destinations, preset values, and graph tables after source corrections. Human task testing with both designers is still outstanding; browser checks do not replace it.

Completed automated checks: graph IDs are unique; all nine prior bar/histogram references still exist; the Graphs page renders 14 cards; new types appear in contributor destinations; sidebar navigation reaches the horizontal card; histogram search resolves to its own card; presets reproduce the approved bar colors and CK12 label font; the restored inequality numeral style renders with 40% opacity; tested mobile view has no horizontal page overflow. The repository proposal pilot also passes with the new graph baseline. No test records were published.

## Appearance decisions approved — 2 December 2026

- All bars: 2 px solid outline in the assigned bar-palette color; matching fill at 30% opacity.
- Both within-category and between-category group gaps: 4 px, including double bars and groups of three or more.
- Histograms share bar appearance, palette, typography, common axes and grid. Their 0 px bin gap overrides all ordinary/grouped bar gap rules.
- Ordinary ungrouped bar spacing retains the existing 1.5× bar-width rule.
- The outline/fill, histogram inheritance and between-group questions in the initial coverage matrix are now resolved by these decisions. Historical screenshots remain placement references, not conflicting approved appearance rules.
- The Bar / histogram shape preset starts with the first approved palette color and the shared appearance values; editors can select another palette color.

## Plotted-line decisions — 2 December 2026

Approved same stroke geometry as graph axes: 2 px, round cap/join, Arrow 7 at 60% for ordinary plotted lines, multiple lines and inequality boundaries. This does not replace the approved colored-line palette with axis gray.

Solid lines remain the chosen style for ordinary plotted lines and the supplied inclusive-inequality examples. The proposed strict-inequality dash rule was not found in the CK-12 source documents and was not approved. Strict-inequality notation remains unresolved; the site does not claim that solid boundaries correctly represent excluded boundary points.

Plotted point size must be grade-specific. Removed the blanket 4 px working rule pending confirmation of the mapping: diagram points use 10 / 6 / 4 px for Grades 6–7 / 8–9 / 10+, while number-line points use 10 / 6 / 6 px. Open endpoints also remain unresolved.

## Plotted-point grade mapping implemented — 3 December 2026

User approved Diagram point diameters for plotted graphs: Grades 6–7 = 10 px; Grades 8–9 = 6 px; Grade 10+ = 4 px. These appear as comparison tables on the linear, function/inequality and multi-line graph cards. The former blanket linear-graph diameter row is removed. Number-line diameters remain 10 / 6 / 6 px. Open endpoints and strict-inequality notation remain unresolved.
