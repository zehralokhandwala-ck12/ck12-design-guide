# Chemistry artwork instructions

## Editable SVG delivery

When SVG is requested, use SVG-FOR-ILLUSTRATOR.md. Keep any authorized text live and editable; preserve separate geometry for arrow shafts and heads with explicit styles. Do not outline letters or flatten the master. A good browser preview does not verify Illustrator import. The normal generation default remains artwork without labels for manual finishing.

## Mandatory final-file delivery

Follow FINAL-EXPORT.md and its separate SVG route when SVG is requested. For raster delivery, a generation above 1000 px is a working render, not the final CK-12 deliverable. Resize using a file-processing tool, save and reopen the final file, verify its actual pixel dimensions, and return that resized file's download link with the measured width and height. If this cannot be done, identify the result as an unverified draft instead of claiming compliance. Add manual labels after final sizing.

## Mandatory canvas and final-size lettering

Apply the general-art-style.md canvas restrictions in this subject: small/simple diagrams use 350–380 px canvases; large graphs have a 500 px maximum canvas size; concept illustrations have a maximum width of 500 px, with a larger width only for an explicitly agreed rare corner case. Preserve aspect ratio. Verify the actual final export size before manual lettering. The 18 px manual label size is relative to these canvases; retain any specifically approved role-based font-size exception.


Use with general-art-style.md and the current specification appendix below. Select the representation before generating: structural formula, rendered ball-and-stick, space-filling, crystal model or a specified alternative.

## Chemistry takes priority over generic scene styling

Rendered atoms have their own outline, highlight, shade and relative-size rules. Preserve that representation even when it differs from the general flat scene defaults. Do not apply generic flat, outline-free treatment to a model whose approved spec requires outlines and highlights. Conversely, do not give structural-formula lines glossy atom shading.

## Correctness and scale

Use the supplied structure as the content authority: atom identity/count, connectivity, bond order, stereochemistry and geometry. Preserve chemical meaning when changing layout. Never alter stoichiometry for visual balance. If the chemical structure is unclear, ask before drawing.

Use the periodic-table element-color reference; do not replace its palette with generic element colors from memory. Include the relevant element colors in the task references if the model cannot inspect the vector file.

The atom-size calculation sets the DRAWN DIAMETER, not the radius. Use one common scale across molecules compared in one artwork. The corrected Ca(OH)2 example uses Ca 160 -> 100 px with H at 20 px. Other examples retain their own documented radii. Use the appendix for the calculation and context, not screenshot pixels.

Preserve supplied SVG structure and benzene-ring proportions. Enlarge the canvas for added content; use uniform scaling only when requested. Do not stretch structures independently along one axis.

## Representation-specific details

Structural-formula Lewis dots use the structural-formula rule; rendered molecular-model Lewis dots use the model rule. Their dot sizes, gaps and clearances are different. Use the relevant appendix section instead of combining them.

Keep solid, wedge, dashed and stereochemical bonds distinct in meaning. Use the documented units: the approved dashed intramolecular and carbon-chain enclosure strokes are in pt. Dash lengths are representation-specific. A numerical requirement an image model cannot achieve needs controlled drawing or manual correction.

## Manual finishing

Generate the chemical artwork without element letters, charges, locants, reaction conditions, equations, captions or names. Reserve their correct positions and add them manually. Bond graphics and electron dots remain part of the requested representation; they must not be removed merely because text is excluded.

Keep the standard CMU Serif caption and SME-requested Proxima variant separate. Use the approved charge file for manually placed charge symbols. Do not generate approximate pseudo-lettering.

## Files and review

The appendix separates Chemistry Figure Guidelines from Figure Master material. Apply the relevant rules only. Reference screenshots are evidence and may show earlier annotations; approved values take priority. Verify final element identities, counts, connections, geometry, colors and label space. Do not claim chemical or exact vector compliance based on visual similarity alone.


---

# Current specification appendix

Snapshot: 10 December 2026. Includes published website edits at build time. Use relevant sections only. Artwork generation and manual typography are separate stages. Exact hex values are targets to check in an editor; generated raster pixels may differ.


## Chemistry Figure Guidelines

### Chemistry Figure Guidelines

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=chem-fig-doc

| Property | Specification |
|---|---|
| Artwork | Generate the chemical illustration with AI using the appropriate structural-formula or rendered-model references. |
| Text and labels | Set headings, captions, element labels, charges and locants manually. Check font, size, alignment and spacing in the finished figure. |


### Image Size & Scaling

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=chem-image-size

| Property | Specification |
|---|---|
| Canvas | Enlarge the canvas to make room for new elements. Retain the original size of the supplied SVG structure and benzene ring. |
| Structure scaling | Scale uniformly if a size change is necessary. Review the change with the team before applying it across multiple figures. |

File: Structure sizing reference (.ai) — https://drive.google.com/open?id=1TbVfYxc1cIMVSrS2a3U2ZzQ8_Q62gzma&usp=drive_fs


### Equation Heading / Caption

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=chem-equation-font

| Property | Specification |
|---|---|
| Default typeface | CMU Serif Roman |
| Default caption size | 16 pt |
| SME-requested variant | Proxima Nova Regular, 16 pt, #000000 |
| Caption clearance | 20–25 px below the structure in the illustrated example |

Context / exception: Apply the Proxima Nova variant when requested by the subject-matter expert. Set the caption manually.

File: CMU Serif Roman — https://drive.google.com/open?id=1wM5EEnnxLuiuwTp-aik9oHhLZNIDapLj&usp=drive_fs

Reference: [Figure guidelines P14 · Equation caption and spacing](references/chemistry/figures/image9.png)


### Chemical Names & Reaction Conditions

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=chem-names

| Property | Specification |
|---|---|
| Typeface | CMU Serif Roman (LaTeX style) |
| Chemical name below structure | 14 pt |
| Conditions above or below arrow | 14 pt |

File: CMU Serif Roman — https://drive.google.com/open?id=1wM5EEnnxLuiuwTp-aik9oHhLZNIDapLj&usp=drive_fs

Reference: [Figure guidelines P35 · Chemical names and conditions around reaction arrows](references/chemistry/figures/image13.png)

Reference: [Figure guidelines P40 · Long chemical equation](references/chemistry/figures/image7.png)


### Equation Arrows

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=equation-arrows

| Property | Specification |
|---|---|
| Arrow form | Match the supplied reaction artwork. The reference shows a one-way arrow and a double-ended arrow. |

Context / exception: Keep arrow direction and chemical meaning consistent with the supplied equation.

Reference: [Figure guidelines P45 · One-way and two-sided equation arrows](references/chemistry/figures/image20.png)


### Reversible Reaction Arrows

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=reversible-reaction

| Property | Specification |
|---|---|
| Typeface | Latin Modern Roman CK12 |
| Glyph size | 22 px |
| Color | #000000 |

Reference: [Figure guidelines P52 · Reversible reaction arrow](references/chemistry/figures/image8.png)


### Single / Double Rotation Arrows

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=rotation-arrows

| Property | Specification |
|---|---|
| Stroke | 1 px |
| Arrowhead | Arrow 7 |
| Arrowhead scale | 50% |

Reference: [Figure guidelines P58 · Rotation arrow](references/chemistry/figures/image10.png)


### Lewis Dots — Structural Formula

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=lewis-dot-chem

| Property | Specification |
|---|---|
| Dot diameter | 4 px |
| Gap between paired dots | 3 px |
| Dot color | #000000 |

Context / exception: Use this rule for dots alongside element letters in a structural formula. See Lewis dots on a rendered molecular model .

Reference: [Figure guidelines P65 · Lewis dot spacing in a structural formula](references/chemistry/figures/image4.png)


### Positive & Negative Charge Symbols

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=chem-charge

| Property | Specification |
|---|---|
| Charge circle diameter | 8 px |
| Charge circle stroke | 1 px |
| Plus or minus sign size | 10 pt |

Context / exception: Use the charge glyphs from the CK-12 Charges file in Resources.

File: Charges (.ai file) — https://drive.google.com/open?id=1Tyeq4raCrkF3P73czzVtoRyAx2ngJpm0&usp=drive_fs

Reference: [Figure guidelines P78 · Positive and negative charge glyphs](references/chemistry/figures/image2.png)

Reference: [Figure guidelines P82 · Charge glyph on a structure](references/chemistry/figures/image15.png)


### Long Brackets

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=long-brackets

| Property | Specification |
|---|---|
| Bracket height | Adjust to the height of the structure. |
| Horizontal arm width | 10 px |
| Stroke | 1 px |

Reference: [Figure guidelines P72 · Long bracket width and stroke](references/chemistry/figures/image1.png)


### Benzene Ring Locants

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=benzene-ring

| Property | Specification |
|---|---|
| Typeface | Proxima Nova Regular |
| Size | 12 pt |
| Color | #000000 |
| Placement | Offset the numbers 1.5 px from the ring at the carbon positions. |
| Multiple locants | Center-align related numbers horizontally and vertically. |

Reference: [Figure guidelines P100 · Benzene ring numbering offset](references/chemistry/figures/image6.png)

Reference: [Figure guidelines P101 · Benzene ring locants on a substituted ring](references/chemistry/figures/image19.png)


### Locants

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=locants

| Property | Specification |
|---|---|
| Typeface | Proxima Nova Regular |
| Size | 12 pt |
| Color | #000000 |

Reference: [Figure guidelines P91 · Locant number placement](references/chemistry/figures/image3.png)


### Dashed Intramolecular Bond

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=intramolecular

| Property | Specification |
|---|---|
| Dashed stroke weight | 1 pt |
| Stroke color | #000000 |
| Dash length | 6 pt |
| Cap and corner | Round |
| Stroke alignment | Center |

Reference: [Figure guidelines P110 · Bond placement example. The working stroke weight is 1 pt.](references/chemistry/figures/image17.png)


### Carbon Chain — Dashed Enclosure

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=carbon-chain

| Property | Specification |
|---|---|
| Dashed stroke weight | 1 pt |
| Stroke color | #000000 |
| Dash length | 4 pt |
| Clearance between structure and enclosure | 5 px |
| Cap and corner | Round |
| Stroke alignment | Center |

Reference: [Figure guidelines P116 · Carbon chain dashed enclosure clearance](references/chemistry/figures/image12.png)

Reference: [Figure guidelines P118 · Carbon chain enclosure example](references/chemistry/figures/image16.png)


### Wedge / Stereochemical Bond

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=wedge-bond

| Property | Specification |
|---|---|
| Solid wedge color | #000000 |
| Solid and dashed wedge length | 20 px |
| Narrow tip width | 1 px |
| Wide base width | 7 px |
| Dash stroke | 1 px |

Reference: [Figure guidelines P124 · Solid and dashed wedge dimensions](references/chemistry/figures/image14.png)

Reference: [Figure guidelines P126 · Stereochemical bonds in a structure](references/chemistry/figures/image18.png)


## Atom Sizing

### Rendered Atoms — Size, Outline and Lighting

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=atom-base

| Property | Specification |
|---|---|
| Base atom | 20 px circle with a 2 px outline |
| Outline thickness | 2 px through 200 px atom size. Above 200 px, increase by 1 px per 100 px of atom size. |
| Highlight and shade position | 70% of atom size |
| Highlight and shade width | 30% of atom diameter |
| Highlight | White at 40% opacity in most cases |
| Light-colored atom example | The pale atom in the reference shows a 100% opacity highlight. |
| Shade | 20% darker than the atom color |
| Light direction | Top left, with a 45° rotation |
| Atom fill colors | Use the downloadable CK-12 periodic-table vector in Chemistry Resources. It contains individual swatches and shared group colors. |
| When scaling | Scale highlight and shade proportionally to the atom. Retain the outline thickness specified for that size. |

File: Periodic Table · Element Colors (.ai) — assets/chemistry/periodic-table-simplified.ai

Reference: [Master P10 · Base atom diameter and outline](references/chemistry/master/image15.png)

Reference: [Master P14 · Highlight and shade position](references/chemistry/master/image4.png)

Reference: [Master P19 · Highlight and shade width](references/chemistry/master/image11.png)

Reference: [Master P25 · Highlight opacity and shade brightness](references/chemistry/master/image3.png)

Reference: [Master P33 · Highlight rotation](references/chemistry/master/image12.png)


### Relative Atom Sizing — Formula and Examples

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=atom-scaling

| Property | Specification |
|---|---|
| Atomic radius input | Use column D of the linked CK-12 Atomic Radius Sheet. |
| Base | Use a drawn diameter of 20 px for the smallest atom in the comparison. |
| Relative size | Drawn diameter = reference diameter × target atomic radius ÷ reference atomic radius. Round the worked result to whole pixels. |
| CaCl₂ example | With Cl at 20 px and radii Ca 174, Cl 100, draw Ca at approximately 35 px. |
| CaO example using the same Ca | Retain Ca at 35 px. Oxygen is approximately 13 px using 35 × 64 ÷ 174. |
| Several molecules in one artwork | Use one common scale across the artwork. Set the smallest atomic radius in the group to 20 px. |

Context / exception: Open the worked atom-size examples for the measured sizes printed in the source figure.

File: Atomic Radius Sheet — https://docs.google.com/spreadsheets/d/1vQTlV8xBBgzu4fv803PwACB1vCMWLclgEmOw7k0VeiY/edit#gid=0


### Worked Atom Sizes by Formula

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=atom-size-examples

| Property | Specification |
|---|---|
| Na₂CO₃ · sodium carbonate | O 64 → 20 px, C 75 → 23 px, Na 160 → 50 px |
| NaHCO₃ · sodium bicarbonate | H 32 → 20 px, C 75 → 47 px, O 64 → 40 px, Na 160 → 100 px |
| AlCl₃ · aluminium chloride | Cl 100 → 20 px, Al 124 → 25 px |
| KCl · potassium chloride | Cl 100 → 20 px, K 200 → 40 px |
| Ca(OH)₂ · calcium hydroxide | H 32 → 20 px, O 64 → 40 px, Ca 160 → 100 px |
| BaSO₄ · barium sulfate | O 64 → 20 px, S 104 → 33 px, Ba 206 → 64 px |
| NH₃ · ammonia | H 32 → 20 px, N 71 → 44 px |
| H₂O · water | H 32 → 20 px, O 64 → 40 px |
| CaF₂ · calcium fluoride | F 60 → 20 px, Ca 174 → 58 px |
| H₂SO₄ · sulfuric acid | H 32 → 20 px, S 104 → 65 px, O 64 → 40 px |

Context / exception: Read each pair as source atomic radius → drawn diameter in pixels. For Ca(OH)₂, 20 × 160 ÷ 32 = 100 px. The historical screenshot labels the output as a radius and prints 109 px for Ca in this example.

File: Atomic Radius Sheet — https://docs.google.com/spreadsheets/d/1vQTlV8xBBgzu4fv803PwACB1vCMWLclgEmOw7k0VeiY/edit#gid=0

Reference: [Master P85 · Historical sizing chart; use the corrected Ca(OH)₂ value and diameter rule above](references/chemistry/master/image17.png)


### Subatomic Particle References

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=subatomic

| Property | Specification |
|---|---|
| Particles named in the master | Electron, proton, neutron and positron. The Word export lists these names without a particle-specific illustration, diameter or palette. |


## Molecular Representations

### Ball & Stick — 20 px Atoms

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=ball-stick-small

| Property | Specification |
|---|---|
| Inside stroke | 2 px, #999999 |
| Outside stroke | 2 px, #333333 |
| Stick height | 6 px |
| Cap and corner | Round |
| Stroke alignment | Center |
| Double bond gap | 5 px between the two sticks in the illustrated example |

Reference: [Master P118 · Single bond with 20 px atoms](references/chemistry/master/image19.png)

Reference: [Master P141 · Double bond spacing for smaller atoms](references/chemistry/master/image14.png)


### Ball & Stick — 250 px Atoms

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=ball-stick-large

| Property | Specification |
|---|---|
| Inside stroke | 3 px, #999999 |
| Outside stroke | 3 px, #333333 |
| Stick height | 9 px |
| Cap and corner | Round |
| Stroke alignment | Center |
| Double bond gap | 10 px between the two sticks in the illustrated example |
| Bond stroke by atom size | 2 px through 200 px atom size. Above 200 px, increase by 1 px per 100 px; the 250 px reference uses 3 px. |

Reference: [Master P129 · Single bond with 250 px atoms](references/chemistry/master/image8.png)

Reference: [Master P146 · Double bond spacing for larger atoms](references/chemistry/master/image18.png)


### Cubic Crystal Structure

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=cubic-crystal

| Property | Specification |
|---|---|
| Bond junction | When a bond appears on top of an atom, place the junction halfway along the atom’s radius. |

Reference: [Master P153 · Cubic crystal structure and bond junctions](references/chemistry/master/image7.png)


### Space-Filling Model

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=space-filling

| Property | Specification |
|---|---|
| Atom arrangement | Overlap the atom circles using the relative sizes and geometry of the depicted molecule. |
| Water example | The accepted water example shows a 104.5° angle. Compare the positions of the two hydrogen atoms in the accepted and rejected references. |

Reference: [Master P160 · Correct space-filling model example](references/chemistry/master/image5.png)

Reference: [Master P162 · Incorrect space-filling model example](references/chemistry/master/image13.png)


### Lewis Dots — Rendered Molecular Model

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=lewis-dot-model

| Property | Specification |
|---|---|
| Dot diameter | 8 px |
| Gap between paired dots | 5 px |
| Clearance from dot to atom | 5 px |
| Dot color | #000000 |

Reference: [Master P165 · Lewis dot spacing on a molecular model](references/chemistry/master/image1.png)


## Reference interpretation

References in this pack may contain historical Illustrator settings and annotation text. Use the current values and owner corrections above when annotations differ. Do not reproduce callout markers, UI screenshots or label text as part of generated artwork. Individual Markdown downloads have relative reference links; use the subject ZIP for the image files. Additional external files may require Drive access.
