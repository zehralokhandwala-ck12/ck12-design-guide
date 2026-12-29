# SVG for Adobe Illustrator — editable master requirements

Version 2.5.6
Use with general-art-style.md, FINAL-EXPORT.md and the relevant subject file. This is a conservative SVG construction profile for editable Illustrator handoff, not a guarantee that all SVG features import identically in every Illustrator version.

## Two deliverables have different jobs

An editable SVG master must preserve vector objects, live strokes and any authorized live text. A PNG is only a preview or raster delivery. Keep the master editable when producing the preview; never replace it with a traced or flattened preview.

Default AI artwork remains text-free so labels can be added manually. If revising an existing labelled SVG, preserve its text as text. If a brief explicitly requires editable SVG labels, include authorized wording as live text; this is an explicit exception to the text-free generation default. Do not outline text to simulate compliance with a no-text rule.

## Live text

- Keep wording in actual <text> elements, using <tspan> only when needed for separate styles, subscripts or superscripts. Text must be selectable with Illustrator's Type tool.
- Do not convert letters, numerals, equations or labels to paths, polygons, symbols or raster images. Do not trace text from a generated bitmap. Adding a hidden text copy behind outlined letters is not an editable-text solution.
- Set font-family, font-size, font-weight, font-style and fill explicitly from the subject rules. Use px or pt exactly as specified. Use simple x/y positioning and text-anchor where practical; avoid complex text-on-path or browser layout features for ordinary labels.
- The receiving computer needs the specified font installed for faithful appearance. If unavailable, report the missing font rather than outlining text or silently changing the family to make the preview look similar.
- For existing text already outlined in the input, do not claim it is recoverable as text. Use the original wording/source to recreate live text and compare it manually; otherwise ask for the missing wording.

## Arrows that do not depend on SVG markers

For AI-produced technical arrows, draw BOTH parts explicitly in the SVG:

1. Shaft: an ordinary <line>, <polyline> or <path> with fill="none", a concrete stroke color, positive stroke-width, and explicit stroke-linecap/stroke-linejoin.
2. Head: a separate filled <polygon> or closed <path> in the assigned arrow color. A curved shaft needs the head aligned with its endpoint tangent. Join the base to the shaft without a visible gap. Keep both components inside one identifiable arrow group so they can be moved together.

For Math: 2 px shaft plus approximately 10 px triangular head. For vectors: 3 px shaft plus approximately 15 px triangular head. These do not prescribe a new exact triangle width/height pair. Use other arrow forms only when the subject meaning requires them; a reaction or reversible arrow must keep its correct meaning.

Do not rely on marker-start, marker-mid, marker-end, context-stroke/context-fill, a referenced marker definition, text arrow glyphs or an Illustrator-only live arrow effect for generated arrows. Do not assume a marker that appears in a browser will necessarily survive the receiving Illustrator import. Expand arrow markers into explicit geometry while retaining the shaft as a visible editable stroke. This is not an instruction to convert ALL artwork or text to outlines.

## Clean arrow tips — no shaft overshoot

The arrowhead apex is the visible end of the arrow. No shaft, round-cap nub, duplicate line or stray path may protrude through or beyond the head, or show along its sloping sides. Apply this to EVERY arrowhead, including both ends of dimension arrows, graph axes, number lines, vectors and curved arrows. Preserve subject-specific open, half-head, reaction and reversible-arrow forms; do not replace them with solid triangles merely to conceal a defect.

For a separate solid triangular head:

1. Place its apex at the intended arrow endpoint. Align the triangle centerline with the shaft direction (the endpoint tangent for a curved shaft).
2. Find the triangle's base midpoint. End the shaft at that midpoint or just inside the head near its base, with enough overlap to avoid a seam. Do NOT run the shaft to the apex or beyond it. For a double-headed arrow, shorten BOTH shaft ends to their respective head bases.
3. Account for the actual stroke width and end cap: a round cap extends beyond its path endpoint. Keep the entire capped stroke near the join within the head silhouette so it cannot emerge near the tip or sides. Keep the specified round cap; correct the shaft geometry instead of changing the approved cap, shrinking the head or using a background-colored patch.
4. Draw the head above the shaft in the SVG paint order. Remove duplicate or original full-length shafts left behind by marker expansion. Paint order alone cannot hide a shaft that extends beyond the triangle. If the arrow is translucent, apply shared opacity to the arrow group where appropriate so the overlap does not create a darker seam; preserve assigned subject opacity.

Keep the shaft and head as separately editable geometry in one group. Shortening a covered shaft must not move the intended arrow tip, measured endpoints or diagram points. Check diagonal, horizontal, vertical and curved arrows, not only one convenient orientation.

Before delivery, inspect EVERY head in a rendered preview at the final canvas size and at enlarged zoom. Reject protruding shafts, rounded tip bumps, gaps, clipped heads and misaligned joins; correct the geometry and re-render the saved file. Repeat this check after resizing/export and, when available, after opening in Illustrator. Do not claim an actual SVG is repaired or Illustrator-tested from a screenshot alone.

## Self-contained SVG styling and geometry

- Supply a valid XML SVG with xmlns="http://www.w3.org/2000/svg", explicit width/height in the chosen units and a matching viewBox. Prefer a simple final-pixel coordinate system so numeric stroke and font sizes are straightforward to inspect.
- Put fill, stroke, stroke-width and opacity directly on important shapes and arrow components. Use literal colors such as #999999; do not depend on CSS variables, currentColor, external stylesheets or browser defaults.
- Keep fill opacity distinct from stroke opacity. Review inherited fill="none", stroke="none", hidden display/visibility and zero opacity on groups: they can unintentionally hide an arrow or its shaft.
- Use explicit geometry instead of <use>/<symbol> indirection for essential arrow/line objects. Resolve local references and avoid external linked geometry. Keep referenced objects within the document if any nonessential reference remains.
- Avoid filters, masks, clipping and browser-only effects on essential arrow components. Where clipping is needed elsewhere, check that no shaft or head falls outside the clip or canvas. Do not flatten the entire figure to eliminate a local effect.
- Keep transforms simple and consistent. If baking a transform into coordinates, verify that line widths, text sizes, arrowhead orientation and point sizes still match at final scale. Changing only the viewBox or width can make the apparent final stroke size wrong.
- Organize artwork, arrows, point markers and labels into descriptive groups. They must remain independently editable; grouping is not the same as combining everything into one compound path.
- Do not embed the whole drawing as an <image> or label raster tracing as an editable SVG. Preserve necessary vector geometry. If a raster illustration must be included, identify that part as raster.

## SVG-specific final export

Save the actual editable .svg file. Read its XML to check its final width, height, viewBox, visible geometry and styling. Render a preview to inspect composition, arrows, point markers and clipping. Raster export rules apply to the preview PNG, not to converting the editable master into a bitmap.

Where tools support it, check that intended text is stored as <text>, arrows have both shaft and head geometry, no external style/marker dependency is required, and the SVG parses without errors. An XML check alone cannot prove all labels are live or all arrows look correct; compare with the intended wording and the visual reference.

Open the saved SVG in Adobe Illustrator before claiming Illustrator compatibility:

- Check every expected arrow: shaft visible, head visible, correct color/direction/size, no missing ends, shaft overshoot, exposed round-cap nubs or gaps at the head join.
- Select a label with the Type tool and edit one character. Check its font, size and position, then restore it.
- Confirm shapes, shafts, heads, point markers and labels remain separately selectable.
- Check the final artboard dimensions and visible crop.
- Save a working .ai copy when native Illustrator editability is needed, preserving the SVG source.

If Illustrator is unavailable, state: 'SVG structure and preview checked; Illustrator import not verified.' Do not claim a browser preview is proof of successful Illustrator import.

## Repair request for an affected SVG

Use the supplied SVG as the input. Preserve the accepted artwork and wording. Keep all existing live text as <text>; recreate outlined text only from supplied original wording. Replace marker-based arrowheads with explicit head geometry and give each shaft its own visible stroke attributes. Resolve external styling/references that affect these objects. Keep the SVG self-contained and editable. Check final dimensions and return the repaired SVG plus a preview. Report any text whose original wording is unavailable and whether an Illustrator-open check was actually performed.

## Technical references

Adobe describes how SVG font export can convert text to outlines, making it no longer editable as text, and how preserving Illustrator editing data differs from ordinary SVG export:
https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/save-artwork-in-svg-format.html
https://helpx.adobe.com/illustrator/desktop/get-started/learn-the-basics/supported-file-formats-in-illustrator.html

The explicit-arrow and self-contained-style profile above is an interoperability precaution. The cause of a specific missing-arrow file must be checked in that actual SVG and receiving Illustrator version; it is not established merely by seeing a good browser preview.
