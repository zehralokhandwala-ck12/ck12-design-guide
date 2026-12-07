/* Organize reviewed graph rules without silently generalizing variant-specific values. */
(() => {
  const graphs=DATA.subjects.find(s=>s.id==='math').categories.find(c=>c.id==='graphs');
  const get=id=>graphs.elements.find(e=>e.id===id);
  const image=(path,caption)=>({src:'source-images/math/'+path,caption});
  const gradeCoverage=[
    {grade:'Grades 6–7',rule:'The grade documents refer to Grade 10 for bar graph details and Grade 9 for examples.'},
    {grade:'Grade 8',rule:'The Linear & Bar Graph section refers to Grade 10 details and Grade 9 examples.'},
    {grade:'Grade 9',rule:'The Linear & Bar Graph section refers to Grade 10 details; its figures illustrate variants.'},
    {grade:'Grade 10',rule:'Includes the mixed numeral-and-word category-label example. Use that specific label rule where applicable.'}
  ];
  // Math 2025 explicitly names the CK-12 font variant in these tables.
  const fontRows={
    'linear-graph':['Alphabet labels','Axis numeral markers','Axis labels (x, y)','Axis labels (X, X′, Y, Y′)'],
    'function-graph':['Alphabet labels','Axis numeral markers','Axis labels (x, y)'],
    'bar-graph':['Bar labels (day/month etc)','Legends','Data on bars']
  };
  for(const [id,labels] of Object.entries(fontRows))for(const row of get(id).specs)if(labels.includes(row.label))row.value=row.value.replace(/^Latin Modern Roman,/, 'Latin Modern Roman CK12,');
  const inequalityNumerals=get('function-graph').specs.find(r=>r.label==='Axis numeral markers');
  inequalityNumerals.value+=' · 10 Bold';
  get('linear-graph').sharedRules=['graph-axis'];
  get('bar-graph').label='Bar graphs — shared rules';
  get('bar-graph').sharedRules=['graph-grid','graph-axis'];
  get('bar-graph').gradeCoverage=gradeCoverage;
  get('bar-graph').specs.push(
    {label:'Bar outline width',value:'2 px'},
    {label:'Bar outline pattern',value:'Solid'},
    {label:'Bar outline color',value:'Use the assigned color from the approved bar palette'},
    {label:'Bar fill color',value:'Same palette color as the outline'},
    {label:'Bar fill opacity',value:'30%'},
    {label:'Grouped bar gap — between categories',value:'4 px; applies to double bars and groups of three or more'}
  );
  get('bar-graph').banners.push({type:'note',text:'Historical examples may show solid fills. Use the approved 2 px outline and matching fill at 30% opacity.'});
  get('bar-graph').specs.push({label:'Grouped bar gap — within category',value:'4 px between adjacent bars; applies to double bars and groups of three or more'});
  const doubleGap=get('bar-graph').specs.find(r=>r.label==='Double bar gap');
  // Keep the original shared-card row for old links and editor history; its label restricts its scope.
  const variants=[
    {id:'vertical-bar-graph',label:'Vertical bar graph',sharedRules:['bar-graph','bar-colors'],
      specs:[{label:'Example orientation',value:'Vertical bars; category labels along the horizontal axis.'}],
      images:[image('2025/image23.png','Vertical bars with horizontal category labels'),image('2025/image32.png','Vertical bars with rotated category labels'),image('grade-9/image8.png','Vertical bar graph example')],gradeCoverage},
    {id:'horizontal-bar-graph',label:'Horizontal bar graph',sharedRules:['bar-graph','bar-colors'],
      specs:[{label:'Example orientation',value:'Horizontal bars; category labels along the vertical axis.'}],
      images:[image('grade-9/image4.png','Horizontal bar graph example')],gradeCoverage,
      reviewGaps:['An explicit spacing rule for category text beside horizontal bars is not supplied. The vertical-label rotation instruction must not be assumed to describe horizontal bar orientation.']},
    {id:'double-bar-graph',label:'Double bar graph',sharedRules:['bar-graph','bar-colors'],
      specs:[{label:'Within-category bar gap',value:doubleGap.value},{label:'Between-category group gap',value:'4 px'}],
      images:[image('2025/image22.png','Double bar graph — two bars per category')],gradeCoverage},
    {id:'grouped-bar-graph',label:'Grouped bar graph — three or more series',sharedRules:['bar-graph','bar-colors'],
      specs:[{label:'Within-category bar gap',value:'4 px between adjacent bars in the same category'},{label:'Between-category group gap',value:'4 px'},{label:'Example structure',value:'Three series per category are illustrated in the reference.'}],
      images:[image('grade-9/image6.png','Grouped bar graph — three series per category')],gradeCoverage},
    {id:'histogram',label:'Histogram',sharedRules:['bar-graph','bar-colors','graph-axis','graph-grid'],
      specs:[{label:'Bin gap',value:'0 px — adjacent bins touch'},{label:'Appearance and typography',value:'Use the shared bar outline, fill, palette and typography rules'},{label:'Spacing override',value:'The 0 px bin gap replaces the ordinary bar and grouped-bar spacing rules'}],
      images:[image('grade-10/image21.png','Histogram — axis and contiguous bins'),image('grade-9/image2.png','Histogram — income distribution')]}
  ];
  graphs.elements.splice(graphs.elements.indexOf(get('bar-graph'))+1,0,...variants);
  get('linear-graph').label='Linear graph';
  for(const id of ['linear-graph','function-graph','multi-line-graph']){
    get(id).specs.push(
      {label:'Plotted line stroke width',value:'2 px'},
      {label:'Plotted line cap',value:'Round'},
      {label:'Plotted line join',value:'Round'},
      {label:'Plotted line arrowhead',value:'Arrow 7, 60% scale'},
      {label:'AI arrowhead for a 2 px plotted stroke',value:'Solid triangle, approximately 10 px'}
    );
  }
  get('linear-graph').specs.push({label:'Plotted line pattern',value:'Solid'});
  get('multi-line-graph').specs.push({label:'Plotted line pattern',value:'Solid'});
  get('function-graph').specs.push({label:'Boundary pattern — documented inclusive examples',value:'Solid'});
  // Approved plotted-point sizes; number-line and open-endpoint rules are separate.
  get('linear-graph').specs=get('linear-graph').specs.filter(r=>r.label!=='Point diameter');
  for(const id of ['linear-graph','function-graph','multi-line-graph']){
    get(id).gradeTable={columns:['Property','Grade 6–7','Grade 8–9','Grade 10+'],rows:[
      {label:'Plotted point diameter',values:['10 px','6 px','4 px'],highlight:true}
    ]};
  }
  get('linear-graph').reviewGaps=['Open endpoint dimensions and treatment remain unresolved.'];
  get('function-graph').reviewGaps=['Open endpoint dimensions and treatment remain unresolved.','Strict-inequality boundary notation is outside the supplied examples and remains unresolved; no dash dimensions have been approved.'];
  get('multi-line-graph').reviewGaps=['Open endpoint dimensions and treatment remain unresolved.'];
  get('pie-chart').sharedRules=['pie-colors'];
  const math=DATA.subjects.find(s=>s.id==='math');
  const pieElements=graphs.elements.filter(e=>['pie-chart','pie-colors'].includes(e.id));
  graphs.elements=graphs.elements.filter(e=>!pieElements.includes(e));
  math.categories.splice(math.categories.indexOf(graphs)+1,0,{id:'pie-charts',label:'Pie Charts',elements:pieElements});
})();
