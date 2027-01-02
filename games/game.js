
'use strict';
const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q))
const glyphs={
 book:'M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
 full:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',
 shrink:'M9 4v5H4m11-5v5h5M4 15h5v5m11-5h-5v5',
 sound:'M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6m3-9q5 6 0 12',
 mute:'M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5',
 arrow:'M3 12h17m-6-6 6 6-6 6',
 menu:'M4 6h16M4 12h16M4 18h16',close:'M6 6l12 12M6 18 18 6',
 map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zm7-3v15m6-12v15',
 idea:'M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9Zm1 3h4',
 check:'m4 12 5 5L20 6',lock:'M5 10h14v11H5Zm3 0V7a4 4 0 1 1 8 0v3m-4 4v3',
 talk:'M21 11a9 8 0 1 0-16 5l-1 5 5-2a9 8 0 0 0 12-8ZM8 11h.1m3.9 0h.1m3.9 0h.1',
 eye:'M2 12q10-15 20 0-10 15-20 0Zm13 0a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
 star:'M12 1q1 10 10 11-9 1-10 11Q11 13 2 12 11 11 12 1Z',
 lamp:'M2 13h20l-3 6H5Zm6 9h8M12 2c0 4-6 6 0 9 5 0 4-6 0-9Z',
 water:'M12 2C10 7 5 10 5 15a7 7 0 0 0 14 0c0-5-5-8-7-13ZM9 15q0 3 3 3',
 wick:'M9 3c6 3-4 7 2 10S18 6 21 10q2 3-3 5L9 21q-7 2-7-5c0-6 6-8 7-13ZM5 18l5-4m-6 1 4-4',
 oil:'M8 3h8l-1 4c1 4 5 4 5 9a6 6 0 0 1-6 5h-4a6 6 0 0 1-6-5c0-5 4-5 5-9Zm0 4h8M5 14h14M5 17h14',
 bell:'M4 17q2-2 2-7a6 6 0 0 1 12 0q0 5 2 7ZM10 20q2 3 4 0M12 2v2',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 pine:'M12 2 5 12h3l-5 6h18l-5-6h3ZM12 18v4',
 wave:'M2 8q2-3 5 0t5 0 5 0 5 0M2 13q2-3 5 0t5 0 5 0 5 0M2 18q2-3 5 0t5 0 5 0 5 0',
 mountain:'M1 19 9 5l4 7 3-5 7 12Zm5-8 3 2 3-2',
 lantern:'M5 9l7-5 7 5ZM7 9l1 10h8l1-10M6 20h12M12 4V2m0 14v-3',
 coin:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-9-4 4 4-4 4-4-4Z',
 flame:'M12 2C14 9 5 11 5 16a7 6 0 0 0 14 0c0-6-3-10-7-14ZM12 14q-5 6 0 7 4-1 0-7',
 reset:'M3 4v6h6m-6 0a9 9 0 1 1 1 7'
}
const icon=name=>`<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[name]}"/></svg>`
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
$('compass').innerHTML=`<svg viewBox="-54 -54 108 108" fill="none" stroke="#e8bd75"><circle r="43" fill="#151b20" stroke-width="1.6"/><circle r="39" stroke-width=".6"/><circle r="35" stroke-dasharray="1 3.58" stroke-width="3"/><circle r="26" stroke-width=".6"/>${Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45}) scale(${i%2 ? .62 : 1})"><path d="M0-49 8-8 0 0-8-8Z" fill="#2d2c26"/><path d="M0-49V0L-8-8Z" fill="#ffd990" stroke-width=".6"/></g>`).join('')}<circle r="8" fill="#17222a"/><circle r="4" fill="#ffd993"/></svg>`
const media=path=>'art/'+path, sceneFile=(g,n)=>media(`site${g}${n}.webp`)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const ctx=$('dust').getContext('2d')
let G=-1,s=null,scan=false,sound=false,theme=-1,oldTime=0
let effects
const music=new Audio()
music.loop=true
function refreshSound(){
 const id=Math.max(0,G)
 if(!sound||document.hidden){music.pause();if(effects){effects.close().catch(()=>{});effects=null}}
 else{
  if(theme!==id){music.src=media(`track${id}.mp3`);music.volume=id ? .42 : .64;theme=id}
  music.play().catch(()=>{if(sound&&!document.hidden&&music.paused){sound=false;refreshSound()}})
 }
 all('[data-do="sound"]').forEach(b=>{b.innerHTML=icon(sound?'sound':'mute');b.title=sound?'Mute sound':'Turn sound on';b.setAttribute('aria-label',b.title)})
}
document.addEventListener('visibilitychange',refreshSound)
if(!document.fullscreenEnabled)all('.full').forEach(b=>b.hidden=true)
document.addEventListener('fullscreenchange',()=>all('.full').forEach(b=>{b.innerHTML=icon(document.fullscreenElement?'shrink':'full');b.setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen')}))
const motes=Array.from({length:103},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
function particles(t){
 if(!motion.matches)requestAnimationFrame(particles)
 if(t-oldTime<32)return
 oldTime=t
 const w=innerWidth,h=innerHeight
 if(ctx.canvas.width!==w||ctx.canvas.height!==h){ctx.canvas.width=w;ctx.canvas.height=h}
 ctx.clearRect(0,0,w,h)
 if(motion.matches||$('dialog').open||scan)return
 const isStacked=$('lobby').offsetHeight>$('lobby').offsetWidth&&w<=760
 for(const [x,y,r,l] of motes){
  const px=x*w+13*Math.sin(y*34+t/3000),py=h*(1-(y+t*.000018*(.35+r))%1)
  let blue=G===1||G<0&&(isStacked?py>h*.5:px>w*.5)
  ctx.fillStyle=blue?'#b5fbff':'#ffb453'
  ctx.globalAlpha=Math.max(0,.3+Math.sin(t*.0016+l*50)*.32)*(G<0?1:.6)
  ctx.beginPath();ctx.arc(px,py,.45+r*1.5,0,7);ctx.fill()
 }
}
requestAnimationFrame(particles)
motion.addEventListener('change',()=>{if(!motion.matches)requestAnimationFrame(particles)})
refreshSound()


// Each row is a scene. Coordinates are percentages of the complete illustration.
const titles=['Kathmandu · 700 Years Ago','Forgotten Secrets of Nepal']
const paths=['#kathmandu','#secrets']
const worlds=[
 [
  ['Temple Square','A bell in the square beside a tiered temple and a flower seller.',[16,47,'Brass bell','bell','eye'],[55,51,'Temple steps','steps','eye'],[86,59,'Maya','maya','talk']],
  ['Potter’s Yard','A potter works at his wheel beside an open kiln.',[25,50,'Kiran','kiln','talk'],[78,48,'The kiln','fire','eye'],[80,78,'Clay lamps','bowls','eye']],
  ['Cloth Bazaar','A busy lane between marigolds and great rolls of dyed cloth.',[13,66,'Marigolds','flowers','eye'],[58,38,'Market bell','chime','eye'],[77,53,'Tara','cloth','talk']],
  ['The Hiti','A boy fills a copper jug in a stepped courtyard with three carved water spouts.',[17,60,'Nilu','nilu','talk'],[49,54,'Water spouts','water','eye'],[85,41,'Stone lions','lions','eye']]
 ],
 [
  ['High Bridge','A lantern shines at one end of a bridge leading to a remote monastery.',[23,38,'Lantern','lantern','lantern'],[52,61,'Broken crossing','bridge','eye'],[88,56,'Carved pillar','pillar','eye']],
  ['Whispering Pines','A hollow tree and a shrine mark the edges of a moonlit forest path.',[18,47,'Hollow tree','tree','eye'],[52,69,'Forest trail','trail','eye'],[80,57,'Stone cairn','tower','eye']],
  ['Mirror Cave','A blue underground pool, lamps, and three illuminated stone pillars.',[16,54,'Butter lamps','candles','eye'],[47,66,'The pool','pool','eye'],[72,43,'Standing stones','echo','eye']],
  ['The Archive','A great bronze disc seals a carved wooden door at the mountain archive.',[14,50,'Window','window','eye'],[53,49,'Bronze door','seal','eye'],[88,53,'Prayer wheels','wheels','eye']]
 ]]
const hiddenDay=[[43,67],[55,47],[34,30],[37,65]]
const hiddenNight=[[42,34],[60,33],[37,53],[28,65]]
const runes=['mountain','pine','wave','moon'],runeNames=['Peak','Pine','Water','Moon']
const finds=['A porter’s token','A thumbprint in clay','A brass needle','A copper fish']
const memories=['Two tiny baskets hang from a pole. Your father carried the first load of clay to this square on a pole just like it.','You know that crooked thumbprint. Your father signed every lamp that way, even when no one would see the base.','A hair of red cotton still clings to its eye. Your mother remembers stitching festival banners by the kiln as he worked.','A child scratched a wish on its belly. “Let the lamps float all the way home.” You recognise your own handwriting.']
const clues=['The ridge left its teeth on the sky between the lantern and the highest roof.','Mist caught its breath above the path, below and a little left of the moon.','In the dark passage, a blue glimmer floats just above the waterline.','A golden light stands guard to the left of the bronze door.']
const opening=['Tonight is the first procession since your father, the city’s lamp maker, died. At the foot of the temple, Maya cradles the fragments of his last lamp. A thousand wicks are waiting for its flame.','Three winters ago, your sister Luma left to map a valley that vanishes at sunrise. Tonight a lamp burns at the empty bridge. A scrap of her map flutters inside the glass.']
const key=g=>'talesNepal.save.v1.'+g
const fresh=()=>({at:0,met:false,unlocked:0,seen:[0],finds:[],notes:[],ending:'',hints:0})
let cache={},persistent=true,activeFocus=null
function read(g){
 if(cache[g])return cache[g]
 try{let a=JSON.parse(localStorage.getItem(key(g)));if(a&&worlds[g][a.at]&&Array.isArray(a.notes)&&Array.isArray(a.finds))return cache[g]=a}catch{persistent=false}
 return null
}
function save(){
 cache[G]=s
 try{localStorage.setItem(key(G),JSON.stringify(s))}catch{persistent=false}
}
function note(msg){if(!s.notes.includes(msg))s.notes.push(msg);save()}
const safe=str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const has=n=>s.finds.includes(n)
const el=$('dialog'), paper=$('paper')
function close(){
 if(el.open)el.close()
 if(activeFocus?.isConnected)activeFocus.focus({preventScroll:true})
 activeFocus=null
}
const btn=(label,act,classes='',extra='')=>`<button data-do="${act}" class="${classes}" ${extra}>${label}</button>`
const go=(label,act='close')=>btn(label+icon('arrow'),act,'primary')
function card(kicker,title,body,foot=go('Continue'),cls=''){
 if(!el.open)activeFocus=document.activeElement
 el.className=cls
 paper.innerHTML=`${btn(icon('close'),'close','cross','aria-label="Close"')}<small>${kicker}</small><h2 id="heading" tabindex="-1">${title}</h2>${body}${foot?`<div class="actions">${foot}</div>`:''}`
 if(!el.open)el.showModal()
 $('heading').focus({preventScroll:true});el.scrollTop=0
}
const tell=(who,title,copy,foot)=>card(who,title,`<p>${copy}</p>`,foot)
function guide(){
 card('Field guide','How to play',`<p>Follow the glowing markers to meet people, inspect objects and solve puzzles. Swipe sideways on narrow screens to look around.</p>
 <div class="rows">${[['map','Map','Travel between locations. Press M.'],['book','Journal','Read collected clues and review discoveries. Press J.'],['idea','Hint','Get a clue for your current objective. Press H.'],['lantern','Lantern','In the mountain game, take the lantern, then switch it on and tap the scenery to search.']].map(([i,l,d])=>`<div>${icon(i)}<p><b>${l}</b> · ${d}</p></div>`).join('')}</div>
 <p class="fine">${persistent?'Progress saves separately for each story in this browser when storage is available.':'This browser is blocking saves. Progress lasts until you leave the page.'} Esc closes a panel or opens the menu.</p>
 <p class="fine">Two works of historical fantasy set in Nepal. The characters, events and locations are imagined. A game collection by Rishab Dev.</p>`,go('Got it'))
}
function route(reset=false){
 close();scan=false
 G=paths.indexOf(location.hash)
 document.body.classList.toggle('dark',G===1)
 $('lobby').hidden=G>=0;$('play').hidden=G<0
 document.title=G<0?'Tales of Nepal · Rishab Dev':titles[G]+' · Tales of Nepal'
 refreshSound()
 if(G<0){
  s=null
  all('[data-adventure]').forEach((a,g)=>{const old=read(g);a.querySelector('b').textContent=old?.ending?'View ending':old?'Continue':'Play game';a.setAttribute('aria-label',a.textContent+' · '+titles[g])})
  return
 }
 const old=reset?null:read(G)
 s=old||fresh()
 render(true)
 if(!old){save();tell(G?'Forgotten Secrets of Nepal':'Kathmandu · c. 1327',G?'The missing mapmaker':'One flame for a thousand',opening[G],go(G?'Find Luma':'Enter the square','begin'))}
 else if(s.ending)finish(s.ending)
 else $('place').focus({preventScroll:true})
}
function goal(){
 if(s.ending)return 'Journey complete · Tap to view ending'
 if(!G){
  if(!s.met)return 'Talk to Maya in Temple Square'
  if(!s.water)return 'Bring five measures of water from the Hiti'
  if(!s.lamp)return 'Help Kiran at the potter’s wheel'
  if(!s.wick)return 'Visit Tara in the Cloth Bazaar for a wick'
  if(!s.oil)return 'Take the lamp and wick to Maya'
  if(!s.rang)return 'Ring the bell in Temple Square'
  return 'Light the first lamp on the temple steps'
 }
 if(!s.lantern)return 'Take the lantern at the bridge'
 if(s.at<s.unlocked)return 'Travel to '+worlds[1][s.unlocked][0]
 if(!has(s.at))return 'Use the lantern to find the hidden seal'
 return ['Repair the crossing','Rebuild the cairn','Wake the standing stones','Open the bronze door'][s.at]
}
function items(){
 return G?runes.map((r,i)=>[r,runeNames[i],has(i)]):[['water','Water',s.water],['lamp','Lamp',s.lamp],['wick','Wick',s.wick],['oil','Oil',s.oil]]
}
function render(travel=false){
 const n=s.at,row=worlds[G][n]
 $('place').textContent=row[0];$('zone').textContent=G?'The lost valley':'Kathmandu · 1327'
 if(travel){
  $('scene').src=sceneFile(G,n);$('scene').alt=row[1]
  $('play').style.setProperty('--vista',`url("${sceneFile(G,n)}")`)
  $('world').classList.remove('arrive');void $('world').offsetWidth;$('world').classList.add('arrive')
  centerScene()
 }
 $('spots').innerHTML=row.slice(2).map(([x,y,label,a,i])=>btn(`${icon(i)}<span>${label}</span>`,a,'spot'+(a===priority()?' hot':''),`style="left:${x}%;top:${y}%" aria-label="${label}"`)).join('')
 const [x,y]=(G?hiddenNight:hiddenDay)[n]
 $('relics').innerHTML=has(n)?'':btn(icon(G?runes[n]:'star'),'find','treasure',`style="left:${x}%;top:${y}%" aria-label="${G?'Hidden seal':'Keepsake'}"`)
 $('inventory').innerHTML=(G&&s.lantern?btn(icon('lantern')+`<span>${scan?'Put away':'Lantern'}</span>`,'search','torch',`aria-pressed="${scan}"`):'')+items().map(([id,l,ok])=>btn(icon(id),'journal','slot'+(ok?' held':''),`aria-label="${l}${ok?' collected':' missing'}" title="${l}"`)).join('')
 $('goal').classList.toggle('done',!!s.ending)
 $('goal').disabled=!s.ending
 $('goal').innerHTML=icon(scan?'lantern':'star')+'<span>'+(scan?'Search the scene · Tap near a glimmer':safe(goal()))+'</span>'
 $('world').classList.toggle('searching',scan)
 $('world').classList.toggle('lit',!!(s.rang&&n===0))
}
function priority(){
 if(G)return !s.lantern?'lantern':has(s.at)?['bridge','tower','echo','seal'][s.at]:''
 return !s.met?'maya':!s.lamp?s.water?'kiln':'water':!s.wick?'cloth':!s.oil?'maya':!s.rang?'bell':'steps'
}
function updateEdges(){
 const v=$('view')
 $('panLeft').hidden=v.scrollLeft<6
 $('panRight').hidden=v.scrollWidth-v.clientWidth-v.scrollLeft<6
}
$('view').addEventListener('scroll',updateEdges,{passive:true})
function centerScene(){
 const v=$('view'),w=$('world')
 w.style.width=Math.max(v.clientWidth,Math.round(v.clientHeight*1.44))+'px'
 const focus=worlds[G][s.at].slice(2).find(spot=>spot[3]===priority())
 v.scrollLeft=w.offsetWidth*(focus?focus[0]/100:.5)-v.clientWidth/2
 updateEdges()
}
addEventListener('resize',()=>{if(G>=0)centerScene()})
function travel(n){
 if(G&&n>s.unlocked)return
 s.at=n;scan=false
 if(!s.seen.includes(n))s.seen.push(n)
 close();save();render(true);$('place').focus({preventScroll:true})
}
function map(){
 card('Choose a destination',G?'The lost valley':'Kathmandu',`<div class="atlas">${worlds[G].map(([place],i)=>{
 const locked=G&&i>s.unlocked
 return btn(`<img src="${sceneFile(G,i)}" alt=""><strong>${place}</strong>${locked?icon('lock'):i===s.at?'<em>Here</em>':has(i)?icon('check'):''}`,'travel'+i,`${i===s.at?'current':''}`,locked?'disabled':'')
 }).join('')}</div><p class="fine">${G?'Solve each crossing to open the next location.':'Explore in any order. Each district hides a glinting keepsake.'}</p>`,btn('Back to scene','close','textlink'))
}
function journal(){
 card('Journal',G?'Luma’s trail':'The procession',`<p>${safe(goal())}</p>
 <div class="items">${items().map(([id,l,ok])=>`<div class="${ok?'held':''}">${icon(id)}${l}</div>`).join('')}</div>
 ${G?'':`<p class="fine">Family keepsakes · ${s.finds.length} of 4</p>`}
 <div class="notes">${s.notes.length?[...s.notes].reverse().map(t=>`<p>${safe(t)}</p>`).join(''):`<p>${opening[G]}</p>`}</div>`,btn('Map','map','textlink')+go('Return'))
}


// Kathmandu. The three errands can be followed independently.
function grant(flag,msg,who,title,next){
 s[flag]=true;note(msg);render();tell(who,title,msg,next)
}
const mapButton=()=>go('Open map','map')
function city(a){
 switch(a){
 case 'maya':
  if(s.lamp&&s.wick&&!s.oil){
   s.met=true
   return grant('oil','Maya fills your bowl with mustard oil. “The runners will wait for the bell. Start with the smallest beat count. Add one beat on each call.”','Maya · Temple Square','The last ingredient',go('Go to the bell','bell'))
  }
  if(s.oil)return tell('Maya','Nearly dusk',s.rang?'“To the steps! Don’t let the wind catch that little flame.”':'“Three calls, a longer one each time. Try the bell on the left.”')
  s.met=true;note('Maya needs a bowl from Kiran and a cotton wick from Tara. Bring both back to Temple Square for oil.');render()
  return tell('Maya · Flower seller','A promise in clay','“Your father taught Kiran to work clay. Ask him for a new bowl. He’ll need five measures of water from the Hiti. Tara can spin a wick in the bazaar. Bring both to me and I’ll pour the oil.”',mapButton())
 case 'steps':
  if(s.rang)return choice()
  return tell('Temple steps','A thousand empty lamps','The first row waits under the eaves. '+(s.oil?'Three calls of the bell will bring the runners here.':'A cloth covers the broken lamp. Maya has kept every piece.'))
 case 'nilu':
  note('Nilu remembers the Hiti call. Water answers with one beat.')
  return tell('Nilu · Water carrier','The copper jug','“My arms remember the weight even when my eyes get it wrong. Borrow my two jugs. No halfway pours, all right? The water carriers answer the first call of the bell, one beat.”',s.water?go('Thank Nilu'):go('Try the spouts','water'))
 case 'lions':
  return tell('The Hiti','The stone guardians','Two lions watch the stairs. The lower one has a smooth, shiny nose, just high enough for a child to reach on the climb out.')
 case 'water':
  if(s.water)return tell('The Hiti','Water measured','The five measures are accounted for. '+(s.lamp?'Kiran used them to soften the clay.':'Take them to Kiran in the Potter’s Yard.'),mapButton())
  return jugs()
 case 'kiln':
  if(s.lamp)return tell('Kiran · Potter','Fired clay','“Two beats for my kiln. Let me hear you ring them from right across the city.”',mapButton())
  if(!s.water)return tell('Kiran · Potter','A dry wheel','“The clay cracks before I can pinch a lip. Get five measures of water from the stone spouts. Nilu will lend you his jugs.”',mapButton())
  return pairs()
 case 'fire':
  return tell('Potter’s Yard','Inside the kiln','Ash and sparks lift from the fire. Someone has pressed two fingertips into every new brick. Even the kiln remembers the potters’ two beats.')
 case 'bowls':
  return tell('Potter’s Yard','The waiting lamps','The bowls are shallow, with a pinched lip to hold a wick. A single lamp with a deeper belly will carry the first flame.',go('Speak to Kiran','kiln'))
 case 'cloth':
  if(s.wick)return tell('Tara · Weaver','Threads of light','“The weavers wait for three beats. Make the last one loud!”',mapButton())
  return weave()
 case 'flowers':
  note('Beneath the market flowers, a chalk drawing shows the order of the calls. Water, clay, cloth.')
  return tell('Cloth Bazaar','Under the marigolds','You lift a fallen garland. Three marks are drawn in chalk beneath it. First a drop of water, then a clay bowl, then a coil of thread.')
 case 'chime':
  return tell('Cloth Bazaar','High above the awning','A little bell is tied into the fringe. Three tassels, three beats for the weavers. Across the street a girl practices counting on her fingers.')
 case 'bell':
  if(s.rang)return choice()
  if(!s.oil)return tell('Temple Square','A silent bell','The rope is tied back. Maya will loosen the knot when the lamp has a bowl, a wick and oil.',go('Talk to Maya','maya'))
  return ring()
 }
}
function exercise(title,copy,html,tip,after){
 card(G?'The lost valley':'Kathmandu',title,`<p>${copy}</p><div class="exercise">${html}</div><p id="feedback" role="status"></p><details><summary>Show a clue</summary><p>${tip}</p></details>`,btn(icon('reset')+' Reset','again','textlink')+btn('Leave puzzle','close','textlink'),'puzzle')
 paper.querySelector('[data-do="again"]').onclick=after
 paper.querySelector('details').ontoggle=e=>{if(e.target.open){s.hints++;save();e.target.scrollIntoView({block:'nearest'})}}
}
function feedback(msg){$('feedback').textContent=msg}
function jugs(){
 const v=[0,0],caps=[7,4],labels=['Large','Small']
 exercise('Five measures','Leave exactly five measures in the large jug. Fill, empty or pour until one jug runs out or the other is full.',`<div class="jugs">${caps.map((cap,i)=>`<div><div class="jar" style="height:${cap*12+25}px"><div></div><b></b></div>${['Fill','Pour into '+(i?'large':'small'),'Empty'].map((l,k)=>btn(l,'jug'+(i*3+k),'minor')).join('')}</div>`).join('')}</div>`,'Fill the small jug and pour it into the large one twice. One measure stays behind. Empty the large jug, pour that one into it and add another four.',jugs)
 function draw(){
  all('.jar').forEach((b,i)=>{b.firstChild.style.height=v[i]*100/caps[i]+'%';b.lastChild.textContent=v[i]+' / '+caps[i];b.setAttribute('aria-label',labels[i]+' jug '+v[i])})
  all('.jugs button').forEach((b,k)=>{const i=Math.floor(k/3),j=1-i,op=k%3
   b.disabled=op===0?v[i]===caps[i]:!v[i]||(op===1&&v[j]===caps[j])
   b.setAttribute('aria-label',labels[i]+' jug · '+b.textContent)
   b.onclick=()=>{
    if(op===0)v[i]=caps[i]
    if(op===1){const n=Math.min(v[i],caps[j]-v[j]);v[i]-=n;v[j]+=n}
    if(op===2)v[i]=0
    if(v[0]===5)return grant('water','Nilu ties the jug shut. “Five measures for Kiran. Remember the water carriers when you ring the bell. One beat for us.”','The Hiti · Water collected','Five measures',mapButton())
    draw()
   }
  })
 }
 draw()
}
function pairs(){
 let opened=-1,busy=false,done=0
 const tiles=['lamp','water','flame','star','mountain','moon']
 let faces=tiles.concat(tiles)
 for(let i=faces.length-1;i>=1;i--){const j=Math.floor(Math.random()*(i+1));[faces[i],faces[j]]=[faces[j],faces[i]]}
 exercise('The potter’s marks','Kiran needs six matching pairs of clay stamps. Turn over two at a time and remember their marks.',`<div class="tiles">${faces.map((f,i)=>btn(icon('coin'),'pair'+i,'tile',`aria-label="Clay stamp ${i+1}"`)).join('')}</div>`,'Work across one row at a time. After a mismatch you can turn the same stamp over again.',pairs)
 const cells=all('.tile')
 cells.forEach((b,i)=>b.onclick=()=>{
  if(busy||i===opened||b.disabled)return
  b.innerHTML=icon(faces[i]);b.setAttribute('aria-label',faces[i]);b.classList.add('turned')
  if(opened<0){opened=i;return}
  const a=cells[opened]
  if(faces[i]===faces[opened]){
   b.disabled=a.disabled=true;done++;feedback(`${done} of 6 pairs`)
   if(done===6)return grant('lamp','Kiran hands you a fired clay lamp. “Keep your thumb on the rim, just as he did. Two beats for the potters.”','Potter’s Yard · Lamp collected','A familiar shape',mapButton())
  }else{
   busy=true;setTimeout(()=>{for(const c of [a,b]){c.innerHTML=icon('coin');c.classList.remove('turned');c.setAttribute('aria-label','Clay stamp '+(cells.indexOf(c)+1))}busy=false},780)
  }
  opened=-1
 })
}
function weave(){
 const set=new Set(), pattern=[0,4,6,7]
 function flip(i){
  for(let j=0;j<9;j++)if(Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))<=1){if(set.has(j))set.delete(j);else set.add(j)}
 }
 pattern.forEach(flip)
 exercise('Tara’s loom','Untangle the cotton wick. Turn all nine knots gold. Each knot flips itself and the knots directly beside it, above and below.',`<div class="loom">${Array.from({length:9},(_,i)=>btn(icon('star'),'knot'+i,'knot',`aria-label="Knot ${i+1}"`)).join('')}</div>`,'Each move cancels if repeated. From reset, touch the top left, centre, bottom left and bottom middle knots in any order.',weave)
 const nodes=all('.knot')
 function draw(){nodes.forEach((b,i)=>b.setAttribute('aria-pressed',String(!set.has(i))))}
 nodes.forEach((b,i)=>b.onclick=()=>{
  flip(i);draw()
  if(!set.size)return grant('wick','Tara rolls the cotton between her palms. “A wick long enough to burn until dawn. Three beats for the weavers.”','Cloth Bazaar · Wick collected','The final thread',mapButton())
 })
 draw()
}
// A single inharmonic metal strike. All game music is in the two score files.
function strike(times){
 if(!sound||!window.AudioContext)return
 try{
  if(!effects)effects=new AudioContext()
  if(effects.state==='suspended')effects.resume().catch(()=>{})
  for(let hit=0;hit<times;hit++)for(const [hz,level] of [[315,.035],[637,.018],[857,.013],[1401,.009],[2164,.005]]){
   const t=effects.currentTime+hit*.26
   const wave=effects.createOscillator(),env=effects.createGain()
   wave.frequency.value=hz
   env.gain.setValueAtTime(.0001,t)
   env.gain.exponentialRampToValueAtTime(level,t+.006)
   env.gain.exponentialRampToValueAtTime(.0001,t+1.2)
   wave.connect(env);env.connect(effects.destination);wave.start(t);wave.stop(t+1.21)
  }
 }catch{}
}
function ring(){
 // Each beat count comes from the tradespeople, in the order recorded at the market.
 codePuzzle('Call the three guilds','Ring the calls for the water carriers, potters and weavers, in that order. Each button plays a whole call.',['1 beat','2 beats','3 beats'],['water','lamp','wick'],[0,1,2],'Nilu counts one beat, Kiran counts two, Tara counts three. Start with water.',()=>grant('rang','The water carriers set down their pots. Clay workers wipe their hands. Tara’s apprentices spill from the market. They make a path to the steps.','Temple Square','Three calls answered',go('Climb the steps','steps')),true)
}
function codePuzzle(title,copy,names,marks,target,tip,success,isBell=false){
 let sequence=[]
 const start=()=>codePuzzle(title,copy,names,marks,target,tip,success,isBell)
 exercise(title,copy,`<div class="sequence"></div><div class="keys">${names.map((l,i)=>btn(icon(isBell?'bell':marks[i])+l,'key'+i,'key')).join('')}</div>`,tip,start)
 const slots=paper.querySelector('.sequence')
 function show(){slots.innerHTML=target.map((_,i)=>`<span>${i>=sequence.length?'·':isBell?sequence[i]+1:icon(marks[sequence[i]])}</span>`).join('')}
 show()
 all('.key').forEach((b,i)=>b.onclick=()=>{
  if(sequence.length===target.length){sequence=[];feedback('')}
  if(isBell)strike(i+1)
  sequence.push(i);show()
  if(sequence.length===target.length){
   if(sequence.every((k,j)=>k===target[j]))return success()
   feedback(isBell?'No one moves. Try the three calls again.':'The light fades. Start another sequence.')
  }
 })
}


// Moonlight. The lantern can be focused by tapping or using a pointer.
// A keyboard player can Tab to a seal while searching.
function setBeam(x,y){
 const w=$('world')
 w.style.setProperty('--x',x+'%');w.style.setProperty('--y',y+'%')
 const [u,v]=hiddenNight[s.at]
 const d=Math.hypot((x-u)*w.offsetWidth/100,(y-v)*w.offsetHeight/100)
 w.classList.toggle('near',d<Math.max(82,w.offsetHeight*.16))
 return d
}
function toggleBeam(){
 scan=!scan;render()
 if(scan){
  const v=$('view')
  setBeam((v.scrollLeft+v.clientWidth/2)*100/$('world').offsetWidth,50)
 }
}
function sweep(e){
 if(!scan||G!==1||el.open)return
 const r=$('world').getBoundingClientRect()
 let d=setBeam((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)
 if(e.type==='click'&&d<Math.max(46,r.height*.072))discover()
}
$('world').addEventListener('pointermove',sweep)
$('world').addEventListener('click',e=>{if(!e.target.closest('button'))sweep(e)})
function discover(){
 const n=s.at
 if(has(n)||G&&!scan)return
 s.finds.push(n);scan=false
 if(G){
  let lines=['“I marked the peak so you could find me. The bridge is only broken on paper.”','“A pine can grow from a crack in bare stone. Move the cairn into the light for me.”','“The water is a mirror. Answer the stones with their own voices reversed.”','“Our mother told us a story every evening. Read it at the window. It is still the key.”']
  note(`${runeNames[n]} seal · ${lines[n]}`);render()
  return card('Luma’s inscription',runeNames[n]+' seal',`<div class="rune">${icon(runes[n])}</div><p>${lines[n]}</p>`,go(['Repair the crossing','Visit the cairn','Approach the stones','Read the window'][n],['bridge','tower','echo','window'][n]))
 }
 note(finds[n]+' · '+memories[n]);render()
 tell(`Family keepsake · ${s.finds.length} of 4`,finds[n],memories[n]+(s.finds.length===4?' The four memories suggest another way to start tonight’s procession.':''))
}
function mountains(a){
 const n=s.at
 if(a==='lantern'&&!s.lantern)return grant('lantern','Inside the lantern, a message from Luma. “I left a mark in each place. Lift the light and look between the lantern and the peaks.”','High Bridge · Lantern collected','Ink that catches light',go('Raise lantern','beginScan'))
 if(!s.lantern)return tell('High Bridge','A familiar flame','The old lantern burns in the wind. There’s a fold of paper trapped behind the glass.',go('Take the lantern','lantern'))
 switch(a){
 case 'pillar':case 'lantern':case 'tree':case 'candles':
  return tell('Luma’s trail',has(n)?'A seal remembered':'A line scratched in stone',has(n)?`You have the ${runeNames[n]} seal. Check your journal for Luma’s message.`:clues[n],has(n)?go('Journal','journal'):go('Raise lantern','beginScan'))
 case 'trail':return tell('A fork in the path','Three small footprints','Three circles are drawn on a flat stone, the last lit by a lamp. Larger stones must support the smaller ones.',go('Approach the cairn','tower'))
 case 'pool':return tell('Mirror Cave','Backwards in the water','In the reflection, the last stone to catch the light is the first to shine. Read the inscription from right to left.',go('Read the stones','echo'))
 case 'window':{
  const verse='“A pine leaned down to drink the water. A moon rose from the pool and came to rest on a peak.”'
  note('The story on the window · '+verse)
  return tell('The Archive','A bedtime story',verse+' The words are scratched into the sill in Luma’s handwriting.',has(3)?go('Try the door','seal'):go('Look around'))
 }
 case 'wheels':return tell('The Archive','A whisper on the wind','As the wheels turn, you hear your sister’s voice. “Four seals, in the order of the story. Look beside the window.”',go('Read the window','window'))
 }
 if(n<s.unlocked)return tell('Passage open','An unbroken trail','Your next unexplored passage is at '+worlds[1][s.unlocked][0]+'.',mapButton())
 if(!has(n))return tell('A missing seal','Light the way',clues[n],go('Raise lantern','beginScan'))
 if(a==='bridge')return fragments()
 if(a==='tower')return tower()
 if(a==='echo')return echoes()
 if(a==='seal')return codePuzzle('The bronze door','Press the four seals in the order they appear in the bedtime story at the window.',runeNames,runes,[1,2,3,0],'The pine drinks the water. The moon climbs to the peak. The full verse is at the window.',choice)
}
function unlock(n,msg){
 s.unlocked=Math.max(s.unlocked,n);note(msg);render()
 tell('Passage opened',worlds[1][n][0],msg,go('Travel onward','travel'+n))
}
function fragments(){
 const order=[4,0,6,5,1,8,7,2,3];let first=-1
 exercise('A torn crossing','Luma’s drawing has split into nine pieces. Choose any two to swap them. Rebuild the view from the bridge.',`<div class="fragments">${order.map((_,i)=>btn('','piece'+i,'piece',`aria-label="Piece ${i+1}"`)).join('')}</div>`,'The lamp is on the left, mountains are at the top and the bridge runs up the middle. From reset, swap positions 1–2, 2–5, 3–8, 4–9, 6–9, 7–8. Read positions across each row.',fragments)
 const nodes=all('.piece')
 function draw(){nodes.forEach((b,i)=>{const k=order[i];b.style.backgroundImage=`url("${sceneFile(1,0)}")`;b.style.backgroundPosition=`${(k%3)*50}% ${Math.floor(k/3)*50}%`;b.setAttribute('aria-pressed',String(first===i));b.setAttribute('aria-label',`Position ${i+1}, ${['lantern hook','snow peaks','monastery','lantern','distant bridge','pillar','rope','planks','flowers'][k]}`)})}
 nodes.forEach((b,i)=>b.onclick=()=>{
  if(first<0)first=i
  else{[order[first],order[i]]=[order[i],order[first]];first=-1}
  draw()
  if(order.every((x,j)=>x===j))unlock(1,'Under your feet, broken boards knit themselves back together. On the far bank a warm light burns inside a pine.')
 })
 draw()
}
function tower(){
 let stacks=[[3,2,1],[],[]],picked=-1,count=0
 exercise('Cairn of the pines','Move the stack from the tree to the shrine. Pick a pile, then a destination. Only the top stone moves. A larger stone can never rest on a smaller one.',`<div class="towers">${['Tree','Path','Shrine'].map((l,i)=>btn('<div></div>'+l,'pile'+i,'pile')).join('')}</div>`,'From reset, move Tree → Shrine, Tree → Path, Shrine → Path, Tree → Shrine, Path → Tree, Path → Shrine, Tree → Shrine.',tower)
 const nodes=all('.pile')
 function draw(){nodes.forEach((b,i)=>{b.firstChild.innerHTML=stacks[i].map(size=>`<span style="width:${size*25+20}%"></span>`).join('');b.setAttribute('aria-pressed',String(picked===i));b.setAttribute('aria-label',b.textContent+' · '+(stacks[i].join(', ')||'empty'))})}
 nodes.forEach((b,i)=>b.onclick=()=>{
  if(picked<0){
   if(!stacks[i].length)return feedback('Pick a pile with a stone.')
   picked=i;feedback('Choose where to set the stone.')
  }else{
   if(picked!==i){
    if(stacks[i].at(-1)<stacks[picked].at(-1))return feedback('That stone is too large. Choose another pile.')
    stacks[i].push(stacks[picked].pop());count++
   }
   picked=-1;feedback(count+' moves')
  }
  draw()
  if(stacks[2].length===3)unlock(2,'A beam of light slips through a gap beneath the shrine. Stone steps lead down to a lake inside the mountain.')
 })
 draw()
}
function echoes(){
 const order=Array.from({length:5},(_,i)=>i===0?0:i===4?2:Math.floor(Math.random()*3))
 const names=['Left','Centre','Right'],marks=['pine','mountain','moon']
 codePuzzle('Echoes in stone',`The runes above the lake glow in this order. Answer as a reflection would.<div class="inscription">${order.map(i=>icon(marks[i])).join('')}</div>`,names,marks,[...order].reverse(),'Read the five symbols from right to left, including repeats.',()=>unlock(3,'An answering light shimmers on the lake. The reflection becomes a staircase, and you follow it into the archive.'))
}


const endings={
 square:['A thousand windows','You light Maya’s wick first. The flame travels from bowl to bowl until every window in the square glows. When you turn around, Kiran is standing in your father’s old place, holding a lamp for you.'],
 lane:['The long way home','You turn away from the high steps and take the lamp down the narrow lanes. The families who cannot climb to the square see the light first. At the Hiti, Nilu sets a little clay boat afloat.'],
 family:['The maker’s mark','You place the four keepsakes beside the clay bowl. A thumbprint, a basket, a needle and a wish. Before you can strike a spark, your mother is beside you. Together you light a lamp for every hand that made the festival possible.'],
 valley:['The unmarked path','The moment you roll up the map, Luma steps out of the painted peaks. The two of you walk home by moonlight. On your next map, a small blank space marks a place where the lost can rest.'],
 open:['A road of light','Luma traces the path on a sheet of copper. By dawn it hangs at the foot of the bridge. Years later, when a storm swallows the ridge, a line of lanterns guides a group of strangers safely home.']
}
function choice(){
 const options=G?[['Leave the valley unmarked','valley'],['Mark a safe passage','open']]:[['Light the temple steps','square'],['Take the flame into the lanes','lane'],...(s.finds.length===4?[['Light the family lamp','family']]:[])]
 card('A final choice',G?'On the other side':'The first flame',`<p>${G?'Luma is alive. She has drawn a refuge where travellers can wait out the snow. “The map will bring people here,” she says. “Should we let them find it?”':'Maya shields the wick from the wind. “He always chose where the light would go first. Tonight, you choose.”'}</p><div class="choices">${options.map(([label,key])=>go(label,'end-'+key)).join('')}</div>`,!G&&s.finds.length!==4?btn('Look for the four keepsakes','close','textlink'):btn('Look around','close','textlink'))
}
function finish(id){
 if(!Object.hasOwn(endings,id))return
 s.ending=id;save();render()
 const [name,copy]=endings[id]
 card('Journey complete',name,`<div class="vista"><img alt="${G?'Siblings overlooking the valley at dawn':'A city aglow with festival lamps'}" src="${media('end'+G+'.webp')}"></div><p>${copy}</p><p class="fine">${s.seen.length} of 4 places visited · ${s.finds.length} of 4 ${G?'seals':'keepsakes'} found</p>`,btn('Choose another ending','rechoose','textlink')+go('Both games','home'),'finished')
}
function hint(){
 let msg
 if(G)msg=!s.lantern?'Look at the bright hanging lantern on the left of the bridge.':s.at<s.unlocked?'Open the map and follow the newly opened passage.':!has(s.at)?clues[s.at]+' Use Lantern at the bottom, then tap the glowing seal.':['Select the bridge planks and swap the torn pieces until the picture is complete.','Tap the shrine on the right to move its stones.','Tap the three stones. Read their signs in reverse order.','Read the story at the window on the left, then press the door.'][s.at]
 else msg=!s.met?'Look for the woman carrying marigolds on the right of Temple Square.':!s.water?'Open the map and go to the Hiti. Tap the middle spout and use the two jugs to measure five.':!s.lamp?'Tap Kiran on the left in the Potter’s Yard and find the matching stamps.':!s.wick?'Go to the Cloth Bazaar and speak to Tara. Turn all nine knots gold.':!s.oil?'Take your wick and lamp to Maya on the right of Temple Square.':!s.rang?'Ring one beat, then two, then three at the large bell on the left.':'Tap the centre of the temple steps. Collect one star in each area first for an extra ending.'
 s.hints++;save();tell('Field hint',goal(),msg,go('Keep exploring'))
}
function menu(){
 card('Tales of Nepal',titles[G],`<div class="choices">${go('Resume')}${btn('How to play','guide','minor')}${btn('Choose a game','home','minor')}${btn('Restart this story','restart','textlink')}</div><p class="fine">${persistent?'Progress saves on this browser.':'Saving is unavailable in this browser.'}</p>`,'')
}
function action(a){
 switch(a){
 case 'left':case 'right':
  $('view').scrollBy({left:(a==='left'?-1:1)*$('view').clientWidth*.64,behavior:motion.matches?'instant':'smooth'});return
 case 'close':close();return
 case 'guide':return guide()
 case 'sound':sound=!sound;refreshSound();return
 case 'full':if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen().catch(()=>{});return
 case 'begin':save();close();$('place').focus({preventScroll:true});return
 case 'menu':return menu()
 case 'home':location.hash='';return
 case 'hint':return hint()
 case 'restart':return tell('Restart','Start over?','This clears only the progress for this adventure on this browser.',btn('Cancel','menu','textlink')+go('Start over','resetStory'))
 case 'resetStory':delete cache[G];try{localStorage.removeItem(key(G))}catch{}return route(true)
 case 'ending':if(s.ending)finish(s.ending);return
 case 'rechoose':s.ending='';save();render();return choice()
 case 'journal':return journal()
 case 'map':return map()
 case 'find':return discover()
 case 'beginScan':close();if(!scan)toggleBeam();return
 case 'search':if(has(s.at)&&!scan)return tell('Lantern','This seal is yours','You have already found the '+runeNames[s.at]+' seal. '+goal()+'.');return toggleBeam()
 }
 if(/^travel[0-3]$/.test(a))return travel(Number(a.slice(-1)))
 if(a.startsWith('end-'))return finish(a.slice(4))
 if(G>=0)return G?mountains(a):city(a)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]')
 if(!b||b.disabled||!b.isConnected)return
 action(b.dataset.do)
})
el.addEventListener('cancel',e=>{e.preventDefault();close()})
el.addEventListener('click',e=>{if(e.target===el){let r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}})
document.addEventListener('keydown',e=>{
 if(el.open||G<0||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
 const k=e.key.toLowerCase(),a={m:'map',j:'journal',h:'hint',escape:scan?'search':'menu',l:G&&s.lantern?'search':null}[k]
 if(a){e.preventDefault();action(a)}
})
window.addEventListener('hashchange',()=>route())
route()

