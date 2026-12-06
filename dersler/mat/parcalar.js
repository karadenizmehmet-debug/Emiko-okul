/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/* ====================== MATEMATİK ETKİLEŞİMLİ PARÇALARI ====================== */
const divisors=n=>{const d=[];for(let i=1;i<=n;i++)if(n%i===0)d.push(i);return d};
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
const primeF=n=>{const f=[];let p=2;while(n>1){while(n%p===0){f.push(p);n/=p}p++}return f};
const FT="font-family=\"Lexend\"";

/* 1) Dikdörtgen dizici: çarpan çiftleri */
W.carpan=el=>{
  let n=12,pick=0;
  el.innerHTML=`<div class="ctrls"><label for="cN">Kare sayısı <input type="range" id="cN" min="2" max="36" value="12"><span class="pill accp" id="cNv">12</span></label></div>
  <div class="seg" id="cP"></div><div class="svgbox"><svg id="cS" viewBox="0 0 380 210" role="img" aria-label="Kareleri dikdörtgen biçiminde dizme"></svg></div>
  <div class="readout" id="cR"></div><div class="say" id="cY"></div>`;
  function draw(){
    const d=divisors(n),pairs=d.filter(x=>x<=n/x).map(x=>[x,n/x]);
    if(pick>=pairs.length)pick=pairs.length-1;
    $("#cNv",el).textContent=n;
    $("#cP",el).innerHTML=pairs.map((p,k)=>`<button data-k="${k}" aria-pressed="${k===pick}">${p[0]} × ${p[1]}</button>`).join("");
    $$("#cP button",el).forEach(b=>b.onclick=()=>{pick=+b.dataset.k;draw()});
    const [r,c]=pairs[pick],cols=Math.max(r,c),rows=Math.min(r,c),sz=Math.min(340/cols,170/rows,34),ox=(380-cols*sz)/2,oy=(196-rows*sz)/2;
    let s=gridBg(380,210);
    for(let i=0;i<rows;i++)for(let j=0;j<cols;j++)s+=`<rect x="${ox+j*sz+1.5}" y="${oy+i*sz+1.5}" width="${sz-3}" height="${sz-3}" rx="3" fill="var(--acc)" fill-opacity="${.55+.45*((i+j)%2)}"/>`;
    s+=`<text x="190" y="${oy-6}" text-anchor="middle" font-size="12" fill="var(--ink)" ${FT}>${cols} sütun</text><text x="${ox-8}" y="${oy+rows*sz/2+4}" text-anchor="end" font-size="12" fill="var(--ink)" ${FT}>${rows}</text>`;
    $("#cS",el).innerHTML=s;
    $("#cR",el).innerHTML=`<span class="pill">Çarpanlar: ${d.join(", ")}</span><span class="pill accp">${d.length} çarpan</span>${isPrime(n)?`<span class="pill okp">Asal sayı!</span>`:""}`;
    $("#cY",el).innerHTML=isPrime(n)?`${n} kare yalnızca <b>tek sıra</b> hâlinde dizilebiliyor. Sadece 1 ve kendisi çarpanı olan böyle sayılara <b>asal sayı</b> diyeceğiz.`:`${n} kare <b>${pairs.length} farklı</b> dikdörtgen oluşturuyor. Her dikdörtgenin iki kenarı, ${n} sayısının bir çarpan çifti: ${pairs.map(p=>p[0]+" · "+p[1]).join(", ")}.`+(Math.sqrt(n)%1===0?` ${Math.sqrt(n)} · ${Math.sqrt(n)} bir <b>kare</b> oluşturuyor; bu yüzden ${n} sayısının çarpan sayısı tek.`:"");
  }
  $("#cN",el).oninput=e=>{n=+e.target.value;pick=0;draw()};draw();
};

/* 2) Bölünebilme dedektörü */
W.bolun=el=>{
  el.innerHTML=`<div class="ctrls"><label for="bN">Bir sayı yaz <input id="bN" type="text" inputmode="numeric" maxlength="9" value="4536" class="numin"></label>
  <span class="seg"><button data-v="246">246</button><button data-v="1035">1035</button><button data-v="7128">7128</button><button data-v="98765">98765</button></span></div>
  <div class="divgrid" id="bG"></div><div class="say" id="bY"></div>`;
  const inp=$("#bN",el);
  function draw(){
    const v=inp.value.replace(/\D/g,"").replace(/^0+(?=\d)/,"");
    if(!v){$("#bG",el).innerHTML="";$("#bY",el).textContent="Rakamlardan oluşan bir sayı yaz.";return}
    const dg=[...v].map(Number),sum=dg.reduce((a,b)=>a+b,0),last=dg[dg.length-1],l2=+v.slice(-2),n=BigInt(v);
    const R=[
      [2,`Birler basamağı ${last}`,last%2===0],
      [3,`Rakamlar toplamı ${sum}`,sum%3===0],
      [4,`Son iki basamak ${String(l2).padStart(v.length>1?2:1,"0")}`,l2%4===0],
      [5,`Birler basamağı ${last}`,last%5===0],
      [6,`Çift mi? ${last%2===0?"evet":"hayır"} · 3'e? ${sum%3===0?"evet":"hayır"}`,last%2===0&&sum%3===0],
      [9,`Rakamlar toplamı ${sum}`,sum%9===0],
      [10,`Birler basamağı ${last}`,last===0]];
    $("#bG",el).innerHTML=R.map(r=>`<div class="dv ${r[2]?"ok":"no"}"><b>${r[0]}</b><span>${r[1]}</span><i>${r[2]?"✓ bölünür":"✗ bölünmez"}</i></div>`).join("");
    const okl=R.filter(r=>r[2]).map(r=>r[0]);
    $("#bY",el).innerHTML=`<b>${v}</b> sayısı ${okl.length?okl.join(", ")+" ile kalansız bölünür.":"bu sayıların hiçbirine kalansız bölünmez."} Rakamlar toplamı: ${dg.join(" + ")} = <b>${sum}</b>. 9'a bölümünden kalan: <b>${Number(n%9n)}</b>.`;
  }
  inp.oninput=draw;$$(".seg button",el).forEach(b=>b.onclick=()=>{inp.value=b.dataset.v;draw()});draw();
};

/* 3) Eratosthenes kalburu */
W.kalbur=el=>{
  const P=[2,3,5,7];let step=0,sel=null;
  el.innerHTML=`<div class="sieve" id="kG"></div><div class="ctrls"><button class="btn" id="kN">2'nin katlarını ele</button><button class="btn ghost" id="kR">Baştan başla</button></div><div class="say" id="kY"></div>`;
  function draw(){
    const crossed=n=>n===1||P.slice(0,step).some(p=>n!==p&&n%p===0);
    const by=n=>P.slice(0,step).find(p=>n!==p&&n%p===0);
    $("#kG",el).innerHTML=Array.from({length:100},(_,i)=>i+1).map(n=>{const c=crossed(n),pr=step===4&&!c;const col=c&&n>1?["c2","c3","c5","c7"][P.indexOf(by(n))]:"";
      return `<button class="sv ${c?"x "+col:""} ${pr?"pr":""} ${P.slice(0,step).includes(n)?"pr":""}" data-n="${n}">${n}</button>`}).join("");
    $$(".sv",el).forEach(b=>b.onclick=()=>{const n=+b.dataset.n;$("#kY",el).innerHTML=n===1?"<b>1</b> asal da bileşik de değildir; baştan elenir.":isPrime(n)?`<b>${n}</b> asaldır: yalnızca 1'e ve ${n}'e bölünür.`:`<b>${n}</b> bileşiktir: ${n} = ${primeF(n).join(" · ")}. Bölenleri: ${divisors(n).join(", ")}.`});
    const kN=$("#kN",el);
    if(step<4){kN.disabled=false;kN.textContent=`${P[step]}'${["nin","ün","in","nin"][step]} katlarını ele`}else{kN.disabled=true;kN.textContent="Kalbur tamam"}
    $("#kY",el).innerHTML=step===0?"1 baştan elendi. 2 asaldır ve onu daire içine alırız. Düğmeye bas: 2 dışındaki bütün çift sayılar elenecek.":step<4?`${P[step-1]}'${["nin","ün","in","nin"][step-1]} katları elendi. Sıradaki elenmemiş sayı ${P[step]}, o da asal. Devam et!`:"7'den sonra yeni bir sayı elenmez (100'e kadar). Elenmeden kalan <b>25 sayı</b> 100'e kadar olan asal sayılardır. Bir sayıya dokun, bilgisini gör.";
  }
  $("#kN",el).onclick=()=>{if(step<4){step++;draw()}};$("#kR",el).onclick=()=>{step=0;draw()};draw();
};

/* 4) Çarpan ağacı */
W.agac=el=>{
  const NUMS=[24,36,60,72,84,90,96,100];let n=60,tree=null;
  el.innerHTML=`<div class="seg" id="aN">${NUMS.map(x=>`<button data-v="${x}" aria-pressed="${x===n}">${x}</button>`).join("")}</div>
  <div class="svgbox"><svg id="aS" viewBox="0 0 380 250" role="img" aria-label="Çarpan ağacı"></svg></div>
  <div class="ctrls"><button class="btn" id="aB">Bir dal ayır</button><button class="btn ghost" id="aF">Hepsini ayır</button><button class="btn ghost" id="aX">Başka yoldan dene</button></div><div class="say" id="aY"></div>`;
  let alt=false;
  const mk=v=>({v,k:null});
  function split(nd){if(isPrime(nd.v)||nd.k)return false;const d=divisors(nd.v).filter(x=>x>1&&x<nd.v);let a=alt?d[Math.floor((d.length-1)/2)]:d[0];const b=nd.v/a;nd.k=[mk(Math.min(a,b)),mk(Math.max(a,b))];return true}
  function next(nd){if(!nd.k)return isPrime(nd.v)?null:nd;return next(nd.k[0])||next(nd.k[1])}
  function leaves(nd,o=[]){if(!nd.k)o.push(nd.v);else{leaves(nd.k[0],o);leaves(nd.k[1],o)}return o}
  function depth(nd){return nd.k?1+Math.max(depth(nd.k[0]),depth(nd.k[1])):0}
  function draw(){
    let s=gridBg(380,250);const D=Math.max(depth(tree),1),dy=Math.min(54,200/D);
    function place(nd,x,y,w){
      if(nd.k){const xl=x-w/2,xr=x+w/2;s+=`<line x1="${x}" y1="${y+12}" x2="${xl}" y2="${y+dy-14}" stroke="var(--muted)" stroke-width="2"/><line x1="${x}" y1="${y+12}" x2="${xr}" y2="${y+dy-14}" stroke="var(--muted)" stroke-width="2"/>`;place(nd.k[0],xl,y+dy,w/2);place(nd.k[1],xr,y+dy,w/2)}
      const p=isPrime(nd.v);s+=p?`<circle cx="${x}" cy="${y}" r="15" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2"/>`:`<rect x="${x-18}" y="${y-13}" width="36" height="26" rx="6" fill="var(--surface)" stroke="var(--acc)" stroke-width="2"/>`;
      s+=`<text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)" font-family="JetBrains Mono">${nd.v}</text>`}
    place(tree,190,24,160);$("#aS",el).innerHTML=s;
    const lv=leaves(tree).sort((a,b)=>a-b),done=!next(tree);
    $("#aB",el).disabled=$("#aF",el).disabled=done;
    $("#aY",el).innerHTML=done?`Tüm dallar asal sayıyla bitti (yeşil daireler). <b>${n} = ${lv.join(" · ")}</b>. Asal çarpanları: <b>${[...new Set(lv)].join(", ")}</b>. “Başka yoldan dene” ile farklı başla: sonuç değişmeyecek!`:`Kutudaki sayılar bileşik, yeşil dairedekiler asal. Şu ana kadar: ${n} = ${leaves(tree).join(" · ")}`;
  }
  function reset(){tree=mk(n);draw()}
  $$("#aN button",el).forEach(b=>b.onclick=()=>{n=+b.dataset.v;$$("#aN button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));reset()});
  $("#aB",el).onclick=()=>{const nd=next(tree);if(nd){split(nd);draw()}};
  $("#aF",el).onclick=()=>{let nd;while(nd=next(tree))split(nd);draw()};
  $("#aX",el).onclick=()=>{alt=!alt;reset()};reset();
};

/* 5) Kat zıplayıcıları: EKOK */
W.ekok=el=>{
  let a=4,b=6;
  el.innerHTML=`<div class="ctrls"><label for="eA2">1. sayı <input type="range" id="eA2" min="2" max="12" value="4"><span class="pill" id="eAv">4</span></label>
  <label for="eB2">2. sayı <input type="range" id="eB2" min="2" max="12" value="6"><span class="pill" id="eBv">6</span></label></div>
  <div class="svgbox"><svg id="eSv" viewBox="0 0 380 170" role="img" aria-label="Sayı doğrusunda katlar"></svg></div><div class="readout" id="eRd"></div><div class="say" id="eSy"></div>`;
  function draw(){
    const L=lcm(a,b),max=Math.max(L*2>72?L:L*2,24),sc=350/max,x=v=>15+v*sc;
    $("#eAv",el).textContent=a;$("#eBv",el).textContent=b;
    let s=gridBg(380,170);s+=`<line x1="15" y1="88" x2="368" y2="88" stroke="var(--ink)" stroke-width="2"/>`;
    const step=max>48?6:max>24?2:1;for(let v=0;v<=max;v++){if(v%step===0)s+=`<line x1="${x(v)}" y1="83" x2="${x(v)}" y2="93" stroke="var(--muted)"/><text x="${x(v)}" y="108" text-anchor="middle" font-size="9.5" fill="var(--muted)" font-family="JetBrains Mono">${v}</text>`}
    for(let v=0;v+a<=max;v+=a)s+=`<path d="M${x(v)},86 Q${(x(v)+x(v+a))/2},${86-Math.min(60,a*sc*.7)} ${x(v+a)},86" fill="none" stroke="var(--disp)" stroke-width="2.4"/>`;
    for(let v=0;v+b<=max;v+=b)s+=`<path d="M${x(v)},90 Q${(x(v)+x(v+b))/2},${90+Math.min(60,b*sc*.7)} ${x(v+b)},90" fill="none" stroke="var(--force)" stroke-width="2.4"/>`;
    for(let v=L;v<=max;v+=L)s+=`<circle cx="${x(v)}" cy="88" r="7" fill="var(--ok)"/><text x="${x(v)}" y="${v===L?20:20}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)" ${FT}>${v===L?"EKOK "+L:L*(v/L)}</text>`;
    s+=`<text x="8" y="160" font-size="10.5" fill="var(--disp)" ${FT}>Mavi: ${a} birimlik zıplama</text><text x="372" y="160" text-anchor="end" font-size="10.5" fill="var(--force)" ${FT}>Kırmızı: ${b} birimlik zıplama</text>`;
    $("#eSv",el).innerHTML=s;
    const ka=[],kb=[];for(let v=a;v<=L*2;v+=a)ka.push(v);for(let v=b;v<=L*2;v+=b)kb.push(v);
    $("#eRd",el).innerHTML=`<span class="pill">${a}: ${ka.slice(0,8).join(", ")}…</span><span class="pill">${b}: ${kb.slice(0,8).join(", ")}…</span><span class="pill okp">EKOK(${a}, ${b}) = ${L}</span>`;
    $("#eSy",el).innerHTML=`İki kurbağa 0'dan aynı anda zıplamaya başlıyor. İlk kez <b>${L}</b> noktasında birlikte konuyorlar. ${L===a*b?`Burada EKOK, sayıların çarpımına eşit; çünkü ${a} ile ${b} <b>aralarında asal</b>.`:L===Math.max(a,b)?`EKOK, büyük sayının kendisi; çünkü ${Math.max(a,b)}, ${Math.min(a,b)} sayısının katı.`:`Dikkat: ${a} · ${b} = ${a*b} de ortak kattır ama en küçüğü ${L}'dir.`}`;
  }
  $("#eA2",el).oninput=e=>{a=+e.target.value;draw()};$("#eB2",el).oninput=e=>{b=+e.target.value;draw()};draw();
};

/* 6) Fayans ustası: OBEB */
W.obeb=el=>{
  let w=12,h=18,t=1;
  el.innerHTML=`<div class="ctrls"><label for="oW">Genişlik <input type="range" id="oW" min="4" max="24" step="2" value="12"><span class="pill" id="oWv">12</span></label>
  <label for="oH">Uzunluk <input type="range" id="oH" min="4" max="30" step="2" value="18"><span class="pill" id="oHv">18</span></label></div>
  <div class="seg" id="oT"></div>
  <div class="svgbox"><svg id="oS" viewBox="0 0 380 220" role="img" aria-label="Zemini kare fayanslarla döşeme"></svg></div><div class="readout" id="oR"></div><div class="say" id="oY"></div>`;
  function draw(){
    const G=gcd(w,h),cand=divisors(Math.min(w,h)).filter(x=>x<=12);if(!cand.includes(t))t=1;
    $("#oWv",el).textContent=w+" dm";$("#oHv",el).textContent=h+" dm";
    $("#oT",el).innerHTML=`<span style="font-size:.88rem;align-self:center;margin-right:4px">Fayans kenarı:</span>`+cand.map(c=>`<button data-v="${c}" aria-pressed="${c===t}">${c} dm</button>`).join("");
    $$("#oT button",el).forEach(b=>b.onclick=()=>{t=+b.dataset.v;draw()});
    const sc=Math.min(340/h,190/w),ox=(380-h*sc)/2,oy=(210-w*sc)/2,fit=w%t===0&&h%t===0;
    let s=gridBg(380,220)+`<rect x="${ox}" y="${oy}" width="${h*sc}" height="${w*sc}" fill="var(--surface2)" stroke="var(--ink)" stroke-width="2"/>`;
    for(let i=0;i*t<w;i++)for(let j=0;j*t<h;j++){const cw=Math.min(t,h-j*t),ch=Math.min(t,w-i*t),cut=cw<t||ch<t;
      s+=`<rect x="${ox+j*t*sc+1}" y="${oy+i*t*sc+1}" width="${cw*sc-2}" height="${ch*sc-2}" rx="2" fill="${cut?"var(--bad)":"var(--acc)"}" fill-opacity="${cut?.35:.25+.35*((i+j)%2)}" stroke="${cut?"var(--bad)":"var(--acc)"}" ${cut?'stroke-dasharray="4 3"':""}/>`}
    $("#oS",el).innerHTML=s;
    const ok=d=>w%d===0&&h%d===0;
    $("#oR",el).innerHTML=`<span class="pill">Ortak bölenler: ${divisors(G).join(", ")}</span><span class="pill okp">OBEB(${w}, ${h}) = ${G}</span>`;
    $("#oY",el).innerHTML=fit?`${t} dm'lik fayanslar kesilmeden sığdı: ${w/t} · ${h/t} = <b>${w*h/t/t} fayans</b>. ${t===G?"Bu, kullanılabilecek <b>en büyük</b> fayans: OBEB!":`Daha büyük bir fayans dene; en büyüğü ${G} dm.`}`:`${t} dm'lik fayans ${[w%t?w:0,h%t?h:0].filter(Boolean).join(" ve ")} sayısını tam bölmüyor; kırmızı fayanslar <b>kesilmek zorunda</b>.`;
  }
  $("#oW",el).oninput=e=>{w=+e.target.value;draw()};$("#oH",el).oninput=e=>{h=+e.target.value;draw()};draw();
};

/* 7) Olasılık çizgisi */
W.cizgi=el=>{
  const EV=[
    ["Zar atınca 7 gelmesi",0,"Zarın yüzlerinde 7 yok: imkânsız olay."],
    ["Yarın güneşin doğması",1,"Her sabah olur: kesin olay."],
    ["Para atınca yazı gelmesi",.5,"İki eşit şanslı sonuçtan biri: 1/2."],
    ["Zar atınca 6 gelmesi",1/6,"Altı yüzden yalnızca biri: düşük ama olası."],
    ["Zar atınca 6'dan küçük gelmesi",5/6,"1, 2, 3, 4, 5: altı yüzden beşi. Yüksek olasılık."],
    ["Temmuzda Akşehir'e kar yağması",.02,"Neredeyse imkânsız ama mümkün olmayan bir olay değil."],
    ["Sınıftan rastgele seçilen birinin doğum gününün pazar olması",1/7,"Haftanın 7 gününden biri."],
    ["İçinde sadece mavi top olan torbadan mavi çekmek",1,"Başka renk yok: kesin."]];
  let cur=2;
  el.innerHTML=`<div class="seg" id="zE">${EV.map((e,k)=>`<button data-k="${k}" aria-pressed="${k===cur}">${e[0]}</button>`).join("")}</div>
  <div class="svgbox"><svg id="zS" viewBox="0 0 380 120" role="img" aria-label="0 ile 1 arasında olasılık çizgisi"></svg></div><div class="say" id="zY"></div>`;
  function draw(){
    const e=EV[cur],x=20+e[1]*340;let s=gridBg(380,120);
    s+=`<defs><linearGradient id="zg"><stop offset="0" stop-color="var(--bad)"/><stop offset=".5" stop-color="var(--amber)"/><stop offset="1" stop-color="var(--ok)"/></linearGradient></defs><rect x="20" y="56" width="340" height="10" rx="5" fill="url(#zg)"/>`;
    [[0,"0","İmkânsız"],[.5,"1/2","Eşit şans"],[1,"1","Kesin"]].forEach(([v,l,t])=>{s+=`<text x="${20+v*340}" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)" font-family="JetBrains Mono">${l}</text><text x="${20+v*340}" y="104" text-anchor="middle" font-size="10.5" fill="var(--muted)" ${FT}>${t}</text>`});
    s+=`<path d="M${x},50 l-8,-14 h16 z" fill="var(--ink)"/><circle cx="${x}" cy="61" r="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="3"/>`;
    $("#zS",el).innerHTML=s;$$("#zE button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.k===cur));
    $("#zY",el).innerHTML=`<b>${e[0]}:</b> ${e[2]}`;
  }
  $$("#zE button",el).forEach(b=>b.onclick=()=>{cur=+b.dataset.k;draw()});draw();
};

/* 8) Deney laboratuvarı */
W.deney=el=>{
  const T={para:{ad:"Para",o:["Yazı","Tura"],w:[1,1],c:["var(--amber)","var(--teal)"]},zar:{ad:"Zar",o:["1","2","3","4","5","6"],w:[1,1,1,1,1,1],c:Array(6).fill("var(--disp)")},torba:{ad:"Torba (3 kırmızı, 2 mavi, 1 sarı)",o:["Kırmızı","Mavi","Sarı"],w:[3,2,1],c:["var(--bad)","var(--disp)","#d6a514"]}};
  let k="para",cnt=[0,0],last=null;
  el.innerHTML=`<div class="seg" id="dK">${Object.keys(T).map(x=>`<button data-v="${x}" aria-pressed="${x===k}">${T[x].ad}</button>`).join("")}</div>
  <div class="ctrls"><button class="btn" data-n="1">1 deneme</button><button class="btn" data-n="10">10 deneme</button><button class="btn" data-n="100">100 deneme</button><button class="btn ghost" id="dR">Sıfırla</button><span class="pill accp" id="dL">—</span></div>
  <div class="svgbox"><svg id="dS" viewBox="0 0 380 190" role="img" aria-label="Sonuçların sütun grafiği"></svg></div><div class="tbl" id="dT"></div>`;
  const roll=()=>{const t=T[k],W2=t.w.reduce((a,b)=>a+b,0);let r=Math.random()*W2;for(let i=0;i<t.w.length;i++){if(r<t.w[i])return i;r-=t.w[i]}return 0};
  function draw(){
    const t=T[k],N=cnt.reduce((a,b)=>a+b,0),mx=Math.max(...cnt,1),bw=Math.min(60,300/t.o.length-12);
    let s=gridBg(380,190);
    t.o.forEach((o,i)=>{const x=40+i*(320/t.o.length)+(320/t.o.length-bw)/2,h=cnt[i]/mx*130;
      s+=`<rect x="${x}" y="${160-h}" width="${bw}" height="${h}" rx="4" fill="${t.c[i]}" fill-opacity=".8"/><text x="${x+bw/2}" y="176" text-anchor="middle" font-size="11" fill="var(--ink)" ${FT}>${o}</text><text x="${x+bw/2}" y="${154-h}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)" font-family="JetBrains Mono">${cnt[i]}</text>`});
    s+=`<line x1="30" y1="160" x2="370" y2="160" stroke="var(--ink)"/>`;$("#dS",el).innerHTML=s;
    $("#dL",el).textContent=N?`Toplam ${N} deneme · son sonuç: ${t.o[last]}`:"Henüz deneme yok";
    const g=(a,b)=>b?gcd(a,b):a;
    $("#dT",el).innerHTML=`<table><tr><th>Sonuç</th><th>Sıklık</th><th>Deneysel olasılık</th><th>Yüzde</th></tr>${t.o.map((o,i)=>{const G=g(cnt[i],N)||1;return `<tr><td>${o}</td><td class="c">${cnt[i]}</td><td class="c">${N?`${cnt[i]}/${N}${G>1?` = ${cnt[i]/G}/${N/G}`:""}`:"–"}</td><td class="c">${N?(cnt[i]/N*100).toLocaleString("tr",{maximumFractionDigits:1})+"%":"–"}</td></tr>`}).join("")}</table>`;
  }
  function reset(){cnt=T[k].o.map(()=>0);last=null;draw()}
  $$("[data-n]",el).forEach(b=>b.onclick=()=>{for(let i=0;i<+b.dataset.n;i++){last=roll();cnt[last]++}draw()});
  $$("#dK button",el).forEach(b=>b.onclick=()=>{k=b.dataset.v;$$("#dK button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));reset()});
  $("#dR",el).onclick=reset;reset();
};

/* 9) Yazı oranı grafiği */
W.yakinsa=el=>{
  let seq=[],raf=null;
  el.innerHTML=`<div class="svgbox"><svg id="yS" viewBox="0 0 380 200" role="img" aria-label="Atış sayısına göre yazı oranı"></svg></div>
  <div class="ctrls"><button class="btn" data-n="10">10 atış</button><button class="btn" data-n="100">100 atış</button><button class="btn" data-n="1000">1000 atış</button><button class="btn ghost" id="yR">Sıfırla</button></div>
  <div class="readout" id="yO"></div><div class="say" id="yY"></div>`;
  function draw(){
    const N=seq.length,X=n=>36+(n/Math.max(N,10))*334,Y=p=>170-p*150;let s=gridBg(380,200);
    s+=`<line x1="36" y1="20" x2="36" y2="170" stroke="var(--ink)"/><line x1="36" y1="170" x2="372" y2="170" stroke="var(--ink)"/><line x1="36" y1="${Y(.5)}" x2="372" y2="${Y(.5)}" stroke="var(--ok)" stroke-dasharray="6 5" stroke-width="2"/>`;
    [0,.5,1].forEach(p=>s+=`<text x="30" y="${Y(p)+4}" text-anchor="end" font-size="10" fill="var(--muted)" font-family="JetBrains Mono">${p===.5?"1/2":p}</text>`);
    s+=`<text x="372" y="188" text-anchor="end" font-size="10" fill="var(--muted)" ${FT}>atış sayısı → ${N}</text><text x="372" y="${Y(.5)-6}" text-anchor="end" font-size="10" fill="var(--ok)" ${FT}>yarı yarıya</text>`;
    if(N){let h=0,d="";const st=Math.max(1,Math.floor(N/400));seq.forEach((v,i)=>{h+=v;if(i%st===0||i===N-1)d+=(d?"L":"M")+X(i+1).toFixed(1)+","+Y(h/(i+1)).toFixed(1)});s+=`<path d="${d}" fill="none" stroke="var(--acc)" stroke-width="2.4" stroke-linejoin="round"/>`}
    $("#yS",el).innerHTML=s;
    const y=seq.reduce((a,b)=>a+b,0);
    $("#yO",el).innerHTML=N?`<span class="pill">Atış: ${N}</span><span class="pill">Yazı: ${y}</span><span class="pill accp">Oran: ${(y/N).toLocaleString("tr",{maximumFractionDigits:3})} (%${(y/N*100).toLocaleString("tr",{maximumFractionDigits:1})})</span>`:"";
    $("#yY",el).innerHTML=!N?"Atış düğmelerine bas. Turuncu çizgi, o ana kadarki yazı oranını gösterir.":N<50?"Az atışta çizgi zikzak çiziyor; oran yarıdan çok uzak olabilir.":"Atış sayısı arttıkça çizgi sakinleşiyor ve yeşil kesikli çizginin (1/2) etrafında dolanıyor.";
  }
  $$("[data-n]",el).forEach(b=>b.onclick=()=>{for(let i=0;i<+b.dataset.n;i++)seq.push(Math.random()<.5?1:0);if(seq.length>20000)seq=seq.slice(0,20000);draw()});
  $("#yR",el).onclick=()=>{seq=[];draw()};draw();
};

/* 10) Gizemli torba */
W.torba=el=>{
  const C=[["Kırmızı","var(--bad)"],["Mavi","var(--disp)"],["Yeşil","var(--ok)"]];
  let bag,cnt,guess,shown=false;
  el.innerHTML=`<div class="bagrow"><svg id="tbS" viewBox="0 0 120 120" width="110" height="110" aria-hidden="true"></svg><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px">
  <p style="font-size:.95rem">Torbada <b>10 top</b> var. Renkleri gizli. Çek, not al, geri at.</p>
  <div class="ctrls"><button class="btn" data-n="1">1 çek</button><button class="btn" data-n="10">10 çek</button><button class="btn" data-n="50">50 çek</button></div></div></div>
  <div class="readout" id="tbR"></div>
  <div class="guess" id="tbG"></div>
  <div class="ctrls"><button class="btn" id="tbK">Torbayı aç, tahminimi kontrol et</button><button class="btn ghost" id="tbY">Yeni torba</button></div><div class="say" id="tbM"></div>`;
  function newBag(){const r=1+Math.floor(Math.random()*6),m=1+Math.floor(Math.random()*(8-r));bag=[r,m,10-r-m];cnt=[0,0,0];guess=[3,3,4];shown=false;draw()}
  function draw(last){
    const N=cnt.reduce((a,b)=>a+b,0);
    $("#tbS",el).innerHTML=`<path d="M30 40 Q20 110 60 112 Q100 110 90 40 Z" fill="#b98a55"/><path d="M38 40 Q60 22 82 40" fill="none" stroke="#8a6436" stroke-width="5"/>${last!=null?`<circle cx="60" cy="22" r="14" fill="${C[last][1]}" stroke="var(--ink)" stroke-width="2"/>`:""}<text x="60" y="84" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Bricolage Grotesque">?</text>`;
    $("#tbR",el).innerHTML=`<span class="pill">Çekiliş: ${N}</span>`+C.map((c,i)=>`<span class="pill">${c[0]}: ${cnt[i]}${N?` (${(cnt[i]/N*100).toLocaleString("tr",{maximumFractionDigits:0})}%)`:""}</span>`).join("");
    $("#tbG",el).innerHTML=`<b style="font-size:.92rem">Tahminin (toplam ${guess.reduce((a,b)=>a+b,0)} / 10):</b>`+C.map((c,i)=>`<label><span style="color:${c[1]};font-weight:700">${c[0]}</span><button class="btn ghost st" data-i="${i}" data-d="-1" aria-label="${c[0]} azalt">−</button><b class="gv">${guess[i]}</b><button class="btn ghost st" data-i="${i}" data-d="1" aria-label="${c[0]} artır">+</button></label>`).join("");
    $$(".st",el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;guess[i]=Math.max(0,Math.min(10,guess[i]+ +b.dataset.d));draw()});
    $("#tbM",el).innerHTML=shown?`Torbada <b>${bag.map((v,i)=>v+" "+C[i][0].toLowerCase()).join(", ")}</b> top vardı. ${guess.every((g,i)=>g===bag[i])?"Tahminin tam isabet!":`Senin tahminin: ${guess.join(" – ")}. ${N<30?"Daha çok çekiliş yapsaydın tahminin daha iyi olabilirdi.":"Yakın mı? Deneysel oranlar her zaman gerçeğe tam eşit çıkmaz."}`}`:N?`Deneysel olasılıkları 10 ile çarparak tahmin yapabilirsin. Örneğin kırmızı oranı yaklaşık ${(cnt[0]/N).toLocaleString("tr",{maximumFractionDigits:2})} → yaklaşık ${Math.round(cnt[0]/N*10)} kırmızı top.`:"Önce birkaç çekiliş yap.";
  }
  $$("[data-n]",el).forEach(b=>b.onclick=()=>{let l;for(let i=0;i<+b.dataset.n;i++){let r=Math.floor(Math.random()*10);l=r<bag[0]?0:r<bag[0]+bag[1]?1:2;cnt[l]++}draw(l)});
  $("#tbK",el).onclick=()=>{shown=true;draw()};$("#tbY",el).onclick=newBag;newBag();
};

/* Bu bir istatistik sorusu mu? (MAT.6.5.1) */
const IST_SORU=[
{q:"Sınıfımızdaki öğrenciler günde kaç saat uyuyor?",e:1,x:"Cevap kişiden kişiye değişir; birçok veri toplanır."},
{q:"Okulumuzun bahçesinde kaç ağaç var?",e:0,x:"Tek bir sayıyla cevaplanır; değişkenlik yok."},
{q:"6/A ile 6/B'nin sevdiği spor türleri nasıl farklılaşıyor?",e:1,x:"Karşılaştırma sorusu; iki grubun verisi gerekir."},
{q:"Türkiye'nin en yüksek dağı hangisidir?",e:0,x:"Tek ve kesin cevabı var."},
{q:"Arkadaşlarım okula nasıl geliyor?",e:1,x:"Kategorik veri: yürüyerek, servis, araba… cevaplar değişir."},
{q:"Öğretmenimiz kaç yaşında?",e:0,x:"Tek bir kişi, tek bir cevap."},
{q:"6. sınıf öğrencileri hafta sonu kaç kitap sayfası okuyor?",e:1,x:"Nicel veri; öğrenciden öğrenciye değişir."}
];
W.istSoru=el=>{
  let i=0,p=0,cev=false;
  el.innerHTML=`<p class="say" id="isQ"></p><div class="ctrls"><span class="seg"><button data-e="1">İstatistik sorusu</button><button data-e="0">Değil</button></span><button class="btn ghost" id="isN">Sonraki</button></div><div class="readout" id="isR"></div><div class="say" id="isX"></div>`;
  const show=()=>{cev=false;$("#isQ",el).innerHTML=`<b>${i+1}/${IST_SORU.length}.</b> “${IST_SORU[i].q}”`;$("#isR",el).innerHTML=`<span class="pill accp">Puan: ${p}</span>`;$("#isX",el).textContent="Cevabı kişiden kişiye değişiyor mu?";$$(".seg button",el).forEach(b=>b.setAttribute("aria-pressed","false"))};
  $$(".seg button",el).forEach(b=>b.onclick=()=>{if(cev)return;cev=true;const s=IST_SORU[i],ok=+b.dataset.e===s.e;if(ok)p++;b.setAttribute("aria-pressed","true");
    $("#isR",el).innerHTML=`<span class="pill ${ok?"okp":"badp"}">${ok?"Doğru":"Yanlış"}</span><span class="pill accp">Puan: ${p}</span>`;$("#isX",el).textContent=s.x});
  $("#isN",el).onclick=()=>{if(i<IST_SORU.length-1){i++;show()}else{$("#isQ",el).innerHTML=`<b>Bitti!</b> ${IST_SORU.length} sorudan ${p} doğru.`;$("#isX",el).textContent="Yeniden başlamak için Sonraki'ye bas.";i=-1;p=0}};
  show();
};

/* Veri laboratuvarı: nokta grafiği + kök-yaprak + özet değerler (MAT.6.5.1) */
W.veriLab=el=>{
  el.innerHTML=`<div class="ctrls"><label style="flex:1;min-width:240px">Veriler <input id="vlI" type="text" value="23, 25, 28, 30, 32, 32, 37, 41, 46" style="flex:1;min-width:200px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit"></label>
  <span class="seg"><button data-o="a">Kitap sayfası</button><button data-o="b">Kardeş sayısı</button><button data-o="c">Uç değerli</button></span></div>
  <div class="svgbox" style="margin-top:10px"><svg id="vlS" viewBox="0 0 380 170" role="img" aria-label="Nokta grafiği"></svg></div>
  <div class="tbl" id="vlK" style="margin-top:10px"></div><div class="readout" id="vlO" style="margin-top:8px"></div><div class="say" id="vlX"></div>`;
  const OR={a:"23, 25, 28, 30, 32, 32, 37, 41, 46",b:"0, 1, 1, 2, 1, 3, 2, 1, 0, 1",c:"20, 25, 25, 30, 95"};
  const yuv=x=>Math.round(x*100)/100,tr=x=>String(yuv(x)).replace(".",",");
  function draw(){
    const v=$("#vlI",el).value.split(/[,;\s]+/).map(Number).filter(x=>Number.isInteger(x)&&x>=0&&x<1000);
    if(!v.length){$("#vlX",el).textContent="0 ile 999 arasında tam sayılar yaz, virgülle ayır.";return}
    const s=[...v].sort((a,b)=>a-b),n=s.length,top=s.reduce((a,b)=>a+b,0),ort=top/n,ortn=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;
    const say={};s.forEach(x=>say[x]=(say[x]||0)+1);const mx=Math.max(...Object.values(say)),tepe=mx>1?Object.keys(say).filter(k=>say[k]===mx).join(" ve "):"yok (hepsi 1 kez)";
    const lo=s[0],hi=s[n-1],span=Math.max(hi-lo,1),X=x=>30+(x-lo)/span*320;
    let g=gridBg(380,170)+`<line x1="20" y1="140" x2="360" y2="140" stroke="var(--ink)" stroke-width="1.5"/>`;
    const adim=span<=12?1:span<=30?5:10;for(let t=Math.ceil(lo/adim)*adim;t<=hi;t+=adim)g+=`<line x1="${X(t)}" y1="140" x2="${X(t)}" y2="145" stroke="var(--ink)"/><text x="${X(t)}" y="158" text-anchor="middle" font-size="10" fill="var(--ink)" ${FT}>${t}</text>`;
    Object.keys(say).forEach(k=>{for(let j=0;j<say[k];j++)g+=`<circle cx="${X(+k)}" cy="${130-j*13}" r="5.5" fill="var(--teal)"/>`});
    g+=`<line x1="${X(ort)}" y1="20" x2="${X(ort)}" y2="140" stroke="var(--amber)" stroke-width="2" stroke-dasharray="4 3"/><text x="${X(ort)+4}" y="18" font-size="10" fill="var(--amber)" ${FT}>ortalama</text>`;
    $("#vlS",el).innerHTML=g;
    const kok={};for(let k=Math.floor(lo/10);k<=Math.floor(hi/10);k++)kok[k]=[];s.forEach(x=>kok[Math.floor(x/10)].push(x%10));
    $("#vlK",el).innerHTML=`<table><tr><th>Kök</th><th>Yaprak</th></tr>${Object.keys(kok).map(k=>`<tr><td><b>${k}</b></td><td>${kok[k].join(" ")||"&nbsp;"}</td></tr>`).join("")}</table><p class="partnote">Anahtar: ${Math.floor(s[0]/10)} | ${s[0]%10} = ${s[0]}</p>`;
    $("#vlO",el).innerHTML=`<span class="pill accp">Ortalama: ${top} ÷ ${n} = ${tr(ort)}</span><span class="pill okp">Ortanca: ${tr(ortn)}</span><span class="pill">Tepe değer: ${tepe}</span><span class="pill">Açıklık: ${hi} − ${lo} = ${hi-lo}</span>`;
    $("#vlX",el).innerHTML=`Sıralı veri: ${s.join(", ")}. ${Math.abs(ort-ortn)>span*0.15?"<b>Ortalama ile ortanca birbirinden uzak:</b> veride uç değer olabilir, ortanca daha iyi temsil eder.":"Ortalama ile ortanca birbirine yakın; veri dengeli dağılmış."}`;
  }
  $("#vlI",el).oninput=draw;
  $$(".seg button",el).forEach(b=>b.onclick=()=>{$("#vlI",el).value=OR[b.dataset.o];$$(".seg button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));draw()});
  draw();
};

/* İddia avcısı (MAT.6.5.2) */
const IDDIA=[
{i:"“Okulumuzun en sevdiği yemek pizza!” Anket: pizza kulübünün 20 üyesi.",e:0,x:"Yanlı grup: pizza kulübü bütün okulu temsil etmez."},
{i:"“6. sınıfların ortanca uyku süresi 8 saat.” Anket: 4 şubenin tamamı, 110 öğrenci.",e:1,x:"Doğru grup, yeterli veri, uygun özet değer: kabul edilebilir."},
{i:"“Ürünümüz rakipten iki kat iyi!” Grafikte puanlar 81 ve 80, eksen 79'dan başlıyor.",e:0,x:"Kesik eksen 1 puanlık farkı iki kat gibi gösteriyor."},
{i:"“Mahallemizde ortalama aile geliri çok yüksek.” Bir ailenin geliri diğerlerinin 30 katı.",e:0,x:"Uç değer ortalamayı şişirir; ortanca kullanılmalıydı."},
{i:"“Sınıfımızda en çok tutulan renk mavi.” 28 öğrencinin 11'i mavi seçmiş, tepe değer mavi.",e:1,x:"Kategorik veride tepe değer doğru araçtır; bütün sınıf sorulmuş."}
];
W.iddiaAvi=el=>{
  let i=0,p=0,cev=false;
  el.innerHTML=`<p class="say" id="iaQ"></p><div class="ctrls"><span class="seg"><button data-e="1">Kabul</button><button data-e="0">Çürüt</button></span><button class="btn ghost" id="iaN">Sonraki</button></div><div class="readout" id="iaR"></div><div class="say" id="iaX"></div>`;
  const show=()=>{cev=false;$("#iaQ",el).innerHTML=`<b>${i+1}/${IDDIA.length}.</b> ${IDDIA[i].i}`;$("#iaR",el).innerHTML=`<span class="pill accp">Puan: ${p}</span>`;$("#iaX",el).textContent="Grup, veri sayısı, soru, grafik ve özet değeri kontrol et.";$$(".seg button",el).forEach(b=>b.setAttribute("aria-pressed","false"))};
  $$(".seg button",el).forEach(b=>b.onclick=()=>{if(cev)return;cev=true;const s=IDDIA[i],ok=+b.dataset.e===s.e;if(ok)p++;b.setAttribute("aria-pressed","true");
    $("#iaR",el).innerHTML=`<span class="pill ${ok?"okp":"badp"}">${ok?"Doğru":"Yanlış"}</span><span class="pill accp">Puan: ${p}</span>`;$("#iaX",el).textContent=s.x});
  $("#iaN",el).onclick=()=>{if(i<IDDIA.length-1){i++;show()}else{$("#iaQ",el).innerHTML=`<b>Bitti!</b> ${IDDIA.length} iddiadan ${p} doğru karar.`;i=-1;p=0}};
  show();
};

/* Basamak tablosu (MAT.6.1.5) */
W.basamakTab=el=>{
  el.innerHTML=`<div class="ctrls"><label>Sayı <input id="btI" type="text" value="4,325" inputmode="decimal" style="width:130px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit"></label><span class="seg"><button data-v="27,45">27,45 TL</button><button data-v="1,075">1,075 m</button><button data-v="0,6">0,6</button></span></div><div class="tbl" id="btT" style="margin-top:10px"></div><div class="say" id="btX"></div>`;
  const AD=["binler","yüzler","onlar","birler"],OA=["onda birler","yüzde birler","binde birler"],PY=[10,100,1000];
  function draw(){
    const v=$("#btI",el).value.trim().replace(".",",");
    if(!/^\d{1,4}(,\d{1,3})?$/.test(v)){$("#btX",el).textContent="En çok 4 basamaklı tam kısım ve virgülden sonra en çok 3 basamak yaz (ör. 12,05).";$("#btT",el).innerHTML="";return}
    const [t,o=""]=v.split(","),tp=t.padStart(4," ").split(""),od=o.split("");
    $("#btT",el).innerHTML=`<table><tr>${AD.map(a=>`<th>${a}</th>`).join("")}<th>,</th>${OA.map(a=>`<th>${a}</th>`).join("")}</tr><tr>${tp.map(c=>`<td style="text-align:center;font-weight:700">${c.trim()}</td>`).join("")}<td style="text-align:center;font-weight:800">,</td>${OA.map((_,i)=>`<td style="text-align:center;font-weight:700;color:var(--acc)">${od[i]??""}</td>`).join("")}</tr></table>`;
    const parca=[String(+t)].concat(od.map((d,i)=>`${d}/${PY[i]}`));
    const oku=o?`${+t} tam ${["onda","yüzde","binde"][o.length-1]} ${+o}`:`${+t}`;
    $("#btX",el).innerHTML=`<b>Çözümleme:</b> ${v} = ${parca.join(" + ")}<br><b>Okunuşu:</b> ${oku}${o?`<br><b>Kesir hâli:</b> ${v} = ${+(t+o)}/${PY[o.length-1]}`:""}`;
  }
  $("#btI",el).oninput=draw;$$(".seg button",el).forEach(b=>b.onclick=()=>{$("#btI",el).value=b.dataset.v;draw()});
  draw();
};

/* Kesri böl, ondalığa bak (MAT.6.1.6) */
W.kesirBolme=el=>{
  let p=3,q=4;
  el.innerHTML=`<div class="ctrls"><label>Pay <input type="range" min="1" max="20" value="3" id="kbP"> <b id="kbPv">3</b></label><label>Payda <input type="range" min="2" max="25" value="4" id="kbQ"> <b id="kbQv">4</b></label></div>
  <div class="readout" id="kbO" style="margin-top:10px"></div><div class="say" id="kbX"></div>`;
  const ebob=(a,b)=>b?ebob(b,a%b):a,asal=n=>{const r=[];for(let d=2;n>1;d++)while(n%d===0){r.push(d);n/=d}return r};
  function draw(){
    const g=ebob(p,q),sp=p/g,sq=q/g,tam=Math.floor(sp/sq);let k=sp%sq,dig="",seen={},bas=-1;
    while(k&&dig.length<30){if(seen[k]!==undefined){bas=seen[k];break}seen[k]=dig.length;k*=10;dig+=Math.floor(k/sq);k%=sq}
    const devir=bas>=0,yaz=devir?`${tam},${dig.slice(0,bas)}${dig.slice(bas).split("").map(c=>c+"̅").join("")}`:dig?`${tam},${dig}`:`${tam}`;
    const c=asal(sq),baska=c.filter(x=>x!==2&&x!==5);
    $("#kbO",el).innerHTML=`<span class="pill accp">${p}/${q} = ${p} ÷ ${q}</span>${g>1?`<span class="pill">Sade: ${sp}/${sq}</span>`:""}<span class="pill ${devir?"badp":"okp"}">${yaz} · ${devir?"devirli":"sonlu"}</span>`;
    $("#kbX",el).innerHTML=sq===1?"Payda 1 oldu: sonuç bir doğal sayı.":`Sade kesrin paydası ${sq} = ${c.join(" · ")}. ${baska.length?`Çarpanlarda <b>${[...new Set(baska)].join(", ")}</b> var → ondalık gösterim <b>devirli</b>.`:"Çarpanlar yalnız 2 ve 5 → ondalık gösterim <b>sonlu</b>."}`;
  }
  $("#kbP",el).oninput=e=>{p=+e.target.value;$("#kbPv",el).textContent=p;draw()};
  $("#kbQ",el).oninput=e=>{q=+e.target.value;$("#kbQv",el).textContent=q;draw()};
  draw();
};

/* Yüzde ızgarası (MAT.6.1.7) */
W.yuzdeIzgara=el=>{
  let y=25,b=240;
  el.innerHTML=`<div class="ctrls"><label>Yüzde <input type="range" min="0" max="100" value="25" id="yzR"> <b id="yzV">%25</b></label><label>Bütün <input id="yzB" type="number" value="240" min="1" max="100000" style="width:110px;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit"></label></div>
  <div class="svgbox" style="margin-top:10px;max-width:300px"><svg id="yzS" viewBox="0 0 210 210" role="img" aria-label="100 karelik ızgara"></svg></div><div class="readout" id="yzO" style="margin-top:8px"></div><div class="say" id="yzX"></div>`;
  const tr=x=>String(Math.round(x*100)/100).replace(".",",");
  function draw(){
    let s="";for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;s+=`<rect x="${5+c*20}" y="${5+r*20}" width="18" height="18" rx="3" fill="${i<y?"var(--amber)":"var(--surface2,#eef)"}" stroke="var(--line)"/>`}
    $("#yzS",el).innerHTML=s;const bir=b/100;
    $("#yzO",el).innerHTML=`<span class="pill accp">%${y} = ${y}/100 = ${tr(y/100)}</span><span class="pill">%1 = ${tr(b)} ÷ 100 = ${tr(bir)}</span><span class="pill okp">%${y} = ${tr(bir)} × ${y} = ${tr(bir*y)}</span>`;
    $("#yzX",el).innerHTML=`${tr(b)}'in %${y}'i <b>${tr(bir*y)}</b>. Kalan %${100-y} = ${tr(b-bir*y)}. (İndirimde ödenecek tutar budur.)`;
  }
  $("#yzR",el).oninput=e=>{y=+e.target.value;$("#yzV",el).textContent="%"+y;draw()};
  $("#yzB",el).oninput=e=>{const v=+e.target.value;if(v>0){b=v;draw()}};
  draw();
};

/* ===== 2. Tema · Cebirsel düşünme ===== */
W.cebirMakine=el=>{
  const OP={c2:["2 ile çarp",x=>2*x,e=>`2${e.par}`],c3:["3 ile çarp",x=>3*x,e=>`3${e.par}`],a5:["5 ekle",x=>x+5,e=>`${e.s} + 5`],e1:["1 çıkar",x=>x-1,e=>`${e.s} − 1`],b2:["2'ye böl",x=>x/2,e=>`(${e.s}) / 2`]};
  let adim=["c2","a5"];
  el.innerHTML=`<div class="ctrls"><span>Makineye işlem ekle:</span>${Object.keys(OP).map(k=>`<button class="btn ghost" data-o="${k}">${OP[k][0]}</button>`).join("")}<button class="btn ghost" id="cmR">Temizle</button></div>
  <div class="ctrls" style="margin-top:8px"><label for="cmX">Girdi (x) <input type="range" id="cmX" min="0" max="10" value="3"><span class="pill" id="cmXv"></span></label></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 120" id="cmS" role="img" aria-label="Sayı makinesi"></svg></div>
  <div class="readout" style="margin-top:8px"><span class="pill accp" id="cmE"></span><span class="pill" id="cmY"></span></div><div class="tbl" id="cmT" style="margin-top:8px"></div>`;
  function hesap(x){return adim.reduce((v,k)=>OP[k][1](v),x)}
  function draw(){
    const x=+$("#cmX",el).value;$("#cmXv",el).textContent=x;
    let ex="x";adim.forEach(k=>{const kar=/[+−]/.test(ex);if(k==="c2"||k==="c3"){const c=k==="c2"?2:3;ex=kar?`${c}·(${ex})`:ex==="x"?`${c}x`:`${c}·${ex}`}else if(k==="a5")ex=`${ex} + 5`;else if(k==="e1")ex=`${ex} − 1`;else ex=`(${ex}) ÷ 2`});
    $("#cmE",el).textContent="Cebirsel ifade: "+ex;const y=hesap(x);$("#cmY",el).textContent=`x = ${x} için çıktı = ${String(Math.round(y*100)/100).replace(".",",")}`;
    let s=gridBg(360,120),w=Math.max(1,adim.length),bw=Math.min(90,240/w);
    s+=`<rect x="6" y="44" width="40" height="32" rx="8" fill="var(--teal-soft)" stroke="var(--teal)"/><text x="26" y="65" text-anchor="middle" font-size="14" fill="var(--ink)">${x}</text>`;
    adim.forEach((k,i)=>{const bx=56+i*(bw+6);s+=`<rect x="${bx}" y="34" width="${bw}" height="52" rx="8" fill="var(--surface2)" stroke="var(--acc)"/><text x="${bx+bw/2}" y="64" text-anchor="middle" font-size="${bw<70?9:11}" fill="var(--ink)">${OP[k][0]}</text>`});
    s+=`<rect x="306" y="44" width="48" height="32" rx="8" fill="var(--acc)" opacity=".85"/><text x="330" y="65" text-anchor="middle" font-size="13" fill="#fff">${String(Math.round(y*100)/100).replace(".",",")}</text>`;
    $("#cmS",el).innerHTML=s;
    $("#cmT",el).innerHTML=`<table><tr><th>Girdi x</th>${[1,2,3,4,5].map(v=>`<td>${v}</td>`).join("")}</tr><tr><th>Çıktı</th>${[1,2,3,4,5].map(v=>`<td>${String(Math.round(hesap(v)*100)/100).replace(".",",")}</td>`).join("")}</tr></table>`;
  }
  $$("[data-o]",el).forEach(b=>b.onclick=()=>{if(adim.length<4)adim.push(b.dataset.o);draw()});$("#cmR",el).onclick=()=>{adim=[];draw()};$("#cmX",el).oninput=draw;draw();
};
W.oruntuKibrit=el=>{
  const T={kare:["Kare dizisi",n=>3*n+1,"3n + 1"],ucg:["Üçgen dizisi",n=>2*n+1,"2n + 1"],ev:["Ev dizisi",n=>4*n+1,"4n + 1"]};
  let t="kare";
  el.innerHTML=`<div class="ctrls"><span class="seg" id="okT">${Object.keys(T).map(k=>`<button data-k="${k}">${T[k][0]}</button>`).join("")}</span></div>
  <div class="ctrls" style="margin-top:8px"><label for="okN">Adım (n) <input type="range" id="okN" min="1" max="6" value="3"><span class="pill" id="okNv"></span></label><span class="pill accp" id="okK"></span></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 120" id="okS" role="img" aria-label="Kibrit örüntüsü"></svg></div><div class="tbl" id="okTb" style="margin-top:8px"></div><div class="say" id="okX"></div>`;
  function cop(x1,y1,x2,y2){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#c9862a" stroke-width="4" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="3" fill="var(--bad)"/>`}
  function draw(){
    const n=+$("#okN",el).value,[ad,f,kur]=T[t];$("#okNv",el).textContent=n;$("#okK",el).textContent=`${n}. adımda ${f(n)} çöp`;
    let s=gridBg(360,120);const a=Math.min(44,300/n),x0=20,y0=95;
    if(t==="kare"){s+=cop(x0,y0,x0,y0-a);for(let i=0;i<n;i++){const x=x0+i*a;s+=cop(x,y0,x+a,y0)+cop(x,y0-a,x+a,y0-a)+cop(x+a,y0,x+a,y0-a)}}
    if(t==="ucg"){s+=cop(x0,y0,x0+a/2,y0-a*.86);for(let i=0;i<n;i++){const x=x0+i*a;s+=cop(x,y0,x+a,y0)+cop(x+a/2,y0-a*.86,x+a,y0)+(i<n-1?"":"");if(i<n-1)s+=cop(x+a/2,y0-a*.86,x+a*1.5,y0-a*.86)}}
    if(t==="ev"){s+=cop(x0,y0,x0,y0-a*.7);for(let i=0;i<n;i++){const x=x0+i*a;s+=cop(x,y0,x+a,y0)+cop(x+a,y0,x+a,y0-a*.7)+cop(x,y0-a*.7,x+a/2,y0-a*1.3)+cop(x+a/2,y0-a*1.3,x+a,y0-a*.7)}}
    $("#okS",el).innerHTML=s;
    $("#okTb",el).innerHTML=`<table><tr><th>Adım (n)</th>${[1,2,3,4,5,6].map(v=>`<td>${v}</td>`).join("")}</tr><tr><th>Çöp sayısı</th>${[1,2,3,4,5,6].map(v=>`<td>${f(v)}</td>`).join("")}</tr></table>`;
    const fark=f(2)-f(1);
    $("#okX",el).innerHTML=`Her adımda <b>${fark}</b> çöp ekleniyor → kuralda <b>${fark}n</b> var. 1. adımda ${f(1)} çöp: ${fark}·1 + <b>${f(1)-fark}</b> = ${f(1)}. Kural: <b>${kur}</b>. 20. adım: ${kur.replace("n","·20")} = <b>${f(20)}</b> çöp.`;
    $$("#okT button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===t));
  }
  $$("#okT button",el).forEach(b=>b.onclick=()=>{t=b.dataset.k;draw()});$("#okN",el).oninput=draw;draw();
};
W.terimAvi=el=>{
  const S=[{e:"4a + 7",t:["4a","7"],k:"4",s:"7"},{e:"x + 9",t:["x","9"],k:"1",s:"9"},{e:"5m − 2",t:["5m","−2"],k:"5",s:"−2"},{e:"12 + 3y",t:["12","3y"],k:"3",s:"12"},{e:"7n",t:["7n"],k:"7",s:"yok"}];
  let i=0;
  el.innerHTML=`<div class="say" id="taQ"></div><div class="ctrls" style="margin-top:8px" id="taO"></div><div class="say" id="taX" style="margin-top:8px"></div><button class="btn ghost" id="taN" style="margin-top:8px">Sonraki ifade</button>`;
  let soru=0;
  function draw(){
    const c=S[i],sor=[["Katsayı",c.k],["Sabit terim",c.s],["Terim sayısı",String(c.t.length)]][soru];
    $("#taQ",el).innerHTML=`İfade: <b style="font-family:var(--mono);font-size:1.15rem">${c.e}</b> &nbsp;→&nbsp; <b>${sor[0]}</b> hangisi?`;
    const sec=[...new Set([sor[1],"1","2","3","4","5","7","9","12","yok","−2"])].slice(0,12).sort(()=>Math.random()-.5).slice(0,4);if(!sec.includes(sor[1]))sec[0]=sor[1];
    $("#taO",el).innerHTML=sec.sort().map(v=>`<button class="btn ghost" data-v="${v}">${v}</button>`).join("");$("#taX",el).innerHTML="";
    $$("#taO button",el).forEach(b=>b.onclick=()=>{const ok=b.dataset.v===sor[1];$("#taX",el).innerHTML=ok?`<span class="pill okp">Doğru!</span> Terimler: ${c.t.join(" ve ")}. Harfin önündeki sayı <b>katsayı</b>, harfsiz sayı <b>sabit terim</b>.`:`<span class="pill badp">Tekrar dene.</span> İpucu: terimleri + ve − işaretleri ayırır.`;if(ok)soru=(soru+1)%3});
  }
  $("#taN",el).onclick=()=>{i=(i+1)%S.length;soru=0;draw()};draw();
};

/* ===== 3. Tema · Geometrik şekiller ===== */
W.kesenAci=el=>{
  let sec=0;
  const G=[["Yöndeş",[[0,4],[1,5],[2,6],[3,7]],"var(--acc)"],["İç ters",[[2,4],[3,5]],"var(--teal)"],["Dış ters",[[0,6],[1,7]],"var(--amber)"],["Ters (karşı)",[[0,2],[1,3],[4,6],[5,7]],"#8a5ac2"]];
  el.innerHTML=`<div class="ctrls"><label for="kaA">Kesenin açısı <input type="range" id="kaA" min="40" max="140" value="60"><span class="pill" id="kaV"></span></label></div>
  <div class="ctrls" style="margin-top:8px"><span class="seg" id="kaG">${G.map((g,i)=>`<button data-i="${i}">${g[0]}</button>`).join("")}</span></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 220" id="kaS" role="img" aria-label="Paralel doğrular ve kesen"></svg></div><div class="say" id="kaX"></div>`;
  function draw(){
    const a=+$("#kaA",el).value,r=a*Math.PI/180,dx=Math.cos(r),dy=-Math.sin(r),tn=Math.tan(r);$("#kaV",el).textContent=a+"°";
    const k1=[180+40/tn,70],k2=[180-40/tn,150],ang=[a,180-a,a,180-a];
    let s=gridBg(360,220)+`<line x1="20" y1="70" x2="340" y2="70" stroke="var(--ink)" stroke-width="2.5"/><line x1="20" y1="150" x2="340" y2="150" stroke="var(--ink)" stroke-width="2.5"/><text x="24" y="64" font-size="11" fill="var(--muted)">d₁</text><text x="24" y="166" font-size="11" fill="var(--muted)">d₂ (d₁ // d₂)</text>`;
    s+=`<line x1="${k1[0]+dx*65}" y1="${70+dy*65}" x2="${k2[0]-dx*65}" y2="${150-dy*65}" stroke="var(--bad)" stroke-width="2.5"/>`;
    const grp=G[sec][1].flat(),bis=[a/2,(a+180)/2,180+a/2,270+a/2];
    [k1,k2].forEach((K,j)=>bis.forEach((b,q)=>{const i=j*4+q,on=grp.includes(i),br=b*Math.PI/180,x=K[0]+28*Math.cos(br),y=K[1]-28*Math.sin(br);
      s+=`<circle cx="${x}" cy="${y}" r="14" fill="${on?G[sec][2]:"var(--surface2)"}" stroke="var(--line)"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="10" fill="${on?"#fff":"var(--ink)"}">${ang[q]}°</text>`}));
    $("#kaS",el).innerHTML=s;
    const m={0:"Yöndeş açılar kesenin <b>aynı</b> tarafında, iki köşede <b>aynı konumdadır</b> ve <b>eşittir</b>.",1:"İç ters açılar paralellerin <b>arasında</b>, kesenin <b>farklı</b> taraflarındadır ve <b>eşittir</b>.",2:"Dış ters açılar paralellerin <b>dışında</b>, kesenin <b>farklı</b> taraflarındadır ve <b>eşittir</b>.",3:"Ters açılar aynı köşede karşı karşıyadır ve <b>eşittir</b>."}[sec];
    $("#kaX",el).innerHTML=`${m} Yan yana iki açı <b>bütünlerdir</b>: ${a}° + ${180-a}° = 180°. Sekiz açı yalnızca <b>iki farklı</b> değer alır!`;
    $$("#kaG button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.i===sec));
  }
  $$("#kaG button",el).forEach(b=>b.onclick=()=>{sec=+b.dataset.i;draw()});$("#kaA",el).oninput=draw;draw();
};
W.ucgenAci=el=>{
  el.innerHTML=`<div class="ctrls"><label for="uaA">A açısı <input type="range" id="uaA" min="20" max="120" value="60"><span class="pill" id="uaAv"></span></label><label for="uaB">B açısı <input type="range" id="uaB" min="20" max="120" value="70"><span class="pill" id="uaBv"></span></label></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 200" id="uaS" role="img" aria-label="Üçgenin açıları"></svg></div><div class="readout" style="margin-top:8px" id="uaR"></div><div class="say" id="uaX"></div>`;
  function draw(){
    let A=+$("#uaA",el).value,B=+$("#uaB",el).value;if(A+B>160){B=160-A;$("#uaB",el).value=B}const C=180-A-B;
    $("#uaAv",el).textContent=A+"°";$("#uaBv",el).textContent=B+"°";
    const ax=60,ay=170,bx=280,by=170,ra=A*Math.PI/180,rb=B*Math.PI/180,L=(bx-ax)*Math.sin(rb)/Math.sin(Math.PI-ra-rb),cx=ax+L*Math.cos(ra),cy=ay-L*Math.sin(ra);
    const sc=Math.min(1,140/(ay-cy));const Cx=ax+(cx-ax)*1,Cy=ay-(ay-cy)*sc;
    $("#uaS",el).innerHTML=`${gridBg(360,200)}<line x1="${bx}" y1="${by}" x2="345" y2="${by}" stroke="var(--muted)" stroke-dasharray="4 3"/><path d="M${ax} ${ay}L${bx} ${by}L${Cx} ${Cy}z" fill="var(--teal-soft)" stroke="var(--ink)" stroke-width="2.5"/>
    <text x="${ax-14}" y="${ay+16}" font-size="13" fill="var(--ink)">A ${A}°</text><text x="${bx-28}" y="${by+16}" font-size="13" fill="var(--ink)">B ${B}°</text><text x="${Cx-10}" y="${Cy-8}" font-size="13" fill="var(--acc)">C ${C}°</text>
    <text x="300" y="${by-8}" font-size="12" fill="var(--amber)">dış: ${180-B}°</text>`;
    $("#uaR",el).innerHTML=`<span class="pill accp">${A} + ${B} + ${C} = 180°</span><span class="pill">Dış açılar: ${180-A} + ${180-B} + ${180-C} = 360°</span>`;
    $("#uaX",el).innerHTML=`B köşesindeki <b>dış açı</b> (${180-B}°), kendisine komşu olmayan iki iç açının toplamına eşittir: ${A} + ${C} = <b>${A+C}°</b>. ${C===90||A===90||B===90?"Bir açısı 90° → <b>dik üçgen</b>.":Math.max(A,B,C)>90?"Bir açısı 90°'den büyük → <b>geniş açılı</b> üçgen.":"Bütün açıları 90°'den küçük → <b>dar açılı</b> üçgen."}`;
  }
  ["#uaA","#uaB"].forEach(s=>$(s,el).oninput=draw);draw();
};
W.dortgenAile=el=>{
  const D={yamuk:["Yamuk","M60 150L300 150L240 60L110 60z",["En az bir çift karşılıklı kenar paralel"]],
   pk:["Paralelkenar","M50 150L260 150L310 60L100 60z",["Karşılıklı kenarlar paralel ve eş","Karşılıklı açılar eş","Ardışık açılar toplamı 180°","Köşegenler birbirini ortalar"]],
   ed:["Eşkenar dörtgen","M180 30L280 105L180 180L80 105z",["Dört kenar eş","Karşılıklı kenarlar paralel","Köşegenler birbirini ortalar","Köşegenler birbirine <b>dik</b>"]],
   dik:["Dikdörtgen","M60 50L300 50L300 160L60 160z",["Dört açı 90°","Karşılıklı kenarlar paralel ve eş","Köşegenler <b>eş</b> ve birbirini ortalar"]],
   kare:["Kare","M110 35L250 35L250 175L110 175z",["Dört kenar eş, dört açı 90°","Köşegenler eş, dik ve birbirini ortalar","Hem dikdörtgen hem eşkenar dörtgendir"]]};
  let d="pk",kos=false;
  el.innerHTML=`<div class="ctrls"><span class="seg" id="daD">${Object.keys(D).map(k=>`<button data-k="${k}">${D[k][0]}</button>`).join("")}</span><label><input type="checkbox" id="daK"> Köşegenleri çiz</label></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 210" id="daS" role="img" aria-label="Dörtgen"></svg></div><div class="say" id="daX"></div>`;
  function draw(){
    const [ad,path,oz]=D[d],p=path.match(/[\d.]+/g).map(Number),P=[[p[0],p[1]],[p[2],p[3]],[p[4],p[5]],[p[6],p[7]]];
    $("#daS",el).innerHTML=`${gridBg(360,210)}<path d="${path}" fill="var(--teal-soft)" stroke="var(--ink)" stroke-width="2.5"/>${kos?`<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[2][0]}" y2="${P[2][1]}" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 3"/><line x1="${P[1][0]}" y1="${P[1][1]}" x2="${P[3][0]}" y2="${P[3][1]}" stroke="var(--amber)" stroke-width="2" stroke-dasharray="5 3"/>`:""}`;
    $("#daX",el).innerHTML=`<b>${ad}</b><ul style="margin:6px 0 0 18px">${oz.map(o=>`<li>${o}</li>`).join("")}<li>İç açılar toplamı <b>360°</b></li></ul>`;
    $$("#daD button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===d));
  }
  $$("#daD button",el).forEach(b=>b.onclick=()=>{d=b.dataset.k;draw()});$("#daK",el).onchange=e=>{kos=e.target.checked;draw()};draw();
};

/* ===== 4. Tema · Geometrik nicelikler ===== */
W.alanBirim=el=>{
  const B=["mm²","cm²","dm²","m²"];let deger=3,bir=3;
  el.innerHTML=`<div class="ctrls"><label for="abV">Değer <input type="range" id="abV" min="1" max="9" value="3"><span class="pill" id="abVv"></span></label><span class="seg" id="abB">${B.map((b,i)=>`<button data-i="${i}">${b}</button>`).join("")}</span></div>
  <div class="tbl" id="abT" style="margin-top:10px"></div><div class="say" id="abX"></div>`;
  function f(n){return n>=1?n.toLocaleString("tr-TR"):n.toLocaleString("tr-TR",{maximumFractionDigits:8})}
  function draw(){
    deger=+$("#abV",el).value;$("#abVv",el).textContent=deger;
    $("#abT",el).innerHTML=`<table><tr>${B.map(b=>`<th>${b}</th>`).join("")}</tr><tr>${B.map((b,i)=>`<td${i===bir?' style="background:var(--acc-soft);font-weight:700"':''}>${f(deger*Math.pow(100,bir-i))}</td>`).join("")}</tr></table>`;
    $("#abX",el).innerHTML=`Alan birimleri <b>100'er 100'er</b> büyür: 1 m² = 100 dm² = 10 000 cm² = 1 000 000 mm². Büyük birimden küçüğe geçerken her basamakta <b>×100</b>, küçükten büyüğe <b>÷100</b>. Neden 100? 1 dm × 1 dm'lik kare, 10 cm × 10 cm = <b>100 cm²</b>'dir. Ayrıca <b>1 km² = 1 000 000 m²</b>.`;
    $$("#abB button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.i===bir));
  }
  $$("#abB button",el).forEach(b=>b.onclick=()=>{bir=+b.dataset.i;draw()});$("#abV",el).oninput=draw;draw();
};
W.pkAlan=el=>{
  let ucg=false;
  el.innerHTML=`<div class="ctrls"><label for="paK">Kaydır <input type="range" id="paK" min="-60" max="100" value="40"></label><label for="paT">Taban <input type="range" id="paT" min="4" max="10" value="7"><span class="pill" id="paTv"></span></label><label for="paH">Yükseklik <input type="range" id="paH" min="2" max="6" value="4"><span class="pill" id="paHv"></span></label></div>
  <div class="ctrls" style="margin-top:8px"><label><input type="checkbox" id="paU"> Köşegenden ikiye böl (üçgen)</label></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 200" id="paS" role="img" aria-label="Paralelkenar alanı"></svg></div><div class="readout" style="margin-top:8px"><span class="pill accp" id="paA"></span></div><div class="say" id="paX"></div>`;
  function draw(){
    const k=+$("#paK",el).value,t=+$("#paT",el).value,h=+$("#paH",el).value,u=24,x0=40,y0=180;$("#paTv",el).textContent=t+" cm";$("#paHv",el).textContent=h+" cm";
    const P=`${x0},${y0} ${x0+t*u},${y0} ${x0+t*u+k},${y0-h*u} ${x0+k},${y0-h*u}`;
    let s=gridBg(360,200,24)+`<polygon points="${P}" fill="var(--teal-soft)" stroke="var(--ink)" stroke-width="2.5"/>`;
    if(ucg)s+=`<polygon points="${x0},${y0} ${x0+t*u},${y0} ${x0+k},${y0-h*u}" fill="var(--acc)" opacity=".35"/><line x1="${x0+t*u}" y1="${y0}" x2="${x0+k}" y2="${y0-h*u}" stroke="var(--acc)" stroke-width="2"/>`;
    s+=`<line x1="${x0+k}" y1="${y0-h*u}" x2="${x0+k}" y2="${y0}" stroke="var(--bad)" stroke-dasharray="5 3" stroke-width="2"/><text x="${x0+k+4}" y="${y0-h*u/2}" font-size="12" fill="var(--bad)">h = ${h}</text><text x="${x0+t*u/2}" y="${y0+14}" font-size="12" fill="var(--ink)">taban = ${t}</text>`;
    $("#paS",el).innerHTML=s;
    $("#paA",el).textContent=ucg?`Üçgen alanı = ${t} × ${h} ÷ 2 = ${t*h/2} cm²`:`Paralelkenar alanı = ${t} × ${h} = ${t*h} cm²`;
    $("#paX",el).innerHTML=`Kaydırınca şekil eğilir ama taban ve yükseklik aynı kalır → <b>alan değişmez</b>. Yükseklik, tabana <b>dik</b> olan uzaklıktır; yan kenar yükseklik <b>değildir</b>. ${ucg?"Köşegen paralelkenarı iki <b>eş üçgene</b> ayırır; üçgenin alanı paralelkenarın <b>yarısıdır</b>.":""}`;
  }
  ["#paK","#paT","#paH"].forEach(s=>$(s,el).oninput=draw);$("#paU",el).onchange=e=>{ucg=e.target.checked;draw()};draw();
};
W.cemberPi=el=>{
  let anim=null;
  el.innerHTML=`<div class="ctrls"><label for="cpR">Yarıçap <input type="range" id="cpR" min="1" max="4" value="2"><span class="pill" id="cpRv"></span></label><button class="btn" id="cpG">Tekerleği yuvarla</button></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 170" id="cpS" role="img" aria-label="Çemberin çevresi"></svg></div><div class="readout" style="margin-top:8px" id="cpO"></div><div class="say" id="cpX"></div>`;
  let ilerle=0;
  function draw(){
    const r=+$("#cpR",el).value,u=12,R=r*u,C=2*Math.PI*r,cx=20+R+ilerle*C*u,cy=130-R,ang=ilerle*360;
    $("#cpRv",el).textContent=r+" cm";
    let s=gridBg(360,170)+`<line x1="10" y1="130" x2="350" y2="130" stroke="var(--ink)" stroke-width="2"/><line x1="${20+R}" y1="134" x2="${20+R+ilerle*C*u}" y2="134" stroke="var(--acc)" stroke-width="4"/>`;
    s+=`<g transform="rotate(${ang} ${cx} ${cy})"><circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--teal-soft)" stroke="var(--ink)" stroke-width="2.5"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy+R}" stroke="var(--acc)" stroke-width="2.5"/><line x1="${cx-R}" y1="${cy}" x2="${cx+R}" y2="${cy}" stroke="var(--amber)" stroke-width="2"/></g>`;
    for(let i=1;i<=3;i++)s+=`<line x1="${20+R+i*2*R}" y1="126" x2="${20+R+i*2*R}" y2="140" stroke="var(--amber)" stroke-width="2"/><text x="${20+R+i*2*R-6}" y="156" font-size="10" fill="var(--amber)">${i}ç</text>`;
    $("#cpS",el).innerHTML=s;
    $("#cpO",el).innerHTML=`<span class="pill">çap = ${2*r} cm</span><span class="pill accp">çevre = 2·π·r ≈ ${String((2*3.14*r).toFixed(2)).replace(".",",")} cm</span><span class="pill">çevre ÷ çap ≈ 3,14 = π</span>`;
    $("#cpX",el).innerHTML=`Tekerlek bir tam tur dönünce aldığı yol, <b>çevresi</b> kadardır. Bu yol çapın yaklaşık <b>3 katından biraz fazladır</b> (sarı çizgiler: 1, 2, 3 çap). Her çemberde çevre ÷ çap aynı sayıdır: <b>π ≈ 3,14</b>.`;
  }
  $("#cpG",el).onclick=()=>{if(anim)return;ilerle=0;const t0=performance.now();const st=t=>{ilerle=Math.min(1,(t-t0)/2200);draw();if(ilerle<1)anim=requestAnimationFrame(st);else anim=null};anim=requestAnimationFrame(st)};
  anims.push({stop:()=>{if(anim)cancelAnimationFrame(anim);anim=null}});
  $("#cpR",el).oninput=()=>{ilerle=0;draw()};draw();
};
W.merkezAci=el=>{
  el.innerHTML=`<div class="ctrls"><label for="maA">Merkez açı <input type="range" id="maA" min="10" max="360" step="10" value="90"><span class="pill" id="maAv"></span></label><label for="maR">Yarıçap <input type="range" id="maR" min="5" max="20" step="5" value="10"><span class="pill" id="maRv"></span></label></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 200" id="maS" role="img" aria-label="Merkez açı ve yay"></svg></div><div class="readout" style="margin-top:8px"><span class="pill accp" id="maY"></span></div><div class="say" id="maX"></div>`;
  function draw(){
    const a=+$("#maA",el).value,r=+$("#maR",el).value,R=80,cx=120,cy=100,ra=a*Math.PI/180,x=cx+R*Math.cos(-ra),y=cy+R*Math.sin(-ra);
    $("#maAv",el).textContent=a+"°";$("#maRv",el).textContent=r+" cm";
    const yay=a>=360?`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--acc)" stroke-width="6"/>`:`<path d="M${cx+R} ${cy}A${R} ${R} 0 ${a>180?1:0} 0 ${x} ${y}" fill="none" stroke="var(--acc)" stroke-width="6"/>`;
    $("#maS",el).innerHTML=`${gridBg(360,200)}<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2"/>${yay}<path d="M${cx} ${cy}L${cx+R} ${cy}M${cx} ${cy}L${x} ${y}" stroke="var(--teal)" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="3" fill="var(--ink)"/><text x="${cx+14}" y="${cy-6}" font-size="12" fill="var(--teal)">${a}°</text>
    <text x="220" y="70" font-size="13" fill="var(--ink)">yay = çevre × ${a}/360</text><text x="220" y="94" font-size="13" fill="var(--ink)">= 2·3·${r} × ${a}/360</text><text x="220" y="118" font-size="14" font-weight="700" fill="var(--acc)">= ${String(Math.round(6*r*a/360*100)/100).replace(".",",")} cm</text>`;
    $("#maY",el).textContent=`Yay uzunluğu (π≈3) = ${String(Math.round(6*r*a/360*100)/100).replace(".",",")} cm`;
    $("#maX",el).innerHTML=`Köşesi merkezde olan açıya <b>merkez açı</b> denir. Merkez açı tam açının (360°) hangi kesri ise, gördüğü <b>yay</b> da çevrenin o kesridir. ${a===90?"90° = çeyrek çember.":a===180?"180° = yarım çember.":""}`;
  }
  ["#maA","#maR"].forEach(s=>$(s,el).oninput=draw);draw();
};
