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
  get('bar-graph').reviewGaps=['Bar outline color, width and fill opacity are not explicit in the current approved bar rules. Historical examples show different treatments; do not infer a new standard from their pixels.'];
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
      specs:[{label:'Within-category bar gap',value:doubleGap.value}],
      images:[image('2025/image22.png','Double bar graph — two bars per category')],gradeCoverage},
    {id:'grouped-bar-graph',label:'Grouped bar graph — three or more series',sharedRules:['bar-graph','bar-colors'],
      specs:[{label:'Example structure',value:'Three series per category are illustrated in the reference.'}],
      images:[image('grade-9/image6.png','Grouped bar graph — three series per category')],gradeCoverage,
      reviewGaps:['Within-category spacing for three or more bars needs a decision. The written 4 px rule names double bars only.','Spacing between category groups is not separately specified.']},
    {id:'histogram',label:'Histogram',sharedRules:[],
      specs:[{label:'Source example',value:'Adjacent bins are illustrated with touching bars. The numeric gap is pending confirmation.'}],
      images:[image('grade-10/image21.png','Histogram — axis and contiguous bins'),image('grade-9/image2.png','Histogram — income distribution')],
      reviewGaps:['Confirm the numeric bin gap; do not inherit the bar graph 1.5× gap.','Confirm histogram fill, outline and opacity.','Confirm which shared axis, grid and typography rules apply to histograms.']}
  ];
  graphs.elements.splice(graphs.elements.indexOf(get('bar-graph'))+1,0,...variants);
  get('linear-graph').label='Linear graph';
  get('linear-graph').reviewGaps=['Equation-line stroke width, dash, cap and arrowhead are not explicit in this card.','Grade-specific graph point sizes are not stated; do not substitute ordinary geometry or number-line point rules.'];
  get('function-graph').reviewGaps=['Boundary-line width, solid/dashed treatment and arrow settings need an explicit specification.','Point treatment and its grade applicability are not stated.'];
  get('multi-line-graph').reviewGaps=['This card specifies the ordered line palette. It does not establish line width, dash, arrowheads or point rules.'];
  get('pie-chart').sharedRules=['pie-colors'];
})();
