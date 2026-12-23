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
})();
