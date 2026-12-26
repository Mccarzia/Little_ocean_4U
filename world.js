import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
(()=>{
const I=document.getElementById('island'),cv=document.createElement('canvas'),MOD=document.getElementById('mod')||document.createElement('div');
I.insertBefore(cv,I.firstChild);
document.head.insertAdjacentHTML('beforeend',`<style>#island canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:1}#island .scene,#lumiIsland{display:none!important}
#hint{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);z-index:6;font-family:var(--px);font-size:10px;background:var(--cream);color:var(--navy);padding:10px 12px;box-shadow:0 4px 0 var(--moon);opacity:0;transition:opacity .2s;pointer-events:none;text-align:center;line-height:1.6;max-width:86vw}#hint.on{opacity:1}
#joy{position:absolute;left:18px;bottom:18px;width:120px;height:120px;border-radius:50%;background:#8bbbd333;border:3px solid var(--moon);z-index:6;touch-action:none;display:none}#knob{position:absolute;left:40px;top:40px;width:40px;height:40px;border-radius:50%;background:var(--cream);pointer-events:none}
#abtn{position:absolute;right:22px;bottom:34px;width:76px;height:76px;border-radius:50%;z-index:6;display:none;font-family:var(--px);font-size:18px;background:var(--cream);color:var(--navy);border:0;box-shadow:0 5px 0 var(--moon);touch-action:manipulation}
#mapbtn{position:absolute;top:12px;right:12px;z-index:6;font-size:11px;padding:12px 14px}
#maplist{position:absolute;top:72px;right:12px;z-index:7;display:none;flex-direction:column;gap:10px;background:var(--deep);padding:14px;box-shadow:0 0 0 3px var(--moon)}#maplist.on{display:flex}#maplist .pxbtn{font-size:10px;text-align:left;margin:0}
#fade{position:absolute;inset:0;background:#101D36;opacity:0;pointer-events:none;transition:opacity .35s;z-index:7}#fade.on{opacity:1}
#bn{position:absolute;top:70px;left:50%;transform:translateX(-50%);font-family:var(--px);font-size:12px;color:var(--cream);text-shadow:3px 3px 0 var(--navy);z-index:6;opacity:0;transition:opacity .5s;white-space:nowrap}#bn.on{opacity:1}
@media(pointer:coarse){#joy,#abtn{display:block}#hint{bottom:150px}}</style>`);
I.insertAdjacentHTML('beforeend','<div id="hint"></div><div id="joy"><div id="knob"></div></div><button class="pxbtn" id="abtn">A</button><button class="pxbtn" id="mapbtn">🗺 PETA</button><div id="maplist"></div><div id="bn"></div><div id="fade"></div>');
const $=s=>document.getElementById(s),hint=$('hint'),joy=$('joy'),kn=$('knob');
const MAPS=[
{n:'Pulau Utama',pc:'#ffe27a',cx:520,cy:380,rx:440,ry:280,sea:'#1D3B60',gr:'#4a8a5c',g2:'#5aa06c',sp:[520,540],ns:8,nt:20,
 B:[{k:'Ocean Arcade',x:250,y:260,w:90,ht:46,c:'#e0736f',r:'#c9534f',rs:'#7a2e35'},{k:'Ocean Radio',x:760,y:260,w:80,ht:40,c:'#5a95b8',r:'#376C91',rs:'#1D3B60'}],
 D:[{k:'Message Dock',x:20,y:420,w:140,h:30,t:[40,435]},{k:'Memory Pier',x:880,y:380,w:140,h:30,t:[1000,395]}],P:[{to:1,x:520,y:625},{to:2,x:230,y:540},{to:3,x:760,y:520}]},
{n:'Teluk Bulan',pc:'#8BBBD3',cx:520,cy:380,rx:420,ry:270,sea:'#0b1530',gr:'#2f6b5a',g2:'#3d8070',sp:[520,560],ns:8,nt:22,
 B:[{k:'Moonlight Spot',x:488,y:270,w:44,ht:90,lh:1},{k:'Treasure Cave',x:720,y:470,w:110,ht:64,cave:1}],D:[],P:[{to:0,x:300,y:560},{to:2,x:800,y:300}]},
{n:'Taman Bintang',pc:'#f0a8d0',cx:520,cy:380,rx:400,ry:260,sea:'#1b1a40',gr:'#4b4f8c',g2:'#5d62a3',sp:[520,520],ns:14,nt:14,B:[],D:[],P:[{to:0,x:520,y:600},{to:1,x:300,y:330},{to:4,x:350,y:470}]},
{n:'Hutan Kunang-kunang',pc:'#c8e86a',cx:520,cy:380,rx:420,ry:270,sea:'#06171a',gr:'#1f4f3c',g2:'#2e6b52',sp:[520,540],ns:10,nt:40,B:[],D:[],P:[{to:0,x:520,y:610},{to:4,x:760,y:340}]},
{n:'Desa Pelabuhan',pc:'#ffb36a',cx:520,cy:380,rx:400,ry:260,sea:'#12284a',gr:'#5a7d4a',g2:'#6b9159',sp:[520,540],ns:8,nt:8,B:[],D:[],P:[{to:3,x:290,y:380},{to:2,x:520,y:615}]}];
const rnd=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const SP=84,P={x:0,y:0,vx:0,vy:0,f:1},L={x:0,y:0},cam={x:0,y:0};
let M,mi=0,TR=[],SS=[],tg=[],s=3,T=0,last=0,jv={x:0,y:0},act=0,near=null,quip='',qt=0,pt=[],busy=0;
const got=new Set(JSON.parse(localStorage.getItem('wstars')||'[]')),keys={};
function build0(i){M=MAPS[i];mi=i;const r=rnd(i*77+5),ins=()=>{const a=r()*6.283,d=Math.sqrt(r())*.84;return[M.cx+Math.cos(a)*M.rx*d,M.cy+Math.sin(a)*M.ry*d]};
 tg=[...M.B.map(b=>({k:b.k,x:b.x+b.w/2,y:b.y+14})),...M.D.map(d=>({k:d.k,x:d.t[0],y:d.t[1]})),...M.P.map(p=>({k:'map:'+p.to,x:p.x,y:p.y,col:MAPS[p.to].pc,l:MAPS[p.to].n}))];
 const far=(p,m)=>[...tg,{x:M.sp[0],y:M.sp[1]}].every(t=>Math.hypot(p[0]-t.x,p[1]-t.y)>m)&&M.B.every(b=>!(p[0]>b.x-30&&p[0]<b.x+b.w+30&&p[1]>b.y-70&&p[1]<b.y+30))&&M.D.every(d=>!(p[0]>d.x-20&&p[0]<d.x+d.w+20&&p[1]>d.y-20&&p[1]<d.y+d.h+20));
 SS=[];while(SS.length<M.ns){const p=ins();if(far(p,50))SS.push(p)}
 TR=[];for(let n=0;TR.length<M.nt&&n<900;n++){const p=ins();if(far(p,48)&&TR.every(t=>Math.hypot(p[0]-t[0],p[1]-t[1])>36))TR.push(p)}
 P.x=cam.x=L.x=M.sp[0];P.y=cam.y=L.y=M.sp[1];P.vx=P.vy=0}
const walk=(x,y)=>((x-M.cx)/(M.rx-8))**2+((y-M.cy)/(M.ry-8))**2<1||M.D.some(d=>x>=d.x&&x<=d.x+d.w&&y>=d.y&&y<=d.y+d.h);
const solid=(x,y)=>M.B.some(b=>x>b.x-4&&x<b.x+b.w+4&&y>b.y-12&&y<b.y+4)||TR.some(t=>Math.hypot(x-t[0],y-t[1])<8);
const ok=(x,y)=>walk(x,y)&&!solid(x,y);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(I.classList.contains('hide')||MOD.classList.contains('on'))return;if(k.startsWith('arrow')||k===' ')e.preventDefault();keys[k]=1;if(['e',' ','enter'].includes(k))enter()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
const jm=e=>{const r=joy.getBoundingClientRect();let dx=e.clientX-r.left-60,dy=e.clientY-r.top-60;const l=Math.hypot(dx,dy),m=Math.min(l,40);if(l){dx=dx/l*m;dy=dy/l*m}kn.style.transform=`translate(${dx}px,${dy}px)`;jv={x:dx/40,y:dy/40}};
joy.onpointerdown=e=>{act=1;joy.setPointerCapture(e.pointerId);jm(e)};joy.onpointermove=e=>act&&jm(e);joy.onpointerup=joy.onpointercancel=()=>{act=0;jv={x:0,y:0};kn.style.transform=''};
$('abtn').onclick=()=>enter();
const ml=$('maplist');ml.innerHTML=MAPS.map((m,i)=>`<button class="pxbtn" data-m="${i}">${i+1}. ${m.n.toUpperCase()}</button>`).join('');
$('mapbtn').onclick=()=>ml.classList.toggle('on');ml.onclick=e=>{const b=e.target.closest('[data-m]');if(b){ml.classList.remove('on');go(+b.dataset.m)}};
function go(i){if(busy||MOD.classList.contains('on'))return;busy=1;$('fade').classList.add('on');setTimeout(()=>{build(i);$('fade').classList.remove('on');const b=$('bn');b.textContent='🗺 '+M.n.toUpperCase();b.classList.add('on');setTimeout(()=>b.classList.remove('on'),2400);busy=0},380)}
function enter(){if(!near||busy)return;if(near.act)return near.act();if(near.k.startsWith('map:'))return go(+near.k.slice(4));const b=document.querySelector(`.hotspot[data-k="${near.k}"]`);if(b){P.vx=P.vy=0;jv={x:0,y:0};b.click()}}
const spark=(x,y,n=10)=>{for(let i=0;i<n;i++)pt.push({x,y,vx:(Math.random()-.5)*70,vy:-Math.random()*60,l:.8})};
const say=t=>{quip=t;qt=3.2},Q=['Ayo jelajah!','Ada bintang di mana-mana ⭐','Coba buka peta 🗺','Evaaan, semangat ya!','Hihi~'];
const G=7.5;
document.head.insertAdjacentHTML('beforeend','<style>#qb{position:absolute;z-index:6;background:var(--cream);color:var(--navy);font-weight:800;font-size:13px;padding:6px 9px;box-shadow:0 3px 0 var(--moon);transform:translate(-50%,-100%);display:none;pointer-events:none;white-space:nowrap}</style>');
I.insertAdjacentHTML('beforeend','<div id="qb"></div>');const qb=$('qb');
const ren=new THREE.WebGLRenderer({canvas:cv,antialias:true});ren.shadowMap.enabled=true;ren.useLegacyLights=true;cv.style.touchAction='none';
const sc=new THREE.Scene(),cm=new THREE.PerspectiveCamera(55,1,1,5000),NF=THREE.NearestFilter;
let composer=null;const PR=Math.min(devicePixelRatio||1,1)*.8;const rs=()=>{ren.setPixelRatio(PR);ren.setSize(innerWidth,innerHeight,false);if(composer){composer.setPixelRatio(PR);composer.setSize(innerWidth,innerHeight)}cm.aspect=innerWidth/innerHeight;cm.updateProjectionMatrix()};rs();addEventListener('resize',rs);
const tex=(a,b,rep=1,n=16)=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.fillStyle=a;x.fillRect(0,0,n,n);for(let i=0;i<n*n/3;i++){x.fillStyle=Math.random()<.6?b:'#0002';x.fillRect(Math.random()*n|0,Math.random()*n|0,1+(Math.random()<.2),1)}const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=NF;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);t.colorSpace=THREE.SRGBColorSpace;return t};
const mat=(a,b,rep=1)=>new THREE.MeshLambertMaterial({map:tex(a,b,rep)}),bas=c=>new THREE.MeshBasicMaterial({color:c});
const mesh=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o},BX=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
sc.add(new THREE.HemisphereLight(0x9db8ea,0x1c2a48,1.1));
try{composer=new EffectComposer(ren);composer.addPass(new RenderPass(sc,cm));composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.55,.6,.5));composer.addPass(new OutputPass());rs()}catch(e){composer=null}
const mo=new THREE.DirectionalLight(0xdfe8ff,1.2);mo.castShadow=true;mo.shadow.mapSize.set(2048,2048);Object.assign(mo.shadow.camera,{left:-560,right:560,top:560,bottom:-560,near:1,far:1600});sc.add(mo,mo.target);
const sky=new THREE.Mesh(new THREE.SphereGeometry(2600,16,12),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false}));
const spa=[];for(let i=0;i<900;i++){const a=Math.random()*6.283,e=Math.random()*1.45+.05;spa.push(Math.cos(a)*Math.cos(e)*2500,Math.sin(e)*2500,Math.sin(a)*Math.cos(e)*2500)}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(spa,3));
const skyG=new THREE.Group(),mc=document.createElement('canvas');mc.width=mc.height=128;{const x=mc.getContext('2d');x.fillStyle='#f0c24f';x.fillRect(0,0,128,128);for(let i=0;i<40;i++){x.fillStyle=Math.random()<.5?'#c9962f':'#f8dc7a';x.beginPath();x.arc(Math.random()*128,Math.random()*128,3+Math.random()*12,0,7);x.fill()}x.fillStyle='#8a6a2a55';for(let i=0;i<6;i++)x.fillRect(0,Math.random()*128,128,3+Math.random()*6)}
const mt=new THREE.CanvasTexture(mc);mt.colorSpace=THREE.SRGBColorSpace;mt.magFilter=NF;
const moon=new THREE.Mesh(new THREE.SphereGeometry(170,24,16),new THREE.MeshBasicMaterial({map:mt,fog:false})),halo=new THREE.Mesh(new THREE.SphereGeometry(300,16,12),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.12,fog:false,depthWrite:false}));
moon.position.set(-450,330,-1750);halo.position.copy(moon.position);
skyG.add(sky,new THREE.Points(sg,new THREE.PointsMaterial({color:0xfff8e0,size:2.6,sizeAttenuation:false,fog:false})),moon,halo);
for(let r=0;r<2;r++)for(let i=0;i<30;i++){const a=i/30*6.283+r*.1,h=130+Math.random()*(r?160:260),R=r?1500:1750,m=new THREE.Mesh(new THREE.ConeGeometry(150+Math.random()*170,h,5),new THREE.MeshBasicMaterial({color:r?0x0f1d3a:0x1a3158,fog:false}));m.position.set(Math.cos(a)*R,h/2-30,Math.sin(a)*R);m.rotation.y=Math.random()*3;skyG.add(m)}
sc.add(skyG);
const wm=new THREE.MeshPhongMaterial({shininess:90,specular:0x8bbbd3,flatShading:true,transparent:true,opacity:.94}),wg=new THREE.PlaneGeometry(3200,3200,64,64);wg.rotateX(-Math.PI/2);const water=new THREE.Mesh(wg,wm);sc.add(water);
// Evaaan: cowok manis, bentuk membulat ala Roblox, kacamata frame hitam
const pl=new THREE.Group(),leg=[],arm=[],sk=mat('#f0c9a0','#e0b690',2),hood=mat('#8BBBD3','#6a9bb3',2),dk=mat('#2a3a5c','#1d2a46',2),hr=mat('#2a1c14','#41301f',2);
const CP=(r,l)=>new THREE.CapsuleGeometry(r,l,4,10),SPH=(r,w=14,h=12)=>new THREE.SphereGeometry(r,w,h),blk=new THREE.MeshPhongMaterial({color:0x050505,shininess:140,specular:0xffffff});
const torso=mesh(CP(4.6,5),hood,0,13.5,0);torso.scale.z=.75;
const neck=mesh(new THREE.TorusGeometry(3.4,1.2,8,16),hood,0,19.3,0);neck.rotation.x=Math.PI/2;
const head=mesh(SPH(4.4,18,14),sk,0,23,0);head.scale.set(1,1.05,.98);
const hairTop=mesh(new THREE.SphereGeometry(4.7,16,12,0,6.283,0,Math.PI*.45),hr,0,23.9,-.7),hairBack=mesh(SPH(4.3,14,10),hr,0,22.2,-1.5),fringe=mesh(SPH(2.6,8,6),hr,0,26.2,2.2);fringe.scale.set(1.7,.65,.8);
const smile=mesh(new THREE.TorusGeometry(1.5,.22,6,12,Math.PI),bas(0x8a3b3b),0,20.9,3.75);smile.rotation.z=Math.PI;
pl.add(torso,neck,head,hairTop,hairBack,fringe,smile);
for(const s of[-1,1]){
 pl.add(mesh(SPH(.5,6,6),bas(0x101d36),s*2.2,22.6,3.85),mesh(SPH(.7,6,6),bas(0xf0a898),s*3.2,21.2,3.3));
 pl.add(mesh(new THREE.TorusGeometry(1.9,.3,6,16),blk,s*2.2,22.9,3.95),mesh(BX(.4,.4,4.4),blk,s*4.25,22.9,1.9));
 const gl=new THREE.Mesh(new THREE.CircleGeometry(1.75,14),new THREE.MeshPhongMaterial({color:0xbfe3ff,transparent:true,opacity:.14,side:2,shininess:150}));gl.position.set(s*2.2,22.9,3.95);pl.add(gl);
 const l=new THREE.Group();l.position.set(s*2,9,0);l.add(mesh(CP(2,4),dk,0,-4.5,0),mesh(SPH(2.3,10,8),mat('#E7E7D8','#cfcfbf'),0,-8.4,.7));l.children[1].scale.set(1,.6,1.4);pl.add(l);leg.push(l);
 const a=new THREE.Group();a.position.set(s*5.9,17.5,0);a.add(mesh(CP(1.5,5),hood,0,-3.5,0),mesh(SPH(1.5,8,8),sk,0,-7.6,0));pl.add(a);arm.push(a)}
pl.add(mesh(new THREE.CylinderGeometry(.25,.25,.7,6),blk,0,23.1,4.0));pl.children[pl.children.length-1].rotation.z=Math.PI/2;
pl.scale.setScalar(.9);sc.add(pl);
const lu=new THREE.Group();lu.add(new THREE.Mesh(new THREE.TorusGeometry(6,2.6,8,20,Math.PI*1.45),bas(0xf4eeb4)));[1.5,-1.2].forEach(y=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.7,6,6),bas(0x101d36));e.position.set(-6.2,y,2.4);lu.add(e)});const lul=new THREE.PointLight(0xfff3b0,.9,100);lu.add(lul);sc.add(lu);
const boat={x:0,z:0,r:0,g:new THREE.Group()},bw=mat('#8a5a3b','#5b3a27',2);
{const bow=mesh(new THREE.ConeGeometry(8,12,4),bw,0,1,23);bow.rotation.x=Math.PI/2;const sl=mesh(BX(.6,16,11),mat('#E7E7D8','#cfcfbf'),0,17,-6),lt=new THREE.PointLight(0xffd36a,1.3,150);lt.position.set(0,9,19);
 boat.g.add(mesh(BX(16,5,34),bw,0,1,0),mesh(BX(12,3,26),mat('#a8744f','#8a5a3b',2),0,3.4,0),bow,mesh(new THREE.CylinderGeometry(.8,.8,26),bw,0,15,-6),sl,mesh(new THREE.SphereGeometry(2.2,8,6),bas(0xffe27a),0,9,19),lt);sc.add(boat.g)}
const MSG=[['Peti Pertama 🎁',['Hai Evaaan! Kamu menemukan peti pertama. Kata Lumi, orang yang penasaran itu keren.']],['Kartu Kecil 💌',['Satu hal yang aku suka darimu: kamu bisa bikin suasana jadi hangat tanpa berusaha keras.']],['Botol Pesan 🍾',['Untuk Evaaan yang manis: semoga hari ini baik padamu. Kalau belum, semoga pulau ini membantu sedikit.']],
['Peta Harta 🧭',['Kamu sudah sampai Teluk Bulan! Jangan lupa lihat langit, ya. Bintangnya lagi bagus malam ini.']],['Koleksi: Kacamata Langit 😎',['Kacamata hitam itu cocok banget buatmu. Tapi coba dilepas sebentar waktu menatap bintang, biar warnanya kelihatan asli.']],['Botol Pesan 🍾',['Kalau lelah, berhenti saja sebentar dan biarkan perahu terombang-ambing. Dunia bisa menunggu.']],
['Hadiah Taman 🌟',['Evaaan, terima kasih sudah jadi teman yang bikin tenang. Itu jarang, lho.']],['Kartu Kecil 💌',['Semoga kamu selalu dikelilingi orang-orang yang tulus. Kamu pantas mendapatkannya.']],['Botol Pesan 🍾',['Kamu sudah sejauh ini! Semoga pulau kecil ini jadi kenangan yang manis.']],['Peti Hutan 🌿',['Kunang-kunang menuntunmu ke sini, Evaaan. Kamu pandai menemukan hal-hal kecil yang indah.']],['Kartu Kecil 💌',['Kalau hari terasa berat, kamu tidak harus kuat setiap saat. Istirahatlah, dunia bisa menunggu.']],['Botol Pesan 🍾',['Semoga langkahmu ke depan selalu ditemani orang-orang yang bikin kamu tertawa lepas.']],['Peti Desa 🏘️',['Selamat datang di desa! Semoga kamu selalu punya tempat pulang yang hangat.']],['Kartu Kecil 💌',['Terima kasih sudah menjelajah sejauh ini. Kamu teman yang luar biasa, Evaaan.']],['Botol Terakhir 🍾',['Kamu menemukan semuanya! Semoga dunia kecil ini jadi kenangan yang manis. Dari temanmu 🌙']]];
const opened=new Set(JSON.parse(localStorage.getItem('chests')||'[]'));
const CY={yaw:0,pitch:.3,d:125},ct={x:0,y:0,z:0};let wk=0,riding=0,AN=[],SO=[],CH=[],W3=new THREE.Group(),fa=0;sc.add(W3);
const pts=new Map();let pd=0;
cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);if(pts.size==2){const[a,b]=[...pts.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;if(pts.size==1){CY.yaw-=dx*.006;CY.pitch=Math.min(1.3,Math.max(.12,CY.pitch+dy*.004))}else{const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);CY.d=Math.min(280,Math.max(60,CY.d*pd/d));pd=d}});
cv.addEventListener('pointerup',e=>pts.delete(e.pointerId));cv.addEventListener('pointercancel',e=>pts.delete(e.pointerId));
cv.addEventListener('wheel',e=>{e.preventDefault();CY.d=Math.min(280,Math.max(60,CY.d*(1+e.deltaY*.001)))},{passive:false});
function openChest(c){if(c.open)return;c.open=true;opened.add(c.id);localStorage.setItem('chests',JSON.stringify([...opened]));if(c.lid)c.lid.rotation.x=-1.2;if(c.gl)c.gl.intensity=0;if(c.g)c.g.visible=false;dispatchEvent(new Event('addstar'));const m=MSG[c.id];window.openGift?window.openGift(m[0],m[1]):say(m[1][0])}
const bok=(x,z)=>!(((x-M.cx)/(M.rx+14))**2+((z-M.cy)/(M.ry+14))**2<1)&&!M.D.some(d=>x>d.x-8&&x<d.x+d.w+8&&z>d.y-8&&z<d.y+d.h+8)&&Math.hypot(x-M.cx,z-M.cy)<1150;
const landPt=()=>{const dx=M.cx-boat.x,dz=M.cy-boat.z,l=Math.hypot(dx,dz);for(let r=0;r<=110;r+=6){const x=boat.x+dx/l*r,z=boat.z+dz/l*r;if(walk(x,z)&&!solid(x,z))return[x,z]}return null};
const GL=new GLTFLoader(),cacheM={};
const loadM=n=>cacheM[n]||(cacheM[n]=new Promise(r=>GL.load('assets/'+n+'.gltf',g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;if(o.material.map)o.material.map.magFilter=o.material.map.minFilter=NF}});r(g.scene)},undefined,()=>r(null))));
const putM=(grp,n,s,x=0,y=0,z=0,ry=0)=>loadM(n).then(o=>{if(!o)return;const c=o.clone(true);c.scale.setScalar(s);c.position.set(x,y,z);c.rotation.y=ry;grp.add(c)});
const swapM=(grp,n,s,x,y,z)=>loadM(n).then(o=>{if(!o)return;grp.clear();const c=o.clone(true);c.scale.setScalar(s);c.position.set(x,y,z);grp.add(c)});
function decor0(){const{cx,cy}=M,D=[];
 if(mi===0)D.push(['tent',55,cx-190,cy+60,.5],['wheelbarrow',45,cx+330,cy-30,1],['resource_lumber',45,cx-250,cy-50,0],['building_well_blue',34,cx+30,cy+20,0],['flag_blue',50,cx+140,cy+120,0]);
 if(mi===1){D.push(['building_windmill_red',60,cx-230,cy-40,.4,30]);const c=M.B.find(b=>b.cave);if(c)D.push(['rock_single_E',70,c.x-30,c.y+20,0],['rock_single_C',75,c.x+c.w+40,c.y+15,1],['rock_single_B',70,c.x+c.w+10,c.y+50,2])}
 if(mi===2)D.push(['building_church_blue',55,cx+10,cy-70,0],['building_well_blue',34,cx-120,cy+30,0],['tent',55,cx+200,cy+50,.8],['flag_blue',50,cx+60,cy+20,0]);
 D.forEach(d=>{putM(W3,d[0],d[1],d[2],G+(d[5]||0),d[3],d[4]);TR.push([d[2],d[3]]);if(d[1]>=55&&!d[0].startsWith('rock'))TR.push([d[2]-14,d[3]],[d[2]+14,d[3]])})}
const hal=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#ffe9a8ff');g.addColorStop(.3,'#ffcf6a88');g.addColorStop(1,'#ffcf6a00');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const lamp=(x,z)=>{const g=new THREE.Group(),lm=mat('#5b3a27','#3d2a1c');g.position.set(x,G,z);g.add(mesh(new THREE.CylinderGeometry(1.2,1.6,44,6),lm,0,22,0),mesh(BX(30,2,2),lm,0,44,0));const hs=[];[-1,1].forEach(s=>{g.add(mesh(new THREE.SphereGeometry(3,8,6),bas(0xffd36a),s*13,38,0));const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:hal,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));sp.scale.set(34,34,1);sp.position.set(s*13,38,0);g.add(sp);hs.push(sp)});W3.add(g);TR.push([x,z]);AN.push((dt,T)=>hs.forEach((h,i)=>h.scale.setScalar(34+Math.sin(T*5+x+i)*2)))};
function decor(){decor0();const{cx,cy}=M,D=[];
 if(mi===3)D.push(['tent',55,cx+160,cy-60,.3],['building_well_blue',34,cx-40,cy+10,0],['resource_lumber',45,cx+60,cy+80,.5],['flag_blue',50,cx-150,cy-80,0]);
 if(mi===4)D.push(['building_home_A_blue',60,cx-220,cy-60,.2],['building_home_B_blue',58,cx-90,cy-100,0],['building_home_A_red',60,cx+60,cy-80,-.1],['building_tavern_blue',52,cx+200,cy-50,-.3],['building_market_blue',48,cx-20,cy+40,0],['building_well_blue',34,cx-140,cy+60,0],['flag_blue',50,cx+140,cy+80,0]);
 D.forEach(d=>{putM(W3,d[0],d[1],d[2],G,d[3],d[4]);TR.push([d[2],d[3]]);if(d[1]>=48)TR.push([d[2]-20,d[3]],[d[2]+20,d[3]])});
 lamp(cx-90,M.sp[1]-40);lamp(cx+90,M.sp[1]-40);M.B.filter(b=>!b.lh&&!b.cave).forEach(b=>{lamp(b.x-30,b.y+18);lamp(b.x+b.w+30,b.y+18)});if(mi>=3){lamp(cx-120,cy+20);lamp(cx+120,cy+20)}}
const NPD=[
{m:0,name:'Kapten Ombak',dx:-300,dz:120,c:['#c9534f','#a8403d'],h:['#8a8a95','#6b6b75'],say:()=>{const n=got.size;if(n<5)return['Halo, Evaaan! Aku Kapten Ombak, penjaga dermaga ini.','Kudengar bintang-bintang jatuh ke seluruh pulau. Kumpulkan 5 saja, nanti kuberi hadiah.','Sekarang kamu baru punya '+n+'. Semangat!'];if(!localStorage.claimK){localStorage.claimK=1;dispatchEvent(new Event('addstar'));dispatchEvent(new Event('addstar'));return['Wah, kamu berhasil! Bintangmu sudah lebih dari 5.','Ini hadiahnya: dua bintang tambahan, dan satu nasihat dari pelaut tua.','Kalau badai datang, jangan melawan ombak. Berlayarlah pelan-pelan bersama orang yang kamu percaya, pasti sampai.']}return['Kapten bangga sama kamu, Evaaan. Jangan lupa naik perahunya, ya!']}},
{m:1,name:'Penjaga Mercusuar',dx:-80,dz:-60,c:['#e0b04f','#b88a2f'],h:['#d8d8d0','#b8b8b0'],say:()=>['Selamat malam, Evaaan. Lampu ini tidak boleh padam, supaya semua perahu bisa pulang.','Kata orang, siapa pun yang menatap bulan dari sini akan merasa lebih tenang.','Coba lihat langit sebentar. Gratis, kok.']},
{m:2,name:'Nenek Bintang',dx:120,dz:80,c:['#9a6fc0','#7a4fa0'],h:['#e8e8e8','#c8c8c8'],say:()=>['Ah, ada tamu! Di taman ini, setiap bintang adalah doa yang belum terkabul.','Semoga doa-doamu satu per satu terkabul, Nak.','Dan jangan terlalu keras pada dirimu, ya.']},
{m:3,name:'Kakek Kunang',dx:-100,dz:100,c:['#3f8a5c','#2f6b45'],h:['#c8c8b8','#a8a898'],say:()=>['Ssst... dengar? Kunang-kunang sedang bercerita.','Mereka bilang ada seorang pemuda berkacamata hitam yang suka menjelajah. Itu kamu, bukan?','Terus berjalan. Hal-hal baik biasanya ada di tikungan berikutnya.']},
{m:4,name:'Bibi Pelabuhan',dx:70,dz:130,c:['#e0736f','#c9534f'],h:['#5b3a27','#3d2a1c'],say:()=>['Selamat datang di desa kami, Evaaan! Sudah makan malam belum?','Di sini semua orang saling kenal. Dan sekarang kamu juga salah satunya.','Mampirlah kapan saja. Pintu kami selalu terbuka.']}];
let NP=[];
function npcs(){NP=[];const{cx,cy}=M;NPD.filter(d=>d.m===mi).forEach(d=>{const x=cx+d.dx,z=cy+d.dz,g=pl.clone(true);g.traverse(o=>{if(!o.isMesh)return;if(o.material===blk||o.geometry.type==='CircleGeometry')o.visible=false;if(o.material===hood)o.material=mat(d.c[0],d.c[1],2);if(o.material===hr)o.material=mat(d.h[0],d.h[1],2)});g.position.set(x,G,z);g.rotation.y=Math.PI;W3.add(g);NP.push({name:d.name,x,z,say:d.say});TR.push([x,z]);AN.push((dt,T)=>{const dd=Math.hypot(P.x-x,P.y-z),a=dd<90?Math.atan2(P.x-x,P.y-z):Math.PI;let df=a-g.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));g.rotation.y+=df*Math.min(1,dt*6);g.position.y=G+Math.sin(T*2+x)*.25})})}
function talk(n){const l=n.say();window.openGift?window.openGift(n.name+' 💬',l):say(l[0])}
const LN=120,lw=new Float32Array(LN*3),leaves=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:0xc8ea6a,size:3.5,sizeAttenuation:false,fog:false}));
for(let i=0;i<LN;i++){lw[i*3]=520+(Math.random()-.5)*400;lw[i*3+1]=G+Math.random()*90;lw[i*3+2]=380+(Math.random()-.5)*400}
leaves.geometry.setAttribute('position',new THREE.BufferAttribute(lw,3));leaves.frustumCulled=false;sc.add(leaves);
function make3d(){
 sc.remove(W3);W3=new THREE.Group();sc.add(W3);AN=[];SO=[];CH=[];riding=0;const{cx,cy,rx,ry}=M;
 sc.fog=new THREE.Fog(M.sea,420,1700);
 const gc=document.createElement('canvas');gc.width=2;gc.height=64;const gx=gc.getContext('2d'),gr=gx.createLinearGradient(0,0,0,64);gr.addColorStop(0,'#02050f');gr.addColorStop(.5,M.sea);gr.addColorStop(1,M.sea);gx.fillStyle=gr;gx.fillRect(0,0,2,64);sky.material.map=new THREE.CanvasTexture(gc);sky.material.map.colorSpace=THREE.SRGBColorSpace;sky.material.needsUpdate=true;
 water.position.set(cx,0,cy);wm.map=tex(M.sea,'#ffffff1a',90);wm.needsUpdate=true;mo.target.position.set(cx,0,cy);mo.position.set(cx-300,500,cy+250);
 boat.x=cx-60;boat.z=cy+ry+28;boat.r=0;
 const cyl=(sx,sz,h,y,m)=>{const o=mesh(new THREE.CylinderGeometry(1,1,h,48),m,cx,y,cy);o.scale.set(sx,1,sz);W3.add(o)};
 cyl(rx+6,ry+6,14,-3,mat('#6e5a44','#4d3d30',8));cyl(rx+4,ry+4,3,4.5,mat('#d9c58f','#c4b07a',40));cyl(rx-8,ry-8,3,6,mat(M.gr,M.g2,40));
 const tf=new THREE.InstancedMesh(BX(2,3,2),new THREE.MeshLambertMaterial({color:M.g2}),220),dm=new THREE.Object3D();
 for(let i=0;i<220;i++){const a=Math.random()*6.283,d=Math.sqrt(Math.random())*.95;dm.position.set(cx+Math.cos(a)*(rx-14)*d,G+1,cy+Math.sin(a)*(ry-14)*d);dm.rotation.y=Math.random()*3;dm.updateMatrix();tf.setMatrixAt(i,dm.matrix)}W3.add(tf);
 M.D.forEach(d=>{W3.add(mesh(BX(d.w,2,d.h),mat('#8a5a3b','#5b3a27',6),d.x+d.w/2,G-1.5,d.y+d.h/2));for(const px of[d.x+3,d.x+d.w-3])for(const pz of[d.y+3,d.y+d.h-3])W3.add(mesh(new THREE.CylinderGeometry(1.4,1.4,14),mat('#5b3a27','#3d2a1c'),px,-1,pz))});
 const tm=mat('#2a6040','#3d8454',3),tk=mat('#5b3a27','#3d2a1c');
 TR.forEach(t=>{const g=new THREE.Group();g.position.set(t[0],G,t[1]);g.add(mesh(new THREE.CylinderGeometry(1.8,2.4,8,6),tk,0,4,0));for(let i=0;i<3;i++)g.add(mesh(new THREE.ConeGeometry(12-i*3,13,6),tm,0,11+i*7,0));g.scale.setScalar(.9+Math.random()*.4);g.rotation.y=Math.random()*6;W3.add(g);{const nm=['tree_single_A','tree_single_B','trees_A_small','trees_B_small'][(t[0]*7+t[1]|0)%4];swapM(g,nm,nm.startsWith('trees')?20:24,0,0,0)}AN.push((dt,T)=>{g.rotation.z=Math.sin(T*1.2+t[0])*.015})});
 M.B.forEach(b=>{const w=b.w,h=b.ht,dp=w*.8,x0=b.x+w/2,cz=b.y-dp/2;
  if(b.lh){const st=document.createElement('canvas');st.width=2;st.height=8;const sx=st.getContext('2d');for(let i=0;i<8;i++){sx.fillStyle=i%2?'#E7E7D8':'#c9534f';sx.fillRect(0,i,2,1)}const t=new THREE.CanvasTexture(st);t.magFilter=t.minFilter=NF;t.colorSpace=THREE.SRGBColorSpace;
   W3.add(mesh(new THREE.CylinderGeometry(w*.3,w*.5,h,12),new THREE.MeshLambertMaterial({map:t}),x0,G+h/2,cz),mesh(BX(16,10,16),bas(0xffe27a),x0,G+h+5,cz),mesh(new THREE.ConeGeometry(13,10,8),mat('#c9534f','#7a2e35'),x0,G+h+15,cz));
   const pg=new THREE.PointLight(0xffe27a,2.2,320);pg.position.set(x0,G+h+6,cz);W3.add(pg);
   const bm=new THREE.Group(),bb=new THREE.Mesh(new THREE.CylinderGeometry(2,24,170,12,1,true),new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.1,depthWrite:false,side:2,fog:false}));bb.rotation.z=Math.PI/2;bb.position.x=85;bm.add(bb);bm.position.set(x0,G+h+6,cz);W3.add(bm);AN.push(dt=>bm.rotation.y+=dt*.8)}
  else if(b.cave){const d=mesh(new THREE.SphereGeometry(1,18,10,0,6.283,0,Math.PI/2),mat('#6b6b73','#4a4a55',4),x0,G,cz);d.scale.set(w/2,h,w/2);W3.add(d,mesh(BX(18,26,8),bas(0x0a1226),x0,G+13,b.y+w*.1+1),mesh(BX(10,5,4),bas(0xffe27a),x0,G+3,b.y+w*.1+3));const gl=new THREE.PointLight(0xffd36a,2,160);gl.position.set(x0,G+10,b.y+14);W3.add(gl);AN.push((dt,T)=>gl.intensity=1.6+Math.sin(T*4)*.5)}
  else{const hg=new THREE.Group();W3.add(hg);hg.add(mesh(BX(w,h,dp),mat('#8a5a3b','#5b3a27',2),x0,G+h/2,cz));const rf=mesh(new THREE.ConeGeometry(w*.75,h*.7,4),mat(b.r,b.rs,3),x0,G+h+h*.35,cz);rf.rotation.y=Math.PI/4;hg.add(rf,mesh(BX(10,16,1),bas(0x2a1a10),x0,G+8,b.y+.6));[-1,1].forEach(s=>hg.add(mesh(BX(10,9,1),bas(0xffe27a),x0+s*w*.28,G+h*.62,b.y+.6)));swapM(hg,b.k==='Ocean Arcade'?'building_tavern_blue':'building_market_blue',b.k==='Ocean Arcade'?62:50,x0,G,cz);const pp=(n,s,dx,dz,ry)=>putM(W3,n,s,x0+dx,G,b.y+dz,ry);pp('barrel',45,w/2+14,6,0);pp('crate_A_big',40,-w/2-16,6,.4);pp('sack',40,w/2+22,16,1);pp('crate_open',40,-w/2-10,-14,2)}});
 tg.forEach(t=>{if(!t.col)return;const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.TorusGeometry(11,1.7,8,24),bas(t.col)),new THREE.Mesh(new THREE.CircleGeometry(10,20),new THREE.MeshBasicMaterial({color:t.col,transparent:true,opacity:.22,side:2})));g.position.set(t.x,G+13,t.y);W3.add(g);const lg=new THREE.PointLight(t.col,1.2,90);lg.position.copy(g.position);W3.add(lg);AN.push((dt,T)=>{g.rotation.y+=dt*1.2;g.position.y=G+13+Math.sin(T*2)*1.5})});
 SS.forEach((p,i)=>{const id=mi+'-'+i;if(got.has(id))return;const o=mesh(new THREE.OctahedronGeometry(4.5),bas(0xffe27a),p[0],G+10,p[1]);o.scale.y=1.4;W3.add(o);SO.push({id,o});AN.push((dt,T)=>{o.rotation.y+=dt*2;o.position.y=G+10+Math.sin(T*3+i)*2})});
 const r2=rnd(mi*131+9),clr=(x,z)=>tg.every(t=>Math.hypot(x-t.x,z-t.y)>50)&&M.B.every(b=>!(x>b.x-30&&x<b.x+b.w+30&&z>b.y-80&&z<b.y+30))&&M.D.every(d=>!(x>d.x-20&&x<d.x+d.w+20&&z>d.y-20&&z<d.y+d.h+20))&&!solid(x,z);
 for(let j=0;j<3;j++){let x,z,n=0;do{const a=r2()*6.283,d=Math.sqrt(r2())*.8;x=cx+Math.cos(a)*(j<2?rx*d:rx+90);z=cy+Math.sin(a)*(j<2?ry*d:ry+90);n++}while(n<300&&j<2&&!clr(x,z));
  const id=mi*3+j,c={id,j,x,z,open:opened.has(id)};
  if(j<2){const g=new THREE.Group(),lid=new THREE.Group();g.add(mesh(BX(13,8,9),mat('#8a5a3b','#5b3a27',2),0,4,0));lid.position.set(0,8,-4.5);lid.add(mesh(BX(13,4,9),mat('#a8744f','#8a5a3b',2),0,2,4.5));g.add(lid,mesh(BX(3,3,1),bas(0xffe27a),0,7,4.8));g.position.set(x,G,z);W3.add(g);c.lid=lid;
   if(c.open)lid.rotation.x=-1.2;else{const gl=new THREE.PointLight(0xffd36a,1,70);gl.position.set(x,G+14,z);W3.add(gl);c.gl=gl;AN.push((dt,T)=>{gl.intensity=.6+Math.sin(T*3+id)*.4})}}
  else{const g=new THREE.Group(),gm=new THREE.MeshPhongMaterial({color:0x8fd6c0,transparent:true,opacity:.8});g.add(mesh(new THREE.CylinderGeometry(3,3,9,8),gm),mesh(new THREE.CylinderGeometry(1,1,5,6),gm,0,7,0));const gl=new THREE.PointLight(0x8fd6c0,.8,70);g.add(gl);g.position.set(x,2,z);if(c.open)g.visible=false;W3.add(g);c.g=g;AN.push((dt,T)=>{g.position.y=2+Math.sin(T*2+id)*1.6;g.rotation.z=.4+Math.sin(T*1.5)*.15})}
  CH.push(c)}
  decor();npcs();
}
function build(i){build0(i);make3d();ct.x=P.x;ct.z=P.y;ct.y=G+13;busy=busy}
function update(dt){
 const m=MOD.classList.contains('on')||busy,sy=Math.sin(CY.yaw),cw=Math.cos(CY.yaw);
 let ix=m?0:((keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+jv.x),iy=m?0:((keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+jv.y);
 const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}
 if(!m)CY.yaw+=((keys.x?1:0)-(keys.z?1:0))*dt*1.8;
 const dx=ix*cw+iy*sy,dz=-ix*sy+iy*cw,spd=riding?115:SP,k=Math.min(1,dt*(riding?3:10));
 P.vx+=(dx*spd-P.vx)*k;P.vy+=(dz*spd-P.vy)*k;const nx=P.x+P.vx*dt,nz=P.y+P.vy*dt;
 if(riding){if(bok(nx,P.y))P.x=nx;else P.vx=0;if(bok(P.x,nz))P.y=nz;else P.vy=0;boat.x=P.x;boat.z=P.y}
 else{if(ok(nx,P.y))P.x=nx;else P.vx=0;if(ok(P.x,nz))P.y=nz;else P.vy=0}
 const sp2=Math.hypot(P.vx,P.vy);if(sp2>8){let d=Math.atan2(P.vx,P.vy)-fa;d=Math.atan2(Math.sin(d),Math.cos(d));fa+=d*Math.min(1,dt*10);if(riding)boat.r=fa}
 wk+=(Math.min(1,sp2/60)-wk)*Math.min(1,dt*8);const bobY=riding?0:Math.abs(Math.sin(T*11))*wk*.9,sw=riding?0:Math.sin(T*11)*wk*.9;
 boat.g.position.set(boat.x,1.2+Math.sin(T*1.8)*.8,boat.z);boat.g.rotation.set(Math.sin(T*1.5)*.05,boat.r,Math.cos(T*1.3)*.05,'YXZ');
 pl.position.set(P.x,riding?boat.g.position.y+3:G+bobY,P.y);pl.rotation.order='YXZ';pl.rotation.y=fa;pl.rotation.x=(riding?0:.14)*wk;torso.scale.y=1+Math.sin(T*2)*.015*(1-wk);leg[0].rotation.x=sw;leg[1].rotation.x=-sw;arm[0].rotation.x=-sw;arm[1].rotation.x=sw;arm[0].rotation.z=.06+Math.sin(T*1.6)*.03*(1-wk);arm[1].rotation.z=-.06-Math.sin(T*1.6)*.03*(1-wk);
 const lk=Math.min(1,dt*3.5);L.x+=(P.x+cw*20-L.x)*lk;L.y+=(P.y-sy*20-L.y)*lk;lu.position.set(L.x,G+26+Math.sin(T*2.5)*3+(riding?3:0),L.y);lu.lookAt(cm.position);
 ct.x+=(P.x-ct.x)*Math.min(1,dt*8);ct.y+=((riding?4:G)+13-ct.y)*Math.min(1,dt*6);ct.z+=(P.y-ct.z)*Math.min(1,dt*8);
 const cp=Math.cos(CY.pitch);cm.position.set(ct.x+sy*cp*CY.d,ct.y+Math.sin(CY.pitch)*CY.d,ct.z+cw*cp*CY.d);cm.fov=55+wk*4;cm.updateProjectionMatrix();cm.lookAt(ct.x,ct.y,ct.z);skyG.position.set(cm.position.x,0,cm.position.z);
 const pa=wg.attributes.position;for(let i=0;i<pa.count;i++){const wx=pa.getX(i)+water.position.x,wz=pa.getZ(i)+water.position.z;pa.setY(i,Math.sin(wx*.03+T*1.2)*1.5+Math.cos(wz*.04+T*1.5)*1.5)}pa.needsUpdate=true;
 AN.forEach(f=>f(dt,T));for(let i=0;i<LN;i++){const j=i*3;lw[j]+=Math.sin(T*.7+i)*dt*8;lw[j+1]-=dt*(4+i%5);lw[j+2]+=Math.cos(T*.5+i)*dt*5;if(lw[j+1]<G)lw[j+1]=G+90;if(lw[j]-P.x>200)lw[j]-=400;if(lw[j]-P.x<-200)lw[j]+=400;if(lw[j+2]-P.y>200)lw[j+2]-=400;if(lw[j+2]-P.y<-200)lw[j+2]+=400}leaves.geometry.attributes.position.needsUpdate=true;
 SO=SO.filter(s=>{if(!riding&&Math.hypot(P.x-s.o.position.x,P.y-s.o.position.z)<14){got.add(s.id);localStorage.setItem('wstars',JSON.stringify([...got]));W3.remove(s.o);dispatchEvent(new Event('addstar'));say('Dapat bintang! ✨');return false}return true});
 let c=[];
 if(riding){c=CH.filter(x=>x.j===2&&!x.open).map(x=>({x:x.x,y:x.z,r:34,t:'AMBIL BOTOL PESAN',act:()=>openChest(x)}));const lp=landPt();if(lp)c.push({x:boat.x,y:boat.z,r:999,t:'TURUN KE DARAT',act:()=>{riding=0;P.x=lp[0];P.y=lp[1];P.vx=P.vy=0;say('Sampai di darat!')}})}
 else{c=[...tg.map(t=>({...t,r:28,t:t.col?'PERGI KE '+t.l.toUpperCase():t.k.toUpperCase()})),...CH.filter(x=>x.j<2&&!x.open).map(x=>({x:x.x,y:x.z,r:26,t:'BUKA PETI',act:()=>openChest(x)})),...NP.map(n=>({x:n.x,y:n.z,r:30,t:'BICARA: '+n.name.toUpperCase(),act:()=>talk(n)})),{x:boat.x,y:boat.z,r:46,t:'NAIK PERAHU',act:()=>{riding=1;P.x=boat.x;P.y=boat.z;P.vx=P.vy=0;say('Berlayar! Lihat langitnya ✨')}}]}
 near=c.find(t=>Math.hypot(P.x-t.x,P.y-t.y)<t.r)||null;
 hint.classList.toggle('on',!!near&&!m);if(near)hint.textContent=(matchMedia('(pointer:coarse)').matches?'Ketuk A: ':'Tekan E: ')+near.t;
 if(qt>0)qt-=dt;else if(Math.random()<dt/9)say(['Geser layar untuk memutar kamera 🎥','Ada peti harta tersembunyi!','Coba naik perahu 🛶','Evaaan keren banget 😎'][Math.random()*4|0]);
 const v=lu.position.clone().project(cm);qb.style.display=qt>0&&v.z<1?'block':'none';qb.textContent=quip;qb.style.left=(v.x*.5+.5)*innerWidth+'px';qb.style.top=(-v.y*.5+.5)*innerHeight-22+'px';
}
build(0);setTimeout(()=>say('Geser layar untuk memutar kamera 🎥'),1500);
requestAnimationFrame(function f(ts){requestAnimationFrame(f);const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(I.classList.contains('hide'))return;T+=dt;update(dt);(composer?composer.render():ren.render(sc,cm))});
})();
