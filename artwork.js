/* Portable instructions for external AI artwork tools. No model connection or uploads. */
const ArtworkGuide = (() => {
  const general=[
    'Create a scientifically accurate educational illustration for CK-12. Show the requested concept clearly and match the supplied approved CK-12 references.',
    'Use clean, intentional shapes, consistent edges and a clear visual hierarchy. Match the reference artwork’s level of detail, perspective, palette, lighting and shading. Do not add decorative effects or extra detail without a reference or brief.',
    'Use only the approved colors, stroke settings, dimensions and representation specified in the project brief. If a necessary setting is missing, identify it for review rather than inventing a CK-12 rule.',
    'Keep the important structures distinct at the intended display size. Leave sufficient room around the artwork for labels and leader lines to be added later.',
    'Generate artwork without text, letters, numbers, captions, legends, watermarks or logos. Text and labels will be added manually using the exact CK-12 font, size, style, color and spacing rules.',
    'Do not claim that a raster image is a vector file. If editable SVG is requested and supported, supply valid editable vector artwork; otherwise provide a clean image suitable for a separate vector cleanup step.',
    'Before delivering, compare against the brief and references: correct structures, relationships, proportions, direction, approved colors, detail level, and clear space for labels. List any uncertainty for human review.'
  ];
  const subjects={
    biology:{intro:'Biological structures and processes',rules:[
      'Use the correct biological structures, relative positions and relationships for the concept. Preserve the distinctions between cell types, organelles and molecular components.',
      'Choose the level of detail from the supplied CK-12 reference. Use the relevant cell, organelle, protein or lipid palette from the guide; do not apply one palette to every organism or structure.',
      'For process illustrations, preserve the requested sequence and direction. Add only components needed to explain the learning objective.',
      'Leave labels and leader lines for manual finishing. Biology leader lines use the approved 2 px #000000 rule during that finishing step.'
    ]},
    chemistry:{intro:'Molecules, structures and chemical representations',rules:[
      'Specify the representation before drawing: structural formula, ball-and-stick, space-filling, crystal model or another supplied reference. Keep its rules separate from other representations.',
      'Check atom identity, connectivity, bond order and geometry against the supplied chemical structure. Do not invent atoms or change bonding for visual balance.',
      'Use the element colors from the approved periodic-table vector reference. Follow the relevant atom-size and representation-specific bond settings supplied in the brief.',
      'Preserve the proportions of supplied SVG structures and benzene rings; resize uniformly only when requested. Expand the canvas when more space is needed.',
      'Element symbols, charges, locants, names, reaction conditions and equation text must be added manually. Reserve their positions; do not generate placeholder lettering.'
    ]},
    physics:{intro:'Physical systems and scientific diagrams',rules:[
      'Match the physical setup and reference representation: objects, apparatus, charges, fields, rays, vectors or circuits. Check scientific direction and relationships.',
      'Use the subject’s approved vector, charge, field, optical and circuit specifications where applicable. Use supplied circuit symbols and reference assets instead of invented symbols.',
      'If a diagram requires precise arrows, geometry or symbols, keep them editable or describe the required manual finishing. Do not rely on an approximate AI image for exact measurements.',
      'Keep all notation, units, equations and labels for manual typesetting.'
    ]},
    math:{intro:'Precise mathematical figures and charts',rules:[
      'Use the exact supplied coordinates, values, geometry and grade-specific specifications. Mathematical correctness must be checked independently of visual resemblance.',
      'Prefer editable SVG or a deterministic drawing method for graphs, geometry and charts. Do not use an approximate generated image as evidence of exact proportions or plotted values.',
      'Follow the relevant point diameters, line settings, grade rules, chart palettes and spacing from the guide. Do not treat every graph type as sharing every rule.',
      'Leave equations, numerals, axes labels and legends for manual typesetting. Flag unresolved rules instead of choosing a new default.'
    ]}
  };
  function render(subject){
    const selected=subjects[subject]?subject:'biology';
    const s=DATA.subjects.find(s=>s.id===selected),content=document.getElementById('content');
    document.getElementById('main').style.scrollPaddingTop='0px';
    const list=items=>'<ul>'+items.map(t=>'<li>'+escapeSearchText(t)+'</li>').join('')+'</ul>';
    content.innerHTML=guideMenu(selected,location.search)+`<div class="artwork-page"><a class="back-link" href="?subject=${selected}">← Back to ${s.label}</a><header class="page-intro"><h1>Generate artwork</h1><p>Prepare CK-12 instructions to paste into your AI image tool. Add your project brief and approved references, then finish text and labels manually.</p></header><nav class="resource-tabs" aria-label="Artwork subject">${DATA.subjects.map(item=>`<a href="?artwork=${item.id}" ${item.id===selected?'aria-current="page"':''}>${item.label}</a>`).join('')}</nav><section><h2>General guidelines</h2>${list(general)}</section><section><h2>${s.label} instructions</h2><p>${subjects[selected].intro}</p>${list(subjects[selected].rules)}<p><a href="?subject=${selected}">Browse ${s.label} specifications</a> · <a href="?downloads=${selected}" data-download-pane="${selected}">Open reference downloads</a></p></section><section class="artwork-builder"><h2>Prepare your instructions</h2><label for="artwork-brief">Project brief</label><p class="field-hint" id="brief-help">Include the learning objective, intended grade, objects or structures, representation, detail level, composition, canvas size and any exact approved settings.</p><textarea id="artwork-brief" rows="6" aria-describedby="brief-help" placeholder="Illustrate…"></textarea><label for="artwork-references">References and approved specifications</label><p class="field-hint" id="reference-help">Paste relevant values and reference names or links. Upload the actual reference images and files to your AI tool as well; a link alone may require sign-in.</p><textarea id="artwork-references" rows="5" aria-describedby="reference-help" placeholder="Reference artwork…&#10;Approved palette, strokes and sizes…"></textarea><div class="artwork-actions"><button type="button" id="copy-artwork">Copy instructions</button><button type="button" id="download-artwork">Download .txt</button><span id="artwork-status" role="status"></span></div><details><summary>Preview instructions</summary><pre id="artwork-prompt"></pre></details></section><section><h2>Finish and check</h2><p>Review the science and geometry, compare the artwork with the approved references, and correct any errors. Add headings, labels, symbols, leader lines and captions manually using the relevant specifications. Check the final image at its intended display size.</p></section></div>`;
    const brief=document.getElementById('artwork-brief'),refs=document.getElementById('artwork-references'),preview=document.getElementById('artwork-prompt'),status=document.getElementById('artwork-status');
    const prompt=()=>['CK-12 ARTWORK INSTRUCTIONS','SUBJECT: '+s.label,'GENERAL GUIDELINES',...general.map((t,i)=>(i+1)+'. '+t),'SUBJECT GUIDELINES',...subjects[selected].rules.map((t,i)=>(i+1)+'. '+t),'PROJECT BRIEF',brief.value.trim()||'[Add the project brief before generating.]','APPROVED REFERENCES AND SETTINGS',refs.value.trim()||'[Attach approved reference images and paste the applicable specifications.]','MANUAL FINISHING','Artwork only. Add and check all text and labels manually after generation.'].join('\n\n');
    const update=()=>{preview.textContent=prompt();status.textContent='';};brief.oninput=refs.oninput=update;update();
    document.getElementById('copy-artwork').onclick=async()=>{try{await navigator.clipboard.writeText(prompt());status.textContent='Instructions copied. Paste them into your AI tool with the references.';}catch{preview.closest('details').open=true;status.textContent='Copy is unavailable. Select the preview text to copy it.';}};
    document.getElementById('download-artwork').onclick=()=>{const url=URL.createObjectURL(new Blob([prompt()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='ck12-'+selected+'-artwork-instructions.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
    document.getElementById('main').scrollTop=0;
  }
  return {render};
})();
