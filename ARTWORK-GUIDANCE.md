# Downloadable AI source packs

The website AI instructions tab now offers files instead of a prompt form. General art direction and subject rules are separate standing sources. The original user-supplied Biology v1.2 draft remains untouched outside this repository.

## Files and maintenance

- ai-instructions/general-art-style.md: editorial general style, level of detail, composition, input handling, output and quality checks.
- ai-instructions/{biology,chemistry,physics,mathematics}.md: editorial subject generation rules. Do not put an entire spec snapshot in these editorial files.
- assets/ai-instructions/: downloadable general/subject Markdown, START-HERE, manifest and four subject ZIPs.
- scripts/build-ai-packs.cjs: replays effective site data, including published edits, appends relevant specification tables and reference links to each subject file, then calls scripts/package-ai-packs.py to produce deterministic ZIPs. Run from the repo root with `node scripts/build-ai-packs.cjs` after changing editorial instructions, specs or the published registry.

The downloadable files are dated snapshots, not live synchronized documents. Refresh them with the build command when approved specs change. The source files remain plain Markdown for easy maintenance.

## Pack contents

Every pack contains general-art-style.md, its subject .md, START-HERE.md and local references used on current subject cards. Biology has 18 cards and 23 reference files; Chemistry 24/33; Physics 15/20; Mathematics 32/81. Local reference bytes are unchanged. Earlier creation-process archival galleries are omitted from the packs, while all originals remain in the website source library. External Drive assets are listed but not downloaded or rehosted.

Users should extract the pack and supply the Markdown plus the reference images relevant to the task. Do not imply that adding an unopened ZIP automatically makes all images visible to an AI tool. Generation uses a short ordinary task request; no website form is required.

## Review of the supplied Biology v1.2 draft

Retained: purposeful educational composition, simplified semi-realistic shapes, controlled flat scene rendering, explicit detail levels, anatomy/process safeguards, targeted revisions, actual-format honesty and final inspection.

Corrected: plant-cell cytoplasm is the explicitly approved #99DD17; all Biology label leaders are manually finished as 2 px #000000. Current nucleus/DNA role labels come from the effective site rather than inferred organelle mapping.

Excluded as unconfirmed production specs: inferred Golgi/lysosome colors, amylase palette, xylem/phloem preferences, generic molecular palette, unidentified energy symbol role and the added educational-table values. Generic flat/no-gradient art direction does not override Chemistry model shading or technical line requirements. Proposed medium-detail, white-background and lighting fallbacks are explicitly operational guidance, not claimed historical policy.

The website spec panel's table styling is unrelated to the draft's educational illustration table extension; the new source packs do not change either site's production specs.

## Verification and limits

All ZIPs opened without errors; embedded Markdown matches the downloadable versions, every bundled reference matches the source bytes, and all card sections are present. Mocked page rendering for four routes confirms every download exists and there are no form inputs. Source/inline script syntax and whitespace checks pass. Browser rendering was unavailable in the current automation session. No generated-artwork comparison has established output reliability; evaluate a representative Biology and Chemistry task next.


## Version 2.1 — canvas and AI arrowheads, 7 December 2026

Owner-specified restrictions now lead the shared guide and are repeated in all four subject files: 350–380 px canvas for small/simple diagrams, maximum 500 px canvas for large graphs, and maximum 500 px width for concept illustrations except rare explicitly agreed cases. The files distinguish final-size artwork from a larger working render and require manual lettering after resizing; 18 px is interpreted at final canvas size, with existing text-role exceptions retained.

Math 2 px arrows use an approximately 10 px solid triangular head. AI vectors use a 3 px stroke and an approximately 15 px solid triangular head. No exact triangle width/height pair has been invented. Historical Illustrator 3 pt and arrow-number/percentage values remain identified as application references, not px conversions or overrides of the explicit AI geometry. Math canvas values and AI arrowhead rows on the website are updated accordingly.

Rebuilt all Markdown snapshots and ZIPs, updated the local source-pack copies and versioned download URLs. All four ZIPs passed byte/reference integrity checks and the expected-rule assertions. Math effective data, inline syntax and proposal pilot checks passed. No image-generation trial is claimed by these tests.


## Version 2.2 — source graphic styles, 7 December 2026

Inspected the newly supplied word doc/math/content-ux-graphic-styles.ai. It is a PDF-compatible Illustrator file dated 22 April 2020, with an sRGB preview and a Zstandard-compressed Illustrator private stream. scripts/extract-graphic-library.py decodes the embedded source and recovers 110 named style records and exports only the 88 Math diagram, graph and point styles (22 non-Math/UI styles excluded). It reads stored RGB fields rather than sampling preview colors. Nested opacity/width token lists in the JSON are audit data, not claimed as a fully resolved appearance engine.

The reviewed math-shape-styles.md file distinguishes six object fills (gray, teal, purple, ochre, red and white), their 30/40% fill opacity, outlined variants, neutral styles and intentional highlight roles. White fill-only at 40% is distinct from the opaque white outlined variant. It keeps current grade overrides, chart palettes and AI arrow geometry ahead of older library settings. No source stroke-width list is treated as a default for every shape.

The Math ZIP now contains the shape guide, original .ai, Math-only SVG palette preview and filtered extracted JSON. Other subjects do not acquire Math shape defaults. The Graphic Style Library resource now downloads the supplied original locally rather than requiring Drive access. The original .ai bytes are unchanged.

Validation: original-file and ZIP byte checks passed; all six source fill colors and opacities agree with extracted records; 110 named records recovered; current first multiline/pie palette colors preserved; proposal pilot and syntax checks pass. Original artboard rendered with Poppler and visually inspected. No image-generation test has yet measured whether a model follows these color constraints.


UI exclusion: the Math source reference omits UI components, action buttons, interface-status styles and typography/interface helpers. The original Illustrator file remains byte-identical as a downloadable source asset; its unrelated built-in styles are not copied into the AI palette inventory or palette preview.


## Version 2.3 — grid and stroke simplification, 7 December 2026

Owner decision: keep one Math grid, #E6E6E6 at 1 px, and replace legacy 5 px strokes with 2 px, including diagram highlights. Four colored graph_grid variants are excluded from the effective style inventory; it now contains 84 Math styles. Affected source stroke lists are replaced with currentStrokeWidthPx: 2 and an explicit override note, rather than presenting the old width as an active option. Other source widths, 5 px point diameters and spacing are preserved. The Math function-grid rule is updated from low-opacity black to the same light-grey grid. Axes, plotted-line/region colors, vectors and angle-marker exceptions remain context-specific.

The SVG preview shows only that grey grid and 2 px highlighted strokes. The original .ai remains unmodified and is labelled as a legacy reference; its stored old appearance does not override the effective instruction guide.


## Version 2.4 — measured final export, 8 December 2026

The user reports downloaded generations mostly above 1000 px despite the canvas instructions. The packs now explicitly treat a larger generated output as an intermediate. FINAL-EXPORT.md requires choosing a final pixel canvas, tool-based proportional resizing/padding, saving, reopening to read actual width/height, and delivering the resized file rather than the original tool attachment. All subject files repeat this delivery requirement. DPI, browser preview size and filename are explicitly insufficient evidence of size. Labels follow final sizing; strokes/arrowheads require final-size checking too.

If image-processing tools are unavailable, instructions require reporting an unverified draft, not claiming a resize or compliance. This is a workflow requirement, not a guarantee that an external ChatGPT session will execute tools. No actual user-generated image was available here for a resizing trial. The website includes the final-export download and explanation. All four ZIP byte/inclusion checks and source syntax checks pass.

Technical reference reviewed: OpenAI image generation documentation, https://developers.openai.com/api/docs/guides/image-generation (output dimensions are subject to model/tool constraints; API documentation is not evidence of the exact model in the user's ChatGPT session).


## Version 2.4.2 — markers for labelled Math locations

Every named diagram location (A, B, C, Point A, named vertices/endpoints/intersections) must have a visible point marker at its exact location. Markers remain in text-free AI artwork so lettering can be added manually later. The rule uses existing grade/context-specific point sizes, preserves open-endpoint review scope and requires checking every planned label against its marker before final export. Added to the Math editorial instructions and Vertex Label spec, with a shared-guide reminder to retain Math markers. Rebuilt ZIP and content-inclusion checks passed; no image-generation trial is claimed.


## Version 2.5 — editable SVG and Illustrator handoff

The team reports text outlined into shapes and arrows/shafts missing in Illustrator despite browser previews. No affected generated SVG was present locally, so the specific import cause has not been established.

Added SVG-FOR-ILLUSTRATOR.md to all packs. New text-free artwork remains the default, while existing or explicitly authorized text must remain live <text>/<tspan>; missing fonts must be reported instead of solved by outlining. Generated arrows use explicit stroked shafts and separate filled heads, avoiding marker dependencies and inherited/browser-only styling. The guide separates editable vector-master delivery from PNG export and requires an Illustrator-open/edit check before claiming compatibility. The website exposes the guide as an individual download too.

These are conservative construction requirements, not a claim that Illustrator lacks all marker or CSS support. Adobe's SVG documentation confirms outlining removes text editability and that native editing preservation differs from generic SVG export. Actual repair/import validation requires an affected SVG and the receiving Illustrator version.

Validation: each rebuilt ZIP includes byte-identical SVG guide and the updated general/subject/export rules; syntax and package integrity checks pass. No affected file was repaired and no Illustrator import test was performed in this pass.


## Version 2.5.1 — negative graph/number-line labels

Owner rule: negative numeric graph-axis and number-line labels use compact hyphen-minus U+002D, e.g. -1 and -2/3, instead of mathematical minus U+2212, to fit the available space. Added to Math and shared AI guidance, the number-line note and axis/function specs. It applies during manual lettering or authorized live SVG text; text-free generation remains the default. No global replacement of chemical charge symbols or equations below graphs is requested. Rebuilt Math ZIP includes the explicit character codes and examples; package content and proposal checks pass.


## Version 2.5.2 — coordinate comma spacing

Coordinate pairs in graph/diagram labels have no space after the comma: A(5,2), A(0,2), (0,2). The rule applies to manual lettering and authorized live SVG text, including negative/fractional coordinates; it does not alter ordinary prose punctuation or require text in otherwise unlabelled artwork. Added to Math instructions and linear/function graph specs. Rebuilt Math ZIP inclusion and source syntax checks passed.


## Version 2.5.3 — upright Greek symbols

Greek mathematical symbols such as alpha, beta and gamma use the existing Latin Modern Roman Math symbol typeface (CK12 family in the guide), in Regular or Bold only. Italic/Bold Italic, mathematical-italic Unicode variants and skewed substitutes are excluded for Greek, even when neighboring Latin variables are italic. Authorized SVG text uses explicit font-style normal and remains live. Manual finishing remains the default. Coordinate labels still have no space after the comma. Added to the Math editorial file and symbol specs; regenerated package checks pass.


## Version 2.5.4 — multiple length measurements

For two or more linear measurements in a Math diagram, each measured span requires a separate double-headed length marker showing both endpoints. The existing stroke, grade color, spacing and arrowhead settings apply. Arrows stay in text-free artwork for manual value placement later. SVG markers use explicit shaft and two-head geometry. Restricted the old omit-arrow exception to a single unambiguous measurement so it cannot contradict the new rule. Added to the editorial Math instructions and Length Arrows spec. Rebuilt ZIP inclusion and source/proposal checks passed.

## Version 2.5.5 — aligned point-label groups

Point labels on the same straight line use a consistent side and clearance. Horizontal groups share a text baseline; A, D and B on one base are centered below their matching points. Vertical groups use a common column and sloping groups consistent outward placement. Preserve geometry and point positions, and allow only necessary collision exceptions. Added to Math editorial instructions and the Vertex Label spec, including reserved space in text-free artwork.

## Version 2.5.6 — prevent shafts protruding through arrowheads

The supplied screenshot shows a visible protruding shaft/cap at an arrow tip; the underlying SVG was not supplied, so its exact construction has not been diagnosed. Added a shared all-subject no-overshoot rule, Math guidance and shaft-to-head join rows on length arrows, vectors, number lines and graph axes. SVG instructions now terminate shafts near the head base, account for round caps, check both ends, remove duplicate shafts and preserve the intended tip locations and existing styles. Require inspection of every head at final size and enlarged zoom after export. No generated-image evaluation or Illustrator import test is claimed. Rebuilt all subject packs with the common instructions.
