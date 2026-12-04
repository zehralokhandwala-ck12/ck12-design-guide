# AI artwork instructions

The Generate artwork tab provides portable instructions for an external AI tool. It does not connect to an image-generation service or upload the designer’s references.

Content is in artwork.js. General guidance is combined with one subject’s instructions, a project brief and reference/specification notes. Copy and UTF-8 .txt download include all four sections. The manual finishing requirement is included in both the visible guidance and copied package.

These are workflow instructions, not new approved illustration specifications. Exact palettes, dimensions and rendering details come from the existing subject guide and reference files. Biology’s manual leader-line instruction preserves the approved 2 px black rule. Mathematical and chemical precision require human checking. Raster output is not described as an editable vector.

Validation: all four subject routes render; clipboard includes the entered brief and manual-label instruction; .txt download has the selected subject in its filename; reference downloads open in the side pane; navigating from a Chemistry spec selects Chemistry; no page overflow at 390 px. Syntax and whitespace checks pass.

Follow-up content can add curated approved example packages and evaluated prompts once the team selects representative tasks. No claim has been made that these instructions alone reproduce the CK-12 style reliably across AI models.


## ChatGPT instruction revision — 4 December 2026

The user selected ChatGPT as the target. The package now separates persistent project instructions from a per-artwork task brief. General rules cover source priority, content/style/spec reference roles, approved appearance, detail level, composition, exact settings and output limitations, manual finishing, targeted revisions, missing information and final checks. No universal canvas, palette or shading default is invented.

Biology includes the explicit approved plant-cell cytoplasm correction, scoped to that cell type. Chemistry distinguishes structural-formula and rendered-model Lewis dots and preserves connectivity, atom counts and stereochemistry. Text, symbols and labels remain manual finishing work.

The website provides Copy project instructions, Copy artwork brief, Copy both and combined .txt download. Brief text and reference notes are stored per subject in sessionStorage for the current browser tab; no uploads or credentials are stored there. Empty briefs show a structured task checklist rather than pretending all required input is supplied.

Validation: pure package generation for all four subjects passed scope/placeholder/manual-finishing assertions. Mocked-DOM tests passed copy separation, combined text, per-subject draft isolation and restoration. JavaScript syntax and whitespace checks passed. Browser testing was unavailable because the automation profile was in use. No artwork-generation trial or visual quality claim is made for this revision.

Next evaluation: compare one Biology and one Chemistry result against approved examples; identify style mismatches and refine the package based on those results.
