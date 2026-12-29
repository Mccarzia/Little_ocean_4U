(()=>{
const I=document.getElementById('island'),MOD=document.getElementById('mod')||document.createElement('div'),$=s=>document.getElementById(s);
const cv=document.createElement('canvas');I.insertBefore(cv,I.firstChild);const g=cv.getContext('2d');
document.head.insertAdjacentHTML('beforeend',`<style>#island canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:1;touch-action:none}#island .scene,#lumiIsland{display:none!important}
#hint{position:absolute;bottom:24px;left:50%;transform:translateX(-50%);z-index:6;font-family:var(--px);font-size:10px;background:var(--cream);color:var(--navy);padding:10px 12px;box-shadow:0 4px 0 var(--moon);opacity:0;transition:opacity .2s;pointer-events:none;text-align:center;line-height:1.6;max-width:86vw}#hint.on{opacity:1}
#joy{position:absolute;left:18px;bottom:18px;width:120px;height:120px;border-radius:50%;background:#8bbbd333;border:3px solid var(--moon);z-index:6;touch-action:none;display:none}#knob{position:absolute;left:40px;top:40px;width:40px;height:40px;border-radius:50%;background:var(--cream);pointer-events:none}
.rb{position:absolute;z-index:6;width:68px;height:68px;border-radius:50%;display:none;font-family:var(--px);font-size:16px;background:var(--cream);color:var(--navy);border:0;box-shadow:0 5px 0 var(--moon);touch-action:manipulation}#abtn{right:20px;bottom:30px}#jbtn{right:100px;bottom:18px}
#mapbtn{position:absolute;top:12px;right:12px;z-index:6;font-size:11px;padding:12px 14px}#repeatbtn{position:absolute;top:104px;left:12px;z-index:6;font-size:8px;padding:12px 8px;white-space:nowrap}#stc{position:absolute;top:70px;left:14px;z-index:6;font-family:var(--px);font-size:11px;color:#ffe27a;text-shadow:2px 2px 0 var(--navy)}
#maplist{position:absolute;top:72px;right:12px;z-index:7;display:none;flex-direction:column;gap:8px;background:var(--deep);padding:12px;box-shadow:0 0 0 3px var(--moon)}#maplist.on{display:flex}#maplist .pxbtn{font-size:10px;text-align:left;margin:0;padding:11px 12px}
#fade{position:absolute;inset:0;background:#101D36;opacity:0;pointer-events:none;transition:opacity .35s;z-index:7}#fade.on{opacity:1}
#bn{position:absolute;top:70px;left:50%;transform:translateX(-50%);font-family:var(--px);font-size:12px;color:var(--cream);text-shadow:3px 3px 0 var(--navy);z-index:6;opacity:0;transition:opacity .5s;white-space:nowrap}#bn.on{opacity:1}
.mbox .face[src*="macha_character"]{height:84px;object-fit:cover;object-position:top}
@media(max-width:480px){.mbox .face[src*="macha_character"]{height:60px}}
@media(pointer:coarse){#joy,.rb{display:block}#hint{bottom:150px}}</style>`);
I.insertAdjacentHTML('beforeend','<div id="hint"></div><div id="joy"><div id="knob"></div></div><button class="rb" id="abtn">E</button><button class="rb" id="jbtn">▲</button><button class="pxbtn" id="repeatbtn">↻ ULANGI PENGUMPULAN</button><button class="pxbtn" id="mapbtn">🗺 PETA</button><div id="maplist"></div><div id="bn"></div><div id="stc"></div><div id="fade"></div>');
const hint=$('hint'),joy=$('joy'),kn=$('knob');
// ---------- data dunia ----------
const WW=3000,BAY=[1000,1730],WALK=[[0,1080],[1650,WW-20]],BW=1100,BE=1630;
const PLACES=[['Jembatan Bulan',120],['Arcade House',545],['Ocean Radio',790],['Message Dock',1040],['Memory Pier',1700],['Treasure Cave',2000],['Moonlight Spot',2470]];
const LAMPS=[90,215,420,640,765,935,1040,1690,1850,2150,2300,2650],BENCH=[150,1780],TREES=[[40,1],[700,.8],[1830,1],[1990,.85],[2230,1.1],[2580,.9],[2800,1]];
const BUSH=[100,330,690,860,1790,1920,2100,2330,2620,2760,500,1480];
const SPOTS={'Ocean Arcade':545,'Ocean Radio':790,'Message Dock':1040,'Memory Pier':1700,'Treasure Cave':2000,'Moonlight Spot':2470};
const MSG=[['Peti Pertama 🎁','Hai Evaaan! Kamu menemukan peti pertama. Kata Lumi, orang yang penasaran itu keren.'],['Kartu Kecil 💌','Satu hal yang aku suka darimu: kamu bisa bikin suasana jadi hangat tanpa berusaha keras.'],['Koleksi: Kacamata Langit 😎','Kacamata itu cocok banget buatmu. Tapi coba dilepas sebentar waktu menatap bulan, biar warnanya kelihatan asli.'],['Hadiah Seberang 🌟','Evaaan, terima kasih sudah jadi teman yang bikin tenang. Itu jarang, lho.'],['Kartu Kecil 💌','Semoga kamu selalu dikelilingi orang-orang yang tulus. Kamu pantas mendapatkannya.'],['Peti Terakhir 🎀','Kamu menemukan semuanya! Semoga dunia kecil ini jadi kenangan yang manis. Dari temanmu 🌙'],['Peti Kunang-kunang ✨','Hei, jangan lupa istirahat sebentar dan minum air, ya. Kamu sudah menjelajah jauh banget!'],['Peti Kejutan 🎁','Kamu mungkin nggak sadar, tapi kehadiranmu sering bikin hari orang lain terasa lebih ringan.'],['Peti Pantai 🐚','Semoga hari ini ada hal kecil yang bikin kamu tersenyum. Kalau belum, semoga surat ini jadi salah satunya 💙'],['Peti Bulan 🌙','Kalau capek, berhenti dulu juga nggak apa-apa. Aku tetap bangga sama setiap langkahmu.']];
const CH=[[330,0],[430,6],[735,1],[870,7],[1850,2],[2040,8],[2150,3],[2580,9],[2700,4]].map(a=>({x:a[0],id:a[1],open:false})),BOTTLE={x:1380,id:5,open:false};
const NPC=[{n:'Kapten Ombak',x:935,s:'npc_kapten',say:()=>{const n=got.size;if(n<5)return['Halo, Evaaan! Aku Kapten Ombak, penjaga dermaga ini.','Kudengar bintang-bintang jatuh di seluruh pulau. Kumpulkan 5 saja, nanti kuberi hadiah.','Sekarang kamu baru punya '+n+'. Semangat!'];if(!localStorage.claimK2){localStorage.claimK2=1;dispatchEvent(new Event('addstar'));dispatchEvent(new Event('addstar'));return['Wah, kamu berhasil! Bintangmu sudah lebih dari 5.','Ini hadiahnya: dua bintang tambahan, dan satu nasihat dari pelaut tua.','Kalau badai datang, jangan melawan ombak. Berlayarlah pelan-pelan bersama orang yang kamu percaya.']}return['Kapten bangga sama kamu, Evaaan. Jangan lupa naik perahunya, ya!']}},
{n:'Kakek Kunang',x:690,s:'npc_kakek',say:()=>['Ssst... dengar? Kunang-kunang sedang bercerita.','Mereka bilang ada pemuda berkacamata yang suka menjelajah. Itu kamu, bukan?','Terus berjalan. Hal-hal baik biasanya ada di tikungan berikutnya.']},
{n:'Nenek Bintang',x:1900,s:'npc_nenek',say:()=>['Ah, ada tamu! Di sini, setiap bintang adalah doa yang belum terkabul.','Semoga doa-doamu satu per satu terkabul, Nak.','Dan jangan terlalu keras pada dirimu, ya.']},
{n:'Penjaga Mercusuar',x:2400,s:'npc_penjaga',say:()=>['Selamat malam, Evaaan. Lampu itu tidak boleh padam, supaya semua perahu bisa pulang.','Kata orang, siapa pun yang menatap bulan dari sini akan merasa lebih tenang.','Coba lihat langit sebentar. Gratis, kok.']}];
const SP_NAMES='idle idle34 walkR side back sit read lie run1 run2 jump cat thumb npc_kapten npc_penjaga npc_nenek npc_kakek macha_character ic_dots ic_heart ic_q ic_scribble ic_star ic_sparkle'.split(' '),SPR={};
const worldScript=[...document.scripts].find(script=>script.src.endsWith('/world.js'));
const worldBase=new URL('.',worldScript?worldScript.src:document.baseURI);
const spriteFallbackBase=new URL('sprites/',worldBase);
const got=new Set(JSON.parse(localStorage.getItem('stars2')||'[]')),opened=new Set(JSON.parse(localStorage.getItem('chests2')||'[]'));
CH.forEach(c=>c.open=opened.has(c.id));BOTTLE.open=opened.has(5);
const STARS=[[180,34],[330,52],[470,30],[690,44],[900,58],[1250,30],[1500,36],[1790,32],[2100,56],[2380,40]].map((p,i)=>({x:p[0],h:p[1],id:'s'+i,t:got.has('s'+i)}));
// ---------- util ----------
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const fr=(c,col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)};
const disc=(c,cx,cy,r,col)=>{c.fillStyle=col;for(let dy=-r;dy<=r;dy++){const hw=Math.floor(Math.sqrt(r*r-dy*dy));c.fillRect(cx-hw,cy+dy,2*hw+1,1)}};
const glow=(()=>{const c=mk(64,64),x=c.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,230,150,.9)');r.addColorStop(.35,'rgba(255,200,100,.35)');r.addColorStop(1,'rgba(255,200,100,0)');x.fillStyle=r;x.fillRect(0,0,64,64);return c})();
const glow2=(()=>{const c=mk(64,64),x=c.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(120,220,255,.8)');r.addColorStop(1,'rgba(120,220,255,0)');x.fillStyle=r;x.fillRect(0,0,64,64);return c})();
// ---------- state ----------
let s=3,VW=400,VH=240,GY=196,T=0,last=0,cam=0,jv=0,near=null,busy=0,quip='',qt=0,emo=null,idle=0,landT=0;
const keys={},P={x:120,y:0,vx:0,vy:0,f:1,on:1,riding:0},boat={x:BW,dock:'W'},L={x:100,y:-60},LV=[];
const macha={x:120,destination:120,direction:1,mode:'hidden',timer:8,visible:false,gift:0,walks:0};
let sky,layers=[],tilesC,treeC,bushC,bld={},moonX=0,clouds,vig;
// ---------- seni pixel (dibuat sekali) ----------
function ridge(par,base,amp,col,hl,seed,trees){const w=VW+Math.ceil(WW*par)+8,c=mk(w,VH),x=c.getContext('2d'),r=rng(seed),ph=[r()*9,r()*9,r()*9];
 for(let i=0;i<w;i++){const h=trees?amp*(.5+.5*Math.sin(i/55+ph[0]))*.7:amp*(.25+.5*Math.abs(Math.sin(i/(95+ph[0]*4)+ph[0]))+.25*Math.abs(Math.sin(i/37+ph[1]))),y=Math.floor(base-h);fr(x,col,i,y,1,VH-y);fr(x,hl,i,y,1,2);if(r()<.08)fr(x,hl,i,y+2+(r()*6|0),1,1)}
 if(trees)for(let i=0;i<w;i+=10+(r()*12|0)){const h=amp*(.5+.5*Math.sin(i/55+ph[0]))*.7,y=Math.floor(base-h),rad=7+(r()*7|0);disc(x,i,y-rad+4,rad,col);for(let k=0;k<7;k++)fr(x,hl,i-rad+(r()*rad*2|0),y-rad*2+4+(r()*rad|0),1,1);if(r()<.12)fr(x,'#ffd36a',i,y+8,1,1)}
 return c}
function build(){
 VH=cv.height;VW=cv.width;GY=VH-46;
 // langit
 sky=mk(VW,VH);let x=sky.getContext('2d');const bands=['#071127','#0a1631','#0d1d3d','#122648','#17305a','#1d3b6a','#254a7c'];bands.forEach((c,i)=>fr(x,c,0,i*(VH/bands.length),VW,Math.ceil(VH/bands.length)+1));
 moonX=Math.round(VW*.52);const my=Math.round(VH*.24);
 const hg=x.createRadialGradient(moonX,my,10,moonX,my,90);hg.addColorStop(0,'rgba(255,205,90,.45)');hg.addColorStop(1,'rgba(255,205,90,0)');x.fillStyle=hg;x.fillRect(0,0,VW,VH);
 disc(x,moonX,my,27,'#e2ae3f');const r=rng(7);for(let i=0;i<70;i++){const a=r()*6.28,d=r()*24;fr(x,r()<.5?'#f6d775':'#c18f2a',moonX+Math.cos(a)*d,my+Math.sin(a)*d,2+(r()*3|0),2)}
 disc(x,moonX-8,my-6,5,'#c9962f');disc(x,moonX+10,my+8,4,'#c9962f');
 // awan
 clouds=mk(VW*2,70);x=clouds.getContext('2d');const rc=rng(3);for(let i=0;i<9;i++){const cx=i*VW/4.5+rc()*30,cy=24+rc()*24,n=4+(rc()*3|0),rr=[];for(let k=0;k<n;k++)rr.push(9+(rc()*8|0));for(let k=0;k<n;k++)disc(x,cx+k*13-1,cy+(k%2?3:-2)-2,rr[k],'#27446f');for(let k=0;k<n;k++)disc(x,cx+k*13+1,cy+(k%2?3:-2)+1,rr[k],'#162a4e');x.clearRect(cx-14,cy+10,n*13+30,30)}
 layers=[ridge(.08,VH-100,66,'#27466f','#3a5f8c',11),ridge(.18,VH-78,52,'#1b3560','#2c4f82',22),ridge(.4,VH-58,30,'#10264a','#1b3a6a',33,1)];
 // tanah
 tilesC=mk(64,VH-GY);x=tilesC.getContext('2d');fr(x,'#0f2447',0,0,64,VH-GY);fr(x,'#2e6f78',0,0,64,2);fr(x,'#4a9a9a',0,0,64,1);const rt=rng(5);for(let i=0;i<70;i++)fr(x,rt()<.5?'#173761':'#0a1a36',rt()*64,3+rt()*(VH-GY-4),2+(rt()*3|0),1);for(let i=0;i<14;i++)fr(x,'#3f8f6a',rt()*64,-2+0,1,3);
 // pohon besar ala referensi
 treeC=mk(110,130);x=treeC.getContext('2d');const t=rng(9),inC=(px,py)=>Math.hypot(px-55,py-42)<36||Math.hypot(px-30,py-56)<20||Math.hypot(px-80,py-58)<22;
 fr(x,'#14213d',49,64,12,66);fr(x,'#14213d',43,118,24,12);fr(x,'#0f1a33',56,64,5,66);disc(x,55,42,36,'#1a3a66');disc(x,30,56,20,'#1a3a66');disc(x,80,58,22,'#1a3a66');
 for(let i=0;i<420;i++){const px=t()*110|0,py=t()*100|0;if(inC(px,py)){const lt=(px-55)+(py-42)<-6;fr(x,lt?(t()<.5?'#2f6199':'#3b73ad'):(t()<.6?'#122c52':'#173561'),px,py,2,2)}}
 for(let i=0;i<120;i++){const a=t()*6.28,d=34+t()*5,px=55+Math.cos(a)*d,py=42+Math.sin(a)*d;if(py<95)fr(x,'#1a3a66',px,py,2,2)}
 bushC=mk(34,18);x=bushC.getContext('2d');const rb=rng(2);disc(x,10,11,7,'#17464f');disc(x,20,10,8,'#17464f');disc(x,28,12,5,'#17464f');for(let i=0;i<40;i++)fr(x,rb()<.5?'#2c7a78':'#0f3038',rb()*32,3+rb()*13,2,1);
 // vignette
 vig=mk(VW,VH);x=vig.getContext('2d');const vg=x.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.35,VW/2,VH/2,Math.max(VW,VH)*.75);vg.addColorStop(0,'rgba(4,8,22,0)');vg.addColorStop(1,'rgba(4,8,22,.6)');x.fillStyle=vg;x.fillRect(0,0,VW,VH);
 // bangunan
 bld.arcade=mk(100,80);x=bld.arcade.getContext('2d');fr(x,'#5a3a28',8,30,84,50);for(let i=0;i<9;i++)fr(x,'#4a2f20',8,34+i*5,84,1);fr(x,'#3a241a',8,30,84,2);
 for(let i=0;i<28;i++){const w=104-i*3.7;fr(x,i%5===0?'#a8403d':'#7a2e35',50-w/2,30-i,w,1)}fr(x,'#c9534f',10,29,80,2);
 [[16],[66]].forEach(a=>{fr(x,'#2a1a10',a[0],40,18,16);fr(x,'#ffd36a',a[0]+1,41,16,14);fr(x,'#2a1a10',a[0]+8,41,2,14);fr(x,'#2a1a10',a[0]+1,47,16,2)});
 fr(x,'#2a1a10',41,52,18,28);fr(x,'#ffb84a',43,54,14,26);fr(x,'#e8e3c8',28,32,44,9);fr(x,'#2a1a10',28,32,44,1);fr(x,'#7a2e35',32,35,3,3);fr(x,'#376C91',38,35,3,3);fr(x,'#ffe27a',44,35,3,3);fr(x,'#8fd6c0',50,35,3,3);fr(x,'#c9534f',56,35,3,3);fr(x,'#6a4630',80,2,8,14);
 bld.radio=mk(70,64);x=bld.radio.getContext('2d');fr(x,'#2f6670',6,24,58,40);for(let i=0;i<8;i++)fr(x,'#25525b',6,28+i*5,58,1);fr(x,'#3c3c48',2,18,66,8);fr(x,'#555566',2,18,66,2);fr(x,'#2a1a10',27,40,16,24);fr(x,'#ffb84a',29,42,12,22);fr(x,'#ffd36a',10,30,12,10);fr(x,'#2a1a10',15,30,2,10);disc(x,54,35,5,'#1c3a40');disc(x,54,35,3,'#3a8a90');fr(x,'#8a8a99',44,0,2,18);
 bld.light=mk(34,120);x=bld.light.getContext('2d');for(let i=0;i<88;i++){const w=24-i*.1,col=Math.floor(i/11)%2?'#e8e3c8':'#c9534f';fr(x,col,17-w/2,118-i,w,1);fr(x,'#0003',17+w/5,118-i,w*.3,1)}fr(x,'#2a1a10',13,108,8,10);fr(x,'#555566',5,28,24,3);fr(x,'#2a2a38',9,14,16,14);fr(x,'#ffe27a',11,16,12,10);fr(x,'#c9534f',8,6,18,8);fr(x,'#c9534f',12,2,10,5);
 bld.cave=mk(110,64);x=bld.cave.getContext('2d');const rr=rng(4);for(let yy=0;yy<62;yy++){const hw=Math.floor(54*Math.sqrt(Math.max(0,1-Math.pow((62-yy)/62,2))));fr(x,'#454a60',55-hw,yy+2,hw*2,1)}for(let i=0;i<260;i++){const px=rr()*108|0,py=rr()*62|0,hw=54*Math.sqrt(Math.max(0,1-Math.pow((62-py)/62,2)));if(Math.abs(px-55)<hw)fr(x,(px+py)<70?'#6c7390':(rr()<.6?'#343850':'#454a60'),px,py+2,2,2)}
 for(let yy=0;yy<30;yy++){const hw=Math.floor(15*Math.sqrt(1-Math.pow((30-yy)/30,2)));fr(x,'#0a1226',55-hw,34+yy,hw*2,1)}fr(x,'#ffd36a',50,56,10,6);
 bld.boat=mk(50,24);x=bld.boat.getContext('2d');for(let i=0;i<9;i++)fr(x,i<2?'#8a5a3b':'#5b3a27',4+i,12+i,42-i*2,1);fr(x,'#a8744f',2,10,46,3);fr(x,'#3d2a1c',6,20,38,2);fr(x,'#5b3a27',38,0,2,12);fr(x,'#ffd36a',36,3,6,5);
 bld.chest=[0,1].map(o=>{const c=mk(18,14),y=c.getContext('2d');fr(y,'#6a4630',1,o?7:5,16,8);fr(y,'#c9a04a',1,o?7:5,16,2);fr(y,'#c9a04a',7,o?7:5,4,8);fr(y,'#ffe27a',8,o?10:8,2,2);if(o){fr(y,'#7a5236',1,1,16,5);fr(y,'#c9a04a',1,1,16,1);fr(y,'#ffe9a8',3,6,12,1)}else{fr(y,'#7a5236',1,2,16,4);fr(y,'#c9a04a',1,2,16,1)}return c});
}
const rs=()=>{s=Math.max(2,Math.round(innerHeight/230));cv.width=Math.ceil(innerWidth/s);cv.height=Math.ceil(innerHeight/s);g.imageSmoothingEnabled=false;build()};
SP_NAMES.forEach(n=>{const i=new Image();let triedFallback=false;i.onload=()=>{SPR[n]=i};i.onerror=()=>{if(!triedFallback){triedFallback=true;i.src=new URL(n+'.png',spriteFallbackBase).href;return}console.error('Gagal memuat sprite:',i.src)};i.src=new URL(n+'.png',worldBase).href});
// ---------- input ----------
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(I.classList.contains('hide')||MOD.classList.contains('on'))return;if(k.startsWith('arrow')||k===' ')e.preventDefault();keys[k]=1;idle=0;if(['e','enter'].includes(k))act();if('1234'.includes(k)&&k.length===1)emo={i:['ic_dots','ic_heart','ic_q','ic_star'][+k-1],t:1.6};if(k==='m')ml.classList.toggle('on')});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
let ja=0;joy.onpointerdown=e=>{ja=1;joy.setPointerCapture(e.pointerId);jm(e)};joy.onpointermove=e=>ja&&jm(e);joy.onpointerup=joy.onpointercancel=()=>{ja=0;jv=0;kn.style.transform=''};
const jm=e=>{const r=joy.getBoundingClientRect();let dx=e.clientX-r.left-60;dx=Math.max(-40,Math.min(40,dx));kn.style.transform=`translate(${dx}px,0)`;jv=Math.abs(dx)>8?dx/40:0};
$('abtn').onclick=()=>act();$('jbtn').onclick=()=>{keys[' ']=1;setTimeout(()=>keys[' ']=0,120)};
const ml=$('maplist');ml.innerHTML=PLACES.map((p,i)=>`<button class="pxbtn" data-m="${i}">${i+1}. ${p[0].toUpperCase()}</button>`).join('');
$('mapbtn').onclick=()=>ml.classList.toggle('on');ml.onclick=e=>{const b=e.target.closest('[data-m]');if(b){ml.classList.remove('on');tp(+b.dataset.m)}};
function tp(i){if(busy||MOD.classList.contains('on'))return;busy=1;$('fade').classList.add('on');setTimeout(()=>{P.riding=0;P.x=PLACES[i][1];if(BAY[0]<P.x&&P.x<BAY[1])P.x=PLACES[i][1];P.vx=P.vy=0;P.y=0;cam=Math.max(0,Math.min(WW-VW,P.x-VW/2));$('fade').classList.remove('on');const b=$('bn');b.textContent='🗺 '+PLACES[i][0].toUpperCase();b.classList.add('on');setTimeout(()=>b.classList.remove('on'),2200);busy=0},380)}
function say(t,d=3.2){quip=t;qt=d}
function openChest(c){if(c.open)return;c.open=true;opened.add(c.id);localStorage.setItem('chests2',JSON.stringify([...opened]));dispatchEvent(new Event('addstar'));const m=MSG[c.id];window.openGift?window.openGift(m[0],[m[1]],'face_surprise'):say(m[1])}
function act(){if(!near||busy)return;near.f()}
function spawnMacha(){
 const bounds=P.x<1365?[70,1050]:[1680,2920],side=Math.random()<.5?-1:1,offset=Math.max(45,Math.min(96,VW*(.15+Math.random()*.08)));
 macha.x=Math.max(bounds[0],Math.min(bounds[1],P.x+side*offset));
 macha.direction=-side;
 if((macha.x<=bounds[0]+25&&macha.direction<0)||(macha.x>=bounds[1]-25&&macha.direction>0))macha.direction=-macha.direction;
 const distance=Math.max(65,Math.min(120,VW*(.22+Math.random()*.12)));
 macha.destination=Math.max(bounds[0],Math.min(bounds[1],macha.x+macha.direction*distance));
 if(Math.abs(macha.destination-macha.x)<35){macha.direction=-macha.direction;macha.destination=Math.max(bounds[0],Math.min(bounds[1],macha.x+macha.direction*distance))}
 macha.mode='walking';macha.visible=true;macha.walks=0;
}
function updateMacha(dt){
 if(MOD.classList.contains('on'))return;
 if(!macha.visible){
  if(P.riding)return;
  macha.timer-=dt;if(macha.timer<=0)spawnMacha();
  return;
 }
 if(macha.mode==='walking'){
  macha.direction=macha.destination<macha.x?-1:1;
  const step=32*dt,remaining=Math.abs(macha.destination-macha.x);
  if(remaining<=step){macha.x=macha.destination;macha.walks++;macha.mode=['reading','greeting','idle'][Math.random()*3|0];macha.timer=3+Math.random()*3.5}
  else macha.x+=macha.direction*step;
 }else if(macha.mode==='giving'){
  macha.gift=Math.min(1,macha.gift+dt/1.5);
  if(macha.gift===1){macha.mode='idle';macha.timer=4+Math.random()*2}
 }else if((macha.timer-=dt)<=0){
  if(macha.walks<3){
   const bounds=P.x<1365?[70,1050]:[1680,2920],distance=Math.max(65,Math.min(120,VW*(.22+Math.random()*.12)));
   macha.direction*=-1;
   macha.destination=Math.max(bounds[0],Math.min(bounds[1],macha.x+macha.direction*distance));
   if(macha.destination===macha.x){macha.direction*=-1;macha.destination=Math.max(bounds[0],Math.min(bounds[1],macha.x+macha.direction*distance))}
   macha.mode='walking';
  }else{macha.visible=false;macha.mode='hidden';macha.timer=14+Math.random()*18}
 }
}
function talkMacha(){
 const talks=[
  ['Hai, aku Machaaa! Aku bawain bunga ini khusus buat kamu 💐.','Udah makan belum? Jangan lupa isi perut, ya. Aku pengin kamu tetap sehat.'],
  ['Aku senang bisa ketemu kamu lagi. Ini bunganya, semoga bikin harimu lebih cerah 🌷.','Kalau capek, istirahat dulu saja. Nggak harus buru-buru, aku temani.'],
  ['Boleh aku kasih bunga? Pilih yang paling kamu suka—semuanya aku bawain buat kamu 🌼.','Jangan lupa minum air juga, ya. Hal kecil begitu penting buatku.'],
  ['Tadi aku baca sebentar di bawah bulan, terus kepikiran kamu.','Ini ada bunga buat kamu. Yuk, jalan-jalan lagi kalau kamu sudah siap ✨.']
 ];
 macha.mode='giving';macha.gift=0;macha.timer=6;macha.direction=P.x<macha.x?-1:1;P.vx=0;
 const lines=talks[Math.random()*talks.length|0];
 window.openGift?window.openGift('Machaaa 💐',lines,'macha_character'):say(lines[0]);
}
function bouquet(x,y,direction){
 const side=direction<0?-1:1,bx=Math.round(x+side*10),by=Math.round(y-18);
 const rect=(offset,top,width,height,color)=>fr(g,color,side>0?bx+offset:bx-offset-width,top,width,height);
 rect(3,by+1,1,8,'#56865a');rect(6,by,1,9,'#56865a');rect(9,by+2,1,7,'#56865a');
 rect(2,by+5,2,2,'#79a86c');rect(7,by+4,2,2,'#79a86c');
 rect(2,by+7,9,4,'#e9d9c8');rect(4,by+11,5,2,'#c99f91');
 rect(1,by-2,4,4,'#e984a0');rect(5,by-4,4,4,'#fff0bd');rect(9,by-1,4,4,'#bd86b5');
 rect(2,by-1,2,2,'#ffd9e2');rect(7,by-3,2,2,'#fffbe0');rect(11,by,2,2,'#f3c7e8');
}
function drawMacha(x,bottom,pose,direction){
 const image=SPR.macha_character;if(!image)return;
 const scale=.052,lean=pose==='walking'?Math.sin(T*12)*.045:pose==='reading'?.035:pose==='giving'?.025:Math.sin(T*2)*.012;
 const width=image.width*scale,height=image.height*scale;
 g.save();g.translate(Math.round(x),Math.round(bottom));g.rotate(lean);g.scale(direction<0?-1:1,1);
 g.drawImage(image,-Math.round(width/2),-Math.round(height),Math.round(width),Math.round(height));g.restore();
}
$('repeatbtn').onclick=()=>{
 if(!confirm('Ulangi petualangan? Bintang dan peti di pulau akan muncul lagi. Total bintangmu tetap tersimpan.'))return;
 got.clear();opened.clear();STARS.forEach(st=>st.t=false);CH.forEach(chest=>chest.open=false);BOTTLE.open=false;
 localStorage.removeItem('stars2');localStorage.removeItem('chests2');localStorage.removeItem('claimK2');
 near=null;hint.classList.remove('on');$('stc').textContent='⭐ '+(localStorage.getItem('stars')||0)+'   💎 0/10';
 say('Petualangan dimulai lagi! Cari bintang dan peti yang muncul kembali ✨',4);
};
// ---------- update ----------
function update(dt){
 const m=MOD.classList.contains('on')||busy;
 updateMacha(dt);
 let ix=m?0:((keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+jv);ix=Math.max(-1,Math.min(1,ix));
 const want=!m&&(keys[' ']||keys.w||keys.arrowup);
 if(ix)idle=0;else idle+=dt;if(ix)P.f=ix>0?1:-1;
 const spd=P.riding?58:76;P.vx+=(ix*spd-P.vx)*Math.min(1,dt*9);
 if(P.riding){boat.x=Math.max(BW,Math.min(BE,boat.x+P.vx*dt));P.x=boat.x;P.y=0}
 else{P.x+=P.vx*dt;WALK.forEach((w,i)=>{});let ok=WALK.some(w=>P.x>=w[0]&&P.x<=w[1]);if(!ok){P.x=P.x<1365?WALK[0][1]:WALK[1][0];P.vx=0}
  if(want&&P.on){P.vy=-250;P.on=0;idle=0;if(window.playSfx)window.playSfx('jump')}P.vy+=620*dt;P.y+=P.vy*dt;if(P.y>=0){if(!P.on&&P.vy>120)landT=.12;P.y=0;P.vy=0;P.on=1}}
 if(landT>0)landT-=dt;
 if(!P.riding){const tg=P.x<1365?BW:BE;if(Math.abs(boat.x-tg)>1)boat.x+=Math.sign(tg-boat.x)*Math.min(Math.abs(tg-boat.x),70*dt)}
 const tgt=Math.max(0,Math.min(WW-VW,P.x-VW/2+P.f*22));cam+=(tgt-cam)*Math.min(1,dt*4);
 const lk=Math.min(1,dt*3);L.x+=(P.x-P.f*20-L.x)*lk;L.y+=(-52+P.y+Math.sin(T*2.5)*3-L.y)*lk;
 if(emo){emo.t-=dt;if(emo.t<=0)emo=null}
 if(qt>0)qt-=dt;else if(Math.random()<dt/10)say(['Geser pakai A dan D, lompat dengan Spasi ✨','Ada peti tersembunyi di dekat semak-semak!','Naik perahu di dermaga yuk 🛶','Tekan 1–4 untuk emote!','Evaaan keren banget 😎'][Math.random()*5|0]);
 // kandidat interaksi
 const c=[];const nx=(x,r,t,f)=>{if(Math.abs(P.x-x)<r&&Math.abs(P.y)<26)c.push({x,t,f})};
 if(!P.riding){for(const k in SPOTS)nx(SPOTS[k],26,k.toUpperCase(),()=>{const b=document.querySelector(`.hotspot[data-k="${k}"]`);if(b){P.vx=0;b.click()}});
  NPC.forEach(n=>nx(n.x,26,'BICARA: '+n.n.toUpperCase(),()=>{window.openGift?window.openGift(n.n+' 💬',n.say(),'face_happy'):say(n.say()[0])}));
  if(macha.visible)nx(macha.x,34,'BICARA DENGAN MACHAAA 💐',talkMacha);
  CH.forEach(h=>{if(!h.open)nx(h.x,22,'BUKA PETI',()=>openChest(h))});
  nx(boat.x,34,'NAIK PERAHU',()=>{P.riding=1;P.x=boat.x;say('Berlayar! Lihat langit malamnya ✨')})}
 else{if(!BOTTLE.open&&Math.abs(boat.x-BOTTLE.x)<22)c.push({t:'AMBIL BOTOL PESAN',f:()=>openChest(BOTTLE)});if(boat.x<BW+22)c.push({t:'TURUN DI DERMAGA BARAT',f:()=>{P.riding=0;P.x=1070;boat.x=BW}});if(boat.x>BE-22)c.push({t:'TURUN DI DERMAGA TIMUR',f:()=>{P.riding=0;P.x=1660;boat.x=BE}})}
 near=c[0]||null;hint.classList.toggle('on',!!near&&!m);if(near)hint.textContent=(matchMedia('(pointer:coarse)').matches?'Ketuk E: ':'Tekan E: ')+near.t;
 STARS.forEach(st=>{if(!st.t&&Math.abs(P.x-st.x)<14&&Math.abs(P.y+st.h-26)<34){st.t=1;got.add(st.id);localStorage.setItem('stars2',JSON.stringify([...got]));dispatchEvent(new Event('addstar'));say('Dapat bintang! ✨',2)}});
 if(Math.random()<dt*3)LV.push({x:Math.random()*VW,y:-4,vx:8+Math.random()*10,vy:12+Math.random()*10,p:Math.random()*6,c:Math.random()<.5?'#7bd34a':'#c8ea6a'});
 LV.forEach(l=>{l.x+=(l.vx+Math.sin(T*2+l.p)*10)*dt;l.y+=l.vy*dt});for(let i=LV.length-1;i>=0;i--)if(LV[i].y>VH||LV[i].x>VW+10)LV.splice(i,1);
 if(Math.random()<.4)$('stc').textContent='⭐ '+(localStorage.getItem('stars')||0)+'   💎 '+(opened.size)+'/10';
}
// ---------- gambar ----------
const spr=(n,x,y,flip,sc=1)=>{const i=SPR[n];if(!i)return;const w=Math.round(i.width*sc),h=Math.round(i.height*sc);g.save();g.translate(Math.round(x),Math.round(y));if(flip)g.scale(-1,1);g.drawImage(i,-Math.round(w/2),-h,w,h);g.restore()};
const gl=(img,x,y,sz,a)=>{g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(img,Math.round(x-sz/2),Math.round(y-sz/2),sz,sz);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
function draw(){
 const ox=-Math.round(cam),W=VW,H=VH;
 g.drawImage(sky,0,0);
 for(let i=0;i<60;i++){const sx=(i*97.3%W),sy=(i*53.7%(H*.55)),a=.35+.65*Math.abs(Math.sin(T*1.5+i));g.fillStyle=`rgba(255,248,224,${a})`;g.fillRect(Math.round(sx),Math.round(sy),i%7?1:2,i%7?1:2)}
 g.drawImage(clouds,-((T*5+cam*.03)%(W*2)),Math.round(H*.07));g.drawImage(clouds,W*2-((T*5+cam*.03)%(W*2)),Math.round(H*.07));
 layers.forEach((l,i)=>g.drawImage(l,-Math.round(cam*[.08,.18,.4][i]),0));
 // tanah
 for(let x=ox%64-64;x<W;x+=64)g.drawImage(tilesC,x,GY);
 // air
 const water=(x0,x1)=>{const a=Math.max(0,x0+ox),b=Math.min(W,x1+ox);if(b<=a)return;fr(g,'#0a2147',a,GY+2,b-a,H-GY);for(let y=GY+4;y<H;y+=4){g.fillStyle=y%8?'#133a6c':'#0e2c58';for(let x=a-((y*7)%19);x<b;x+=19){const w=7+((x*3)&7),xx=x+Math.sin(T*1.4+y*.5+x*.05)*3;if(xx>=a&&xx+w<=b)g.fillRect(Math.round(xx),y,w,1)}}
  g.fillStyle='rgba(255,205,90,.55)';for(let y=GY+4;y<H;y+=2){const w=2+((y*5)&5),cx=moonX*0+(a+b)/2;if(Math.abs(moonX-(a+b)/2)<(b-a)/2+20){const xx=moonX+Math.sin(T*2+y)*3;if(xx>a&&xx<b)g.fillRect(Math.round(xx-w/2),y,w,1)}}};
 water(240+0,400);water(BAY[0],BAY[1]);
 // pohon & semak belakang
 TREES.forEach(t=>{const x=t[0]+ox;if(x<-70||x>W+70)return;const sc=t[1],w=Math.round(110*sc),h=Math.round(130*sc);g.drawImage(treeC,x-w/2,GY-h+6,w,h)});
 // bangunan
 const bx=(x,c,w,h,sc)=>{const dw=Math.round(w*sc),dh=Math.round(h*sc),sx=Math.round(x+ox-dw/2);if(sx<W&&sx+dw>0)g.drawImage(c,sx,GY-dh+1,dw,dh)};
 bx(545,bld.arcade,100,80,1.4);bx(790,bld.radio,70,64,1.4);bx(2470,bld.light,34,120,1.15);bx(2010,bld.cave,110,64,1.3);
 // radio: antena & gelombang
 {const ax=790+ox+13;fr(g,Math.sin(T*4)>0?'#ff5a5a':'#5a1a1a',ax-1,GY-90,3,3);g.strokeStyle='rgba(255,230,150,'+(.5+.4*Math.sin(T*3))+')';g.lineWidth=1;for(let k=1;k<3;k++){g.beginPath();g.arc(ax,GY-88,k*5+((T*6)%5),-.9,-.1);g.stroke()}}
 // mercusuar: cahaya & sorot
 {const lx=2470+ox,ly=GY-112;gl(glow,lx,ly,70,.8);g.save();g.globalCompositeOperation='lighter';const a=Math.sin(T*.9);g.fillStyle='rgba(255,226,120,.12)';g.beginPath();g.moveTo(lx,ly);g.lineTo(lx+a*220,ly-30);g.lineTo(lx+a*220,ly+26);g.fill();g.restore()}
 gl(glow,2010+ox,GY-6,44,.55+.2*Math.sin(T*4));gl(glow,545+ox,GY-30,90,.3);gl(glow,545+ox-35,GY-44,28,.6);gl(glow,545+ox+35,GY-44,28,.6);
 // jembatan
 {const a=240+ox,b=400+ox;fr(g,'#7a5a3e',a,GY,b-a,4);for(let x=a;x<b;x+=5)fr(g,'#5b3a27',x,GY,1,4);fr(g,'#3d2a1c',a,GY+4,b-a,2);for(let x=a;x<=b;x+=40){fr(g,'#c8d0dc',x-1,GY-14,4,14);fr(g,'#8aa0b8',x-2,GY-15,6,2)}g.fillStyle='rgba(220,230,245,.75)';for(let x=a;x<b;x+=2)g.fillRect(x,GY-12+Math.round(Math.sin((x-a)/40*Math.PI)*2),1,1);for(let k=0;k<6;k++)gl(glow2,a+10+k*27,GY+14+(k%2)*6,10,.4+.3*Math.sin(T*3+k))}
 // dermaga
 const pier=(x0,x1)=>{const a=x0+ox,b=x1+ox;fr(g,'#7a5a3e',a,GY,b-a,4);for(let x=a;x<b;x+=6)fr(g,'#5b3a27',x,GY,1,4);fr(g,'#3d2a1c',a,GY+4,b-a,2);for(let x=a+4;x<b;x+=18)fr(g,'#2e1f14',x,GY+6,3,H-GY)};pier(1000,1090);pier(1640,1730);
 // Message Dock: kotak surat & botol
 {const x=1040+ox;fr(g,'#2e1f14',x-1,GY-12,2,12);fr(g,'#376C91',x-6,GY-22,12,10);fr(g,'#1d3b60',x-6,GY-22,12,2);fr(g,'#c9534f',x+6,GY-24+(Math.sin(T*3)>.6?2:0),2,6);fr(g,'#e8e3c8',x-3,GY-19,6,3)}
 // Memory Pier: tali & polaroid
 {const x=1700+ox;fr(g,'#2e1f14',x-24,GY-30,2,30);fr(g,'#2e1f14',x+22,GY-30,2,30);g.fillStyle='#c8d0dc';for(let i=-22;i<22;i++)g.fillRect(x+i,GY-30+Math.round(Math.sin((i+22)/44*Math.PI)*3),1,1);for(let k=0;k<4;k++){const px=x-16+k*11,sw=Math.sin(T*2+k)*1.2;fr(g,'#e8e3c8',px+sw,GY-26+Math.round(Math.sin((k*11)/44*Math.PI)*3),9,11);fr(g,['#376C91','#8fd6c0','#e0736f','#ffd36a'][k],px+1+sw,GY-25+Math.round(Math.sin((k*11)/44*Math.PI)*3),7,7)}}
 // bangku
 BENCH.forEach(b=>{const x=b+ox;fr(g,'#3d2a1c',x-12,GY-6,24,2);fr(g,'#5b3a27',x-12,GY-12,24,2);fr(g,'#3d2a1c',x-11,GY-5,2,5);fr(g,'#3d2a1c',x+9,GY-5,2,5)});
 // lampu
 LAMPS.forEach(l=>{if(BAY[0]+10<l&&l<BAY[1]-10&&l!==1040&&l!==1690)return;const x=l+ox;if(x<-20||x>W+20)return;fr(g,'#4a2f20',x-1,GY-44,3,44);fr(g,'#4a2f20',x-14,GY-44,29,2);for(const sd of[-12,12]){fr(g,'#2a1a10',x+sd,GY-42,1,5);fr(g,'#ffd36a',x+sd-2,GY-38,5,6);fr(g,'#fff4c0',x+sd-1,GY-37,3,3)}
  const fl=.7+.15*Math.sin(T*6+l);gl(glow,x-12,GY-35,52,fl);gl(glow,x+12,GY-35,52,fl)});
 // bintang koleksi
 STARS.forEach(st=>{if(st.t)return;const x=st.x+ox,y=GY-st.h+Math.sin(T*3+st.x)*3;gl(glow,x,y,28,.6);spr('ic_star',x,y+5,false,.8)});
 // peti
 CH.forEach(c=>{const x=c.x+ox;g.drawImage(bld.chest[c.open?1:0],x-9,GY-13);if(!c.open)gl(glow,x,GY-8,26,.35+.2*Math.sin(T*3+c.x))});
 if(!BOTTLE.open){const x=BOTTLE.x+ox,y=GY+5+Math.sin(T*2)*2;fr(g,'#8fd6c0',x-2,y-7,5,9);fr(g,'#8fd6c0',x-1,y-10,3,4);fr(g,'#e8e3c8',x-1,y-4,3,4);gl(glow2,x,y-3,22,.5)}
 // NPC
 NPC.forEach(n=>{const x=n.x+ox;if(x<-40||x>W+40)return;const f=P.x<n.x;spr(n.s,x,GY+1+Math.round(Math.sin(T*2+n.x)*.6),f)});
 if(macha.visible){
  const x=macha.x+ox,walking=macha.mode==='walking',bottom=GY+1+Math.round(walking?Math.abs(Math.sin(T*12))*1.2:Math.sin(T*2)*.4);
  drawMacha(x,bottom,macha.mode,macha.direction);
  if(macha.mode==='reading'){
   fr(g,'#785640',x-4,GY-24,8,6);fr(g,'#e8e3c8',x-3,GY-23,6,4);fr(g,'#c9a04a',x,GY-23,1,4);
  }else if(macha.mode==='greeting')spr('ic_heart',x,GY-55+Math.sin(T*5)*2,false,.48);
  if(macha.mode==='giving'){
   const progress=macha.gift,giftX=macha.x+(P.x-macha.x)*progress+ox,giftY=GY-28-Math.sin(progress*Math.PI)*17;
   bouquet(giftX,giftY+18,macha.direction);
  }else bouquet(x,GY+1,macha.direction);
 }
 // perahu
 {const bxp=boat.x+ox,by=GY+5+Math.sin(T*1.8)*1.5;g.save();g.translate(Math.round(bxp),Math.round(by));g.rotate(Math.sin(T*1.4)*.03);g.drawImage(bld.boat,-25,-16);g.restore();gl(glow,bxp+14,by-12,26,.7);if(P.riding)spr('sit',bxp-2,by-7,P.f<0,.62)}
 // pemain
 if(!P.riding){const mv=Math.abs(P.vx)>8,y=GY+P.y;let n='idle',fl=P.f<0;
  if(!P.on){n='jump';fl=false}else if(mv){n=Math.floor(T*7)%2?'side':'walkR'}else{const nb=BENCH.some(b=>Math.abs(P.x-b)<26);if(idle>2.5&&nb)n='cat';else if(idle>4)n=idle>20?'lie':idle>10?'read':'sit';else n='idle'}
  const bob=mv&&P.on?Math.abs(Math.sin(T*14))*1.2:0,sq=landT>0?.93:1;
  g.globalAlpha=.3;fr(g,'#000',Math.round(P.x+ox-10),GY+1,20,2);g.globalAlpha=1;
  if(n==='cat'||(n==='sit'&&BENCH.some(b=>Math.abs(P.x-b)<26)))y-0;
  g.save();g.translate(Math.round(P.x+ox),Math.round(y-bob+(n==='cat'?-5:0)));g.scale(1,sq);const i=SPR[n];if(i){g.save();if(fl)g.scale(-1,1);g.drawImage(i,-Math.round(i.width/2),-i.height);g.restore()}g.restore()}
 if(emo){const y=GY+(P.riding?-40:P.y-66)-Math.sin(emo.t*5)*2;spr(emo.i,P.x+ox+14,y,false,1)}
 // Lumi
 {const x=Math.round(L.x+ox),y=Math.round(GY+L.y);gl(glow,x,y,34,.55);const B=["....11111...","..1111111...",".111111.....",".11111......","111111......","111111......","111111......",".11111......",".111111.....","..1111111...","....11111.."];B.forEach((r,j)=>{for(let k=0;k<12;k++)if(r[k]==='1')fr(g,k<2?'#fffbe0':'#f4eeb4',x-6+k,y-5+j,1,1)});fr(g,'#101D36',x-4,y-1,1,Math.sin(T*1.7)>.97?1:2);fr(g,'#101D36',x-2,y-1,1,Math.sin(T*1.7)>.97?1:2);fr(g,'#101D36',x-3,y+2,1,1);
  if(qt>0){g.font='bold 8px Nunito,sans-serif';const w=Math.round(g.measureText(quip).width)+8,bx2=Math.max(2,Math.min(W-w-2,x-Math.round(w/2))),by2=y-24;fr(g,'#E7E7D8',bx2,by2,w,12);fr(g,'#E7E7D8',x-2,by2+12,4,3);g.fillStyle='#101D36';g.fillText(quip,bx2+4,by2+9)}}
 // semak depan (paralaks)
 BUSH.forEach((b,i)=>{const x=Math.round(b+ox*1.0);if(x<-40||x>W+40)return;if(BAY[0]<b&&b<BAY[1])return;g.drawImage(bushC,x-17,GY-8+(i%3))});
 // kunang-kunang & daun
 for(let i=0;i<22;i++){const fx=((i*131+T*(6+i%5))%(W+60))-30,fy=GY-14-((i*37)%90)+Math.sin(T*1.3+i)*8,a=.4+.6*Math.abs(Math.sin(T*2+i));g.fillStyle=`rgba(210,240,110,${a})`;g.fillRect(Math.round(fx),Math.round(fy),1,1);if(a>.8)gl(glow,fx,fy,10,.4)}
 LV.forEach(l=>{g.fillStyle=l.c;g.fillRect(Math.round(l.x),Math.round(l.y),2,1);g.fillRect(Math.round(l.x)+1,Math.round(l.y)+1,1,1)});
 g.drawImage(vig,0,0);
}
rs();addEventListener('resize',rs);
requestAnimationFrame(function f(ts){requestAnimationFrame(f);const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(I.classList.contains('hide'))return;T+=dt;update(dt);draw()});
})();
