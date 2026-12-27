(()=>{
const C=window.CFG||{},sb=(C.url&&window.supabase)?supabase.createClient(C.url,C.key):null;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=d=>new Date(d).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const featuresScript=[...document.scripts].find(script=>script.src.endsWith('/features.js'));
const spriteBase=new URL('sprites/',featuresScript?featuresScript.src:document.baseURI);
const spriteUrl=name=>new URL(name+'.png',spriteBase).href;
document.head.insertAdjacentHTML('beforeend',`<style>
#mod{position:fixed;inset:0;z-index:8;background:#101d36e6;display:none;align-items:center;justify-content:center}#mod.on{display:flex}
.mbox{position:relative;background:var(--deep);box-shadow:0 0 0 4px var(--moon);width:min(680px,94vw);max-height:88vh;overflow:auto;padding:22px 18px}
.mbox h2{font-family:var(--px);font-size:13px;line-height:1.6;margin:0 40px 14px 0}.mx{position:absolute;top:10px;right:10px;padding:8px 10px!important;min-height:0!important;font-size:11px!important}
.mbox input,.mbox textarea,.mbox select{width:100%;padding:12px;margin:0 0 10px;background:var(--navy);color:var(--cream);border:2px solid var(--ocean);font:inherit;font-size:16px}
.mbox .pxbtn{font-size:10px;padding:12px 14px;margin:4px 4px 4px 0}.mbox p{color:var(--moon);font-weight:600;margin:0 0 10px}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.mc,.tc{aspect-ratio:1;font-size:28px;background:var(--ocean);border:0;min-height:56px}.mc.up{background:var(--cream)}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:300px}.tc{font-family:var(--px)}
#sky2{position:relative;height:300px;background:var(--navy);overflow:hidden;touch-action:manipulation}.fs{position:absolute;font-size:30px;background:0;border:0;transition:top 3s linear;padding:6px}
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
const toast=(m,err)=>{const t=$('#toast');t.textContent=(err?'⚠ ':'✓ ')+m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',3000)};
const cheer=()=>{for(let i=0;i<5;i++)setTimeout(()=>burst(innerWidth*Math.random(),innerHeight*.4,12),i*120)};
let stars=+localStorage.getItem('stars')||0;
const addStar=n=>{stars+=n;localStorage.setItem('stars',stars);toast(`+${n} bintang! Total: ${stars} ⭐`)};
addEventListener('addstar',()=>addStar(1));
let stop=()=>{};
const close=()=>{stop();stop=()=>{};$('#mod').classList.remove('on')};
$('#mx').onclick=close;
const end=(msg,again,star)=>{cheer();if(star)addStar(1);$('#mb').insertAdjacentHTML('beforeend',`<div class="win"><p>${msg}</p><button class="pxbtn" id="again">MAIN LAGI</button></div>`);$('#again').onclick=again};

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
function memory(){
  const e=['🌙','⭐','🐚','🐠','🐙','⚓','🌊','🐢'],d=[...e,...e].sort(()=>Math.random()-.5);let open=[],lock=false,mv=0,ok=0;
  B(`<p>Langkah: <b id="mv">0</b></p><div class="g4">${d.map((x,i)=>`<button class="mc pxbtn" data-i="${i}">?</button>`).join('')}</div>`);
  $$('.mc').forEach(b=>b.onclick=()=>{
    if(lock||b.classList.contains('up'))return;b.classList.add('up');b.textContent=d[b.dataset.i];open.push(b);
    if(open.length<2)return;mv++;$('#mv').textContent=mv;const[a,c]=open;
    if(a.textContent===c.textContent){open=[];if(++ok===8)end(`Selesai dalam ${mv} langkah! Ingatanmu setajam mercusuar 🔦`,memory,1)}
    else{lock=true;setTimeout(()=>{[a,c].forEach(x=>{x.classList.remove('up');x.textContent='?'});open=[];lock=false},700)}
  });
}
function catchStars(){
  let sc=0,t=20;B(`<p>Skor: <b id="sc">0</b> · Waktu: <b id="tm">20</b>s · Tangkap bintangnya!</p><div id="sky2"></div>`);
  const sp=setInterval(()=>{const s=document.createElement('button');s.className='fs';s.textContent='⭐';s.style.left=Math.random()*85+'%';s.style.top='-40px';$('#sky2').appendChild(s);
    requestAnimationFrame(()=>requestAnimationFrame(()=>s.style.top='310px'));setTimeout(()=>s.remove(),3100);
    s.onclick=()=>{sc++;$('#sc').textContent=sc;const r=s.getBoundingClientRect();burst(r.left,r.top,6);s.remove()}},550);
  const tm=setInterval(()=>{$('#tm').textContent=--t;if(t<=0){fin()}},1000);
  const fin=()=>{stop();stop=()=>{};$('#sky2').remove();end(sc>=12?`${sc} bintang! Langit jadi lebih terang 🌟`:`${sc} bintang. Hihi, coba lagi yuk!`,catchStars,sc>=12)};
  stop=()=>{clearInterval(sp);clearInterval(tm)};
}
function ttt(){
  let b=Array(9).fill(''),over=false;const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const win=p=>L.find(l=>l.every(i=>b[i]===p));
  B(`<p>Kamu ❌ lawan Lumi ⭕</p><div class="g3">${b.map((_,i)=>`<button class="tc pxbtn" data-i="${i}"></button>`).join('')}</div>`);
  const draw=()=>$$('.tc').forEach((x,i)=>x.textContent=b[i]==='X'?'❌':b[i]==='O'?'⭕':'');
  const chk=()=>{if(win('X')){over=true;end('Kamu menang! Lumi pura-pura nggak kesal 🌙',ttt,1)}else if(win('O')){over=true;end('Lumi menang! Hihi, rematch?',ttt)}else if(b.every(x=>x)){over=true;end('Seri! Sama-sama jago 🤝',ttt)}return over};
  $$('.tc').forEach(x=>x.onclick=()=>{
    const i=+x.dataset.i;if(over||b[i])return;b[i]='X';draw();if(chk())return;
    const f=(p)=>L.map(l=>l.filter(k=>b[k]!==p)).find((r,j)=>r.length===1&&b[r[0]]==='');
    const m=(()=>{for(const p of['O','X'])for(const l of L){const e=l.filter(k=>b[k]==='');if(e.length===1&&l.filter(k=>b[k]===p).length===2)return e[0]}if(!b[4])return 4;const fr=b.map((v,k)=>v?-1:k).filter(k=>k>=0);return fr[Math.random()*fr.length|0]})();
    b[m]='O';draw();chk();
  });
}
const arcade=()=>{B(`<p>Bintang terkumpul: ${stars} ⭐</p><button class="pxbtn" id="g1">MEMORY MATCH</button><button class="pxbtn" id="g2">CATCH THE STARS</button><button class="pxbtn" id="g3">TIC TAC TOE</button>`);$('#g1').onclick=memory;$('#g2').onclick=catchStars;$('#g3').onclick=ttt};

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
  const tk=++caveTk;let page=0,index=0,timer,typing=false;
  B(`<div class="letter-gift"><img class="face" src="${spriteUrl('face_blush')}" alt=""><p>💐🌻🌷 Buket kecil dan surat khusus buat kamu.</p></div><div class="item"><small>Koleksi pulau</small><p style="color:var(--cream)">${GIFT.items.join(' · ')}</p></div><div class="letter-shell"><div class="letter-top"><span>Sepucuk surat buat Evaaan</span><span id="letterCount"></span></div><div class="letter-progress"><i id="letterBar"></i></div><p class="paper letter-copy" id="letterCopy" role="button" tabindex="0" aria-label="Ketuk untuk menampilkan seluruh paragraf"></p><div class="letter-controls"><button class="pxbtn" id="letterPrev">← SEBELUMNYA</button><button class="pxbtn" id="letterSkip">TAMPILKAN</button><button class="pxbtn" id="letterNext">LANJUT →</button></div></div>`);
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
window.openGift=(title,lines,face)=>{$('#mt').textContent=title;$('#mod').classList.add('on');B('<div class="dlg">'+(face?'<img class="face" src="'+spriteUrl(face)+'" alt="">':'')+'<div class="paper" id="lt"></div></div>');const tk=++caveTk;let i=0;const nxt=()=>{if(tk!==caveTk||!$('#lt')||i>=lines.length)return;const p=document.createElement('p');$('#lt').appendChild(p);typer(p,lines[i++],()=>setTimeout(nxt,500))};setTimeout(nxt,300)};
const T={'Ocean Arcade':arcade,'Message Dock':dock,'Ocean Radio':radio,'Memory Pier':pier,'Treasure Cave':cave,'Moonlight Spot':moon};
$$('.hotspot').forEach(b=>b.onclick=e=>{burst(e.clientX,e.clientY,8);$('#mt').textContent=b.dataset.k.toUpperCase();$('#mod').classList.add('on');T[b.dataset.k]()});
$('#home').addEventListener('click',close);
})();
