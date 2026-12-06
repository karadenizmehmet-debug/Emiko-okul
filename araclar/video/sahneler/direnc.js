/* Fen 6 · 6. Tema · Elektriğin iletimi ve direnç */
meta({etiket:"Fen Bilimleri · Elektriğin İletimi ve Direnç",renk:"#c8661a",baslik:"Direnç"});
const AMPUL=(x,y,b)=>`<circle cx="${x}" cy="${y}" r="${28+40*b}" fill="#ffd84a" style="opacity:${.45*b*b}"/><circle cx="${x}" cy="${y}" r="30" fill="hsl(50 100% ${22+46*b}%)" stroke="#1b2a4a" stroke-width="3"/><rect x="${x-12}" y="${y+28}" width="24" height="16" fill="#9aa0b0"/>`;
const AKIS=(t,y,x1,x2,hiz,n=8,c="#f0b400")=>{let g="";for(let i=0;i<n;i++){const f=((t*hiz+i/n)%1);g+=`<circle cx="${lerp(x1,x2,f)}" cy="${y}" r="7" fill="${c}"/>`}return g};

sahne({anim:2.5,baslik:" ",yazi:"Kablonun içinde <b>bakır</b>, dışında <b>plastik</b> vardır. Bakır elektriği iletir (<b>iletken</b>); plastik iletmez (<b>yalıtkan</b>) ve bizi elektrik çarpmasından korur.",
 ciz:t=>svg(`${yaz(640,130,"İletken ve Direnç",{fs:80,fw:800,c:"#c8661a",st:op(t,0,1)})}<g style="${op(t,.8,1)}"><rect x="300" y="250" width="680" height="70" rx="35" fill="#e0e0e0" stroke="#8a8a8a" stroke-width="3"/><rect x="300" y="272" width="760" height="26" rx="13" fill="#c96a2a"/>${yaz(560,370,"plastik: yalıtkan",{fs:28})}${yaz(1000,240,"bakır: iletken",{fs:28,c:"#c96a2a"})}</g>`)});

sahne({anim:4,baslik:"Direnç nedir?",yazi:"Elektrik akımı maddenin içinden geçerken bir <b>zorlukla</b> karşılaşır. Buna <b>direnç</b> denir. Kalabalık bir koridordan geçmeyi düşün: ne kadar kalabalıksa geçmek o kadar zordur.",
 ciz:t=>{let k="";for(let i=0;i<22;i++)k+=`<text x="${380+(i*53)%520}" y="${150+((i*37)%180)}" font-size="40" style="opacity:${p(t,.8+i*.04)}">🧍</text>`;
  return svg(`${kutu(340,90,600,260,{r:20,f:"#eef3f9"})}${k}${yaz(lerp(250,400,(t%3)/3),240,"🏃",{fs:60})}${yaz(640,400,"Kalabalık koridor = büyük direnç",{fs:32,fw:700,c:"#c8661a",st:op(t,2.4)})}`)}});

sahne({anim:8,baslik:"1 · Uzunluk",yazi:"Tel <b>uzadıkça</b> direnç <b>artar</b>. Akım daha uzun yol gider, daha çok zorlanır. Ampul <b>sönükleşir</b>.",
 ciz:t=>{const L=p(t,1.5,3);const b=lerp(1,.35,L);
  return svg(`<path d="M150 300V160H${lerp(450,800,L)}" fill="none" stroke="#8a5ac2" stroke-width="6"/><path d="M${lerp(450,800,L)} 160H1000V300H150" fill="none" stroke="#1b2a4a" stroke-width="5"/>
  ${AKIS(t,160,150,lerp(450,800,L),lerp(.6,.3,L),8)}${AMPUL(1000,230,b)}${kutu(130,290,60,40,{r:6})}${yaz(160,317,"pil",{fs:18})}
  ${yaz(lerp(300,475,L),130,"tel: "+(L<.5?"kısa":"uzun"),{fs:28,c:"#8a5ac2"})}${yaz(640,410,"Uzun tel → çok direnç → sönük ampul",{fs:32,fw:700,c:"#c8661a",st:op(t,5)})}`)}});

sahne({anim:8,baslik:"2 · Kalınlık (kesit alanı)",yazi:"Tel <b>kalınlaştıkça</b> direnç <b>azalır</b>. Geniş bir koridor gibi: aynı anda daha çok yük geçer. Ampul <b>parlaklaşır</b>.",
 ciz:t=>{const K=p(t,1.5,3);const b=lerp(.4,1,K);
  return svg(`<path d="M150 300V160H1000V300H150" fill="none" stroke="#1b2a4a" stroke-width="5"/><line x1="300" y1="160" x2="800" y2="160" stroke="#8a5ac2" stroke-width="${lerp(5,30,K)}"/>
  ${AKIS(t,160,150,1000,lerp(.3,.6,K),Math.round(lerp(6,14,K)))}${AMPUL(1000,230,b)}${kutu(130,290,60,40,{r:6})}${yaz(160,317,"pil",{fs:18})}
  ${yaz(550,120,"tel: "+(K<.5?"ince":"kalın"),{fs:28,c:"#8a5ac2"})}${yaz(640,410,"Kalın tel → az direnç → parlak ampul",{fs:32,fw:700,c:"#c8661a",st:op(t,5)})}`)}});

sahne({anim:5,baslik:"3 · Telin cinsi",yazi:"Aynı uzunluk ve kalınlıktaki teller bile farklı direnç gösterir. <b>Bakır</b> az, <b>nikel-krom</b> çok direnç gösterir. Ütü ve ısıtıcılarda nikel-krom tel kullanılır; tel ısınır.",
 ciz:t=>{const m=[["Bakır","#c96a2a",1,"ev kabloları"],["Demir","#6b6f78",.6,""],["Nikel-krom","#8a5ac2",.2,"ütü, ısıtıcı"]];
  return svg(m.map((x,i)=>{const X=230+i*410;return `<g style="${op(t,i*1.1)}"><line x1="${X-120}" y1="150" x2="${X+60}" y2="150" stroke="${x[1]}" stroke-width="12"/>${AMPUL(X+110,150,x[2])}${yaz(X,250,x[0],{fs:32,fw:800,c:x[1]})}${yaz(X,295,x[3],{fs:24,fw:400})}</g>`}).join("")+yaz(640,400,"Direnç: bakır < demir < nikel-krom",{fs:32,fw:700,c:"#c8661a",st:op(t,3.6)}))}});

sahne({anim:7,baslik:"Reosta",yazi:"Sürgüyü kaydırarak akımın geçtiği telin <b>uzunluğunu</b> değiştiren araca <b>reosta</b> denir. Sürgü telin uzun kısmına gidince direnç artar, ampul sönükleşir. Işık ayarlı lambalar böyle çalışır.",
 ciz:t=>{const s=.5+.45*Math.sin(t*.9-1.2);const x=300+s*560,b=lerp(1,.25,s);let c="";for(let i=0;i<28;i++)c+=`<line x1="${300+i*20}" y1="220" x2="${308+i*20}" y2="270" stroke="${300+i*20<x?"#c8661a":"#9aa0b0"}" stroke-width="4"/>`;
  return svg(`${kutu(290,215,580,60,{r:10,f:"none",s:"#1b2a4a"})}${c}<path d="M${x} 215V150H1000V280M290 245H180V380H1000V330" fill="none" stroke="#1b2a4a" stroke-width="4"/><rect x="${x-14}" y="190" width="28" height="30" fill="#f0b400" stroke="#1b2a4a" stroke-width="2"/>${AMPUL(1000,300,b)}${yaz(x,140,"sürgü",{fs:24})}`)}});

sahne({anim:4,baslik:"Özet",yazi:"Direnç; telin <b>uzunluğu</b> artınca artar, <b>kalınlığı</b> artınca azalır ve telin <b>cinsine</b> bağlıdır. Direnç arttıkça ampul <b>sönükleşir</b>.",
 ciz:t=>{const m=[["📏","Uzun → çok direnç"],["🟣","Kalın → az direnç"],["🧪","Cinsi önemli"],["💡","Direnç ↑ ışık ↓"]];
  return svg(m.map((x,i)=>{const X=190+i*300;return `<g style="${op(t,i*.8)}">${kutu(X-135,60,270,260,{r:24,s:"#c8661a",sw:3})}${yaz(X,190,x[0],{fs:80})}${yaz(X,280,x[1],{fs:22,fw:700})}</g>`}).join(""))}});
