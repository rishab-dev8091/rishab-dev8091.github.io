import {icon,$,all,main,metric,graph,ranges,intro,btn,read,write,save,seq,boxSave,esc,toast} from './ui'
import {num,f,check,analyze,align,tree,stats,csv,csvRows} from './analysis'
const sample='>Leaf_A\nATGGAATTTGCTTAA\n>Leaf_B\nATGGACTTTGCTTAA'
export const tools=[
 ['DNA & protein translator','Dna','Read FASTA, calculate GC content and translate six frames.',sample,'DNA or RNA · plain text or FASTA',['Forward +1','Forward +2','Forward +3','Reverse −1','Reverse −2','Reverse −3']],
 ['Sequence alignment','Combine','Compare two DNA sequences end to end.',sample.replace('ACTTT','ACTT'),'Two FASTA records'],
 ['Phylogenetic viewer','Network','Build an exploratory UPGMA tree and inspect Newick.',sample+'\n>Leaf_C\nATGGCCTTCGTTTAA\n>Leaf_D\nATGGCCTTTGTTTAA','Aligned FASTA · equal lengths'],
 ['DNA quantification','Droplets','Calculate a UV estimate for double-stranded DNA.',[.52,.29,2],['A260 · 1 cm equivalent','A280 · 1 cm equivalent','Dilution factor']],
 ['Agar colour lab','ScanSearch','Ask how an indicator plate changes with a fictional sample.',[0,0,7.2],['Indicator agar','Fictional sample','Starting pH']],
 ['Water quality','Leaf','Compare turbidity, oxygen and pH between sampling sites.',[24,9,6.4,7.2,7.1,7.4],['Turbidity A · NTU','Turbidity B · NTU','Dissolved O₂ A · mg/L','Dissolved O₂ B · mg/L','pH A','pH B']],
 ['qPCR analyser','Activity','Estimate relative expression with the ΔΔCq method.',[24,20,26,20],['Sample target Cq','Sample reference Cq','Calibrator target Cq','Calibrator reference Cq']],
 ['Growth curve analyser','ChartSpline','Fit an exponential interval from time and signal.','Time (h),Signal\n0,0.04\n1,0.08\n2,0.16\n3,0.32\n4,0.64','CSV · time in hours, signal'],
 ['Statistical tests','ChartColumn','Compare groups or estimate a linear association.','1.2, 1.5, 1.7, 1.1, 1.3\n1.9, 1.8, 2.1, 1.5, 1.6','One numeric group per row',['Welch t-test','One-way ANOVA','Pearson correlation & regression']],
 ['CSV data analyser','Table2','Plot two numeric columns and summarise measurements.','Day,pH,Signal\n1,7.1,0.2\n2,7.2,0.25\n3,7.5,0.3\n4,7.3,0.4','CSV with column names'],
 ['Python playground','CodeXml','Run Python in your browser with Pyodide.',"from statistics import mean, stdev\nvalues = [0.45, 0.51, 0.48, 0.50]\nprint('Mean', mean(values))\nprint('Sample SD', stdev(values))",'Python'],
 ['R playground','CodeXml','Run an R analysis in your browser with webR.','values <- c(0.45, 0.51, 0.48, 0.50)\nprint(mean(values))\nprint(sd(values))','R'],
 ['Biochar model','Leaf','Explore a hypothetical adsorption curve and mass balance.',[20,5,1,2],['Initial dye · mg/L','Final dye · mg/L','Solution volume · L','Sorbent mass · g']],
 ['Genetic drift','Waypoints','Compare random allele frequencies across generations.',[50,40,30],['Initial frequency · %','Diploid population size','Generations']],
 ['Enzyme kinetics','ChartSpline','Explore saturation with a Michaelis–Menten model.',[10,3,6],['Maximum rate · µM/s','Km · mM','Substrate · mM']]
]
const select=(a,id)=>`<select id="${id}">${a.map((n,j)=>`<option value="${j}">${esc(n)}</option>`).join('')}</select>`
export function catalog(){
 main.innerHTML=intro('Analysis tools','Use example data or enter your own. Analysis stays in this tab.')+'<label class="search">'+icon('Search')+'<input id="query" placeholder="Find a tool" aria-label="Search tools"></label><div id="catalog" class="cards"></div>'
 $('#query').oninput=()=>{let q=$('#query').value.trim().toLowerCase();$('#catalog').innerHTML=tools.map(([n,ic,desc],i)=>(n+' '+desc+' '+(['fasta dna gc protein sequence','','tree','absorbance','indicator microbiology','environmental','pcr','growth','anova pearson t-test','csv'][i]||'')).toLowerCase().includes(q)?`<a class="card color${i%6}" href="#tool-${i}"><div class="row"><span class="symbol">${icon(ic,25)}</span>${icon('ArrowUpRight')}</div><h3>${n}</h3><p>${desc}</p></a>`:'').join('')||'<p>No matching tools.</p>'}
 $('#query').oninput()
}
const metrics=(...a)=>'<div class="metrics">'+a.map(([k,v])=>metric(k,v)).join('')+'</div>'
function calculate(i,t,k,arr){
 if(i===0)return analyze(t,k)
 if(i===1)return align(t)
 if(i===2)return tree(t)
 if(i===7)return csv(t,0,1,1)
 if(i===8)return stats(t,k)
 if(i===9)return csv(t,+$('#axisX').value,+$('#axisY').value)
 let [a,b,c,d,e,g]=arr.map(num)
 check(arr.every(v=>v>=0),'Values must be nonnegative.')
 if(i===3){check(c>=1,'A dilution factor is at least one.');return metrics(['dsDNA estimate',f(a*50*c)+' ng/µL'],['A260/A280',b?f(a/b):'Undefined'])+'<p>Uses blank-corrected 1 cm absorbance and a conventional factor of 50 ng/µL per absorbance unit. RNA and other contaminants can bias this estimate. The ratio alone cannot establish purity.</p>'}
 if(i===4){
 check(c<=14,'Use a starting pH from 0 to 14.');let ph=Math.max(0,Math.min(14,c+[-1.6,0,1.3][b])),bounds=a?[6,7.6]:[6.8,8.2],low=ph<=bounds[0],high=ph>=bounds[1],name=low?'Yellow':high?a?'Blue':'Red':a?'Green':'Orange',color={Yellow:'#fbd548',Blue:'#326ada',Red:'#ec4f52',Green:'#28bb82',Orange:'#f89538'}[name]
 return `<div class="plate" style="--agar:${color}">${seq(25,j=>`<i style="left:${45+Math.sin(j*2.4)*Math.sqrt(j)*8}%;top:${45+Math.cos(j*2.4)*Math.sqrt(j)*8}%"></i>`).join('')}</div>${metrics(['Illustrated colour',name],['Model pH',f(ph)])}<p>${['Aster releases acid','Birch has no net effect','Cobalt raises pH'][b]} by assumption (pH change ${[-1.6,0,'+1.3'][b]}). The indicator changes over approximately pH ${bounds.join('–')}. This shows the medium colour. Colony pigment and organism identity cannot be inferred.</p>`}
 if(i===5){check(e<=14&&g<=14,'Use pH between 0 and 14 for these water examples.');return metrics(['Turbidity change',a?f((b/a-1)*100)+'%':'Undefined'],['O₂ change',f(d-c)+' mg/L'],['pH change',f(g-e)])+'<p>Changes compare B with A. Turbidity measures light scattering, while dissolved oxygen and pH describe other properties. None of these alone establishes drinking water safety.</p>'}
 if(i===6){check(arr.every(x=>x>0&&x<=60),'Use detected Cq values between 0 and 60, excluding zero.');return metrics(['Sample ΔCq',f(a-b)],['Calibrator ΔCq',f(c-d)],['ΔΔCq',f(a-b-c+d)],['Relative expression',f(2**(c-d-a+b))+'×'])+'<p>2⁻ΔΔCq assumes approximately equal, near-doubling amplification efficiencies and a stable reference. Enter representative Cq values. No uncertainty estimate or diagnostic interpretation is provided.</p>'}
 if(i===12){check(a>0&&b<=a&&c>0&&d>0,'Use positive starting concentration, mass and volume, with final concentration ≤ initial.');return metrics(['Removed from liquid',f(100*(a-b)/a)+'%'],['Apparent uptake',f((a-b)*c/d)+' mg/g'])+'<p>Assumes unchanged volume and all loss attributed to the sorbent. Other processes could explain a decrease. These example values are fictional.</p>'}
 if(i===13){check(a<=100&&Number.isInteger(b)&&b>=1&&b<=1000&&Number.isInteger(c)&&c>0&&c<=200,'Use 0–100%, 1–1,000 individuals and 1–200 whole generations.');let sets=seq(4,()=>{let q=a/100;return [[0,q],...seq(c,j=>{let n=0;for(let h=0;h<2*b;h++)if(Math.random()<q)n++;q=n/(2*b);return [j+1,q]})]});return graph(sets,'Generation','Allele frequency')+'<p>Four independent Wright–Fisher simulations. Random sampling, constant population size, no selection, mutation or migration. Run again to draw new trajectories.</p>'+metrics(['Final frequencies',sets.map(z=>f(z.at(-1)[1])).join(' · ')])}
 if(i===14){check(a>0&&b>0,'Use positive Vmax and Km.');let v=x=>a*x/(b+x);return graph([seq(81,j=>{let x=j*Math.max(5*b,c)/80;return [x,v(x)]}),[[c,v(c)]]],'Substrate (mM)','Initial rate (µM/s)')+metrics(['Rate',f(v(c))+' µM/s'],['Fraction of Vmax',f(100*v(c)/a)+'%'])+'<p>v = Vmax × [S] / (Km + [S]). Single-substrate steady-state model without inhibition or cooperativity.</p>'}
}
let frame,listener
export function stop(){frame?.remove();frame=null;if(listener)removeEventListener('message',listener)}
function runtime(i,t){
 stop();let box=$('#output');box.innerHTML='<pre>Loading the runtime…</pre>';frame=document.createElement('iframe');frame.setAttribute('sandbox','allow-scripts');frame.hidden=true;frame.referrerPolicy='no-referrer'
 let r=i===11
 if(r)frame.src='r.html';else frame.srcdoc=`<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob: https://cdn.jsdelivr.net https://webr.r-wasm.org; connect-src https://cdn.jsdelivr.net https://webr.r-wasm.org blob:; worker-src blob:; style-src 'unsafe-inline'"><script type="module">
 let emit=m=>parent.postMessage(String(m).slice(0,32000),'*')
 onmessage=async e=>{if(e.source!==parent)return
 try{let code=e.data
 let worker=new Worker(URL.createObjectURL(new Blob(["importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js'); onmessage=async e=>{let out=[];try{let py=await loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/',stdout:x=>out.push(x),stderr:x=>out.push(x)});let v=await py.runPythonAsync(e.data);if(v!=null)out.push(String(v));postMessage(out.join('\\\\n')||'Finished. Use print() for output.')}catch(err){postMessage(String(err))}}"],{type:'text/javascript'})))
 worker.onerror=e=>emit(e.message||'Python download failed. Check your connection.');worker.onmessage=e=>emit(e.data);worker.postMessage(code)
 }catch(err){emit(String(err))}};emit('HELIX_READY')
 <\/script>`
 listener=e=>{if(e.source!==frame?.contentWindow)return;if(e.data==='HELIX_READY')frame.contentWindow.postMessage(t,'*');else{box.querySelector('pre').textContent=String(e.data);stop()}}
 addEventListener('message',listener);main.append(frame)
}
export function tool(i){
 let [title,ic,desc,data,labels,options]=tools[i],multi=Array.isArray(data),code=i===10||i===11,upload=[0,1,2,7,9].includes(i)
 main.innerHTML=intro(title,desc,'tools')+`<div class="split work"><section class="panel"><h2>${icon(ic,23)} Input</h2>${multi?`<div class="fields">${data.map((v,j)=>`<label>${labels[j]}${i===4&&j<2?select(j?['Aster · acidifying','Birch · neutral','Cobalt · alkalising']:['Phenol red','Bromothymol blue'],'sample'+j):`<input type="number" step="any" value="${v}" required>`}</label>`).join('')}</div>`:`<label>${labels}<textarea spellcheck="false" id="raw" maxlength="250000">${esc(data)}</textarea></label>${options?'<label>Method '+select(options,'method')+'</label>':''}${upload?'<label class="upload">Open local file <input type="file" id="local" accept=".csv,.txt,.fa,.fasta,.fna"></label>':''}${i===9?'<div class="fields" id="axes"></div>':''}`}
 ${code?'<p>Runs in a fresh sandbox each time. Full language downloads can take a minute and use significant data and memory. Text output only. Use trusted code and public practice data.</p>':''}<div class="buttons">${btn('Play',code?'Run code':'Analyse','run','primary')}${code?btn('X','Stop','stop','outline'):''}</div></section><section class="panel results"><h2>${icon('ChartNoAxesCombined',23)} Results</h2><div id="output" aria-live="polite"><p>Run the example to load the language runtime.</p></div>${boxSave()}</section></div>`
 function axes(){if(i!==9)return;try{let [h]=csvRows($('#raw').value);$('#axes').innerHTML='<label>X'+select(h,'axisX')+'</label><label>Y'+select(h,'axisY')+'</label>';$('#axisY').value=1}catch{$('#axes').innerHTML=''}}
 axes()
 function run(){
 let t=$('#raw')?.value,k=+($('#method')?.value||0),arr=all('.fields input,.fields select').map(v=>v.value)
 if(code)return runtime(i,t)
 try{if(i===9&&!$('#axisX'))throw Error('Check the header and rows of your CSV.');$('#output').innerHTML=calculate(i,t,k,arr)}
 catch(e){$('#output').innerHTML='<p class="error">'+esc(e.message)+'</p>'}
 }
 $('#run').onclick=run
 if(code)$('#stop').onclick=()=>{if(frame){stop();$('#output').textContent='Stopped.'}}
 if(!code)run()
 if(upload)$('#local').onchange=async e=>{let file=e.target.files[0];if(!file)return;if(file.size>250000)return toast('Use a text file under 250 KB.');let input=$('#raw');input.value=await file.text();if(input.isConnected){axes();run()}}
 if($('#raw'))$('#raw').oninput=()=>{stop();axes();$('#output').textContent='Input changed. Run again to update.'}
 all('.fields select,.fields input,#method').forEach(b=>b.onchange=run)
 if(i===9)$('#axes').onchange=run
 $('#reset').onclick=()=>{stop();tool(i)}
 $('#save').onclick=()=>save(title,all('.fields label,#method,#raw').map(n=>n.matches('label')?n.firstChild.textContent+' '+(n.querySelector('select')?.selectedOptions[0].textContent||n.querySelector('input')?.value):n.selectedOptions?.[0].textContent||n.value).join('\n')+'\n'+$('#output').innerText)
}

