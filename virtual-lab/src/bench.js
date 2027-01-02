import {info,mount,view,highlight,names} from './models'
import {icon,$,all,main,metric,graph,ranges,intro,btn,boxSave,seq,save} from './ui'
export const defs=[
 [['Objective lens',0,2],['Focus',0,100],['Light',10,100,1,'%']],
 [['Set volume',20,200,1,' µL'],['Transfers',1,6],['Starting liquid',100,1200,10,' µL']],
 [['Speed',0,6000,100,' rpm'],['Radius',4,12,.5,' cm'],['Opposite mass difference',0,10,.1,' g']],
 [['Wavelength',400,700,1,' nm'],['Concentration',0,100,1,' µM'],['Path length',.1,2,.1,' cm']],
 [['Trace shift',-7,7,1,' cycles'],['Threshold',.05,.75,.05],['Noise',0,20,1,'%']],
 [['Fragment A',100,3000,50,' bp'],['Fragment B',100,3000,50,' bp'],['Run progress',0,100,1,'%']]
]
const initial=[[1,42,80],[125,2,500],[4000,8,0],[520,35,1],[0,.3,0],[850,1600,78]]
const hints=['Can you bring the plant cells into focus at 400×?','Can three transfers deliver 450 µL without emptying the reservoir?','What happens to relative force when you double the rotor speed?','At which wavelength does this fictional dye absorb the most light?','How does moving the threshold change the reported Cq?','Which fragment travels farther through the model gel?']
export const fresh=i=>({values:[...initial[i]],part:0,split:true,tab:0})
function sim(i,[a,b,c]){
 let out=(fig,metrics,note)=>fig+'<div class="metrics">'+metrics+'</div><p>'+note+'</p>'
 switch(i){
 case 0:{
 let mag=[4,10,40][a],blur=Math.abs(b-55)*(.1+a*.052)
 let fig=`<svg viewBox="0 0 320 200" class="scope"><defs><clipPath id="lens"><circle cx="160" cy="100" r="95"/></clipPath></defs><g clip-path="url(#lens)"><rect width="320" height="200" fill="#d1e9af"/><g transform="translate(160 100) scale(${mag/10})" style="filter:blur(${blur*10/mag}px)">${seq(19,r=>seq(9,j=>`<g transform="translate(${(j-4.5)*84+(r%2)*42} ${(r-9.5)*31})"><rect width="83" height="30" rx="6" stroke="#547854" stroke-width="2" fill="${r%3?'#d6efbe':'#beda94'}"/><ellipse cx="${16+((j*r)%51)}" cy="17" rx="7" ry="5" fill="#8474a4"/>${seq(7,k=>`<ellipse cx="${7+k*11}" cy="${k%2===0?5:25}" rx="4" ry="2" fill="#5a9756"/>`).join('')}</g>`).join('')).join('')}</g><rect width="320" height="200" fill="black" opacity="${1-c/100}"/></g></svg>`
 return out(fig,metric('Objective',mag+'×')+metric('Total · 10× ocular',mag*10+'×'),(blur<.6?'In focus. ':'Adjust focus to sharpen the cell walls. ')+'Illustrated leaf cells. Higher magnification narrows the field of view. Magnification alone does not determine resolution.')}
 case 1:{
 let v=Math.min(b,Math.floor(c/a))*a
 return out(`<div class="vessels">${[c-v,v].map((z,j)=>`<div><div class="tube"><i style="height:${z/12}%;background:${j?'#7159ed':'#1db6ae'}"></i></div>${j?'Receiver':'Reservoir'}</div>`).join('')}</div>`,metric('Remaining',(c-v)+' µL')+metric('Delivered',v+' µL'),v<a*b?'Insufficient liquid. Only complete transfers count.':'Ideal P200 volume balance. Each full transfer moves the set volume. Actual pipettes have measurement error.')}
 case 2:{
 let r=1.118e-5*b*a*a
 return out(`<div class="rotor" style="animation-duration:${Math.max(.46,6000/(a||1))}s;animation-play-state:${c||!a?'paused':'running'}">${seq(12,j=>`<i style="transform:rotate(${j*30}deg) translateY(-60px);background:${(c&&j===6)?'#ff9763':j%2?'#a999ff':'#70e4cf'}"></i>`).join('')}</div>`,metric('Calculated RCF',r.toFixed(1)+' ×g')+metric('Model state',c?'Blocked':a?'Spinning':'Idle'),c?'The model blocks any mismatch. Real rotor balance depends on position and manufacturer tolerances.':'RCF = 1.118 × 10⁻⁵ × radius (cm) × rpm². The rotation is slowed for display. This teaching model assumes symmetric loading.')}
 case 3:{
 let f=x=>b*c*.01*Math.exp(-(((x-520)/65)**2)),v=f(a)
 return out(graph([seq(101,j=>[400+j*3,f(400+j*3)]),[[a,v]]],'Wavelength (nm)','Absorbance'),metric('Absorbance',v.toFixed(3))+metric('Transmittance',(100*10**(-v)).toFixed(1)+'%'),'Beer–Lambert model with a synthetic peak at 520 nm and peak molar absorptivity of 10,000 L mol⁻¹ cm⁻¹. Green marks the selected wavelength.')}
 case 4:{
 let s=seq(41,j=>[j,Math.max(0,.95/(1+Math.exp(-(j-22-a)/1.42))+Math.sin(j*31.95)*c*.006)]),k=s.findIndex(v=>v[1]>=b),cq=k>0?k-1+(b-s[k-1][1])/(s[k][1]-s[k-1][1]):k
 return out(graph([s,[[0,b],[40,b]]],'Cycle','Relative fluorescence'),metric('First crossing',cq>=0?cq.toFixed(2):'None')+metric('Threshold',b.toFixed(2)),'Synthetic trace with a green threshold. A crossing in baseline noise can mislead. This curve illustrates thresholding only. <a href="#tool-6">Compare Cq values →</a>')}
 case 5:{
 let band=(n,j)=>`<rect x="${50+j*100}" y="${30+c*(.25+Math.log10(3000/n)*.84)}" width="48" height="4" rx="2" fill="${j?'#6afedd':'#b5aeff'}"/>`
 return out(`<svg viewBox="0 0 350 204" class="gel">${['Ladder','A','B'].map((s,j)=>`<text x="${74+100*j}" y="19" fill="white" text-anchor="middle">${s}</text>`).join('')}${[3000,1500,750,300,100].map(n=>band(n,0)).join('')}${band(a,1)+band(b,2)}<text x="8" y="34" fill="white">−</text><text x="8" y="191" fill="white">+</text></svg>`,metric('A',a+' bp')+metric('B',b+' bp'),'Ladder from top at nonzero progress is 3000, 1500, 750, 300 and 100 bp. Smaller linear DNA fragments move farther here. The log-size model omits gel composition and conformation.')}
 }}
export function controls(){return `<div class="zoom">${[['Minus','Zoom out'],['Plus','Zoom in'],['RotateCcw','Reset camera'],['Maximize','Expand view']].map(([n,t])=>`<button data-view="${n}" title="${t}" aria-label="${t}">${icon(n,18)}</button>`).join('')}</div>`}
export function wireView(){all('[data-view]').forEach((b,j)=>b.onclick=()=>{if(j!==3)view([1.13,.885,'home'][j]);else{let big=$('.stage').classList.toggle('wide');document.body.style.overflow=big?'hidden':'';b.innerHTML=icon(big?'Minimize':'Maximize');b.title=b.ariaLabel=big?'Exit expanded view':'Expand view'}})}
export function bench(i,state,send){
 const parts=info(i),s=state
 main.innerHTML=intro(names[i],hints[i],'lab')+`<div class="split"><div><div class="stage device"><div id="scene"></div>${controls()}${btn('Layers','','explode','float')}<span class="drag">${icon('Move3d',16)} Drag to rotate</span></div><div class="partdesc"></div></div><section class="panel"><div class="tabs"><button>${icon('Settings2')}Simulate</button><button>${icon('Layers')}Explore parts</button></div><div id="sim"><div id="figure"></div>${ranges(defs[i],s.values)}${boxSave()}</div><div id="parts">${parts.map((p,j)=>`<button data-index="${j}"><b>${j+1}</b>${p.name}${icon('ChevronRight',16)}</button>`).join('')}<p>These are simplified functional assemblies. Layout and proportions vary between instruments.</p></div></section></div>`
 function choose(j){s.part=j;s.tab=1;apply();send()}
 let ok=mount($('#scene'),i,()=>{},choose)
 if(!ok){$('.stage').classList.add('still');$('.drag').textContent='Static model · 3D unavailable'}
 wireView()
 let last
 function apply(){
 all('.tabs button').forEach((n,j)=>n.classList.toggle('active',s.tab===j));$('#parts').hidden=!s.tab;$('#sim').hidden=!!s.tab
 $('#explode').innerHTML=icon('Layers')+(s.split?'Reassemble':'Disassemble')
 if(ok&&last!==s.split){view(!!s.split);last=s.split}
 if(ok)highlight(s.tab?s.part:-1)
 all('#parts button').forEach((b,j)=>b.classList.toggle('active',j===s.part))
 $('.partdesc').innerHTML=s.tab?`<h3>${parts[s.part].name}</h3><p>${parts[s.part].desc}</p>`:'<p>Choose <b>Explore parts</b> or tap a component to learn its function.</p>'
 all('[data-num]').forEach((b,j)=>{b.value=s.values[j];b.previousElementSibling.textContent=i===0&&!j?[4,10,40][+b.value]+'×':b.value+(defs[i][j][4]||'')})
 $('#figure').innerHTML=sim(i,s.values)
 }
 all('#parts button').forEach((b,j)=>b.onclick=()=>choose(j))
 all('.tabs button').forEach((b,j)=>b.onclick=()=>{s.tab=j;apply();send()})
 all('[data-num]').forEach((b,j)=>b.oninput=()=>{s.values[j]=+b.value;apply();send()})
 $('#explode').onclick=()=>{s.split=!s.split;apply();send()}
 $('#reset').onclick=()=>{Object.assign(s,fresh(i));apply();send()}
 $('#save').onclick=()=>save(names[i],all('.range').map(n=>n.innerText).join('\n')+'\n'+$('#figure').innerText)
 apply();return apply
}

