# Math shape styles — extracted Graphic Style Library

Version 2.3 · 7 December 2026
Source: content-ux-graphic-styles.ai, Illustrator file dated 22 April 2020.
Extraction: named styles in embedded Illustrator data, using stored RGB values; not colors sampled from the rendered page. The PDF preview has an embedded sRGB IEC61966-2.1 profile.

Use this file for Math SHAPE color roles. The current grade-specific geometry rules and owner decisions remain authoritative for stroke width, point size, markers and AI arrowheads. Newer approved graph, bar and pie palettes remain separate. This older library is not an instruction to restore old graph ordering or old Illustrator arrow percentages.

## Color discipline for the AI

Use named styles below. Do not invent a teal, purple, orange or pastel because it looks educational. Do not use Biology colors, a default image-generator palette, UI/action-button styles or chart colors to decorate ordinary geometry.

For an ordinary unfilled geometry diagram, retain the neutral outline style and leave its interior unfilled. Use a fill only when requested or shown by the relevant approved reference, and identify its named library role. If the role is ambiguous, keep neutral geometry rather than inventing a new palette. A highlighted style has instructional meaning, such as emphasis or correctness; do not assign it as a generic body fill.

## Object fill family

| Named fill style | Base fill color | Fill opacity |
|---|---|---|
| diagram_fill_obj_1 | #CCCCCC | 30% |
| diagram_fill_obj_2 | #19ABAC | 30% |
| diagram_fill_obj_3 | #7B36CC | 30% |
| diagram_fill_obj_4 | #9E6500 | 40% |
| diagram_fill_obj_5 | #FF6666 | 40% |
| diagram_fill_obj_6 | #FFFFFF | 40% in this fill-only style |

For outlined object styles diagram_outline_with_fill_obj_1 through _5, use the same base fills/opacities above and the source's #999999 outline. Apply the current grade-specific outline override (#666666 for Grades 6–7) where the task falls under that geometry rule.

IMPORTANT: diagram_outline_with_fill_obj_6 is a separate WHITE fill / #999999 outline style, opaque in the stored simple appearance. Do not confuse its opaque white fill with the 40% white fill-only style.

Opacity belongs to the fill. Keep the outline separate; do not reduce the whole object, outline and all, to 30% or 40%. A transparent base color over white looks much paler than its raw hex. Do not sample that pale appearance and then apply opacity again.

## Highlight roles

| Role | Named style | Base fill and outline color | Fill opacity in highlighted shape style |
|---|---|---|---|
| Primary emphasis | diagram_highlighted_primary | #3399FF | 30% |
| Secondary emphasis | diagram_highlighted_secondary | #DA51E5 | 30% |
| Tertiary emphasis | diagram_highlighted_tertiary | #ADBD00 | 30% |
| Quaternary emphasis | diagram_highlighted_quaternary | #0DC9BB | 30% |
| Correctness | diagram_highlighted_correct | #5EBF43 | 30% |

Do not infer point diameter or outline width from the 50-unit sample rectangles. Use 2 px strokes for highlighted diagram styles. Wherever the legacy library has a 5 px stroke, use 2 px instead. This replacement applies only to stroke width, not point diameters, gaps or other dimensions. Explicit 3 px vector strokes and angle-marker rules remain separate. Use correctness green only when correctness is actually being communicated. Use the exact assigned point color only when a highlighted point is required; ordinary solid diagram points remain #000000.

## Neutral styles and distinct variants

| Named style | Fill | Outline / line |
|---|---|---|
| diagram_outline | None | #999999, subject to current grade override |
| diagram_outline_emphasized | None | #666666 |
| diagram_outline_dashed | None | #BBBBBB, subject to current grade override |
| diagram_outline_and_grey_fill | #E6E6E6 opaque | #999999 |
| diagram_filled_with_outline_primary | #3399FF at 20% fill opacity | #999999 |
| diagram_3D_obj | #CCCCCC at 70% fill opacity | #999999 |
| point | #000000 | Follow the reviewed point specification |

The 3D variant is only for an explicitly requested relevant diagram; it is not a reason to add depth to all Math figures. diagram_bg is #EFEFEF in the source library, but it is not a mandatory page/canvas background. Use the current white background rule unless the brief explicitly selects another approved background.

## One graph-grid style

Use graph_grid only: 1 px stroke, #E6E6E6 light grey. Do not use blue, purple, green, teal or other colored-grid variants. Use this same light-grey grid for Math function/inequality graphs; the previous black-at-low-opacity grid is superseded. Keep axes, plotted lines and intentional region fills separate from grid lines.

## Graphs, charts and UI are different families

The source contains older graph_plot_line_1...4 colors (#5BC9CA, #EE706B, #F29D38, #CDCA52). UI component, action-button and interface-status styles are excluded from the extracted AI reference. These are NOT a replacement for the current approved multiline ordering, bar palette or pie palette. Use those current lists in mathematics.md for those chart types. Do not apply UI hover/down/correct/incorrect styles as diagram decoration.

## How to use the references

- math-shape-palette.svg: Math-only object and highlight palette; base colors and fill opacity are shown separately. The preview excludes all UI styles.
- content-ux-graphic-styles.ai: original editable library, unchanged.
- styles-extracted.json: filtered inventory of named Math diagram, graph and point styles. It preserves blend-opacity and non-superseded stroke-width token lists; affected legacy thick strokes instead carry an explicit currentStrokeWidthPx of 2. Those lists are not a fully resolved appearance stack; do not treat every token as a top-level style value.

Use the reviewed tables above for the AI color instructions and the current subject rules for geometry. Verify exported colors and opacity in an editor if exactness is required.
