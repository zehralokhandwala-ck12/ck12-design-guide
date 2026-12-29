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


---

# Current specification appendix

Snapshot: 10 December 2026. Includes published website edits at build time. Use relevant sections only. Artwork generation and manual typography are separate stages. Exact hex values are targets to check in an editor; generated raster pixels may differ.


## Math shape palette library

Read [math-shape-styles.md](math-shape-styles.md) for named shape fills, opacity and neutral/highlight roles. Source library styles do not replace newer approved chart palettes or grade rules.


## Canvas & Padding

### Canvas Size

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=canvas-size

| Property | Specification |
|---|---|
| Standard | 350–380 px for small diagrams and simple shapes |
| Complex graphs | Maximum canvas size 500 px |
| Concept illustrations | Maximum width 500 px; larger only for an explicitly agreed rare corner case |
| Padding (max) | 10–15px |

Context / exception: Number lines get more than 10px vertical padding to balance the image.

Reference: [Canvas padding near a vertex](references/math/2025/image10.png)

Reference: [Padding around a horizontal line](references/math/2025/image12.png)


## Lines

### Solid Line

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=solid-line

| Property | Specification |
|---|---|
| Size | 2px |
| Color (Grade 8+) | #999999 |
| Color (Grade 6–7) | #666666 |
| Cap | Round |
| Corner | Round |
| Align Stroke | Center |

Reference: [Solid line segment](references/math/2025/image31.png)

Reference: [Illustrator transform panel and half-pixel coordinates](references/math/2025/image33.png)


### Dotted / Dash Line

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=dotted-line

| Property | Specification |
|---|---|
| Size | 2px |
| Color (Grade 8+) | #bbbbbb |
| Color (Grade 6–7) | #666666 |
| Cap | Round |
| Corner | Round |
| Align Stroke | Center |
| Dash | 6pt |

Reference: [Dotted line segment](references/math/2025/image13.png)


## Points

### Points — Size by Grade

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=points-size

| Property | Specification |
|---|---|
| Hollow point diameter in the Math 2025 example | 4 px |

| Property | Grade 6–7 | Grade 8–9 | Grade 10+ |
|---|---|---|---|
| Diagram point | 10px | 6px | 4px |
| Construction point | 6px | 6px | 4px |
| Number line point | 10px | 6px | 6px |
| Hollow point | Fill #fff · Stroke 1px #000 | Fill #fff · Stroke 1px #000 | Fill #fff · Stroke 1px #000 |
| Vector point (all grades) | 5px | 5px | 5px |
| Color (all solid) | #000000 | #000000 | #000000 |

Context / exception: Hollow point: white fill with 1px black stroke. One point type — not two separate elements.

Reference: [Solid and hollow points](references/math/2025/image15.png)

Reference: [Diagram points on a triangle](references/math/2025/image25.png)

Reference: [Construction points on a bisected triangle](references/math/grade-10/image10.png)

Reference: [Diagram points on a quadrilateral](references/math/grade-7/image14.png)


## Length Arrows

### Arrow (Length Marker)

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=arrow-length-marker

| Property | Specification |
|---|---|
| Arrow to diagram line | 10 px |
| Arrowhead scale | 60% standard, 40% when labels are crowded |
| AI arrowhead for a 2 px stroke | Solid triangle, approximately 10 px |
| Size | 2px |
| Color (Grade 8+) | #999999 |
| Color (Grade 6–7) | #666666 |
| Cap | Round |
| Corner | Round |
| Align Stroke | Center |
| Multiple length measurements | When two or more lengths are given, every measured span must have its own double-headed length-marker arrow showing both ends. Example: separate markers for the 3 cm and 5 cm sides. Keep markers in artwork even when measurement text is added manually. |
| Shaft-to-head join | The arrowhead tip is the visible endpoint. End the shaft at the triangular head base or slightly inside it; account for round-cap extension. No shaft, cap nub or stray line may protrude beyond the tip or sloping sides. Keep both ends clean on double-headed arrows and verify every head after export. |

Context / exception: Arrow placed first, then label. 10px spacing between arrow and diagram line.

Context / exception: Right-aligned labels are also valid depending on placement. Use left, center, or right alignment so that if text is edited later, it does not overlap the diagram.

Context / exception: If limited space or multiple labels, align the label along the direction of the line to clarify which label belongs to which segment.

Context / exception: Single-measurement exception: An arrow may be omitted only for one unambiguous measurement, such as a single radius r=6cm. With two or more length measurements, always use a separate double-headed marker for every measured span. Arrows are also required when a single measurement could be ambiguous, such as a diameter across a midpoint or a radius in concentric circles.

File: Diagram Labelling .ai Files — https://drive.google.com/open?id=1CN_AgUXP4Dc2roR0qbYdsArv28AY8N0f&usp=drive_fs

Reference: [Length arrow and label spacing](references/math/2025/image19.png)

Reference: [Length markers on a vector diagram](references/math/2025/image34.png)

Reference: [Reduced arrowheads in a complex diagram](references/math/2025/image36.png)


## Diagram Labelling

### Vertex Label

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=vertex-label

| Property | Specification |
|---|---|
| Font | Latin Modern Roman CK12 |
| Size | 18px |
| Color | #666666 |
| Style | 10 Bold Italic |
| Alignment | Center (paragraph panel) |
| Point marker | Always add a visible point at every named diagram location (A, B, C, Point A, etc.). Use the grade- and context-specific point size. Keep the marker in AI artwork even when the label text is added manually. |
| Point-label placement | Align labels for points on the same straight line as a group: use the same side and consistent clearance. On a horizontal base, center A, D and B below their respective points on one shared text baseline; do not mix sideways endpoint labels with a lower middle label. Use a common column on vertical lines and consistent outward placement on slopes. Adjust label positions for collisions without moving the points. |

File: Diagram Labelling .ai Files — https://drive.google.com/open?id=1CN_AgUXP4Dc2roR0qbYdsArv28AY8N0f&usp=drive_fs

File: Guide to Place Point Labels (.ai) — https://drive.google.com/open?id=1CQwbXSi8yEYCIywe2ti5cx3ay95RhSn8&usp=drive_fs

Reference: [Vertex and measurement label callouts](references/math/2025/image14.png)

Reference: [Point label placement guide](references/math/2025/image41.png)


### Measurement Label

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=measurement-label

| Property | Specification |
|---|---|
| Label to diagram line | 10 px |
| Font | Latin Modern Roman CK12 |
| Size | 18px |
| Color (Grade 8+) | #999999 |
| Color (Grade 6–7) | #333333 |
| Numeral style | 10 Bold |
| Unit style | 10 Bold Italic |

Context / exception: Choose left, center, or right paragraph alignment according to label placement. Keep 10 px from the diagram line and allow room for later text edits.

File: Diagram Labelling .ai Files — https://drive.google.com/open?id=1CN_AgUXP4Dc2roR0qbYdsArv28AY8N0f&usp=drive_fs

Reference: [Center-aligned measurement label](references/math/2025/image16.png)

Reference: [Left-aligned measurement label](references/math/2025/image40.png)

Reference: [Right-aligned measurement label](references/math/2025/image37.png)

Reference: [Radius and diameter label placement](references/math/2025/image35.png)

Reference: [Radius markers on concentric circles](references/math/2025/image18.png)

Reference: [Vertex and measurement labels](references/math/grade-7/image1.png)


### Math Symbols and Prime Glyphs

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=math-symbol-label

| Property | Specification |
|---|---|
| Math symbol font | Latin Modern Roman CK12 (Regular) |
| Greek symbol font | Latin Modern Roman CK12 (math symbols) |
| Greek symbol style | Regular or Bold only; never Italic or Bold Italic. Applies to α, β, γ and other Greek mathematical symbols, including when surrounding Latin labels are italic. |
| Prime glyph font | Latin Modern Roman CK12 · 10 Bold Italic |
| Prime glyph size | 18 pt |
| Prime glyph tracking | 100 in the Illustrator Character panel |

Context / exception: Copy-paste symbols from the Math & Science Symbol Sheet. Download button above.

File: Math Symbol Sheet · source file — https://drive.google.com/open?id=1apHXJKmDtaWwHqaDuy9yuW0fNPYFtOfo&usp=drive_fs

Reference: [Math symbol and character settings](references/math/2025/image38.png)

Reference: [Prime symbol and font settings](references/math/grade-10/image4.png)

Reference: [Point label placement guide](references/math/grade-10/image6.png)


## Angle Markers

### Angle Marker

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=angle-marker-spec

| Property | Specification |
|---|---|
| Size | 3px |
| Color (Grade 8+) | #666666 |
| Color (Grade 6–7) | #999999 |
| Cap | Butt |
| Corner | Miter join |
| Align Stroke | Center |
| Arc start radius | 40 px (all grades) |
| Arc gap | 10 px between arcs |
| 90° marker size | 15–25px by diagram |

Context / exception: Reduce the radius when the canvas is small or a complex diagram leaves too little room.

Context / exception: No need to write 90° when using a square angle marker.

Context / exception: Use 40% arrowhead scale in complex, space-limited diagrams.

Reference: [Angle marker arc radii and spacing](references/math/2025/image39.png)

Reference: [Arrowhead placement in a tight angle diagram](references/math/2025/image28.png)

Reference: [Multiple angle markers on a triangle](references/math/2025/image8.png)

Reference: [Right angle marker at 15 px](references/math/2025/image17.png)

Reference: [Right angle marker at 20 px](references/math/2025/image20.png)

Reference: [Right angle marker at 25 px](references/math/2025/image24.png)


## Equal-Length Marks

### Equal-Length Tick Marks (Hatch Marks)

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=hatch-marker

| Property | Specification |
|---|---|
| Stroke width | 2px |
| Tick height | 15 px (10 px on smaller diagrams) |
| Spacing between ticks | 5 px |
| Color (Grade 8+) | #cccccc |
| Color (Grade 6–7) | #bbbbbb |
| Cap | Round |
| Corner | Round |
| Align Stroke | Center |

Context / exception: Use matching tick marks to identify line segments of equal length.

Reference: [Hatch marker dimensions](references/math/2025/image29.png)

Reference: [Length marker spacing](references/math/grade-10/image30.png)

Reference: [Hatch marker examples on a triangle](references/math/grade-10/image13.png)

Reference: [Length and hatch marker spacing](references/math/grade-7/image5.png)


## Parallel Line Markers

### Parallel Line Markers (Feathers)

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=feathers

| Property | Specification |
|---|---|
| Stroke width | 2px |
| Marker dimension (all grades) | 10 px · use 7 px when space is limited |
| Color (Grade 8+) | #cccccc |
| Color (Grade 6–7) | #bbbbbb |
| Cap | Round |
| Corner | Round |
| Align Stroke | Center |

Reference: [Parallel line feather markers](references/math/2025/image3.png)

Reference: [Parallel line feathers on a triangle](references/math/grade-9/image10.png)

Reference: [Parallel line feathers on a quadrilateral](references/math/grade-9/image1.png)


## Vectors

### Vector Specs

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=vector-spec

| Property | Specification |
|---|---|
| Illustrator reference stroke weight | 3 pt |
| AI vector stroke width | 3 px |
| AI vector arrowhead | Solid triangle, approximately 15 px |
| End arrow scale | 50% |
| Stroke profile | Uniform |
| Arrow type | Arrow 7 (Illustrator) |
| Point size | 5px (all grades) |
| Point color | #000000 |
| Shaft-to-head join | The arrowhead tip is the visible endpoint. End the shaft at the triangular head base or slightly inside it; account for round-cap extension. No shaft, cap nub or stray line may protrude beyond the tip or sloping sides. Keep both ends clean on double-headed arrows and verify every head after export. |

Context / exception: Vector guidelines have been updated. Old assets may have different arrowhead styles — do not replicate old styles.

Reference: [Illustrator vector arrow settings](references/math/2025/image30.png)

Reference: [Vectors with common origin](references/math/2025/image2.png)

Reference: [Vector components and projection](references/math/2025/image34.png)


### Vector Color Palette

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=vector-colors

| Property | Specification |
|---|---|
| Primary | #ec008c |
| Secondary | #00ceab |
| Tertiary | #7575fc |
| Quaternary | #ff6b00 |
| 5th color | #1590FF |

Context / exception: Same palette used in Physics. Consistent across both subjects.


## Number Line

### Number Line

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=number-line-spec

| Property | Specification |
|---|---|
| Size | 2px |
| Point diameter (Grades 6–7) | 10 px |
| Point diameter (Grade 8 and above) | 6 px |
| Point color | #000000 |
| Color (Grade 8+) | #999999 |
| Color (Grade 6–7) | #666666 |
| Arrowhead | Arrow 7, 60% scale |
| AI arrowhead for a 2 px stroke | Solid triangle, approximately 10 px |
| Cap / Corner | Round |
| Shaft-to-head join | The arrowhead tip is the visible endpoint. End the shaft at the triangular head base or slightly inside it; account for round-cap extension. No shaft, cap nub or stray line may protrude beyond the tip or sloping sides. Keep both ends clean on double-headed arrows and verify every head after export. |

Context / exception: Font size rule: Use 14px when number line is part of a graph. Use 18px when it is a standalone image.

Context / exception: Negative labels on number lines and graph axes use the compact hyphen-minus - (U+002D), not the wider mathematical minus − (U+2212). Examples: -1, -2/3. Keep the sign directly before the value to save space.


### Number Line — Labels

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=number-line-fonts

| Property | Grade 6–7 | Grade 8–9 | Grade 10+ |
|---|---|---|---|
| Font | Latin Modern Roman CK12 | Latin Modern Roman CK12 | Latin Modern Roman CK12 |
| Size (in graph) | 14px | 14px | 14px |
| Size (standalone) | 18px | 18px | 18px |
| Label color | #999999 | #999999 | #999999 |
| Style | 10 Bold | 10 Bold | 10 Bold |
| Graph axis marker | 2px #999999 | 2px #999999 | 2px #999999 |
| Fraction bar color | #333333 | #999999 | #666666 |
| Fraction bar stroke / cap | 2px, Round | 2px, Round | 2px, Round |

Reference: [Number line points and labels](references/math/2025/image26.png)


## Graphs

### Graph Grid

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=graph-grid

| Property | Specification |
|---|---|
| Grid spacing | 30 px horizontally and vertically |
| Size | 1px |
| Color | #e6e6e6 |
| Cap / Corner | Round |
| Align Stroke | Center |

Reference: [Graph grid spacing](references/math/2025/image1.png)


### Graph Axis

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=graph-axis

| Property | Specification |
|---|---|
| Size | 2px |
| Color | #999999 |
| Arrowhead | Arrow 7, 60% scale |
| AI arrowhead for a 2 px stroke | Solid triangle, approximately 10 px |
| Cap / Corner | Round |
| Align Stroke | Center |
| Axis marker height/width | 10px |
| Negative axis numerals | Use hyphen-minus - (U+002D), not mathematical minus − (U+2212): -1, -2/3. No extra space after the sign. |
| Shaft-to-head join | The arrowhead tip is the visible endpoint. End the shaft at the triangular head base or slightly inside it; account for round-cap extension. No shaft, cap nub or stray line may protrude beyond the tip or sloping sides. Keep both ends clean on double-headed arrows and verify every head after export. |

Reference: [Graph axis tick marks](references/math/2025/image27.png)


### Linear graph

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=linear-graph

Shared rules: graph-axis (see matching sections in this appendix or the website).

| Property | Specification |
|---|---|
| Equation font | Latin Modern Roman CK12, 16 px |
| Point color | #000000 |
| Alphabet labels | Latin Modern Roman CK12, 16px, #666666, 10 Bold Italic |
| Coordinate label spacing | No space after the comma: A(5,2), A(0,2), (0,2). Apply during manual typesetting and in editable SVG text. |
| Axis numeral markers | Latin Modern Roman CK12, 14px, #999999, 10 Bold |
| Axis labels (x, y) | Latin Modern Roman CK12, 14px, #999999, 10 Bold Italic |
| Axis labels (X, X′, Y, Y′) | Latin Modern Roman CK12, 16px, #999999, 10 Bold Italic |
| Graph equation color | #999999 |
| Equation — alphabet | 10 Bold Italic |
| Equation — numeral | 10 Bold |
| Descriptive label (axis heading) | Proxima Nova, 18px, #999999, Regular |
| Heading (math symbol text) | Latin Modern Roman CK12, 18px, #999999, 10 Bold / 10 Bold Italic |
| Superscript / subscript | 21px |
| Plotted line stroke width | 2 px |
| Plotted line cap | Round |
| Plotted line join | Round |
| Plotted line arrowhead | Arrow 7, 60% scale |
| AI arrowhead for a 2 px plotted stroke | Solid triangle, approximately 10 px |
| Plotted line pattern | Solid |

| Property | Grade 6–7 | Grade 8–9 | Grade 10+ |
|---|---|---|---|
| Plotted point diameter | 10 px | 6 px | 4 px |

Context / exception: Use #666666 when colored fills make the default equation color #999999 hard to read.

Context / exception: Y-axis label: right side for bar graphs, left side for function graphs. 10px from axis line.

Context / exception: Use title case for headings, object names, graph description text.

Context / exception: Equation on graph: minus = hyphen. Equation below graph: use math symbols.

UNRESOLVED: Open endpoint dimensions and treatment remain unresolved.

Reference: [Axis labels on a plotted graph](references/math/2025/image5.png)

Reference: [Linear graph label callouts](references/math/grade-10/image1.png)

Reference: [Graph title and descriptive labels](references/math/grade-10/image32.png)

Reference: [Title case on a graph](references/math/grade-10/image3.png)

Reference: [Minus and equation symbols on graph](references/math/grade-10/image33.png)

Reference: [Equation on a plotted curve](references/math/grade-10/image25.png)

Reference: [Equation below graph](references/math/grade-10/image34.png)


### Function / Inequality Graphs

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=function-graph

| Property | Specification |
|---|---|
| Equation font | Latin Modern Roman CK12, 16 px · letters 10 Bold Italic · numerals 10 Bold |
| Axis labels (X, X′, Y, Y′) | Latin Modern Roman CK12, 16 px, #666666, 10 Bold Italic |
| Alphabet labels | Latin Modern Roman CK12, 16px, #666666, 10 Bold Italic |
| Coordinate label spacing | No space after the comma: A(5,2), A(0,2), (0,2). Apply during manual typesetting and in editable SVG text. |
| Axis numeral markers | Latin Modern Roman CK12, 14px, #000000 @ 40% opacity · 10 Bold |
| Axis labels (x, y) | Latin Modern Roman CK12, 14px, #666666, 10 Bold Italic |
| Negative axis numerals | Use hyphen-minus - (U+002D), not mathematical minus − (U+2212): -1, -2/3. No extra space after the sign. |
| Graph equation color | #999999 |
| Equation color on low-contrast fills | #666666 |
| Grid color | #E6E6E6, 1 px |
| Solution region | #4D80F5 @ 40% opacity |
| Region shade 1 | #EE706B at 20% opacity |
| Region shade 2 | #5BC9CA at 20% opacity |
| Region shade 3 | #5EBF43 at 15% opacity |
| Region shade 4 | #A165EF at 10% opacity |
| Region shade 5 | #2189F9 at 15% opacity |
| Region shade 6 | #F29D38 at 25% opacity |
| Region shade 7 | #CDCA52 at 30% opacity |
| Plotted line stroke width | 2 px |
| Plotted line cap | Round |
| Plotted line join | Round |
| Plotted line arrowhead | Arrow 7, 60% scale |
| AI arrowhead for a 2 px plotted stroke | Solid triangle, approximately 10 px |
| Boundary pattern — documented inclusive examples | Solid |

| Property | Grade 6–7 | Grade 8–9 | Grade 10+ |
|---|---|---|---|
| Plotted point diameter | 10 px | 6 px | 4 px |

Context / exception: Match each region’s shade to its arrow color. Adjust shade opacity for the hue and number of overlapping regions. The solution region uses its specified 40% opacity.

UNRESOLVED: Open endpoint dimensions and treatment remain unresolved.

UNRESOLVED: Strict-inequality boundary notation is outside the supplied examples and remains unresolved; no dash dimensions have been approved.

Reference: [Inequality graph with shaded regions](references/math/2025/image9.png)


### Multi-line Graph — Equation Line Colors

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=multi-line-graph

| Property | Specification |
|---|---|
| Primary line | #EE706B |
| Secondary line | #5BC9CA |
| 3rd line | #5EBF43 |
| 4th line | #A165EF |
| 5th line | #2189F9 |
| 6th line | #F29D38 |
| 7th line | #CDCA52 |
| Plotted line stroke width | 2 px |
| Plotted line cap | Round |
| Plotted line join | Round |
| Plotted line arrowhead | Arrow 7, 60% scale |
| AI arrowhead for a 2 px plotted stroke | Solid triangle, approximately 10 px |
| Plotted line pattern | Solid |

| Property | Grade 6–7 | Grade 8–9 | Grade 10+ |
|---|---|---|---|
| Plotted point diameter | 10 px | 6 px | 4 px |

Context / exception: Use this palette in order when plotting multiple equation lines on one graph. Equation text follows the graph label color rule.

UNRESOLVED: Open endpoint dimensions and treatment remain unresolved.

Reference: [Grade 10 example with multiple equation lines](references/math/grade-10/image20.png)


### Bar graphs — shared rules

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=bar-graph

Shared rules: graph-grid, graph-axis (see matching sections in this appendix or the website).

| Property | Specification |
|---|---|
| Grade 10 mixed category label (e.g. 5 yr old) | Latin Modern Roman CK12, 14 px, #999999 · numeral 10 Bold, words 10 Bold Italic |
| Category labels to axis heading | 10 px of clearance |
| Grid lines | 1px, #e6e6e6, Round |
| Bar labels (day/month etc) | Latin Modern Roman CK12, 14px, #999999, 10 Bold |
| Axis label (Days of Week etc) | Proxima Nova, 18px, #999999, Regular |
| Legends | Latin Modern Roman CK12, 14px, #999999, 10 Bold |
| Chart / Axis title | Proxima Nova, 18px, #999999, Normal |
| Data on bars | Latin Modern Roman CK12, 14px, #999999, 10 Bold |
| Bar gap | 1.5× bar width |
| Double bar gap | 4px (same category) |
| Bar outline width | 2 px |
| Bar outline pattern | Solid |
| Bar outline color | Use the assigned color from the approved bar palette |
| Bar fill color | Same palette color as the outline |
| Bar fill opacity | 30% |
| Grouped bar gap — between categories | 4 px; applies to double bars and groups of three or more |
| Grouped bar gap — within category | 4 px between adjacent bars; applies to double bars and groups of three or more |

Context / exception: Horizontal labels if ≥10px spacing. Switch to vertical if tight.

Context / exception: Axis line layer must be above bar graph layer in Illustrator.

Context / exception: Historical examples may show solid fills. Use the approved 2 px outline and matching fill at 30% opacity.

Reference: [Bar graph label callouts](references/math/grade-10/image31.png)


### Vertical bar graph

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=vertical-bar-graph

Shared rules: bar-graph, bar-colors (see matching sections in this appendix or the website).

| Property | Specification |
|---|---|
| Example orientation | Vertical bars; category labels along the horizontal axis. |

Reference: [Vertical bars with horizontal category labels](references/math/2025/image23.png)

Reference: [Vertical bars with rotated category labels](references/math/2025/image32.png)

Reference: [Vertical bar graph example](references/math/grade-9/image8.png)


### Horizontal bar graph

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=horizontal-bar-graph

Shared rules: bar-graph, bar-colors (see matching sections in this appendix or the website).

| Property | Specification |
|---|---|
| Example orientation | Horizontal bars; category labels along the vertical axis. |

UNRESOLVED: An explicit spacing rule for category text beside horizontal bars is not supplied. The vertical-label rotation instruction must not be assumed to describe horizontal bar orientation.

Reference: [Horizontal bar graph example](references/math/grade-9/image4.png)


### Double bar graph

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=double-bar-graph

Shared rules: bar-graph, bar-colors (see matching sections in this appendix or the website).

| Property | Specification |
|---|---|
| Within-category bar gap | 4px (same category) |
| Between-category group gap | 4 px |

Reference: [Double bar graph — two bars per category](references/math/2025/image22.png)


### Grouped bar graph — three or more series

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=grouped-bar-graph

Shared rules: bar-graph, bar-colors (see matching sections in this appendix or the website).

| Property | Specification |
|---|---|
| Within-category bar gap | 4 px between adjacent bars in the same category |
| Between-category group gap | 4 px |
| Example structure | Three series per category are illustrated in the reference. |

Reference: [Grouped bar graph — three series per category](references/math/grade-9/image6.png)


### Histogram

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=histogram

Shared rules: bar-graph, bar-colors, graph-axis, graph-grid (see matching sections in this appendix or the website).

| Property | Specification |
|---|---|
| Bin gap | 0 px — adjacent bins touch |
| Appearance and typography | Use the shared bar outline, fill, palette and typography rules |
| Spacing override | The 0 px bin gap replaces the ordinary bar and grouped-bar spacing rules |

Reference: [Histogram — axis and contiguous bins](references/math/grade-10/image21.png)

Reference: [Histogram — income distribution](references/math/grade-9/image2.png)


### Multicolor Bar Graph — Color Palette

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=bar-colors

| Property | Specification |
|---|---|
| Primary bar color | #FF6666 |
| Secondary bar color | #0DC9BB |
| 3rd bar color | #5EBF43 |
| 4th bar color | #DA51E5 |
| 5th bar color | #3399FF |
| 6th bar color | #ADBD00 |
| 7th bar color | #A165EF |
| 8th bar color | #F29D38 |


## Pie Charts

### Pie Chart

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=pie-chart

Shared rules: pie-colors (see matching sections in this appendix or the website).

| Property | Specification |
|---|---|
| Segment stroke | 2px, #FFFFFF, Round cap |
| Angle marker | 3px, #666666, Butt cap, Miter join |
| Label line | 1px, #000000, Round |
| Label points | 6px, #000000 |
| Numerals — inside chart | Latin Modern Roman CK12, 18px, #000000, 10 Bold |
| Descriptive labels — inside chart | Proxima Nova, 18px, #000000, Bold |
| Descriptive labels — outside chart | Proxima Nova, 18px, #4a4a4a, Regular |
| Measurement label numerals — outside percentages and angles | Latin Modern Roman CK12, 18px, #000000, 10 Bold |
| Measurement label alphabets — outside | Latin Modern Roman CK12, 18px, #000000, 10 Bold Italic |
| Legends | Proxima Nova, 18px, #666666, Regular |
| Title | Proxima Nova, 21px, #000000, Bold |

Context / exception: Measurement numerals, including percentages and angles, use #000000 inside and outside the pie. Outside descriptive text uses #4A4A4A Regular. Add a label line and point when data cannot fit inside.

File: Pie Chart Reference File — https://drive.google.com/file/d/1egheyvUESNyesFVDy-P8KIOIFBttUEY9/view?usp=sharing

Reference: [“Food” and 90° both fit inside the blue slice.](references/math/grade-8/image5.png)

Reference: [The “School” label sits outside the slice. Its 180° measurement stays inside.](references/math/grade-8/image3.png)

Reference: [Follow the leader from the green slice to 15% and “Others”. The historical figure shows placement. Use the current numeral color listed here.](references/math/grade-8/image1.png)

Reference: [Pie chart with outside category labels](references/math/2025/image4.png)

Reference: [Pie chart with outside subject labels](references/math/2025/image6.png)

Reference: [Pie chart with values inside slices](references/math/2025/image11.png)

Reference: [Pie chart with angles inside slices](references/math/2025/image7.png)

Reference: [Pie chart with percentages outside](references/math/2025/image21.png)


### Pie Chart Color Palette

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=pie-colors

| Property | Specification |
|---|---|
| 1st | #80C0FF |
| 2nd | #F68DFF |
| 3rd | #FFA282 |
| 4th | #94E67E |
| 5th | #EAD53B |
| 6th | #A3A0FF |
| 7th | #FF8C96 |
| 8th | #7FA2CC |


## Construction Diagrams

### Construction — Lines

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=construction-lines

Shared rules: dotted-line, hatch-marker, angle-marker-spec (see matching sections in this appendix or the website).

| Property | Specification |
|---|---|
| Point color | #000000 |

| Element | Grade 6–7 | Grade 8–9 | Grade 10+ |
|---|---|---|---|
| Solid line color | #666666 | #999999 | #999999 |
| Dotted line color | #666666 | #bbbbbb | #bbbbbb |
| Arc color | #666666 | #999999 | #999999 |
| Equal-length tick mark color | #bbbbbb | #cccccc | #cccccc |
| Angle marker color | #999999 | #666666 | #666666 |
| Point size | 6px | 6px | 4px |
| Construction lines and arcs | 2px | 2px | 2px |
| Angle marker size | 3px | 3px | 3px |
| Line and arc cap | Round | Round | Round |
| Line and arc join | Round | Round | Round |
| Stroke alignment | Center | Center | Center |
| Angle marker cap | Butt | Butt | Butt |
| Angle marker corner | Miter | Miter | Miter |

Reference: [Grades 6–7: construction lines, arcs and label styles](references/math/grade-7/image3.png)

Reference: [Grades 8–9: equal-length ticks and construction callouts](references/math/grade-8/image4.png)


### Construction — Labels

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=construction-labels

| Property | Specification |
|---|---|
| Font | Latin Modern Roman CK12 |
| Vertex label size | 18px |
| Measurement label size | 18 px |
| Vertex label color | #666666 |
| Vertex label style | 10 Bold Italic |
| Measurement label (Grade 8+) | #999999 |
| Measurement label (Grade 6–7) | #333333 |
| Measurement style | Numeral: 10 Bold · Unit: 10 Bold Italic |

Reference: [Construction diagram and label callouts](references/math/grade-10/image9.png)


## Sequence Diagrams

### Sequence Diagram

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=sequence-spec

| Property | Specification |
|---|---|
| Grade 6 counter tile diameter | 36 px |
| Grade 6 counter tile clearances | 10 px at the top, 5 px at the side, 20 px between counters |
| Grade 10 sequence circle diameter | 50 px in the sequence example |
| Grade 10 factor tree circle diameter | 40 px in the factor tree example |
| Grade 10 factor tree branch to numeral | 10 px in the factor tree example |
| Line size | 2px |
| Sequence circle stroke | 2 px, #999999, centered |
| Grade 10 sequence point size | 4 px in the sequence example |
| Point color | #000000 |
| Grade 6 Illustrator Scale dialog (source example) | Uniform 120% · Scale Corners enabled · Scale Strokes & Effects disabled |
| Grade 6 sequence arrow | Arrow 7, 1 px stroke, 20% scale |

| Property | Grade 6 | Grade 7–10+ |
|---|---|---|
| Line color | #666666 | #999999 |
| Callout 1 — counter / ordinal font | Latin Modern Roman CK12 | Latin Modern Roman CK12 |
| Callout 1 — counter / ordinal size | 18px | 14px |
| Callout 1 — counter / ordinal color | #333333 | #999999 |
| Callout 1 — counter / ordinal style | 10 Bold | 10 Bold |
| Callout 2 — annotation / circle numeral font | Proxima Nova | Latin Modern Roman CK12 |
| Callout 2 — annotation / circle numeral size | 18px | 18px |
| Callout 2 — annotation / circle numeral color | #000000 | #999999 |
| Callout 2 — annotation / circle numeral style | Regular | 10 Bold |
| Callout 3 — result / term font | Latin Modern Roman CK12 | Latin Modern Roman CK12 |
| Callout 3 — result / term size | 18px | 14px |
| Callout 3 — result / term color | #000000 | #999999 |
| Callout 3 — result / term style | 10 Bold | 10 Bold Italic |

Context / exception: Grade 6 arc construction: draw a circle with a 1 px stroke and a diameter equal to the distance between the two axis markers. Remove the lower semicircle, lower the top anchor by 3 px, then center the arrow on the remaining arc.

Reference: [Sequence diagram labels and circles](references/math/grade-10/image16.png)

Reference: [Factor tree line and arrow example](references/math/grade-10/image19.png)

Reference: [Sequence diagram labels and tiles](references/math/grade-6/image2.png)

Reference: [Factor tree labels and branches](references/math/grade-6/image9.png)

Reference: [Sequence arrow on a number line](references/math/grade-6/image4.png)

Reference: [Step 1 · Draw the circle between axis markers](references/math/grade-6/image6.png)

Reference: [Step 2 · Remove the lower semicircle](references/math/grade-6/image1.png)

Reference: [Step 3 · Select the top anchor point](references/math/grade-6/image8.png)

Reference: [Step 4 · Lower the top anchor point](references/math/grade-6/image7.png)

Reference: [Step 5 · Center the arrow on the arc](references/math/grade-6/image3.png)

Reference: [Illustrator arrowhead settings for a sequence](references/math/grade-6/image5.png)


## Reference interpretation

References in this pack may contain historical Illustrator settings and annotation text. Use the current values and owner corrections above when annotations differ. Do not reproduce callout markers, UI screenshots or label text as part of generated artwork. Individual Markdown downloads have relative reference links; use the subject ZIP for the image files. Additional external files may require Drive access.
