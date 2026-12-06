/* Fen 6 · 3. Tema · Çiçekli bitkilerde üreme: tozlaşma, döllenme, meyve ve tohum */
meta({etiket:"Fen Bilimleri · Canlılarda Üreme",renk:"#c8661a",baslik:"Çiçekten Meyveye"});
const CICEK=(x,y,s=1,o={})=>{const tac=o.tac??1,dus=o.dus??0;let g="";
 for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;g+=`<ellipse cx="${x+Math.cos(a)*70*s}" cy="${y+Math.sin(a)*70*s+dus*200*(i%2?1:.7)}" rx="${42*s}" ry="${60*s}" transform="rotate(${a*180/Math.PI+90} ${x+Math.cos(a)*70*s} ${y+Math.sin(a)*70*s+dus*200*(i%2?1:.7)})" fill="#f7a1c4" stroke="#c2417a" stroke-width="3" style="opacity:${tac}"/>`}
 return g};
const DISI=(x,y,s=1,c="#7cc47f")=>`<path d="M${x-30*s} ${y+60*s}q-12 -50 30 -60q42 10 30 60z" fill="${c}" stroke="#2e7d4f" stroke-width="3"/><rect x="${x-6*s}" y="${y-70*s}" width="${12*s}" height="${66*s}" fill="#7cc47f" stroke="#2e7d4f" stroke-width="3"/><ellipse cx="${x}" cy="${y-74*s}" rx="${20*s}" ry="${9*s}" fill="#4caf50" stroke="#2e7d4f" stroke-width="3"/>`;
const ERKEK=(x,y,s=1)=>`<line x1="${x}" y1="${y+50*s}" x2="${x}" y2="${y-30*s}" stroke="#b78a2a" stroke-width="${5*s}"/><ellipse cx="${x}" cy="${y-40*s}" rx="${12*s}" ry="${18*s}" fill="#f2c41a" stroke="#b78a2a" stroke-width="3"/>`;

sahne({anim:2.5,baslik:" ",yazi:"Elma, kiraz, fasulye gibi <b>çiçekli bitkiler</b> tohumla, yani <b>eşeyli</b> ürer. Bu yolculuk çiçekte başlar ve meyveyle tohumda biter.",
 ciz:t=>svg(`${yaz(640,140,"Çiçekten Meyveye",{fs:80,fw:800,c:"#c8661a",st:op(t,0,1)})}
 ${yaz(640,300,"🌸  →  🐝  →  🍎  →  🌱",{fs:80,st:op(t,.8,1.2)})}`)});

sahne({anim:5,baslik:"Çiçeğin üreme organları",yazi:"<b>Erkek organın</b> başçığında <b>çiçek tozları</b> üretilir. <b>Dişi organ</b>; tepecik, dişicik borusu ve <b>yumurtalıktan</b> oluşur. Yumurtalıkta yumurta hücresi bulunur.",
 ciz:t=>svg(`<g style="${op(t,0)}">${CICEK(640,230,1.5,{tac:.35})}</g>
 <g style="${op(t,.8)}">${DISI(640,260,1.6)}</g>
 <g style="${op(t,1.6)}">${ERKEK(540,250,1.6)}${ERKEK(740,250,1.6)}</g>
 <g style="${op(t,2.4)}">${ok(340,150,505,180,1,{c:"#b78a2a",w:4})}${yaz(300,140,"Erkek organ",{fs:28,c:"#b78a2a"})}${yaz(300,174,"(çiçek tozu üretir)",{fs:22,fw:400})}</g>
 <g style="${op(t,3.2)}">${ok(940,120,680,140,1,{c:"#2e7d4f",w:4})}${yaz(950,128,"Tepecik",{fs:28,c:"#2e7d4f",a:"start"})}${ok(940,330,690,330,1,{c:"#2e7d4f",w:4})}${yaz(950,340,"Yumurtalık",{fs:28,c:"#2e7d4f",a:"start"})}</g>`)});

sahne({anim:6,baslik:"1 · Tozlaşma",yazi:"Çiçek tozunun erkek organdan dişi organın <b>tepeciğine</b> taşınmasına <b>tozlaşma</b> denir. Tozları <b>arı, kelebek, rüzgâr, su</b> ya da <b>insan</b> taşıyabilir.",
 ciz:t=>{const k=p(t,.6,3.6),bx=lerp(1100,660,k),by=lerp(120,150,k)+Math.sin(t*6)*18;let tz="";
  for(let i=0;i<8;i++){const kk=p(t,2.6+i*.12,1.2);tz+=`<circle cx="${lerp(bx-10+(i%4)*6,640+(i%3-1)*10,kk)}" cy="${lerp(by+10+(i%2)*6,150,kk)}" r="5" fill="#f2c41a" stroke="#b78a2a"/>`}
  return svg(`${CICEK(640,230,1.5,{tac:.35})}${DISI(640,260,1.6)}${ERKEK(540,250,1.6)}${ERKEK(740,250,1.6)}${yaz(bx,by,"🐝",{fs:70})}${tz}
  ${yaz(640,430,"Tozlaşma = TAŞINMA",{fs:38,fw:800,c:"#c8661a",st:op(t,4.4)})}`)}});

sahne({anim:6,baslik:"2 · Döllenme",yazi:"Tepeciğe konan çiçek tozu, dişicik borusundan aşağı inerek <b>yumurtalığa</b> ulaşır. Erkek üreme hücresi yumurta hücresiyle birleşir: buna <b>döllenme</b> denir.",
 ciz:t=>{const k=p(t,.6,3.6),y=lerp(140,330,k);const pat=p(t,4.2,.8);
  return svg(`${DISI(640,260,1.6)}<circle cx="640" cy="${y}" r="9" fill="#f2c41a" stroke="#b78a2a" stroke-width="2"/>
  <circle cx="640" cy="335" r="${16+pat*10}" fill="#ffd9c2" stroke="#e08a5a" stroke-width="3"/>
  <circle cx="640" cy="335" r="${40+pat*25}" fill="none" stroke="#f0b400" stroke-width="${6*pat}" style="opacity:${pat*(1-p(t,5.2,.8))}"/>
  ${yaz(900,250,"Döllenme = BİRLEŞME",{fs:36,fw:800,c:"#c8661a",st:op(t,4.6)})}`)}});

sahne({anim:7,baslik:"3 · Meyve ve tohum",yazi:"Döllenmeden sonra taç yapraklar dökülür. <b>Yumurtalık büyüyerek meyveye</b>, içindeki <b>yumurta da tohuma</b> dönüşür.",
 ciz:t=>{const d=p(t,.5,2),m=p(t,2.4,3);
  return svg(`<g style="opacity:${1-d}">${CICEK(500,230,1.5,{dus:d})}</g>
  <circle cx="500" cy="${lerp(320,250,m)}" r="${lerp(45,130,m)}" fill="rgb(${Math.round(lerp(124,220,m))},${Math.round(lerp(196,60,m))},${Math.round(lerp(127,50,m))})" stroke="#8a2a20" stroke-width="3"/>
  <ellipse cx="480" cy="${lerp(320,250,m)}" rx="${lerp(10,18,m)}" ry="${lerp(14,26,m)}" fill="#5a3a1a" style="opacity:${m}"/><ellipse cx="525" cy="${lerp(320,260,m)}" rx="${lerp(10,18,m)}" ry="${lerp(14,26,m)}" fill="#5a3a1a" style="opacity:${m}"/>
  <g style="${op(t,5)}">${yaz(940,170,"Yumurtalık → MEYVE",{fs:36,fw:800,c:"#c2411a"})}${yaz(940,250,"Yumurta → TOHUM",{fs:36,fw:800,c:"#5a3a1a"})}</g>`)}});

sahne({anim:3,yazi:"Dikkat! <b>Tozlaşma</b> taşınmadır, <b>döllenme</b> birleşmedir. Önce tozlaşma olur, sonra döllenme. Meyveyi <b>yumurtalık</b> oluşturur, tohumu değil.",
 ciz:t=>svg(`${kutu(200,40,880,340,{r:30,s:"#c23a3a",sw:4,f:"#fff5f5",st:op(t,0)})}
 ${yaz(640,120,"⚠️ TUZAK",{fs:46,fw:800,c:"#c23a3a",st:op(t,.3)})}
 ${yaz(640,210,"Tozlaşma (taşınma) → Döllenme (birleşme)",{fs:34,fw:700,st:op(t,.9)})}
 ${yaz(640,300,"Yumurtalık = meyve · Yumurta = tohum",{fs:34,fw:700,c:"#1d8a4b",st:op(t,1.8)})}`)});

sahne({anim:6,baslik:"4 · Çimlenme",yazi:"Tohum uygun koşullarda <b>çimlenir</b>: <b>su</b>, <b>uygun sıcaklık</b> ve <b>oksijen</b> gerekir. Çimlenme için ışık gerekmez; ama fide büyürken ışığa ihtiyaç duyar.",
 ciz:t=>{const k=p(t,.8,4);
  return svg(`<rect x="0" y="330" width="1280" height="140" fill="#8a6a2f" style="opacity:.5"/>
  <ellipse cx="640" cy="350" rx="30" ry="20" fill="#5a3a1a"/>
  <path d="M640 350q${-10*k} 40 ${-30*k} ${70*k}M640 350q${10*k} 40 ${25*k} ${60*k}" stroke="#b78a2a" stroke-width="5" fill="none" style="opacity:${p(t,.8,1)}"/>
  <path d="M640 340V${lerp(340,170,k)}" stroke="#2e7d4f" stroke-width="7"/>
  <ellipse cx="${640-35*k}" cy="${lerp(340,170,k)}" rx="${36*k}" ry="${15*k}" fill="#4caf50"/><ellipse cx="${640+35*k}" cy="${lerp(340,170,k)}" rx="${36*k}" ry="${15*k}" fill="#4caf50"/>
  <g style="${op(t,4.6)}">${yaz(250,130,"💧 su",{fs:34})}${yaz(250,190,"🌡️ sıcaklık",{fs:34})}${yaz(250,250,"🫧 oksijen",{fs:34})}</g>`)}});

sahne({anim:5,baslik:"Özet",yazi:"Çiçek → <b>tozlaşma</b> → <b>döllenme</b> → <b>meyve ve tohum</b> → <b>çimlenme</b> → yeni bitki. Tohumla üreme eşeylidir.",
 ciz:t=>{const m=[["🌸","Çiçek"],["🐝","Tozlaşma"],["💥","Döllenme"],["🍎","Meyve, tohum"],["🌱","Çimlenme"]];
  return svg(m.map((x,i)=>{const X=140+i*250;return `<g style="${op(t,i*.8)}">${kutu(X-105,60,210,260,{r:24,s:"#c8661a",sw:3})}${yaz(X,190,x[0],{fs:80})}${yaz(X,280,x[1],{fs:22,fw:700})}</g>${i<4?ok(X+108,190,X+140,190,p(t,i*.8+.5,.5)):""}`}).join(""))}});
