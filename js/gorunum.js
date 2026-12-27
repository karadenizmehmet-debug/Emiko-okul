/* Ders Rotası 6 · Görünümler (tasarım seçimi) · Hazırlayan: Mehmet Karadeniz, 2026-2027
   Seçim localStorage "emiko-gorunum" içinde tutulur, <html data-g="..."> olarak uygulanır. Biçim: css/gorunum.css */
const GORUNUMLER=[
 {id:"sade",ad:"Sade",font:"",c:'<rect width="120" height="76" fill="#f3f5f9"/><rect x="8" y="8" width="104" height="16" rx="4" fill="#2563c9"/><g fill="#fff"><rect x="8" y="30" width="32" height="17" rx="4"/><rect x="44" y="30" width="32" height="17" rx="4"/><rect x="80" y="30" width="32" height="17" rx="4"/><rect x="8" y="52" width="32" height="17" rx="4"/><rect x="44" y="52" width="32" height="17" rx="4"/><rect x="80" y="52" width="32" height="17" rx="4"/></g>'},
 {id:"yan",ad:"Yan menü",font:"Figtree:wght@400;500;600;700;800",c:'<rect width="120" height="76" fill="#fff"/><rect width="34" height="76" fill="#0f3f42"/><rect x="4" y="10" width="26" height="8" rx="3" fill="#fff"/><path d="M6 27h20M6 37h16M6 47h20M6 57h14" stroke="#a9c9c5" stroke-width="3"/><rect x="42" y="10" width="70" height="14" rx="3" fill="#c2500e"/><path d="M42 36h70M42 48h70M42 60h70" stroke="#c9d3d2" stroke-width="3"/>'},
 {id:"defter",ad:"Defterler",font:"Andika:wght@400;700",c:'<rect width="120" height="76" fill="#cfe6da"/><g><rect x="10" y="8" width="28" height="42" rx="3" fill="#c2500e"/><rect x="46" y="8" width="28" height="42" rx="3" fill="#2359b8"/><rect x="82" y="8" width="28" height="42" rx="3" fill="#177047"/></g><path d="M16 15h18v10H16zM52 15h18v10H52zM88 15h18v10H88z" fill="#fff"/><rect y="52" width="120" height="6" fill="#8a5f3c"/>'},
 {id:"harita",ad:"Hat haritası",font:"Overpass:wght@400;600;700;800",c:'<rect width="120" height="76" fill="#fff"/><g fill="none" stroke-width="5" stroke-linejoin="round"><path d="M14 38 38 14h70" stroke="#c2500e"/><path d="M14 38h82" stroke="#2359b8"/><path d="M14 38 38 62h52" stroke="#177047"/></g><g fill="#fff" stroke="#14202e" stroke-width="2.5"><circle cx="14" cy="38" r="7"/><circle cx="56" cy="14" r="4"/><circle cx="82" cy="14" r="4"/><circle cx="56" cy="38" r="4"/><circle cx="82" cy="38" r="4"/><circle cx="56" cy="62" r="4"/></g>'},
 {id:"blok",ad:"Renk blokları",font:"Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600;700",c:'<path d="M0 0h40v38H0z" fill="#f26a1b"/><path d="M40 0h40v38H40z" fill="#2563d9"/><path d="M80 0h40v38H80z" fill="#f5c21b"/><path d="M0 38h40v38H0z" fill="#8a3fd1"/><path d="M40 38h40v38H40z" fill="#12a05c"/><path d="M80 38h40v38H80z" fill="#ec5b9c"/>'},
 {id:"bugun",ad:"Bugün",font:"Rubik:wght@400;500;600;700",c:'<rect width="120" height="76" fill="#fff"/><rect width="120" height="34" fill="#ffd95a"/><path d="M8 10h56" stroke="#1d2433" stroke-width="5"/><g fill="#1d2433"><circle cx="13" cy="24" r="4"/><circle cx="29" cy="24" r="2"/><circle cx="45" cy="24" r="2"/><circle cx="61" cy="24" r="2"/><circle cx="77" cy="24" r="2"/></g><circle cx="95" cy="24" r="5" fill="#1f4fd8"/><path d="M22 46h60M22 60h44" stroke="#c9ced9" stroke-width="4"/><g fill="none" stroke="#1f4fd8" stroke-width="2"><circle cx="12" cy="46" r="4"/><circle cx="12" cy="60" r="4"/></g>'}];
let gorunum=document.documentElement.dataset.g||"sade";
if(!GORUNUMLER.some(g=>g.id===gorunum))gorunum="sade";
const GENIS=matchMedia("(min-width:900px)");
const yanMi=()=>gorunum==="yan"&&GENIS.matches;
const esas=()=>DERSLER.filter(d=>!d.grup),sinavD=()=>DERSLER.filter(d=>d.grup);
const git=(d,t,m,s)=>{state.d=d;state.t=t||null;state.m=m||"konu";state.st=s||null;render();window.scrollTo({top:0})};
function gorFont(g){if(!g.font||document.getElementById("f-"+g.id))return;const l=document.createElement("link");l.id="f-"+g.id;l.rel="stylesheet";l.href=`https://fonts.googleapis.com/css2?family=${g.font}&display=swap`;document.head.appendChild(l)}
function gorUygula(id){const g=GORUNUMLER.find(x=>x.id===id);gorunum=id;document.documentElement.dataset.g=id;gorFont(g);gorRenk();
  try{localStorage.setItem("emiko-gorunum",id)}catch(e){}}
function gorRenk(){const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=getComputedStyle(document.body).backgroundColor}

/* ---------- Seçim penceresi ---------- */
const gorPen=document.createElement("dialog");gorPen.id="gorPen";gorPen.setAttribute("aria-labelledby","gorBas");
gorPen.innerHTML=`<div class="gp-ust"><h2 id="gorBas">Görünüm seç</h2><button type="button" class="tbtn" aria-label="Kapat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
<div class="gp-liste">${GORUNUMLER.map(g=>`<button type="button" data-g-sec="${g.id}"><svg viewBox="0 0 120 76" aria-hidden="true">${g.c}</svg><span>${g.ad}</span></button>`).join("")}</div>`;
document.body.appendChild(gorPen);
const gorIsaret=()=>$$("[data-g-sec]",gorPen).forEach(b=>b.setAttribute("aria-pressed",b.dataset.gSec===gorunum));
$("#gorBtn").onclick=()=>{gorIsaret();gorPen.showModal()};
$(".tbtn",gorPen).onclick=()=>gorPen.close();
gorPen.addEventListener("click",e=>{if(e.target===gorPen)gorPen.close()});
$$("[data-g-sec]",gorPen).forEach(b=>b.onclick=()=>{gorUygula(b.dataset.gSec);gorIsaret();render();gorPen.close();window.scrollTo({top:0})});
GENIS.addEventListener("change",()=>{if(!tamAcik&&!fsAcik&&(gorunum==="yan"||gorunum==="harita"&&!state.d)&&!/TEXTAREA|INPUT/.test(document.activeElement.tagName))render()});
matchMedia("(prefers-color-scheme:dark)").addEventListener("change",gorRenk);
$("#temaBtn").addEventListener("click",()=>setTimeout(gorRenk));

/* ---------- Yan menü ---------- */
const yanEl=document.createElement("nav");yanEl.id="yanMenu";yanEl.setAttribute("aria-label","Dersler");$("#app").prepend(yanEl);
function yanCiz(d,T){
  yanEl.hidden=!yanMi();if(yanEl.hidden)return;
  const ust=`<div class="ym-ad">Ders Rotası 6 <span>${VERSIYON}</span></div>`;
  if(T){yanEl.innerHTML=ust+`<button type="button" class="ym" data-geri><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>${d.ad}</button>`+(state.m==="konu"?"":d.temas.map(t=>`<button type="button" class="ym" data-t="${t.id}" ${t===T?'aria-current="true"':""}>${t.ad}</button>`).join(""));
    $("[data-geri]",yanEl).onclick=()=>git(d.id);$$("[data-t]",yanEl).forEach(b=>b.onclick=()=>git(d.id,b.dataset.t,state.m));return}
  const sat=x=>`<button type="button" class="ym" data-d="${x.id}" ${x.hazir?"":"disabled"} ${d&&x.id===d.id?'aria-current="true"':""}><i style="background:${x.renk}"></i>${x.ad}<b>${x.temas.length}</b></button>`;
  yanEl.innerHTML=ust+esas().map(sat).join("")+`<div class="ym-b">Sınava hazırlık</div>`+sinavD().map(sat).join("");
  $$("[data-d]",yanEl).forEach(b=>b.onclick=()=>git(b.dataset.d))}
/* Yan menüde ayrı ana sayfa yok: son çalışılan dersle açılır */
function yanDers(){if(yanMi()&&!state.d){const o=store.son&&DERSLER.find(d=>d.id===store.son.d&&d.hazir);state.d=(o||DERSLER.find(d=>d.id==="fen"&&d.hazir)||DERSLER.find(d=>d.hazir)||{}).id||null}}

/* Yan menüde "kaldığın yer" kartı dersin tema listesinin üstünde durur */
function yanDevam(d){const o=store.son;if(!yanMi()||!o||o.d!==d.id)return;const t=d.temas.find(x=>x.id===o.t);if(!t)return;
  const n=sayfaSay(t),k=Math.min(kalinan(d,t)+1,n);
  view.insertAdjacentHTML("afterbegin",`<button type="button" class="devam" id="devam" style="--dc:${d.renk}"><span class="dtx"><span class="o">Kaldığın yer: sayfa ${k} / ${n}</span><span class="n">${t.ad}</span></span><span class="git"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></span><span class="prog"><i style="width:${k/n*100}%"></i></span></button>`);
  $("#devam").onclick=()=>git(d.id,t.id)}

/* ---------- Hat haritası ana sayfası ---------- */
let durSec=null;
function haritaCiz(){
  const L=esas().filter(d=>d.hazir),bul=o=>{const d=o&&DERSLER.find(x=>x.id===o.d&&x.hazir),t=d&&d.temas.find(x=>x.id===o.t);return t?[d,t]:null};
  const son=bul(store.son),[sd,st]=bul(durSec)||son||[L[0],L[0].temas[0]];
  const sira=sd.temas.indexOf(st)+1,k=kalinan(sd,st),n=sayfaSay(st),basla=k>0||son&&son[1]===st;
  view.innerHTML=`<div class="harita"><div class="h-sol"><button type="button" class="h-kart" id="hAc"><span>${sd.ad}, ${sira}. durak</span><b>${st.ad}</b><span class="h-git">${basla?`Sayfa ${Math.min(k+1,n)} / ${n}, devam et`:"Temayı aç"}</span></button>
   <div class="h-sinav">${sinavD().map(d=>`<button type="button" data-ders="${d.id}"><b>${d.ad}</b><span>${d.kart||""}</span></button>`).join("")}</div></div>
   <div class="h-hatlar">${L.map(d=>`<div class="hat" style="--dc:${d.renk}"><button type="button" class="h-ad" data-ders="${d.id}">${d.ad}</button><div class="h-dur">${d.temas.map((t,i)=>{const [y]=temaYildiz(d,t);return `<button type="button" data-d="${d.id}" data-t="${t.id}" aria-label="${d.ad}, ${i+1}. durak: ${t.ad}" class="${kalinan(d,t)||y?"dolu":""}" ${t===st?'aria-current="true"':""}><i>${i+1}</i></button>`}).join("")}</div></div>`).join("")}</div>
   <svg class="h-yelpaze" aria-hidden="true"></svg></div>`;
  $("#hAc").onclick=()=>git(sd.id,st.id);
  $$("[data-ders]",view).forEach(b=>b.onclick=()=>git(b.dataset.ders));
  // İlk dokunuş durağın adını karta yazar, seçili durağa ikinci dokunuş açar
  $$(".h-dur button",view).forEach(b=>b.onclick=()=>{if(b.getAttribute("aria-current"))return git(b.dataset.d,b.dataset.t);
    const y=scrollY;durSec={d:b.dataset.d,t:b.dataset.t};haritaCiz();window.scrollTo(0,y);const a=$('.h-dur [aria-current]',view);if(a)a.focus({preventScroll:true})});
  yelpaze()}
/* Başlangıç noktasından hatlara açılan çizgiler (yalnız geniş ekran) */
function yelpaze(){const s=$(".h-yelpaze",view);if(!s||!GENIS.matches)return;const H=$(".harita",view).getBoundingClientRect(),x0=52;
  const y=$$(".h-dur",view).map(e=>{const r=e.getBoundingClientRect();return [r.left-H.left+22,r.top-H.top+r.height/2]});if(!y.length)return;
  const ym=(y[0][1]+y[y.length-1][1])/2,R=$$(".hat",view).map(h=>getComputedStyle(h).getPropertyValue("--dc"));
  s.setAttribute("viewBox",`0 0 ${H.width} ${H.height}`);
  s.innerHTML=y.map(([x,b],i)=>`<path d="M${x0} ${ym}L${x0+Math.abs(b-ym)} ${b}H${x}" style="stroke:${R[i]}"/>`).join("")+`<circle cx="${x0}" cy="${ym}" r="24"/>`}
addEventListener("resize",()=>{if(gorunum==="harita"&&!state.d)yelpaze()});

/* ---------- Bugün ana sayfası: günlük plan ilerlemeden üretilir, gün boyunca aynı kalır ---------- */
const gunAd=t=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`;
const gunFark=s=>{const [y,a,g]=s.split("-").map(Number),b=new Date();return Math.round((Date.UTC(y,a-1,g)-Date.UTC(b.getFullYear(),b.getMonth(),b.getDate()))/864e5)};
const dt=o=>{const d=DERSLER.find(x=>x.id===o.d&&x.hazir),t=d&&d.temas.find(x=>x.id===o.t);return t?[d,t]:null};
function planYap(){
  const P=[],oku=(d,t)=>{const k=kalinan(d,t),n=sayfaSay(t);if(k>=n-1||P.some(p=>p.d===d.id&&p.t===t.id))return false;P.push({tip:"konu",d:d.id,t:t.id,hedef:Math.min(n-1,k+3)});return true};
  const s=store.son&&dt(store.son),ders=s?s[0]:DERSLER.find(d=>d.id==="fen"&&d.hazir)||DERSLER.find(d=>d.hazir);if(!ders)return P;
  const sira=s?[s[1],...ders.temas.filter(t=>t!==s[1])]:ders.temas;
  const konu=sira.find(t=>oku(ders,t))||sira[0];
  const bos=stationsFor(ders,konu.id).find(x=>x.id!=="yazili"&&!(store.sc&&store.sc[ders.id+":"+konu.id]&&store.sc[ders.id+":"+konu.id][x.id]));
  if(bos)P.push({tip:"ist",d:ders.id,t:konu.id,st:bos.id});
  const y=SINAVLAR.filter(x=>gunFark(x.tarih)>=0&&dt(x)).sort((a,b)=>a.tarih<b.tarih?-1:1);
  if(!y.some(x=>oku(...dt(x))))for(const d of esas())if(d!==ders&&d.hazir&&d.temas.some(t=>oku(d,t)))break;
  return P}
function plan(){const g=gunAd(new Date());if(!store.plan||store.plan.gun!==g){store.plan={gun:g,is:planYap()};save()}return store.plan.is.filter(dt)}
const bitti=p=>p.tip==="konu"?kalinan(...dt(p))>=p.hedef:!!(store.sc&&store.sc[p.d+":"+p.t]&&store.sc[p.d+":"+p.t][p.st]);
function bugunCiz(){
  const S=SINAVLAR.map(x=>({...x,f:gunFark(x.tarih)})).filter(x=>x.f>=0).sort((a,b)=>a.f-b.f),s=S[0];
  const bas=!s?"Bugün ne çalışıyoruz?":s.f===0?`Bugün ${s.ad} yazılısı var`:s.f===1?`Yarın ${s.ad} yazılısı var`:`${s.ad} yazılısına ${s.f} gün var`;
  const serit=!s||s.f>11?"":`<ol class="b-gun">${Array.from({length:12},(_,i)=>{const t=new Date();t.setDate(t.getDate()+i);const x=S.find(e=>e.f===i);
    return `<li class="${i===0?"bu":""} ${x?"sn":""}"><span>${["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"][t.getDay()]}</span><b>${t.getDate()}</b><span>${x?x.kisa||x.ad:i===0?"Bugün":""}</span></li>`}).join("")}</ol>`;
  const P=plan(),ilk=P.findIndex(p=>!bitti(p));
  view.innerHTML=`<section class="b-ust"><h2>${bas}</h2>${serit}</section>
  <h2 class="gbas">${ilk<0&&P.length?"Bugünün işleri bitti, tebrikler":"Bugün yapılacaklar"}</h2>
  <ul class="b-is">${P.map((p,i)=>{const [d,t]=dt(p),b=bitti(p),n=p.tip==="konu"&&sayfaSay(t),ist=p.tip==="ist"&&STATIONS.find(x=>x.id===p.st);
    return `<li class="${b?"bit":""}"><span class="b-dai" aria-label="${b?"Bitti":"Yapılacak"}">${b?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>':""}</span><span class="dtx"><span class="n">${ist?(p.st==="det"&&d.detAd||ist.name):t.ad}</span><span class="o">${ist?`${d.ad}, ${t.ad}`:`${d.ad}, sayfa ${Math.min(kalinan(d,t)+1,n)} / ${n}, hedef ${p.hedef+1}. sayfa`}</span></span><button type="button" class="btn ${i===ilk?"":"ghost"}" data-i="${i}">${b?"Yine aç":i===ilk?"Başla":"Aç"}</button></li>`}).join("")}</ul>
  <h2 class="gbas">Bütün dersler</h2><div class="b-ders">${[...esas(),...sinavD()].map(d=>`<button type="button" data-d="${d.id}" style="--dc:${d.renk}" ${d.hazir?"":"disabled"}><i></i>${d.ad}</button>`).join("")}</div>`;
  $$("[data-i]",view).forEach(b=>b.onclick=()=>{const p=P[+b.dataset.i];git(p.d,p.t,p.tip,p.st)});
  $$(".b-ders [data-d]",view).forEach(b=>b.onclick=()=>git(b.dataset.d))}
gorUygula(gorunum);
