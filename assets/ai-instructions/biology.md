# Biology artwork instructions

## Editable SVG delivery

When SVG is requested, use SVG-FOR-ILLUSTRATOR.md. Keep any authorized text live and editable; preserve separate geometry for arrow shafts and heads with explicit styles. Do not outline letters or flatten the master. A good browser preview does not verify Illustrator import. The normal generation default remains artwork without labels for manual finishing.

## Mandatory final-file delivery

Follow FINAL-EXPORT.md and its separate SVG route when SVG is requested. For raster delivery, a generation above 1000 px is a working render, not the final CK-12 deliverable. Resize using a file-processing tool, save and reopen the final file, verify its actual pixel dimensions, and return that resized file's download link with the measured width and height. If this cannot be done, identify the result as an unverified draft instead of claiming compliance. Add manual labels after final sizing.

## Mandatory canvas and final-size lettering

Apply the general-art-style.md canvas restrictions in this subject: small/simple diagrams use 350–380 px canvases; large graphs have a 500 px maximum canvas size; concept illustrations have a maximum width of 500 px, with a larger width only for an explicitly agreed rare corner case. Preserve aspect ratio. Verify the actual final export size before manual lettering. The 18 px manual label size is relative to these canvases; retain any specifically approved role-based font-size exception.


Use with general-art-style.md. This file supplies Biology-specific structure guidance and the current specification appendix. Generate artwork only; add labels and leader lines manually.

## Biology visual treatment

Use the general flat educational style for newly generated Biology artwork. Use legacy examples for structure and assigned colors; do not reproduce glossy gradients merely because an older asset contains them. Keep cell types, organelles and molecular representations distinct. For high-detail anatomy, retain features that explain the lesson without introducing photorealistic texture.

Apply semantic colors to the named structure, not to every superficially similar shape. Preserve identity and color across process stages. When a source lists a family of colors without assigning every hue to a substructure, do not invent a more specific mapping and call it an approved rule.

## Structure and process checks

- Cells: distinguish cytoplasm, membrane and wall where relevant. Put the wall outside the plasma membrane. Include organelles appropriate to the cell type and lesson. Chloroplasts are not present in every plant cell.
- Plant cells: preserve the appropriate vacuole, nucleus and cytoplasmic arrangement for the requested view. Use #99DD17 for plant-cell cytoplasm, as explicitly approved, despite the older pale-yellow swatch. This is not a default for animal or bacterial cytoplasm.
- Bacteria: distinguish plasma membrane, wall and any capsule. Use species-appropriate morphology. Do not add a membrane-bound nucleus or typical eukaryotic membrane-bound organelles. Add flagella, pili and plasmids only when relevant.
- Mitochondria: distinguish the outer boundary and folded inner membrane in detailed views. Golgi and ER must remain recognizable, different structures. Do not assign unconfirmed Golgi/lysosome colors from an inferred screenshot mapping.
- Genetics: distinguish nuclear chromatin from molecular DNA. Maintain the required base pairing when individual bases are shown. An X-shaped chromosome is appropriate for a replicated condensed chromosome, not every chromosome in every state.
- Proteins: distinguish primary sequence, local secondary structure, folded single chain and multi-chain assembly. Preserve the representation requested by the lesson.
- Membranes: orient phospholipid heads toward aqueous regions and tails inward. Position membrane proteins in relation to the membrane as required.
- Enzymes: keep the enzyme and substrate recognizable across stages; preserve the requested mechanism rather than substituting an unrelated shape sequence.
- Organisms and anatomy: respect organism, life stage, left/right orientation, necessary layers, connections and part counts. Use verified supplied anatomy when a specific structure is the learning objective.
- Processes: preserve sequence, counts, identity and direction across panels. Add only the arrows needed to explain the relationship.

## Approved corrections and manual finishing

Biology leader lines are 2 px #000000 for all leaders, per the owner decision. Add them manually with the labels. The earlier gray-leader fallback prose is superseded.

Use the current Nucleus & DNA Strand values in the appendix (#E63232 and #451FFF in their named roles), rather than the conflicting standalone draft values #E63535/#4A21FA. Do not substitute colors based on the apparent color of a compressed screenshot.

Manual typography follows the appendix, including its crowded-diagram and heading/subheading exceptions. Keep generated artwork text-free.

## What this file does not approve

The supplied v1.2 draft includes inferred Golgi/lysosome mapping, an amylase palette, xylem/phloem preferences, default molecular colors and a table-design extension. They are not included as approved Biology production values here because they are not confirmed in the effective guide. Request a task-specific decision if needed. The unassigned additional energy-carrier swatch remains unassigned; do not guess its molecule.

## Review before use

Use only the appendix sections relevant to the current illustration. Numeric settings for protein ribbons, lipid tails and energy-carrier shapes are context-specific, not defaults for cells or general scene artwork. Human review is still required for anatomy and exact colors.


---

# Current specification appendix

Snapshot: 10 December 2026. Includes published website edits at build time. Use relevant sections only. Artwork generation and manual typography are separate stages. Exact hex values are targets to check in an editor; generated raster pixels may differ.


## Labels & Typography

### General Label Specs

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=bio-general-labels

| Property | Specification |
|---|---|
| Font | Proxima Nova |
| Heading | 21px, Bold |
| Subheading | 18px, Bold |
| Label text | 18px, Regular |
| Label color (primary) | #999999 |
| Label color (secondary) | #000000 |
| Leader line (all Biology labels) | 2 px, #000000 |
| Heading to subheading | 40 px in the source example; adjust for canvas space |
| Subheading to bracket | 10 px in the source example; adjust for canvas space |

Context / exception: Label text uses #999999 by default. For every Biology leader line, use a 2 px black stroke (#000000).

Context / exception: Use black label text when gray text merges with the illustration.

Context / exception: If there is no subheading in the image, use 18px Bold for the heading instead of 21px.

Context / exception: If the image has more labels, 16px is acceptable for label text.

Context / exception: On dark backgrounds, add a white backing stroke for visibility. The historical Appearance panel shows 1 pt black over 2 pt white. The working black leader is 2 px.

File: Artwork Creation Guide — https://docs.google.com/document/d/1Zd2j9117hieGSQTK3h3OicJoPJRUPu2ReIlF7ApoYFk/edit?tab=t.0

Reference: [Biology P21 · Heading and leader lines on an illustration](references/biology/updated/image23.png)

Reference: [Biology P22 · Dark-background label example](references/biology/updated/image7.png)

Reference: [Biology P25 · Illustrator double-stroke settings](references/biology/updated/image22.png)


## Cell & Organism References

### Cell Membrane & Cytoplasm

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=cell-membrane

| Property | Specification |
|---|---|
| Cytoplasm | #FFDECC |
| Cell membrane · light | #FFA792 |
| Cell membrane · dark | #EA7373 |

Reference: [Biology P35 · Cell membrane and cytoplasm palette](references/biology/updated/image8.jpg)


### Chromosome

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=chromosome

| Property | Specification |
|---|---|
| Chromosome | #173766 |

Reference: [Biology P38 · Chromosome palette](references/biology/updated/image6.jpg)


### DNA — ATGC

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=dna-atgc

| Property | Specification |
|---|---|
| A · adenine | #FF7A9D |
| T · thymine | #FFBC50 |
| C · cytosine | #61DE94 |
| G · guanine | #7295FF |

Reference: [Biology P40 · DNA bases A T G C palette](references/biology/updated/image3.jpg)


### Enzymes

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=enzymes

| Property | Specification |
|---|---|
| Magenta | #DE62D0 |
| Green | #42DD82 |
| Yellow | #FFDC4A |
| Orange | #FF8D47 |
| Gray | #ADBCBF |
| Cyan | #80CDE1 |

Reference: [Biology P43 · Enzyme palette](references/biology/updated/image12.jpg)


### Mitochondria

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=mitochondria

| Property | Specification |
|---|---|
| Dark pink | #C6056A |
| Bright pink | #F236AF |

Reference: [Biology P47 · Mitochondria palette](references/biology/updated/image20.jpg)


### Nucleus & DNA Strand

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=nucleus-dna

| Property | Specification |
|---|---|
| Nucleus · coral | #FF7566 |
| Nucleus · red | #E63232 |
| Nucleus · orange | #FF9203 |
| DNA in nucleus | #451FFF |
| Ribosomes in nucleus illustration | #3708B7 |

Reference: [Biology P51 · Nucleus and DNA strand palette](references/biology/updated/image1.jpg)


### Ribosome

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=ribosome

| Property | Specification |
|---|---|
| Light purple | #968FEF |
| Dark purple | #323296 |

Reference: [Biology P53 · Ribosome palette](references/biology/updated/image9.jpg)


### Plant Cell

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=plant-cell

| Property | Specification |
|---|---|
| Cell wall fill | #99DD17 |
| Cell wall outline | #39C121 |
| Cytoplasm (plant cell) | #99DD17 |
| Cell membrane fill | #06874F |
| Cell membrane outline | #024225 |

Context / exception: Use the printed #99DD17 value for plant-cell cytoplasm. The pale-yellow sample in the source image is an earlier discrepancy.

Reference: [Biology P57 · Plant cell diagram](references/biology/updated/image2.png)

Reference: [Biology P59 · Plant cell palette](references/biology/updated/image21.png)


### Bacteria Cell

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=bacteria-cell

| Property | Specification |
|---|---|
| Cell wall fill | #F236AF |
| Cell wall outline | #CE097A |
| Cytoplasm | #EAE6FF |
| Plasma membrane | #CA6EFF |
| Capsule | #8E32F9 |
| Pilus | #8E2680 |

Reference: [Biology P63 · Bacteria cell diagram](references/biology/updated/image4.png)

Reference: [Biology P66 · Bacteria cell palette](references/biology/updated/image17.png)


### Membrane Proteins

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=membrane-proteins

| Property | Specification |
|---|---|
| Blue | #3D7FB3 |
| Purple | #D15CD9 |

Reference: [Biology P70 · Membrane protein palette](references/biology/updated/image15.png)


## Protein Structure

### Primary Structure

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=protein-primary

| Property | Specification |
|---|---|
| Fill color | #66a2ed |
| Stroke color | #4172b2 |
| Stroke size | 0.5px |
| Outer path color | #839ba8 |
| Outer path stroke | 2.5px |
| Inner path color | #bdccd4 |
| Inner path stroke | 1.5px |

Reference: [Biology P75 · Primary protein structure](references/biology/updated/image16.png)


### Secondary Structure

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=protein-secondary

| Property | Specification |
|---|---|
| Ribbon · yellow | #FFD15E |
| Ribbon · orange | #E9803F |

Reference: [Biology P82 · Secondary protein ribbons](references/biology/updated/image14.png)

Reference: [Biology P85 · Secondary protein structure palette](references/biology/updated/image11.png)


### Tertiary Structure

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=protein-tertiary

| Property | Specification |
|---|---|
| Fill color | #8564d5 |
| Stroke color | #5b4491 |
| Stroke size | 1px |

Reference: [Biology P89 · Tertiary protein structure](references/biology/updated/image10.png)


### Quaternary Structure

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=protein-quaternary

| Property | Specification |
|---|---|
| Blue fill | #8564d5 |
| Blue stroke | #5b4491 |
| Pink fill | #d471b6 |
| Pink stroke | #aa5172 |
| Stroke size (both) | 1px |


## Lipids

### Lipid — Low Fidelity

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=lipid-low

| Property | Specification |
|---|---|
| Head fill | #ff816e |
| Head stroke | #a14739 |
| Head stroke size | 0.5px |
| Tail color | #bf7b24 |
| Tail stroke | 0.5px, Round corner |

Reference: [Biology P103 · Low-fidelity lipid](references/biology/updated/image13.png)


### Lipid — High Fidelity

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=lipid-high

| Property | Specification |
|---|---|
| Lipid head | #D06955 |
| Lipid tail | #FFD592 |

Reference: [Biology P111 · High-fidelity lipid head and tail palette](references/biology/updated/image5.png)


## Energy-Carrying Molecules

### Molecule Shapes

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=energy-molecule

| Property | Specification |
|---|---|
| Shape height | 30px |
| Blue fill | #58a3f0 |
| Blue stroke | #3d71a6 |
| Yellow fill | #ffe77a |
| Yellow stroke | #bfad5c |
| Stroke size | 2px |
| Corner radius | 5px |
| Padding | 10px each side |
| ATP starburst fill | #fcef58 |
| ATP starburst stroke | #b9ad45, 1px |

Reference: [Biology P115 · Energy-carrying molecule labels](references/biology/updated/image18.png)

Reference: [Biology P123 · ATP shape](references/biology/updated/image19.png)


## Reference interpretation

References in this pack may contain historical Illustrator settings and annotation text. Use the current values and owner corrections above when annotations differ. Do not reproduce callout markers, UI screenshots or label text as part of generated artwork. Individual Markdown downloads have relative reference links; use the subject ZIP for the image files. Additional external files may require Drive access.
