/* Fen 6 · 5. Tema · Yoğunluk ve suyun sıra dışı hâli */
meta({etiket:"Fen Bilimleri · Maddenin Ayırt Edici Özellikleri",renk:"#c8661a",baslik:"Yoğunluk"});
const TANE=(x0,y0,n,ar,c,k=1)=>{let g="";let i=0;for(let r=0;r<n;r++)for(let s=0;s<n;s++){g+=`<circle cx="${x0+s*ar}" cy="${y0+r*ar}" r="9" fill="${c}" style="opacity:${kl(k*n*n-i)}"/>`;i++}return g};

sahne({anim:2.5,baslik:" ",yazi:"Bir kilo pamuk mu ağırdır, bir kilo demir mi? İkisi de <b>1 kg</b>! Ama pamuk koca bir çuval doldurur, demir avucuna sığar. Aradaki fark <b>yoğunluktur</b>.",
 ciz:t=>svg(`${yaz(640,140,"Yoğunluk",{fs:84,fw:800,c:"#c8661a",st:op(t,0,1)})}<g style="${op(t,.8,1)}">${yaz(420,320,"☁️",{fs:150})}${yaz(420,410,"1 kg pamuk",{fs:28})}${yaz(860,320,"🔩",{fs:80})}${yaz(860,410,"1 kg demir",{fs:28})}</g>`)});

sahne({anim:5,yazi:"Aynı büyüklükteki iki kutu düşün. Birinde tanecikler <b>seyrek</b>, diğerinde <b>sıkışık</b>. Birim hacimdeki madde miktarına <b>yoğunluk</b> denir. Sıkışık olan daha yoğundur.",
 ciz:t=>svg(`${kutu(230,40,300,300,{r:12})}${kutu(750,40,300,300,{r:12})}${TANE(285,95,4,63,"#8ec5ff",p(t,.3,1.6))}${TANE(775,65,8,36,"#6b6f78",p(t,1.8,2))}
 ${yaz(380,390,"az madde → az yoğun",{fs:28,st:op(t,1.6)})}${yaz(900,390,"çok madde → çok yoğun",{fs:28,st:op(t,3.6)})}`)});

sahne({anim:5,baslik:"Yoğunluğu hesapla",yazi:"Yoğunluk, <b>kütlenin hacme bölünmesiyle</b> bulunur: <b>d = m ÷ V</b>. Birimi <b>g/cm³</b>'tür. Örnek: 54 g kütleli, 20 cm³ hacimli maddenin yoğunluğu 54 ÷ 20 = <b>2,7 g/cm³</b>.",
 ciz:t=>svg(`${yaz(640,120,"d = m ÷ V",{fs:90,fw:800,c:"#c8661a",st:op(t,0)})}
 <g style="${op(t,1)}">${yaz(330,240,"d: yoğunluk",{fs:30})}${yaz(640,240,"m: kütle (g)",{fs:30})}${yaz(950,240,"V: hacim (cm³)",{fs:30})}</g>
 ${yaz(640,350,"54 g ÷ 20 cm³ = 2,7 g/cm³",{fs:44,fw:800,c:"#2563c9",st:op(t,2.5)})}${yaz(640,410,"(alüminyum)",{fs:26,fw:400,st:op(t,3.4)})}`)});

sahne({anim:6,baslik:"Miktar değişirse?",yazi:"Bir demir parçasını büyütsek kütle de hacim de <b>aynı oranda</b> artar. Yoğunluk <b>değişmez</b>: hep 7,9 g/cm³. Bu yüzden yoğunluk maddeyi tanıtan <b>ayırt edici</b> bir özelliktir.",
 ciz:t=>{const r=[["10 cm³","79 g"],["20 cm³","158 g"],["40 cm³","316 g"]];
  return svg(r.map((x,i)=>{const X=250+i*390,s=50+i*30;return `<g style="${op(t,i*1.3)}"><rect x="${X-s/2}" y="${170-s/2}" width="${s}" height="${s}" fill="#6b6f78" stroke="#1b2a4a" stroke-width="3"/>${yaz(X,270,x[0]+" · "+x[1],{fs:28})}${yaz(X,320,"d = 7,9",{fs:32,fw:800,c:"#c8661a"})}</g>`}).join("")+yaz(640,410,"Miktar değişti, yoğunluk aynı!",{fs:34,fw:800,c:"#1d8a4b",st:op(t,4.2)}))}});

sahne({anim:7,baslik:"Yüzer mi, batar mı?",yazi:"Bir cisim sudan <b>daha az yoğunsa yüzer</b>, sudan <b>daha yoğunsa batar</b>. Kocaman bir kütük yüzer ama küçücük bir çivi batar; çünkü önemli olan <b>kütle değil, yoğunluktur</b>.",
 ciz:t=>{const k=p(t,1,2.5);
  return svg(`<rect x="200" y="160" width="880" height="270" fill="#4aa3e0" style="opacity:.35"/><path d="M200 60V430H1080V60" fill="none" stroke="#1b2a4a" stroke-width="4"/>
  <rect x="${300}" y="${lerp(60,135,k)}" width="260" height="70" rx="20" fill="#b07a3e" stroke="#6b4420" stroke-width="3"/>${yaz(430,lerp(50,115,k),"kütük 0,5",{fs:24,st:op(t,0)})}
  <rect x="820" y="${lerp(60,390,p(t,1.6,2.5))}" width="16" height="40" fill="#6b6f78" stroke="#1b2a4a" stroke-width="2"/>${yaz(828,lerp(50,380,p(t,1.6,2.5)),"çivi 7,9",{fs:24})}
  ${yaz(640,200,"su: 1 g/cm³",{fs:26,c:"#2563c9",st:op(t,.4)})}`)}});

sahne({anim:7,baslik:"Suyun sıra dışı hâli",yazi:"Çoğu madde donunca büzülür. Su ise <b>donunca genleşir</b>; tanecikleri aralıklı bir düzen kurar. Kütle aynı, hacim büyük → buzun yoğunluğu (0,92) sudan (1) <b>küçüktür</b>. Bu yüzden <b>buz yüzer</b>.",
 ciz:t=>{const k=p(t,.6,3);let g="";
  for(let i=0;i<12;i++){const s=i%4,r=Math.floor(i/4);const xs=330+s*lerp(48,64,k),ys=170+r*lerp(48,64,k);g+=`<circle cx="${xs+(1-k)*Math.sin(i*3+t*4)*6}" cy="${ys}" r="15" fill="${k>.5?"#bfe6ff":"#4aa3e0"}" stroke="#2563c9" stroke-width="2"/>`}
  return svg(g+`${yaz(430,110,k<.5?"sıvı su":"buz",{fs:32,fw:700})}<g style="${op(t,4)}"><rect x="760" y="230" width="360" height="170" fill="#4aa3e0" style="opacity:.35"/><rect x="860" y="${200}" width="150" height="60" rx="10" fill="#e6f6ff" stroke="#2563c9" stroke-width="3"/>${yaz(940,180,"buz yüzer",{fs:30,c:"#2563c9"})}</g>`)}});

sahne({anim:5,yazi:"Bu özellik canlılar için hayati önem taşır. Göller kışın <b>üstten</b> donar; yüzeydeki buz alttaki suyu bir yorgan gibi örter. Dipteki su donmaz, <b>balıklar yaşamaya devam eder</b>.",
 ciz:t=>svg(`<rect x="160" y="60" width="960" height="40" fill="#e6f6ff" stroke="#8ec5ff" stroke-width="3" style="${op(t,.3)}"/>${yaz(640,90,"BUZ",{fs:28,fw:800,c:"#2563c9",st:op(t,.3)})}
 <rect x="160" y="100" width="960" height="320" fill="#4aa3e0" style="opacity:.45"/>${yaz(640,200,"su (donmadı)",{fs:30,c:"#fff",st:op(t,1.2)})}
 ${yaz(lerp(300,900,p(t,1.8,3)),320,"🐟",{fs:70})}${yaz(lerp(1000,500,p(t,2.2,3)),370,"🐠",{fs:60})}`)});

sahne({anim:4,baslik:"Özet",yazi:"<b>d = m ÷ V</b>, birimi g/cm³. Yoğunluk miktara bağlı değildir, <b>ayırt edicidir</b>. Az yoğun yüzer, çok yoğun batar. Su donunca genleşir, <b>buz yüzer</b>.",
 ciz:t=>{const m=[["➗","d = m ÷ V"],["🔍","Ayırt edici"],["🛟","Az yoğun yüzer"],["🧊","Buz yüzer"]];
  return svg(m.map((x,i)=>{const X=190+i*300;return `<g style="${op(t,i*.8)}">${kutu(X-130,60,260,260,{r:24,s:"#c8661a",sw:3})}${yaz(X,190,x[0],{fs:80})}${yaz(X,280,x[1],{fs:24,fw:700})}</g>`}).join(""))}});
