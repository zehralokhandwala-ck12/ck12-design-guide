# Physics artwork instructions

## Editable SVG delivery

When SVG is requested, use SVG-FOR-ILLUSTRATOR.md. Keep any authorized text live and editable; preserve separate geometry for arrow shafts and heads with explicit styles. Do not outline letters or flatten the master. A good browser preview does not verify Illustrator import. The normal generation default remains artwork without labels for manual finishing.

## Mandatory final-file delivery

Follow FINAL-EXPORT.md and its separate SVG route when SVG is requested. For raster delivery, a generation above 1000 px is a working render, not the final CK-12 deliverable. Resize using a file-processing tool, save and reopen the final file, verify its actual pixel dimensions, and return that resized file's download link with the measured width and height. If this cannot be done, identify the result as an unverified draft instead of claiming compliance. Add manual labels after final sizing.

## Mandatory canvas and final-size lettering

Apply the general-art-style.md canvas restrictions in this subject: small/simple diagrams use 350–380 px canvases; large graphs have a 500 px maximum canvas size; concept illustrations have a maximum width of 500 px, with a larger width only for an explicitly agreed rare corner case. Preserve aspect ratio. Verify the actual final export size before manual lettering. The 18 px manual label size is relative to these canvases; retain any specifically approved role-based font-size exception.


Use with general-art-style.md and the specification appendix. Match the physical setup and the requested representation: real-life apparatus, charge/field diagram, ray diagram, vectors, circuits or graphs.

Preserve scientifically meaningful geometry, direction, polarity, connections, quantities, levels and experimental state. A scene illustration may use general flat styling; a vector, circuit, field or optical diagram follows its explicit technical rules even when they require black outlines, special arrowheads or specific symbols.

Use approved circuit, optical and texture assets where supplied. Keep field lines, equipotential lines, object outlines and plotted axes distinct. Do not invent circuit symbols or texture codes from appearance. The Texture Library provides visual references, not printed numeric swatch values.

Respect the approved 40 px large point charge and 25 px small charge. Continuous-charge labels use the two documented sizes, 18 and 22 px, during manual finishing. Equipotential lines and surface outlines use the approved 2 pt stroke and 6 pt dash in that context. Do not generalize these values to every Physics line.

Add all labels, signs, units, equations and notation manually. Use the appendix's Physics-specific axis and label rules alongside the relevant shared Math rules when applicable. Keep generated artwork text-free and preserve space for finishing.

For exact graphs, fields, ray paths and vectors, use editable controlled geometry or manual finishing rather than trusting a raster approximation. Check physical meaning and direction independently of aesthetic quality. Keep object outlines, line styles and palette roles consistent across stages.


## AI arrow geometry at final size

Math arrows: 2 px shaft stroke with a solid triangular head approximately 10 px in size. Vectors: 3 px shaft stroke with a solid triangular head approximately 15 px in size. Align the triangle with the shaft and connect it cleanly. Preserve direction, required arrow ends and assigned color. Do not interpret the triangle size as an exact width-and-height pair, or convert the historical Illustrator 3 pt stroke into 3 px. The explicit AI geometry is the applicable generation rule; other arrow types retain their own meaning and settings.


---

# Current specification appendix

Snapshot: 10 December 2026. Includes published website edits at build time. Use relevant sections only. Artwork generation and manual typography are separate stages. Exact hex values are targets to check in an editor; generated raster pixels may differ.


## Illustrations

### Physics Illustrations

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=phys-illus

| Property | Specification |
|---|---|
| Style reference | Use the CK-12 Artwork Creation Guide for Physics vector illustrations. |

File: Artwork Creation Guide — https://docs.google.com/document/d/1Zd2j9117hieGSQTK3h3OicJoPJRUPu2ReIlF7ApoYFk/edit?tab=t.0


## Labels & Typography

### Physics Illustration Labels & Leader Lines

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=phys-general-labels

| Property | Specification |
|---|---|
| Typeface | Proxima Nova |
| Heading | 21 px, Bold |
| Subheading | 18 px, Bold |
| Text label | 18 px, Regular |
| Primary label and label-line color | #000000 |
| Leader line stroke | 2 px |

Context / exception: Use black when gray merges into the illustration. For graph and vector notation, follow the Math graph label specs and the Physics axis exceptions .


## Physics Graphs

### Physics Graph Labels and Origin

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=phys-graph-rules

| Property | Specification |
|---|---|
| Axis letters | Omit x, y, X and X′ by default. |
| Origin O | Omit by default. When axis letters are explicitly requested, also mark O at the origin. |
| Quantity labels and units | Keep the relevant quantity and unit. The source example labels velocity (m/s) and time (s). |

Context / exception: Use the shared Math grid and axis settings .

Reference: [Physics P28 · Physics axis and origin labeling example](references/physics/2025/image13.png)

Reference: [Physics P17 · Label placement on a Physics graph](references/physics/2025/image7.png)


## Vectors

### Physics Vector Types & Arrow Settings

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=phys-vector-types

| Property | Specification |
|---|---|
| Position vectors · r, r₁, r₂, r₂₁ | #EC008C · primary |
| Force vectors · F₂₁, F₁₂ | #00CEAB · secondary |
| Resultant vector · Fnet | #7575FC · tertiary |
| Point diameter | 5 px |
| General vector stroke weight | 3 pt in the Illustrator reference |
| Arrowhead scale | 50% on the arrowhead end |
| Cap / join / alignment | Round cap, round join, center-aligned stroke |
| Stroke profile | Uniform, solid |

Context / exception: Use the free-body diagram rule for force arrows in an FBD. P18 illustrates vector label placement. Its green resultant predates or differs from the documented tertiary color.

Reference: [Physics P59 · Position and force vector examples](references/physics/2025/image3.png)

Reference: [Physics P18 · Label placement on a vector diagram](references/physics/2025/image6.png)


### Vector Color Palette

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=phys-vector-colors

| Property | Specification |
|---|---|
| Primary | #EC008C |
| Secondary | #00CEAB |
| Tertiary | #7575FC |
| Quaternary | #FF6B00 |
| 5th color | #1590FF |

Context / exception: The fifth color is shared with Math vectors .


### Free-Body Diagrams (FBD)

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=fbd-spec

| Property | Specification |
|---|---|
| Force arrow color | #EC008C · primary |
| Stroke | 3 px |
| Arrowhead scale | 50% |

Context / exception: Apply this primary-color rule to the force arrows in a free-body diagram.

Reference: [Physics P62 · Free-body diagram on a slope](references/physics/2025/image4.png)

Reference: [Physics P63 · Free-body diagram of a suspended object](references/physics/2025/image22.png)


## Charges

### Point Charge

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=charge-spec

| Property | Specification |
|---|---|
| Symbol | Place the positive or negative sign in a circle. |
| Small circle diameter | 25 px |
| Large circle diameter | 40 px |
| Positive circle color | #3399FF |
| Negative circle color | #DA51E5 |
| Circle fill opacity | 30% |
| Circle stroke | 2 px |
| Plus or minus sign | Proxima Nova Bold, 24 px or 28 px, #666666 |
| Variable q | Follow the Math variable label style. |

Context / exception: Choose the circle size for the available space and detail. P79 shows the circle styling. Use P81 for the field direction around a negative charge.

Reference: [Physics P79 · Positive and negative point charges](references/physics/2025/image12.png)

Reference: [Physics P81 · Point charge and q label](references/physics/2025/image19.png)


### Continuous Charge — Surface Labels

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=continuous-charge

| Property | Specification |
|---|---|
| Representation | Place charge signs directly on the surface, without enclosing circles. |
| Label size | 18 px or 22 px, depending on the number of charges |
| Typeface | Proxima Nova Bold |
| Label color | #666666 |


### Generic Charge Symbol

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=generic-charge

| Property | Specification |
|---|---|
| Circle diameter | 10 px |
| Fill | #666666 |
| Stroke | #000000 · 2 px |

Reference: [Physics P93 · Generic charge symbol](references/physics/2025/image17.png)


## Electric & Magnetic Fields

### Electric & Magnetic Field Lines

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=field-lines

| Property | Specification |
|---|---|
| Electric field arrow color | #AACDE2 |
| Magnetic field arrow color | #E5AAAA |
| Field arrow stroke | 2 px |
| Arrowhead | Arrow 7 at 60% scale |
| Electric field direction | Away from positive charge and toward negative charge. |

Context / exception: The magenta vector in the surface example is the surface normal. The pale blue arrows represent the electric field.

Reference: [Physics P98 · Electric and magnetic field arrows](references/physics/2025/image8.png)

Reference: [Physics P99 · Electric field through a surface](references/physics/2025/image10.png)


### Equipotential Lines & Surface

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=equipotential

| Property | Specification |
|---|---|
| Line and surface outline stroke | 2 pt |
| Dash length | 6 pt |
| Outline color | #5EBF43 |
| Cap / join / alignment | Round cap, round join, center-aligned stroke |
| Surface fill | #CDEFC7 |
| Surface opacity | 100% |

Reference: [Physics P110 · Equipotential lines around a point charge](references/physics/2025/image1.png)

Reference: [Physics P113 · Equipotential surface in a field](references/physics/2025/image2.png)


## Optical Instruments

### Lens, Light Ray & Mirror Specs

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=optics-spec

| Property | Specification |
|---|---|
| Lens, glass, water or prism fill | #04ADEF · 20% opacity |
| Medium outline | #04ADEF · 2 px, round cap |
| Light ray arrows | #FF6666 · 2 px, Arrow 7, 60% |
| Object, image and reflection arrows | #3A3AA5 · 3 px, Arrow 7, 50% |
| Principal and vertical lens axes | #BBBBBB · 2 px dashed line, 6 px gap |
| Layer order | Place the red light rays below the lens layer. |
| Mirror hatching | Use the mirror-right and mirror-left brushes in the optical instruments file. |

Context / exception: The optics resource contains the lens brush and eye icon. See both the curved and plane mirror examples for hatching direction.

File: Optical Instruments (.ai) — https://drive.google.com/open?id=1U3lhcPEHD4eOUQ6dBItvR40o1PETDtqN&usp=drive_fs

Reference: [Physics P153 · Optical light ray diagram with mirrors](references/physics/2025/image9.png)

Reference: [Physics P155 · Lens ray diagram with object and image](references/physics/2025/image14.png)

Reference: [Physics P159 · Concave and convex mirror hatching](references/physics/2025/image15.png)

Reference: [Physics P162 · Plane mirror hatching](references/physics/2025/image11.png)


## Circuit Symbols

### Circuit Symbols and Dielectric References

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=circuit-symbols

| Property | Specification |
|---|---|
| Circuit symbols | Use the named assets in the maintained Illustrator file in Physics Resources. |
| Switch and key | Use the same icon for both names, as specified in the source comment at P120. |
| Single and multiple dielectrics (K) | A source comment points to these examples in the circuit Illustrator file. The Word export supplies no dimensions or embedded circuit figure. |

File: Circuit Symbol Library (.ai) — https://drive.google.com/open?id=1bQQJJVUAFu2WFH4qrN1UFtPQUisBwd8y&usp=drive_fs


## Physics Texture Library

### Physics Texture Library

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=texture-library

| Property | Specification |
|---|---|
| Wood | Use the wood-grain reference. |
| Water | Light cyan with horizontal dashed lines in the texture example. |
| Oil or other-density liquid | Pale yellow in the reference. |
| Metal | Silver-gray for steel or aluminium in this reference. |
| Copper or bronze | Warm copper fill and darker border in the reference. |
| Spring | Use the coil brush shown in the source. |

Context / exception: These are visual references. The source figure does not print numeric texture swatches.

File: Texture Library (.ai) — https://drive.google.com/open?id=1iU_0KGthFyy8HjP1_Kefb40mXL2hyoQk&usp=drive_fs

Reference: [Physics P171 · Physics texture library examples](references/physics/2025/image18.png)


## Physics Diagram Specs

### Real-Life Object Outlines

Website: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec=real-life-objects

| Property | Specification |
|---|---|
| Outline color | #000000 |
| Use | Outline real-life objects in black to distinguish them from the rest of the diagram. |

Reference: [Physics P178 · Real-life outline on a container](references/physics/2025/image21.png)

Reference: [Physics P181 · Object outlines in a mechanics diagram](references/physics/2025/image16.png)


## Reference interpretation

References in this pack may contain historical Illustrator settings and annotation text. Use the current values and owner corrections above when annotations differ. Do not reproduce callout markers, UI screenshots or label text as part of generated artwork. Individual Markdown downloads have relative reference links; use the subject ZIP for the image files. Additional external files may require Drive access.
