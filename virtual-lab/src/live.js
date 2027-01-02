import {localRoom} from './local'
let local,probe
import Peer from 'peerjs'
import {icon,$,all,dialog,btn,toast,esc} from './ui'
import {defs} from './bench'
let peer,host=false,links=new Set(),count=0,room='',latest={page:'lab',s:{}},status='',receiver,auto,wait,scheduled,opened=false
const makeId=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>x.toString(16).padStart(2,'0')).join('')
export const live=()=>!!peer
function refresh(){let el=$('#live');if(el){el.innerHTML=icon('Users')+(peer?(count?'Room · '+count:'Connecting…'):'Multiplayer');el.classList.toggle('online',!!peer&&!!count)}
 if($('#roomStatus'))$('#roomStatus').textContent=status}
export function setup(cb){receiver=cb;refresh()}
function valid({page:p,s}){
 if(typeof p!=='string'||!s||typeof s!=='object')return
 if(['lab','missions'].includes(p))return {page:p,s:{}}
 if(/^bench-[0-5]$/.test(p)&&[0,1].includes(s.tab)&&Number.isInteger(s.part)&&s.part>=0&&s.part<([6,6,5,5,5,5][+p.at(-1)])&&typeof s.split==='boolean'&&Array.isArray(s.values)&&s.values.length===3&&defs[+p.at(-1)].every(([,a,b,d=1],j)=>{let v=s.values[j];return Number.isFinite(v)&&v>=a&&v<=b&&Math.abs(Math.round((v-a)/d)-(v-a)/d)<1e-6}))return {page:p,s:{tab:s.tab,split:s.split,part:s.part,values:s.values}}
 if(/^mission-[0-8]$/.test(p)&&[0,1,2,3].includes(s.q)&&Array.isArray(s.answers)&&[s.q,s.q+1].includes(s.answers.length)&&s.answers.length<=3&&s.answers.every(v=>[0,1,2].includes(v))&&Number.isInteger(s.level)&&s.level>=0&&s.level<=100)return {page:p,s:{q:s.q,answers:s.answers,level:s.level}}
}
function send(data,except){for(let l of links)if(l!==except&&l.open)l.send(data)}
function crowd(){count=links.size+1;status=count===1?'Waiting for a partner. Keep this tab open.':count+' people in this room, including you.';send({count});refresh()}
function leave(reason=''){clearTimeout(wait);clearTimeout(scheduled);let prev=peer;peer=null;links.clear();count=0;room='';host=false;status=reason;clearTimeout(probe);local?.close();local=null;prev?.destroy();refresh();if($('#roomStatus'))panel();if(reason)toast(reason)}
function connect(l,owner){
 l.on('open',()=>{
 if(owner!==peer)return l.close()
 if(links.size>=5){l.close();return}
 links.add(l)
 if(host){crowd();l.send(latest);toast('A partner joined.')}else{clearTimeout(wait);status='Connected';count=2;refresh();$('dialog').close();toast('Connected to shared lab.')}
 })
 let last=0
 l.on('data',msg=>{
 if(peer!==owner||!links.has(l)||!msg||typeof msg!=='object')return
 if(!host&&Number.isInteger(msg.count)&&msg.count>=1&&msg.count<=6){count=msg.count;status=count+' people in this room, including you.';refresh();return}
 if(typeof msg.cue==='number'&&['Look here','Ready','Try again','Great work!'][msg.cue]){if(Date.now()-last<650)return;last=Date.now();toast('Partner · '+['Look here','Ready','Try again','Great work!'][msg.cue]);if(host)send({cue:msg.cue},l);return}
 let data=valid(msg);if(!data)return
 clearTimeout(scheduled);latest=data;if(host)send(data,l);receiver(data)
 })
 function end(){if(peer!==owner)return;if(host){links.delete(l);crowd()}else leave('Room disconnected. Rejoin with the host link.')}
 l.on('close',end);l.on('error',end)
}
function start(enter){
 if(peer)return
 host=!enter;room=enter||makeId();status='Contacting PeerJS…'
 try{let p=peer=new Peer('helixrd1-'+(host?room:makeId()),PEER_CONFIG)
 panel();refresh();wait=setTimeout(()=>{if(peer===p)leave('Connection timed out. Check your network and room code.')},24000)
 p.on('open',()=>{if(p!==peer)return
 local=localRoom(room,host,l=>connect(l,p))
 if(host){clearTimeout(wait);crowd();if($('#roomStatus'))panel()}else{status='Joining host…';refresh();probe=setTimeout(()=>{if(peer!==p||links.size)return;local?.close();local=null;connect(p.connect('helixrd1-'+room,{reliable:true,serialization:'json'}),p)},550)}})
 p.on('connection',l=>{if(host&&p===peer&&links.size<5)connect(l,p);else l.close()})
 p.on('error',e=>{if(peer===p&&(!count||!host))leave(e.type==='peer-unavailable'?'Host unavailable. Check the code and ask the host to stay online.':'Connection failed. Check your network or try again.');else if(peer===p){status='Connection issue. Reopen the room if partners cannot join.';refresh()}})
 p.on('disconnected',()=>{if(p===peer){status='Signalling offline. Existing connections may continue.';refresh()}})
 }catch{leave('This browser cannot start WebRTC. Try a current browser over HTTPS.')}
}
export function share(page,s){let value=valid({page,s});if(!value)return
 latest=value;if(!peer)return
 clearTimeout(scheduled);scheduled=setTimeout(()=>send(latest),45)}
export function panel(code=''){
 let link=location.origin+location.pathname+'#join-'+room
 dialog('Shared laboratory',`<p id="roomStatus">${esc(status)}</p>${peer?`<h3>${host?'Your room':'Partner room'}</h3><input id="invite" aria-label="Invitation link" value="${esc(link)}" readonly><div class="buttons">${btn('Copy','Copy invite','copy','soft')}${btn('X',host?'End room':'Leave room','leave','outline')}</div><p>Share only with trusted partners. Up to six participants can change the same instrument or solve a mission together. The host must stay online. Last edit wins.</p><div class="buttons">${['Look here','Ready','Try again','Great work!'].map((v,j)=>`<button class="outline" data-cue="${j}">${v}</button>`).join('')}</div>`:`<p>Explore a shared instrument or solve a mission together. Everyone can change controls. Tools, code and notes stay separate.</p>${btn('Users','Create room','create','primary')}<hr><label>Invitation link or room code<input id="joinCode" placeholder="Paste an invite" value="${esc(code)}"></label>${btn('ArrowRight','Join room','join','soft')}`}<p class="fine">PeerJS Cloud connects devices. Tabs in one browser can also sync locally. Connection details, including network addresses, may be visible to peers and connection services. Join only people you trust. Some networks block connections.</p>`)
 if(peer){$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(link);$('#copy').textContent='Copied'}catch{$('#invite').select();$('#copy').textContent='Select and copy above'}}
 $('#leave').onclick=()=>leave()
 all('[data-cue]').forEach(b=>b.onclick=()=>{send({cue:+b.dataset.cue});$('dialog').close();toast(links.size?'Sent · '+b.textContent:'Waiting for a partner.')})
 }else{$('#create').onclick=()=>start('');$('#join').onclick=()=>{let v=$('#joinCode').value.trim().split('#join-').pop().toLowerCase();if(!/^[a-f0-9]{16}$/.test(v)){$('#roomStatus').textContent='Enter a 16-character code or the full invitation.';return}start(v)}}
}

