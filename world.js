(()=>{
const I=document.getElementById('island'),cv=document.createElement('canvas'),g=cv.getContext('2d'),MOD=document.getElementById('mod');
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
 D:[{k:'Message Dock',x:20,y:420,w:140,h:30,t:[40,435]},{k:'Memory Pier',x:880,y:380,w:140,h:30,t:[1000,395]}],P:[{to:1,x:520,y:625},{to:2,x:230,y:540}]},
{n:'Teluk Bulan',pc:'#8BBBD3',cx:520,cy:380,rx:420,ry:270,sea:'#0b1530',gr:'#2f6b5a',g2:'#3d8070',sp:[520,560],ns:8,nt:22,
 B:[{k:'Moonlight Spot',x:488,y:270,w:44,ht:90,lh:1},{k:'Treasure Cave',x:720,y:470,w:110,ht:64,cave:1}],D:[],P:[{to:0,x:300,y:560},{to:2,x:800,y:300}]},
{n:'Taman Bintang',pc:'#f0a8d0',cx:520,cy:380,rx:400,ry:260,sea:'#1b1a40',gr:'#4b4f8c',g2:'#5d62a3',sp:[520,520],ns:14,nt:14,B:[],D:[],P:[{to:0,x:520,y:600},{to:1,x:300,y:330}]}];
const rnd=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const SP=84,P={x:0,y:0,vx:0,vy:0,f:1},L={x:0,y:0},cam={x:0,y:0};
let M,mi=0,TR=[],SS=[],tg=[],s=3,T=0,last=0,jv={x:0,y:0},act=0,near=null,quip='',qt=0,pt=[],busy=0;
const got=new Set(JSON.parse(localStorage.getItem('wstars')||'[]')),keys={};
function build(i){M=MAPS[i];mi=i;const r=rnd(i*77+5),ins=()=>{const a=r()*6.283,d=Math.sqrt(r())*.84;return[M.cx+Math.cos(a)*M.rx*d,M.cy+Math.sin(a)*M.ry*d]};
 tg=[...M.B.map(b=>({k:b.k,x:b.x+b.w/2,y:b.y+14})),...M.D.map(d=>({k:d.k,x:d.t[0],y:d.t[1]})),...M.P.map(p=>({k:'map:'+p.to,x:p.x,y:p.y,col:MAPS[p.to].pc,l:MAPS[p.to].n}))];
 const far=(p,m)=>[...tg,{x:M.sp[0],y:M.sp[1]}].every(t=>Math.hypot(p[0]-t.x,p[1]-t.y)>m)&&M.B.every(b=>!(p[0]>b.x-30&&p[0]<b.x+b.w+30&&p[1]>b.y-70&&p[1]<b.y+30))&&M.D.every(d=>!(p[0]>d.x-20&&p[0]<d.x+d.w+20&&p[1]>d.y-20&&p[1]<d.y+d.h+20));
 SS=[];while(SS.length<M.ns){const p=ins();if(far(p,50))SS.push(p)}
 TR=[];for(let n=0;TR.length<M.nt&&n<900;n++){const p=ins();if(far(p,48)&&TR.every(t=>Math.hypot(p[0]-t[0],p[1]-t[1])>36))TR.push(p)}
 P.x=cam.x=L.x=M.sp[0];P.y=cam.y=L.y=M.sp[1];P.vx=P.vy=0}
const walk=(x,y)=>((x-M.cx)/(M.rx-8))**2+((y-M.cy)/(M.ry-8))**2<1||M.D.some(d=>x>=d.x&&x<=d.x+d.w&&y>=d.y&&y<=d.y+d.h);
const solid=(x,y)=>M.B.some(b=>x>b.x-4&&x<b.x+b.w+4&&y>b.y-12&&y<b.y+4)||TR.some(t=>Math.hypot(x-t[0],y-t[1])<8);
const ok=(x,y)=>walk(x,y)&&!solid(x,y);
const rs=()=>{s=Math.max(2,Math.round(innerHeight/240));cv.width=Math.ceil(innerWidth/s);cv.height=Math.ceil(innerHeight/s)};rs();addEventListener('resize',rs);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(I.classList.contains('hide')||MOD.classList.contains('on'))return;if(k.startsWith('arrow')||k===' ')e.preventDefault();keys[k]=1;if(['e',' ','enter'].includes(k))enter()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
const jm=e=>{const r=joy.getBoundingClientRect();let dx=e.clientX-r.left-60,dy=e.clientY-r.top-60;const l=Math.hypot(dx,dy),m=Math.min(l,40);if(l){dx=dx/l*m;dy=dy/l*m}kn.style.transform=`translate(${dx}px,${dy}px)`;jv={x:dx/40,y:dy/40}};
joy.onpointerdown=e=>{act=1;joy.setPointerCapture(e.pointerId);jm(e)};joy.onpointermove=e=>act&&jm(e);joy.onpointerup=joy.onpointercancel=()=>{act=0;jv={x:0,y:0};kn.style.transform=''};
$('abtn').onclick=()=>enter();
const ml=$('maplist');ml.innerHTML=MAPS.map((m,i)=>`<button class="pxbtn" data-m="${i}">${i+1}. ${m.n.toUpperCase()}</button>`).join('');
$('mapbtn').onclick=()=>ml.classList.toggle('on');ml.onclick=e=>{const b=e.target.closest('[data-m]');if(b){ml.classList.remove('on');go(+b.dataset.m)}};
function go(i){if(busy||MOD.classList.contains('on'))return;busy=1;$('fade').classList.add('on');setTimeout(()=>{build(i);$('fade').classList.remove('on');const b=$('bn');b.textContent='🗺 '+M.n.toUpperCase();b.classList.add('on');setTimeout(()=>b.classList.remove('on'),2400);busy=0},380)}
function enter(){if(!near||busy)return;if(near.k.startsWith('map:'))return go(+near.k.slice(4));const b=document.querySelector(`.hotspot[data-k="${near.k}"]`);if(b){P.vx=P.vy=0;jv={x:0,y:0};b.click()}}
const spark=(x,y,n=10)=>{for(let i=0;i<n;i++)pt.push({x,y,vx:(Math.random()-.5)*70,vy:-Math.random()*60,l:.8})};
const say=t=>{quip=t;qt=3.2},Q=['Ayo jelajah!','Ada bintang di mana-mana ⭐','Coba buka peta 🗺','Evaaan, semangat ya!','Hihi~'];
function update(dt){
  const m=MOD.classList.contains('on')||busy;
  let ix=m?0:((keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+jv.x),iy=m?0:((keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+jv.y);
  const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}
  const k=Math.min(1,dt*10);P.vx+=(ix*SP-P.vx)*k;P.vy+=(iy*SP-P.vy)*k;if(Math.abs(ix)>.2)P.f=ix>0?1:-1;
  const nx=P.x+P.vx*dt,ny=P.y+P.vy*dt;if(ok(nx,P.y))P.x=nx;else P.vx=0;if(ok(P.x,ny))P.y=ny;else P.vy=0;
  const kc=Math.min(1,dt*5);cam.x+=(P.x-cam.x)*kc;cam.y+=(P.y-cam.y)*kc;
  const lk=Math.min(1,dt*3.5);L.x+=(P.x-P.f*16-L.x)*lk;L.y+=(P.y-26+Math.sin(T*2.5)*3-L.y)*lk;
  near=tg.find(t=>Math.hypot(P.x-t.x,P.y-t.y)<28)||null;
  hint.classList.toggle('on',!!near&&!m);if(near)hint.textContent=(matchMedia('(pointer:coarse)').matches?'Ketuk A: ':'Tekan E: ')+(near.l?'PERGI KE '+near.l.toUpperCase():near.k.toUpperCase());
  SS.forEach((p,i)=>{const id=mi+'-'+i;if(!got.has(id)&&Math.hypot(P.x-p[0],P.y-p[1])<13){got.add(id);localStorage.setItem('wstars',JSON.stringify([...got]));spark(p[0],p[1],16);dispatchEvent(new Event('addstar'));say('Dapat bintang! ✨')}});
  if(qt>0)qt-=dt;else if(Math.random()<dt/8)say(Q[Math.random()*Q.length|0]);
  pt=pt.filter(p=>(p.l-=dt)>0);pt.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=100*dt});
}
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
const poly=(c,...p)=>{g.fillStyle=c;g.beginPath();g.moveTo(Math.round(p[0]),Math.round(p[1]));for(let i=2;i<p.length;i+=2)g.lineTo(Math.round(p[i]),Math.round(p[i+1]));g.fill()};
const box=(x,y,w,h,f,sd,t)=>{R(x,y-h,w,h,f);poly(sd,x+w,y,x+w,y-h,x+w+9,y-h-6,x+w+9,y-6);poly(t,x,y-h,x+w,y-h,x+w+9,y-h-6,x+9,y-h-6)};
const sh=(x,y,rx,ry)=>{g.globalAlpha=.3;g.fillStyle='#000';g.beginPath();g.ellipse(x+5,y+2,rx,ry,0,0,7);g.fill();g.globalAlpha=1};
const el=(c,x,y,rx,ry)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
const LUMI=["....11111...","..1111111...",".111111.....",".11111......","111111......","111111......","111111......",".11111......",".111111.....","..1111111...","....11111..."];
function draw(){
  const W=cv.width,H=cv.height,ox=Math.round(W/2-cam.x),oy=Math.round(H/2-cam.y),{cx,cy,rx,ry}=M;
  g.setTransform(1,0,0,1,0,0);R(0,0,W,H,M.sea);g.translate(ox,oy);
  g.globalAlpha=.13;for(let y=Math.floor((cam.y-H/2)/14)*14;y<cam.y+H/2;y+=14)for(let x=Math.floor((cam.x-W/2)/22)*22;x<cam.x+W/2;x+=22)R(x+Math.sin(T*1.3+y*.3+x*.04)*5,y,10,2,'#fff');g.globalAlpha=1;
  g.globalAlpha=.3;el('#000',cx+8,cy+34,rx+8,ry+8);g.globalAlpha=.2+.12*Math.sin(T*2);el('#E7E7D8',cx,cy+10,rx+16+Math.sin(T*2)*3,ry+16+Math.sin(T*2)*3);g.globalAlpha=1;
  el('#4d3d30',cx,cy+22,rx+6,ry+6);el('#6e5a44',cx,cy+13,rx+6,ry+6);el('#d9c58f',cx,cy,rx+4,ry+4);el(M.gr,cx,cy,rx-16,ry-16);
  for(let i=0;i<90;i++){const a=i*2.4,r=(i%9)/9;R(cx+Math.cos(a)*(rx-34)*r,cy+Math.sin(a)*(ry-34)*r,4,2,M.g2)}
  M.D.forEach(d=>{R(d.x,d.y+d.h,d.w,6,'#3d2a1c');R(d.x,d.y,d.w,d.h,'#8a5a3b');for(let x=d.x;x<d.x+d.w;x+=9)R(x,d.y,1,d.h,'#5b3a27');R(d.x,d.y,d.w,3,'#a8744f')});
  tg.forEach(t=>{if(!t.col)return;g.globalAlpha=.35+.25*Math.sin(T*3);for(let i=0;i<3;i++){g.strokeStyle=t.col;g.lineWidth=2;g.beginPath();g.ellipse(t.x,t.y,10+i*5+Math.sin(T*2+i)*2,5+i*2.5,0,0,7);g.stroke()}g.globalAlpha=1;R(t.x-1,t.y-14-(T*20+t.x)%16,2,2,t.col)});
  SS.forEach((p,i)=>{if(got.has(mi+'-'+i))return;const b=Math.sin(T*3+i)*2;sh(p[0],p[1]+2,4,2);R(p[0]-1,p[1]-9+b,2,7,'#ffe27a');R(p[0]-4,p[1]-6+b,8,2,'#ffe27a');R(p[0]-1,p[1]-6+b,2,2,'#fff')});
  const O=[];
  TR.forEach(t=>O.push([t[1],()=>{sh(t[0]+2,t[1],11,4);R(t[0]-2,t[1]-8,5,8,'#5b3a27');const w=Math.sin(T*1.5+t[0])*1.2;for(let i=0;i<4;i++){const wd=24-i*5,y=t[1]-9-i*8;R(t[0]-wd/2+w*i/3,y,wd,9,'#2a6040');R(t[0]-wd/2+w*i/3,y,wd/2,9,'#3d8454');R(t[0]-wd/2+w*i/3,y,wd,2,'#4a9a63')}}]));
  M.B.forEach(b=>O.push([b.y,()=>{const x=b.x,y=b.y,w=b.w,h=b.ht;sh(x+w/2,y,w/2+8,6);
    if(b.lh){const c=x+w/2;for(let i=0;i<8;i++){const wd=w-i*2.6,yy=y-i*h/8;R(c-wd/2,yy-h/8,wd,h/8+1,i%2?'#E7E7D8':'#c9534f');R(c+wd/6,yy-h/8,wd/3,h/8+1,'#0004')}R(c-9,y-h-12,18,12,'#ffe27a');R(c-12,y-h-16,24,5,'#c9534f');g.globalAlpha=.22+.2*Math.sin(T*3);el('#ffe27a',c,y-h-6,34,24);g.globalAlpha=1;R(c-4,y-16,8,16,'#5b3a27')}
    else if(b.cave){const c=x+w/2;g.fillStyle='#6b6b73';g.beginPath();g.ellipse(c,y,w/2,h,0,Math.PI,0);g.fill();g.fillStyle='#8b8b95';g.beginPath();g.ellipse(c-8,y-4,w/3,h*.8,0,Math.PI,0);g.fill();g.fillStyle='#4a4a55';g.beginPath();g.ellipse(c+w/4,y,w/4,h*.7,0,Math.PI*1.2,0);g.fill();g.fillStyle='#101D36';g.beginPath();g.ellipse(c,y,15,26,0,Math.PI,0);g.fill();R(c-6,y-6,12,6,'#ffe27a');R(c-2,y-9,4,3,'#fff')}
    else{box(x,y,w,h,'#8a5a3b','#6a4229','#a8744f');box(x-5,y-h,w+10,12,b.r,b.rs,b.c);R(x+w/2-6,y-16,12,16,'#2a1a10');R(x+9,y-h+9,11,9,'#ffe27a');R(x+w-20,y-h+9,11,9,'#ffe27a')}}]));
  O.push([P.y,()=>{const mv=Math.hypot(P.vx,P.vy)>8,b=mv?Math.abs(Math.sin(T*12))*1.5:Math.sin(T*2)*.5,st=mv&&Math.sin(T*12)>0;sh(P.x,P.y,6,2.5);g.save();g.translate(Math.round(P.x),Math.round(P.y));g.scale(P.f,1);
    R(-3,-5,2,5-(st?1:0),'#2a3a5c');R(1,-5,2,5-(st?0:1),'#1d2a46');R(-4,-11-b,8,7,'#8BBBD3');R(1,-11-b,3,7,'#6a9bb3');R(-4,-6-b,8,2,'#E7E7D8');R(-3,-17-b,6,6,'#f0c9a0');R(1,-17-b,2,6,'#d8ae85');R(-3,-17-b,6,2,'#5b3a27');R(1,-14-b,1,1,'#101D36');g.restore()}]);
  O.push([L.y+999,()=>{g.save();g.translate(Math.round(L.x-6),Math.round(L.y-5));g.globalAlpha=.3+.1*Math.sin(T*3);el('#fff8c9',5,5,13,13);g.globalAlpha=1;
    LUMI.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='1')R(x,y,1,1,x<2?'#fffbe0':'#f4eeb4')}));const bl=Math.sin(T*1.7)>.97?1:2;R(2,4,1,bl,'#101D36');R(4,4,1,bl,'#101D36');R(3,7,1,1,'#101D36');g.restore();
    if(qt>0){g.font='bold 8px Nunito,sans-serif';const w=g.measureText(quip).width+8,x=Math.round(L.x-w/2),y=Math.round(L.y-26);R(x,y,w,12,'#E7E7D8');R(L.x-2,y+12,4,3,'#E7E7D8');g.fillStyle='#101D36';g.fillText(quip,x+4,y+9)}}]);
  O.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
  pt.forEach(p=>R(p.x,p.y,2,2,'#ffe27a'));
  for(let i=0;i<20;i++){g.globalAlpha=.5+.5*Math.sin(T*3+i);R(cx+Math.sin(T*.3+i*7)*rx*.9,cy+Math.cos(T*.4+i*3)*ry*.8,2,2,'#ffe27a')}g.globalAlpha=1;
}
build(0);
requestAnimationFrame(function f(ts){requestAnimationFrame(f);const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(I.classList.contains('hide'))return;T+=dt;update(dt);draw()});
})();
