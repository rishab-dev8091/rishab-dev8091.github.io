import {metric,graph,seq,ranges} from './ui'
export const sliders=['Highlighted base','Final medium pH','Monthly equipment lease','Chance each parent passes P','Dye left in water','Free ligand','Cells measured on Monday','Archival DNA fraction','Predicted value at B']
export function explore(i,v){
let amt=[Math.floor(v*.089)+1,(5+v*.05).toFixed(2),v+' credits',v+'%',(v/5)+' mg/L',v+' nM',v+'%',v+'%',v+' NTU'][i],heading=sliders[i]
let fig='',note='',m=(a,b)=>metric(a,b),pct=x=>+(100*x).toFixed(1)+'%'
if(i===0){fig=['ATGGAATTT','ATGGACTTT'].map(s=>'<div class="bases">'+[...s].map((n,j)=>'<b class="'+(amt===j+1?'hot':'')+'">'+n+'</b>').join('')+'</div>').join('');note=amt===6?'Different bases here. Can you identify the resulting codon?':'These bases match. Slide to compare another position.'}
if(i===1){fig='<div class="plate" style="--agar:'+(amt<6.8?'#fada49':amt>8.2?'#ee4756':'#f78e37')+'"></div>';note='Phenol red changes gradually from yellow to red. This simplified view uses three colour bands. <a href="#tool-4">Compare media →</a>'}
if(i===2){fig=graph([seq(7,j=>[j,100-35-20-v*j]),[[0,0],[6,0]]],'Months','Uncommitted credits',false);note='Six-month balance is '+(45-6*v)+' credits. Other expenses are fixed in this scenario.'}
if(i===3){let p=v/100;fig='<div class="metrics">'+m('PP',pct(p*p))+m('Pp',pct(2*p*(1-p)))+m('pp',pct((1-p)**2))+'</div>';note='Two independent draws with the same P probability. At 50%, this models two heterozygotes.'}
if(i===4){fig='<div class="vessels">'+[100,v].map((z,k)=>'<div><div class="tube"><i style="height:90%;opacity:'+z/100+'"></i></div>'+(k?'After':'Before')+'</div>').join('')+'</div>';note='Initial dye 20 mg/L. '+(100-v)+'% left the water phase. <a href="#tool-12">Test a mass balance →</a>'}
if(i===5){fig=graph([250,20,95].map(K=>seq(41,j=>[j*2.5,j*2.5/(K+j*2.5)])),'Free ligand (nM)','Bound fraction')+'<div class="metrics">'+[250,20,95].map((K,j)=>m('ABC'[j],pct(v/(K+v)))).join('')+'</div>';note='Purple A, green B and orange C. Fictional equilibrium binding model with one independent site per receptor.'}
if(i===6){fig='<div class="cellcloud">'+seq(100,j=>'<i style="background:'+(j<v?'#6945ed':'#11ae99')+'"></i>').join('')+'</div>';note='Purple represents Monday. Green represents Friday. Balanced counts alone do not eliminate day effects.'}
if(i===7){fig='<div class="metrics">'+m('DNA',v+' ng/µL')+m('RNA',(100-v)+' ng/µL')+m('Apparent dsDNA',+(v+(100-v)*1.25).toFixed(2)+' ng/µL')+'</div>';note='Hypothetical 100 ng/µL mixture. Assumes additive UV absorption and conversion factors 50 for dsDNA and 40 for RNA.'}
if(i===8){fig=graph([[[1,8],[2,v],[3,11]],[[1,7],[2,12],[3,14]]],'Site index','Turbidity (NTU)');note='Purple predictions and green observations. Mean absolute error is '+((4+Math.abs(v-12))/3).toFixed(2)+' NTU.'}
return `<h2>Interactive model</h2><div class="experiment">${fig}</div><label class="range">${heading}<output>${amt}</output></label><p>${note}</p>`}

