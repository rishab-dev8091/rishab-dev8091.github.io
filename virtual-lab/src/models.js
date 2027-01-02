import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const ink=0x1d2743,light=0xe8efff,white=0xfafaff,steel=0x8e9db8,aqua=0x18dbcb,purple=0x7362ef,black=0x111629,blue=0x4855b5,amber=0xffb943,rose=0xff6893
let materials={}, geometries={},maps=[]
const mat=c=>typeof c==='object'?c:materials[c]??=new T.MeshStandardMaterial({color:c,metalness:c===steel?.65:.09,roughness:c===steel?.27:.46})
function group(parent,x=0,y=0,z=0){const a=new T.Group();parent?.add(a);a.position.set(x,y,z);return a}
function mesh(p,g,c,x,y,z){let o=new T.Mesh(g,mat(c));p.add(o);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o}
function box(p,c,x,y,z,w,h,d,r=0){let k=[w,h,d,r].join();return mesh(p,geometries[k]??=(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d)),c,x,y,z)}
function cy(p,c,x,y,z,r,h,b=r,n=24){let k=['c',r,b,h,n].join();return mesh(p,geometries[k]??=new T.CylinderGeometry(r,b,h,n),c,x,y,z)}
function rod(p,c,a,b,r,r2=r){const from=new T.Vector3(...a),to=new T.Vector3(...b),dir=to.clone().sub(from),mid=from.clone().lerp(to,.5);const m=cy(p,c,...mid.toArray(),r,dir.length(),r2,16);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return m}
function tex(w,h,draw){let can=document.createElement('canvas');can.width=w;can.height=h;draw(can.getContext('2d'),w,h);let map=new T.CanvasTexture(can);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;maps.push(map);return new T.MeshBasicMaterial({map})}
function label(p,text,x,y,z,w,h,bg='#222d4c',fg='#d7fff9'){let a=tex(512,124,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=fg;c.font='bold 73px monospace';c.textAlign='center';c.fillText(text,256,89,475)});return box(p,a,x,y,z,w,h,.008)}
function screen(p,x,y,z,w,h,gel=false){let a=tex(512,320,(c,W,H)=>{c.fillStyle='#161f3c';c.fillRect(0,0,W,H);c.fillStyle='#aaaffb';c.fillRect(22,18,150,11);c.fillStyle='#45e5ce';c.fillRect(435,18,55,11);for(let j=0;j<6;j++) {c.fillStyle='#29385a';c.fillRect(18,58+j*44,478,2)}for(let j=0;j<(gel?1:5);j++){c.strokeStyle=['#32f7d4','#b09bff','#f5ac4c','#ff6395','#dff9ff'][j];c.lineWidth=5;c.beginPath();for(let i=0;i<470;i++){let v=gel?273-197*Math.exp(-(((i-229)/87)**2)):270-(210-j*10)/(1+Math.exp(-(i-128-j*45)/21));c.lineTo(24+i,v+Math.sin(i/8+j)*1.5)}c.stroke()}});box(p,black,x,y,z,w+.1,h+.1,.09,.035);box(p,a,x,y,z+.05,w,h,.01)}
let smudge
function shadow(p,x,y,z,w,d){if(!smudge){smudge=tex(128,128,(c)=>{let g=c.createRadialGradient(64,64,6,64,64,64);g.addColorStop(0,'rgba(9,11,45,.55)');g.addColorStop(1,'rgba(15,19,53,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});smudge.transparent=true;smudge.depthWrite=false}
let s=mesh(p,new T.PlaneGeometry(w,d),smudge,x,y+.006,z);s.rotation.x=-Math.PI/2;s.castShadow=false}
export const names=['Light microscope','Micropipette','Centrifuge','Spectrophotometer','qPCR cycler','Gel chamber']
export function model(i,parent){
let root=group(parent),parts=[]
function part(name,desc,x,y,z){let g=group(root);g.userData={name,desc,offset:new T.Vector3(x,y,z)};parts.push(g);return g}
let a,b,c,d,e,f
if(i===0){
 a=part('Base & arm','A rigid support keeps the optics aligned with the specimen.',-.38,-.18,-.48)
 box(a,ink,0,.09,0,1.36,.16,1.64,.075);box(a,light,0,.23,0,1.42,.29,1.68,.13)
 box(a,white,0,1.17,-.63,.52,2.04,.42,.15).rotation.x=-.09
 box(a,white,0,2.08,-.31,.52,.42,1.1,.14)
 b=part('Illuminator & condenser','The lamp supplies light. The condenser directs it through the slide.',0,-.4,.58)
 for(let [j,col,r] of [[0,steel,.33],[1,ink,.28],[2,aqua,.23],[3,black,.25],[4,steel,.22]])cy(b,col,0,.4+j*.093,.14,r,.095)
 c=part('Mechanical stage','The slide sits over an aperture. Moving the slide changes the field of view.',.02,0,.65)
 for(let s of [-1,1]){box(c,ink,s*.412,.97,.14,.54,.13,1.04,.035);box(c,ink,0,.97,.14+s*.33,.29,.13,.38);box(c,steel,s*.44,1.06,.14,.05,.04,.56)}
 box(c,0xb0e9fd,0,1.05,.14,.81,.028,.34);cy(c,rose,0,1.071,.14,.105,.01)
 d=part('Objective turret','Switches the primary magnifying lens into the optical path.',.32,.51,.26)
 cy(d,ink,0,1.82,.12,.415,.18,.34);cy(d,steel,0,1.93,.12,.3,.08)
 for(let j=0;j<4;j++){let v=group(d,Math.sin(j*1.57)*.25,1.76,.12+Math.cos(j*1.57)*.25);v.rotation.z=Math.sin(j*1.57)*.28;v.rotation.x=-Math.cos(j*1.57)*.28;cy(v,steel,0,-.205,0,.116,.41,.086);cy(v,[amber,blue,rose,aqua][j],0,-.31,0,.102,.06);cy(v,black,0,-.43,0,.076,.08)}
 e=part('Head & eyepieces','The binocular head divides the image between two eyepieces. Each adds 10× here.',0,1.14,0)
 box(e,light,0,2.21,.13,.72,.48,.78,.15)
 for(let s of [-1,1]){let v=group(e,s*.215,2.26,.24);v.rotation.x=.72;cy(v,ink,0,.21,0,.173,.52);cy(v,steel,0,.45,0,.15,.035);cy(v,black,0,.59,0,.16,.23);cy(v,0x3f5f95,0,.709,0,.11,.012)}
 f=part('Focus wheels','Coarse motion locates the focal plane. Fine adjustment sharpens the image.',1,0,0)
 for(let s of [-1,1]){rod(f,ink,[0,.71,-.53],[s*.51,.71,-.53],.238);rod(f,steel,[s*.51,.71,-.53],[s*.565,.71,-.53],.19);rod(f,black,[s*.565,.71,-.53],[s*.65,.71,-.53],.12)}
}else if(i===1){
 a=part('Stand','Keeps the pipette upright and the tip clear of the bench.',-.75,0,-.26)
 box(a,ink,0,.07,0,1.14,.14,1,.06);rod(a,steel,[0,.1,-.32],[0,2.3,-.32],.068);box(a,blue,0,2.29,-.12,.75,.14,.58,.05)
 b=part('Tip','A disposable cone holds the liquid. Air separates it from the piston.',.32,-.38,0);cy(b,0x5bc2f3,0,.49,.21,.071,.62,.016)
 c=part('Shaft','The tapered end seals against the tip. A leak changes the delivered volume.',.25,-.12,0);cy(c,steel,0,1.06,.21,.102,.58,.065)
 d=part('Body & piston','Piston motion changes the air volume, drawing in or expelling liquid.',.2,.29,0);cy(d,white,0,1.87,.21,.206,1.1,.135);cy(d,blue,0,2.32,.21,.216,.15);box(d,white,0,2.4,.01,.34,.11,.52,.04);label(d,'125',0,1.92,.4,.24,.12)
 e=part('Plunger','The first stop displaces the set volume. The second adds a blowout stroke.',.23,.78,0);cy(e,steel,0,2.53,.21,.074,.29);cy(e,purple,0,2.72,.21,.168,.16)
 f=part('Tip ejector','A sliding sleeve pushes the disposable tip off the shaft.',.82,.14,0);rod(f,ink,[.15,1.11,.21],[.25,2.44,.21],.028);cy(f,blue,.25,2.48,.21,.056,.15)
}else if(i===2){
 a=part('Housing & drive','The motor turns the rotor inside a protective housing.',0,-.5,0);box(a,ink,0,.14,0,2.19,.23,1.91,.11);box(a,white,0,.69,0,2.31,1.14,2,.24);cy(a,ink,0,1.24,0,.89,.08);cy(a,steel,0,1.31,0,.196,.14)
 b=part('Rotor','Holds tubes at a set radius. Larger radius increases relative force at the same speed.',.14,.4,0);cy(b,steel,0,1.33,0,.8,.14,.68);cy(b,black,0,1.406,0,.72,.04);cy(b,steel,0,1.47,0,.19,.12)
 c=part('Sample holders','Opposite positions with equal mass cancel their radial loads in this model.',.15,.9,.24)
 for(let j=0;j<12;j++){let u=Math.sin(j*Math.PI/6)*.56,v=Math.cos(j*Math.PI/6)*.56;cy(c,light,u,1.46,v,.099,.23,.065);cy(c,[purple,aqua,steel][j%3],u,1.58,v,.102,.06)}
 d=part('Safety lid','The lid and interlock separate the user from the rotating assembly.',-.18,1.27,-.58);let q=group(d,0,1.17,-.86);q.rotation.x=-1.09;box(q,blue,0,.11,.92,2.21,.27,1.93,.12);cy(q,ink,0,-.045,.92,.854,.08);cy(q,steel,0,-.092,.92,.73,.03)
 e=part('Control panel','Reports speed and run state. RPM and relative centrifugal force are different quantities.',.2,-.26,.78);box(e,ink,0,.7,1,1.65,.47,.064,.05);label(e,'4 000',-.22,.7,1.04,.95,.28);rod(e,purple,[.51,.7,1],[.51,.7,1.16],.16)
}else if(i===3 || i===4){
 let spec=i===3
 a=part(spec?'Housing & lamp':'Thermal block',spec?'A stable light source sends a beam through the optical system.':'The metal block controls the temperature of the sample wells.',0,-.58,0)
 box(a,ink,0,.14,0,2.4,.21,1.99,.08);box(a,light,0,.695,0,2.48,1.16,2.04,.18)
 box(a,steel,0,1.27,0,2.16,.09,1.68,.04)
 for(let j=0;j<8;j++)box(a,steel,1.24,.62,.64-j*.16,.01,.36,.045)
 b=part(spec?'Wavelength selector':'Reaction plate',spec?'Selects a narrow band of wavelengths. Absorbance varies with wavelength.':'The wells hold independent reactions. Each has its own fluorescence trace.',-.46,.15,0)
 if(spec){box(b,black,-.5,1.41,0,.91,.26,1.3,.04);cy(b,aqua,-.57,1.56,.12,.21,.05)}
 else{box(b,0xaccdf5,0,1.36,0,1.96,.085,1.38,.03);for(let j=0;j<8;j++)for(let k=0;k<12;k++)cy(b,[aqua,purple,white,white][(j+k)%4],(k-5.5)*.15,1.409,(j-3.5)*.15,.057,.043,.045,8)}
 c=part(spec?'Cuvette holder':'Optical reader',spec?'Positions a transparent cell at a fixed path length. The blank corrects background absorption.':'Excitation light and filters isolate fluorescence detected from each well.',.85,.52,.06)
 if(spec){box(c,ink,.57,1.4,0,.62,.26,.73,.03);box(c,aqua,.57,1.69,0,.35,.43,.37);box(c,0xc2eafa,.57,1.988,0,.35,.17,.37)}
 else box(c,ink,0,1.48,0,2.03,.12,1.42,.04)
 d=part(spec?'Optical cover':'Heated lid',spec?'Screens ambient light out of the sample compartment.':'Reduces condensation at the tops of sealed wells.',-.15,1.25,-.45)
 let v=group(d,0,1.27,-.9);v.rotation.x=spec?-.96:0;box(v,spec?ink:purple,0,.36,.9,2.46,.6,1.94,.16);box(v,blue,0,.04,.9,2.1,.09,1.6,.04);box(v,white,0,.36,1.87,.86,.08,.055,.02)
 e=part(spec?'Detector & display':'Analysis screen',spec?'A detector measures transmitted intensity relative to the blank.':'Displays fluorescence against cycle number. The threshold crossing defines Cq.',0,-.11,.96)
 screen(e,-.22,.73,1.046,1.29,.69,spec);rod(e,spec?aqua:purple,[.82,.75,1],[.82,.75,1.17],.175)
}else{
 a=part('Base & tank','The chamber holds the gel tray and surrounding conductive buffer.',0,-.45,0);box(a,ink,0,.12,0,2.64,.22,2.06,.09);box(a,0x87a4ed,0,.31,0,2.55,.28,1.99,.06)
 b=part('Gel tray','The porous matrix slows larger DNA fragments more strongly in the model.',0,.045,0);box(b,0x30376f,0,.475,0,1.95,.08,1.79,.035)
 for(let j=0;j<6;j++)for(let k=0;k<4;k++)box(b,aqua,(j-2.5)*.286,.526,-.66+((j*3+k*7)%13)*.105,.209,.018,.045)
 c=part('Comb','Teeth form the sample wells along one edge of the gel.',-.47,.74,-.5);box(c,amber,0,.79,-.73,1.95,.16,.09);for(let j=0;j<6;j++)box(c,amber,(j-2.5)*.286,.65,-.73,.209,.17,.072)
 d=part('Electrodes','Opposite charges create the electric field. Negatively charged DNA migrates toward the positive electrode.',.61,.3,.1)
 for(let s of [-1,1]){box(d,s===1?rose:black,0,.52,s*.93,2.55,.13,.122);cy(d,s===1?rose:black,1.128,.74,s*.878,.073,.41)}
 e=part('Safety cover','Separates the user from the chamber and contacts.',0,1.31,0)
 box(e,new T.MeshStandardMaterial({color:0x8ea8ff,transparent:true,opacity:.28,depthWrite:false}),0,1,0,2.66,.14,2.12,.05);for(let s of [-1,1])box(e,blue,s*1.29,.81,0,.113,.47,2.1,.05)
}
root.userData.parts=parts;return root
}
function merge(g){g.updateWorldMatrix(true,true);let bins=new Map(),remove=[],inv=g.matrixWorld.clone().invert()
g.traverse(m=>{if(m.isMesh&&!m.material.transparent){let arr=bins.get(m.material)||[];arr.push((m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(new T.Matrix4().multiplyMatrices(inv,m.matrixWorld)));bins.set(m.material,arr);remove.push(m)}})
for(let m of remove)m.removeFromParent()
for(let [c,geos] of bins){let obj=mesh(g,mergeGeometries(geos),c,0,0,0);if(c.map)obj.castShadow=false;geos.forEach(a=>a.dispose())}
}
function setRoom(scene){
let p=group(scene),hits=[],wall=0xe3e9ff,top=0xf3f5ff
box(p,0xadb4ce,0,-.1,0,30,.2,28)
for(let j=-10;j<=10;j++){box(p,steel,0,.001,j*1.6,30,.005,.018);box(p,steel,j*1.6,.001,0,.018,.005,20)}
box(p,wall,0,3,-5.7,32,10,.2)
const sky=tex(2048,720,(c,w,h)=>{let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#76b6fd');g.addColorStop(.7,'#fff8eb');g.addColorStop(1,'#defdf9');c.fillStyle=g;c.fillRect(0,0,w,h)
let seed=5,rand=()=>((seed=seed*16807%2147483647)/2147483647)
for(let j=0;j<26;j++){c.fillStyle='#ffffff39';c.beginPath();c.ellipse(rand()*w,rand()*300,rand()*170,rand()*23,0,0,Math.PI*2);c.fill()}
for(let j=0;j<5;j++){c.fillStyle=['#cfdbf2','#a8c9e6','#91b9d7','#739bbb','#458e9c'][j];let y=0;c.beginPath();c.moveTo(0,h);for(let i=0;i<=w;i++){y+=rand()*6-3;y*=.995;c.lineTo(i,320+j*69+62*Math.sin(i*.009+j*2)+y+25*Math.sin(i*.016))}c.lineTo(w,h);c.fill()}
for(let j=0;j<160;j++){let x=rand()*w,y=h-rand()*110;c.fillStyle=['#afc7dc','#fff0dd','#d0e6ec'][j%3];c.fillRect(x,y,18+rand()*42,130);c.fillStyle='#7d99b7';for(let i=0;i<6;i++)c.fillRect(x+4,y+6+i*16,14,6)}
})
box(p,sky,0,4,-5.55,15,4.6,.05)
for(let x=-7.5;x<=7.5;x+=2.5){box(p,white,x,4,-5.4,.12,4.8,.23);box(p,steel,x+.07,4,-5.38,.022,4.8,.2)}
for(let y of [1.81,4.84,6.06])box(p,light,0,y,-5.36,15,.12,.29)
for(let s of [-1,1]){
 box(p,wall,s*9,3,0,.2,8,13)
 for(let j=0;j<4;j++){let x=s*(5.48+j*1.16)
 box(p,0xadb8d9,x,3.8,-4.95,1.15,2.8,1.14,.035)
 if(j!==0){box(p,white,x,3.8,-4.35,1.122,2.74,.1,.03);box(p,steel,x-s*.37,3.4,-4.25,.047,.58,.08)}
 else{box(p,ink,x,3.8,-4.35,1.09,2.71,.085)
 for(let y of [2.48,3.36,4.24]){box(p,white,x,y,-4.11,1.14,.06,.54);for(let k=0;k<3;k++)bottle(p,x+(k-1)*.33,y+.03,-4.09,.73,[amber,rose,aqua][k])}}
 }
 box(p,new T.MeshBasicMaterial({color:0xe1f9ff}),s*7.2,2.39,-4.37,4.61,.065,.3)
}
function bottle(g,x,y,z,h,col){let v=group(g,x,y,z);v.scale.setScalar(h);cy(v,col,0,.29,0,.19,.55);cy(v,col,0,.632,0,.09,.15,.19);cy(v,ink,0,.76,0,.12,.136);cy(v,white,0,.31,0,.194,.246);box(v,blue,0,.32,.197,.18,.04,.011);shadow(g,x,y,z,h*.76,h*.64)}
function plant(x,y,z,S){
 let g=group(p,x,y,z);g.scale.setScalar(S);cy(g,light,0,.31,0,.385,.62,.258);cy(g,ink,0,.623,0,.354,.016)
 for(let j=0;j<21;j++){let h=1.4+.35*Math.cos(j*7.4),t=j*2.39,r=.63+.21*Math.sin(j*1.4);let end=[r*Math.sin(t),h,r*Math.cos(t)];rod(g,0x126455,[0,.6,0],end,.017)
 let leaf=mesh(g,new T.SphereGeometry(1,9,7),[0x167f61,0x409865,0x42ae82,0x086758][j%4],...end);leaf.scale.set(.178,.5,.055);leaf.rotation.order='YXZ';leaf.rotation.y=t;leaf.rotation.x=r*1.25}
 shadow(p,x,y,z,S*1.5,S*1.2)
}
function bench(x,z,w,d,y){let g=group(p,x,0,z)
 box(g,ink,0,y/2,0,w-.15,y-.06,d-.16,.045)
 for(let j=0;j<Math.round(w/1.22);j++){let dw=(w-.15)/Math.round(w/1.22),u=-w/2+.075+(j+.5)*dw
 for(let k=0;k<3;k++){let h=(y-.21)/3,v=y-.105-(k+.5)*h;box(g,j%4===1?0xc7d1ec:0x6981bb,u,v,d*.5-.054,dw-.021,h-.023,.07,.018);box(g,steel,u,v+h*.22,d*.5,.48,.04,.075,.015)}}
 box(g,0xbccbe6,0,y-.122,0,w,.12,d,.04);box(g,top,0,y-.06,0,w+.04,.12,d+.03,.028)
}
bench(0,-4.3,17.8,2.15,1.58);bench(0,.73,11.85,2.65,1.43)
for(let s of [-1,1]){bench(s*7.5,-.17,2.67,6.6,1.51);plant(6.9*s,1.52,-1.42,1.2);plant(4.95*s,1.59,-4.4,.8);for(let i=0;i<4;i++){bottle(p,s*(6.04+i*.57),1.59,-3.7,.66+.14*i,[blue,rose,amber,aqua][i]);bottle(p,s*(6.78+i*.46),1.52,.28,1,[purple,aqua,rose,amber][i])}}
function rack(x,z,y,s){let v=group(p,x,y,z);v.scale.setScalar(s);for(let j=0;j<2;j++)box(v,blue,0,.05+j*.38,0,1.35,.075,.59,.023)
 for(let j=0;j<7;j++)for(let k=0;k<2;k++){let x=(j-3)*.179,z=(k-.5)*.23;cy(v,0xc2deff,x,.411,z,.072,.71);cy(v,[aqua,purple,rose,amber][(j+k)%4],x,.803,z,.088,.109)}
 shadow(p,x,y,z,s*2,s)}
rack(-2.83,1.31,1.44,.74);rack(2.17,.32,1.44,.71);rack(-1.91,-3.62,1.59,.86)
bottle(p,-5.4,1.44,.43,1.32,amber);bottle(p,-5.05,1.44,.76,.88,purple);bottle(p,5.47,1.44,.52,.8,aqua);bottle(p,5.21,1.44,1.01,1.21,blue)
for(let j=0;j<3;j++)bottle(p,1.59+j*.31,1.59,-3.68,.78,[blue,aqua,amber][j])
for(let z of [-4.18]){box(p,ink,0,1.623,z,1.12,.068,.61,.025);box(p,steel,0,1.987,z,.11,.79,.1);screen(p,0,2.66,z,2.53,1.39);box(p,ink,0,1.627,z+.68,1.48,.07,.37,.024)}
for(let j=0;j<12;j++)box(p,j%2===0?0x677cac:0x526695,(j-5.5)*.112,1.671,-3.5,.092,.013,.27)
let cfg=[[-4.11,.78,.885,.58],[-1.37,.72,.83,.1],[.59,.87,.893,-.18],[3.83,.77,.91,-.3],[-3.59,-3.88,.77,.17],[3.36,-3.89,.79,-.1]]
merge(p)
cfg.forEach(([x,z,k,yaw],i)=>{let a=model(i,scene);a.scale.setScalar(k);a.rotation.y=yaw;a.position.set(x,i<4?1.44:1.59,z);merge(a);shadow(scene,x,a.position.y,z,k*(i<2?2.43:3.96),k*2.96);hits.push(a)})
return hits
}
let engine,scene,cam,rig,room,stand,items=[],device,active=-2,container,markers=[],angles,dist,center,size,request,spin,open=0,pick,reset,ro,lights
function init(){
 engine=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});engine.shadowMap.enabled=true;engine.shadowMap.type=T.PCFSoftShadowMap;engine.shadowMap.autoUpdate=false
 scene=new T.Scene();cam=new T.PerspectiveCamera(39,1,.05,90)
 const h=new T.HemisphereLight(0xfffcff,0xc9cbf4,1.85),key=new T.DirectionalLight(0xfff7e8,2.18),rim=new T.DirectionalLight(0xb5daff,1.52)
 key.position.set(-6,10,4);key.castShadow=true;key.shadow.mapSize.set(1536,1536);Object.assign(key.shadow.camera,{left:-9,right:9,top:8,bottom:-8,near:.3,far:38});key.shadow.bias=-.00032;key.shadow.normalBias=.018;key.shadow.camera.updateProjectionMatrix();rim.position.set(3,4,-6);scene.add(h,key,rim)
 room=group(scene);stand=group(scene);rig=setRoom(room)
 for(let i=0;i<6;i++){let a=model(i,stand);a.userData.parts.forEach(p=>merge(p));items.push(a)}
}
function paint(){
 if(!container?.isConnected)return
 let w=container.clientWidth,h=container.clientHeight;if(!w||!h)return
 if(size!==w+'x'+h){engine.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));engine.setSize(w,h,false);size=w+'x'+h}
 cam.aspect=w/h;cam.fov=active<0?37:33
 let r=dist
 cam.position.set(Math.sin(angles.x)*Math.cos(angles.y),Math.sin(angles.y),Math.cos(angles.x)*Math.cos(angles.y)).multiplyScalar(r).add(center)
 cam.lookAt(center);cam.updateProjectionMatrix();engine.render(scene,cam)
 markers.forEach((m,i)=>{let t=new T.Vector3(...[[-4.18,2.99,.82],[-1.37,2.71,.64],[.45,2.58,.92],[3.86,2.63,.9],[-3.59,2.62,-3.86],[3.36,2.16,-3.88]][i]).project(cam)
 let x=(t.x+1)*w/2,y=(1-t.y)*h/2;m.style.left=x+'px';m.style.top=y+'px';m.hidden=x<14||x>w-14||y<18||y>h-16||t.z>1})
}
function layout(){let aspect=container.clientWidth/container.clientHeight
 if(active<0){center=new T.Vector3(0,2.52,0);angles={x:-.047,y:.39};dist=Math.min(17.5,Math.max(7.46,20.1/aspect+1.1))}
 else{center=new T.Vector3(0,[1.52,1.37,1.36,1.35,1,.61][active]+open*.31,0);angles={x:[.72,.42,.48,.51,.52,.47][active],y:active===5?.56:.32};dist=(active===5?6.25:6.9)*Math.max(1,.96/aspect)+open*2.36}
 paint()}
export function mount(el,i,onpick,onpart){
 cancelAnimationFrame(spin);ro?.disconnect();container=el;markers=[];active=i
 try{if(!engine)init()}catch(err){console.warn(err);el.classList.add('fallback');el.style.backgroundImage='url('+(i<0?'room':'model'+i)+'.webp)';return false}
 el.append(engine.domElement);room.visible=i<0;stand.visible=i>=0;items.forEach((a,j)=>a.visible=i===j);engine.shadowMap.needsUpdate=true;device=items[i];open=0
 if(i<0){markers=names.map((n,j)=>{let m=document.createElement('button');m.className='pin mark'+j;m.innerHTML='<b>+</b><span>'+n+'</span>';m.onclick=()=>onpick(j);m.title=n;el.append(m);return m})}
 else device.userData.parts.forEach(a=>a.position.set(0,0,0))
 let cv=engine.domElement,drag
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,a:angles.x,b:angles.y}}
 cv.onpointermove=e=>{if(!drag)return;angles.x=drag.a-(e.clientX-drag.x)*.006;angles.y=drag.b+(e.clientY-drag.y)*.004;angles.y=T.MathUtils.clamp(angles.y,i<0?.11:-.6,i<0?.75:1.36);if(i<0)angles.x=T.MathUtils.clamp(angles.x,-.74,.74);paint()}
 cv.onpointercancel=()=>drag=null
 cv.onpointerup=e=>{if(!drag)return;let d=Math.hypot(e.clientX-drag.x,e.clientY-drag.y);drag=null;if(d>5)return;let r=cv.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-2*(e.clientY-r.top)/r.height),cam)
 let options=i<0?rig:device.userData.parts,hit=ray.intersectObjects(options,true)[0]?.object
 while(hit&&!options.includes(hit))hit=hit.parent
 if(hit)(i<0?onpick:onpart)(options.indexOf(hit))}
 layout();ro=new ResizeObserver(layout);ro.observe(el);return true
}
export function info(i){return (items[i]||model(i)).userData.parts.map(p=>p.userData)}
export function view(action){
 if(!engine||!container?.isConnected)return
 if(action==='home')return layout()
 if(typeof action==='number'){dist=T.MathUtils.clamp(dist*action,active<0?5.5:3.9,active<0?19:14);paint();return}
 if(active<0)return
 cancelAnimationFrame(spin);let start=performance.now(),from=open,to=+action,orig=dist,cy=center.y
 function frame(t){let p=Math.min(1,(t-start)/480),u=.5-.5*Math.cos(Math.PI*p);open=from+(to-from)*u;dist=orig+(open-from)*2.36;center.y=cy+(open-from)*.31
 device.userData.parts.forEach(g=>g.position.copy(g.userData.offset).multiplyScalar(open));engine.shadowMap.needsUpdate=true;paint();if(p<1)spin=requestAnimationFrame(frame)}
 spin=requestAnimationFrame(frame)
}
export function highlight(j){if(!device)return;device.userData.parts.forEach((g,k)=>g.traverse(m=>{if(m.isMesh&&!m.material.map){if(!m.userData.default)m.userData.default=m.material;m.material=m.userData.default;if(j===k){if(!m.userData.hi){m.userData.hi=m.material.clone();m.userData.hi.emissive?.setHex(0x352290)}m.material=m.userData.hi}}}));paint()}
