const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
const grid=$('[data-lib]');
if(grid){
 const kind=grid.dataset.lib;
 let items=kind==='all'?['pdfs','pictures','videos','songs'].flatMap(k=>DATA[k].filter(x=>k==='pdfs'||k==='pictures'||x.download).map(x=>({...x,cat:{pdfs:'PDF',pictures:'Picture',videos:'Video',songs:'Audio'}[k]}))):DATA[kind],cat='All';
 const card=x=>{
  if(kind==='projects')return `<article class="card"><img src="${x.img}" alt=""><h3>${x.title}</h3><p>${x.desc}</p><p><small>${x.tech}</small></p><a class="btn" href="${x.live}">Live demo</a> <a class="btn alt" href="${x.src}">Source code</a></article>`;
  const f=esc(x.file),t=esc(x.title);
  const media=kind==='pictures'?`<img src="${f}" alt="${t}" loading="lazy" data-full tabindex="0">`:kind==='videos'?`<video src="${f}#t=0.5" controls preload="metadata"></video>`:'';
  return `<article class="card">${media}<h3>${t}</h3><p>${esc(x.desc)}</p><p><small>${esc(x.file.startsWith('blob:')?x.title:x.file.split('/').pop())}</small></p>${kind==='pdfs'?`<a class="btn alt" href="${f}" target="_blank">Preview</a> `:''}${kind!=='videos'||x.download?`<a class="btn" href="${f}" download>Download</a>`:''}</article>`};
 const draw=()=>{const q=($('#q')?.value||'').toLowerCase();const s=items.filter(x=>(cat==='All'||x.cat===cat)&&(x.title+x.desc+(x.cat||'')).toLowerCase().includes(q));grid.innerHTML=s.map(card).join('');if($('#none'))$('#none').hidden=!!s.length};
 const chips=()=>{if($('#cats'))$('#cats').innerHTML=['All',...new Set(items.map(x=>x.cat))].map(c=>`<button aria-pressed="${c===cat}">${esc(c)}</button>`).join('')};
 chips();draw();
 if($('#q')){$('#q').oninput=draw;$('#cats').onclick=e=>{if(e.target.tagName==='BUTTON'){cat=e.target.textContent;chips();draw()}}}
 if($('#up'))$('#up').onchange=e=>{for(const f of e.target.files)items=[{file:URL.createObjectURL(f),title:f.name,cat:'Yours',desc:'Local preview',download:false},...items];chips();draw()};
 const open=e=>{if(e.target.dataset.full!==undefined){$('#view img').src=e.target.src;$('#view img').alt=e.target.alt;$('#view').showModal()}};
 grid.onclick=open;grid.onkeydown=e=>{if(e.key==='Enter')open(e)};
 if($('#view'))$('#view button').onclick=()=>$('#view').close();
}
const au=$('#au');
if(au){
 const S=DATA.songs;let i=0,sh=false,rp=false;
 const load=(n,go)=>{i=(n+S.length)%S.length;au.src=S[i].file;$('#now').textContent=S[i].title;$('#dl').href=S[i].file;$('#dl').hidden=!S[i].download;
  $('#list').innerHTML=S.map((s,k)=>`<li${k===i?' aria-current="true"':''}><button data-k="${k}">${s.title}</button></li>`).join('');if(go)au.play()};
 const step=d=>load(sh&&S.length>1?(i+1+Math.floor(Math.random()*(S.length-1)))%S.length:i+d,true);
 $('#play').onclick=()=>au.paused?au.play():au.pause();au.onplay=()=>$('#play').textContent='Pause';au.onpause=()=>$('#play').textContent='Play';
 $('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);au.onended=()=>rp?au.play():step(1);
 $('#shuf').onclick=e=>e.target.setAttribute('aria-pressed',sh=!sh);$('#rep').onclick=e=>e.target.setAttribute('aria-pressed',rp=!rp);
 au.ontimeupdate=()=>$('#seek').value=au.currentTime/au.duration*100||0;$('#seek').oninput=e=>{if(au.duration)au.currentTime=e.target.value/100*au.duration};
 au.volume=.7;$('#vol').oninput=e=>au.volume=e.target.value;$('#list').onclick=e=>{if(e.target.dataset.k)load(+e.target.dataset.k,true)};load(0);
}
const lf=$('#login');
if(lf){
 let store=localStorage.getItem('hkSession')?localStorage:sessionStorage;
 const show=()=>{const u=store.getItem('hkSession');lf.hidden=!!u;$('#dash').hidden=!u;$('#title').textContent=u?'Your dashboard':'Log in to HK Software';if(u)$('#hello').textContent='Welcome, '+u};
 lf.onsubmit=async e=>{e.preventDefault();
  const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(lf.pass.value)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  if(h!=='c6cdd40819368862a04bef73e1be016df3918600525ce4be5c31b9aaeda4b572'){$('#err').textContent='Wrong password. Check capital letters and spaces, then try again.';return}
  $('#err').textContent='';store=lf.rem.checked?localStorage:sessionStorage;store.setItem('hkSession',lf.user.value.trim());location.replace('index.html')};
 $('#eye').onclick=e=>{const p=$('#pw'),s=p.type==='password';p.type=s?'text':'password';e.target.textContent=s?'Hide password':'Show password'};
 $('#settings').onsubmit=e=>{e.preventDefault();store.setItem('hkSession',e.target.nick.value.trim());e.target.reset();show()};
 $('#out').onclick=()=>{localStorage.removeItem('hkSession');sessionStorage.removeItem('hkSession');location.replace('login.html')};show();
}
const cf=$('#contact');
if(cf)cf.onsubmit=async e=>{e.preventDefault();const s=$('#status');
 if(!CONTACT_ENDPOINT){s.textContent='Message not sent: the contact form isn’t connected yet. Please reach me through GitHub below.';return}
 s.textContent='Sending…';
 try{const r=await fetch(CONTACT_ENDPOINT,{method:'POST',body:new FormData(cf),headers:{Accept:'application/json'}});if(!r.ok)throw 0;cf.reset();s.textContent='Message sent.'}catch{s.textContent='Message not sent. Check your connection and try again.'}};

// Profile photo (also the logo). Saved in this browser until removed.
const showPhoto=()=>document.querySelectorAll('img.me').forEach(m=>{m.onerror=()=>{m.onerror=null;m.src='assets/profile.svg'};m.src=localStorage.getItem('hkPhoto')||'assets/me.jpg'});
showPhoto();
if($('#photo')){
 $('#photo').onchange=async e=>{const f=e.target.files[0];if(!f)return;
  try{const b=await createImageBitmap(f),n=Math.min(b.width,b.height),c=document.createElement('canvas');c.width=c.height=400;
   c.getContext('2d').drawImage(b,(b.width-n)/2,(b.height-n)/2,n,n,0,0,400,400);
   localStorage.setItem('hkPhoto',c.toDataURL('image/jpeg',.85));showPhoto();$('#pstat').textContent='Photo saved.'}
  catch{$('#pstat').textContent='Photo not saved. Try a different JPG or PNG.'}e.target.value=''};
 $('#unphoto').onclick=()=>{localStorage.removeItem('hkPhoto');showPhoto();$('#pstat').textContent='Photo removed.'};
}
// Funk background music. Browsers only allow it after a tap or key press.
const bg=new Audio('assets/funk.wav');bg.loop=true;bg.volume=.25;
let bgOn=localStorage.getItem('hkBg')!=='off';
const bgBtn=document.createElement('button');bgBtn.id='bg';document.body.append(bgBtn);
const busy=()=>[...document.querySelectorAll('audio,video')].some(m=>!m.paused);
const bgSync=()=>{bgBtn.textContent=bgOn?'Music: on':'Music: off';if(bgOn&&!busy())bg.play().catch(()=>{});else bg.pause()};
bgBtn.onclick=()=>{bgOn=!bgOn;localStorage.setItem('hkBg',bgOn?'on':'off');bgSync()};
['pointerdown','keydown'].forEach(t=>document.addEventListener(t,e=>{if(e.target!==bgBtn&&bg.paused)bgSync()}));
['play','pause','ended'].forEach(t=>document.addEventListener(t,bgSync,true));
bgSync();

const th=document.createElement('button');th.id='theme';document.body.append(th);
const theme=t=>{document.documentElement.dataset.theme=t;th.textContent=t==='dark'?'Light theme':'Dark theme';localStorage.setItem('hkTheme',t)};
th.onclick=()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark');theme(localStorage.getItem('hkTheme')||'light');
