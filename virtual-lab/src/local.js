// Local room discovery for tabs using the same browser profile.
export function localRoom(name,owner,attach){
 if(!window.BroadcastChannel)return null
 const bus=new BroadcastChannel('helix-room-'+name),id=crypto.randomUUID(),peers=new Map()
 let closed=false,search,tick
 const post=(op,to,data)=>{if(!closed)bus.postMessage({op,to,data,from:id})}
 function open(other){
  let listeners={},l={open:true,last:Date.now(),on(k,f){listeners[k]=f},send(d){post('data',other,d)},event(k,d){listeners[k]?.(d)},close(){if(l.open){post('bye',other);l.open=false;peers.delete(other);l.event('close')}}}
  peers.set(other,l);attach(l);l.event('open')
 }
 bus.onmessage=({data:m})=>{
  if(!m||m.from===id||m.to&&m.to!==id)return
  if(owner&&m.op==='hello'&&!peers.has(m.from)){post('welcome',m.from);open(m.from);return}
  if(!owner&&m.op==='welcome'&&!peers.size){clearInterval(search);open(m.from);return}
  let p=peers.get(m.from);if(!p)return;p.last=Date.now()
  if(m.op==='data')p.event('data',m.data)
  if(m.op==='bye')p.close()
 }
 if(!owner){post('hello');search=setInterval(()=>post('hello'),150)}
 tick=setInterval(()=>{for(let [pid,l] of peers)if(Date.now()-l.last>90000)l.close();else post('ping',pid)},10000)
 return {close(){if(closed)return;clearInterval(search);clearInterval(tick);peers.forEach(l=>l.close());closed=true;bus.close()}}
}
