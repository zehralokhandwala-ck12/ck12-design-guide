/* Rebuild portable instruction files from editorial guidance and effective approved specs. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const model=require('../contribute/model.js');
const root=path.resolve(__dirname,'..'),out=path.join(root,'assets/ai-instructions');
const read=f=>fs.readFileSync(path.join(root,f),'utf8').replace(/^\uFEFF/,'');
const context={};vm.createContext(context);
vm.runInContext(['specs.js','math-review/graph-variants.js','math-review/guide-links.js','contribute/published.js'].map(read).join('\n')+'\nglobalThis.state={data:DATA,links:mathReviewLinks,records:REVIEWED_CHANGES};',context);
const {data,links,records}=context.state;records.forEach(r=>model.apply(data,r));
const plain=v=>String(v||'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&(?:nbsp|#160);/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
const cell=v=>plain(v).replace(/\|/g,'\\|');
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'general-art-style.md'),read('ai-instructions/general-art-style.md'));
fs.writeFileSync(path.join(out,'FINAL-EXPORT.md'),read('ai-instructions/FINAL-EXPORT.md'));
fs.writeFileSync(path.join(out,'SVG-FOR-ILLUSTRATOR.md'),read('ai-instructions/SVG-FOR-ILLUSTRATOR.md'));
const manifest={version:'2.5.1',date:'2026-12-10',subjects:[]};
for(const subject of data.subjects){
 const name=subject.id==='math'?'mathematics':subject.id;
 let text=read('ai-instructions/'+name+'.md')+'\n\n---\n\n# Current specification appendix\n\nSnapshot: 10 December 2026. Includes published website edits at build time. Use relevant sections only. Artwork generation and manual typography are separate stages. Exact hex values are targets to check in an editor; generated raster pixels may differ.\n\n';
 const files=new Map();let cardCount=0;

 if(subject.id==='math'){
   for(const name of ['math-shape-styles.md','math-shape-palette.svg','content-ux-graphic-styles.ai','styles-extracted.json']){
     const source='assets/math/graphic-style-library/'+name;
     const target=name==='math-shape-styles.md'?name:'references/graphic-style-library/'+name;
     files.set(source,target);
   }
   text+='\n## Math shape palette library\n\nRead [math-shape-styles.md](math-shape-styles.md) for named shape fills, opacity and neutral/highlight roles. Source library styles do not replace newer approved chart palettes or grade rules.\n\n';
 }
 for(const category of subject.categories){
  text+='\n## '+category.label+'\n';
  for(const e of category.elements){
   cardCount++;text+='\n### '+e.label+'\n\nWebsite: https://zehralokhandwala-ck12.github.io/ck12-design-guide/?spec='+e.id+'\n\n';
   if(e.scope)text+='Scope: '+plain(e.scope)+'\n\n';
   if(e.sharedRules?.length)text+='Shared rules: '+e.sharedRules.join(', ')+' (see matching sections in this appendix or the website).\n\n';
   if(e.specs?.length)text+='| Property | Specification |\n|---|---|\n'+e.specs.map(r=>'| '+cell(r.label)+' | '+cell(r.value)+' |').join('\n')+'\n\n';
   if(e.gradeTable){const t=e.gradeTable;text+='| '+t.columns.map(cell).join(' | ')+' |\n|'+t.columns.map(()=>'---').join('|')+'|\n'+t.rows.map(r=>'| '+[r.label,...r.values].map(cell).join(' | ')+' |').join('\n')+'\n\n';}
   for(const b of e.banners||[])text+='Context / exception: '+plain(b.text)+'\n\n';
   for(const gap of e.reviewGaps||[])text+='UNRESOLVED: '+plain(gap)+'\n\n';
   const resources=[...(e.fileResources||[]),...(e.specs||[]).flatMap(r=>r.fileResources||[])];
   for(const r of resources.filter((r,i,a)=>a.findIndex(n=>n.url===r.url)===i)){
    text+='File: '+plain(r.label)+' — '+r.url+'\n\n';
    if(!/^https?:|^data:/.test(r.url)&&fs.existsSync(path.join(root,r.url)))files.set(r.url,'references/'+r.url);
   }
   const images=[...(e.images||[]),...(e.placements||[]),...(subject.id==='math'?links[e.id]?.images||[]:[])].filter(i=>!e.hiddenImages?.includes(i.src));
   const distinct=images.filter((i,n)=>images.findIndex(j=>j.src===i.src)===n);
   for(const image of distinct){if(!image.src||/^https?:|^data:/.test(image.src))continue;
    const abs=path.resolve(root,image.src);if(!abs.startsWith(root+path.sep)||!fs.existsSync(abs))throw Error('Invalid/missing reference: '+image.src);
    const target='references/'+image.src.replace(/^source-images\//,'');files.set(image.src,target);
    text+='Reference: ['+plain(image.caption||e.label)+']('+target+')\n\n';
   }
  }
 }
 text+='\n## Reference interpretation\n\nReferences in this pack may contain historical Illustrator settings and annotation text. Use the current values and owner corrections above when annotations differ. Do not reproduce callout markers, UI screenshots or label text as part of generated artwork. Individual Markdown downloads have relative reference links; use the subject ZIP for the image files. Additional external files may require Drive access.\n';
 fs.writeFileSync(path.join(out,name+'.md'),text);
 manifest.subjects.push({id:subject.id,name:subject.label,file:name+'.md',zip:name+'-pack.zip',cards:cardCount,references:[...files].map(([source,target])=>({source,target}))});
}
const readme=`# CK-12 AI artwork source pack\n\nVersion 2.5.1 · 10 December 2026\n\n1. Keep general-art-style.md together with the subject .md file and references folder.\n2. Add the two Markdown files as sources for your artwork task. Include the reference images relevant to the requested diagram; a ZIP or Drive link alone should not be assumed to make its images visible to the model.\n3. Give a short task request naming the subject, lesson, required parts and any special constraints. You do not need a website form.\n\nStarter request:\n\nUse general-art-style.md and the ${'[subject]'}.md file as standing artwork instructions. Create ${'[required image]'} for ${'[lesson/grade]'}. Use ${'[attached reference]'} for content and ${'[attached reference]'} for style. Generate one image, white background, no text. Apply only relevant rules and approved corrections.\n\nFor revisions: name the defect, request its correction and preserve accepted parts.\n\n## Editable SVGs\n\nUse SVG-FOR-ILLUSTRATOR.md for editable text, explicit arrow geometry and import checks. Keep an editable vector master; do not rasterize it to meet the PNG delivery procedure.\n\n## Required delivery step\n\nUse FINAL-EXPORT.md: save a resized final file, reopen it to verify actual dimensions, and provide that file as the download. A large native generation is an intermediate. If processing is unavailable, identify the output as an unverified draft.\n\n## What is included\n\n- FINAL-EXPORT.md: mandatory file resizing and verification instructions.\n- A shared general style file based on the supplied Biology/general AI adaptation.\n- Subject artwork guidance plus a current specification snapshot. The snapshot includes manual text specs so they remain available for finishing; it does not request AI lettering.\n- The local reference images used on current spec cards and locally hosted relevant assets. Older creation-process archival galleries are not included. Original Word documents and all extracted images remain on the website source library.\n\n## Status\n\nThis is an instruction pack, not a validated model or a guarantee of style/accuracy. Exact palette, anatomy, chemistry and geometry require checking. No generated-image evaluation has yet established reliability. Defaults such as medium detail and white background are generation fallbacks. Unconfirmed values from the v1.2 draft are not promoted to approved specs. Future website edits require rebuilding these downloadable snapshots.\n\nExternal font/vector/Drive resources are listed where relevant, not downloaded without access. General art-style defaults yield to explicit subject representation rules.\n`;
fs.writeFileSync(path.join(out,'START-HERE.md'),readme);
fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify(manifest.subjects.map(s=>({subject:s.name,cards:s.cards,references:s.references.length})),null,2));
const {execFileSync}=require('node:child_process');
execFileSync(process.env.PYTHON || 'python',[path.join(__dirname,'package-ai-packs.py')],{stdio:'inherit'});
