const WA='6281234567890'; // GANTI dengan nomor WhatsApp Anda (format 62...)
const PAGES=[['index.html','Beranda'],['layanan.html','Layanan'],['portofolio.html','Portofolio'],['request.html','Request'],['kontak.html','Kontak']];
const PORTFOLIO_CATEGORIES=[['creative-design','Creative Design'],['multimedia','Multimedia'],['maintenance','Maintenance Laptop & PC'],['networking','Networking'],['developer','Developer'],['cctv','CCTV']];
const $=(s,r=document)=>r.querySelector(s),LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
// Tema gelap/terang
const setTheme=t=>{document.documentElement.dataset.theme=t;localStorage.setItem('zdw_theme',t);const b=$('#themeBtn');if(b)b.textContent=t==='dark'?'☀ Terang':'☾ Gelap'};
setTheme(localStorage.getItem('zdw_theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
// Header & Footer
const cur=location.pathname.split('/').pop()||'index.html';
$('#site-header').outerHTML=`<header><div class="wrap"><a class="logo" href="index.html">Zefanya Digital Work</a><button class="nav-toggle" id="menuToggle" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="siteNav"><span class="menu-toggle-icon" aria-hidden="true"><span></span><span></span><span></span></span><span id="menuToggleLabel">Menu</span></button><nav id="siteNav" aria-label="Menu utama">${PAGES.map(([h,n])=>h==='portofolio.html'?`<details class="nav-dropdown"><summary>${n}</summary><div class="nav-dropdown-menu"><a href="${h}"${h===cur?' aria-current="page"':''}>Semua Portofolio</a>${PORTFOLIO_CATEGORIES.map(([slug,name])=>`<a href="${h}#${slug}">${name}</a>`).join('')}</div></details>`:`<a href="${h}"${h===cur?' aria-current="page"':''}>${n}</a>`).join('')}</nav><button id="themeBtn" aria-label="Ganti tema"></button></div></header>`;
$('#site-footer').outerHTML=`<footer><div class="wrap"><div><h3>Zefanya Digital Work</h3><p>Desain kreatif, multimedia, dan layanan IT untuk usaha Anda.</p></div><div><h3>Halaman</h3>${PAGES.map(([h,n])=>`<a href="${h}">${n}</a><br>`).join('')}</div><div><h3>Hubungi</h3><p>WhatsApp: +${WA}<br>Email: halo@zefanya.example<br>Senin–Sabtu, 09.00–17.00</p></div></div><div class="wrap"><p>© ${new Date().getFullYear()} Zefanya Digital Work</p></div></footer>`;
setTheme(document.documentElement.dataset.theme);
$('#themeBtn').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
const menuToggle=$('#menuToggle'),siteNav=$('#siteNav');
const closeMenu=()=>{menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Buka menu');$('#menuToggleLabel').textContent='Menu';siteNav.classList.remove('open')};
menuToggle.onclick=()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Tutup menu':'Buka menu');$('#menuToggleLabel').textContent=open?'Tutup':'Menu';siteNav.classList.toggle('open',open)};
siteNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
// Chat: bot + admin
const BOT=[[/harga|biaya|tarif/,'Harga tergantung kebutuhan. Kirim detailnya lewat halaman Request, kami balas dengan penawaran.'],[/cctv|kamera/,'Kami melayani survei, pemasangan, dan maintenance CCTV (rumah, toko, kantor). Mau jadwalkan survei?'],[/laptop|pc|komputer|service|rusak/,'Maintenance laptop & PC: diagnosa, bersih-bersih, upgrade RAM/SSD, instal ulang OS. Ceritakan keluhannya ya.'],[/jaringan|wifi|network|router/,'Kami bantu setup & troubleshooting jaringan: router, WiFi, kabel LAN, mikrotik.'],[/web|developer|aplikasi|website/,'Kami membuat website dan aplikasi sesuai kebutuhan usaha Anda. Ceritakan idenya!'],[/desain|logo|poster|flyer|video|multimedia/,'Desain & multimedia: logo, flyer, poster, konten sosial media, editing video.'],[/jam|buka|kontak|alamat/,'Kami buka Senin–Sabtu 09.00–17.00. Kontak lengkap ada di halaman Kontak.']];
const bot=t=>(BOT.find(([r])=>r.test(t.toLowerCase()))||[0,'Maaf, saya belum paham. Ketik "admin" untuk bicara langsung dengan admin.'])[1];
let chat=LS('zdw_chat',[]),mode=LS('zdw_mode','bot');
const save=()=>{localStorage.setItem('zdw_chat',JSON.stringify(chat));localStorage.setItem('zdw_mode',JSON.stringify(mode))};
document.body.insertAdjacentHTML('beforeend',`<button id="chatBtn">💬 Chat</button><div id="chatBox" role="dialog" aria-label="Chat"><div class="ch"><strong id="chTitle"></strong><button id="swap" style="padding:2px 10px"></button></div><div id="msgs" aria-live="polite"></div><div class="quick"><button>Harga</button><button>CCTV</button><button>Laptop rusak</button></div><form id="chatForm"><input id="chIn" placeholder="Tulis pesan..." autocomplete="off" aria-label="Pesan"><button class="btn main">Kirim</button></form></div>`);
function render(){$('#chTitle').textContent=mode==='bot'?'🤖 Asisten Zefanya':'👤 Admin';$('#swap').textContent=mode==='bot'?'Ke admin':'Ke bot';
 const list=chat.length?chat:[{from:'bot',text:'Halo! Saya asisten Zefanya Digital Work. Tanya soal desain, multimedia, IT, atau CCTV.'}];
 $('#msgs').innerHTML=list.map(m=>`<div class="m ${m.from}">${m.text.replace(/</g,'&lt;')}</div>`).join('');$('#msgs').scrollTop=1e9}
const add=(from,text)=>{chat.push({from,text,t:Date.now()});save();render()};
$('#chatBtn').onclick=()=>{$('#chatBox').classList.toggle('open');render()};
$('#swap').onclick=()=>{mode=mode==='bot'?'admin':'bot';add('bot',mode==='admin'?'Anda terhubung ke admin. Pesan akan dibalas saat admin online.':'Kembali ke asisten bot.')};
function send(t){if(!t.trim())return;add('user',t);if(mode==='bot'){if(/admin/i.test(t)){mode='admin';add('bot','Baik, dialihkan ke admin. Silakan tulis pesan Anda.')}else setTimeout(()=>add('bot',bot(t)),500)}}
$('#chatForm').onsubmit=e=>{e.preventDefault();send($('#chIn').value);$('#chIn').value=''};
document.querySelectorAll('.quick button').forEach(b=>b.onclick=()=>send(b.textContent));
addEventListener('storage',()=>{chat=LS('zdw_chat',[]);render()});
const portfolioItems=document.querySelectorAll('.portfolio-item');
if(portfolioItems.length){
 const showPortfolioCategory=()=>{
  const selected=location.hash.slice(1);
  const category=PORTFOLIO_CATEGORIES.some(([slug])=>slug===selected)?selected:'';
  portfolioItems.forEach(item=>{item.hidden=Boolean(category)&&item.dataset.category!==category});
 };
 showPortfolioCategory();
 addEventListener('hashchange',showPortfolioCategory);
}
// Form request
const f=$('#reqForm');if(f)f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));d.t=Date.now();const r=LS('zdw_req',[]);r.push(d);localStorage.setItem('zdw_req',JSON.stringify(r));
 const txt=`Halo Zefanya Digital Work, saya ${d.nama}.%0ALayanan: ${d.layanan}%0AKontak: ${d.kontak}%0AKebutuhan: ${d.detail}`;
 $('#reqOk').hidden=false;$('#reqWa').href=`https://wa.me/${WA}?text=${txt}`;f.reset()};
