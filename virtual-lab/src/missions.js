import {explore} from './explore'
import {icon,$,all,main,metric,graph,ranges,intro,btn,read,write,save,seq} from './ui'
export const missions=[
 ['Genome detective','Dna','Genomics','Trace a change from DNA to protein.',[
 ['A seed archive contains two short coding fragments. Which position changed, counting from 1?','Reference   ATG GAA TTT\nSample      ATG GAC TTT','3|6|9',1,'The sixth base is C in the sample and A in the reference. Both fragments have nine bases.'],
 ['The standard code maps GAA to glutamate and GAC to aspartate. What kind of change is this?','GAA → GAC','Synonymous|Missense|Frameshift',1,'A substitution changes one encoded amino acid without shifting the reading frame.'],
 ['Can you tell whether this change affects plant growth?','Glu → Asp','Growth improves|Growth declines|Insufficient evidence',2,'A sequence change alone does not establish an organism-level effect. Compare measurements across appropriate controls.']]],
 ['Microbial detective','ScanSearch','Microbiology','Read plate colours and check a mystery sample.',[
 ['A fictional isolate changes a phenol-red indicator from red to yellow. What does the colour support?','Blank · red    Sample X · yellow','The pH decreased|The species is known|The pH increased',0,'Yellow supports acidification. Many organisms and nonbiological processes can give the same result.'],
 ['Another plate turns yellow, but so does its blank. How should you report this?','Blank · yellow    Sample Y · yellow','Confirm a match|Flag an inconclusive comparison|Report no organisms',1,'The blank also changed. You cannot attribute the colour specifically to the sample.'],
 ['Given this fictional key, which label is consistent with both observations?','Iris · violet rods\nPine · pink spheres\nCedar · violet spheres\nObserved · violet spheres','Pine|Iris|Cedar',2,'Cedar matches the two observations in this toy key. Real identifications need independent evidence.']]],
 ['Biotechnology tycoon','Landmark','Enterprise','Balance a research budget and protect quality.',[
 ['Your fictional diagnostics startup has 100 credits. Reserve 35 for payroll and 20 for independent quality checks. Which is the largest affordable equipment package?','Budget 100   Payroll 35   Quality 20','60 credits|45 credits|30 credits',1,'After commitments you have 45 credits left. Spending more leaves a funding gap.'],
 ['You can lease the package or purchase it outright. Which has the lower total cost over six months?','Lease · 8 / month\nPurchase · 45 once\nMaintenance included in both','Lease|Equal|Purchase',2,'Six payments cost 48. Purchase costs three credits less in this scenario.'],
 ['Quality checks uncover inconsistent readings before launch. What should the team do?','Lot A · 98% agreement\nLot B · 61% agreement','Release both|Investigate the discrepancy|Remove lot B from the report',1,'Investigating preserves the audit trail and avoids unsupported product claims.']]],
 ['Gene architect','Waypoints','Genetics','Explore inheritance and gene regulation.',[
 ['In this fictional flower, allele P is completely dominant over p. Which cross can produce a recessive flower?','PP × pp     Pp × Pp     PP × PP','PP × pp|Pp × Pp|PP × PP',1,'In this simplified model a recessive flower needs one p allele from each parent.'],
 ['How many of four equally likely combinations show the dominant phenotype?','PP    Pp    pP    pp','One|Two|Three',2,'Three combinations contain at least one P. This is a probability, not a guaranteed family ratio.'],
 ['A flower produces less pigment RNA in shade. What follows from this observation?','Light · 80 RNA units\nShade · 22 RNA units','The measured RNA level differs|Its DNA was deleted|Its offspring will be pale',0,'The measurements show an association with light. They do not demonstrate a DNA change or inheritance.']]],
 ['Bioremediation simulator','Leaf','Environment','Evaluate a simulated river cleanup trial.',[
 ['In a fictional Bagmati teaching dataset, how much dye left the water phase?','Before · 20 mg/L     After · 5 mg/L\nEqual water volumes','25%|75%|15%',1,'(20 − 5) ÷ 20 = 0.75. These invented values are independent of any field project.'],
 ['Which comparison helps separate the effect of biochar from loss in the container?','Observed decline · 75%','Only measure the initial sample|Measure colour by eye|Compare with a matched no-biochar control',2,'A matched comparison estimates background losses. Biochar adsorption is a physical or chemical process.'],
 ['Does less dye in the water establish biodegradation?','Aqueous dye concentration fell.','No, it may have moved onto a solid|Yes, the dye must be destroyed|Yes, all risks are gone',0,'Adsorption can transfer dye to a solid. Evidence of biological breakdown and a mass balance would address a different question.']]],
 ['Drug discovery simulator','Atom','Pharmacology','Compare fictional screening evidence.',[
 ['In a synthetic binding screen, which candidate has the lowest dissociation constant?','A · 250 nM     B · 20 nM     C · 95 nM','A|B|C',1,'B has the highest apparent affinity under these common assay conditions.'],
 ['B binds strongly to a second protein too. Which property is in question?','Target · 20 nM     Other protein · 19 nM','Colour|Molecular mass|Selectivity',2,'Similar affinities provide little evidence of discrimination between these targets.'],
 ['A candidate binds in a model. What can you conclude about patient benefit?','Evidence · binding measurements only','Benefit is proven|No clinical conclusion yet|No possible adverse effects',1,'Binding alone cannot establish safety or clinical efficacy. These are fictional compounds.']]],
 ['Single-cell atlas','Orbit','Frontier science','Separate cell signals from batch effects.',[
 ['Your virtual leaf atlas shows two clusters. Each corresponds perfectly to a different measurement day. What is the main concern?','Cluster A · Monday only\nCluster B · Friday only','Batch effects|Continent of origin|Cell size is proven causal',0,'Collection day and cluster membership are confounded.'],
 ['Which design would help distinguish a treatment effect from a day effect?','Two conditions · two days','One condition each day|Both conditions on both days|Discard the second day',1,'Balancing conditions across days helps separate these effects.'],
 ['One marker shows zero recorded counts in one cell. What does that mean?','Marker reads · 0','The gene is absent|The cell never expresses it|No counts were detected',2,'Sparse molecular sampling can miss transcripts that are present.']]],
 ['DNA extraction','TestTubes','Molecular biology','Follow DNA through an illustrated concept puzzle.',[
 ['A leaf cell contains DNA inside a nucleus. Which barrier must be crossed for nuclear DNA to become accessible?','Leaf cell → nucleus → DNA','Optical lens|Nuclear envelope|A codon',1,'The nuclear envelope surrounds nuclear DNA. A plant cell also has an outer wall and a plasma membrane.'],
 ['Which material could inflate a UV estimate of DNA concentration?','DNA fraction + an unknown contaminant','RNA|An empty tube nearby|The file name',0,'RNA also absorbs at 260 nm, so UV absorbance alone is not specific for double-stranded DNA.'],
 ['Your sketch shows more DNA recovered but also more impurities. Which conclusion is justified?','Extract A · low yield, fewer impurities\nExtract B · high yield, more impurities','B is always best|A is always best|Yield and purity need separate evaluation',2,'The downstream question determines how to weigh yield against purity.']]],
 ['Digital twin audit','Network','Frontier science','Test a model against unseen measurements.',[
 ['A virtual river model predicts turbidity. Which evaluation gives stronger evidence of generalization?','Training data · 50 sites','Reusing the training observations|Testing held-out sites|Changing plot colours',1,'An independent test better estimates performance on unseen cases.'],
 ['Which prediction has the largest absolute error?','Site       A     B     C\nPredicted  8    18    11\nObserved   7    12    14','B|A|C',0,'Absolute errors are 1, 6 and 3. Site B is the largest miss.'],
 ['The model was trained only in winter. How should you handle monsoon forecasts?','Training season · winter','Assume unchanged accuracy|Ignore the season|Validate with monsoon observations',2,'Seasonal changes can shift the input distribution and the relationship between variables.']]]
]
export const startMission=()=>({q:0,answers:[],level:50})
export function cards(limit=missions.length){
return '<div class="cards">'+missions.slice(0,limit).map(([n,ic,cat,desc],i)=>`<a class="card color${i%6}" href="#mission-${i}"><div class="row"><span class="symbol">${icon(ic,25)}</span>${read('scores',{})[i]!=null?'<small>Best '+Number(read('scores',{})[i])+'/3</small>':icon('ArrowUpRight')}</div><h3>${n}</h3><p>${desc}</p></a>`).join('')+'</div>'}
export function game(i,s,send){
 let [title,ic,category,desc,questions]=missions[i]
 function update(){
 let q=questions[s.q],chosen=s.answers[s.q],score=s.answers.filter((r,j)=>r===questions[j][3]).length
 main.innerHTML=intro(title,desc,'missions')+`<div class="split game"><section class="panel puzzle color${i%6}"><div class="row"><span class="symbol">${icon(ic,27)}</span><b>${q?'Decision '+(s.q+1)+' of '+questions.length:'Mission complete'}</b></div><div class="progress">${questions.map((z,j)=>`<i class="${s.answers[j]==null?'':s.answers[j]===z[3]?'yes':'no'}"></i>`).join('')}</div>${q?`<h2>${q[0]}</h2><pre>${q[1]}</pre><div class="choices">${q[2].split('|').map((r,j)=>`<button class="${chosen!=null?j===q[3]?'right':chosen===j?'bad':'':''}" ${chosen!=null?'disabled':''}><b>${String.fromCharCode(65+j)}</b>${r}</button>`).join('')}</div>${chosen!=null?`<h3>${chosen===q[3]?'Correct':'Review the evidence'}</h3><p>${q[4]}</p>${btn('ArrowRight',s.q===2?'View results':'Continue','next','primary')}`:''}`:`<h2>${score} of 3 correct</h2>${questions.map((r,j)=>`<p><b>${r[2].split('|')[r[3]]}</b> · ${r[4]}</p>`).join('')}<div class="buttons">${btn('NotebookPen','Save review','review','primary')}${btn('RotateCcw','Try again','again','outline')}</div>`}</section><section class="panel experimentBox"><div id="sampleView">${explore(i,s.level)}</div><input type="range" min="0" max="100" value="${s.level}" id="modelControl" aria-label="Explore model"><p class="fine">Explore the model independently. Answer the questions using the fixed case data.</p></section></div>`
 $('#modelControl').oninput=e=>{s.level=+e.target.value;$('#sampleView').innerHTML=explore(i,s.level);send()}
 if(!q){let best=read('scores',{});best[i]=Math.max(best[i]||0,score);write('scores',best)
 $('#again').onclick=()=>{Object.assign(s,startMission());update();send()};$('#review').onclick=()=>save(title,$('.puzzle').innerText)}
 all('.choices button').forEach((b,j)=>b.onclick=()=>{s.answers[s.q]=j;update();send()})
 if($('#next'))$('#next').onclick=()=>{s.q++;update();send();window.scrollTo(0,0)}
 }
 update();return update
}

