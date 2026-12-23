/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/* ====================== 2. YAZILI HAZIRLIK · ETKİLEŞİMLİ PARÇALAR ====================== */
(()=>{
const bol=n=>{const d=[];for(let i=1;i<=n;i++)if(n%i===0)d.push(i);return d};
const ebob=(a,b)=>b?ebob(b,a%b):a;
const vir=x=>String(+x.toFixed(4)).replace(".",",");
const F='font-family="Lexend"';
const segm=(id,arr,sec,ad=x=>x)=>`<div class="seg" id="${id}">${arr.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===sec}">${ad(x)}</button>`).join("")}</div>`;
const secili=(el,id,f)=>$$("#"+id+" button",el).forEach(b=>b.onclick=()=>{$$("#"+id+" button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));f(+b.dataset.i)});

/* birlikte nöbet takvimi */
W.y2nobet=el=>{
  const S=[[4,6],[6,9],[8,12],[5,7]];
  el.innerHTML=`<p>Otobüslerin kaç dakikada bir geçtiğini seç.</p>${segm("y2nS",S,1,x=>x[0]+" ve "+x[1]+" dk")}<div class="svgbox"><svg viewBox="0 0 380 150" id="y2nV" role="img" aria-label="Ortak kat takvimi"></svg></div><div class="say" id="y2nY"></div>`;
  const ciz=i=>{const [a,b]=S[i],e=a*b/ebob(a,b),X=g=>28+g*324/e;
    const sira=(n,y,r,ad)=>{let s=`<line x1="28" y1="${y}" x2="352" y2="${y}" stroke="var(--line)" stroke-width="3"/><text x="28" y="${y-17}" font-size="12" fill="var(--muted)" ${F}>${ad}: ${n} dakikada bir</text>`;
      for(let g=0;g<=e;g+=n)s+=`<circle cx="${X(g)}" cy="${y}" r="12" fill="${r}"/><text x="${X(g)}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--surface)" ${F}>${g}</text>`;return s};
    $("#y2nV",el).innerHTML=`<rect x="${X(e)-16}" y="16" width="32" height="126" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2"/>`+sira(a,48,"var(--disp)","Mavi otobüs")+sira(b,116,"var(--force)","Kırmızı otobüs");
    const k=n=>Array.from({length:e/n},(_,j)=>(j+1)*n).join(", ");
    $("#y2nY",el).innerHTML=`${a} sayısının katları: ${k(a)}<br>${b} sayısının katları: ${k(b)}<br><b>İlk ortak kat ${e}</b> → ${e} dakika sonra yine birlikte geçerler.`};
  secili(el,"y2nS",ciz);ciz(1);
};

/* yuvarlayınca artar mı, azalır mı? */
W.y2yuvarla=el=>{
  let k=30;
  el.innerHTML=`<div class="ctrls"><label>12, <input type="range" id="y2yK" min="1" max="99" value="28"><span class="pill accp" id="y2yN"></span></label></div><div class="svgbox"><svg viewBox="0 0 380 110" id="y2yV" role="img" aria-label="Sayı doğrusunda yuvarlama"></svg></div><div class="say" id="y2yY"></div>`;
  const ciz=()=>{const x=40+3*k,up=k>=50,o=Math.floor(k/10),t="12,"+String(k).padStart(2,"0");
    $("#y2yN",el).textContent=t+" km";
    $("#y2yV",el).innerHTML=`<line x1="40" y1="70" x2="340" y2="70" stroke="var(--ink)" stroke-width="3"/>`+[[40,"12"],[190,"12,50"],[340,"13"]].map(([a,b])=>`<line x1="${a}" y1="61" x2="${a}" y2="79" stroke="var(--ink)" stroke-width="3"/><text x="${a}" y="99" text-anchor="middle" font-size="14" fill="var(--ink)" ${F}>${b}</text>`).join("")+arrowPath(x,40,up?340:40,40,up?"var(--ok)":"var(--force)",4)+`<circle cx="${x}" cy="70" r="8" fill="var(--acc)"/>`;
    $("#y2yY",el).innerHTML=`Virgülden sonraki <b>ilk rakam ${o}</b>. ${up?"5 ve üstü → 13'e çıkar, sayı <b>büyür</b>.":"4 ve altı → 12'de kalır, sayı <b>küçülür</b>."}`};
  $("#y2yK",el).oninput=e=>{k=+e.target.value;ciz()};ciz();
};

/* Paydaları eşitle: iki kesri aynı büyüklükte parçalara bölüp topla / çıkar */
W.y2topla=el=>{
  const S=[[1,4,1,6,"+"],[1,2,1,3,"+"],[2,5,3,10,"+"],[5,6,3,8,"−"],[3,4,1,3,"−"]];
  el.innerHTML=`${segm("y2tS",S,0,x=>`${x[0]}/${x[1]} ${x[4]} ${x[2]}/${x[3]}`)}<div class="svgbox"><svg viewBox="0 0 380 190" id="y2tV" role="img" aria-label="Eş paydalı kesir çubukları"></svg></div><div class="say" id="y2tY"></div>`;
  const ciz=i=>{const [a,b,c,d,o]=S[i],e=b*d/ebob(b,d),p=a*e/b,q=c*e/d,r=o==="+"?p+q:p-q,w=260/e;
    const cubuk=(y,n,t,f,bas=0)=>{let s=`<text x="8" y="${y+22}" font-size="15" font-weight="700" fill="var(--ink)" ${F}>${t}</text>`;for(let k=0;k<e;k++)s+=`<rect x="${106+k*w}" y="${y}" width="${w}" height="32" fill="${k<n?(typeof f==="function"?f(k):f):"var(--surface)"}" stroke="var(--ink)" stroke-width="1.2"/>`;return s};
    $("#y2tV",el).innerHTML=cubuk(14,p,`${a}/${b} = ${p}/${e}`,"var(--disp)")+cubuk(72,q,`${c}/${d} = ${q}/${e}`,"var(--force)")+cubuk(138,r,`sonuç ${r}/${e}`,k=>o==="+"&&k>=p?"var(--force)":"var(--disp)")+`<line x1="8" y1="121" x2="372" y2="121" stroke="var(--ink)" stroke-width="2"/>`;
    const g=ebob(r,e);
    $("#y2tY",el).innerHTML=`${b} ve ${d} için en küçük ortak kat <b>${e}</b>. Bütün parçalar artık ${e} eş parçadan biri: ${p} ${o} ${q} = <b>${r}</b> → <b>${r}/${e}</b>${g>1?` = ${r/g}/${e/g}`:""}.`};
  secili(el,"y2tS",ciz);ciz(0);
};

/* Kesir 0'a mı, yarıma mı, 1'e mi yakın? */
W.y2tahmin=el=>{
  let p=4,q=9;
  el.innerHTML=`<div class="ctrls"><label>Pay <input type="range" id="y2hP" min="1" max="8" value="4"></label><label>Payda <input type="range" id="y2hQ" min="5" max="20" value="9"></label></div><div class="svgbox"><svg viewBox="0 0 380 120" id="y2hV" role="img" aria-label="Sayı doğrusunda kesir"></svg></div><div class="say" id="y2hY"></div>`;
  const ciz=()=>{const v=p/q,X=x=>40+300*x,u=[[0,"0"],[.5,"yarım"],[1,"1"]].map(([h,t])=>[Math.abs(v-h),h,t]).sort((a,b)=>a[0]-b[0]),es=Math.abs(u[0][0]-u[1][0])<1e-9;
    $("#y2hV",el).innerHTML=`<rect x="40" y="62" width="75" height="16" fill="var(--force)" opacity=".28"/><rect x="115" y="62" width="150" height="16" fill="var(--amber)" opacity=".32"/><rect x="265" y="62" width="75" height="16" fill="var(--ok)" opacity=".3"/><line x1="40" y1="70" x2="340" y2="70" stroke="var(--ink)" stroke-width="3"/>`+[[0,"0"],[.5,"1/2"],[1,"1"]].map(([x,t])=>`<line x1="${X(x)}" y1="58" x2="${X(x)}" y2="82" stroke="var(--ink)" stroke-width="3"/><text x="${X(x)}" y="104" text-anchor="middle" font-size="15" fill="var(--ink)" ${F}>${t}</text>`).join("")+`<circle cx="${X(v)}" cy="70" r="8" fill="var(--disp)"/><text x="${X(v)}" y="42" text-anchor="middle" font-size="18" font-weight="700" fill="var(--disp)" ${F}>${p}/${q}</text>`;
    $("#y2hY",el).innerHTML=`Paydanın yarısı ${vir(q/2)}, pay ${p}. `+(es?`<b>Tam ortada</b>, iki tarafa da eşit uzaklıkta.`:`${p}/${q} en çok <b>${u[0][2]}</b> değerine yakın.`)};
  const P=$("#y2hP",el),Q=$("#y2hQ",el);
  P.oninput=()=>{p=+P.value;ciz()};Q.oninput=()=>{q=+Q.value;P.max=q-1;p=Math.min(p,q-1);P.value=p;ciz()};ciz();
};

/* Çarpan ağacı (matematik dersinden), kitapçıkta sorulan 84 ve 90 olmadan */
W.y2agac=el=>{W.agac(el);$$("#aN button",el).forEach(b=>{if(["84","90"].includes(b.dataset.v))b.remove()})};

/* Kesrin kesri: alan modeli */
W.y2alan=el=>{
  const S=[[2,3,3,5],[1,2,3,4],[3,4,2,3],[1,2,1,2]];
  el.innerHTML=`${segm("y2aS",S,0,x=>`${x[0]}/${x[1]} × ${x[2]}/${x[3]}`)}<div class="svgbox"><svg viewBox="0 0 380 190" id="y2aV" role="img" aria-label="Kesirlerde çarpmanın alan modeli"></svg></div><div class="say" id="y2aY"></div>`;
  const ciz=i=>{const [a,b,c,d]=S[i],w=250/d,g=150/b;let s="";
    for(let r=0;r<b;r++)for(let k=0;k<d;k++){const u=k<c,v=r<a;s+=`<rect x="${65+k*w}" y="${20+r*g}" width="${w}" height="${g}" fill="${u&&v?"var(--acc)":u?"var(--acc-soft)":"var(--surface)"}" stroke="var(--ink)" stroke-width="1.5"/>`}
    $("#y2aV",el).innerHTML=s;const e=ebob(a*c,b*d);
    $("#y2aY",el).innerHTML=`Açık renkli sütunlar bütünün <b>${c}/${d}</b> kadarı. Koyu kısım, onun <b>${a}/${b}</b> kadarı. Bütünde ${b} × ${d} = ${b*d} eş kare var, ${a} × ${c} = ${a*c} tanesi koyu: <b>${a*c}/${b*d}</b>${e>1?` = ${a*c/e}/${b*d/e}`:""}.`};
  secili(el,"y2aS",ciz);ciz(0);
};

/* Bölmenin anlamı: içinde kaç tane var? */
W.y2sigar=el=>{
  const S=[[3,1,2],[2,1,4],[4,1,3],[3,3,4],[2,2,5]];
  el.innerHTML=`${segm("y2sS",S,0,x=>`${x[0]} ÷ ${x[1]}/${x[2]}`)}<div class="svgbox"><svg viewBox="0 0 380 130" id="y2sV" role="img" aria-label="Bütünün içine sığan parçalar"></svg></div><div class="say" id="y2sY"></div>`;
  const ciz=i=>{const [n,p,q]=S[i],N=n*q/p,W1=340/n;let s="",no="";
    for(let k=0;k<N;k++){const w=W1*p/q;s+=`<rect x="${20+k*w}" y="42" width="${w}" height="40" fill="${k%2?"var(--acc-soft)":"var(--acc)"}" stroke="var(--ink)"/>`;no+=`<text x="${20+(k+.5)*w}" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="var(--acc)" ${F}>${k+1}</text>`}
    for(let k=0;k<n;k++)s+=`<rect x="${20+k*W1}" y="42" width="${W1}" height="40" fill="none" stroke="var(--ink)" stroke-width="3.5"/><text x="${20+(k+.5)*W1}" y="30" text-anchor="middle" font-size="13" fill="var(--ink)" ${F}>${k+1}. bütün</text>`;
    $("#y2sV",el).innerHTML=s+no+`<text x="190" y="120" text-anchor="middle" font-size="13" fill="var(--ink)" ${F}>her renkli parça ${p}/${q}</text>`;
    $("#y2sY",el).innerHTML=`${n} bütünün içinde <b>${N} tane</b> ${p}/${q} var. İşlemle: ${n} × ${q}/${p} = <b>${N}</b>.`};
  secili(el,"y2sS",ciz);ciz(0);
};

/* Bölmede kalanları izle: sonlu mu, devirli mi? */
W.y2kalan=el=>{
  const S=[[1,3],[3,8],[5,6],[4,11],[7,20]];
  el.innerHTML=`${segm("y2lS",S,0,x=>x[0]+" ÷ "+x[1])}<div class="svgbox"><svg viewBox="0 0 380 150" id="y2lV" role="img" aria-label="Bölme adımlarındaki kalanlar"></svg></div><div class="say" id="y2lY"></div>`;
  const ciz=i=>{const [p,q]=S[i],R=[p],D=[];let k=p,tek=-1;
    while(D.length<5){D.push(Math.floor(k*10/q));k=k*10%q;if(k===0){R.push(0);break}if(tek<0&&R.includes(k))tek=R.indexOf(k);R.push(k);if(tek>=0&&D.length>=4)break}
    const son=R[R.length-1]===0,w=340/R.length;
    $("#y2lV",el).innerHTML=R.map((x,j)=>{const cx=20+w*(j+.5),t=x===0?"var(--ok)":tek>=0&&x===R[tek]?"var(--force)":"var(--disp)";
      return `<circle cx="${cx}" cy="96" r="19" fill="${t}"/><text x="${cx}" y="102" text-anchor="middle" font-size="16" font-weight="700" fill="var(--surface)" ${F}>${x}</text>`+(j<D.length?arrowPath(cx+22,96,cx+w-22,96,"var(--ink)",2.5)+`<text x="${cx+w/2}" y="50" text-anchor="middle" font-size="22" font-weight="700" fill="var(--acc)" ${F}>${D[j]}</text>`:"")}).join("")
      +`<text x="20" y="22" font-size="12" fill="var(--muted)" ${F}>virgülden sonraki rakamlar</text><text x="20" y="140" font-size="12" fill="var(--muted)" ${F}>dairelerde: kalanlar</text>`;
    $("#y2lY",el).innerHTML=`${p} ÷ ${q} = 0,${D.join("")}${son?"":"…"} `+(son?"→ kalan <b>0</b> oldu, bölme bitti: <b>sonlu</b>.":`→ kalan <b>${R[tek]}</b> yeniden çıktı, rakamlar tekrar ediyor: <b>devirli</b>.`)};
  secili(el,"y2lS",ciz);ciz(0);
};

/* Onda birlerle çarpma: birim karede kesişim */
W.y2ondalan=el=>{
  let a=3,b=7;
  el.innerHTML=`<div class="ctrls"><label>Yandan <input type="range" id="y2oA" min="1" max="9" value="3"></label><label>Üstten <input type="range" id="y2oB" min="1" max="9" value="7"></label></div><div class="svgbox"><svg viewBox="0 0 380 200" id="y2oV" role="img" aria-label="Birim karede çarpma"></svg></div><div class="say" id="y2oY"></div>`;
  const ciz=()=>{let s="";
    for(let y=0;y<10;y++)for(let x=0;x<10;x++)s+=`<rect x="${110+x*16}" y="${28+y*16}" width="16" height="16" fill="${y<a&&x<b?"var(--acc)":y<a||x<b?"var(--acc-soft)":"var(--surface)"}" stroke="var(--ink)" stroke-width=".8"/>`;
    $("#y2oV",el).innerHTML=s+`<text x="${110+b*8}" y="20" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)" ${F}>0,${b}</text><text x="100" y="${33+a*8}" text-anchor="end" font-size="15" font-weight="700" fill="var(--ink)" ${F}>0,${a}</text>`;
    $("#y2oY",el).innerHTML=`Koyu kareler: ${a} × ${b} = ${a*b}. 100 kareden ${a*b} tanesi → 0,${a} × 0,${b} = <b>${vir(a*b/100)}</b>`};
  $("#y2oA",el).oninput=e=>{a=+e.target.value;ciz()};$("#y2oB",el).oninput=e=>{b=+e.target.value;ciz()};ciz();
};

/* Zar deneyi: nokta grafiği */
W.y2zar=el=>{
  const B=[3,5,2,4,1,5];let v=B.slice(),s=3;
  el.innerHTML=`<div class="row" style="justify-content:flex-start"><button type="button" class="btn" id="y2zA">🎲 Zarı at</button><button type="button" class="btn ghost" id="y2zB">Başa dön</button></div><div class="svgbox"><svg viewBox="0 0 380 200" id="y2zV" role="img" aria-label="Zar atışlarının nokta grafiği"></svg></div><div class="say" id="y2zY"></div>`;
  const ciz=()=>{const T=v.reduce((x,y)=>x+y,0),h=Math.min(17,150/Math.max(...v));
    $("#y2zV",el).innerHTML=`<line x1="30" y1="168" x2="350" y2="168" stroke="var(--ink)" stroke-width="2.5"/>`+v.map((n,i)=>Array.from({length:n},(_,k)=>`<circle cx="${60+i*52}" cy="${158-k*h}" r="${h*.42}" fill="${i===s?"var(--acc)":"var(--disp)"}"/>`).join("")+`<text x="${60+i*52}" y="190" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)" ${F}>${i+1}</text>`).join("");
    $("#y2zY",el).innerHTML=`Toplam ${T} atış. Zar ${v[s]} kez <b>${s+1}</b> geldi. Deneysel olasılık: ${v[s]} ÷ ${T} = <b>${v[s]}/${T}</b>`};
  $("#y2zA",el).onclick=()=>{if(v.reduce((x,y)=>x+y,0)>=60)return;s=Math.floor(Math.random()*6);v[s]++;ciz()};$("#y2zB",el).onclick=()=>{v=B.slice();s=3;ciz()};ciz();
};

/* ---------- FEN ---------- */
/* Gezegenler: yakından uzağa, büyüklükleri kabaca orantılı */
W.y2gezegen=el=>{
  const G=[["Merkür",4,"#9a9186","Karasal. En küçük gezegen. Uydusu ve halkası yok."],["Venüs",8,"#d9a441","Karasal. En sıcak gezegen. Uydusu ve halkası yok."],["Dünya",9,"#2f7fd6","Karasal. Uydusu Ay. Halkası yok."],["Mars",6,"#c8502f","Karasal. Uydusu var, halkası yok."],["Jüpiter",26,"#c79a6b","Gazsal. En büyük gezegen. Uydusu ve halkası var."],["Satürn",22,"#dcbf7a","Gazsal. Halkaları en belirgin gezegen. Uydusu var."],["Uranüs",16,"#7cc7cf","Gazsal. Uydusu ve halkası var."],["Neptün",15,"#3f63c9","Gazsal. Güneş'e en uzak gezegen. Uydusu ve halkası var."]],X=[44,74,107,140,188,254,307,350];let s=2;
  el.innerHTML=`<div class="seg" id="y2gS">${G.map((g,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===s}">${g[0]}</button>`).join("")}</div><div class="svgbox"><svg viewBox="0 0 380 150" id="y2gV" role="img" aria-label="Güneş ve sekiz gezegen"></svg></div><div class="say" id="y2gY"></div>`;
  const ciz=i=>{s=i;$("#y2gV",el).innerHTML=`<circle cx="-22" cy="70" r="48" fill="#f2b51d"/><rect x="29" y="22" width="128" height="122" rx="8" fill="none" stroke="var(--force)" stroke-dasharray="5 4"/><rect x="${160}" y="22" width="212" height="122" rx="8" fill="none" stroke="var(--disp)" stroke-dasharray="5 4"/><text x="93" y="15" text-anchor="middle" font-size="12" font-weight="700" fill="var(--force)" ${F}>karasal</text><text x="266" y="15" text-anchor="middle" font-size="12" font-weight="700" fill="var(--disp)" ${F}>gazsal</text>`
    +G.map((g,k)=>(k===5?`<ellipse cx="${X[k]}" cy="70" rx="34" ry="8" fill="none" stroke="#a88a4a" stroke-width="3"/>`:"")+`<circle cx="${X[k]}" cy="70" r="${g[1]}" fill="${g[2]}" stroke="${k===i?"var(--ink)":"none"}" stroke-width="3"/><text x="${X[k]}" y="${k<4?(k%2?134:120):124}" text-anchor="middle" font-size="10.5" font-weight="${k===i?700:400}" fill="var(--ink)" ${F}>${g[0]}</text>`).join("");
    $("#y2gY",el).innerHTML=`<b>${G[i][0]}</b>: ${G[i][3]}`};
  secili(el,"y2gS",ciz);ciz(2);
};
/* Tutulmalar: iki ayrı şekil */
const tutulma=(el,gunes)=>{
  const mx=gunes?205:338,ex=gunes?315:235;
  el.innerHTML=`<div class="svgbox"><svg viewBox="0 0 380 170" role="img" aria-label="${gunes?"Güneş":"Ay"} tutulması"><rect width="380" height="170" fill="#121a30"/>`
   +(gunes?`<polygon points="205,73 205,97 292,87 292,83" fill="#000" opacity=".75"/>`:`<polygon points="235,51 235,119 380,103 380,67" fill="#000" opacity=".75"/>`)
   +`<path d="M66 85H${(gunes?mx:ex)-(gunes?14:36)}M62 58L${(gunes?mx:ex)-12} ${gunes?73:50}M62 112L${(gunes?mx:ex)-12} ${gunes?97:120}" stroke="#f7d95e" stroke-width="2" stroke-dasharray="6 5"/><circle cx="24" cy="85" r="46" fill="#f2b51d"/><circle cx="${ex}" cy="85" r="34" fill="#2f7fd6"/>`
   +(gunes?`<ellipse cx="${ex-29}" cy="85" rx="4" ry="8" fill="#0a1020"/>`:`<path d="M${ex} 51a34 34 0 0 1 0 68z" fill="#0a1020" opacity=".55"/>`)
   +`<circle cx="${mx}" cy="85" r="12" fill="${gunes?"#d8d8d8":"#a4512f"}"/>`
   +[[30,"Güneş"],[mx,"Ay"],[ex,"Dünya"]].map(([x,t])=>`<text x="${x}" y="155" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" ${F}>${t}</text>`).join("")
   +`</svg></div><div class="say">${gunes?"Ay ortada. Ay'ın gölgesi Dünya'nın küçük bir bölgesine düşüyor.":"Dünya ortada. Ay, Dünya'nın gölgesine giriyor."} Büyüklükler ve uzaklıklar gerçek ölçekte değildir.</div>`;
};
W.y2gunesT=el=>tutulma(el,true);W.y2ayT=el=>tutulma(el,false);
/* Bileşke kuvvet */
W.y2kuvvet=el=>{
  let a=7,b=3;
  el.innerHTML=`<div class="ctrls"><label>Sağa <input type="range" id="y2fA" min="0" max="10" value="7"></label><label>Sola <input type="range" id="y2fB" min="0" max="10" value="3"></label></div><div class="svgbox"><svg viewBox="0 0 380 170" id="y2fV" role="img" aria-label="Zıt yönlü iki kuvvet ve bileşkesi"></svg></div><div class="say" id="y2fY"></div>`;
  const ciz=()=>{const d=a-b,t=(x,y,m,c)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="700" fill="${c}" ${F}>${m}</text>`;
    $("#y2fV",el).innerHTML=`<line x1="10" y1="92" x2="370" y2="92" stroke="var(--ink)" stroke-width="3"/><rect x="165" y="42" width="50" height="50" rx="5" fill="var(--acc)"/>`+(a?arrowPath(215,67,215+a*13,67,"var(--disp)",5)+t(228+a*6,55,a+" N","var(--disp)"):"")+(b?arrowPath(165,67,165-b*13,67,"var(--force)",5)+t(152-b*6,55,b+" N","var(--force)"):"")
     +(d?arrowPath(190,132,190+d*13,132,"var(--ok)",7)+t(190+d*6.5,160,`bileşke ${Math.abs(d)} N`,"var(--ok)"):t(190,137,"bileşke 0","var(--ok)"));
    $("#y2fY",el).innerHTML=d?`${Math.max(a,b)} − ${Math.min(a,b)} = ${Math.abs(d)}. Bileşke kuvvet <b>${d>0?"sağa":"sola"} ${Math.abs(d)} N</b>. Kuvvetler dengelenmemiş, duran cisim ${d>0?"sağa":"sola"} doğru harekete başlar.`:"Kuvvetler eşit ve zıt yönlü. Bileşke <b>sıfır</b>, kuvvetler <b>dengelenmiş</b>. Duran cisim durmaya devam eder."};
  $("#y2fA",el).oninput=e=>{a=+e.target.value;ciz()};$("#y2fB",el).oninput=e=>{b=+e.target.value;ciz()};ciz();
};
/* Göl: alınan yol ve yer değiştirme */
W.y2gol=el=>{
  const S=[["Kıyıdan yürü","M50 90C60 5 320 5 330 90",520],["Diğer kıyıdan yürü","M50 90C40 190 340 190 330 90",610],["Kayıkla düz geç","M50 90L330 90",300]];
  el.innerHTML=`${segm("y2gol",S,0,x=>x[0])}<div class="svgbox"><svg viewBox="0 0 380 185" id="y2golV" role="img" aria-label="Göl ve iki iskele"></svg></div><div class="say" id="y2golY"></div>`;
  const ciz=i=>{$("#y2golV",el).innerHTML=`<ellipse cx="190" cy="91" rx="128" ry="50" fill="#8ec8ea" opacity=".6"/><path d="${S[i][1]}" fill="none" stroke="var(--acc)" stroke-width="7" stroke-linecap="round"/>`+arrowPath(58,90,320,90,"var(--disp)",3.5)+[[50,"A"],[330,"B"]].map(([x,t])=>`<circle cx="${x}" cy="90" r="14" fill="var(--ink)"/><text x="${x}" y="95" text-anchor="middle" font-size="14" font-weight="700" fill="var(--surface)" ${F}>${t}</text>`).join("")+`<text x="190" y="110" text-anchor="middle" font-size="13" fill="var(--ink)" ${F}>yer değiştirme (mavi ok)</text>`;
    $("#y2golY",el).innerHTML=`Alınan yol (turuncu): <b>${S[i][2]} m</b>. Yer değiştirme (mavi ok): <b>300 m, A'dan B'ye</b>.${i===2?" Düz gidince ikisinin uzunluğu eşit oldu.":""}`};
  secili(el,"y2gol",ciz);ciz(0);
};
/* Damla izleri: her saniye bir damla */
W.y2damla=el=>{
  const S=[["Sabit sürat",[0,60,120,180,240,300]],["Hızlanan",[0,20,60,120,200,300]],["Yavaşlayan",[0,100,180,240,280,300]]];
  const iz=(x,y,c)=>`<path d="M${x} ${y-13}C${x+3} ${y-6} ${x+7} ${y-3} ${x+7} ${y+2}a7 7 0 0 1-14 0C${x-7} ${y-3} ${x-3} ${y-6} ${x} ${y-13}z" fill="${c}"/>`;
  el.innerHTML=`<div class="svgbox"><svg viewBox="0 0 380 210" role="img" aria-label="Üç bisikletin damla izleri">${S.map(([ad,v],i)=>{const y=52+i*66;return `<text x="20" y="${y-24}" font-size="13" font-weight="700" fill="var(--ink)" ${F}>${ad}</text><line x1="15" y1="${y+12}" x2="365" y2="${y+12}" stroke="var(--line)" stroke-width="4"/>`+v.map(x=>iz(35+x,y,"var(--disp)")).join("")}).join("")}</svg></div><div class="say">Bisikletler soldan sağa gidiyor. Her damla 1 saniye arayla düştü. Aralıklara bak: eşitse sürat sabittir.</div>`;
};
/* Merkezî sinir sistemi */
W.y2beyin=el=>{
  const S=[["Beyin","Düşünme, öğrenme, hafıza, konuşma, istemli hareketler."],["Beyincik","Denge ve hareketlerin uyumu."],["Omurilik soğanı","Kalp atışı, solunum, çiğneme, yutma, öksürme, hapşırma."],["Omurilik","Refleksler; beyin ile vücut arasında haber taşıma."]],C=["var(--force)","var(--amber)","var(--ok)","var(--disp)"];
  el.innerHTML=`${segm("y2bS",S,0,x=>x[0])}<div class="svgbox"><svg viewBox="0 0 380 230" id="y2bV" role="img" aria-label="Merkezî sinir sisteminin bölümleri"></svg></div><div class="say" id="y2bY"></div>`;
  const ciz=i=>{const o=k=>`stroke="var(--ink)" stroke-width="${k===i?4:1.5}"`,et=(k,x1,y1,y)=>`<path d="M${x1} ${y1}L236 ${y}" stroke="${C[k]}" stroke-width="1.8"/><text x="242" y="${y+5}" font-size="14" font-weight="700" fill="${C[k]}" ${F}>${S[k][0]}</text>`;
    $("#y2bV",el).innerHTML=`<path d="M62 150C30 128 24 60 74 28C128-4 208 20 206 88C205 118 196 134 178 146L178 226L104 226L104 168C88 168 74 162 62 150z" fill="var(--acc-soft)" opacity=".6" stroke="var(--line)" stroke-width="2"/>`
     +`<path d="M56 88C52 48 92 26 128 28C168 30 190 56 184 86C180 106 160 110 138 108L88 112C68 112 58 104 56 88z" fill="${C[0]}" ${o(0)}/><ellipse cx="164" cy="122" rx="22" ry="14" fill="${C[1]}" ${o(1)}/><path d="M124 110h20l-3 36h-14z" fill="${C[2]}" ${o(2)}/><path d="M128 148h12l2 76h-16z" fill="${C[3]}" ${o(3)}/>`
     +et(0,180,66,50)+et(1,186,122,102)+et(2,142,134,152)+et(3,141,196,202);
    $("#y2bY",el).innerHTML=`<b>${S[i][0]}:</b> ${S[i][1]}`};
  secili(el,"y2bS",ciz);ciz(0);
};
/* Kan şekeri dengesi */
W.y2seker=el=>{
  const t=(x,y,m,c,b=700,a="middle")=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="12.5" font-weight="${b}" fill="${c}" ${F}>${m}</text>`;
  el.innerHTML=`<div class="svgbox"><svg viewBox="0 0 380 200" role="img" aria-label="Kan şekerinin yükselip düşmesi"><rect x="20" y="78" width="345" height="44" fill="var(--ok-soft)"/><path d="M20 180V14M20 180H370" stroke="var(--ink)" stroke-width="2.5" fill="none"/>${t(26,117,"normal aralık","var(--ok)",700,"start")}<path d="M22 100C50 100 60 100 75 85S105 30 125 32S155 96 185 100S235 165 258 166S290 104 320 100L364 100" fill="none" stroke="var(--force)" stroke-width="4"/>${t(125,24,"yemekten sonra yükseldi","var(--ink)")}${t(200,62,"insülin düşürür","var(--disp)")}${t(250,194,"uzun açlıkta düştü","var(--ink)")}${t(322,146,"glukagon","var(--acc)")}${t(322,161,"yükseltir","var(--acc)")}</svg></div><div class="say">Yüksekse insülin, düşükse glukagon. İkisi de kan şekerini normal aralığa geri getirir.</div>`;
};
/* Zigottan bebeğe */
W.y2bebek=el=>{
  const t=(x,y,m,c="var(--ink)",z=12.5)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" font-weight="700" fill="${c}" ${F}>${m}</text>`,h=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f0a35c" stroke="#a85a1c" stroke-width="1.6"/>`;
  el.innerHTML=`<div class="svgbox"><svg viewBox="0 0 380 160" role="img" aria-label="Zigottan fetüse gelişme"><rect x="6" y="28" width="172" height="124" rx="10" fill="var(--know-soft)"/><rect x="184" y="28" width="190" height="124" rx="10" fill="var(--bad-soft)"/>${t(92,20,"yumurta kanalı","var(--know)",13)}${t(279,20,"döl yatağı","var(--bad)",13)}`
   +h(36,82,17)+h(84,82,11)+h(102,82,11)+[[-8,-8],[8,-8],[-8,8],[8,8]].map(([x,y])=>h(150+x,82+y,8.5)).join("")
   +`<path d="M224 62c20-8 32 12 22 28c-6 12-18 18-24 10c10-2 12-10 6-14c-14-2-16-20-4-24z" fill="#f0a35c" stroke="#a85a1c" stroke-width="1.6"/><g fill="#f0a35c" stroke="#a85a1c" stroke-width="1.6"><circle cx="318" cy="62" r="17"/><path d="M310 78c-14 14-10 36 8 38c22 2 30-14 24-28c-4-10-18-16-32-10z"/><path d="M322 88c-10 2-16 8-20 16" fill="none"/></g>`
   +t(36,132,"zigot")+t(92,132,"2 hücre")+t(150,132,"4 hücre")+t(232,132,"embriyo")+t(322,140,"fetüs")
   +`</svg></div><div class="say">Döllenme ve ilk bölünmeler yumurta kanalında, embriyo ve fetüs dönemleri döl yatağında geçer.</div>`;
};
/* Tohum: hangi koşul şart? */
W.y2tohum=el=>{
  const A=["Su","Hava","Ilık ortam","Toprak","Işık"];let v=[1,1,1,0,0];
  el.innerHTML=`<div class="seg" id="y2hS">${A.map((a,i)=>`<button type="button" data-i="${i}" aria-pressed="${!!v[i]}">${a}</button>`).join("")}</div><div class="svgbox"><svg viewBox="0 0 380 160" id="y2toV" role="img" aria-label="Tohum ve koşullar"></svg></div><div class="say" id="y2toY"></div>`;
  const ciz=()=>{const ok=v[0]&&v[1]&&v[2];
    $("#y2toV",el).innerHTML=A.map((a,i)=>`<text x="20" y="${30+i*28}" font-size="14" font-weight="700" fill="${v[i]?"var(--ok)":"var(--muted)"}" ${F}>${v[i]?"✓":"✗"} ${a}</text><text x="118" y="${30+i*28}" font-size="11.5" fill="var(--muted)" ${F}>${i<3?"şart":"şart değil"}</text>`).join("")
     +`<path d="M210 122h150l-10 26H220z" fill="var(--line)"/><ellipse cx="285" cy="122" rx="70" ry="10" fill="${v[3]?"#7a5230":"var(--surface)"}" stroke="var(--muted)"/>`
     +(ok?`<path d="M285 112C284 90 288 76 284 52" fill="none" stroke="var(--ok)" stroke-width="5" stroke-linecap="round"/><path d="M284 56C262 56 254 40 256 32C274 32 284 42 284 56zM284 56C306 56 314 40 312 32C294 32 284 42 284 56z" fill="var(--ok)"/><path d="M280 122c-6 6-10 8-16 9M288 122c4 6 8 8 14 9" stroke="#c9a877" stroke-width="2.5" fill="none"/>`:"")
     +`<ellipse cx="285" cy="115" rx="16" ry="10" fill="#b5793a" stroke="#6d431b" stroke-width="2"/>`;
    const y=A.slice(0,3).filter((_,i)=>!v[i]);
    $("#y2toY",el).innerHTML=ok?`Su, hava ve uygun sıcaklık var: tohum <b>çimlendi</b>.${v[3]&&v[4]?"":` ${!v[3]&&!v[4]?"Toprak ve ışık":v[3]?"Işık":"Toprak"} olmadan da oldu.`}`:`Eksik: <b>${y.join(", ").toLocaleLowerCase("tr")}</b>. Tohum <b>çimlenmez</b>.`};
  $$("#y2hS button",el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;v[i]=v[i]?0:1;b.setAttribute("aria-pressed",!!v[i]);ciz()});ciz();
};
/* Yaşam döngüsü: başkalaşım var / yok */
W.y2dongu=el=>{
  const S=[["Kelebek",["yumurta","tırtıl","pupa (koza)","kelebek"],1],["Kurbağa",["yumurta","iribaş","bacaklı iribaş","kurbağa"],1],["Leylek",["yumurta","yavru leylek","genç leylek","leylek"],0]];
  el.innerHTML=`${segm("y2cS",S,0,x=>x[0])}<div class="svgbox"><svg viewBox="0 0 380 190" id="y2cV" role="img" aria-label="Yaşam döngüsü"></svg></div><div class="say" id="y2cY"></div>`;
  const ciz=i=>{const [ad,e,b]=S[i],N=[[190,28],[300,95],[190,162],[80,95]];
    $("#y2cV",el).innerHTML=arrowPath(238,42,276,72,"var(--muted)",3)+arrowPath(276,118,238,148,"var(--muted)",3)+arrowPath(140,148,104,118,"var(--muted)",3)+arrowPath(104,72,140,42,"var(--muted)",3)+N.map(([x,y],k)=>`<rect x="${x-62}" y="${y-19}" width="124" height="38" rx="19" fill="${["var(--surface2)","var(--acc-soft)","var(--know-soft)","var(--ok-soft)"][k]}" stroke="var(--ink)" stroke-width="1.6"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)" ${F}>${k+1}. ${e[k]}</text>`).join("");
    $("#y2cY",el).innerHTML=b?`${ad}: yavru ergine benzemiyor, şekil değiştirerek gelişiyor. <b>Başkalaşım var.</b>`:`${ad}: yavru baştan erginin küçük hâline benziyor. <b>Başkalaşım yok.</b>`};
  secili(el,"y2cS",ciz);ciz(0);
};
})();
