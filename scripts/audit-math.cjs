/* Read the effective Math data and write local inventory artifacts. No publishing. */
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const model=require('../contribute/model.js');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const context={};vm.createContext(context);
vm.runInContext(['specs.js','math-review/graph-variants.js','math-review/guide-links.js','contribute/published.js'].map(read).join('\n')+'\nglobalThis.snapshot={data:DATA,links:mathReviewLinks,records:REVIEWED_CHANGES,resources:RES};',context);
const {data,links,records,resources}=context.snapshot;
records.forEach(r=>model.apply(data,r));
const math=data.subjects.find(s=>s.id==='math');
const catalog=JSON.parse(read('source-images/catalog.json')).filter(d=>d.subject==='Math');
const issues=[],displayed=new Set(),rows=[],cards=[];
const plain=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
for(const c of math.categories)for(const e of c.elements){
  const images=[...(e.images||[]),...(e.archivalImages||[]),...(e.placements||[]),...(links[e.id]?.images||[])].filter(i=>!e.hiddenImages?.includes(i.src));
  for(const i of images){displayed.add(i.src);if(!i.src.startsWith('data:')&&!/^https?:/.test(i.src)&&!fs.existsSync(path.join(root,i.src)))issues.push({kind:'missing-card-image',card:e.id,path:i.src});}
  for(const p of e.specs||[])rows.push({category:c.label,card:e.label,cardId:e.id,kind:'property',property:plain(p.label),scope:'As written',value:plain(p.value)});
  for(const p of e.gradeTable?.rows||[])p.values.forEach((value,i)=>rows.push({category:c.label,card:e.label,cardId:e.id,kind:'grade comparison',property:plain(p.label),scope:plain(e.gradeTable.columns[i+1]),value:plain(value)}));
  cards.push({category:c.label,id:e.id,label:e.label,properties:(e.specs||[]).length,gradeRows:(e.gradeTable?.rows||[]).length,images:[...new Set(images.map(i=>i.src))],reviewGaps:e.reviewGaps||[],sharedRules:e.sharedRules||[]});
}
for(const card of cards)for(const id of card.sharedRules)if(!cards.some(c=>c.id===id))issues.push({kind:'missing-shared-rule',card:card.id,target:id});
const figures=catalog.flatMap(d=>d.figures.map(f=>({document:d.file,id:f.id,location:f.location,path:'source-images/'+f.src,displayedOnCard:displayed.has('source-images/'+f.src)})));
for(const f of figures)if(!fs.existsSync(path.join(root,f.path)))issues.push({kind:'missing-library-image',...f});
const snapshot={generated:'2026-12-03',counts:{categories:math.categories.length,cards:cards.length,propertyRows:cards.reduce((n,c)=>n+c.properties,0),gradeComparisonRows:cards.reduce((n,c)=>n+c.gradeRows,0),sourceDocuments:catalog.length,sourceFigurePlacements:figures.length,uniqueCardImagePaths:displayed.size},cards,figures,issues,resources:{math:resources.math,shared:resources.shared,fonts:resources.fonts}};
const dir=path.join(root,'math-review/batch');fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(path.join(dir,'inventory.json'),JSON.stringify(snapshot,null,2)+'\n');
const cell=s=>String(s).replace(/[\t\r\n]/g,' ');
const keys=['category','card','cardId','kind','property','scope','value'];
fs.writeFileSync(path.join(dir,'properties.tsv'),keys.join('\t')+'\n'+rows.map(r=>keys.map(k=>cell(r[k])).join('\t')).join('\n')+'\n');
const figureKeys=['document','id','location','path','displayedOnCard'];
fs.writeFileSync(path.join(dir,'figure-placement.tsv'),figureKeys.join('\t')+'\n'+figures.map(r=>figureKeys.map(k=>cell(r[k])).join('\t')).join('\n')+'\n');
console.log(JSON.stringify({counts:snapshot.counts,issues},null,2));
