import {createElement,Microscope,BookOpen,FlaskConical,Users,LibraryBig,ArrowUpRight,ArrowLeft,ArrowRight,Move3d,Plus,Minus,RotateCcw,Maximize,Minimize,Scan,Box,ChevronRight,X,BookMarked,ClipboardCheck,NotebookPen,Save,Download,Dna,ChartNoAxesCombined,CodeXml,TestTubes,Atom,Leaf,Landmark,ScanSearch,Activity,Search,Waypoints,ChartSpline,Droplets,Table2,FileText,Play,CircleHelp,Copy,Focus,ChartColumn,Layers,Check,Trash2,MousePointer2,Combine,Orbit,Network,CircleDot,Settings2,Eye} from 'lucide'
let kit={Microscope,BookOpen,FlaskConical,Users,LibraryBig,ArrowUpRight,ArrowLeft,ArrowRight,Move3d,Plus,Minus,RotateCcw,Maximize,Minimize,Scan,Box,ChevronRight,X,BookMarked,ClipboardCheck,NotebookPen,Save,Download,Dna,ChartNoAxesCombined,CodeXml,TestTubes,Atom,Leaf,Landmark,ScanSearch,Activity,Search,Waypoints,ChartSpline,Droplets,Table2,FileText,Play,CircleHelp,Copy,Focus,ChartColumn,Layers,Check,Trash2,MousePointer2,Combine,Orbit,Network,CircleDot,Settings2,Eye}
export const icon=(s,d=19)=>createElement(kit[s],{width:d,height:d,'stroke-width':1.85,'aria-hidden':'true'}).outerHTML
export const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const main=$('main')
let t,mem={}
export function toast(s){clearTimeout(t);$('#notice').textContent=s;$('#notice').className='on';t=setTimeout(()=>$('#notice').className='',3300)}
export function dialog(title,html){let d=$('dialog');d.innerHTML=`<div class="row"><h2>${title}</h2><button class="square" aria-label="Close" id="shut">${icon('X')}</button></div>${html}`;$('#shut').onclick=()=>d.close();if(!d.open)d.showModal()}
export function read(k,def){try{return JSON.parse(localStorage.getItem('helix.lab.'+k))??def}catch{return mem[k]??def}}
export function write(k,v){mem[k]=v;try{localStorage.setItem('helix.lab.'+k,JSON.stringify(v));return true}catch{toast('Storage unavailable. Export before closing.');return false}}
export function save(title,body){let a=read('notes',[]);a.unshift({title,body,date:new Date().toLocaleString()});if(write('notes',a))toast('Saved to your notebook')}
export function download(data,name){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/plain'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
export const metric=(name,value)=>`<div class="metric"><small>${name}</small><strong>${value}</strong></div>`
export function ranges(defs,arr){return defs.map(([n,min,max,step=1,suf=''],j)=>`<label class="range">${n}<output>${arr[j]}${suf}</output><input aria-label="${n}" type="range" data-num="${j}" min="${min}" max="${max}" step="${step}" value="${arr[j]}"></label>`).join('')}
export function graph(sets,xlab,ylab,zero=true){
 let a=sets.flat(),x=a.map(r=>r[0]),y=a.map(r=>r[1]),x0=Math.min(...x),x1=Math.max(...x),y0=Math.min(zero?0:y[0],...y),y1=Math.max(...y);if(x1===x0)x1++;if(y1===y0)y1++
 let X=n=>52+(n-x0)/(x1-x0)*410,Y=n=>192-(n-y0)/(y1-y0)*156,fmt=v=>+v.toPrecision(3)
 return `<svg class="plot" viewBox="0 0 490 240" role="img" aria-label="${esc(ylab)} versus ${esc(xlab)}"><text x="10" y="18">${esc(ylab)}</text>${Array.from({length:5},(_,i)=>`<line x1="52" x2="462" y1="${192-i*39}" y2="${192-i*39}" stroke="#dce0ec"/><text text-anchor="end" x="47" y="${196-i*39}">${fmt(y0+(y1-y0)*i/4)}</text><text x="${52+i*102.5}" y="211" text-anchor="middle">${fmt(x0+(x1-x0)*i/4)}</text>`).join('')}${sets.map((s,i)=>`<g stroke="${['#6645e8','#00a28a','#e66649','#de57a1'][i%4]}" fill="white"><polyline stroke-linejoin="round" fill="none" stroke-width="3" points="${s.map(([u,v])=>X(u)+','+Y(v)).join(' ')}"/>${s.length<32?s.map(([u,v])=>`<circle cx="${X(u)}" cy="${Y(v)}" r="4" stroke-width="2"/>`).join(''):''}</g>`).join('')}<text x="254" y="234" text-anchor="middle">${esc(xlab)}</text></svg>`}
export const intro=(title,desc,back='',extra='')=>`${back?`<a class="back" href="#${back}">${icon('ArrowLeft',16)} ${{lab:'Lab floor',missions:'Missions',tools:'Analysis tools'}[back]}</a>`:''}<div class="row lead"><div><h1>${title}</h1><p>${desc}</p></div>${extra}</div>`
export const btn=(i,label,id,cls='')=>`<button id="${id}" class="${cls}">${icon(i)}${label}</button>`
export const boxSave=()=>`<div class="buttons">${btn('NotebookPen','Save result','save','soft')}${btn('RotateCcw','Reset','reset','outline')}</div>`
export const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))

