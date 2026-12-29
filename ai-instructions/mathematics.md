# Mathematics artwork instructions

## Editable SVG delivery

When SVG is requested, use SVG-FOR-ILLUSTRATOR.md. Keep any authorized text live and editable; preserve separate geometry for arrow shafts and heads with explicit styles. Do not outline letters or flatten the master. A good browser preview does not verify Illustrator import. The normal generation default remains artwork without labels for manual finishing.

## Mandatory final-file delivery

Follow FINAL-EXPORT.md and its separate SVG route when SVG is requested. For raster delivery, a generation above 1000 px is a working render, not the final CK-12 deliverable. Resize using a file-processing tool, save and reopen the final file, verify its actual pixel dimensions, and return that resized file's download link with the measured width and height. If this cannot be done, identify the result as an unverified draft instead of claiming compliance. Add manual labels after final sizing.

## Mandatory canvas and final-size lettering

Apply the general-art-style.md canvas restrictions in this subject: small/simple diagrams use 350–380 px canvases; large graphs have a 500 px maximum canvas size; concept illustrations have a maximum width of 500 px, with a larger width only for an explicitly agreed rare corner case. Preserve aspect ratio. Verify the actual final export size before manual lettering. The 18 px manual label size is relative to these canvases; retain any specifically approved role-based font-size exception.


Use with general-art-style.md and the specification appendix. Select the grade and diagram type before applying numerical rules. Generate conceptual scene artwork in the general style; construct exact mathematical diagrams using controlled geometry or editable vectors whenever possible.

## Required Math shape palette source

Read math-shape-styles.md, included in this pack, before coloring ordinary Math shapes. It contains named fills extracted from content-ux-graphic-styles.ai, with separate base colors and fill opacity. Match the requested style role; do not invent new colors or apply graph/chart/UI palettes to geometry. Ordinary unfilled geometry stays neutral. Keep outline opacity separate from fill opacity.

The library preview is a reference sheet, not an image to reproduce. Preserve current grade-specific stroke rules and the owner-approved Math, vector, bar and pie decisions when older source styles differ.

## Current grid and highlighted-stroke overrides

Use one Math graph grid only: light grey #E6E6E6 with a 1 px stroke. Ignore colored grid variants in the older Illustrator source, and replace the earlier low-opacity black function-graph grid with this same light grey. Grid color does not change approved axes, plotted-line palettes or inequality region fills.

Use 2 px strokes for diagram highlights and all legacy library styles that used a 5 px stroke. Apply this replacement to stroke width only. Keep 5 px vector-point diameter, marker spacing and other non-stroke dimensions unchanged; vectors still use the specifically approved 3 px AI stroke.

## Multiple measurements — double-headed length markers required

Whenever a Math diagram contains two or more linear measurements, give EACH measured span its own double-headed length-marker arrow. For example, if one side is 3 cm and another is 5 cm, show a separate two-ended marker for the 3 cm span and another for the 5 cm span. Do not leave the values floating beside sides without their markers or use one shared marker for different lengths.

Each marker must indicate the exact start and end of its measured span, with a visible arrowhead at BOTH ends. Align the marker with that span and place its label clearly with it. Use the existing Length Arrows specification: 2 px stroke, grade-specific color, 10 px arrow-to-diagram-line spacing, round cap/join, and the approved compact arrowhead treatment. In AI artwork the triangular heads are approximately 10 px; keep the existing constrained-layout arrowhead exception where applicable. Reposition markers and labels when crowded rather than omitting a required end or marker.

Length-marker arrows are part of the artwork and must remain even when the measurement text is reserved for manual finishing. Plan each value-to-span association before generating; add the correct measurement text manually later or preserve it as live text in an explicitly labelled editable SVG. In SVG, draw the shaft and BOTH arrowheads as explicit editable geometry under SVG-FOR-ILLUSTRATOR.md.

This mandatory multi-measurement rule takes priority over the older option to omit an arrow for an obvious single measurement. That option may apply only when there is one unambiguous measurement. Before delivery, check that every intended linear measurement in a multi-measurement diagram has its own complete double-headed marker and correct span.

## Mandatory point markers for diagram labels

Every diagram label naming a location, such as A, B, C, Point A, Point B, or a named vertex, must have a visible point marker at that exact location. A corner, endpoint or line intersection by itself does not count as an added point marker. A label must never float beside an unmarked location.

Plan the labelled locations before generation. Draw their point markers in the artwork even when the letters are omitted for manual typesetting. Add the actual text manually later, beside the matching marker with clear spacing. One physical location needs one marker even if it has multiple references; do not duplicate overlapping dots.

Use the existing grade- and context-specific point diameter and color. Ordinary solid diagram points use #000000. Diagram, construction, number-line and vector point sizes have separate rules below; this requirement does not give them a single common diameter or resolve open-endpoint styling.

Before delivery, check every intended named diagram location against its visible marker, including all labelled vertices, endpoints and relevant intersections. Add any missing markers before final export. Preserve required markers when simplifying or revising the artwork.

## Point-label alignment — consistent side and baseline

Treat labels for points on the same straight line or shared diagram edge as one coordinated group. Put them on the same side with consistent clearance from the line and their point markers. For a horizontal base with points A, D and B, place ALL three labels below their matching points on one shared text baseline, centered beneath the corresponding marker. Do not put A and B beside the endpoints while D sits below the base.

For a vertical group, use one consistent side and a common label column. For a sloping group, use consistent outward placement and clearance while keeping each label clearly associated with its own point. Preserve the actual geometry and point positions; adjust label placement rather than moving points to achieve alignment.

Check the whole group together during manual finishing and in an explicitly requested labelled SVG. If a line, angle marker, dimension arrow or another label causes a collision, first adjust the group's shared placement or spacing. Make a local exception only when needed for legibility and clear point association. Keep any required measurement markers and visible point markers. In text-free AI artwork, reserve clear, aligned space for the labels to be added later.

## Negative numbers on graph axes and number lines

For negative-side numeric labels on graphs and number lines, use the compact hyphen-minus `-` (Unicode U+002D), not the wider mathematical minus `−` (U+2212). Examples: `-1`, `-2`, `-2/3`, `-1.5`. This is intentional for the available label space. Place the sign directly before the number or fraction without an added space; retain the requested fraction layout and mathematical value.

Apply this when manually typesetting labels and when an explicitly requested editable SVG contains live label text. Preserve U+002D in <text>/<tspan> content; do not auto-replace it through smart typography or a math-rendering conversion. Keep text live in the SVG. This rule does not request labels in otherwise text-free AI artwork.

The existing distinction remains: equations on the graph use the compact hyphen; equations below the graph use their approved mathematical symbols. This compact graph-label convention does not change Chemistry/Physics plus/minus symbols or every minus sign in surrounding prose.

## Coordinate-label comma spacing

In graphs and coordinate diagrams, do not put a space after the comma in a coordinate pair. Write `A(5,2)`, `A(0,2)` and `(0,2)`, not `A(5, 2)`, `A(0, 2)` or `(0, 2)`. Apply the same rule to negative and fractional coordinates, such as `B(-1,-2/3)`; preserve the values and the approved compact negative sign.

Apply this during manual label finishing and in explicitly requested live SVG text. Keep the text editable and do not let automatic formatting insert comma spacing. The normal AI artwork default remains text-free with point markers retained for later lettering. This is a coordinate-formatting rule, not a request to remove spaces after commas in ordinary sentences.

## Greek mathematical symbols — always upright

Greek symbols such as α (alpha), β (beta), γ (gamma), δ, θ and similar mathematical symbols must NEVER be Italic or Bold Italic. Use the Latin Modern Roman math-symbol font (Latin Modern Roman CK12 in the current Math symbol specification), with Regular or Bold weight only, according to the required emphasis.

This Greek-symbol rule overrides any surrounding italic alphabet-label or equation-variable style. Latin letters can retain their own approved italic style; the Greek symbols remain upright. Preserve the intended symbol and meaning.

Apply the rule during manual lettering and to explicitly authorized live SVG text. Set font-style="normal" and the required regular/bold font weight on the Greek text span. Use upright Greek glyphs; avoid mathematical-italic Unicode variants, slanted substitutes, skew transforms and automatic equation formatting that silently italicizes Greek. Keep SVG text editable instead of converting the symbols to paths.

## Accuracy first

Preserve coordinates, values, counts, proportions, intersections, labels' reserved positions and the meaning of arrows. Verify a graph or construction mathematically; visual resemblance is insufficient. Keep text, numerals, equations and legends for manual typesetting.

## Context matters

Diagram/plotted points: Grades 6–7 = 10 px, Grades 8–9 = 6 px, Grade 10+ = 4 px. Number-line points: Grades 6–7 = 10 px, Grade 8+ = 6 px. Grade 6–7 construction points = 6 px. Vector points have their own 5 px rule. Do not substitute one context's point rule for another.

Use grade-specific line and label colors in the appendix. Math 2025 is the collective guideline, with explicit owner decisions superseding conflicting grade documents. Keep approved named font styles and px/pt units exact during manual finishing.

Bars: 2 px solid palette-color outline with matching fill at 30% opacity. Ordinary ungrouped gap is 1.5 times bar width. Grouped bars use 4 px within and between categories. Histograms have touching bins, 0 px gap. Use the correct palette for multiline graphs, bars or pie charts; they are separate ordered lists.

Graph equation TEXT uses #999999, with #666666 when filled regions reduce visibility. This does not set the plotted line color. Use the documented plotted-line geometry and grade-specific points.

Open-endpoint styling, strict-inequality notation and a single-line default color remain unresolved in the guide. Do not invent a universal setting or silently use a mathematically misleading solid boundary. Ask for the required context or use an explicitly supplied approved example.

For markers, use the approved context-specific dimensions: 40 px starting arc radius and 10 px gap, with smaller arcs when complexity requires; equal-length tick marks 15 px high (10 px for smaller diagrams) with 5 px spacing; parallel marker 10 px (7 px for limited space). These are different markers, not interchangeable dimensions.

Use only relevant sections of the appendix. The background, artwork shading and natural proportions of conceptual scenes must not override exact line-diagram specifications. Check counts, positions and chart data independently before delivery.


## AI arrow geometry at final size

Every arrowhead must end cleanly at its apex, with no shaft or rounded cap protruding beyond the tip or sides. Terminate each shaft at the triangular head's base midpoint or slightly inside near the base, accounting for the cap extension; never extend it to the apex. Apply at both ends of length markers and to graph, number-line, vector and curved arrows. Keep intended tip locations and approved sizes unchanged. Follow SVG-FOR-ILLUSTRATOR.md for explicit geometry and inspect every head at final size and enlarged zoom after export.

Math arrows: 2 px shaft stroke with a solid triangular head approximately 10 px in size. Vectors: 3 px shaft stroke with a solid triangular head approximately 15 px in size. Align the triangle with the shaft and connect it cleanly. Preserve direction, required arrow ends and assigned color. Do not interpret the triangle size as an exact width-and-height pair, or convert the historical Illustrator 3 pt stroke into 3 px. The explicit AI geometry is the applicable generation rule; other arrow types retain their own meaning and settings.
