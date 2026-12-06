/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/* Fen Bilimleri · etkileşimli parçalar */
const PL=[
{n:"Merkür",r:7,c:"#9b8f84",tur:"Karasal",h:"Yok",u:"Yok",b:8,f:"Bir yılı yalnızca yaklaşık 88 gün sürer; Güneş'in etrafındaki turunu en çabuk tamamlayan gezegendir.",l:"Gündüzleri kavurucu sıcak, geceleri dondurucu soğuktur; çünkü ısıyı tutacak bir atmosferi yok denecek kadar azdır."},
{n:"Venüs",r:10,c:"#d9b45f",tur:"Karasal",h:"Yok",u:"Yok",b:6,f:"En sıcak gezegendir. Kalın atmosferi ısıyı hapseder.",l:"Akşamları batıda gördüğümüz çok parlak “Çoban Yıldızı” aslında Venüs'tür."},
{n:"Dünya",r:10.5,c:"#3f86c9",tur:"Karasal",h:"Yok",u:"Var",b:5,f:"Bildiğimiz kadarıyla canlı yaşamı olan tek gezegendir; yüzeyinde sıvı su bulunur.",l:"Uydumuz Ay, geceleri yolumuzu aydınlatan Güneş ışığını yansıtır."},
{n:"Mars",r:8,c:"#c4562f",tur:"Karasal",h:"Yok",u:"Var",b:7,f:"Yüzeyindeki demir oksit (pas) yüzünden kızıl görünür; “Kızıl Gezegen” denir.",l:"Yağmurda kalan bisiklet zincirinin paslanıp kızarması gibi."},
{n:"Jüpiter",r:26,c:"#c99a6d",tur:"Gazsal",h:"Var (soluk)",u:"Var",b:1,f:"Öyle büyüktür ki içine 1300'den fazla Dünya sığabilir.",l:"Üzerindeki Büyük Kırmızı Leke, yüzyıllardır süren dev bir fırtınadır."},
{n:"Satürn",r:22,c:"#dcc184",tur:"Gazsal",h:"Var (en belirgin)",u:"Var",b:2,f:"Halkaları buz ve kaya parçalarından oluşur.",l:"Yoğunluğu çok düşüktür; dev bir küvet olsa suda yüzebilirdi."},
{n:"Uranüs",r:15,c:"#7fc8cf",tur:"Gazsal",h:"Var",u:"Var",b:3,f:"Yan yatmış hâlde döner; yuvarlanan bir top gibi.",l:"Rengini atmosferindeki metan gazı verir."},
{n:"Neptün",r:14.5,c:"#4a6fd1",tur:"Gazsal",h:"Var",u:"Var",b:4,f:"Güneş'e en uzak gezegendir; Güneş sisteminin en şiddetli rüzgârları burada eser.",l:"Güneş'ten o kadar uzaktır ki bir turunu yaklaşık 165 Dünya yılında tamamlar."}
];
W.planets=el=>{
  let cur=2;
  el.innerHTML=`<div class="planets" role="group" aria-label="Gezegenler">${PL.map((p,k)=>`<button data-k="${k}" aria-pressed="${k===cur}"><svg width="${Math.max(30,p.r*2+12)}" height="62" viewBox="0 0 ${Math.max(30,p.r*2+12)} 62"><circle cx="${Math.max(30,p.r*2+12)/2}" cy="31" r="${p.r}" fill="${p.c}"/>${p.n==="Satürn"?`<ellipse cx="${(p.r*2+12)/2}" cy="31" rx="${p.r+5}" ry="5" fill="none" stroke="${p.c}" stroke-width="2.5"/>`:""}</svg><span>${p.n}</span></button>`).join("")}</div>
  <div id="pc"></div><p style="font-size:.8rem;color:var(--muted)">Gezegenler gerçek ölçekte değildir; büyüklükler fikir vermesi için yaklaşık çizilmiştir. Asteroit kuşağı Mars ile Jüpiter arasındadır.</p>`;
  function card(){const p=PL[cur];$("#pc",el).innerHTML=`<h3 style="font-size:1.4rem;margin-bottom:8px">${p.n}</h3><div class="pcard">
  <div class="f"><small>Güneş'e yakınlık</small>${cur+1}. sırada</div><div class="f"><small>Yapı</small>${p.tur}</div><div class="f"><small>Halka</small>${p.h}</div><div class="f"><small>Uydu</small>${p.u}</div><div class="f"><small>Büyüklük sırası</small>${p.b}. (büyükten küçüğe)</div></div>
  <p style="margin-top:10px"><b>Bilgi:</b> ${p.f}</p><p><b>Günlük hayattan:</b> ${p.l}</p>`;
  $$(".planets button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.k===cur))}
  $$(".planets button",el).forEach(b=>b.onclick=()=>{cur=+b.dataset.k;card()});card();
};

W.eclipse=el=>{
  el.innerHTML=`<div class="svgbox"><svg viewBox="0 0 380 230" id="ecl" role="img" aria-label="Güneş, Dünya ve Ay'ın yukarıdan görünümü"></svg></div>
  <div class="ctrls"><label for="eA">Ay'ın konumu <input type="range" id="eA" min="0" max="359" value="120"></label>
  <span class="seg"><button id="eS">Güneş tutulması konumu</button><button id="eL">Ay tutulması konumu</button><button id="eT" aria-pressed="false">Ay'ın yörüngesi eğik</button></span></div>
  <div class="readout" id="eR"></div><div class="say" id="eSay"></div>`;
  const svg=$("#ecl",el),A=$("#eA",el);let tilt=false;
  function draw(){
    const th=+A.value*Math.PI/180,ex=230,ey=115,R=72;
    const mx=ex+R*Math.cos(th),my=ey+R*Math.sin(th)+(tilt?-14*Math.cos(th)*0+(-14):0);
    const deg=+A.value;const dS=Math.min(Math.abs(deg-180),360-Math.abs(deg-180)),dL=Math.min(deg,360-deg);
    const solar=dS<9&&!tilt,lunar=dL<9&&!tilt;
    let s=gridBg(380,230);
    // güneş ışınları
    s+=`<defs><radialGradient id="sg"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#f08a24"/></radialGradient></defs>`;
    for(let k=-3;k<=3;k++)s+=`<line x1="58" y1="${115+k*14}" x2="380" y2="${115+k*14}" stroke="var(--amber)" stroke-opacity=".18" stroke-width="2" stroke-dasharray="6 6"/>`;
    s+=`<circle cx="30" cy="115" r="40" fill="url(#sg)"/><text x="30" y="178" text-anchor="middle" font-size="12" fill="var(--ink)" font-family="Lexend">Güneş</text>`;
    // dünya gölgesi
    s+=`<path d="M${ex},${ey-15} L380,${ey-6} L380,${ey+6} L${ex},${ey+15} Z" fill="var(--ink)" fill-opacity=".22"/>`;
    s+=`<circle cx="${ex}" cy="${ey}" r="${R}" fill="none" stroke="var(--muted)" stroke-dasharray="3 5"/>`;
    // ay gölgesi
    if(dS<40){const tx=ex,ty=my;s+=`<path d="M${mx},${my-6} L${ex-12},${ty-1} L${ex-12},${ty+1} L${mx},${my+6} Z" fill="var(--ink)" fill-opacity="${solar?.55:.2}"/>`}
    s+=`<circle cx="${ex}" cy="${ey}" r="15" fill="#3f86c9"/><path d="M${ex},${ey-15} A15,15 0 0,1 ${ex},${ey+15} Z" fill="#0b1830" fill-opacity=".55"/>`;
    s+=`<text x="${ex}" y="${ey+34}" text-anchor="middle" font-size="12" fill="var(--ink)" font-family="Lexend">Dünya</text>`;
    s+=`<circle cx="${mx}" cy="${my}" r="7" fill="${lunar?"#b24a2a":"#c9ccd3"}" stroke="var(--ink)" stroke-width="1"/><text x="${mx}" y="${my-12}" text-anchor="middle" font-size="11" fill="var(--ink)" font-family="Lexend">Ay</text>`;
    if(tilt)s+=`<text x="372" y="222" text-anchor="end" font-size="10.5" fill="var(--muted)" font-family="Lexend">Ay, Dünya'nın yörünge düzleminin biraz üstünden geçiyor</text>`;
    svg.innerHTML=s;
    let phase=dS<12?"Yeni ay":dL<12?"Dolunay":(Math.abs(deg-90)<25||Math.abs(deg-270)<25)?"Dördün":"Hilal / şişkin ay";
    $("#eR",el).innerHTML=`<span class="pill">Ay evresi: ${phase}</span>`+(solar?`<span class="pill badp">Güneş tutulması!</span>`:lunar?`<span class="pill badp">Ay tutulması!</span>`:`<span class="pill okp">Tutulma yok</span>`);
    $("#eSay",el).innerHTML=solar?"Sıra <b>Güneş – Ay – Dünya</b>. Ay'ın gölgesi Dünya'nın küçük bir bölgesine düşüyor. Orada gündüz vakti gökyüzü kararıyor.":lunar?"Sıra <b>Güneş – Dünya – Ay</b>. Ay, Dünya'nın gölgesinin içine girdi ve kızıl bir renk aldı. Gece olan her yerden görülebilir.":(dS<12||dL<12)&&tilt?"Ay yeni ay ya da dolunay konumunda ama yörüngesi eğik olduğu için gölgenin biraz üstünden geçiyor. Bu yüzden her ay tutulma olmaz!":"Kaydırıcıyı hareket ettirerek Ay'ı Dünya'nın etrafında dolaştır. Üç gök cismi aynı hizaya geldiğinde ne oluyor?";
  }
  A.oninput=draw;$("#eS",el).onclick=()=>{A.value=180;draw()};$("#eL",el).onclick=()=>{A.value=0;draw()};
  $("#eT",el).onclick=e=>{tilt=!tilt;e.currentTarget.setAttribute("aria-pressed",tilt);draw()};draw();
};

W.anatomy=el=>{
  el.innerHTML=`<svg viewBox="0 0 380 150" role="img" aria-label="Kuvvet okunun bölümleri">${gridBg(380,150)}
  <rect x="40" y="55" width="70" height="40" rx="4" fill="var(--surface2)" stroke="var(--ink)"/><text x="75" y="80" text-anchor="middle" font-size="12" fill="var(--ink)" font-family="Lexend">Kutu</text>
  <line x1="0" y1="75" x2="380" y2="75" stroke="var(--muted)" stroke-dasharray="4 5"/>
  ${arrowPath(110,75,290,75,"var(--force)",5)}<circle cx="110" cy="75" r="6" fill="var(--ink)"/>
  <text x="110" y="118" text-anchor="middle" font-size="11.5" fill="var(--ink)" font-family="Lexend">Uygulama noktası</text>
  <text x="200" y="62" text-anchor="middle" font-size="11.5" fill="var(--ink)" font-family="Lexend">Büyüklük = okun uzunluğu (60 N)</text>
  <text x="292" y="118" text-anchor="middle" font-size="11.5" fill="var(--ink)" font-family="Lexend">Yön = ok ucu (sağa)</text>
  <text x="372" y="140" text-anchor="end" font-size="11" fill="var(--muted)" font-family="Lexend">Doğrultu = okun üzerindeki çizgi (yatay)</text></svg>`;
};

W.arrowlab=el=>{
  let dog="yatay",yon=1,mag=3;
  el.innerHTML=`<div class="svgbox"><svg viewBox="0 0 360 240" id="al"></svg></div>
  <div class="ctrls"><span class="seg" id="aD"><button data-v="yatay" aria-pressed="true">Yatay doğrultu</button><button data-v="düşey" aria-pressed="false">Düşey doğrultu</button></span>
  <span class="seg" id="aY"></span>
  <label for="aM">Büyüklük <input type="range" id="aM" min="1" max="6" value="3"></label></div><div class="say" id="aS"></div>`;
  function draw(){
    const cx=180,cy=120,L=mag*20;
    const yl=dog==="yatay"?["Sağa","Sola"]:["Yukarı","Aşağı"];
    $("#aY",el).innerHTML=yl.map((t,k)=>`<button data-v="${k===0?1:-1}" aria-pressed="${(k===0?1:-1)===yon}">${t}</button>`).join("");
    $$("#aY button",el).forEach(b=>b.onclick=()=>{yon=+b.dataset.v;draw()});
    const x2=dog==="yatay"?cx+yon*L:cx,y2=dog==="yatay"?cy:cy-yon*L;
    let s=gridBg(360,240);
    s+=dog==="yatay"?`<line x1="0" y1="${cy}" x2="360" y2="${cy}" stroke="var(--disp)" stroke-width="2" stroke-dasharray="6 5"/>`:`<line x1="${cx}" y1="0" x2="${cx}" y2="240" stroke="var(--disp)" stroke-width="2" stroke-dasharray="6 5"/>`;
    s+=arrowPath(cx,cy,x2,y2,"var(--force)",5)+`<circle cx="${cx}" cy="${cy}" r="6" fill="var(--ink)"/>`;
    s+=`<text x="8" y="16" font-size="11" fill="var(--disp)" font-family="Lexend">Mavi kesikli çizgi = doğrultu</text><text x="8" y="232" font-size="11" fill="var(--muted)" font-family="Lexend">1 kare = 10 N</text>`;
    $("#al",el).innerHTML=s;
    $("#aS",el).innerHTML=`Bu kuvvet: <b>${dog}</b> doğrultuda, <b>${yl[yon===1?0:1].toLowerCase()}</b> yönlü, <b>${mag*10} N</b> büyüklüğünde. Yönü değiştir: doğrultu aynı kalıyor mu?`;
  }
  $$("#aD button",el).forEach(b=>b.onclick=()=>{dog=b.dataset.v;$$("#aD button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));draw()});
  $("#aM",el).oninput=e=>{mag=+e.target.value;draw()};draw();
};

W.dirdog=el=>{
  el.innerHTML=`<svg viewBox="0 0 380 200" role="img" aria-label="Yatay ve düşey doğrultular ve yönleri">${gridBg(380,200)}
  <line x1="20" y1="60" x2="210" y2="60" stroke="var(--disp)" stroke-width="2" stroke-dasharray="6 5"/>
  ${arrowPath(115,60,195,60,"var(--force)",4)}${arrowPath(115,60,35,60,"var(--teal)",4)}
  <text x="115" y="30" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)" font-family="Lexend">Yatay doğrultu</text>
  <text x="190" y="84" text-anchor="end" font-size="11.5" fill="var(--force)" font-family="Lexend">sağa yön</text><text x="38" y="84" font-size="11.5" fill="var(--teal)" font-family="Lexend">sola yön</text>
  <line x1="300" y1="15" x2="300" y2="185" stroke="var(--disp)" stroke-width="2" stroke-dasharray="6 5"/>
  ${arrowPath(300,100,300,25,"var(--force)",4)}${arrowPath(300,100,300,175,"var(--teal)",4)}
  <text x="300" y="195" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)" font-family="Lexend">Düşey doğrultu</text>
  <text x="310" y="45" font-size="11.5" fill="var(--force)" font-family="Lexend">yukarı</text><text x="310" y="165" font-size="11.5" fill="var(--teal)" font-family="Lexend">aşağı</text>
  <text x="20" y="140" font-size="11.5" fill="var(--muted)" font-family="Lexend">Bir doğrultu = bir çizgi</text><text x="20" y="158" font-size="11.5" fill="var(--muted)" font-family="Lexend">Her çizgide iki zıt yön</text></svg>`;
};

W.fd=el=>{
  const f=el.dataset.f.split(",").map(Number),net=f.reduce((a,b)=>a+b,0),sc=2.6,cx=190;
  const rows=f.length+1,h=rows*44+20;let s=gridBg(380,h);
  s+=`<line x1="${cx}" y1="0" x2="${cx}" y2="${h}" stroke="var(--muted)" stroke-dasharray="3 4"/>`;
  f.forEach((v,k)=>{const y=30+k*44;s+=arrowPath(cx,y,cx+v*sc,y,"var(--force)",4)+`<text x="${v>0?cx-8:cx+8}" y="${y+4}" text-anchor="${v>0?"end":"start"}" font-size="12" fill="var(--ink)" font-family="JetBrains Mono">F${k+1} = ${Math.abs(v)} N ${v>0?"→":"←"}</text>`});
  const y=30+f.length*44;
  s+=net?arrowPath(cx,y,cx+net*sc,y,"var(--disp)",6):`<circle cx="${cx}" cy="${y}" r="6" fill="var(--ok)"/>`;
  s+=`<text x="${net>=0?cx-8:cx+8}" y="${y+4}" text-anchor="${net>=0?"end":"start"}" font-size="12" font-weight="700" fill="var(--disp)" font-family="JetBrains Mono">Bileşke = ${Math.abs(net)} N${net>0?" →":net<0?" ←":" (dengelenmiş)"}</text>`;
  el.innerHTML=`<svg viewBox="0 0 380 ${h}" role="img" aria-label="Kuvvet diyagramı">${s}</svg>`;
};

W.tug=el=>{
  let L=50,R=30,pos=0,raf=null;
  el.innerHTML=`<div class="svgbox"><svg viewBox="0 0 380 190" id="tg" role="img" aria-label="Halat çekme"></svg></div>
  <div class="ctrls"><label for="tL">Sol takım <input type="range" id="tL" min="0" max="100" step="5" value="50"><span class="pill" id="tLv">50 N</span></label>
  <label for="tR">Sağ takım <input type="range" id="tR" min="0" max="100" step="5" value="30"><span class="pill" id="tRv">30 N</span></label>
  <button class="btn" id="tGo">Çekmeye başla</button><button class="btn ghost" id="tRs">Sıfırla</button></div>
  <div class="readout" id="tO"></div><div class="say" id="tS"></div>`;
  function draw(){
    const net=R-L,sc=1.3,c=190+pos;let s=gridBg(380,190);
    s+=`<line x1="10" y1="70" x2="370" y2="70" stroke="#a87b4b" stroke-width="5"/><line x1="190" y1="40" x2="190" y2="100" stroke="var(--muted)" stroke-dasharray="4 4"/>`;
    s+=`<rect x="${c-7}" y="56" width="14" height="28" fill="var(--force)"/><text x="190" y="32" text-anchor="middle" font-size="11" fill="var(--muted)" font-family="Lexend">orta çizgi</text>`;
    s+=arrowPath(c-10,120,c-10-L*sc,120,"var(--force)",5)+arrowPath(c+10,120,c+10+R*sc,120,"var(--force)",5);
    s+=`<text x="${c-14}" y="140" text-anchor="end" font-size="11" fill="var(--ink)" font-family="JetBrains Mono">${L} N</text><text x="${c+14}" y="140" font-size="11" fill="var(--ink)" font-family="JetBrains Mono">${R} N</text>`;
    s+=net?arrowPath(c,168,c+net*sc,168,"var(--disp)",6):`<circle cx="${c}" cy="168" r="6" fill="var(--ok)"/>`;
    s+=`<text x="8" y="184" font-size="11" fill="var(--disp)" font-family="Lexend">Bileşke</text>`;
    $("#tg",el).innerHTML=s;
    $("#tLv",el).textContent=L+" N";$("#tRv",el).textContent=R+" N";
    const dir=net>0?"sağa":"sola";
    $("#tO",el).innerHTML=`<span class="pill">Bileşke: ${Math.abs(net)} N${net?" "+dir:""}</span>`+(net?`<span class="pill badp">Dengelenmemiş</span>`:`<span class="pill okp">Dengelenmiş</span>`)+(net?`<span class="pill">Dengeleyici: ${Math.abs(net)} N ${net>0?"sola":"sağa"}</span>`:"");
    $("#tS",el).innerHTML=net?`Kuvvetler zıt yönlü: büyükten küçüğü çıkar → ${Math.max(L,R)} − ${Math.min(L,R)} = <b>${Math.abs(net)} N</b>. Bayrak <b>${dir}</b> gider, çünkü büyük kuvvet o taraftadır.`:`İki takım eşit kuvvet uyguluyor: bileşke <b>0</b>. Kuvvetler dengelenmiş, bayrak yerinde kalır. Kuvvet yok değil, dengelenmiş!`;
  }
  function go(){cancelAnimationFrame(raf);const net=R-L;if(!net){draw();return}let v=0;const st=performance.now();
    const step=t=>{v+=net*0.004;pos+=v;if(Math.abs(pos)>150){pos=Math.sign(pos)*150;draw();return}draw();if(t-st<4000)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
  $("#tL",el).oninput=e=>{L=+e.target.value;draw()};$("#tR",el).oninput=e=>{R=+e.target.value;draw()};
  $("#tGo",el).onclick=go;$("#tRs",el).onclick=()=>{cancelAnimationFrame(raf);pos=0;draw()};
  anims.push({stop:()=>cancelAnimationFrame(raf)});draw();
};

W.route=el=>{
  const routes={A:{n:"Rota A: Önce doğuya, sonra kuzeye",p:[[0,0],[4,0],[4,3]]},B:{n:"Rota B: Önce kuzeye, sonra doğuya",p:[[0,0],[0,3],[4,3]]},C:{n:"Rota C: Fırına uğrayarak",p:[[0,0],[2,0],[2,5],[4,5],[4,3]]},D:{n:"Okula git ve eve geri dön",p:[[0,0],[4,0],[4,3],[4,0],[0,0]]}};
  let cur="A";
  el.innerHTML=`<div class="seg" id="rS">${Object.keys(routes).map(k=>`<button data-k="${k}" aria-pressed="${k===cur}">${routes[k].n}</button>`).join("")}</div>
  <div class="svgbox"><svg viewBox="0 0 360 290" id="rt" role="img" aria-label="Ev ve okul arasındaki rotalar"></svg></div><div class="readout" id="rO"></div><div class="say" id="rT"></div>`;
  const X=x=>60+x*50,Y=y=>250-y*40;
  function draw(){
    const r=routes[cur].p;let len=0;for(let k=1;k<r.length;k++)len+=Math.abs(r[k][0]-r[k-1][0])+Math.abs(r[k][1]-r[k-1][1]);
    const end=r[r.length-1],back=end[0]===0&&end[1]===0;
    let s="";for(let x=0;x<=5;x++)s+=`<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(5)}" stroke="var(--line)" stroke-width="8" stroke-linecap="round" opacity=".55"/>`;
    for(let y=0;y<=5;y++)s+=`<line x1="${X(0)}" y1="${Y(y)}" x2="${X(5)}" y2="${Y(y)}" stroke="var(--line)" stroke-width="8" stroke-linecap="round" opacity=".55"/>`;
    s+=`<polyline points="${r.map(p=>X(p[0])+","+Y(p[1])).join(" ")}" fill="none" stroke="var(--acc)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
    if(!back)s+=arrowPath(X(0),Y(0),X(4),Y(3),"var(--disp)",4);
    s+=`<rect x="${X(0)-14}" y="${Y(0)-14}" width="28" height="28" rx="4" fill="var(--force)"/><text x="${X(0)}" y="${Y(0)+30}" text-anchor="middle" font-size="12" fill="var(--ink)" font-family="Lexend">Ev</text>`;
    s+=`<rect x="${X(4)-14}" y="${Y(3)-14}" width="28" height="28" rx="4" fill="var(--teal)"/><text x="${X(4)+20}" y="${Y(3)-18}" font-size="12" fill="var(--ink)" font-family="Lexend">Okul</text>`;
    if(cur==="C")s+=`<circle cx="${X(2)}" cy="${Y(5)}" r="9" fill="var(--amber)"/><text x="${X(2)}" y="${Y(5)-14}" text-anchor="middle" font-size="11" fill="var(--ink)" font-family="Lexend">Fırın</text>`;
    s+=`<text x="${X(5)+6}" y="${Y(5)+4}" font-size="12" font-weight="700" fill="var(--muted)" font-family="Lexend">K ↑</text>`;
    $("#rt",el).innerHTML=s;
    $("#rO",el).innerHTML=`<span class="pill accp">Alınan yol: ${len*100} m</span><span class="pill" style="border-color:var(--disp);color:var(--disp)">Yer değiştirme: ${back?"0 m":"500 m, okul yönünde (kuzeydoğuya)"}</span>`;
    $("#rT",el).innerHTML=back?"Eve geri döndün: başlangıç ve bitiş aynı nokta. Ayakların 1400 m yol aldı ama <b>yer değiştirmen sıfır</b>.":`Turuncu çizgi senin yürüdüğün yol, mavi ok ise evden okula düz çizgi. Hangi rotayı seçersen seç <b>yer değiştirme hep aynı</b>, ama alınan yol rotaya göre değişiyor.`;
    $$("#rS button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===cur));
  }
  $$("#rS button",el).forEach(b=>b.onclick=()=>{cur=b.dataset.k;draw()});draw();
};

W.speed=el=>{
  let mode="kavsak",t=0,playing=!RM,raf=null,last=null;
  el.innerHTML=`<div class="ctrls"><span class="seg" id="sM"><button data-m="duz" aria-pressed="false">Düz yol</button><button data-m="kavsak" aria-pressed="true">Döner kavşak</button><button data-m="zit" aria-pressed="false">Aynı sürat, zıt yön</button></span><button class="btn ghost" id="sP">${playing?"Durdur":"Oynat"}</button></div>
  <div class="svgbox"><svg viewBox="0 0 360 240" id="sv" role="img" aria-label="Sürat ve hız canlandırması"></svg></div><div class="readout" id="sO"></div><div class="say" id="sT"></div>`;
  const DIRS=["Doğu","Kuzeydoğu","Kuzey","Kuzeybatı","Batı","Güneybatı","Güney","Güneydoğu"];
  const dirName=a=>{let d=(-a*180/Math.PI+360)%360;return DIRS[Math.round(d/45)%8]};
  function car(x,y,a,col){return `<g transform="translate(${x},${y}) rotate(${a*180/Math.PI})"><rect x="-13" y="-8" width="26" height="16" rx="4" fill="${col}"/><rect x="3" y="-6" width="7" height="12" rx="2" fill="var(--paper)" opacity=".8"/></g>`}
  function draw(){
    let s=gridBg(360,240);s+=`<text x="345" y="18" text-anchor="end" font-size="12" font-weight="700" fill="var(--muted)" font-family="Lexend">K ↑</text>`;
    let out="",txt="";
    if(mode==="kavsak"){
      const cx=180,cy=120,R=80,a=-t*0.9,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a),h=a-Math.PI/2;
      s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--line)" stroke-width="22"/><circle cx="${cx}" cy="${cy}" r="${R-26}" fill="var(--teal-soft)"/>`;
      s+=arrowPath(x,y,x+55*Math.cos(h),y+55*Math.sin(h),"var(--disp)",4)+car(x,y,h,"var(--force)");
      out=`<span class="pill accp">Gösterge (sürat): 30 km/h · sabit</span><span class="pill" style="border-color:var(--disp);color:var(--disp)">Hız: 30 km/h, yön: ${dirName(h)}</span><span class="pill badp">Hız değişiyor</span>`;
      txt="Göstergedeki sayı hiç değişmiyor: <b>sürat sabit</b>. Ama mavi ok (hız) her an başka yöne dönüyor: <b>hız sürekli değişiyor</b>. Yönü değiştiren bir kuvvet olduğu için kuvvetler dengelenmemiştir.";
    }else if(mode==="duz"){
      const x=30+((t*40)%300);s+=`<rect x="0" y="105" width="360" height="30" fill="var(--line)" opacity=".6"/>`;
      s+=arrowPath(x,120,x+55,120,"var(--disp)",4)+car(x,120,0,"var(--force)");
      out=`<span class="pill accp">Gösterge (sürat): 30 km/h · sabit</span><span class="pill" style="border-color:var(--disp);color:var(--disp)">Hız: 30 km/h, Doğuya</span><span class="pill okp">Hız sabit</span>`;
      txt="Araba düz yolda aynı süratle gidiyor ve yönü hiç değişmiyor. Hem sürat hem yön sabit, yani <b>sabit hızlı hareket</b>.";
    }else{
      const d=((t*40)%140);s+=`<rect x="0" y="55" width="360" height="30" fill="var(--line)" opacity=".6"/><rect x="0" y="155" width="360" height="30" fill="var(--line)" opacity=".6"/>`;
      const x1=110+d,x2=250-d;
      s+=arrowPath(x1,70,x1+55,70,"var(--disp)",4)+car(x1,70,0,"var(--force)")+arrowPath(x2,170,x2-55,170,"var(--disp)",4)+car(x2,170,Math.PI,"var(--teal)");
      s+=`<text x="10" y="48" font-size="11.5" fill="var(--ink)" font-family="Lexend">Kırmızı araç</text><text x="10" y="148" font-size="11.5" fill="var(--ink)" font-family="Lexend">Yeşil araç</text>`;
      out=`<span class="pill accp">Süratleri: ikisi de 30 km/h · eşit</span><span class="pill" style="border-color:var(--disp);color:var(--disp)">Hızları: 30 km/h doğuya / 30 km/h batıya · farklı</span>`;
      txt="İki aracın göstergesi aynı sayıyı gösteriyor, yani <b>süratleri eşit</b>. Ama biri doğuya, diğeri batıya gidiyor. Yön farklı olduğu için <b>hızları farklıdır</b>.";
    }
    $("#sv",el).innerHTML=s;$("#sO",el).innerHTML=out;$("#sT",el).innerHTML=txt;
  }
  function loop(ts){if(last!==null)t+=(ts-last)/1000;last=ts;draw();raf=requestAnimationFrame(loop)}
  function play(){last=null;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
  $$("#sM button",el).forEach(b=>b.onclick=()=>{mode=b.dataset.m;$$("#sM button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));if(!playing){t+=0.7;}draw()});
  $("#sP",el).onclick=e=>{playing=!playing;e.currentTarget.textContent=playing?"Durdur":"Oynat";if(playing)play();else cancelAnimationFrame(raf)};
  anims.push({stop:()=>cancelAnimationFrame(raf)});
  draw();if(playing)play();
};

/* ===================== 3. TEMA · CANLILARDA SİSTEMLER ===================== */
/* Eşeyli mi eşeysiz mi? (FB.6.3.1) */
const UR=[
{n:"Amip ortadan ikiye ayrılarak iki yeni amip oluşturuyor.",e:0,t:"Bölünme",x:"Tek hücreli canlı kendini ikiye böler. Yeni canlılar atasının aynısıdır."},
{n:"Bira mayasının üzerinde bir çıkıntı büyüyüp ayrılıyor.",e:0,t:"Tomurcuklanma",x:"Canlının üzerinde oluşan tomurcuk büyüyüp yeni bir birey olur."},
{n:"Hidranın vücudunda küçük bir hidra oluşup kopuyor.",e:0,t:"Tomurcuklanma",x:"Hidra da tomurcuklanmayla çoğalır; yavru atasına yapışık büyür, sonra ayrılır."},
{n:"Toprağa gömülen filizli patatesten yeni patates bitkisi çıkıyor.",e:0,t:"Vejetatif üreme",x:"Bitkinin gövde, kök ya da yaprak gibi bir parçasından yeni bitki oluşur. Tohum gerekmez."},
{n:"Çilek bitkisinin toprağa değen gövdesinden yeni çilek bitkisi oluşuyor.",e:0,t:"Vejetatif üreme",x:"Toprak üstünde sürünen gövdeler kök salar ve yeni bitki oluşturur."},
{n:"Annemin kestiği sardunya dalı suda kök salıp yeni bitki oluyor.",e:0,t:"Vejetatif üreme (çelikle)",x:"Dal parçası (çelik) yeni bir bitki oluşturur. Bahçıvanlar bu yolu sık kullanır."},
{n:"Deniz yıldızının kopan kolundan yeni bir deniz yıldızı oluşuyor.",e:0,t:"Rejenerasyonla üreme",x:"Kopan parça eksik kısımlarını tamamlayarak yeni bir birey oluşturur."},
{n:"Planarya (yassı solucan) parçalara ayrılınca her parçadan yeni planarya oluşuyor.",e:0,t:"Rejenerasyonla üreme",x:"Her parça eksiklerini tamamlar; parça sayısı kadar yeni birey oluşur."},
{n:"Elma ağacının çiçekleri tozlaşıyor, meyvenin içinde tohumlar oluşuyor.",e:1,t:"Eşeyli üreme",x:"Çiçekte erkek ve dişi üreme hücreleri birleşir; tohum eşeyli üremenin ürünüdür."},
{n:"Fasulye tohumu ekilip yeni fasulye bitkisi yetişiyor.",e:1,t:"Eşeyli üreme",x:"Tohum, çiçekte döllenme sonucu oluşur. Yani tohumdan çıkan bitki eşeyli üremenin sonucudur."},
{n:"Bir inek buzağı doğuruyor.",e:1,t:"Eşeyli üreme",x:"Anne ve babadan gelen üreme hücreleri birleşmiştir. Buzağı ikisine de benzer ama aynısı değildir."},
{n:"Döllenmiş tavuk yumurtasından civciv çıkıyor.",e:1,t:"Eşeyli üreme",x:"Yumurta hücresi ile sperm birleşmiştir. Civciv yumurtanın içinde gelişir."}
];
W.ureme=el=>{
  let i=0,dogru=0,cev=false;const sira=[...UR.keys()].sort(()=>Math.random()-.5);
  el.innerHTML=`<p class="say" id="uQ"></p><div class="ctrls"><span class="seg"><button data-e="1">Eşeyli üreme</button><button data-e="0">Eşeysiz üreme</button></span><button class="btn ghost" id="uN">Sonraki</button></div><div class="readout" id="uR"></div><div class="say" id="uX"></div>`;
  const show=()=>{const u=UR[sira[i]];cev=false;$("#uQ",el).innerHTML=`<b>${i+1}/${UR.length}.</b> ${u.n}`;$("#uR",el).innerHTML=`<span class="pill accp">Puan: ${dogru}</span>`;$("#uX",el).innerHTML="Sence bu hangi üreme çeşidi?";$$(".seg button",el).forEach(b=>b.setAttribute("aria-pressed","false"))};
  $$(".seg button",el).forEach(b=>b.onclick=()=>{if(cev)return;cev=true;const u=UR[sira[i]],ok=+b.dataset.e===u.e;if(ok)dogru++;b.setAttribute("aria-pressed","true");
    $("#uR",el).innerHTML=`<span class="pill ${ok?"okp":"badp"}">${ok?"Doğru":"Yanlış"}</span><span class="pill accp">${u.e?"Eşeyli":"Eşeysiz"} · ${u.t}</span><span class="pill accp">Puan: ${dogru}</span>`;$("#uX",el).innerHTML=u.x});
  $("#uN",el).onclick=()=>{if(i<UR.length-1){i++;show()}else{$("#uQ",el).innerHTML=`<b>Bitti!</b> ${UR.length} örnekten <b>${dogru}</b> tanesini doğru buldun.`;$("#uX",el).innerHTML="Yeniden başlamak için “Sonraki”ye bas.";i=-1;dogru=0;sira.sort(()=>Math.random()-.5)}};
  show();
};

/* Çiçeğin kısımları (FB.6.3.2) */
const CK={
 tac:{n:"Taç yaprak",c:"var(--force)",x:"Renkli ve kokulu yapraklardır. Arı, kelebek gibi böcekleri çiçeğe çeker; tozlaşmaya yardım eder."},
 canak:{n:"Çanak yaprak",c:"var(--ok)",x:"Genellikle yeşildir. Çiçek henüz tomurcukken içini korur."},
 erkek:{n:"Erkek organ (başçık + sapçık)",c:"var(--amber)",x:"Başçıkta çiçek tozları üretilir. Çiçek tozunun içinde erkek üreme hücresi bulunur."},
 disi:{n:"Dişi organ (tepecik, dişicik borusu, yumurtalık)",c:"var(--disp)",x:"Tepecik yapışkandır, çiçek tozunu tutar. Yumurtalıkta dişi üreme hücresi (yumurta) bulunur. Döllenmeden sonra yumurtalık meyveye, içindeki yapı tohuma dönüşür."},
 sap:{n:"Çiçek sapı ve çiçek tablası",c:"var(--teal)",x:"Çiçeği gövdeye bağlar, çiçeğin bütün kısımlarını taşır."}
};
W.cicek=el=>{
  let cur="disi";
  el.innerHTML=`<div class="ctrls"><span class="seg">${Object.keys(CK).map(k=>`<button data-k="${k}">${CK[k].n.split(" (")[0]}</button>`).join("")}</span></div>
  <div class="svgbox"><svg viewBox="-60 0 420 250" id="ckS" role="img" aria-label="Çiçeğin kısımları"></svg></div><div class="say" id="ckX"></div>`;
  function draw(){
    const on=k=>cur===k?1:.28,sw=k=>cur===k?3:1.5;
    let s=`<g transform="translate(-60,0)">${gridBg(480,250)}</g>`;
    s+=`<g opacity="${on("sap")}"><path d="M180 248V170" stroke="var(--teal)" stroke-width="${6+sw("sap")}"/><path d="M180 222q-30-6-44-24q26 2 44 18" fill="var(--teal)"/><ellipse cx="180" cy="168" rx="26" ry="9" fill="var(--teal)"/></g>`;
    s+=`<g opacity="${on("canak")}" fill="var(--ok)"><path d="M160 166q-34 4-48-12q30-12 52 4z"/><path d="M200 166q34 4 48-12q-30-12-52 4z"/></g>`;
    s+=`<g opacity="${on("tac")}" fill="var(--force)" stroke="var(--paper)" stroke-width="1.5"><path d="M168 160q-70-20-82-80q50 4 90 66z"/><path d="M192 160q70-20 82-80q-50 4-90 66z"/><path d="M174 156q-30-60-6-112q20 50 14 112z" opacity=".85"/><path d="M186 156q30-60 6-112q-20 50-14 112z" opacity=".85"/></g>`;
    s+=`<g opacity="${on("erkek")}"><path d="M170 160q-14-40-28-70M190 160q14-40 28-70" stroke="var(--amber)" stroke-width="${sw("erkek")+1}" fill="none"/><ellipse cx="142" cy="86" rx="9" ry="6" fill="var(--amber)"/><ellipse cx="218" cy="86" rx="9" ry="6" fill="var(--amber)"/><g fill="var(--amber)"><circle cx="128" cy="72" r="2"/><circle cx="232" cy="70" r="2"/><circle cx="150" cy="66" r="1.6"/></g></g>`;
    s+=`<g opacity="${on("disi")}"><ellipse cx="180" cy="148" rx="14" ry="13" fill="var(--disp)"/><circle cx="175" cy="148" r="3" fill="var(--paper)"/><circle cx="185" cy="148" r="3" fill="var(--paper)"/><path d="M180 136V66" stroke="var(--disp)" stroke-width="${sw("disi")+2}"/><ellipse cx="180" cy="62" rx="10" ry="6" fill="var(--disp)"/></g>`;
    const L=(x,y,tx,ty,t,k)=>`<g opacity="${on(k)}"><line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="var(--ink)" stroke-width="1"/><text x="${tx+(tx>180?4:-4)}" y="${ty+4}" text-anchor="${tx>180?"start":"end"}" font-size="11" fill="var(--ink)" font-family="Lexend">${t}</text></g>`;
    s+=L(180,62,240,28,"Tepecik","disi")+L(180,100,268,124,"Dişicik borusu","disi")+L(186,150,268,160,"Yumurtalık","disi")+L(142,86,64,40,"Başçık","erkek")+L(160,120,60,120,"Sapçık","erkek")+L(120,156,60,190,"Çanak yaprak","canak")+L(100,90,40,80,"Taç yaprak","tac")+L(180,200,250,214,"Çiçek sapı","sap");
    $("#ckS",el).innerHTML=s;$("#ckX",el).innerHTML=`<b>${CK[cur].n}:</b> ${CK[cur].x}`;
    $$(".seg button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===cur));
  }
  $$(".seg button",el).forEach(b=>b.onclick=()=>{cur=b.dataset.k;draw()});draw();
};

/* Çimlenme deneyi (FB.6.3.3) */
W.cimlen=el=>{
  let su=1,isi=1,isik=1,gun=5;
  el.innerHTML=`<div class="ctrls"><span class="seg" id="cSu"><button data-v="1">Nemli pamuk</button><button data-v="0">Kuru pamuk</button></span>
  <span class="seg" id="cIs"><button data-v="0">Buzdolabı (4 °C)</button><button data-v="1">Oda (22 °C)</button></span>
  <span class="seg" id="cIk"><button data-v="1">Aydınlık</button><button data-v="0">Karanlık dolap</button></span>
  <label for="cG">Gün <input type="range" id="cG" min="0" max="7" value="5"></label></div>
  <div class="svgbox"><svg viewBox="0 0 360 200" id="cS" role="img" aria-label="Fasulye çimlendirme düzeneği"></svg></div><div class="readout" id="cR"></div><div class="say" id="cX"></div>`;
  function draw(){
    const olur=su&&isi,boy=olur?Math.max(0,gun-1)*14:0;
    let s=gridBg(360,200);
    s+=`<path d="M110 120h140l-14 70h-112z" fill="${isik?"var(--surface)":"var(--ink)"}" opacity="${isik?1:.25}" stroke="var(--ink)" stroke-width="2"/>`;
    s+=`<rect x="116" y="112" width="128" height="16" rx="6" fill="${su?"#cfe6f7":"#f1ece2"}" stroke="var(--muted)"/>`;
    for(let k=0;k<3;k++){const x=146+k*34;s+=`<ellipse cx="${x}" cy="108" rx="10" ry="7" fill="#b98a5a"/>`;
      if(olur&&gun>=2)s+=`<path d="M${x} 112q2 10-4 18" stroke="#f1ece2" stroke-width="3" fill="none"/>`;
      if(boy>0)s+=`<path d="M${x} 102V${102-boy}" stroke="var(--ok)" stroke-width="3"/>${gun>=4?`<path d="M${x} ${102-boy}q-12-8-14 2q10 4 14-2zM${x} ${102-boy}q12-8 14 2q-10 4-14-2z" fill="${isik?"var(--ok)":"#d8d27a"}"/>`:""}`;}
    if(!isik)s+=`<text x="180" y="30" text-anchor="middle" font-size="12" fill="var(--muted)" font-family="Lexend">Karanlık dolap</text>`;
    s+=`<text x="20" y="190" font-size="12" fill="var(--ink)" font-family="JetBrains Mono">${gun}. gün · ${isi?"22 °C":"4 °C"}</text>`;
    $("#cS",el).innerHTML=s;
    $("#cR",el).innerHTML=`<span class="pill ${olur&&gun>=2?"okp":"badp"}">${olur?(gun>=2?"Tohumlar çimleniyor":"Henüz değişiklik yok"):"Çimlenme yok"}</span><span class="pill accp">Su: ${su?"var":"yok"}</span><span class="pill accp">Sıcaklık: ${isi?"uygun":"çok düşük"}</span><span class="pill accp">Işık: ${isik?"var":"yok"}</span>`;
    $("#cX",el).innerHTML=!su?"Kuru pamuktaki tohumlar <b>su alamadığı</b> için çimlenmez. Çimlenme için <b>su (nem)</b> gerekir.":!isi?"Buzdolabındaki tohumlar <b>sıcaklık çok düşük</b> olduğu için çimlenmez ya da çok geç çimlenir. Çimlenme için <b>uygun sıcaklık</b> gerekir.":isik?"Su ve uygun sıcaklık var, tohumlar çimlendi. Fide ışıkta yeşil yapraklar açar.":"Karanlıkta da çimlendi! Demek ki <b>çimlenme için ışık gerekmez</b>. Ama fide ışık alamazsa sararır, uzun ve cılız olur; büyümek için ışığa ihtiyaç duyar.";
    [["#cSu",su],["#cIs",isi],["#cIk",isik]].forEach(([id,v])=>$$(id+" button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.v===v)));
  }
  $$("#cSu button",el).forEach(b=>b.onclick=()=>{su=+b.dataset.v;draw()});
  $$("#cIs button",el).forEach(b=>b.onclick=()=>{isi=+b.dataset.v;draw()});
  $$("#cIk button",el).forEach(b=>b.onclick=()=>{isik=+b.dataset.v;draw()});
  $("#cG",el).oninput=e=>{gun=+e.target.value;draw()};draw();
};

/* Başkalaşım (FB.6.3.4) */
const BK={
 kelebek:{t:"Tam başkalaşım",e:["Yumurta","Tırtıl (larva)","Pupa (koza)","Ergin kelebek"],x:["Kelebek yumurtalarını yaprağın altına bırakır.","Tırtıl durmadan yaprak yer ve büyür. Ergine hiç benzemez.","Tırtıl kendini kozaya sarar; içeride vücudu tamamen değişir.","Kozadan kanatlı kelebek çıkar. Yavru ile ergin çok farklıdır."]},
 kurbagak:{t:"Tam başkalaşım",e:["Yumurta","İribaş","Bacaklı iribaş","Ergin kurbağa"],x:["Kurbağa yumurtalarını suya bırakır.","İribaş suda yaşar, kuyruğuyla yüzer, solungaçla solunum yapar.","Önce arka, sonra ön bacaklar çıkar; kuyruk kısalmaya başlar.","Kuyruk kaybolur. Ergin kurbağa karada da yaşar, akciğerle solunum yapar."]},
 cekirge:{t:"Eksik başkalaşım",e:["Yumurta","Nimf (kanatsız yavru)","Ergin çekirge"],x:["Çekirge yumurtalarını toprağa bırakır.","Nimf, ergine benzer ama kanatsız ve küçüktür. Birkaç kez deri değiştirerek büyür.","Kanatları gelişir, ergin olur. Pupa evresi yoktur."]}
};
W.donusum=el=>{
  let h="kelebek",i=0;
  el.innerHTML=`<div class="ctrls"><span class="seg" id="bH"><button data-k="kelebek">Kelebek</button><button data-k="kurbagak">Kurbağa</button><button data-k="cekirge">Çekirge</button></span><button class="btn ghost" id="bN">Sonraki evre</button></div>
  <div class="svgbox"><svg viewBox="0 0 360 120" id="bS" role="img" aria-label="Yaşam döngüsü"></svg></div><div class="readout" id="bR"></div><div class="say" id="bX"></div>`;
  function draw(){
    const d=BK[h],n=d.e.length,gap=320/n;let s="";
    d.e.forEach((e,k)=>{const x=20+gap*k+gap/2-10,act=k===i;
      s+=`<circle cx="${x}" cy="46" r="${act?28:22}" fill="${k<=i?"var(--teal-soft)":"var(--surface)"}" stroke="${act?"var(--force)":"var(--line)"}" stroke-width="${act?4:2}"/><text x="${x}" y="51" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)" font-family="Lexend">${k+1}</text><text x="${x}" y="98" text-anchor="middle" font-size="11" fill="var(--ink)" font-family="Lexend">${e.split(" (")[0]}</text>`;
      if(k<n-1)s+=arrowPath(x+30,46,x+gap-32,46,"var(--muted)",2)});
    if(i===n-1)s+=`<path d="M${20+gap*(n-1)+gap/2-10} 16q-${gap*(n-1)/2} -22 -${gap*(n-1)} 2" fill="none" stroke="var(--force)" stroke-dasharray="4 4"/>`;
    $("#bS",el).innerHTML=s;
    $("#bR",el).innerHTML=`<span class="pill accp">${d.t}</span><span class="pill okp">${i+1}. evre: ${d.e[i]}</span>`;
    $("#bX",el).innerHTML=d.x[i]+(i===n-1?" <b>Döngü yeniden başlar:</b> ergin canlı yumurta bırakır.":"");
    $$("#bH button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===h));
  }
  $$("#bH button",el).forEach(b=>b.onclick=()=>{h=b.dataset.k;i=0;draw()});
  $("#bN",el).onclick=()=>{i=(i+1)%BK[h].e.length;draw()};draw();
};

/* Sinir sistemi (FB.6.3.6) */
const SN={
 beyin:{n:"Beyin",c:"var(--force)",x:"Düşünme, öğrenme, hatırlama, konuşma ve istemli hareketleri yönetir. Duyu organlarından gelen bilgileri yorumlar: gördüğünü, duyduğunu anlamlandırır."},
 beyincik:{n:"Beyincik",c:"var(--amber)",x:"Vücudun dengesini sağlar, hareketlerin uyumlu ve düzenli olmasını sağlar. Bisiklet sürerken düşmemen ve topu ayağınla kontrol etmen onun işidir."},
 sogan:{n:"Omurilik soğanı",c:"var(--disp)",x:"Kalp atışı, solunum, yutkunma, öksürme, hapşırma ve göz kırpma gibi elimizde olmadan (istemsiz) yapılan hayati olayları yönetir."},
 omurilik:{n:"Omurilik",c:"var(--ok)",x:"Omurganın içinde korunur. Beyin ile vücut arasında bilgi taşır ve ani tehlikelerde refleksleri yönetir."},
 cevre:{n:"Çevresel sinir sistemi",c:"var(--teal)",x:"Beyin ve omurilikten çıkıp bütün vücuda dağılan sinirlerdir. Duyu organlarından gelen bilgiyi merkeze, merkezin emirlerini kaslara taşır."}
};
const SNQ=[["Matematik problemini çözüyorsun.","beyin"],["İp üzerinde dengede yürüyorsun.","beyincik"],["Uyurken bile kalbin atmaya devam ediyor.","sogan"],["Elin sıcak ocağa değince hemen çekiyorsun.","omurilik"],["Ayağına batan diken bilgisi beyne ulaşıyor.","cevre"],["Burnuna toz kaçınca hapşırıyorsun.","sogan"],["Arkadaşının adını hatırlıyorsun.","beyin"],["Kaykayla dönerken düşmemek için vücudunu dengeliyorsun.","beyincik"]];
W.sinir=el=>{
  let cur="beyin",qi=-1;
  el.innerHTML=`<div class="ctrls"><span class="seg" id="snB">${Object.keys(SN).map(k=>`<button data-k="${k}">${SN[k].n}</button>`).join("")}</span></div>
  <div class="svgbox"><svg viewBox="0 0 360 260" id="snS" role="img" aria-label="Sinir sistemi"></svg></div><div class="say" id="snX"></div>
  <div class="ctrls"><button class="btn" id="snQ">Görev avı: Bu işi kim yapar?</button></div><div class="readout" id="snR"></div>`;
  function draw(){
    const on=k=>cur===k?1:.3;let s=gridBg(360,260);
    s+=`<path d="M70 120q-10-90 80-96q80-2 90 70q4 40-20 60l-4 30h-60l-10-20q-60 4-76-44z" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>`;
    s+=`<g opacity="${on("beyin")}"><path d="M86 104q-4-64 66-68q66 0 72 54q-10 26-50 26q-50 4-88-12z" fill="var(--force)"/><path d="M110 70q20 8 40-2M150 90q20-10 46 0M118 96q10-10 24-2" stroke="var(--paper)" stroke-width="2" fill="none" opacity=".7"/></g>`;
    s+=`<g opacity="${on("beyincik")}"><ellipse cx="200" cy="128" rx="24" ry="14" fill="var(--amber)"/><path d="M182 126h36M184 133h32" stroke="var(--paper)" stroke-width="1.5"/></g>`;
    s+=`<g opacity="${on("sogan")}"><rect x="166" y="120" width="16" height="30" rx="7" fill="var(--disp)"/></g>`;
    s+=`<g opacity="${on("omurilik")}"><rect x="168" y="150" width="12" height="104" rx="5" fill="var(--ok)"/></g>`;
    s+=`<g opacity="${on("cevre")}" stroke="var(--teal)" stroke-width="2.4" fill="none"><path d="M174 170q-40 6-80 40M174 196q-50 10-90 50M174 220q40 0 80 30M174 182q50-6 100 20M130 70q-40-20-70-10"/></g>`;
    const L=(x,y,tx,ty,t,k)=>`<g opacity="${on(k)}"><line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="var(--ink)"/><text x="${tx+(tx>180?4:-4)}" y="${ty+4}" text-anchor="${tx>180?"start":"end"}" font-size="11" fill="var(--ink)" font-family="Lexend">${t}</text></g>`;
    s+=L(150,56,60,24,"Beyin","beyin")+L(218,128,290,120,"Beyincik","beyincik")+L(174,140,100,150,"Omurilik soğanı","sogan")+L(180,220,290,230,"Omurilik","omurilik")+L(94,210,60,200,"Sinirler","cevre");
    s+=`<text x="300" y="30" text-anchor="middle" font-size="10.5" fill="var(--muted)" font-family="Lexend">Merkezî: beyin, beyincik,</text><text x="300" y="44" text-anchor="middle" font-size="10.5" fill="var(--muted)" font-family="Lexend">omurilik soğanı, omurilik</text>`;
    $("#snS",el).innerHTML=s;$("#snX",el).innerHTML=`<b>${SN[cur].n}:</b> ${SN[cur].x}`;
    $$("#snB button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===cur));
  }
  $$("#snB button",el).forEach(b=>b.onclick=()=>{cur=b.dataset.k;draw();
    if(qi>=0){const ok=SNQ[qi][1]===cur;$("#snR",el).innerHTML=`<span class="pill ${ok?"okp":"badp"}">${ok?"Doğru!":"Tekrar dene"}</span> ${SNQ[qi][0]}`;if(ok)qi=-1}});
  $("#snQ",el).onclick=()=>{qi=Math.floor(Math.random()*SNQ.length);$("#snR",el).innerHTML=`<span class="pill accp">Görev</span> ${SNQ[qi][0]} <b>Yukarıdan doğru bölümü seç.</b>`};
  draw();
};

/* İç salgı bezleri (FB.6.3.7) */
const BZ={
 hipofiz:{n:"Hipofiz bezi",y:"Beynin alt kısmı",h:"Büyüme hormonu",x:"Kemik ve kasların büyümesini sağlar. Diğer bezleri de yönettiği için <b>“ailenin büyüğü / orkestra şefi”</b> gibidir.",cx:180,cy:52},
 tiroit:{n:"Tiroit bezi",y:"Boyunda, gırtlağın önünde",h:"Tiroksin",x:"Vücudun enerji kullanımını (metabolizma hızını) ve büyümeyi düzenler. Vücudun <b>“kaloriferi”</b> gibidir.",cx:180,cy:96},
 bobrek:{n:"Böbrek üstü bezi",y:"Böbreklerin üzerinde",h:"Adrenalin",x:"Korku, heyecan ve tehlike anında salgılanır. Kalp hızlanır, nefes sıklaşır; vücut kaçmaya ya da savunmaya hazırlanır.",cx:206,cy:178},
 pankreas:{n:"Pankreas",y:"Midenin arka-alt kısmı",h:"İnsülin ve glukagon",x:"<b>İnsülin</b> kandaki şekeri düşürür, <b>glukagon</b> yükseltir. İkisi birlikte kan şekerini dengede tutar; terazinin iki kefesi gibi.",cx:166,cy:194},
 esey:{n:"Eşeysel bezler",y:"Kadında yumurtalıklar, erkekte testisler",h:"Eşeysel hormonlar",x:"Ergenlik döneminde salgıları artar; ergenlikteki bedensel değişimleri başlatır ve üreme hücrelerinin oluşumunu sağlar.",cx:180,cy:248}
};
W.bez=el=>{
  let cur="hipofiz";
  el.innerHTML=`<div class="ctrls"><span class="seg" id="bzB">${Object.keys(BZ).map(k=>`<button data-k="${k}">${BZ[k].n}</button>`).join("")}</span></div>
  <div class="svgbox"><svg viewBox="0 0 360 290" id="bzS" role="img" aria-label="İç salgı bezlerinin vücuttaki yerleri"></svg></div><div class="readout" id="bzR"></div><div class="say" id="bzX"></div>`;
  function draw(){
    let s=gridBg(360,290);
    s+=`<g fill="var(--surface)" stroke="var(--line)" stroke-width="2"><circle cx="180" cy="46" r="30"/><rect x="170" y="74" width="20" height="20"/><path d="M128 100q52-12 104 0l8 120q-60 30-120 0z"/><path d="M128 104l-34 100M232 104l34 100" stroke-width="16" stroke-linecap="round"/><path d="M150 220l-6 64M210 220l6 64" stroke-width="20" stroke-linecap="round"/></g>`;
    s+=`<g opacity=".35" fill="var(--muted)"><ellipse cx="156" cy="176" rx="7" ry="11"/><ellipse cx="204" cy="176" rx="7" ry="11"/></g>`;
    Object.keys(BZ).forEach(k=>{const b=BZ[k],a=k===cur;
      if(k==="bobrek")s+=`<g fill="${a?"var(--force)":"var(--amber)"}"><path d="M150 166q6-8 12 0z"/><path d="M198 166q6-8 12 0z"/></g>`;
      s+=`<circle cx="${b.cx}" cy="${b.cy}" r="${a?9:6}" fill="${a?"var(--force)":"var(--amber)"}" stroke="var(--paper)" stroke-width="2" data-k="${k}" style="cursor:pointer"/>`});
    const b=BZ[cur];s+=`<line x1="${b.cx+10}" y1="${b.cy}" x2="270" y2="${b.cy}" stroke="var(--force)"/><text x="274" y="${b.cy+4}" font-size="11.5" font-weight="700" fill="var(--force)" font-family="Lexend">${b.n}</text>`;
    $("#bzS",el).innerHTML=s;
    $("#bzR",el).innerHTML=`<span class="pill accp">Yeri: ${b.y}</span><span class="pill okp">Hormon: ${b.h}</span>`;
    $("#bzX",el).innerHTML=b.x;
    $$("#bzB button",el).forEach(x=>x.setAttribute("aria-pressed",x.dataset.k===cur));
    $$("#bzS circle[data-k]",el).forEach(c=>c.onclick=()=>{cur=c.dataset.k;draw()});
  }
  $$("#bzB button",el).forEach(b=>b.onclick=()=>{cur=b.dataset.k;draw()});draw();
};

/* Yansıma laboratuvarı (FB.6.4.1 · FB.6.4.2) */
W.yansima=el=>{
  let mod="tek",aci=40;
  el.innerHTML=`<div class="ctrls"><span class="seg"><button data-m="tek" aria-pressed="true">Tek ışın</button><button data-m="duz">Düzgün yansıma</button><button data-m="dag">Dağınık yansıma</button></span>
  <label id="yaL">Gelme açısı <input type="range" min="0" max="80" value="40" id="yaR"> <b id="yaV">40°</b></label></div>
  <div class="svgbox"><svg viewBox="0 0 360 220" id="yaS" role="img" aria-label="Yansıma çizimi"></svg></div><div class="readout" id="yaO"></div><div class="say" id="yaX"></div>`;
  const S=$("#yaS",el),ok=(x1,y1,x2,y2,c,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" ${d?'stroke-dasharray="6 4"':""} marker-end="url(#yaA${c==="var(--amber)"?"1":"2"})"/>`;
  const defs=`<defs><marker id="yaA1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--amber)"/></marker><marker id="yaA2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--teal)"/></marker></defs>`;
  function draw(){
    let s=defs+gridBg(360,220);const r=Math.PI/180;
    if(mod==="tek"){
      const L=150,sx=180-L*Math.sin(aci*r),sy=190-L*Math.cos(aci*r),ex=180+L*Math.sin(aci*r),ey=sy;
      s+=`<rect x="20" y="190" width="320" height="10" fill="var(--teal-soft)" stroke="var(--teal)"/><line x1="180" y1="190" x2="180" y2="25" stroke="var(--ink)" stroke-dasharray="5 4"/><text x="184" y="34" font-size="11" fill="var(--ink)">normal</text>`;
      s+=`<line x1="${sx}" y1="${sy}" x2="180" y2="190" stroke="var(--amber)" stroke-width="3"/>${ok(sx,sy,(sx+180)/2,(sy+190)/2,"var(--amber)")}`;
      s+=aci===0?`<line x1="186" y1="190" x2="186" y2="45" stroke="var(--teal)" stroke-width="3" stroke-dasharray="6 4"/>`:`${ok(180,190,ex,ey,"var(--teal)")}`;
      if(aci>0){const R=46;s+=`<path d="M${180-R*Math.sin(aci*r)} ${190-R*Math.cos(aci*r)}A${R} ${R} 0 0 1 180 ${190-R}" fill="none" stroke="var(--amber)" stroke-width="2"/><path d="M180 ${190-R-6}A${R+6} ${R+6} 0 0 1 ${180+(R+6)*Math.sin(aci*r)} ${190-(R+6)*Math.cos(aci*r)}" fill="none" stroke="var(--teal)" stroke-width="2"/>`;
        s+=`<text x="${150-20*Math.sin(aci*r)}" y="${130}" font-size="12" fill="var(--amber)" font-weight="700">${aci}°</text><text x="${196+20*Math.sin(aci*r)}" y="130" font-size="12" fill="var(--teal)" font-weight="700">${aci}°</text>`}
      $("#yaO",el).innerHTML=`<span class="pill accp">Gelme açısı: ${aci}°</span><span class="pill okp">Yansıma açısı: ${aci}°</span><span class="pill">Işın-yüzey açısı: ${90-aci}°</span><span class="pill">İki ışın arası: ${2*aci}°</span>`;
      $("#yaX",el).innerHTML=aci===0?"Işın yüzeye <b>dik</b> geldi: gelme açısı 0°, ışın <b>kendi üzerinden</b> geri döner.":"Açılar <b>normalden</b> ölçülür. Hangi açıyı seçersen seç: <b>gelme açısı = yansıma açısı</b>.";
    }else{
      const duz=mod==="duz";
      s+=duz?`<rect x="20" y="190" width="320" height="10" fill="var(--teal-soft)" stroke="var(--teal)"/>`:`<path d="M20 200L20 190${[...Array(16)].map((_,k)=>`L${30+k*20} ${k%2?182:196}`).join("")}L340 190L340 200z" fill="var(--teal-soft)" stroke="var(--teal)"/>`;
      const dag=[-55,8,62],x0=[110,180,250];
      x0.forEach((x,k)=>{s+=`<line x1="${x-90}" y1="40" x2="${x}" y2="190" stroke="var(--amber)" stroke-width="2.6"/>`;
        const t=dag[k]*r;s+=duz?ok(x,190,x+90,40,"var(--teal)"):ok(x,190,x+130*Math.sin(t),190-130*Math.cos(t),"var(--teal)")});
      $("#yaO",el).innerHTML=duz?`<span class="pill okp">Yansıyan ışınlar paralel</span><span class="pill accp">Görüntü oluşur</span>`:`<span class="pill badp">Yansıyan ışınlar dağınık</span><span class="pill accp">Görüntü oluşmaz</span>`;
      $("#yaX",el).innerHTML=duz?"Pürüzsüz yüzey: paralel gelen ışınlar <b>paralel</b> yansır. Ayna, durgun su.":"Pürüzlü yüzey: her ışın çarptığı küçük yüzey parçasında kanuna uyar ama parçalar farklı yöne baktığı için ışınlar <b>dağılır</b>. Kâğıt, duvar.";
    }
    S.innerHTML=s;$("#yaL",el).style.display=mod==="tek"?"":"none";
  }
  $$(".seg button",el).forEach(b=>b.onclick=()=>{mod=b.dataset.m;$$(".seg button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));draw()});
  $("#yaR",el).oninput=e=>{aci=+e.target.value;$("#yaV",el).textContent=aci+"°";draw()};
  draw();
};

/* Ayna seçici (FB.6.4.3) */
const AYN={
 duz:{n:"Düz ayna",g:"Cisimle aynı boyda, düz, aynaya aynı uzaklıkta; sağ-sol ters.",k:"Banyo aynası, iç dikiz aynası, periskop, kuaför ve dans salonu aynası.",i:"Paralel gelen ışınlar paralel yansır."},
 cuk:{n:"Çukur ayna",g:"Yakındaki cisim büyük ve düz, uzaktaki cisim ters görünür.",k:"Araba farı, el feneri, diş hekimi ve makyaj aynası, güneş ocağı, teleskop.",i:"Paralel gelen ışınlar bir noktada toplanır."},
 tum:{n:"Tümsek ayna",g:"Görüntü her zaman küçük ve düz; görüş alanı geniş.",k:"Araç yan aynası, kavşak ve otopark aynası, market güvenlik aynası.",i:"Paralel gelen ışınlar dağılır."}
};
W.aynaSec=el=>{
  let cur="cuk";
  el.innerHTML=`<div class="ctrls"><span class="seg">${Object.keys(AYN).map(k=>`<button data-k="${k}">${AYN[k].n}</button>`).join("")}</span></div>
  <div class="svgbox"><svg viewBox="0 0 360 220" id="aySv" role="img" aria-label="Aynada ışınlar"></svg></div><div class="readout" id="ayO"></div><div class="say" id="ayX"></div>`;
  const ys=[60,90,130,160];
  function draw(){
    let s=`<defs><marker id="ayM" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--teal)"/></marker></defs>`+gridBg(360,220);
    const X=y=>cur==="duz"?260:cur==="cuk"?260-((y-110)**2)/90:240+((y-110)**2)/90;
    let p="";for(let y=20;y<=200;y+=4)p+=(y===20?"M":"L")+X(y).toFixed(1)+" "+y;
    s+=`<path d="${p}" fill="none" stroke="var(--teal)" stroke-width="5"/><path d="${p}" transform="translate(6,0)" fill="none" stroke="var(--muted)" stroke-width="3" stroke-dasharray="2 4"/>`;
    ys.forEach(y=>{
      if(cur==="duz"){const yi=y-24;s+=`<line x1="20" y1="${yi-40}" x2="260" y2="${y}" stroke="var(--amber)" stroke-width="2.4"/><line x1="260" y1="${y}" x2="40" y2="${y+37}" stroke="var(--teal)" stroke-width="2.4" marker-end="url(#ayM)"/>`;return}
      const x=X(y);s+=`<line x1="20" y1="${y}" x2="${x}" y2="${y}" stroke="var(--amber)" stroke-width="2.4"/>`;
      if(cur==="cuk"){const fx=170,fy=110,dx=fx-x,dy=fy-y,t=1.5;s+=`<line x1="${x}" y1="${y}" x2="${x+dx*t}" y2="${y+dy*t}" stroke="var(--teal)" stroke-width="2.4" marker-end="url(#ayM)"/>`}
      else{const fx=330,fy=110,dx=x-fx,dy=y-fy,n=Math.hypot(dx,dy);s+=`<line x1="${x}" y1="${y}" x2="${x+dx/n*150}" y2="${y+dy/n*150}" stroke="var(--teal)" stroke-width="2.4" marker-end="url(#ayM)"/><line x1="${x}" y1="${y}" x2="${fx}" y2="${fy}" stroke="var(--teal)" stroke-width="1.2" stroke-dasharray="4 4"/>`}
    });
    if(cur==="cuk")s+=`<circle cx="170" cy="110" r="5" fill="var(--bad)"/><text x="120" y="208" font-size="11" fill="var(--ink)">kırmızı nokta: ışınların toplandığı yer</text>`;
    $("#aySv",el).innerHTML=s;const a=AYN[cur];
    $("#ayO",el).innerHTML=`<span class="pill accp">${a.i}</span>`;
    $("#ayX",el).innerHTML=`<b>Görüntü:</b> ${a.g}<br><b>Kullanım:</b> ${a.k}`;
    $$(".seg button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===cur));
  }
  $$(".seg button",el).forEach(b=>b.onclick=()=>{cur=b.dataset.k;draw()});
  draw();
};

/* Hangi renkte görünür? (FB.6.4.5 · FB.6.4.6) */
W.renkGor=el=>{
  const C={beyaz:["r","g","b"],siyah:[],kirmizi:["r"],yesil:["g"],mavi:["b"]},AD={beyaz:"Beyaz",siyah:"Siyah",kirmizi:"Kırmızı",yesil:"Yeşil",mavi:"Mavi"};
  const HX={"":"#141414",r:"#e0322b",g:"#2fa84f",b:"#2f6fe0",rgb:"#ffffff"};
  let cis="kirmizi",isik="beyaz";
  el.innerHTML=`<div class="ctrls"><span>Cisim:</span><span class="seg" id="rgC">${Object.keys(C).map(k=>`<button data-k="${k}">${AD[k]}</button>`).join("")}</span></div>
  <div class="ctrls" style="margin-top:8px"><span>Işık:</span><span class="seg" id="rgI">${["beyaz","kirmizi","yesil","mavi"].map(k=>`<button data-k="${k}">${AD[k]} ışık</button>`).join("")}</span></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 150" id="rgS" role="img" aria-label="Cismin görünen rengi"></svg></div><div class="say" id="rgX"></div>`;
  function draw(){
    const g=C[cis].filter(x=>C[isik].includes(x)),key=g.join(""),ad=key===""?"Siyah":key==="rgb"?"Beyaz":AD[{r:"kirmizi",g:"yesil",b:"mavi"}[key]];
    const lc=isik==="beyaz"?"#fff6c8":HX[C[isik][0]];
    $("#rgS",el).innerHTML=`<rect width="360" height="150" fill="#1b1b22"/><path d="M20 10L150 60L150 100L20 140z" fill="${lc}" opacity=".28"/><circle cx="30" cy="75" r="14" fill="${lc}"/><circle cx="200" cy="80" r="42" fill="${HX[key]}" stroke="#888" stroke-width="2"/><text x="270" y="74" font-size="13" fill="#eee">Görünen:</text><text x="270" y="94" font-size="16" font-weight="700" fill="#fff">${ad}</text>`;
    const yans=C[cis].length===3?"bütün renkleri yansıtır":C[cis].length===0?"bütün renkleri soğurur":`yalnızca ${AD[cis].toLowerCase()} ışığı yansıtır`;
    $("#rgX",el).innerHTML=`${AD[cis]} cisim ${yans}. Gelen ışık: <b>${AD[isik].toLowerCase()}</b>. ${key===""?"Göze yansıyan ışık yok → <b>siyah</b> görünür.":`Göze ${ad.toLowerCase()} ışık yansır → <b>${ad.toLowerCase()}</b> görünür.`}`;
    $$("#rgC button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===cis));$$("#rgI button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===isik));
  }
  $$("#rgC button",el).forEach(b=>b.onclick=()=>{cis=b.dataset.k;draw()});
  $$("#rgI button",el).forEach(b=>b.onclick=()=>{isik=b.dataset.k;draw()});
  draw();
};

/* ===== 5. Tema · Maddenin Ayırt Edici Özellikleri ===== */
W.genlesme=el=>{
  const M={kati:{ad:"Demir çubuk (katı)",k:.35},sivi:{ad:"Renkli su (sıvı)",k:1},gaz:{ad:"Balondaki hava (gaz)",k:2.2}};
  let m="kati";
  el.innerHTML=`<div class="ctrls"><span class="seg" id="gnM">${Object.keys(M).map(k=>`<button data-k="${k}">${M[k].ad}</button>`).join("")}</span></div>
  <div class="ctrls" style="margin-top:8px"><label for="gnT">Sıcaklık <input type="range" id="gnT" min="0" max="100" value="20"><span class="pill" id="gnV">20 °C</span></label></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 170" id="gnS" role="img" aria-label="Genleşme modeli"></svg></div><div class="say" id="gnX"></div>`;
  function draw(){
    const t=+$("#gnT",el).value,f=t/100,k=M[m].k;$("#gnV",el).textContent=t+" °C";
    const hot=`hsl(${210-190*f} 80% 55%)`;let s=gridBg(360,170);
    if(m==="kati"){const L=200+30*k*f*2.2;s+=`<rect x="30" y="60" width="${L}" height="26" rx="4" fill="#8a8f99" stroke="${hot}" stroke-width="3"/><line x1="230" y1="40" x2="230" y2="110" stroke="var(--bad)" stroke-dasharray="4 3"/><text x="226" y="126" text-anchor="end" font-size="11" fill="var(--muted)">0 °C'deki boy</text>`;}
    if(m==="sivi"){const h=40+70*f;s+=`<rect x="60" y="120" width="60" height="40" rx="8" fill="${hot}" opacity=".85"/><rect x="82" y="20" width="16" height="104" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="84" y="${122-h}" width="12" height="${h}" fill="${hot}"/><text x="140" y="${126-h}" font-size="12" fill="var(--ink)">sıvı seviyesi</text>`;}
    if(m==="gaz"){const r=34+26*f;s+=`<rect x="70" y="120" width="70" height="44" rx="6" fill="${hot}" opacity=".5"/><path d="M95 120v-22h20v22" fill="none" stroke="var(--ink)" stroke-width="2"/><circle cx="105" cy="${96-r}" r="${r}" fill="#e05a8a" opacity=".85"/>`;}
    const n=12,gap=4+7*f*k;for(let i=0;i<n;i++){const x=268+(i%4)*(8+gap),y=40+Math.floor(i/4)*(8+gap);s+=`<circle cx="${x+(Math.sin(i*7+t)*f*2)}" cy="${y}" r="4" fill="${hot}"/>`}
    s+=`<text x="262" y="150" font-size="11" fill="var(--muted)">tanecikler</text>`;
    $("#gnS",el).innerHTML=s;
    $("#gnX",el).innerHTML=`Isınınca tanecikler <b>daha hızlı</b> hareket eder, aralarındaki <b>boşluk artar</b> → hacim artar (<b>genleşme</b>). Soğuyunca tersi olur (<b>büzülme</b>). ${m==="gaz"?"Gazlar en çok genleşir.":m==="sivi"?"Sıvılar katılardan daha çok genleşir.":"Katılar en az genleşir ama genleşme yine de önemlidir: raylar, köprüler!"} <b>Tanecik büyümez</b>, yalnızca aradaki boşluk değişir.`;
    $$("#gnM button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===m));
  }
  $$("#gnM button",el).forEach(b=>b.onclick=()=>{m=b.dataset.k;draw()});$("#gnT",el).oninput=draw;draw();
};
W.halGrafik=el=>{
  const M={su:{ad:"Saf su",e:0,k:100,min:-30,max:130},alk:{ad:"Etil alkol",e:-114,k:78,min:-140,max:110}};
  let m="su";
  el.innerHTML=`<div class="ctrls"><span class="seg" id="hgM">${Object.keys(M).map(k=>`<button data-k="${k}">${M[k].ad}</button>`).join("")}</span></div>
  <div class="ctrls" style="margin-top:8px"><label for="hgT">Isıtma süresi <input type="range" id="hgT" min="0" max="100" value="0"></label><span class="pill accp" id="hgV"></span></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 190" id="hgS" role="img" aria-label="Isıtma grafiği"></svg></div><div class="say" id="hgX"></div>`;
  function T(p,d){const seg=[[0,15,d.min,d.e],[15,35,d.e,d.e],[35,65,d.e,d.k],[65,90,d.k,d.k],[90,100,d.k,d.max]];for(const[a,b,t1,t2]of seg)if(p<=b)return t1+(t2-t1)*(p-a)/(b-a);return d.max}
  function hal(p){return p<15?"katı":p<35?"katı + sıvı (eriyor)":p<65?"sıvı":p<90?"sıvı + gaz (kaynıyor)":"gaz"}
  function draw(){
    const d=M[m],p=+$("#hgT",el).value,y=t=>170-150*(t-d.min)/(d.max-d.min),x=q=>40+3*q;
    let pts="";for(let q=0;q<=p;q++)pts+=`${x(q)},${y(T(q,d))} `;
    const t=T(p,d);
    $("#hgS",el).innerHTML=`${gridBg(360,190)}<line x1="40" y1="10" x2="40" y2="172" stroke="var(--ink)"/><line x1="40" y1="172" x2="345" y2="172" stroke="var(--ink)"/>
    <line x1="40" y1="${y(d.e)}" x2="345" y2="${y(d.e)}" stroke="var(--teal)" stroke-dasharray="4 3"/><text x="44" y="${y(d.e)-4}" font-size="11" fill="var(--teal)">erime = donma noktası ${d.e} °C</text>
    <line x1="40" y1="${y(d.k)}" x2="345" y2="${y(d.k)}" stroke="var(--bad)" stroke-dasharray="4 3"/><text x="44" y="${y(d.k)-4}" font-size="11" fill="var(--bad)">kaynama noktası ${d.k} °C</text>
    <polyline points="${pts}" fill="none" stroke="var(--acc)" stroke-width="3"/><circle cx="${x(p)}" cy="${y(t)}" r="5" fill="var(--acc)"/>
    <text x="300" y="186" font-size="11" fill="var(--muted)">zaman →</text><text x="4" y="14" font-size="11" fill="var(--muted)">°C</text>`;
    $("#hgV",el).textContent=`${Math.round(t)} °C · ${hal(p)}`;
    const plato=(p>=15&&p<35)||(p>=65&&p<90);
    $("#hgX",el).innerHTML=plato?`Isı veriliyor ama sıcaklık <b>sabit</b>! Verilen ısı hâl değişimine harcanıyor. Saf maddelerde erime ve kaynama sıcaklığı <b>sabittir</b>, bu yüzden <b>ayırt edicidir</b>.`:`Hâl değişimi yokken verilen ısı sıcaklığı <b>artırır</b>. ${d.ad}: erime ${d.e} °C, kaynama ${d.k} °C (deniz seviyesinde).`;
    $$("#hgM button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===m));
  }
  $$("#hgM button",el).forEach(b=>b.onclick=()=>{m=b.dataset.k;$("#hgT",el).value=0;draw()});$("#hgT",el).oninput=draw;draw();
};
W.yogunlukLab=el=>{
  const M={su:["Su",1,"#4aa3e0"],zy:["Zeytinyağı",.92,"#c9b030"],buz:["Buz",.92,"#bfe6ff"],tah:["Tahta (çam)",.5,"#b07a3e"],al:["Alüminyum",2.7,"#b9c0c8"],dem:["Demir",7.9,"#6b6f78"],alt:["Altın",19.3,"#e0b030"]};
  let m="tah";
  el.innerHTML=`<div class="ctrls"><span class="seg" id="ylM">${Object.keys(M).map(k=>`<button data-k="${k}">${M[k][0]}</button>`).join("")}</span></div>
  <div class="ctrls" style="margin-top:8px"><label for="ylV">Hacim <input type="range" id="ylV" min="1" max="40" value="10"><span class="pill" id="ylVv"></span></label></div>
  <div class="readout" style="margin-top:8px"><span class="pill" id="ylK"></span><span class="pill" id="ylH"></span><span class="pill accp" id="ylD"></span></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 160" id="ylS" role="img" aria-label="Kütle, hacim, yoğunluk"></svg></div><div class="say" id="ylX"></div>`;
  function draw(){
    const [ad,d,c]=M[m],V=+$("#ylV",el).value,k=Math.round(d*V*100)/100,f=n=>String(n).replace(".",",");
    $("#ylVv",el).textContent=V+" cm³";$("#ylK",el).textContent=`m = ${f(k)} g`;$("#ylH",el).textContent=`V = ${V} cm³`;$("#ylD",el).textContent=`d = m/V = ${f(d)} g/cm³`;
    const s=10+Math.cbrt(V)*9,yuz=d<1,es=d===1,wl=60,top=yuz?wl-s*(1-d)+0:es?wl:150-s;
    $("#ylS",el).innerHTML=`${gridBg(360,160)}<rect x="150" y="${wl}" width="190" height="95" fill="#4aa3e0" opacity=".35"/><rect x="150" y="20" width="190" height="135" fill="none" stroke="var(--ink)" stroke-width="2"/>
    <rect x="${245-s/2}" y="${top}" width="${s}" height="${s}" fill="${c}" stroke="var(--ink)"/><text x="154" y="${wl-4}" font-size="11" fill="var(--muted)">su (1 g/cm³)</text>
    <rect x="20" y="70" width="110" height="14" rx="3" fill="var(--surface2)" stroke="var(--line)"/><text x="20" y="102" font-size="12" fill="var(--ink)">terazi: ${f(k)} g</text><rect x="${75-s/2}" y="${70-s}" width="${s}" height="${s}" fill="${c}" stroke="var(--ink)"/>`;
    $("#ylX",el).innerHTML=`Hacmi değiştir: kütle de değişir ama <b>yoğunluk hep ${f(d)} g/cm³</b>. Yoğunluk maddenin <b>miktarına bağlı değildir</b>, ayırt edicidir. ${es?"Suyla aynı yoğunlukta: suyun içinde askıda kalır.":yuz?`Suyun yoğunluğundan <b>küçük</b> → suda <b>yüzer</b>.`:`Suyun yoğunluğundan <b>büyük</b> → suda <b>batar</b>.`}`;
    $$("#ylM button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===m));
  }
  $$("#ylM button",el).forEach(b=>b.onclick=()=>{m=b.dataset.k;draw()});$("#ylV",el).oninput=draw;draw();
};
W.yogunlukKule=el=>{
  const S={bal:["Bal",1.4,"#d99a1a"],su:["Su",1,"#4aa3e0"],zy:["Zeytinyağı",.92,"#c9c030"],alk:["Alkol",.79,"#d77bd4"]};
  const C={uz:["Üzüm",1.1,"#6a2a7a"],plas:["Plastik boncuk",.95,"#ff7a3a"],man:["Mantar tıpa",.24,"#c49a6c"]};
  let dok=[],cis=[];
  el.innerHTML=`<div class="ctrls"><span>Dök:</span>${Object.keys(S).map(k=>`<button class="btn ghost" data-s="${k}">${S[k][0]}</button>`).join("")}</div>
  <div class="ctrls" style="margin-top:6px"><span>At:</span>${Object.keys(C).map(k=>`<button class="btn ghost" data-c="${k}">${C[k][0]}</button>`).join("")}<button class="btn ghost" id="ykR">Boşalt</button></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 220" id="ykS" role="img" aria-label="Yoğunluk kulesi"></svg></div><div class="say" id="ykX">Sıvıları istediğin sırayla dök. Bakalım hangisi nerede duracak?</div>`;
  function draw(){
    const kat=[...dok].sort((a,b)=>S[b][1]-S[a][1]);let y=200,s=gridBg(360,220),sinir={};
    kat.forEach(k=>{const h=40;y-=h;s+=`<rect x="120" y="${y}" width="120" height="${h}" fill="${S[k][2]}" opacity=".75"/><text x="248" y="${y+24}" font-size="12" fill="var(--ink)">${S[k][0]} (${String(S[k][1]).replace(".",",")})</text>`;sinir[k]=y});
    s+=`<path d="M118 20V202H242V20" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
    cis.forEach((c,i)=>{const d=C[c][1],ust=kat.filter(k=>S[k][1]>d);const cy=ust.length?sinir[ust[ust.length-1]]-4:192;
      s+=`<circle cx="${140+i*22}" cy="${cy}" r="8" fill="${C[c][2]}" stroke="var(--ink)"/>`});
    $("#ykS",el).innerHTML=s;
    if(dok.length>1)$("#ykX",el).innerHTML=`Döküş sırası: ${dok.map(k=>S[k][0]).join(" → ")}. Ama sıvılar <b>yoğunluk sırasına</b> dizildi: en yoğun <b>en altta</b>, en az yoğun <b>en üstte</b>. ${cis.length?"Cisimler kendinden daha yoğun sıvının üstünde, daha az yoğun sıvının altında durur.":""}`;
  }
  $$("[data-s]",el).forEach(b=>b.onclick=()=>{if(!dok.includes(b.dataset.s))dok.push(b.dataset.s);draw()});
  $$("[data-c]",el).forEach(b=>b.onclick=()=>{if(!cis.includes(b.dataset.c))cis.push(b.dataset.c);draw()});
  $("#ykR",el).onclick=()=>{dok=[];cis=[];$("#ykX",el).textContent="Sıvıları istediğin sırayla dök. Bakalım hangisi nerede duracak?";draw()};draw();
};

/* ===== 6. Tema · Elektriğin İletimi ve Direnç ===== */
W.iletkenTest=el=>{
  const M=[["Bakır tel",1],["Demir çivi",1],["Alüminyum folyo",1],["Kurşun kalem ucu (grafit)",1],["Madenî para",1],["Plastik cetvel",0],["Tahta kalem",0],["Silgi",0],["Cam bardak",0],["Kâğıt",0],["Tuzlu su",1],["Saf su",0]];
  let sec=null,bulunan={};
  el.innerHTML=`<div class="ctrls" style="flex-wrap:wrap">${M.map((m,i)=>`<button class="btn ghost" data-i="${i}">${m[0]}</button>`).join("")}</div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 170" id="itS" role="img" aria-label="Test devresi"></svg></div><div class="say" id="itX">Bir madde seç ve devrenin açık uçlarına bağla.</div><div class="readout" id="itR" style="margin-top:8px"></div>`;
  function draw(){
    const on=sec!==null&&M[sec][1]===1;
    $("#itS",el).innerHTML=`${gridBg(360,170)}<path d="M60 130H40V40H160M200 40H320V130H230M150 130H90" fill="none" stroke="var(--ink)" stroke-width="3"/>
    <rect x="60" y="118" width="30" height="24" fill="var(--surface2)" stroke="var(--ink)"/><text x="64" y="134" font-size="10" fill="var(--ink)">pil</text>
    <circle cx="180" cy="40" r="18" fill="${on?"#ffd84a":"var(--surface)"}" stroke="var(--ink)" stroke-width="2"/>${on?'<circle cx="180" cy="40" r="30" fill="#ffd84a" opacity=".3"/>':''}
    <circle cx="150" cy="130" r="5" fill="var(--bad)"/><circle cx="230" cy="130" r="5" fill="var(--bad)"/>
    ${sec!==null?`<rect x="150" y="122" width="80" height="16" rx="4" fill="${on?"var(--amber)":"var(--muted)"}" opacity=".85"/><text x="190" y="158" text-anchor="middle" font-size="12" fill="var(--ink)">${M[sec][0]}</text>`:'<text x="190" y="158" text-anchor="middle" font-size="12" fill="var(--muted)">açık uçlar</text>'}`;
    if(sec!==null)$("#itX",el).innerHTML=on?`Ampul <b>yandı</b>! ${M[sec][0]} elektriği <b>iletir</b> → <b>iletken</b>.`:`Ampul <b>yanmadı</b>. ${M[sec][0]} elektriği <b>iletmez</b> (çok zayıf iletir) → <b>yalıtkan</b>.`;
    $("#itR",el).innerHTML=Object.keys(bulunan).map(i=>`<span class="pill ${M[i][1]?"okp":"badp"}">${M[i][0]}: ${M[i][1]?"iletken":"yalıtkan"}</span>`).join("");
  }
  $$("[data-i]",el).forEach(b=>b.onclick=()=>{sec=+b.dataset.i;bulunan[sec]=1;draw()});draw();
};
W.direncLab=el=>{
  const T={bakir:["Bakır",1],al:["Alüminyum",1.6],demir:["Demir",5.8],nk:["Nikel-krom",64]};
  let t="nk";
  el.innerHTML=`<div class="ctrls"><span>Tel:</span><span class="seg" id="drT">${Object.keys(T).map(k=>`<button data-k="${k}">${T[k][0]}</button>`).join("")}</span></div>
  <div class="ctrls" style="margin-top:8px"><label for="drL">Uzunluk <input type="range" id="drL" min="1" max="10" value="5"><span class="pill" id="drLv"></span></label>
  <label for="drA">Kalınlık <input type="range" id="drA" min="1" max="5" value="2"><span class="pill" id="drAv"></span></label>
  <label for="drP">Pil sayısı <input type="range" id="drP" min="1" max="3" value="1"><span class="pill" id="drPv"></span></label></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 170" id="drS" role="img" aria-label="Direnç ve ampul parlaklığı"></svg></div>
  <div class="readout" style="margin-top:8px"><span class="pill" id="drR"></span><span class="pill accp" id="drB"></span></div><div class="say" id="drX"></div>`;
  function draw(){
    const L=+$("#drL",el).value,A=+$("#drA",el).value,P=+$("#drP",el).value,r=T[t][1]*L/A/40,I=P/(1+r),b=Math.min(1,I/1.2);
    $("#drLv",el).textContent=L*10+" cm";$("#drAv",el).textContent=["","çok ince","ince","orta","kalın","çok kalın"][A];$("#drPv",el).textContent=P;
    const dz=r<.1?"çok az":r<.3?"az":r<1?"orta":r<4?"çok":"çok fazla";
    $("#drR",el).textContent="Direnç: "+dz;$("#drB",el).textContent="Parlaklık: "+(b>.8?"çok parlak":b>.5?"parlak":b>.25?"sönük":b>.08?"çok sönük":"neredeyse yanmıyor");
    const w=40+L*22,zig=Array.from({length:L*3},(_,i)=>`${60+i*(w/(L*3))},${i%2?92:108}`).join(" ");
    $("#drS",el).innerHTML=`${gridBg(360,170)}<path d="M40 100V150H320V40H60V100" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
    <polyline points="40,100 60,100 ${zig} ${60+w},100" fill="none" stroke="${t==="bakir"?"#c96a2a":t==="al"?"#b9c0c8":t==="demir"?"#6b6f78":"#8a5ac2"}" stroke-width="${A*1.6}"/>
    ${Array.from({length:P},(_,i)=>`<rect x="${100+i*36}" y="138" width="30" height="24" fill="var(--surface2)" stroke="var(--ink)"/><text x="${106+i*36}" y="154" font-size="10" fill="var(--ink)">pil</text>`).join("")}
    <circle cx="300" cy="40" r="18" fill="hsl(50 100% ${30+60*b}%)" stroke="var(--ink)" stroke-width="2"/><circle cx="300" cy="40" r="${18+22*b}" fill="#ffd84a" opacity="${.35*b}"/>`;
    $("#drX",el).innerHTML=`Tel <b>uzadıkça</b> direnç artar, tel <b>kalınlaştıkça</b> direnç azalır. Telin <b>cinsi</b> de önemli: bakır az, nikel-krom çok direnç gösterir. Direnç artınca ampul <b>sönükleşir</b>; pil sayısı artınca <b>parlaklaşır</b>.`;
    $$("#drT button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===t));
  }
  $$("#drT button",el).forEach(b=>b.onclick=()=>{t=b.dataset.k;draw()});["#drL","#drA","#drP"].forEach(s=>$(s,el).oninput=draw);draw();
};
W.reosta=el=>{
  el.innerHTML=`<div class="ctrls"><label for="rsK">Sürgüyü kaydır <input type="range" id="rsK" min="0" max="100" value="30"></label></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 160" id="rsS" role="img" aria-label="Reosta"></svg></div><div class="say" id="rsX"></div>`;
  function draw(){
    const k=+$("#rsK",el).value,x=50+k*2.6,b=1-k/115;
    let coil="";for(let i=0;i<26;i++)coil+=`<line x1="${52+i*10}" y1="96" x2="${57+i*10}" y2="120" stroke="${52+i*10<x?"var(--acc)":"var(--muted)"}" stroke-width="3"/>`;
    $("#rsS",el).innerHTML=`${gridBg(360,160)}<rect x="48" y="96" width="264" height="24" rx="6" fill="none" stroke="var(--ink)"/>${coil}
    <path d="M${x} 96V70H330V30H200M160 30H30V108H48" fill="none" stroke="var(--ink)" stroke-width="2.5"/><rect x="${x-8}" y="84" width="16" height="14" fill="var(--amber)" stroke="var(--ink)"/>
    <circle cx="180" cy="30" r="16" fill="hsl(50 100% ${30+60*b}%)" stroke="var(--ink)" stroke-width="2"/><circle cx="180" cy="30" r="${16+18*b}" fill="#ffd84a" opacity="${.35*b}"/>
    <rect x="20" y="60" width="20" height="30" fill="var(--surface2)" stroke="var(--ink)"/><text x="54" y="140" font-size="11" fill="var(--acc)">akımın geçtiği tel: ${k} birim</text>`;
    $("#rsX",el).innerHTML=`Akım sürgüye kadar olan teli dolaşır. Sürgü sağa gittikçe <b>tel uzar</b>, <b>direnç artar</b>, ampul <b>sönükleşir</b>. Bu düzeneğe <b>reosta</b> (ayarlı direnç) denir. Ses düğmeleri ve ışık ayarlı lambalar bu fikirle çalışır.`;
  }
  $("#rsK",el).oninput=draw;draw();
};

/* ===== 7. Tema · Sürdürülebilir Yaşam ve Etkileşim ===== */
W.besinAgi=el=>{
  const N={ot:["Ot",40,150,1],cek:["Çekirge",110,105],tav:["Tavşan",110,180],far:["Fare",190,150],kur:["Kurbağa",200,60],ser:["Serçe",270,105],yil:["Yılan",290,170],til:["Tilki",320,230],kar:["Kartal",330,40]};
  const E=[["ot","cek"],["ot","tav"],["ot","far"],["cek","kur"],["cek","ser"],["far","yil"],["far","til"],["far","kar"],["tav","til"],["tav","kar"],["kur","yil"],["ser","kar"],["yil","kar"]];
  let yok=new Set();
  el.innerHTML=`<div class="say" style="margin-bottom:8px">Bir canlıya dokun: o tür bölgeden <b>yok olsun</b>. Kimler etkilenecek?</div><div class="svgbox"><svg viewBox="0 0 370 260" id="baS" role="img" aria-label="Besin ağı"></svg></div><div class="say" id="baX" style="margin-top:8px"></div><button class="btn ghost" id="baR" style="margin-top:8px">Baştan başla</button>`;
  function draw(){
    const aclik=new Set(),artan=new Set();let deg=true;
    while(deg){deg=false;for(const k in N){if(N[k][3]||yok.has(k)||aclik.has(k))continue;const av=E.filter(e=>e[1]===k).map(e=>e[0]);if(av.every(a=>yok.has(a)||aclik.has(a))){aclik.add(k);deg=true}}}
    for(const k in N){if(yok.has(k)||aclik.has(k))continue;const yiy=E.filter(e=>e[0]===k).map(e=>e[1]);if(yiy.some(a=>yok.has(a)||aclik.has(a)))artan.add(k)}
    let s="";E.forEach(([a,b])=>{const ax=N[a][1],ay=N[a][2],bx=N[b][1],by=N[b][2],dl=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/dl,uy=(by-ay)/dl,ka=Math.min(32/Math.abs(ux||1e-9),13/Math.abs(uy||1e-9)),kb=ka+2,x1=ax+ux*ka,y1=ay+uy*ka,x2=bx-ux*kb,y2=by-uy*kb,off=yok.has(a)||yok.has(b);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${off?"var(--line)":"var(--muted)"}" stroke-width="1.6" ${off?'stroke-dasharray="3 3"':'marker-end="url(#baOk)"'}/>`});
    for(const k in N){const [ad,x,y]=N[k],c=yok.has(k)?"var(--line)":aclik.has(k)?"var(--bad)":artan.has(k)?"var(--amber)":N[k][3]?"var(--teal)":"var(--surface2)";
      s+=`<g data-k="${k}" style="cursor:pointer"><rect x="${x-32}" y="${y-13}" width="64" height="26" rx="13" fill="${c}" stroke="var(--ink)"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" fill="var(--ink)" ${yok.has(k)?'text-decoration="line-through"':''}>${ad}</text></g>`}
    $("#baS",el).innerHTML=`<defs><marker id="baOk" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--muted)"/></marker></defs>${s}`;
    $$("#baS g",el).forEach(g=>g.onclick=()=>{const k=g.dataset.k;yok.has(k)?yok.delete(k):yok.add(k);draw()});
    $("#baX",el).innerHTML=!yok.size?"Oklar <b>besinin</b> kimden kime gittiğini gösterir. Ot bir <b>üreticidir</b>.":`<span class="pill badp">besinsiz kalır: ${[...aclik].map(k=>N[k][0]).join(", ")||"yok"}</span> <span class="pill">sayısı artabilir: ${[...artan].map(k=>N[k][0]).join(", ")||"yok"}</span><br>Bir türün yok olması zinciri etkiler. Ne kadar çok tür varsa canlılar o kadar çok <b>alternatif besin</b> bulur. Bu yüzden <b>biyoçeşitlilik</b> ekosistemi dengede tutar.`;
  }
  $("#baR",el).onclick=()=>{yok=new Set();draw()};draw();
};
W.yakitSec=el=>{
  const Y=[["Odun",4,3,5,5],["Kömür",5,5,5,1],["Fuel-oil",4,4,3,1],["Doğal gaz",2,3,1,1],["Güneş enerjisi",1,1,1,1]];
  const B=["Hava kirliliği","Sera gazı (CO₂)","İs, kül, kurum","Ormana etkisi"];
  let y=1,yal=false;
  el.innerHTML=`<div class="ctrls"><span class="seg" id="ysY">${Y.map((v,i)=>`<button data-i="${i}">${v[0]}</button>`).join("")}</span></div>
  <div class="ctrls" style="margin-top:8px"><label><input type="checkbox" id="ysI"> Evi yalıt, doğru yak, bacayı temizle</label></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 170" id="ysS" role="img" aria-label="Yakıt karşılaştırma"></svg></div><div class="say" id="ysX"></div>`;
  function draw(){
    const v=Y[y];let s=gridBg(360,170);
    B.forEach((b,i)=>{let d=v[i+1];if(yal&&i<3)d=Math.max(1,d-1);const w=d*34;s+=`<text x="4" y="${30+i*36}" font-size="11" fill="var(--ink)">${b}</text><rect x="120" y="${18+i*36}" width="${w}" height="16" rx="4" fill="${d>=4?"var(--bad)":d>=3?"var(--amber)":"var(--teal)"}"/><text x="${126+w}" y="${31+i*36}" font-size="11" fill="var(--muted)">${["","çok az","az","orta","çok","çok fazla"][d]}</text>`});
    s+=`<text x="120" y="162" font-size="10" fill="var(--muted)">Yaklaşık karşılaştırma (ders amaçlı)</text>`;
    $("#ysS",el).innerHTML=s;
    const not={0:"Odun için ağaç kesilir; ormanlar azalır, toprak <b>erozyona</b> açık kalır.",1:"Kalitesiz kömür kışın şehirlerde <b>hava kirliliğinin</b> başlıca nedenlerindendir.",2:"Fuel-oil yanarken zararlı gazlar ve is çıkar.",3:"Doğal gaz daha temiz yanar ama yine de CO₂ salar ve fosil yakıttır, tükenebilir.",4:"Güneş enerjisi yenilenebilir; ısınırken hava kirliliği oluşturmaz."}[y];
    $("#ysX",el).innerHTML=`${not} ${yal?"<b>Yalıtım</b> daha az yakıt demektir: kirlilik ve harcama birlikte azalır.":""} Soba ve şofbenlerde iyi yanmama <b>karbonmonoksit</b> zehirlenmesine yol açabilir; baca kontrolü hayat kurtarır.`;
    $$("#ysY button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.i===y));
  }
  $$("#ysY button",el).forEach(b=>b.onclick=()=>{y=+b.dataset.i;draw()});$("#ysI",el).onchange=e=>{yal=e.target.checked;draw()};draw();
};
