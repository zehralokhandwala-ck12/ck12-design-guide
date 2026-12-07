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
