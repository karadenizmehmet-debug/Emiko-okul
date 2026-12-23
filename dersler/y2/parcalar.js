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

/* boyalı bölme kesri sonlu mu, devirli mi? */
W.y2devir=el=>{
  const S=[6,8,15,20];let n=15,b=10;
  el.innerHTML=`<div class="ctrls"><span>Eş bölme:</span>${segm("y2dS",S,2)}<label>Boyalı <input type="range" id="y2dB" min="1" max="14" value="10"><span class="pill accp" id="y2dN"></span></label></div><div class="svgbox"><svg viewBox="0 0 380 200" id="y2dV" role="img" aria-label="Eş bölmeli şekil"></svg></div><div class="readout" id="y2dR"></div><div class="say" id="y2dY"></div>`;
  const ciz=()=>{const P=k=>[190+88*Math.sin(2*Math.PI*k/n),100-88*Math.cos(2*Math.PI*k/n)].map(v=>v.toFixed(1)).join(",");let s="";
    for(let k=0;k<n;k++)s+=`<polygon points="190,100 ${P(k)} ${P(k+1)}" fill="${k<b?"var(--disp)":"var(--surface)"}" stroke="var(--ink)" stroke-width="1.6"/>`;
    $("#y2dV",el).innerHTML=s;$("#y2dN",el).textContent=b;
    const g=ebob(b,n),p=b/g,q=n/g;let r=q;while(r%2===0)r/=2;while(r%5===0)r/=5;const son=r===1;
    $("#y2dR",el).innerHTML=`<span class="pill">${b}/${n}${g>1?` = ${p}/${q}`:""}</span><span class="pill">${p} ÷ ${q} = ${son?vir(p/q):String((p/q).toFixed(6)).slice(0,-1).replace(".",",")+"…"}</span><span class="pill ${son?"okp":"badp"}">${son?"sonlu":"devirli"}</span>`;
    $("#y2dY",el).innerHTML=(g>1?`Önce sadeleştirdik: payda <b>${q}</b> oldu. `:`Sadeleşmiyor, payda <b>${q}</b>. `)+(son?"Paydanın asal çarpanları yalnız 2 ve 5 → bölme <b>biter</b>.":`Paydada <b>${r===3||r===9?3:r}</b> kaldı → bölme <b>bitmez</b>, rakam tekrar eder.`)};
  secili(el,"y2dS",i=>{n=S[i];b=Math.min(b,n-1);const r=$("#y2dB",el);r.max=n-1;r.value=b;ciz()});
  $("#y2dB",el).oninput=e=>{b=+e.target.value;ciz()};ciz();
};

/* onluk ve yüzlük kart çarpımı */
W.y2kart=el=>{
  let a=6,b=25;
  el.innerHTML=`<div class="ctrls"><label>Onluk kart <input type="range" id="y2kA" min="1" max="9" value="6"></label><label>Yüzlük kart <input type="range" id="y2kB" min="1" max="99" value="25"></label></div><div class="svgbox"><svg viewBox="0 0 380 180" id="y2kV" role="img" aria-label="Onluk ve yüzlük kart"></svg></div><div class="readout" id="y2kR"></div><div class="say" id="y2kY"></div>`;
  const ciz=()=>{let s="";
    for(let k=0;k<10;k++)s+=`<rect x="${20+k*15}" y="12" width="15" height="150" fill="${k<a?"var(--acc)":"var(--surface)"}" stroke="var(--ink)"/>`;
    for(let k=0;k<100;k++)s+=`<rect x="${210+k%10*15}" y="${12+Math.floor(k/10)*15}" width="15" height="15" fill="${k<b?"var(--acc)":"var(--surface)"}" stroke="var(--ink)"/>`;
    $("#y2kV",el).innerHTML=s;const c=a*b,ham="0,"+String(c).padStart(3,"0");
    $("#y2kR",el).innerHTML=`<span class="pill">${a}/10</span><span class="pill">${b}/100</span><span class="pill accp">${c}/1000 = ${vir(c/1000)}</span>`;
    $("#y2kY",el).innerHTML=`Yüzlük kartı say: ${Math.floor(b/10)} dolu sıra + ${b%10} kare = ${b}. Çarp: ${a} × ${b} = ${c}. Payda 10 × 100 = 1000 → <b>3 basamak</b>: ${ham}${ham!==vir(c/1000)?` = <b>${vir(c/1000)}</b> (sondaki sıfır silinir)`:""}.`};
  $("#y2kA",el).oninput=e=>{a=+e.target.value;ciz()};$("#y2kB",el).oninput=e=>{b=+e.target.value;ciz()};ciz();
};

/* yuvarlayınca artar mı, azalır mı? */
W.y2yuvarla=el=>{
  let k=28;
  el.innerHTML=`<div class="ctrls"><label>149, <input type="range" id="y2yK" min="1" max="99" value="28"><span class="pill accp" id="y2yN"></span></label></div><div class="svgbox"><svg viewBox="0 0 380 110" id="y2yV" role="img" aria-label="Sayı doğrusunda yuvarlama"></svg></div><div class="say" id="y2yY"></div>`;
  const ciz=()=>{const x=40+3*k,up=k>=50,o=Math.floor(k/10),t="149,"+String(k).padStart(2,"0");
    $("#y2yN",el).textContent=t+" TL";
    $("#y2yV",el).innerHTML=`<line x1="40" y1="70" x2="340" y2="70" stroke="var(--ink)" stroke-width="3"/>`+[[40,"149"],[190,"149,50"],[340,"150"]].map(([a,b])=>`<line x1="${a}" y1="61" x2="${a}" y2="79" stroke="var(--ink)" stroke-width="3"/><text x="${a}" y="99" text-anchor="middle" font-size="14" fill="var(--ink)" ${F}>${b}</text>`).join("")+arrowPath(x,40,up?340:40,40,up?"var(--ok)":"var(--force)",4)+`<circle cx="${x}" cy="70" r="8" fill="var(--acc)"/>`;
    $("#y2yY",el).innerHTML=`Virgülden sonraki <b>ilk rakam ${o}</b>. ${up?"5 ve üstü → 150'ye çıkar, fiyat <b>artar</b>.":"4 ve altı → 149'da kalır, fiyat <b>azalır</b>."}`};
  $("#y2yK",el).oninput=e=>{k=+e.target.value;ciz()};ciz();
};

/* nokta grafiğinden deneysel olasılık */
W.y2nokta=el=>{
  const R=[["Kırmızı","#d1433a"],["Mavi","#2f7fd6"],["Sarı","#d9a514"],["Yeşil","#3a9a5c"],["Turuncu","#e07b2e"]],B=[7,5,4,3,1];let v=B.slice(),s=1;
  el.innerHTML=`<p>Bir renge dokun: oraya bir atış daha eklenir, olasılıklar değişir.</p><div class="seg" id="y2oS">${R.map((r,i)=>`<button type="button" data-i="${i}">+ ${r[0]}</button>`).join("")}<button type="button" id="y2oB">Başa dön</button></div><div class="svgbox"><svg viewBox="0 0 380 215" id="y2oV" role="img" aria-label="Nokta grafiği"></svg></div><div class="readout" id="y2oR"></div><div class="say" id="y2oY"></div>`;
  const ciz=()=>{const T=v.reduce((a,b)=>a+b,0);
    $("#y2oV",el).innerHTML=`<line x1="20" y1="184" x2="360" y2="184" stroke="var(--ink)" stroke-width="2.5"/>`+R.map(([ad,c],i)=>Array.from({length:v[i]},(_,k)=>`<circle cx="${54+i*68}" cy="${174-k*17}" r="7.5" fill="${c}" stroke="var(--ink)"/>`).join("")+`<text x="${54+i*68}" y="204" text-anchor="middle" font-size="13" fill="var(--ink)" ${F}>${ad}</text>`).join("");
    const g=ebob(v[s],T);
    $("#y2oR",el).innerHTML=`<span class="pill">Toplam atış: ${T}</span><span class="pill">${R[s][0]}: ${v[s]} atış</span><span class="pill accp">${v[s]}/${T}${g>1?` = ${v[s]/g}/${T/g}`:""} ≈ ${vir(Math.round(v[s]/T*100)/100)} ≈ %${Math.round(v[s]/T*100)}</span>`.replace(/≈/g,(v[s]*100)%T?"≈":"=");
    $("#y2oY",el).innerHTML=`${R[s][0]} bölgenin deneysel olasılığı = <b>${v[s]} ÷ ${T}</b>.`};
  $$("#y2oS [data-i]",el).forEach(b=>b.onclick=()=>{s=+b.dataset.i;if(v[s]<10)v[s]++;ciz()});$("#y2oB",el).onclick=()=>{v=B.slice();ciz()};ciz();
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
  let p=6,q=11;
  el.innerHTML=`<div class="ctrls"><label>Pay <input type="range" id="y2hP" min="1" max="10" value="6"></label><label>Payda <input type="range" id="y2hQ" min="5" max="20" value="11"></label></div><div class="svgbox"><svg viewBox="0 0 380 120" id="y2hV" role="img" aria-label="Sayı doğrusunda kesir"></svg></div><div class="say" id="y2hY"></div>`;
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
})();
