import {icon,$,all,main,intro,btn,dialog,read,write,save,download,esc,toast} from './ui'
import {names,mount} from './models'
import {bench,controls,fresh,wireView} from './bench'
import {game,missions,startMission,cards} from './missions'
import {catalog,tool,tools,stop} from './tools'
import {setup,panel,share,live} from './live'
let current,apply,s
let tabs=[['lab','Lab floor','Box'],['missions','Missions','FlaskConical'],['tools','Analysis tools','ChartNoAxesCombined'],['notes','Notebook','NotebookPen']]
$('header').innerHTML=`<div class="wrap"><a class="brand" href="#lab"><img src="icon.svg" width="37" height="37" alt="">Helix</a><nav>${tabs.map(([id,n,ic])=>`<a data-tab="${id}" href="#${id}">${icon(ic,18)}${n}</a>`).join('')}</nav>${btn('Users','Multiplayer','live','primary')}</div>`
$('#live').onclick=()=>panel()
let footer=document.createElement('footer');footer.innerHTML=`<a href="https://rishab-dev8091.github.io/">${icon('ArrowLeft',16)} Rishab Dev</a><button id="sources">Scientific notes & sources</button>`;document.body.append(footer)
$('#sources').onclick=()=>dialog('Scientific notes',`<p>Helix is an independent educational project by Rishab Dev. Instrument assemblies are schematic and experiments use illustrative data unless you enter your own. Modules have not been independently validated for clinical, laboratory or research decisions.</p><p>Models and their assumptions are described beside each result. For teaching, check the examples against these references.</p><div class="refs">${[
 ['OpenStax · DNA and biotechnology','https://openstax.org/books/biology-2e/pages/17-1-biotechnology'],
 ['NCBI · Genetic codes, table 1','https://www.ncbi.nlm.nih.gov/datasets/docs/v2/data-processing/taxonomy-processing/genetic-codes/'],
 ['IUPAC · Beer–Lambert law','https://goldbook.iupac.org/terms/view/B00626'],
 ['Thermo Fisher · UV quantification guide','https://tools.thermofisher.com/content/sfs/manuals/3091-NanoDrop-One-Help-UG-en.pdf'],
 ['Livak & Schmittgen · Relative expression','https://pubmed.ncbi.nlm.nih.gov/11846609/'],
 ['University of Wisconsin · Indicator ranges','https://www2.chem.wisc.edu/deptfiles/genchem/tables/IndicatorTable.htm'],
 ['USGS · Turbidity and water','https://www.usgs.gov/water-science-school/science/turbidity-and-water'],
 ['NIST · Statistical methods','https://www.itl.nist.gov/div898/handbook/'],
 ['Software credits and licenses','credits.txt']
 ].map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n} ${icon('ArrowUpRight',15)}</a>`).join('')}</div>`)
function about(){dialog('Explore the laboratory',`<p>Drag the bench to change the view. Select an instrument or choose one from the list. It opens into separate assemblies. Tap one for its function, or use the sliders to test a prediction.</p><p>Try a mission for guided practice. Save observations to your notebook or analyse example data in Tools. Notebook entries stay in this browser. Export a copy before clearing site data.</p><p>Use Multiplayer to invite friends to a shared bench or mission. Connections are optional.</p>${btn('BookOpen','Scientific notes & sources','guideSources','soft')}`);$('#guideSources').onclick=$('#sources').onclick}
function floor(){
 main.innerHTML=intro('Virtual laboratory','Select an instrument to take it apart and run a simulation.','',btn('CircleHelp','Quick guide','help','outline'))+`<div class="stage room"><div id="scene"></div><span class="drag">${icon('Move3d',17)} Drag to rotate</span>${controls()}</div>
 <div class="row sub"><h2>Instruments</h2>${btn('Layers','Browse missions','see','text')}</div><div class="inst">${names.map((n,i)=>`<a href="#bench-${i}"><img alt="" src="model${i}.webp"><span>${n}</span>${icon('ArrowUpRight',16)}</a>`).join('')}</div>
 <div class="row sub"><h2>Featured missions</h2><a href="#missions">All missions ${icon('ArrowRight',17)}</a></div>${cards(3)}`
 $('#see').onclick=()=>location.hash='missions';$('#help').onclick=about
 const ok=mount($('#scene'),-1,j=>location.hash='bench-'+j)
 if(!ok){$('.stage').classList.add('still');$('.drag').textContent='Choose an instrument below · 3D unavailable'}
 wireView()
}
function notes(){
 let entries=read('notes',[])
 main.innerHTML=intro('Research notebook','Notes are saved on this browser. Export a copy before clearing site data.','',entries.length?btn('Download','Export notes','export','outline'):'')+`<div class="split"><section class="panel"><h2>Observation</h2><form id="new"><label>Title<input id="title" required maxlength="100" placeholder="What are you exploring?"></label><label>Notes<textarea id="body" required maxlength="15000" placeholder="Prediction, observations and interpretation…"></textarea></label>${btn('Save','Save note','add','primary')}</form></section><section class="panel"><h2>Saved entries</h2>${entries.map((e,j)=>`<details><summary>${esc(e.title)}<small>${esc(e.date)}</small></summary><pre>${esc(e.body)}</pre><div class="buttons"><button data-del="${j}" class="outline">${icon('Trash2',16)}Delete</button></div></details>`).join('')||'<p>Save a result from a simulation, mission or analysis to see it here.</p>'}</section></div>`
 $('#new').onsubmit=e=>{e.preventDefault();save($('#title').value,$('#body').value);notes()}
 if($('#export'))$('#export').onclick=()=>download(entries.map(r=>r.title+'\n'+r.date+'\n'+r.body).join('\n\n———\n\n'),'Helix-notebook.txt')
 all('[data-del]').forEach(b=>b.onclick=()=>{dialog('Delete this entry?',btn('Trash2','Delete entry','confirm','primary'));$('#confirm').onclick=()=>{entries.splice(+b.dataset.del,1);write('notes',entries);$('dialog').close();notes()}})
}
let prevState
function render(page,remote){
 let [section,id]=page.split('-'),index=Number(id)
 if(!tabs.some(t=>t[0]===page)&&!(/^(bench-[0-5]|mission-[0-8]|tool-([0-9]|1[0-4]))$/.test(page)))return render('lab')
 stop();document.body.style.overflow='';window.scrollTo(0,0)
 current=page;apply=null
 let t={bench:'lab',mission:'missions',tool:'tools'}[section]||section
 all('nav a').forEach(a=>a.classList.toggle('active',a.dataset.tab===t))
 s=remote??(section==='bench'?fresh(index):section==='mission'?startMission():{})
 let publish=()=>share(current,s)
 if(page==='lab')floor()
 if(page==='notes')notes()
 if(page==='tools')catalog()
 if(section==='tool')tool(index)
 if(page==='missions')main.innerHTML=intro('Research missions','Explore each model, then solve three decisions using the case data.')+cards()
 if(section==='mission')apply=game(index,s,publish)
 if(section==='bench')apply=bench(index,s,publish)
 if(!remote)publish()
 document.title=($('h1')?.textContent||'Virtual laboratory')+' · Helix'
}
setup(({page,s:data})=>{
 if(['tools','notes'].includes(current)||current.startsWith('tool-')){prevState={page,s:data};return}
 if(current===page){Object.assign(s,data);apply?.()}else{history.replaceState(null,'','#'+page);render(page,data)}
})
function route(){
 const page=location.hash.slice(1)||'lab'
 if(page.startsWith('join-')){history.replaceState(null,'','#lab');render('lab');panel(page.slice(5));return}
 if(live()&&prevState&&page==='lab'){let p=prevState;prevState=null;history.replaceState(null,'','#'+p.page);render(p.page,p.s);return}
 prevState=null;render(page)
}
addEventListener('hashchange',route);addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.stage.wide'))$('[data-view=Maximize]').click()});route()

