(()=>{
const C=window.CFG||{},sb=(C.url&&window.supabase)?supabase.createClient(C.url,C.key):null;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=d=>new Date(d).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const featuresScript=[...document.scripts].find(script=>script.src.endsWith('/features.js'));
const featuresBase=new URL('.',featuresScript?featuresScript.src:document.baseURI);
const spriteUrl=name=>new URL(name+'.png',featuresBase).href;
const fallbackSpriteUrl=name=>new URL('sprites/'+name+'.png',featuresBase).href;
document.head.insertAdjacentHTML('beforeend',`<style>
#mod{position:fixed;inset:0;z-index:8;background:#101d36e6;display:none;align-items:center;justify-content:center}#mod.on{display:flex}
.mbox{position:relative;background:var(--deep);box-shadow:0 0 0 4px var(--moon);width:min(680px,94vw);max-height:88vh;overflow:auto;padding:22px 18px}
.mbox h2{font-family:var(--px);font-size:13px;line-height:1.6;margin:0 40px 14px 0}.mx{position:absolute;top:10px;right:10px;padding:8px 10px!important;min-height:0!important;font-size:11px!important}
.mbox input,.mbox textarea,.mbox select{width:100%;padding:12px;margin:0 0 10px;background:var(--navy);color:var(--cream);border:2px solid var(--ocean);font:inherit;font-size:16px}
.mbox .pxbtn{font-size:10px;padding:12px 14px;margin:4px 4px 4px 0}.mbox p{color:var(--moon);font-weight:600;margin:0 0 10px}
.arcade-menu{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}.arcade-tile{background:var(--navy);padding:14px;text-align:left;border-left:4px solid var(--moon)}.arcade-tile p{min-height:42px;margin:8px 0!important}
.maze-grid{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:3px;width:min(100%,390px);margin:14px auto;user-select:none;touch-action:manipulation}.maze-cell{display:grid;place-items:center;aspect-ratio:1;min-width:0;border-radius:3px;font-size:clamp(11px,4vw,20px);line-height:1}.maze-wall{background:var(--ocean);box-shadow:inset 0 -2px 0 var(--deep)}.maze-floor{background:#0b1931}.maze-controls{display:grid;grid-template-columns:repeat(3,48px);grid-template-rows:repeat(2,42px);justify-content:center;gap:5px;margin:10px auto}.maze-controls button{background:var(--ocean);border:2px solid var(--moon);font-size:18px}.maze-controls [data-move="up"]{grid-column:2}.maze-controls [data-move="left"]{grid-column:1;grid-row:2}.maze-controls [data-move="down"]{grid-column:2;grid-row:2}.maze-controls [data-move="right"]{grid-column:3;grid-row:2}.maze-status{text-align:center;min-height:24px}
.runner-stage{position:relative;height:190px;overflow:hidden;background:linear-gradient(#122648 72%,#1d3b60 72%);border-bottom:4px solid var(--moon);margin:12px 0;touch-action:manipulation;cursor:pointer}.runner-ground{position:absolute;left:0;right:0;bottom:20px;border-top:2px dashed #8bbbd3;opacity:.7}.runner-dino{position:absolute;left:40px;bottom:22px;font-size:38px;line-height:1;filter:drop-shadow(2px 2px 0 #101d36)}.runner-cactus{position:absolute;bottom:20px;font-size:30px;line-height:1}.runner-actions{display:flex;align-items:center;justify-content:space-between;gap:8px}.maze-reward{background:var(--navy);padding:16px;margin-top:12px;border-left:4px solid var(--moon);line-height:1.7}.maze-reward p{color:var(--cream)}@media(max-width:420px){.arcade-menu{grid-template-columns:1fr}.maze-grid{gap:2px}.maze-controls{grid-template-columns:repeat(3,44px);grid-template-rows:repeat(2,40px)}}
.item{background:var(--navy);padding:12px;margin-bottom:10px;border-left:4px solid var(--moon)}.item small{color:var(--moon)}
.ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}.pol{background:var(--cream);color:var(--navy);padding:8px 8px 12px;transform:rotate(-1.5deg);cursor:pointer}.pol:nth-child(even){transform:rotate(1.5deg)}.pol img{width:100%;aspect-ratio:1;object-fit:cover;display:block}.pol small{display:block;font-weight:800;margin-top:6px}
.big{position:fixed;inset:0;z-index:12;background:#000d;display:flex;align-items:center;justify-content:center}.big img{max-width:94vw;max-height:90vh}
.chest{font-size:90px;text-align:center;cursor:pointer;animation:fl 3s infinite}.chest.o{animation:pop .5s}
.bottle{position:fixed;left:-60px;top:60%;font-size:40px;z-index:13;animation:sail 3s linear forwards}@keyframes sail{30%{transform:translateY(-14px) rotate(15deg)}60%{transform:translateY(10px) rotate(-15deg)}to{left:105vw;transform:translateY(-10px) rotate(10deg)}}
#toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--cream);color:var(--navy);font-weight:800;padding:10px 16px;z-index:20;display:none;box-shadow:0 4px 0 var(--moon)}
.win{animation:pop .6s}.lock{opacity:.45}
</style>`);
document.body.insertAdjacentHTML('beforeend','<div id="mod"><div class="mbox"><button class="pxbtn mx" id="mx">✕</button><h2 id="mt"></h2><div id="mb"></div></div></div><div id="toast"></div>');
const B=h=>$('#mb').innerHTML=h;
const bindSpriteFallbacks=()=>$$('#mb [data-sprite-name]').forEach(img=>{img.onerror=()=>{if(img.dataset.fallbackTried){console.error('Gagal memuat sprite:',img.src);return}img.dataset.fallbackTried='true';img.src=fallbackSpriteUrl(img.dataset.spriteName)}});
const sfx=name=>{if(window.playSfx)window.playSfx(name)};
const toast=(m,err)=>{const t=$('#toast');t.textContent=(err?'⚠ ':'✓ ')+m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',3000)};
const cheer=()=>{for(let i=0;i<5;i++)setTimeout(()=>burst(innerWidth*Math.random(),innerHeight*.4,12),i*120)};
let stars=+localStorage.getItem('stars')||0;
const addStar=n=>{stars+=n;localStorage.setItem('stars',stars);toast(`+${n} bintang! Total: ${stars} ⭐`);sfx('collect')};
addEventListener('addstar',()=>addStar(1));
let stop=()=>{};
const close=()=>{sfx('click');stop();stop=()=>{};$('#mod').classList.remove('on')};
$('#mx').onclick=close;

// ---------- auth gate ----------
async function gate(fn){
  if(!sb)return B('<p>Supabase belum dikonfigurasi. Isi <b>config.js</b> dengan URL dan anon key project-mu (lihat schema.sql).</p>');
  const{data:{session}}=await sb.auth.getSession();
  if(session)return fn(session.user);
  B(`<p>Masuk dulu untuk membuka ruang bersama ini.</p><input id="em" type="email" placeholder="Email" autocomplete="username"><input id="pw" type="password" placeholder="Password" autocomplete="current-password"><button class="pxbtn" id="li">MASUK</button>`);
  $('#li').onclick=async()=>{const{data,error}=await sb.auth.signInWithPassword({email:$('#em').value,password:$('#pw').value});error?toast(error.message,1):(toast('Berhasil masuk'),fn(data.user))};
}
const nameOf=u=>(u.email||'').split('@')[0];

// ---------- games ----------
function maze(){
  sfx('click');
  const grid=Array.from({length:9},()=>Array(13).fill('#'));
  const tunnel=(r1,c1,r2,c2)=>{const dr=Math.sign(r2-r1),dc=Math.sign(c2-c1);let r=r1,c=c1;for(;;){grid[r][c]='.';if(r===r2&&c===c2)break;r+=dr;c+=dc}};
  [[1,1,1,5],[1,5,3,5],[3,1,3,5],[3,1,5,1],[5,1,5,4],[5,4,7,4],[7,4,7,10],[7,10,3,10],[3,8,3,10],[3,8,1,8],[1,8,1,11],[1,11,5,11],[5,7,5,11],[5,7,7,7],[7,7,7,11]].forEach(path=>tunnel(...path));
  grid[1][1]='S';grid[5][4]='K';grid[7][11]='E';
  let player={r:1,c:1},hasLetter=false,finished=false;
  B(`<p>Temukan surat kecil 💌, lalu bawa ke peti hadiah 🎁.</p><div class="maze-grid" id="mazeGrid" aria-label="Labirin bintang"></div><p class="maze-status" id="mazeStatus" aria-live="polite">Gunakan tombol panah atau WASD untuk berjalan.</p><div class="maze-controls" aria-label="Kontrol labirin"><button data-move="up" aria-label="Atas">▲</button><button data-move="left" aria-label="Kiri">◀</button><button data-move="down" aria-label="Bawah">▼</button><button data-move="right" aria-label="Kanan">▶</button></div><button class="pxbtn" id="mazeMenu">← KEMBALI KE ARCADE</button>`);
  const render=()=>{$('#mazeGrid').innerHTML=grid.map((row,r)=>row.map((cell,c)=>`<span class="maze-cell ${cell==='#'?'maze-wall':'maze-floor'}">${player.r===r&&player.c===c?'🧑':cell==='K'?(hasLetter?'✨':'💌'):cell==='E'?'🎁':''}</span>`).join('')).join('')};
  const finish=()=>{if(finished)return;finished=true;stop();stop=()=>{};cheer();sfx('win');addStar(1);
    B(`<div class="maze-reward"><h3>Surat rahasia buat Evaaan 💌</h3><p>Hai, kamu berhasil menemukan jalan sampai ke sini! Aku tahu kadang jalan di depan terasa berliku, tapi kamu selalu bisa melangkah pelan-pelan sampai ketemu jalan keluarnya.</p><p>Aku senang kamu mampir ke dunia kecil ini. Jangan lupa makan enak, minum air, dan istirahat juga, ya. Kamu sudah berusaha banyak hari ini—aku bangga sama kamu. Peluk jauh! 💙</p><p>Hadiahmu: +1 ⭐ · Total: ${stars} bintang. Menang lagi untuk mengumpulkan lebih banyak!</p><button class="pxbtn" id="mazeAgain">ULANGI & DAPAT ⭐</button><button class="pxbtn" id="mazeBack">ARCADE</button></div>`);
    $('#mazeAgain').onclick=maze;$('#mazeBack').onclick=returnArcade;
  };
  const move=(dr,dc)=>{if(finished)return;const r=player.r+dr,c=player.c+dc;if(r<0||r>=grid.length||c<0||c>=grid[r].length||grid[r][c]==='#')return;player={r,c};sfx('step');
    if(grid[r][c]==='K'&&!hasLetter){hasLetter=true;sfx('letter');$('#mazeStatus').textContent='Suratnya sudah kamu temukan! Sekarang cari peti hadiah 🎁.'}
    else if(grid[r][c]==='E'){if(hasLetter){finish();return}$('#mazeStatus').textContent='Peti masih terkunci—cari surat kecil dulu 💌'}
    render();
  };
  const directions={arrowup:[-1,0],w:[-1,0],arrowdown:[1,0],s:[1,0],arrowleft:[0,-1],a:[0,-1],arrowright:[0,1],d:[0,1]};
  const onKey=e=>{const direction=directions[e.key.toLowerCase()];if(direction){e.preventDefault();move(...direction)}};
  addEventListener('keydown',onKey);stop=()=>removeEventListener('keydown',onKey);
  $$('[data-move]').forEach(button=>button.onclick=()=>{const direction={up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]}[button.dataset.move];move(...direction)});
  $('#mazeMenu').onclick=returnArcade;render();
}
function dino(){
  sfx('click');
  B(`<p>Hindari kaktus dan bertahan sampai skor 100 untuk membuka surat rahasia.</p><p>Skor: <b id="dinoScore">0</b> / 100</p><div class="runner-stage" id="runnerStage" role="button" tabindex="0" aria-label="Ketuk atau tekan spasi untuk melompat"><div class="runner-ground"></div><span class="runner-dino" id="runnerDino">🦖</span></div><div class="runner-actions"><small>Spasi / ↑ / ketuk untuk lompat</small><button class="pxbtn" id="dinoJump">LOMPAT</button></div><button class="pxbtn" id="dinoMenu">← KEMBALI KE ARCADE</button>`);
  const stage=$('#runnerStage'),player=$('#runnerDino'),scoreEl=$('#dinoScore');let elapsed=0,score=0,y=0,velocity=0,last=0,frame=0,nextSpawn=.8,running=true,finished=false,obstacles=[];
  const jump=()=>{if(running&&y===0){velocity=500;sfx('jump')}};
  const onKey=e=>{if(e.key===' '||e.key==='ArrowUp'||e.key==='Enter'){e.preventDefault();jump()}};
  addEventListener('keydown',onKey);stage.addEventListener('pointerdown',jump);$('#dinoJump').onclick=jump;
  const finish=won=>{if(finished)return;finished=true;stop();stop=()=>{};sfx(won?'win':'hit');if(won){cheer();addStar(1)}
    B(`<div class="maze-reward"><h3>${won?'Kamu berhasil! Hadiah surat buat Evaaan 💌':'Yah, tertabrak kaktus! 🌵'}</h3><p>Skor: ${score}${won?' — kamu hebat banget!':''}</p>${won?`<p>Hai, pelari hebat. Ingat ya, kamu nggak harus terus berlari kencang. Berhenti sebentar, makan yang enak, minum, dan istirahat juga boleh. Aku selalu dukung kamu, satu langkah demi satu langkah. 💙</p><p>Hadiahmu: +1 ⭐ · Total: ${stars} bintang. Menang lagi untuk mengumpulkan lebih banyak!</p>`:'<p>Nggak apa-apa, coba lagi pelan-pelan. Aku tetap bangga kamu sudah mencoba! 💙</p>'}<button class="pxbtn" id="dinoAgain">${won?'ULANGI & DAPAT ⭐':'COBA LAGI'}</button><button class="pxbtn" id="dinoBack">ARCADE</button></div>`);
    $('#dinoAgain').onclick=dino;$('#dinoBack').onclick=returnArcade;
  };
  const tick=now=>{if(!running)return;const dt=Math.min(.05,(now-last)/1000||0);last=now;elapsed+=dt;score=Math.floor(elapsed*10);scoreEl.textContent=score;
    velocity-=1450*dt;y=Math.max(0,y+velocity*dt);if(y===0)velocity=0;player.style.bottom=(22+y)+'px';
    const width=stage.clientWidth;if(elapsed>=nextSpawn){const obstacle=document.createElement('span');const height=Math.random()<.3?42:30;obstacle.className='runner-cactus';obstacle.textContent='🌵';obstacle.style.left=width+'px';stage.appendChild(obstacle);obstacles.push({el:obstacle,x:width,height});nextSpawn=elapsed+1.15+Math.random()*.55}
    const speed=235+Math.min(elapsed*8,100);
    obstacles=obstacles.filter(obstacle=>{obstacle.x-=speed*dt;obstacle.el.style.left=obstacle.x+'px';if(obstacle.x<76&&obstacle.x+26>40&&y<obstacle.height){finish(false);return false}if(obstacle.x<-30){obstacle.el.remove();return false}return true});
    if(finished)return;if(score>=100){finish(true);return}frame=requestAnimationFrame(tick);
  };
  stop=()=>{running=false;cancelAnimationFrame(frame);removeEventListener('keydown',onKey)};
  $('#dinoMenu').onclick=returnArcade;frame=requestAnimationFrame(tick);
}
function returnArcade(){sfx('click');stop();stop=()=>{};arcade()}
const arcade=()=>{B(`<p>Bintang terkumpul: ${stars} ⭐</p><p>Menangkan game lagi untuk mengumpulkan bintang tambahan.</p><div class="arcade-menu"><div class="arcade-tile"><b>🌌 MAZE OF STARS</b><p>Temukan surat dan peti hadiah di ujung labirin.</p><button class="pxbtn" id="mazeStart">MULAI / ULANGI MAZE</button></div><div class="arcade-tile"><b>🦖 DINO RUNNER</b><p>Lompat hindari kaktus, capai skor 100 untuk hadiah.</p><button class="pxbtn" id="dinoStart">MULAI / ULANGI DINO</button></div></div>`);$('#mazeStart').onclick=maze;$('#dinoStart').onclick=dino};

// ---------- message dock ----------
function dock(){gate(async u=>{
  B(`<input id="sn" placeholder="Nama pengirim" value="${esc(nameOf(u))}"><textarea id="tx" rows="3" placeholder="Tulis pesan di dalam botol..."></textarea><button class="pxbtn" id="sv">KIRIM BOTOL 🍾</button><div id="ls"><p>Memuat...</p></div>`);
  const load=async()=>{const{data,error}=await sb.from('messages').select('*').order('created_at',{ascending:false});
    if(error)return $('#ls').innerHTML='',toast(error.message,1);
    $('#ls').innerHTML=data.length?data.map(m=>`<div class="item"><small>${esc(m.sender)} · ${fmt(m.created_at)}</small><p style="color:var(--cream)">${esc(m.body)}</p><button class="pxbtn" data-f="${m.id}" data-v="${m.fav}">${m.fav?'★ Favorit':'☆ Favorit'}</button><button class="pxbtn" data-d="${m.id}">HAPUS</button></div>`).join(''):'<p>Belum ada pesan. Jadilah yang pertama!</p>';
    $$('[data-f]').forEach(x=>x.onclick=async()=>{const{error}=await sb.from('messages').update({fav:x.dataset.v!=='true'}).eq('id',x.dataset.f);error?toast(error.message,1):load()});
    $$('[data-d]').forEach(x=>x.onclick=async()=>{if(!confirm('Hapus pesan ini?'))return;const{error}=await sb.from('messages').delete().eq('id',x.dataset.d);error?toast(error.message,1):(toast('Pesan dihapus'),load())});};
  $('#sv').onclick=async()=>{const body=$('#tx').value.trim();if(!body)return toast('Pesannya masih kosong',1);
    const{error}=await sb.from('messages').insert({sender:$('#sn').value.trim()||nameOf(u),body,user_id:u.id});
    if(error)return toast(error.message,1);$('#tx').value='';toast('Pesan tersimpan');const b=document.createElement('div');b.className='bottle';b.textContent='🍾';document.body.appendChild(b);setTimeout(()=>b.remove(),3100);load()};
  load();
})}

// ---------- ocean radio ----------
const yt=u=>(u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)||[])[1],sp=u=>(u.match(/open\.spotify\.com\/(track|album|playlist)\/(\w+)/)||[]);
function radio(){gate(async u=>{
  let list=[],cur=0;
  B(`<div class="item" id="pl"><p>Pilih lagu dari playlist 🎵</p></div><div><button class="pxbtn" id="pv">⏮</button><button class="pxbtn" id="pp">▶ / ⏸</button><button class="pxbtn" id="nx">⏭</button></div><h2 style="margin-top:14px">ADD YOUR SONG</h2><input id="st" placeholder="Judul lagu"><input id="sa" placeholder="Penyanyi"><input id="su" placeholder="Link Spotify / YouTube / URL audio"><input id="sf" type="file" accept="audio/*"><select id="sc"><option value="playlist">Playlist bersama</option><option value="left">Songs We Left Here</option></select><button class="pxbtn" id="ad">TAMBAH</button><div id="sl"></div>`);
  const audio=new Audio();audio.onended=()=>go(cur+1,true);
  const show=(play)=>{const s=list[cur];if(!s)return;audio.pause();
    const y=yt(s.url||''),p=sp(s.url||'');let h=`<b>${esc(s.title)}</b><br><small>${esc(s.artist)}</small>`;
    if(y)h=`<img src="https://i.ytimg.com/vi/${y}/hqdefault.jpg" width="120" alt=""><br>`+h+(play?`<iframe width="100%" height="200" src="https://www.youtube.com/embed/${y}?autoplay=1" allow="autoplay;encrypted-media" style="border:0;margin-top:8px"></iframe>`:'');
    else if(p[1])h+=(play?`<iframe width="100%" height="152" src="https://open.spotify.com/embed/${p[1]}/${p[2]}" allow="encrypted-media" style="border:0;margin-top:8px"></iframe>`:'');
    else{h='📻 '+h;audio.src=s.url;if(play)audio.play().catch(()=>toast('Audio tidak bisa diputar',1))}
    $('#pl').innerHTML=h};
  const go=(i,play)=>{if(!list.length)return;cur=(i+list.length)%list.length;show(play)};
  $('#pv').onclick=()=>go(cur-1,true);$('#nx').onclick=()=>go(cur+1,true);
  $('#pp').onclick=()=>{const s=list[cur];if(!s)return;if(!yt(s.url)&&!sp(s.url)[1])audio.paused?audio.play():audio.pause();else show(true)};
  stop=()=>audio.pause();
  const load=async()=>{const{data,error}=await sb.from('songs').select('*').order('created_at');if(error)return toast(error.message,1);list=data;
    $('#sl').innerHTML=['playlist','left'].map(c=>`<p>${c==='left'?'Songs We Left Here':'Playlist bersama'}</p>`+list.map((s,i)=>s.category===c?`<div class="item"><b>${esc(s.title)}</b> — ${esc(s.artist)}<br><button class="pxbtn" data-p="${i}">PUTAR</button><button class="pxbtn" data-x="${s.id}">HAPUS</button></div>`:'').join('')).join('');
    $$('[data-p]').forEach(x=>x.onclick=()=>go(+x.dataset.p,true));
    $$('[data-x]').forEach(x=>x.onclick=async()=>{if(!confirm('Hapus lagu ini?'))return;const{error}=await sb.from('songs').delete().eq('id',x.dataset.x);error?toast(error.message,1):(toast('Lagu dihapus'),load())});
    if(list.length&&!$('#pl b'))show(false)};
  $('#ad').onclick=async()=>{let url=$('#su').value.trim();const f=$('#sf').files[0],title=$('#st').value.trim();
    if(!title||(!url&&!f))return toast('Isi judul dan link atau file audio',1);
    if(f){const path=`${u.id}/${Date.now()}-${f.name.replace(/[^\w.]/g,'_')}`;const{error}=await sb.storage.from('audio').upload(path,f);if(error)return toast(error.message,1);url=sb.storage.from('audio').getPublicUrl(path).data.publicUrl}
    const{error}=await sb.from('songs').insert({title,artist:$('#sa').value.trim()||'Unknown',url,category:$('#sc').value,user_id:u.id});
    error?toast(error.message,1):(toast('Lagu ditambahkan'),['#st','#sa','#su'].forEach(k=>$(k).value=''),load())};
  load();
})}

// ---------- memory pier ----------
function pier(){gate(async u=>{
  B(`<input id="pf" type="file" accept="image/*"><input id="pc" placeholder="Caption"><input id="pd" type="date" value="${new Date().toISOString().slice(0,10)}"><button class="pxbtn" id="pu">UPLOAD FOTO</button><div class="ph" id="pg"></div>`);
  const load=async()=>{const{data,error}=await sb.from('photos').select('*').order('taken_on',{ascending:false});if(error)return toast(error.message,1);
    $('#pg').innerHTML=data.map(p=>{const src=sb.storage.from('photos').getPublicUrl(p.path).data.publicUrl;return`<div class="pol"><img src="${src}" data-z="${src}" alt="${esc(p.caption)}"><small>${esc(p.caption)}</small><small style="font-weight:600">${fmt(p.taken_on)}</small><button class="pxbtn" data-r="${p.id}" data-p="${esc(p.path)}">HAPUS</button></div>`}).join('')||'<p>Belum ada foto.</p>';
    $$('[data-z]').forEach(i=>i.onclick=()=>{const o=document.createElement('div');o.className='big';o.innerHTML=`<img src="${i.dataset.z}" alt="">`;o.onclick=()=>o.remove();document.body.appendChild(o)});
    $$('[data-r]').forEach(x=>x.onclick=async()=>{if(!confirm('Hapus foto ini?'))return;await sb.storage.from('photos').remove([x.dataset.p]);const{error}=await sb.from('photos').delete().eq('id',x.dataset.r);error?toast(error.message,1):(toast('Foto dihapus'),load())})};
  $('#pu').onclick=async()=>{const f=$('#pf').files[0];if(!f)return toast('Pilih foto dulu',1);const path=`${u.id}/${Date.now()}-${f.name.replace(/[^\w.]/g,'_')}`;
    const up=await sb.storage.from('photos').upload(path,f);if(up.error)return toast(up.error.message,1);
    const{error}=await sb.from('photos').insert({path,caption:$('#pc').value.trim(),taken_on:$('#pd').value,user_id:u.id});
    error?toast(error.message,1):(toast('Foto tersimpan'),$('#pf').value='',$('#pc').value='',load())};
  load();
})}

// ---------- treasure cave: surat satu arah untuk Evaaan ----------
document.head.insertAdjacentHTML('beforeend','<style>.mbox .paper{background:var(--cream);color:var(--navy);padding:18px;font-weight:600;line-height:1.8;margin-top:10px;box-shadow:0 4px 0 var(--moon)}.mbox .paper p{color:var(--navy);margin:0 0 12px}.mbox .paper p.cur:after{content:"▍";animation:tw 1s infinite steps(2)}.letter-shell{background:var(--navy);padding:14px;margin-top:12px;border-left:4px solid var(--moon)}.letter-top,.letter-controls{display:flex;align-items:center;justify-content:space-between;gap:8px}.letter-top{color:var(--moon);font-size:13px;font-weight:800}.letter-progress{height:5px;background:var(--deep);margin:10px 0}.letter-progress i{display:block;height:100%;background:var(--moon);transition:width .25s}.letter-copy{min-height:150px;margin:0!important;padding:18px!important;box-shadow:none!important;font-size:16px}.letter-controls{flex-wrap:wrap;margin-top:10px}.letter-controls .pxbtn{margin:0}.letter-controls .pxbtn:disabled{opacity:.45;cursor:default}.letter-gift{display:flex;align-items:center;gap:12px}.letter-gift .face{width:62px;image-rendering:pixelated;flex:none}.letter-gift p{margin:0!important}@media(max-width:480px){.letter-shell{padding:10px}.letter-copy{min-height:120px;padding:14px!important;font-size:15px}}</style>');
const LETTER=[
  'Hai, Evaaan. 💙 Kalau kamu sampai membuka surat ini, berarti kamu sudah menjelajah cukup jauh. Aku bikin pulau kecil ini sambil membayangkan kamu menemukannya, lalu senyum sedikit. Semoga berhasil, ya.',
  'Aku cuma mau bilang: aku senang kamu ada. Cerita-cerita kecil, candaan receh, atau sekadar tahu kamu baik-baik saja sering bikin hariku terasa lebih hangat. Kamu nggak harus melakukan hal besar dulu untuk jadi berarti.',
  'Kalau hari ini terasa berat, pelan-pelan saja. Kamu nggak harus menyelesaikan semuanya sekaligus, dan nggak apa-apa kalau perlu berhenti sebentar. Istirahat bukan berarti menyerah; kadang itu cara paling baik buat menjaga diri.',
  'Satu titipan penting: jangan lupa makan, ya. Sesibuk atau secapek apa pun, coba isi perut walau sederhana. Minum air juga—aku tahu kamu suka lupa kalau lagi asyik atau banyak pikiran. Anggap saja ini aku cerewet sedikit karena peduli. 😄',
  'Kalau badanmu minta istirahat, dengarkan. Tidur yang cukup, tarik napas, dan kasih dirimu waktu. Kamu pantas dirawat dengan lembut, termasuk oleh dirimu sendiri. Jangan marah-marah sama diri sendiri kalau ada hal yang belum berjalan sesuai rencana.',
  'Aku bangga sama kamu, termasuk untuk hal-hal yang mungkin kelihatannya kecil: tetap mencoba, bertahan melewati hari yang panjang, atau berani bilang kalau kamu sedang nggak baik-baik saja. Itu semua tetap berarti.',
  'Kalau suatu saat kamu pengin cerita, aku ada. Kamu nggak perlu merapikan kata-katanya dulu atau pura-pura kuat. Aku mungkin nggak selalu punya jawaban, tapi aku bisa nemenin dan mendengarkan kamu.',
  'Semoga di hari-harimu ada makanan enak, lagu yang pas, tawa yang lepas, dan orang-orang tulus yang bikin kamu merasa aman. Kalau belum semua datang hari ini, semoga satu per satu segera menemukan jalan ke kamu.',
  'Makasih sudah jadi kamu, Evaaan. Jaga diri baik-baik, ya. Makan yang cukup, minum, istirahat, dan ingat kalau kamu nggak sendirian. Kirim peluk jauh dari pulau kecil ini. 🌙💙'
];
const GIFT={items:['🐚 Kerang Langka','🧭 Kompas Ajaib','🏮 Lentera Laut','🪼 Ubur-ubur Mungil']};
let caveTk=0;
function typer(el,txt,done){let i=0,t;el.classList.add('cur');const step=()=>{el.textContent=txt.slice(0,++i);const m=$('#mb').parentElement;m.scrollTop=m.scrollHeight;if(i>=txt.length){el.classList.remove('cur');return done&&done()}const c=txt[i-1];t=setTimeout(step,/[.!?]/.test(c)?450:c===','?240:42)};el.onclick=()=>{clearTimeout(t);i=txt.length-1;step()};stop=()=>clearTimeout(t);step()}
function letter(){
  sfx('letter');
  const tk=++caveTk;let page=0,index=0,timer,typing=false;
  B(`<div class="letter-gift"><img class="face" data-sprite-name="face_blush" src="${spriteUrl('face_blush')}" alt=""><p>💐🌻🌷 Buket kecil dan surat khusus buat kamu.</p></div><div class="item"><small>Koleksi pulau</small><p style="color:var(--cream)">${GIFT.items.join(' · ')}</p></div><div class="letter-shell"><div class="letter-top"><span>Sepucuk surat buat Evaaan</span><span id="letterCount"></span></div><div class="letter-progress"><i id="letterBar"></i></div><p class="paper letter-copy" id="letterCopy" role="button" tabindex="0" aria-label="Ketuk untuk menampilkan seluruh paragraf"></p><div class="letter-controls"><button class="pxbtn" id="letterPrev">← SEBELUMNYA</button><button class="pxbtn" id="letterSkip">TAMPILKAN</button><button class="pxbtn" id="letterNext">LANJUT →</button></div></div>`);
  bindSpriteFallbacks();
  const copy=$('#letterCopy'),prev=$('#letterPrev'),skip=$('#letterSkip'),next=$('#letterNext');
  const reveal=()=>{clearTimeout(timer);typing=false;index=LETTER[page].length;copy.textContent=LETTER[page];copy.classList.remove('cur');skip.disabled=true;next.disabled=false;skip.textContent='TAMPIL';};
  const render=()=>{
    if(tk!==caveTk)return;
    clearTimeout(timer);typing=true;index=0;copy.textContent='';copy.classList.add('cur');
    $('#letterCount').textContent=`${page+1} / ${LETTER.length}`;
    $('#letterBar').style.width=`${(page+1)/LETTER.length*100}%`;
    prev.disabled=page===0;next.disabled=true;skip.disabled=false;skip.textContent='LEWATI KETIKAN';
    const step=()=>{if(tk!==caveTk)return;index++;copy.textContent=LETTER[page].slice(0,index);if(index>=LETTER[page].length){typing=false;copy.classList.remove('cur');skip.disabled=true;skip.textContent='TAMPIL';next.disabled=false;return}timer=setTimeout(step,LETTER[page][index-1]==='.'?38:17)};
    timer=setTimeout(step,180);
  };
  const move=direction=>{if(typing)reveal();if(direction<0&&page>0){page--;render()}else if(direction>0&&page<LETTER.length-1){page++;render()}else if(direction>0){close()}};
  prev.onclick=()=>move(-1);next.onclick=()=>move(1);skip.onclick=reveal;
  copy.onclick=()=>{if(typing)reveal()};
  copy.onkeydown=e=>{if(typing&&(e.key==='Enter'||e.key===' ')){e.preventDefault();reveal()}};
  stop=()=>clearTimeout(timer);
  render();
}
function cave(){
  const tk=++caveTk;B(`<p>Ketuk peti untuk membukanya!</p><div class="chest" id="ch">🧰</div><div id="gf"></div>`);
  $('#ch').onclick=function(){if(this.classList.contains('o'))return;this.classList.add('o');this.textContent='✨🎁✨';cheer();
    $('#mt').textContent='SURAT KECIL UNTUK EVAaan 💌';
    if(tk===caveTk)letter()};
}

// ---------- moonlight spot ----------
const SECRETS=[[1,'Rahasia #1: Evaaan, ternyata kamu gigih sekali. Aku salut. 🌙'],[3,'Rahasia #2: Hal kecil darimu, seperti candaan atau cerita biasa, sering jadi bagian favorit hariku.'],[5,'Rahasia #3: Terima kasih sudah ada, Evaaan. Pulau ini selalu punya tempat untukmu. 💙']];
function moon(){
  B(`<p>Bintang terkumpul: <b>${stars}</b> ⭐ (menangkan mini-games untuk mendapat bintang)</p>`+SECRETS.map(([n,m])=>stars>=n?`<div class="item"><small>Terbuka</small><p style="color:var(--cream)">${esc(m)}</p></div>`:`<div class="item lock"><small>🔒 Butuh ${n} bintang</small></div>`).join(''));
}

document.head.insertAdjacentHTML('beforeend','<style>.mbox .dlg{display:flex;gap:12px;align-items:flex-start}.mbox .dlg .paper{flex:1;margin-top:0}.mbox .face{width:84px;image-rendering:pixelated;flex:none}@media(max-width:480px){.mbox .face{width:60px}}</style>');
window.openGift=(title,lines,face)=>{sfx('letter');$('#mt').textContent=title;$('#mod').classList.add('on');B('<div class="dlg">'+(face?'<img class="face" data-sprite-name="'+esc(face)+'" src="'+spriteUrl(face)+'" alt="">':'')+'<div class="paper" id="lt"></div></div>');bindSpriteFallbacks();const tk=++caveTk;let i=0;const nxt=()=>{if(tk!==caveTk||!$('#lt')||i>=lines.length)return;const p=document.createElement('p');$('#lt').appendChild(p);typer(p,lines[i++],()=>setTimeout(nxt,500))};setTimeout(nxt,300)};
const T={'Ocean Arcade':arcade,'Message Dock':dock,'Ocean Radio':radio,'Memory Pier':pier,'Treasure Cave':cave,'Moonlight Spot':moon};
$$('.hotspot').forEach(b=>b.onclick=e=>{sfx('click');burst(e.clientX,e.clientY,8);$('#mt').textContent=b.dataset.k.toUpperCase();$('#mod').classList.add('on');T[b.dataset.k]()});
$('#home').addEventListener('click',close);
})();
