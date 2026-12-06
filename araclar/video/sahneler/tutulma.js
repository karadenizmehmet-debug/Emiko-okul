/* Fen 6 · 1. Tema · Güneş ve Ay tutulması */
meta({etiket:"Fen Bilimleri · Güneş Sistemi ve Tutulmalar",renk:"#c8661a",baslik:"Güneş ve Ay Tutulması"});
const GUNES=(x,y,r=70)=>`<circle cx="${x}" cy="${y}" r="${r+18}" fill="#ffd84a" opacity=".3"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc21a"/>`;
const DUNYA=(x,y,r=42)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3a8ee6"/><path d="M${x-20} ${y-18}q14 -8 22 4t-6 16q-14 4 -16 -8z" fill="#4caf50"/>`;
const AY=(x,y,r=16,c="#d9d9d9")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const GECE=`<rect x="0" y="0" width="1280" height="455" rx="0" fill="#0f1a33"/>`;

sahne({anim:2.5,baslik:" ",yazi:"Bazen gündüz ortalık birden kararır, bazen de dolunay kızıla boyanır. Bunlar <b>tutulma</b> olaylarıdır. Hepsi Güneş, Dünya ve Ay'ın <b>sıralanmasıyla</b> ilgilidir.",
 ciz:t=>svg(`${yaz(640,150,"Tutulmalar",{fs:84,fw:800,c:"#c8661a",st:op(t,0,1)})}<g style="${op(t,.8,1.2)}">${GUNES(420,320,60)}${AY(640,320,22)}${DUNYA(860,320,40)}</g>`)});

sahne({anim:4,yazi:"Güneş ışık kaynağıdır. Dünya ve Ay ise ışık kaynağı değildir; Güneş'ten gelen ışığı yansıtırlar ve arkalarında bir <b>gölge</b> oluşur.",
 ciz:t=>svg(`${GECE}${GUNES(180,235)}<polygon points="700,190 1280,${lerp(190,110,p(t,1,2))} 1280,${lerp(280,360,0)} 700,280" fill="#000" style="opacity:${p(t,1,2)*.7}"/>
 ${DUNYA(700,235,45)}${yaz(700,330,"Dünya",{fs:26,c:"#fff"})}${yaz(1060,130,"gölge",{fs:30,c:"#9aa9c6",st:op(t,2.2)})}
 ${[0,1,2,3,4].map(i=>`<line x1="260" y1="${200+i*18}" x2="${lerp(260,650,p(t,.3,1))}" y2="${200+i*18}" stroke="#ffd84a" stroke-width="3" style="opacity:.7"/>`).join("")}`)});

sahne({anim:7,baslik:"Güneş tutulması",yazi:"<b>Ay, Güneş ile Dünya'nın arasına</b> girer. Ay'ın gölgesi Dünya'ya düşer ve Güneş Dünya'dan bakınca kısmen ya da tamamen görünmez olur. Sıralama: <b>Güneş – Ay – Dünya</b>.",
 ciz:t=>{const k=p(t,.5,3.5),ay=lerp(560,700,k),aY=lerp(130,235,k);
  return svg(`${GECE}${GUNES(160,235)}${AY(ay,aY,22,"#9a9a9a")}<polygon points="${ay},${aY-22} 1000,${aY-6} 1000,${aY+6} ${ay},${aY+22}" fill="#000" style="opacity:${k*.6}"/>
  ${DUNYA(1000,235,55)}<circle cx="955" cy="235" r="${10*k}" fill="#000" style="opacity:.8"/>
  ${yaz(160,350,"Güneş",{fs:28,c:"#ffd84a"})}${yaz(ay,aY+60,"Ay",{fs:28,c:"#ddd"})}${yaz(1000,330,"Dünya",{fs:28,c:"#8ec5ff"})}
  <g style="${op(t,4.5)}">${yaz(640,430,"Güneş – Ay – Dünya · yeni ay evresinde · gündüz",{fs:30,fw:700,c:"#ffd84a"})}</g>`)}});

sahne({anim:5,yazi:"Dünya'dan bakan biri Güneş'in önünden kara bir diskin geçtiğini görür. Gündüz kısa bir süre kararır. Güneş tutulmasına <b>asla çıplak gözle bakılmaz</b>; özel gözlük gerekir.",
 ciz:t=>{const k=p(t,.4,3.2),x=lerp(420,640,k);
  return svg(`<rect x="0" y="0" width="1280" height="455" fill="rgb(${Math.round(lerp(142,30,k))},${Math.round(lerp(209,40,k))},${Math.round(lerp(242,70,k))})"/>
  <circle cx="640" cy="200" r="${100+40*k}" fill="#fff6c8" style="opacity:${k*.5}"/><circle cx="640" cy="200" r="100" fill="#ffc21a"/><circle cx="${x}" cy="200" r="102" fill="#141414"/>
  ${yaz(640,400,"🕶️ Özel gözlük olmadan bakma!",{fs:32,fw:700,c:"#fff",st:op(t,3.6)})}`)}});

sahne({anim:7,baslik:"Ay tutulması",yazi:"<b>Dünya, Güneş ile Ay'ın arasına</b> girer. Dünya'nın gölgesi Ay'ın üzerine düşer. Ay kaybolmaz; bakır kırmızısı bir renge bürünür. Sıralama: <b>Güneş – Dünya – Ay</b>.",
 ciz:t=>{const k=p(t,.5,3.5),ax=lerp(1150,1000,k),ay=lerp(120,235,k),kizil=p(t,3.2,1.5);
  return svg(`${GECE}${GUNES(160,235)}<polygon points="640,180 1280,200 1280,270 640,290" fill="#000" style="opacity:.55"/>${DUNYA(640,235,55)}
  ${AY(ax,ay,30,`rgb(${Math.round(lerp(220,190,kizil))},${Math.round(lerp(220,80,kizil))},${Math.round(lerp(220,50,kizil))})`)}
  ${yaz(160,350,"Güneş",{fs:28,c:"#ffd84a"})}${yaz(640,330,"Dünya",{fs:28,c:"#8ec5ff"})}${yaz(ax,ay+70,"Ay",{fs:28,c:"#ddd"})}
  <g style="${op(t,4.5)}">${yaz(640,430,"Güneş – Dünya – Ay · dolunay evresinde · gece",{fs:30,fw:700,c:"#ffb38a"})}</g>`)}});

sahne({anim:5,baslik:"Karşılaştır",yazi:"Güneş tutulması <b>yeni ay</b> evresinde ve <b>gündüz</b>; Ay tutulması <b>dolunay</b> evresinde ve <b>gece</b> olur. Arada kalan cisim, gölgeyi oluşturan cisimdir.",
 ciz:t=>{const r=[["Sıralama","Güneş – Ay – Dünya","Güneş – Dünya – Ay"],["Arada kalan","Ay","Dünya"],["Ay evresi","yeni ay","dolunay"],["Ne zaman?","gündüz","gece"],["Gölge kimin?","Ay'ın gölgesi Dünya'ya","Dünya'nın gölgesi Ay'a"]];
  let g=`${yaz(600,50,"Güneş tutulması",{fs:30,fw:800,c:"#c8661a"})}${yaz(960,50,"Ay tutulması",{fs:30,fw:800,c:"#c2411a"})}`;
  r.forEach((x,i)=>{const y=110+i*66;g+=`<g style="${op(t,.4+i*.7)}">${kutu(150,y-40,1000,56,{r:12})}${yaz(175,y-3,x[0],{a:"start",fs:24})}${yaz(600,y-3,x[1],{fs:23})}${yaz(960,y-3,x[2],{fs:23})}</g>`});return svg(g)}});

sahne({anim:3,yazi:"Dikkat! Her yeni ayda Güneş tutulması, her dolunayda Ay tutulması <b>olmaz</b>. Çünkü Ay'ın yörüngesi biraz eğiktir; üçünün tam aynı hizaya gelmesi gerekir.",
 ciz:t=>svg(`${kutu(240,40,800,340,{r:30,s:"#c23a3a",sw:4,f:"#fff5f5",st:op(t,0)})}${yaz(640,120,"⚠️ TUZAK",{fs:46,fw:800,c:"#c23a3a",st:op(t,.3)})}${yaz(640,230,"☀️ 🌑 🌍",{fs:80,st:op(t,.9)})}${yaz(640,330,"Tam hizalanma gerekir!",{fs:32,fw:700,c:"#c23a3a",st:op(t,1.8)})}`)});
