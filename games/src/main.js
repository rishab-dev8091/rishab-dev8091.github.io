import * as T from 'three'
import speechData from './speech.json'

'use strict';
const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q))
const glyphs={
 jump:'M12 18V4M5 11l7-7 7 7M5 21h14',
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

const pi=Math.PI,tau=2*pi,{sin,cos,atan2,min,max,abs,sqrt,hypot,floor,round,exp}=Math
const clamp=(n,a,b)=>max(a,min(b,n)),lerp=(a,b,t)=>a+(b-a)*t
let seed=502
const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
const rnd=(a,b)=>lerp(a,b,rand()),pick=a=>a[floor(rand()*a.length)]
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const night=location.hash==='#secrets',start3D=night||location.hash==='#kathmandu'
const neNum=n=>String(n).replace(/[0-9]/g,d=>'०१२३४५६७८९'[d])
const title=night?'नेपालका हराएका रहस्य':'काठमाडौं · ७०० वर्षअघि'
const touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0
const low=touch||innerWidth<740
const screen=$('world3d'),modal=$('dialog')
let scene,camera,renderer,sun,sky,player,light,lantern,speaker=null,mode='lobby',clock=0,prev=0,quality=1
let yaw=0,tilt=.105,velocity=V(),jumpY=0,grounded=true,step=0,lastStep=0,run=0,actionTime=0
let t0=0,toastEnd=0,near=null,quick=0,fade=0
const actors=[],solids=[],objects=[],motion=[],walkers=[],swings=[],beacons=[],crystals=[],wheels=[],fires=[],particles=[]
const keys={},stick={x:0,y:0},gameKey='nepal.journey.3.'+(night?'moon':'fire')
const fresh=()=>({stage:0,x:0,z:17,rings:[],loot:[],shrine:0,wheels:[0,2,1],miss:0,ending:'',yaw:0,slow:false})
let state=fresh(),canSave=true
function readSave(k=gameKey){try{const q=JSON.parse(localStorage.getItem(k));return q&&Number.isFinite(q.z)&&Number.isFinite(q.x)&&Number.isInteger(q.stage)&&Array.isArray(q.wheels)&&Array.isArray(q.loot)?q:null}catch{canSave=false;return null}}
function save(pos=true){
 if(pos&&player&&grounded&&!(night&&player.position.z< -40&&player.position.z> -55)){
 state.x=player.position.x;state.z=player.position.z;state.yaw=yaw
 }
 try{localStorage.setItem(gameKey,JSON.stringify(state))}catch{canSave=false}
}
function tell(msg,d=3){$('message').textContent=msg;toastEnd=clock+d;$('message').classList.add('on')}
const geom={},mats=new Map()
function material(c){
 if(c?.isMaterial)return c
 if(!mats.has(c))mats.set(c,new T.MeshLambertMaterial({color:c,flatShading:true}))
 return mats.get(c)
}
const basic=(color,options={})=>new T.MeshBasicMaterial({color,...options})
function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
function shape(parent,geo,c,x,y,z,w=1,h=1,d=1){
 const o=new T.Mesh(geo,material(c));o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o)
 o.castShadow=o.receiveShadow=!o.material.isMeshBasicMaterial;return o
}
const cube=new T.BoxGeometry(1,1,1),ball=new T.IcosahedronGeometry(1,1),rockGeo=new T.IcosahedronGeometry(1,0)
function box(g,c,x,y,z,w,h,d){return shape(g,cube,c,x,y,z,w,h,d)}
function oval(g,c,x,y,z,w,h=w,d=w){return shape(g,ball,c,x,y,z,w,h,d)}
function rock(g,c,x,y,z,w,h=w,d=w){return shape(g,rockGeo,c,x,y,z,w,h,d)}
function drum(g,c,x,y,z,rt,rb,h,n=12){
 let k=n+'-'+round(rt/rb*100)
 return shape(g,geom[k]??=new T.CylinderGeometry(rt/rb,1,1,n),c,x,y,z,rb,h,rb)
}
function rod(g,c,a,b,r,n=7){
 const dir=b.clone().sub(a),p=b.clone().add(a).multiplyScalar(.5)
 const o=drum(g,c,p.x,p.y,p.z,r,r,dir.length(),n)
 o.quaternion.setFromUnitVectors(V(0,1),dir.normalize());return o
}
function obstacle(x,z,w,d,h=8){solids.push({x,z,w:w/2,d:d/2,h})}
function squeeze(root){
 root.updateMatrixWorld(true)
 const bins=new Map(),white=material(0xffffff)
 root.traverse(o=>{
  if(!o.isMesh)return
  let m=o.material,useColor=!m.map&&m.isMeshLambertMaterial&&!m.transparent&&!m.vertexColors
  if(useColor)m=white
  let key=o.geometry.id+'_'+m.id
  if(!bins.has(key))bins.set(key,{geo:o.geometry,m,items:[],useColor})
  bins.get(key).items.push(o)
 })
 for(let {geo,m,items,useColor} of bins.values()){
  const a=new T.InstancedMesh(geo,m,items.length)
  items.forEach((o,i)=>{a.setMatrixAt(i,o.matrixWorld);if(useColor)a.setColorAt(i,o.material.color)})
  a.receiveShadow=items[0].receiveShadow;a.castShadow=items[0].castShadow;scene.add(a)
 }
 scene.remove(root)
}
function painted(size,draw,repeat=1){
 const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,repeat);t.anisotropy=4;return t
}
function masonry(brick=false){
 return painted(512,(c,s)=>{
  c.fillStyle=brick?'#693528':'#90776a';c.fillRect(0,0,s,s)
  let h=brick?32:64,w=h*2
  for(let y=0;y<s;y+=h)for(let x=(y/h%2)*w/2-w;x<s;x+=w){
   let l=rnd(-8,7)
   c.fillStyle=brick?'hsl('+rnd(10,22)+',45%,'+(44+l)+'%)':'hsl('+rnd(16,32)+',29%,'+(64+l)+'%)'
   c.fillRect(x+1,y+1,w-2,h-2);c.fillStyle='#fff3';c.fillRect(x+2,y+1,w-4,2);c.fillStyle='#220d092e';c.fillRect(x+1,y+h-4,w-2,3)
  }
  for(let i=0;i<35000;i++){c.fillStyle=rand()<.5?'#ffedc31a':'#33160316';c.fillRect(rand()*s,rand()*s,rand()*6,rand()*3)}
 },brick?2:9)
}
let brick,groundMat,amber,amber2,ice,glowTex,shadowMat,base,arch,treeBase
function halo(g,x,y,z,color,size){
 const a=new T.Sprite(new T.SpriteMaterial({map:glowTex,color,blending:T.AdditiveBlending,transparent:true,opacity:.75,depthWrite:false}))
 a.position.set(x,y,z);a.scale.set(size,size,1);g.add(a);return a
}
function init(){
 renderer=new T.WebGLRenderer({canvas:screen,antialias:!low,alpha:false,powerPreference:'high-performance'})
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 scene=new T.Scene();camera=new T.PerspectiveCamera(57,1,.058,250)
 scene.fog=new T.FogExp2(night?0x567ba0:0xffcea2,night?.026:.019)
 scene.add(new T.HemisphereLight(night?0xb4dcff:0xfff4ed,night?0x516385:0xffcec0,night?1.21:1.52))
 sun=new T.DirectionalLight(night?0xbcdeff:0xffdfac,night?1.42:2.22)
 sun.castShadow=true;sun.shadow.mapSize.setScalar(low?768:1536)
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;sun.userData.center=999
 Object.assign(sun.shadow.camera,{near:1,far:122,left:-34,right:34,bottom:-34,top:34})
 sun.shadow.normalBias=.034;sun.shadow.bias=-.00022
 scene.add(sun,sun.target)
 brick=new T.MeshLambertMaterial({map:masonry(true)})
 groundMat=new T.MeshLambertMaterial({map:masonry()})
 amber=basic(0xffbc48);amber2=basic(0xfff2ad);ice=basic(0x8ef7ff)
 glowTex=painted(128,c=>{const gr=c.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'white');gr.addColorStop(.17,'#ffffff9c');gr.addColorStop(.52,'#ffffff2d');gr.addColorStop(1,'#ffffff00');c.fillStyle=gr;c.fillRect(0,0,128,128)})
 shadowMat=basic(0x160e1a,{map:glowTex,transparent:true,depthWrite:false,opacity:.91})
 base=group(scene);arch=group(scene);treeBase=group(scene)
 skyWorld()
 if(night)valley();else city()
 squeeze(base);squeeze(arch);squeeze(treeBase)
 player=person(0,0,'rishab',night?0x214467:0xa62f23,true)
 light=new T.PointLight(0xff9736,night?3:.45,5,1.25);scene.add(light)
 lantern=makeLamp(player.arms[1].lower,0,-.46,.13,.7)
 player.position.set(state.x,ground(state.x,state.z),state.z);yaw=state.yaw;player.rotation.y=pi+yaw
 updateQuest();resize();follow(1,true)
}


function skyWorld(){
 const pano=new T.TextureLoader().load('art/ridge'+(+night)+'.webp')
 pano.colorSpace=T.SRGBColorSpace
 // Mirror at the rear meridian, blending into the high sky and valley mist.
 sky=new T.Mesh(new T.SphereGeometry(165,48,24),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{plate:{value:pano},span:{value:night?1.56:2.08},bias:{value:night?.352:.193},haze:{value:new T.Color(night?0x385775:0xf4b990)},zenith:{value:new T.Color(night?0x050e28:0x548cb4)}},
  vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 dir;uniform sampler2D plate;uniform float span,bias;uniform vec3 haze,zenith;
   void main(){vec3 q=normalize(dir);float u=atan(q.x,-q.z)/span+.5;float v=asin(q.y)*2./span+bias;
   float x=1.-abs(mod(u,2.)-1.);
   vec3 color=texture2D(plate,vec2(x,clamp(v,.002,.998))).rgb;
   color=mix(haze,color,smoothstep(.0,.22,v));color=mix(color,zenith,smoothstep(.86,1.02,v));
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
  }`}))
 sky.renderOrder=-10;scene.add(sky)
 const dots=new T.BufferGeometry(),pos=[]
 for(let i=0;i<450;i++)pos.push(rnd(-22,22),rand()*11,rnd(-24,24))
 dots.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 const d=new T.Points(dots,new T.PointsMaterial({map:glowTex,size:night?.117:.088,color:night?0xc5f7ff:0xffed91,opacity:.82,transparent:true,depthWrite:false}))
 scene.add(d);particles.push(d)
}
const wood=0x542929,timber=0x371b1b,brass=0xe39a37,gold=0xffc95a,hair=0x221821,boot=0x37232a
function makeLamp(g,x,y,z,s=1){
 const obj=group(g,x,y,z);obj.scale.setScalar(s)
 drum(obj,amber2,0,0,0,.135,.135,.29,8)
 for(let side of [-1,1])drum(obj,timber,0,.168*side,0,.174,.174,.055,8)
 for(let x of [-.09,.09])rod(obj,wood,V(x,.18,0),V(0,.32,0),.014)
 halo(obj,0,0,0,0xffb12a,1.32);return obj
}
const cloths=[0xc43723,0xe8a129,0x388685,0x56629b,0x934562,0xefe5cb]
function person(x,z,id,c,hero=false){
 const p=group(scene,x,0,z),body=group(p,0,.85,0),woman=['maya','luma','tara'].includes(id),old=id==='dawa',skin=old?0xb97146:woman?0xd99264:0xbf7953
 p.eyes=[];p.brows=[]
 const cap=id==='kiran'||old
 const pants=hero?0x262437:woman?c:0xded2ae
 const waist=group(body),head=group(body,0,.86,0),arms=[],legs=[]
 p.label=id;p.body=body;p.head=head;p.arms=arms;p.legs=legs;p.offset=rnd(0,6)
 const shadow=shape(scene,new T.PlaneGeometry(1.8,1.36),shadowMat,x,.018,z);shadow.rotation.x=-pi/2;shadow.castShadow=false;p.shadow=shadow
 drum(body,c,0,.35,0,.281,.212,.56,9).scale.z*=.72
 drum(body,c,0,.006,0,.216,woman?.351:.286,woman?.49:.335,10).scale.z*=.76
 drum(body,hero?0x573125:0x9e2524,0,.145,0,.24,.244,.115).scale.z*=.77
 box(body,brass,0,.143,.191,.126,.074,.023)
 box(body,0x79472b,-.234,.061,.077,.12,.18,.204)
 drum(body,skin,0,.68,0,.1,.11,.2)
 const accent=hero?(night?0x8f2634:0xf7ad36):gold
 drum(body,accent,0,.63,0,.19,.295,.106,10).scale.z*=.81
 for(let i of [-1,1]){
  const limb=group(body,i*.125,-.005,0),knee=group(limb,0,-.39,0)
  drum(limb,pants,0,-.196,0,.125,.1,.39,8);oval(limb,pants,0,-.34,0,.104,.117,.109)
  drum(knee,pants,0,-.14,0,.1,.07,.29,8)
  drum(knee,boot,0,-.29,0,.093,.081,.203,8)
  drum(knee,0x99552f,0,-.215,0,.098,.098,.045,8)
  oval(knee,boot,0,-.38,.05,.094,.081,.16)
  legs.push({limb,knee})
  const upper=group(body,i*.277,.541,0),lower=group(upper,0,-.301,0)
  oval(upper,c,0,-.026,0,.113,.138,.122)
  drum(upper,c,0,-.16,0,.113,.084,.31,8)
  drum(lower,c,0,-.105,0,.087,.071,.254,8)
  drum(lower,accent,0,-.197,0,.078,.078,.05,8)
  oval(lower,skin,0,-.295,0,.069,.096,.078)
  arms.push({upper,lower});upper.rotation.z=.115*i
 }
 oval(head,skin,0,0,0,.215,.265,.205)
 oval(head,hair,0,.126,-.042,.237,.203,.225)
 oval(head,hair,0,.041,-.11,.212,.229,.146)
 oval(head,hair,-.115,.16,.097,.13,.07,.098).rotation.z=.38
 for(let i of [-1,1]){
  oval(head,skin,i*.205,-.02,0,.05,.064,.046)
  if(woman)oval(head,gold,i*.216,-.085,.021,.02,.036,.022)
  let eye=group(head,i*.083,.003,.186)
  eye.rotation.y=i*.34;p.eyes.push(eye)
  oval(eye,0x422427,0,0,0,.026,.031,.014)
  oval(eye,0x170f18,0,.002,.007,.021,.026,.011)
  oval(eye,0xfff7e1,-.007,.011,.016,.006)
  const brow=box(head,hair,i*.084,.055,.18,.072,.015,.019)
  brow.rotation.z=i*.06;p.brows.push(brow)
 }
 oval(head,0xaf603e,0,-.04,.196,.03,.042,.034)
 p.lips=oval(head,0x591f22,0,-.112,.184,.05,.008,.012)
 p.teeth=oval(head,0xffebd3,0,-.11,.193,.04,.006,.005)
 if(cap){
  drum(head,old?0x83302b:0xddd5c1,0,.277,-.028,.168,.25,.19,9).rotation.z=.1
  drum(head,old?brass:0xad3227,0,.211,-.028,.237,.24,.034,9)
  oval(head,old?0xb9ada3:hair,0,-.186,-.009,.186,.133,.164)
  for(let i of [-1,1])oval(head,old?0xd8c9b3:hair,.054*i,-.081,.183,.068,.027,.022).rotation.z=-i*.2
 }else if(hero){
  // Rishab's short, swept hair and copper tika.
  for(let n=0;n<6;n++)oval(head,hair,-.164+n*.06,.19+.044*sin(n*.75),.058,.086,.093,.125).rotation.z=-.35
  oval(head,0xbe2e20,0,.107,.175,.016,.031,.013)
  for(const side of [-1,1])oval(head,hair,.182*side,.052,.004,.046,.087,.084)
 }else{
  oval(head,hair,0,.289,-.125,.139,.143,.14)
  drum(head,accent,0,.233,-.099,.139,.129,.043)
 }
 if(woman){
  oval(head,0xc21721,0,.095,.187,.019)
  for(let i=0;i<5;i++)oval(head,hair,0,.02-i*.108,-.206,.097-i*.007,.107,.094)
  drum(waist,c,0,-.29,0,.317,.39,.64,11).scale.z*=.85
  drum(waist,gold,0,-.567,0,.392,.397,.059,11).scale.z*=.85
 }
 if(hero){
  // A jointed cloak, with contrasting embroidered edging.
  p.cape=[];let last=group(body,0,.58,-.172)
  for(let i=0;i<6;i++){
   let seg=group(last,0,i?-.151:0,0),w=.5+i*.041
   box(seg,night?0x244469:0xb12119,0,-.073,-.025,w,.164,.057)
   for(let side of [-1,1])box(seg,brass,side*(w/2-.038),-.073,-.061,.022,.163,.013)
   if(i===5)box(seg,brass,0,-.116,-.061,w,.027,.013)
   if(i===2){
    const badge=painted(128,c=>{
     c.fillStyle='#ffdf99';c.font='bold 73px Georgia, serif';c.textAlign='center';c.fillText('RD',64,88)
    })
    const crest=shape(seg,new T.PlaneGeometry(.32,.32),basic(0xffffff,{map:badge,transparent:true,depthWrite:false}),0,-.065,-.076)
    crest.rotation.y=pi
   }
   p.cape.push(seg);last=seg
  }
  const belt=box(body,0x754328,0,.37,.183,.071,.598,.039);belt.rotation.z=-.69
 }
 p.traverse(o=>o.castShadow=false);actors.push(p);return p
}
function animatePerson(a,t,stride,amp,fast,air=false){
 const talking=a===speaker,breath=sin(t*2.45+a.offset),hero=a===player
 a.body.position.y=.85+.01*breath+amp*(.5-.5*cos(stride*2))*(fast?.092:.041)
 a.body.rotation.x=amp*(fast?.22:.07);a.body.rotation.y=sin(stride)*amp*.095
 a.head.rotation.x=-a.body.rotation.x*.68+breath*.026+(talking?sin(t*6)*.047:0)
 a.head.rotation.y=sin(t*.8+a.offset)*.088
 const opening=talking?mouth:0
 a.lips.scale.y=.007+.024*opening
 a.lips.scale.x=.045+.011*opening+.007*opening*cos((ac?.currentTime||t)*18)
 a.teeth.visible=opening>.32;a.teeth.position.y=-.111+.012*opening;a.teeth.scale.x=a.lips.scale.x*.67
 const blink=(t+a.offset)%3.84
 for(let i=0;i<2;i++){
  a.eyes[i].scale.y=blink<.15?max(.03,abs(blink-.075)*13):1
  a.brows[i].position.y=.055+(talking?.006*opening+.003*sin(t*4):.001*breath)
 }
 for(let i=0;i<2;i++){
  const swing=stride+i*pi,l=a.legs[i],arm=a.arms[i],m=cos(swing)
  l.limb.rotation.x=air?i?.57:-.84:amp*(-m*(fast?.84:.52)-.16)
  l.knee.rotation.x=air?.85:amp*(.19+(fast?1.14:.62)*max(0,-sin(swing)))
  arm.upper.rotation.x=air?-.68:amp*m*(fast?.76:.47)+.052*breath
  arm.lower.rotation.x=-.18-amp*(fast?.87:.225)
  if(talking&&i===0){arm.upper.rotation.x=-.52+sin(t*4)*.15;arm.lower.rotation.x=-.89}
  if(hero&&i===1&&lantern.visible){arm.upper.rotation.x=-.34+amp*m*.16;arm.lower.rotation.x=-.94;lantern.rotation.x=-arm.upper.rotation.x-arm.lower.rotation.x-a.body.rotation.x}
 }
 if(a.cape)a.cape.forEach((c,i)=>{c.rotation.x=(i===0?.33+amp*.47:.02)+.069*sin(t*4-i*.82)+amp*.04*sin(stride-i);c.rotation.z=(.01+amp*.02)*cos(t*3-i*.48)})
 a.shadow.position.set(a.position.x,ground(a.position.x,a.position.z)+.025,a.position.z)
}


const tiles=0x332832,red=0xad3021,sand=0xc0865c,slate=0x454656
function roof(g,y,w,h){
 // Three bands flare toward the tips of each of the four eaves.
 for(let i=0;i<4;i++){
  const face=group(g,0,y,0);face.rotation.y=i*pi/2
  let half=w/2
  for(let j=0;j<3;j++){
   let a=[1,.89,.66,.29][j],b=[.89,.66,.29][j],lo=[0,.03,.33][j]*h,hi=[.03,.33,1][j]*h
   const geoKey='roof'+j
   if(!geom[geoKey]){
    let v=[-a,lo/h,a,a,lo/h,a,b,hi/h,b,-b,hi/h,b]
    const r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(v,3));r.setIndex([0,1,2,2,3,0]);r.computeVertexNormals();geom[geoKey]=r
   }
   shape(face,geom[geoKey],tiles,0,0,0,half,h,half)
   for(let k=-8;k<=8;k++)rod(face,k%8?0x493943:0xad7440,V(k*a*half/8,lo+.025,a*half),V(k*b*half/8,hi+.025,b*half),.032)
  }
  box(face,timber,0,-.081,half-.12,w,.19,.25)
  box(face,brass,0,-.048,half,w,.047,.049)
  for(let k=-8;k<8;k++)box(face,wood,(k+.5)*w/16,-.158,half-.29,.115,.146,.55)
  rod(face,brass,V(half*.81,.095,half*.81),V(half*1.04,.37,half*1.04),.055)
  oval(face,gold,half*1.04,.408,half*1.04,.089)
 }
 box(g,wood,0,y-.12,0,w*.935,.108,w*.935)
}
function windowFrame(g,x,y,z,w,h,lit){
 box(g,timber,x,y,z,w+.16,h+.16,.132)
 box(g,lit?amber:0x1f1921,x,y,z+.083,w,h,.049)
 for(let k=-2;k<=2;k++)box(g,wood,x+k*w/5,y,z+.145,.061,h,.09)
 for(let k of [-1,1]){
  box(g,wood,x,y+k*h*.54,z+.106,w+.41,.128,.29)
  box(g,sand,x,y+k*h*.28,z+.142,w,.05,.06)
 }
}
function pagoda(x,z,levels=3,scale=1,detail=true){
 let g=group(arch,x,0,z);g.scale.setScalar(scale)
 for(let k=0;k<4;k++)box(g,k%2?slate:0x877067,0,.161+.296*k,0,9.5-k*.6,.306,9.5-k*.6)
 let y=1.2
 for(let i=0;i<levels;i++){
  const w=6.5-i*1.55,h=i?2.15:3.28
  box(g,brick,0,y+h/2,0,w,h,w)
  for(let r=0;r<4;r++){
   const face=group(g,0,y,0);face.rotation.y=r*pi/2
   for(let k=-2;k<=2;k++){
    const px=k*w/4
    box(face,i?timber:red,px,h/2,w/2+.136,.211,h,.242)
    for(let t of [.19,h-.26])box(face,brass,px,t,w/2+.142,.267,.1,.294)
    rod(face,wood,V(px,h-1.38,w/2+.12),V(px,h,w/2+1.41),.115)
    if(detail&&k!==2)windowFrame(face,px+w/8,h*.56,w/2,w/5.7,h*.58,night)
   }
   box(face,red,0,h-.15,w/2+.21,w,.27,.14)
   box(face,gold,0,h-.076,w/2+.296,w,.061,.053)
  }
  roof(g,y+h,w+4,1.63);y+=h+1.15
 }
 for(let i=0;i<5;i++)drum(g,i%2?gold:brass,0,y+.28+i*.26,0,.72-i*.14,.83-i*.14,.31)
 drum(g,gold,0,y+2,0,.014,.194,1.3);oval(g,gold,0,y+2.65,0,.119)
}
function house(x,z,theta){
 const g=group(arch,x,0,z);g.rotation.y=theta
 let w=7.6,h=pick([6.3,7.2,8.6])
 box(g,brick,0,h/2,0,w,h,6)
 for(let y of [.12,h*.425,h-.22]){
  box(g,timber,0,y,3,w,.18,.58);box(g,sand,0,y+.15,3,w,.073,.65)
 }
 for(let dx of [-3.62,-1.12,1.12,3.62])box(g,wood,dx,h*.5,3,.16,h,.22)
 box(g,wood,0,1.29,3,1.96,2.58,.2)
 for(let i=-3;i<=3;i++)box(g,timber,i*.24,1.27,3.11,.05,2.55,.06)
 for(let k=-1;k<=1;k++)windowFrame(g,2.35*k,h*.7,3,1.64,1.62,rand()<.27)
 for(let dx of [-2.47,2.47])windowFrame(g,dx,1.64,3,1.54,1.15,false)
 for(let i of [-1,1])box(g,tiles,0,h+.54,1.818*i,8.05,.23,4.24).rotation.x=i*.37
 box(g,wood,0,h+1.35,0,8.21,.18,.21)
}
function flags(a,b,sag=1,fest=false){
 let count=floor(a.distanceTo(b)/.54),prev=a
 const cloth=[0x3263a2,0xe4d9b3,0xad291d,0x287461,0xffb62c]
 for(let i=1;i<=count;i++){
  const t=i/count,p=a.clone().lerp(b,t);p.y-=sag*4*t*(1-t)
  rod(arch,timber,p,prev,.017)
  if(fest){for(let j=0;j<4;j++){const q=p.clone().lerp(prev,j/4);rock(arch,j===1?0xe35319:0xf49717,q.x,q.y,q.z,.115)}}
  if(!fest||i%4===0){
   let g=group(scene,p.x,p.y-.015,p.z);g.rotation.y=-atan2(b.z-a.z,b.x-a.x)
   let f=box(g,fest?red:cloth[i%5],0,-.3,0,.43,.61,.023)
   f.castShadow=false;swings.push(g)
  }
  prev=p
 }
}
function tree(x,z,h,pine=false){
 const g=group(treeBase,x,0,z);g.scale.setScalar(h)
 drum(g,0x4c3230,0,.25,0,.027,.057,.57,7)
 if(pine){
  for(let i=0;i<4;i++){
   let r=.247-i*.04,y=.405+i*.15
   drum(g,i%2?0x1f4943:0x193d3e,0,y,0,.006,r,.39,8)
   drum(g,0x99b6c4,0,y+.079,0,.006,r*.68,.264,8)
  }
 }else for(let i=0;i<9;i++){
  let a=i*2.4,r=i*.03,y=rnd(.59,.92)-r*.42
  rod(g,wood,V(0,.33,0),V(r*cos(a),y,r*sin(a)),.016)
  rock(g,pick([0x647933,0x98a53d,0x879535,0x486032]),r*cos(a),y,r*sin(a),.23,.219,.222)
 }
}
function post(x,z,s=1){
 drum(base,timber,x,1.31*s,z,.067,.107,2.62*s,7)
 box(base,brass,x,2.6*s,z,.51,.12,.51)
 box(base,amber2,x,2.91*s,z,.388,.56,.388)
 box(base,wood,x,3.26*s,z,.64,.114,.64)
 drum(base,tiles,x,3.468*s,z,0,.5,.35,4).rotation.y=pi/4
 halo(scene,x,2.91*s,z,0xffab3e,1.84)
 obstacle(x,z,.31,.31,3.7*s)
}
function brazier(x,z,blue=false){
 const g=group(scene,x,0,z)
 drum(g,slate,0,.18,0,.23,.37,.36,8);drum(g,wood,0,.68,0,.11,.19,.87,8)
 drum(g,brass,0,1.14,0,.39,.16,.32,9);drum(g,timber,0,1.3,0,.42,.39,.07,9)
 const flame=group(g,0,1.31,0)
 for(let i=-1;i<=1;i++)rock(flame,blue?ice:i?amber:amber2,i*.102,i?.142:.25,0,.125,i?.231:.33,.125).rotation.z=-i*.3
 halo(flame,0,.24,0,blue?0x37c9ff:0xff8509,2.63);fires.push(flame);obstacle(x,z,.42,.42,1.58)
 return flame
}
const stands=[[15,-10],[-14,-13],[-12,13]],bowls=[[-7,11],[7,11],[7,-3],[-7,-3]]
function stall(x,z,r,c=red){
 let g=group(arch,x,0,z);g.rotation.y=r
 for(let k of [-1,1])for(let j of [-1,1])box(g,wood,2.04*k,1.58,j,.113,3.18,.113)
 box(g,c,0,3.04,0,4.68,.14,2.86).rotation.x=.16
 for(let i=-5;i<6;i++){
  box(g,c,i*.42,2.69,1.396,.403,.34,.077)
  box(g,brass,i*.42,2.54,1.396,.403,.047,.085)
  if(i%2===0)box(g,0xfada9d,i*.42,2.732,1.45,.109,.109,.045).rotation.z=pi/4
 }
 box(g,timber,0,.48,0,4,.967,1.784);box(g,wood,0,.97,0,4.4,.11,2.04)
 for(let k=-3;k<=3;k++){
  const color=pick(cloths)
  drum(g,color,k*.54,1.204,.04,.194,.194,1.3).rotation.x=pi/2
  drum(g,brass,k*.54,1.204,.58,.199,.199,.072).rotation.x=pi/2
 }
 obstacle(x,z,4.38,2.45,3.25)
}
let maya,kiran,dawa,luma,bell,gate,pond,helper,jet,festival,gateLift=0
const stash=[],braz=[],sprays=[]
function prize(x,z,type,i){
 const g=group(scene,x,1.3,z)
 if(type==='wick'){drum(g,0xfff3d2,0,0,0,.087,.088,.54,8);drum(g,red,0,0,0,.103,.103,.231,8)}
 else{drum(g,gold,0,0,0,.236,.236,.068,10).rotation.x=pi/2;box(g,amber2,0,0,0,.185,.185,.076).rotation.z=.785}
 halo(g,0,0,0,0xffb436,1.43);stash.push({g,x,z,type,i})
}
const bead=new T.Matrix4()
function flowingWater(t){
 for(let k=0;k<6;k++){
  const a=k*tau/6
  for(let n=0;n<13;n++){
   let j=(n+t*12.4)%13/13,r=.56+1.4*j
   bead.makeScale(.068,.069+.056*j,.068)
   bead.setPosition(-14+r*sin(a),2.065+j*.34-j*j*1.71,4+r*cos(a))
   jet.setMatrixAt(k*13+n,bead)
  }
 }
 jet.instanceMatrix.needsUpdate=true
 festival.visible=state.stage>=6
 if(festival.visible){
  for(let i=0;i<108;i++){
   let side=i%2?1:-1,z=-4.3+floor(i%54/2)*.874,x=side*(i<54?3.75:8.32)
   bead.makeScale(.068,.104+.024*sin(9*t+i),.068);bead.setPosition(x,.093,z)
   festival.setMatrixAt(i,bead)
  }
  festival.instanceMatrix.needsUpdate=true
 }
}
function coins(coords){coords.forEach(([x,z],i)=>prize(x,z,'coin',i))}
function city(){
 box(base,groundMat,0,-.14,0,48,.28,48)
 for(let i=-3;i<=3;i++){
  house(i*7.69,-26,0);house(i*7.69,26,pi)
  for(let j of [-1,1])house(j*26,i*7.69,-j*pi/2)
 }
 pagoda(0,-11);obstacle(0,-11,9.46,9.46,12)
 for(let k of [-1,1]){
  pagoda(15*k,-31,3,.9,false)
  tree(k*10,-8,7.89);obstacle(k*10,-8,1,1)
  for(let z of [18,5,-17]){tree(19*k,z,7.2);obstacle(19*k,z,.86,.86)}
  for(let z of [12,-4])post(k*4.4,z)
  flags(V(k*22,6,2),V(k*4.4,3.58,-4),1,true)
  flags(V(k*22,6,15),V(k*4.4,3.58,12),1,true)
  flags(V(k*21,7.5,-17),V(k*4,7,-11),1.7,true)
  for(let i=0;i<9;i++)drum(base,0x9b412a,5.6*k,.25,-14+i*.9,.29,.38,.52,9)
 }
 for(let z of [-19,-1,19])flags(V(-22,8,z),V(22,8,z),1.54,true)
 stands.forEach(([x,z],i)=>{stall(x,z,0);prize(x,z+2.1,'wick',i)})
 stall(13,14,pi,0xc78d37);stall(-4,-20,0,0x226a72)
 const f=group(base,-14,0,4)
 drum(f,slate,0,.31,0,2.41,2.52,.62,12);drum(f,0xb9ac8a,0,.624,0,2.472,2.472,.16)
 drum(f,0x48b5bc,0,.71,0,2.271,2.271,.035)
 drum(f,slate,0,1.5,0,.594,.725,1.74,8);drum(f,brass,0,2.4,0,.615,.853,.268)
 oval(f,gold,0,2.776,0,.31)
 jet=new T.InstancedMesh(ball,material(0x83e0e3),78);jet.frustumCulled=false;scene.add(jet)
 festival=new T.InstancedMesh(ball,amber2,108);festival.frustumCulled=false;scene.add(festival)
 obstacle(-14,4,4.22,4.22,2.44)
 for(let x of [12,14,16,18])for(let z of [0,1.1]){
  drum(base,0xa94521,x,.315,z,.411,.248,.63);drum(base,0xba572d,x,.766,z,.25,.411,.287)
  drum(base,0xf2a56c,x,.94,z,.288,.288,.09);drum(base,timber,x,.99,z,.2,.2,.012)
 }
 obstacle(15,.5,7,2,1.15)
 drum(base,brick,19,1,-1,1.7,2.2,2.3);drum(base,brick,19,2.74,-1,.48,1.844,1.3);obstacle(19,-1,4,4,4)
 const beam=group(arch,0,0,-5)
 for(let i of [-1,1])drum(beam,red,i*1.45,1.85,0,.157,.183,3.74)
 box(beam,wood,0,3.63,0,3.714,.24,.36);obstacle(0,-5,3.21,.4,3.73)
 bell=group(scene,0,3.58,-5)
 drum(bell,brass,0,-.936,0,.423,.663,1.26,16);drum(bell,gold,0,-1.48,0,.74,.77,.168,16)
 for(let y of [-.44,-.66,-1.18])drum(bell,gold,0,y,0,.415-y*.21,.415-y*.21,.047)
 rod(bell,timber,V(),V(0,-1.78,0),.065);oval(bell,brass,0,-1.864,0,.153)
 bowls.forEach(([x,z])=>braz.push(brazier(x,z)))
 maya=person(1,10,'maya',0xb02633);kiran=person(15,3.4,'kiran',0xe3ad6e)
 for(let i=0;i<7;i++){
  let a=person(0,0,i%2?'tara':'porter',pick(cloths));a.scale.setScalar(rnd(.83,1))
  walkers.push([a,[-19,-14,-8,0,10,16,19][i],i%2===0?19:-18,rand()*6])
 }
 coins([[-18,18],[19,8],[-8,-16],[7,-18],[-18,-5]])
}


const shrines=[[-9,-18],[8,-22],[-4,-31]],runeNames=['सूर्य','हिमाल','चन्द्रमा']
const stones=[[0,-41.5],[-.6,-44.3],[.4,-47.1],[.6,-49.9],[0,-52.7]]
const wheelPos=[[-6,-64],[6,-70],[-5,-76]]
function bridgeY(z){return z<=8&&z>=-10?-.98*cos((z+1)*pi/18):0}
function ground(x,z){return night?bridgeY(z):0}
function glyphArt(n){
 const t=painted(128,(ctx,s)=>{
  ctx.fillStyle='#142539';ctx.fillRect(0,0,s,s)
  ctx.strokeStyle=ctx.fillStyle=['#ffca4e','#77f6ce','#a5e8ff'][n];ctx.lineWidth=5;ctx.beginPath();ctx.arc(64,64,58,0,tau);ctx.stroke()
  ctx.beginPath()
  if(n===0){
   ctx.arc(64,64,24,0,tau);ctx.fill()
   for(let j=0;j<8;j++){let a=j*pi/4;ctx.moveTo(64+34*sin(a),64+34*cos(a));ctx.lineTo(64+46*sin(a),64+46*cos(a))}
  }else if(n===1){
   ctx.moveTo(19,90);ctx.lineTo(54,32);ctx.lineTo(73,61);ctx.lineTo(83,45);ctx.lineTo(110,90);ctx.closePath()
  }else{ctx.arc(64,64,39,0,tau);ctx.fill();ctx.fillStyle='#142539';ctx.beginPath();ctx.arc(79,52,35,0,tau);ctx.fill();return}
  ctx.stroke()
 })
 return basic(0xffffff,{map:t})
}
let icons3=[],lock,shrineLights=[],caveCues=[false,false,false]
function emblem(g,n,x,y,z,r){
 const f=shape(g,new T.CircleGeometry(r,24),icons3[n],x,y,z)
 drum(g,brass,x,y,z-.13,r*1.1,r*1.1,.224,24).rotation.x=pi/2
 return f
}
function valley(){
 icons3=[0,1,2].map(glyphArt)
 const snowy=0xb6cace,cliff=0x3f5064
 for(let [x,z,w,d] of [[0,15,26,14],[0,-25,34,30],[0,-73,32,36]]){
  box(base,cliff,x,-6.35,z,w,12,d);box(base,snowy,x,-.233,z,w,.466,d)
  for(let i=0;i<70;i++){
   const xx=rnd(-w*.5,w*.5),zz=z+rnd(-d*.5,d*.5)
   rock(base,pick([0x92aab9,0xd9dcd8,0x7997a5]),xx,.006,zz,rnd(.3,1.54),.021,rnd(.2,.87))
  }
  for(let s of [-1,1])for(let i=0;i<13;i++){
   const xx=s*(w/2-rnd(.26,2.88)),zz=z+rnd(-d/2,d/2)
   tree(xx,zz,rnd(5.27,12.1),true);rock(base,cliff,xx,.08,zz,1.24,rnd(.7,1.81),1.16)
  }
 }
 for(let s of [-1,1]){
  for(let i=0;i<49;i++){
   let z=rnd(-104,37),x=s*rnd(21,44)
   const h=rnd(2,14)
   rock(treeBase,0x2d3c53,x,-6,z,10,h+6,12)
   tree(x,h-2.3,z,rnd(5,15),true)
  }
  for(let z of [8,-10]){
   box(base,wood,1.79*s,2,z,.224,4,.224);drum(base,gold,1.79*s,4,z,.123,.23,.319)
   makeLamp(scene,1.79*s,3.32,z+.28,1.33)
  }
  for(let j=0;j<38;j++){
   const z=8-j*18/38,d=18/38
   if(s===1){const plank=box(base,pick([0x87563e,0x865941,0x6e4837]),0,bridgeY(z-d*.5)-.098,z-d*.5,3.47,.184,d-.028);plank.rotation.x=atan2(bridgeY(z-d)-bridgeY(z),d)}
   for(let y of [.32,1.07])rod(base,0xc8aa82,V(s*1.58,bridgeY(z)+y,z),V(s*1.58,bridgeY(z-d)+y,z-d),.043)
   if(j%3===0)box(base,wood,s*1.58,bridgeY(z)+.542,z,.096,1.17,.097)
  }
  flags(V(1.78*s,3.8,8),V(1.78*s,3.8,-10),2.85)
  for(let z of [18,-12,-28,-59,-79])post(4*s,z,.85)
  for(let [x,z] of [[6,14],[5,-16],[10,-27],[7,-35],[10,-68],[8,-79]]){
   tree(s*x,z,rnd(4,8),true);obstacle(s*x,z,.8,.8)
  }
 }
 for(let j=0;j<6;j++){
  let g=group(arch,0,0,-37-3.97*j)
  for(let s of [-1,1]){
   rock(g,pick([0x19243a,0x2e4052,0x263e4a]),s*7,2,0,3.61,6.32,4)
   for(let i=0;i<7;i++)drum(g,i%2?0x366889:0x366977,rnd(3.2,5.1)*s,rnd(-.62,.43),rnd(-2,2),.006,.32,rnd(1,3),5).rotation.z=rnd(-.4,.4)
  }
  rock(g,0x27384b,0,7.79,0,9.8,2.75,4)
  for(let i=0;i<7;i++)drum(g,0x476074,rnd(-4.6,4.6),5.75,rnd(-1.93,1.93),rnd(.24,.63),.012,rnd(1.2,3.1),6)
 }
 pond=box(scene,0x137694,0,-.69,-47.5,17,.55,16)
 helper=box(scene,0x7a908b,0,-.09,-47.5,3,.17,15.38)
 for(let [x,z] of stones){
  drum(base,slate,x,-.54,z,1.07,1.17,1,9);drum(base,0x8ba4a6,x,-.055,z,1.051,1.107,.11,9)
  for(let i of [-1,1]){oval(base,ice,1.82*i,-.238,z,.068,.38,.068);halo(scene,i*1.82,.215,z,0x08e9ff,1.66)}
 }
 for(let i=0;i<80;i++)sprays.push(rock(scene,ice,rnd(-4,4),-.403,rnd(-55,-40),rnd(.05,.4),.011,.023))
 gate=group(scene,0,0,-37)
 for(let i=-5;i<=5;i++)box(gate,wood,.73*i,2.3,0,.712,4.6,.27)
 for(let y of [1,3.42])box(gate,brass,0,y,.16,8.3,.13,.1)
 for(let i=0;i<3;i++){
  emblem(gate,i,(i-1)*1.48,2.2,.39,.51)
  const [x,z]=shrines[i],g=group(arch,x,0,z)
  for(let k=0;k<4;k++)box(g,slate,0,.221+k*.447,0,1.53-.22*k,.432,1.53-.22*k)
  box(g,red,0,2.05,0,1.43,.758,1.03);roof(g,2.55,2.6,.77)
  emblem(g,i,0,1.75,.91,.53);obstacle(x,z,1.87,1.84,3.34)
  shrineLights.push(brazier(x+1.42,z))
  const [a,b]=wheelPos[i],o=group(scene,a,0,b)
  drum(o,slate,0,.541,0,.421,.79,1.082)
  drum(o,brass,0,1.812,0,.755,.755,1.54,20)
  for(let h of [.99,2.58])drum(o,gold,0,h,0,.841,.841,.13,20)
  const mark=emblem(o,0,0,1.81,.894,.574)
  wheels.push(mark);obstacle(a,b,1.51,1.51,2.81)
 }
 pagoda(0,-88,3,1.07);obstacle(0,-88,11,11,11)
 flags(V(-9,5,-79),V(9,5,-79),1);flags(V(-10,6,-17),V(10,6,-17),1.3)
 for(let s of [-1,1]){brazier(s*2.55,-81,true);brazier(s*2.47,-38.5,true)}
 dawa=person(-1.36,11,'dawa',0x99482a);luma=person(0,-81,'luma',0x8b2638)
 coins([[7,17],[-11,-24],[10,-32],[9,-62],[-10,-71]])
}


// Audio. Decode the dialogue banks once. Subtitles, mouth shapes and camera cuts
// use the same playback clock as the corresponding sample range.
const music=new Audio(`art/panche${+night}.mp3`)
music.loop=true
let mute=false,ac,master,wind,mix,noise,spoken,sayList=[],sayNext,startSec=0,duration=1,mouth=0,activeLine=null,partner=null
const voices={}
function initSound(){
 if(!ac){
  try{
   ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.connect(ac.destination)
   try{
    mix=ac.createGain()
    ac.createMediaElementSource(music).connect(mix).connect(master)
   }catch{mix=null}
   noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate)
   let samples=noise.getChannelData(0)
   for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
   const n=ac.createBufferSource();n.buffer=noise;n.loop=true
   const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=night?445:930
   wind=ac.createGain();wind.gain.value=.028;n.connect(fl).connect(wind).connect(master);n.start()
   for(const name of night?['dawa','rishab','luma']:['maya','rishab','kiran']){
    voices[name]=fetch('art/ne-'+name+'.mp3').then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).catch(()=>null)
   }
  }catch{ac=null}
 }
 if(ac?.state==='suspended')ac.resume().catch(()=>{})
 syncAudio()
}
function syncAudio(){
 const silent=mute||document.hidden||mode==='menu'||!start3D
 if(master)master.gain.value=silent?0:.76
 const volume=mode==='talk'?.064:night?.30:.36
 if(mix)mix.gain.setTargetAtTime(volume,ac.currentTime,.14)
 else music.volume=volume
 if(silent)music.pause();else if(music.paused)music.play().catch(()=>{})
 all('[data-do="sound"]').forEach(b=>{b.innerHTML=icon(mute?'mute':'sound');b.title=mute?'आवाज खोल्नुहोस्':'आवाज बन्द गर्नुहोस्';b.setAttribute('aria-label',b.title)})
}
function effect(type){
 if(!ac||mute)return
 const foot=type==='foot'||type==='land',water=type==='water'
 function hit(hz,volume,life,delay=0,noisy=false){
  const w=noisy?ac.createBufferSource():ac.createOscillator(),e=ac.createGain(),t=ac.currentTime+delay
  if(noisy){w.buffer=noise;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=hz;w.connect(f).connect(e)}
  else{w.frequency.value=hz;w.connect(e)}
  e.connect(master);e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(volume,t+.006);e.gain.exponentialRampToValueAtTime(.0001,t+life)
  w.start(t);w.stop(t+life+.02)
 }
 if(foot){
  const z=player.position.z,onBridge=night&&z<8&&z> -10
  hit(onBridge?340:night?1250:620,type==='land'?.78:.41,.23,0,true)
  hit(onBridge?148:90+Math.random()*23,.053,.128)
  hit(onBridge?530:2800,.06,.15,.04,true)
 }else if(water){hit(1940,.31,1.08,0,true);hit(820,.27,.68,.076,true)}
 else if(type==='bell'){[162,325,436,655,843,1094].forEach((h,i)=>hit(h,.12/(i+1),5.1-i*.31))}
 else if(type==='fail')hit(230,.59,.7,0,true)
 else if(type==='jump')hit(710,.196,.243,0,true)
 else{hit(843,.065,.8);hit(1691,.029,.53);hit(2524,.01,.7);hit(1200,.126,.17,0,true)}
}
function stopSpeech(){
 typing++
 if(spoken){try{spoken.stop()}catch{}spoken=null}
 mouth=0;activeLine=null
}
let typing=0
function talk(actor,ids,next){
 resetInput();mode='talk';partner=actor;sayList=ids.split(' ');sayNext=next
 $('speech').hidden=false;$('field').classList.add('talking');$('tips').hidden=true
 initSound();line()
}
async function line(replay=false){
 stopSpeech()
 if(!replay)activeKey=sayList.shift()
 const token=typing
 if(!activeKey){
  $('speech').hidden=true;$('field').classList.remove('talking');mode='play';speaker=null;partner=null
  syncAudio();sayNext?.();updateQuest();save();return
 }
 let row=speechData[activeKey], [id,words,offset,len]=row
 speaker=id==='rishab'?player:partner
 $('speaker').textContent=({rishab:'ऋषभ देव',maya:'माया',kiran:'किरण',luma:'लुमा',dawa:'दावा'})[id]+(id==='luma'&&!partner?' · प्रतिध्वनि':'')
 $('words').textContent=words;$('progress').style.transform='scaleX(0)'
 if(partner){
  const a=atan2(player.position.x-partner.position.x,player.position.z-partner.position.z)
  partner.rotation.y=a;player.rotation.y=pi+a
 }
 if(speaker)follow(1,true)
 let buf=await Promise.race([voices[id]||null,new Promise(r=>setTimeout(()=>r(null),2400))])
 if(typing!==token)return
 duration=len;activeLine=row;startSec=ac?.currentTime||0;fallbackTime=clock
 if(buf&&ac&&ac.state==='running'){
  spoken=ac.createBufferSource();spoken.buffer=buf;spoken.connect(master);spoken.start(startSec,offset,len)
 }else if(!mute)tell('आवाज उपलब्ध भएन। संवाद पढ्नुहोस्।',2)
}
let activeKey,fallbackTime=0
function conversation(){
 if(!activeLine)return
 const t=spoken?ac.currentTime-startSec:clock-fallbackTime
 mouth=(parseInt(activeLine[4][floor(t*30)]||'0',16)||0)/15
 $('progress').style.transform=`scaleX(${min(1,t/duration)})`
 if(t>duration+.225)line()
}
function objective(){
 if(state.ending)return 'यात्रा पूरा भयो · घुम्नुहोस्'
 const i=state.stage
 if(!night)return ['मायासँग कुरा गर्नुहोस्','धारामा पानी भर्नुहोस्','किरणलाई पानी दिनुहोस्',`कपासका बत्ती बटुल्नुहोस् · ${state.rings.length}/3`,'मायाकहाँ फर्कनुहोस्',`बत्ती बाल्नुहोस् · ${state.rings.length}/4`,'मन्दिरको घण्टी बजाउनुहोस्'][i]
 return ['दावासँग कुरा गर्नुहोस्','झोलुङ्गे पुल तर्नुहोस्',`${runeNames[state.shrine]}को थानमा बत्ती बाल्नुहोस् · ${state.shrine}/3`,'ढुङ्गामा हाम फाल्दै तर्नुहोस्',`तीनै चन्द्रमा मिलाउनुहोस् · ${state.wheels.filter(v=>v===2).length}/3`,'मन्दिरमा लुमालाई खोज्नुहोस्'][i]
}
let goals=[],current=null,lockGoal=null
function updateQuest(){
 const stage=state.stage
 goals=[]
 function goal(x,z,label,id=0,h=2.55){goals.push({x,z,label,id,h})}
 if(!night){
  if(stage===0||stage===4)goal(1,10,'मायासँग बोल्नुहोस्')
  if(stage===1)goal(-14,4,'पानी भर्नुहोस्',0,3.36)
  if(stage===2)goal(15,3.4,'किरणसँग बोल्नुहोस्')
  if(stage===3)stands.forEach(([x,z],i)=>{if(!state.rings.includes(i))goal(x,z+2.1,'बत्ती लिनुहोस्',i,2.14)})
  if(stage===5)bowls.forEach(([x,z],i)=>{if(!state.rings.includes(i))goal(x,z,'बत्ती बाल्नुहोस्',i,2.14)})
  if(stage===6)goal(0,-5,'घण्टी बजाउनुहोस्',0,3.85)
  braz.forEach((a,i)=>a.visible=stage>5||stage===5&&state.rings.includes(i))
 }else{
  gate.visible=stage<3||gateLift>clock;luma.visible=luma.shadow.visible=stage>=5
  helper.visible=state.miss>=3||state.slow
  if(stage===0)goal(-1.36,11,'दावासँग बोल्नुहोस्')
  if(stage===1)goal(0,-11,'पुल तर्नुहोस्')
  if(stage===2)shrines.forEach(([x,z],i)=>{if(i>=state.shrine)goal(x,z,runeNames[i]+'को बत्ती बाल्नुहोस्',i,3.54)})
  if(stage===3)goal(0,-56,'पोखरी तर्नुहोस्')
  if(stage===4)wheelPos.forEach(([x,z],i)=>{if(state.wheels[i]!==2)goal(x,z,'चक्र घुमाउनुहोस्',i,3.11)})
  if(stage===5)goal(0,-81,'लुमासँग बोल्नुहोस्')
  shrineLights.forEach((l,i)=>l.visible=i<state.shrine)
  wheels.forEach((o,i)=>o.material=icons3[state.wheels[i]])
 }
 lantern.visible=night?stage>=1:stage>=3
 stash.forEach(({g,type,i})=>g.visible=type==='coin'?!state.loot.includes(i):stage===3&&!state.rings.includes(i))
 $('goal3').textContent=neNum(objective())
 $('medals').innerHTML='<span>ऋषभ</span>'+icon('coin')+`${neNum(state.loot.length)} / ५`
 save()
}
function setStage(n,msg){state.stage=n;state.rings=[];t0=0;updateQuest();if(msg)tell(msg,4)}
function interact(){
 if(mode==='talk'){line();return}
 if(mode!=='play')return
 if(!near){tell(state.ending?'अब घुम्नुहोस् वा मेनुबाट फेरि खेल्नुहोस्।':'सुनौलो सङ्केतको नजिक जानुहोस्');return}
 let {id}=near
 const i=state.stage
 actionTime=clock+.43;resetInput()
 if(!night){
  if(i===0)talk(maya,'m0 m1 a0 m2',()=>setStage(1))
  if(i===1){effect('water');setStage(2,'पानी भरियो')}
  if(i===2)talk(kiran,'a1 k0 k1 a2 k2 k3',()=>setStage(3))
  if(i===3){
   effect('gain');state.rings.push(id)
   if(state.rings.length===3)setStage(4,'तीनै बत्ती भेटिए')
   else updateQuest()
  }
  if(i===4)talk(maya,'m3 m4',()=>setStage(5,'पहिलो बत्ती बालेपछि समय सुरु हुन्छ'))
  if(i===5){
   if(!t0)t0=clock
   effect('gain');state.rings.push(id)
   if(state.rings.length===4){$('time').textContent='';setStage(6);talk(null,'m5',null)}
   else updateQuest()
  }
  if(i===6){
   effect('bell');bellTime=clock
   talk(null,'a3 m6',()=>choose())
  }
 }else{
  if(i===0)talk(dawa,'a4 d0 d1 d2 d3',()=>setStage(1))
  if(i===2){
   if(id===state.shrine){
    state.shrine++;effect('gain');tell(runeNames[id]+'को बत्ती बल्यो')
    if(state.shrine===3){gateLift=clock+1.75;setStage(3);talk(null,'a6 l0 l1',null)}
   }else{state.shrine=0;effect('fail');tell('बत्ती निभ्यो। पहिले सूर्य, त्यसपछि हिमाल अनि चन्द्रमा।',4)}
   updateQuest()
  }
  if(i===4){
   state.wheels[id]=(state.wheels[id]+1)%3;wheels[id].parent.rotation.y=-tau;effect('gain');updateQuest()
   if(state.wheels.every(t=>t===2))setStage(5,'अभिलेखालय खुल्यो')
  }
  if(i===5)talk(luma,'l3 a7 l4 l5',()=>choose())
 }
 near=null
}
let bellTime=-20
function triggers(){
 const x=player.position.x,z=player.position.z
 const s=state.stage
 if(night&&s===3&&z< -34&&z> -39&&tilt<.37)tilt=lerp(tilt,.43,.058)
 if(night&&s===1&&z<=-10.15){setStage(2);talk(null,'a5',()=>tell('सूर्य → हिमाल → चन्द्रमा',6))}
 if(night&&s===3&&z< -55&&grounded){tilt=.17;setStage(4);talk(null,'l2',null)}
 for(let a of stash)if(a.type==='coin'&&a.g.visible&&hypot(a.x-x,a.z-z)<1.17){
  state.loot.push(a.i);effect('gain');tell(state.loot.length===5?'पाँचै चिनो भेटिए। नयाँ अन्त्य रोज्न मिल्छ।':'चिनो भेटियो');updateQuest()
 }
 if(t0&&!state.slow){
  let remaining=ceilTime()
  $('time').textContent=neNum(remaining)+' से.'
  if(remaining<=0){state.rings=[];t0=0;updateQuest();tell('बत्ती निभे। फेरि कोसिस गर्नुहोस् वा मेनुमा सजिलो खेल छान्नुहोस्।',5)}
 }else $('time').textContent=''
}
function ceilTime(){return Math.ceil((touch?49:33)-(clock-t0))}


function safePosition(x,z){
 if(!night){if(abs(x)>22||abs(z)>22)return false}
 else{
  if(z>20.8||z< -82.24)return false
  if(z<8&&z> -10&&abs(x)>1.29)return false
  if(z>=8&&abs(x)>10||z<=-10&&abs(x)>12)return false
  if(z< -34&&z> -60&&abs(x)>3.26)return false
  if(z< -36&&state.stage<3||z< -78&&state.stage<5)return false
 }
 for(const b of solids)if(abs(x-b.x)<b.w+.34&&abs(z-b.z)<b.d+.34)return false
 for(const a of actors)if(a!==player&&a.visible&&a.label!=='porter'&&a.label!=='tara'&&hypot(a.position.x-x,a.position.z-z)<.72)return false
 return true
}
let airTime=0,buffer=0,padRun=false
function jump(){if(mode==='play')buffer=.18}
function move(dt){
 const p=player.position
 const side=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+stick.x
 const forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-stick.y
 yaw+=((keys.KeyQ?1:0)-(keys.KeyE?1:0))*dt*2.1
 const magnitude=hypot(side,forward),fast=keys.ShiftLeft||keys.ShiftRight||padRun
 const rate=(fast?6.9:3.65)/max(1,magnitude)
 const f=1-exp(-dt*(grounded?16:7.3))
 velocity.x=lerp(velocity.x,(side*cos(yaw)-forward*sin(yaw))*rate,f)
 velocity.z=lerp(velocity.z,(-side*sin(yaw)-forward*cos(yaw))*rate,f)
 const old=p.clone()
 let n=max(1,Math.ceil(dt*velocity.length()/.085))
 for(let i=0;i<n;i++){
  let nx=p.x+velocity.x*dt/n,nz=p.z+velocity.z*dt/n
  if(safePosition(nx,p.z))p.x=nx
  if(safePosition(p.x,nz))p.z=nz
 }
 const dist=hypot(p.x-old.x,p.z-old.z)
 if(magnitude>.06){
  const dir=atan2(velocity.x,velocity.z),delta=dir-player.rotation.y
  player.rotation.y+=atan2(sin(delta),cos(delta))*(1-exp(-dt*17))
 }
 if(buffer>0&&(grounded||airTime<.09&&jumpY<=0)){
  grounded=false;jumpY=6.26;effect('jump');buffer=0;airTime=.12
 }
 buffer-=dt
 const level=ground(p.x,p.z),pool=night&&p.z< -40&&p.z> -55
 const floorHere=!pool||helper.visible&&abs(p.x)<1.6||stones.some(([x,z])=>hypot(x-p.x,z-p.z)<1.19)
 if(!grounded||!floorHere){
  airTime+=dt;jumpY-=17*dt;p.y+=jumpY*dt
  if(floorHere&&p.y<=level&&jumpY<=0&&(!pool||p.y-jumpY*dt>=level-.002)){if(airTime>.18)effect('land');grounded=true;p.y=level;jumpY=0;airTime=0}
  else grounded=false
  if(p.y< -1.05){
   effect('water');state.miss++;p.set(0,0,-39.1);jumpY=0;airTime=0;grounded=true;velocity.set(0,0,0);yaw=0;tilt=.46;resetInput()
   tell(state.miss>=3?'पानीबाट ढुङ्गाको बाटो निस्कियो':'किनाराबाट दौडेर हाम फाल्नुहोस्',3)
   updateQuest()
  }
 }else{p.y=level;airTime=0}
 step+=dist*(fast?2.42:3.16)
 run=lerp(run,clamp(dist/dt/3.11,0,1),1-exp(-dt*14))
 if(grounded&&run>.25&&step-lastStep>=pi){effect('foot');lastStep=step}
 animatePerson(player,clock,step,run,!!fast,!grounded)
 if(clock<actionTime)player.arms[0].upper.rotation.x=-1.5
 triggers()
}
function rayLength(origin,dir,len){
 if(!night){
  if(abs(dir.x)>.001)len=min(len,(22.31-Math.sign(dir.x)*origin.x)/abs(dir.x))
  if(abs(dir.z)>.001)len=min(len,(22.31-Math.sign(dir.z)*origin.z)/abs(dir.z))
 }
 // Clip the follow camera against solid architecture.
 for(let b of solids){
  if(b.h<1.7)continue
  let d=0,e=len
  for(let [p,v,h,w] of [[origin.x,dir.x,b.x,b.w+.15],[origin.z,dir.z,b.z,b.d+.15],[origin.y,dir.y,b.h*.5,b.h*.5]]){
   let a=(h-w-p)/(v||.00001),c=(h+w-p)/(v||.00001)
   d=max(d,min(a,c));e=min(e,max(a,c))
  }
  if(d<e&&d>.04)len=min(len,d-.1)
 }
 return max(.25,len)
}
let aim=V(),zoom=5.21
function follow(dt,snap=false){
 const p=player.position,f=1-exp(-dt*14),a=V(p.x,p.y+1.8,p.z)
 let theta=yaw,pitch=tilt,dist=zoom
 if(mode==='talk'&&speaker){
  a.copy(speaker.position).y+=innerHeight<510?1.41:1.58
  theta=speaker.rotation.y+(speaker===player?.57:-.54);pitch=.048;dist=innerWidth<innerHeight?2.04:1.68
 }
 const dir=V(sin(theta)*cos(pitch),sin(pitch),cos(theta)*cos(pitch))
 let length=rayLength(a,dir,dist)
 if(mode==='talk'&&speaker&&length<dist*.79){
  // Prefer the other shoulder to a close up against a wall.
  let opposite=2*speaker.rotation.y-theta
  const test=V(sin(opposite)*cos(pitch),sin(pitch),cos(opposite)*cos(pitch))
  const alt=rayLength(a,test,dist)
  if(alt>length){length=alt;dir.copy(test)}
 }
 if(night&&p.z< -34&&p.z> -61&&abs(dir.x)>.01)length=min(length,max(1,(3.68-Math.sign(dir.x)*p.x)/abs(dir.x)))
 player.visible=(mode==='talk'?speaker===player||a.distanceTo(p)>1.8:length>1.35)
 const dest=a.clone().addScaledVector(dir,length)
 dest.y=max(dest.y,ground(dest.x,dest.z)+.47)
 if(mode==='talk'&&speaker&&!snap){
  camera.position.lerp(dest,1-exp(-dt*9));aim.lerp(a,1-exp(-dt*10))
 }else{camera.position.copy(dest);aim.copy(a)}
 camera.lookAt(aim);camera.updateMatrixWorld()
 sky.position.copy(camera.position)
}
function marker(){
 const p=player.position
 current=null;near=null
 let d=Infinity
 for(let g of goals){
  let v=hypot(g.x-p.x,g.z-p.z)
  if(v<d&&(!night||state.stage!==2||g.id===state.shrine||v<2.52)){current=g;d=v}
 }
 const b=$('marker'),u=$('use')
 b.hidden=!current||mode!=='play';u.hidden=true
 if(b.hidden)return
 const g=current
 const closeness=!night&&state.stage===1?3.82:2.52
 if(d<closeness&&grounded&&!(night&&[1,3].includes(state.stage))){
  near=g;u.hidden=false;u.innerHTML=(touch?'':'<kbd>F</kbd>')+g.label
 }
 const q=V(g.x,g.h,g.z).project(camera)
 const w=innerWidth,h=innerHeight,px=(q.x+1)*w/2,py=(1-q.y)*h/2
 let behind=q.z>1||q.z< -1,off=behind||px<56||px>w-56||py<100||py>h-85
 let x=px,y=py
 if(off){
  const dx=g.x-p.x,dz=g.z-p.z,side=dx*cos(yaw)-dz*sin(yaw),back=dx*sin(yaw)+dz*cos(yaw)
  x=behind?(side>0?w-52:52):clamp(px,52,w-52)
  y=behind?h*.53:clamp(py,h<500?79:117,h-85)
  b.firstChild.style.transform=`rotate(${atan2(back,side)}rad)`;b.firstChild.textContent='➤'
 }else{b.firstChild.style.transform='';b.firstChild.textContent='◆'}
 b.style.transform=`translate3d(${round(x)}px,${round(y)}px,0) translate(-50%,-50%)`
 b.lastChild.textContent=near?'':neNum(round(d))+' मि.'
 b.hidden=!!near&&d<1.4
}
function pInCave(){return abs(player.position.z+47)<19}
function animate(t){
 const dt=min(.066,(t-prev)*.001||.016);prev=t
 requestAnimationFrame(animate)
 if(document.hidden||mode==='menu'||mode==='error')return
 clock+=dt
 if(mode==='play')move(dt)
 else if(mode==='talk'){conversation();animatePerson(player,clock,0,0,false)}
 for(let [a,x,z,i] of walkers){
  a.position.set(x+2.1*sin(.42*clock+i),0,z+.38*cos(clock*.4+i))
  a.rotation.y=cos(.42*clock+i)>0?pi/2:-pi/2
 }
 for(let a of actors)if(a!==player)animatePerson(a,clock,clock*4.4+a.offset,a.label==='porter'||a.label==='tara'?.52:0,false)
 for(let i=0;i<swings.length;i++)swings[i].rotation.x=.18+.27*sin(2.7*clock+i*.31)
 fires.forEach((g,i)=>{g.scale.y=.98+.18*sin(12*clock+i)+.086*sin(19*clock+i)})
 for(let a of stash)if(a.g.visible){a.g.position.y=1.23+.126*sin(clock*2.46+a.i);a.g.rotation.y=clock*1.4}
 if(!night)flowingWater(clock)
 else{
   if(gateLift){gate.position.y=5.3*(1-max(0,gateLift-clock)/1.75);if(clock>=gateLift){gate.visible=false;gateLift=0}}
   wheels.forEach(o=>{o.parent.rotation.y=min(0,o.parent.rotation.y+dt*11.5)})
 }
 if(bell)bell.rotation.x=.62*exp(-1.6*(clock-bellTime))*sin(8*(clock-bellTime))
 if(night&&pInCave())for(let [i,o] of sprays.entries())o.position.y=-.413+.02*sin(i+clock*2)
 const p=player.position
 if(abs(sun.userData.center-p.z)>12){
   sun.userData.center=p.z
   sun.position.set(21,32,30+p.z);sun.target.position.set(0,0,p.z-4)
   renderer.shadowMap.needsUpdate=true
 }
 if(lantern.visible){lantern.getWorldPosition(light.position);light.position.y+=.27;light.intensity=night?3.9+.13*cos(clock*20):.8}
 else{light.position.copy(p);light.position.y+=2;light.intensity=night?2:.1}
 for(let a of particles){a.position.set(p.x*.63,0,p.z);a.rotation.y=clock*.025;const attr=a.geometry.attributes.position;for(let i=0;i<attr.count;i++)attr.setY(i,(11+attr.getY(i)+dt*(night?-.53:.32))%11);attr.needsUpdate=true}
 if(toastEnd<clock)$('message').classList.remove('on')
 $('place3').textContent=night?(p.z>8?'हिमाली भञ्ज्याङ':p.z> -10?'झोलुङ्गे पुल':p.z> -36?'सल्लाघारी':p.z> -59?'ऐना गुफा':'चन्द्र अभिलेखालय'):(p.x< -10?'धारा चोक':p.x>10&&p.z> -2&&p.z<9?'कुमाल टोल':p.z< -6?'कपडा बजार':'मन्दिर चोक')
 if(clock>13||state.stage>0)$('tips').hidden=true
 follow(dt);marker();renderer.render(scene,camera)
}
function resize(){
 if(!renderer)return
 camera.fov=innerWidth<innerHeight?67:61;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
 renderer.setPixelRatio(min(devicePixelRatio,quality,Math.sqrt(2100000/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight,false)
}


const button=(act,label,css='minor')=>`<button class="${css}" data-do="${act}">${label}</button>`
function panel(kicker,name,content,footer,canClose=true){
 resetInput();mode='menu'
 $('paper').innerHTML=(canClose?button('resume',icon('close'),'cross'):'')+`<small>${kicker}</small><h2 id="heading">${name}</h2>${content}<div class="actions">${footer}</div>`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;syncAudio()
}
function resume(){
 modal.close();mode=start3D?'play':'lobby';syncAudio()
}
function help(){
 panel('नेपालका कथा','कसरी खेल्ने',`<p>${touch?'हिँड्न बायाँपट्टिको गोलो बटन तान्नुहोस्। दौडन छेउसम्म तान्नुहोस्। वरिपरि हेर्न पर्दा तान्नुहोस्। हाम फाल्न माथिको तीर र नजिक पुगेर काम गर्न देखिएको बटन थिच्नुहोस्।':'हिँड्न WASD वा तीर, दौडन Shift र हाम फाल्न Space थिच्नुहोस्। हेर्न माउस तान्नुहोस् वा Q र E थिच्नुहोस्। बोल्न वा सामान लिन F थिच्नुहोस्।'}</p><p>सुनौलो सङ्केत पछ्याउनुहोस्। पाँचवटा चिनो भेटेपछि गोप्य अन्त्य रोज्न सक्नुहुन्छ। बाटो र अबको काम नक्सामा हेर्नुहोस्।</p><p class="fine">नेपाली आवाज र संवाद · प्रगति यही ब्राउजरमा सुरक्षित हुन्छ। दुवै कथा काल्पनिक हुन्।</p>`,button('resume',start3D?'खेलमा फर्कनुहोस्':'बुझेँ','primary'))
}
function pause(){
 save()
 panel(title,'खेल रोकिएको छ',`<div class="choices">${button('resume','खेल जारी राख्नुहोस्','primary')}${button('atlas','नक्सा र सङ्केत')}${button('guide','कसरी खेल्ने')}${button('ease','सजिलो खेल · '+(state.slow?'चालु':'बन्द'))}${button('quality','दृश्य · '+(quality<1?'छिटो':'उच्च गुणस्तर'))}${button('home','दुवै खेल')}</div><p class="fine">सजिलो खेलमा बत्ती बाल्न समयको सीमा हुँदैन र पोखरी तर्न बाटो खुल्छ। ${canSave?'प्रगति यही ब्राउजरमा सुरक्षित छ।':'प्रगति सुरक्षित गर्न सकिएन।'}</p>`,button('reset','फेरि सुरु गर्नुहोस्','textlink'))
}
function atlas(){
 const towns=night?[[0,14,'हिमाली भञ्ज्याङ'],[0,-19,'सल्लाघारी'],[0,-46,'गुफा'],[0,-76,'अभिलेखालय']]:[[0,-11,'मन्दिर'],[-14,4,'धारा'],[15,3,'कुमाल टोल'],[2,12,'चोक']]
 const hint=night?['पुलको छेउमा दावालाई खोज्नुहोस्।','पुलको बीचबाट दौडनुहोस्।','सूर्य, हिमाल अनि चन्द्रमाको थानमा पालैपालो बत्ती बाल्नुहोस्। अर्को थानमा सुनौलो सङ्केत देखिन्छ।','ढुङ्गाको छेउबाट हाम फाल्नुहोस्। सजिलो खेल छानेमा बाटो खुल्छ।','अर्धचन्द्र नदेखिएसम्म हरेक चक्र घुमाउनुहोस्।','मन्दिरनजिक दिदीलाई भेट्नुहोस्।'][state.stage]:['माया मन्दिर जाने बाटोमा छिन्।','धारा चोकबाट पश्चिममा छ।','चोकको पूर्वतिर कुमाल दाइलाई खोज्नुहोस्।','रातो छाना भएका तीनवटा पसल खोज्नुहोस्।','मन्दिर जाने बाटोमा मायालाई भेट्नुहोस्।','दौडेर चारै ठाउँमा बत्ती बाल्नुहोस्। समय नपुगे सजिलो खेल छान्नुहोस्।','मन्दिरअगाडिको सुनौलो घण्टी बजाउनुहोस्।'][state.stage]
 const pt=(x,z)=>[night?158+x*8:158+x*5.6,night?20+(z+86)*2.32:143+z*5.5]
 const dots=(arr,c,r)=>arr.map(({x,z})=>{let [u,v]=pt(x,z);return `<circle cx="${u}" cy="${v}" r="${r}" fill="${c}" stroke="#12100e"/>`}).join('')
 const [x,y]=pt(player.position.x,player.position.z)
 panel('नक्सा · माथि उत्तर',neNum(objective()),`<svg class="plan" viewBox="0 0 316 284">
 <path d="${night?'M158 268V31M69 175H238M81 51H219':'M45 86H268V212H45ZM158 23V253M36 164H280'}" fill="none" stroke="#e1c88a2b" stroke-width="15"/>
 ${towns.map(([x,z,l])=>{const [u,v]=pt(x,z);return `<text x="${u}" y="${v-13}" text-anchor="middle" fill="#efe7da" font-size="12">${l}</text>`}).join('')}
 ${dots(stash.filter(a=>a.type==='coin'&&a.g.visible),'#da8644',3)}
 ${dots(goals,'#ffe88b',6)}
 <path transform="translate(${x},${y}) rotate(${-yaw*180/pi})" d="M0-10L7 8 0 5-7 8Z" fill="#79f6ff" stroke="#123740"/></svg><p class="fine">निलो तीर · तपाईं &nbsp; सुनौलो · काम &nbsp; तामे · चिनो</p><p>${state.ending?'यात्रा सकियो। अब मन लागेसम्म घुम्नुहोस्।':hint}</p>`,button('resume','फर्कनुहोस्','primary'))
}
function choose(){
 const opts=night?[['secret','उपत्यका गोप्य राखौँ'],['guidebook','नक्सा सबैलाई देखाऔँ'],['shelter','मिलेर पाटी बनाऔँ']]:[['temple','मन्दिरका सिँढीमा दियो बालौँ'],['lanes','पहिले घरघर जाऔँ'],['legacy','बुबाको सम्झनामा दियो बालौँ']]
 panel('अन्तिम निर्णय',night?'लुमाको नक्सा':'पहिलो ज्योति',`<div class="choices">${opts.map(([id,l],i)=>i===2&&state.loot.length<5?'<p class="fine">तेस्रो विकल्पका लागि पाँचै चिनो खोज्नुहोस्।</p>':button('end-'+id,l)).join('')}</div>`,button('resume','अझै केही बेर घुमौँ','textlink'))
}
function ending(k){
 const ends={
  secret:['नक्सामा खाली ठाउँ','नक्सामा उपत्यका कोरिएन। बिहान पुलको हिउँमा दिदीभाइका पाइला मात्रै देखिए।'],
  guidebook:['घर फर्कने बाटो','लुमाले पुलको खम्बामा नक्सा कुँदिन्। धेरै वर्षपछि हिमआँधीमा बाटो बिराएका एक बटुवाले त्यही नक्सा भेटे।'],
  shelter:['हिउँमा बास','दिदीभाइले पाँचवटा चिनोले बाटो देखाइदिए। अभिलेखालय अब बाटो बिराएका बटुवाको बास बन्यो।'],
  temple:['हजार दियो','माथिल्लो सिँढीबाट हेर्दा चोकभरि दियो बल्दै गए। किरणले एउटा दियो ऋषभका लागि छुट्याइराखेका थिए।'],
  lanes:['घरघरमा उज्यालो','सिँढी चढ्न नसक्नेहरूले नै पहिलो उज्यालो देखे। साँझभरि छिमेकीहरूले घरघरमा दियो पुर्‍याए।'],
  legacy:['बुबाको छाप','दियो वरिपरि पाँच चिनो थिए। माटो छाम्दा ऋषभले बुबाको छाप भेटे र सँगै आफ्नो छाप पनि लगाए।']
 }
 state.ending=k;state.stage=7;state.rings=[];updateQuest()
 const [name,body]=ends[k]
 panel('यात्रा पूरा भयो',name,`<div class="vista"><img alt="" src="art/end${+night}.webp"></div><p>${body}</p><p class="fine">${neNum(state.loot.length)} / ५ चिनो</p>`,button('resume','घुम्नुहोस्')+button('reset','फेरि खेल्नुहोस्')+button('home','दुवै खेल','primary'))
}
function resetInput(){for(let k in keys)keys[k]=false;velocity.set(0,0,0);stick.x=stick.y=0;padRun=false;buffer=0;drag=null;padId=null;$('stick').firstChild.style.transform=''}
let drag=null,padId=null
const pad=$('stick')
function steer(e){
 let r=pad.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/(r.width*.415),y=(e.clientY-r.top-r.height/2)/(r.height*.415),length=hypot(x,y)
 padRun=length>.87
 stick.x=x/max(1,length);stick.y=y/max(1,length)
 pad.firstChild.style.transform=`translate(${stick.x*r.width*.315}px,${stick.y*r.height*.315}px)`
}
pad.onpointerdown=e=>{if(mode!=='play')return;padId=e.pointerId;pad.setPointerCapture(padId);steer(e)}
pad.onpointermove=e=>{if(e.pointerId===padId)steer(e)}
pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(e.pointerId===padId){padId=null;stick.x=stick.y=0;padRun=false;pad.firstChild.style.transform=''}}
$('jump').onpointerdown=jump
screen.onpointerdown=e=>{if(mode!=='play')return;screen.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,e.pointerId]}
screen.onpointermove=e=>{
 if(!drag||drag[2]!==e.pointerId)return
 yaw-=(e.clientX-drag[0])*(touch?.009:.006)
 tilt=clamp(tilt+(e.clientY-drag[1])*.0045,-.06,.85)
 drag[0]=e.clientX;drag[1]=e.clientY
}
screen.onpointerup=screen.onlostpointercapture=screen.onpointercancel=e=>{if(drag?.[2]===e.pointerId)drag=null}
screen.onwheel=e=>{zoom=clamp(zoom+e.deltaY*.003,2.84,7)}
addEventListener('keydown',e=>{
 if(!start3D||e.altKey||e.ctrlKey||e.metaKey||mode==='menu')return
 if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()
 if(e.repeat)return
 keys[e.code]=true
 if(mode==='talk'){if(['Space','Enter','KeyF'].includes(e.code))line();return}
 if(e.code==='Space')jump()
 if(e.code==='KeyF')interact()
 if(e.code==='KeyM')atlas()
 if(e.code==='Escape'){e.preventDefault();pause()}
})
addEventListener('keyup',e=>{keys[e.code]=false})
addEventListener('blur',resetInput)
addEventListener('pagehide',()=>{if(player)save()})
addEventListener('resize',resize)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){resetInput();if(player)save();ac?.suspend()}else ac?.resume()
 syncAudio()
})
modal.oncancel=e=>{e.preventDefault();resume()}
addEventListener('hashchange',()=>location.reload())
document.addEventListener('click',e=>{
 let a=e.target.closest('[data-do]')?.dataset.do
 if(!a)return
 if(a==='guide')help()
 if(a==='pause')pause()
 if(a==='resume')resume()
 if(a==='home'){if(player)save();location.assign(location.pathname+'?v=4')}
 if(a==='atlas')atlas()
 if(a==='ease'){state.slow=!state.slow;t0=state.slow?0:!night&&state.stage===5&&state.rings.length?clock:0;updateQuest();pause()}
 if(a==='quality'){quality=quality<1?1.25:.73;renderer.shadowMap.enabled=quality>=1;renderer.shadowMap.needsUpdate=true;resize();pause()}
 if(a==='sound'){mute=!mute;try{localStorage.setItem('nepal.silent',String(mute))}catch{}if(start3D)initSound();else syncAudio()}
 if(a==='full'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})}
 if(a==='use')interact()
 if(a==='skip')line()
 if(a==='repeat')line(true)
 if(a==='reset')panel('फेरि खेल्नुहोस्',title,'<p>यो खेलको प्रगति मेटाएर सुरुदेखि खेल्ने हो?</p>',button('resume','रद्द गर्नुहोस्')+button('clear','फेरि सुरु गर्नुहोस्','primary'))
 if(a==='clear'){mode='menu';player=null;try{localStorage.removeItem(gameKey)}catch{}location.reload()}
 if(a.startsWith('end-')){
  const k=a.slice(4);resume()
  if(night)talk(luma,'l6 a8',()=>ending(k))
  else ending(k)
 }
})
try{mute=localStorage.getItem('nepal.silent')==='true'}catch{}
if(!document.fullscreenEnabled)all('.full').forEach(b=>b.hidden=true)
document.addEventListener('fullscreenchange',()=>all('.full').forEach(b=>b.innerHTML=icon(document.fullscreenElement?'shrink':'full')))
all('[data-do="sound"]').forEach(b=>b.innerHTML=icon(mute?'mute':'sound'))
if(start3D){
 $('field').hidden=false;$('lobby').hidden=true;mode='play'
 document.title=title+' · नेपालका कथा · ३डी'
 document.body.classList.toggle('dark',night);document.body.classList.toggle('touch',touch)
 $('tips').innerHTML=touch?'हिँड्न गोलो बटन र हेर्न पर्दा तान्नुहोस्':'<kbd>WASD</kbd> हिँड्ने &nbsp; <kbd>Shift</kbd> दौडने &nbsp; <kbd>Space</kbd> हाम फाल्ने &nbsp; <kbd>F</kbd> काम गर्ने &nbsp; हेर्न माउस तान्नुहोस्'
 state=readSave()||fresh()
 if(!night&&state.stage===5&&!state.slow)state.rings=[]
 try{
  init();if(state.ending)ending(state.ending)
  addEventListener('pointerdown',initSound,{once:true});addEventListener('keydown',initSound,{once:true})
  requestAnimationFrame(animate)
  setInterval(()=>{if(mode==='play')save()},3500)
 }catch(e){
  console.error(e)
  panel('दृश्य उपलब्ध छैन','३डी खेल खुलेन','<p>WebGL 2 चल्ने ब्राउजर खोल्नुहोस् वा चित्रकथा खेल्नुहोस्।</p>',`<a href="illustrated.html${location.hash}">चित्रकथा संस्करण (अङ्ग्रेजी)</a>`+button('home','फर्कनुहोस्','primary'),false)
 }
}else{
 all('[data-adventure]').forEach((b,i)=>{let old=readSave('nepal.journey.3.'+(i?'moon':'fire'));if(old&&old.stage)b.firstChild.textContent=old.ending?'अन्त्य हेर्नुहोस्':'जारी राख्नुहोस्'})
}

