/* Fen 6 · 3. Tema · Eşeysiz üreme */
meta({etiket:"Fen Bilimleri · Canlılarda Üreme",renk:"#c8661a",baslik:"Eşeysiz Üreme"});
const AMIP=(x,y,r,c="#9ad1a5")=>`<path d="M${x-r} ${y}c0 -${r*.9} ${r*.5} -${r} ${r} -${r*.9}s${r*.9} ${r*.3} ${r} ${r}s-${r*.4} ${r} -${r} ${r*.9}s-${r} -${r*.3} -${r} -${r}z" fill="${c}" stroke="#2e7d4f" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r*.22}" fill="#2e7d4f"/>`;

sahne({anim:2.5,baslik:" ",yazi:"Bazı canlılar yavru oluşturmak için bir eşe ihtiyaç duymaz. <b>Tek bir ata</b> kendi başına yeni bireyler oluşturur. Buna <b>eşeysiz üreme</b> denir.",
 ciz:t=>svg(`${yaz(640,150,"Eşeysiz Üreme",{fs:84,fw:800,c:"#c8661a",st:op(t,0,1)})}
 ${yaz(640,215,"Tek ata yeter!",{fs:34,fw:400,st:op(t,.6,1)})}
 <g style="${op(t,1.2,1)}">${AMIP(560,330,46)}${ok(625,330,680,330,1)}${AMIP(740,330,40)}${AMIP(820,330,40)}</g>`)});

sahne({anim:4,yazi:"Eşeysiz üremede <b>üreme hücresi yoktur</b>, <b>döllenme olmaz</b>. Yavru, atasının <b>tıpatıp aynısıdır</b>. Fotokopi makinesi gibi düşün!",
 ciz:t=>{let g=`<g style="${op(t,0)}">${kutu(460,60,360,230,{r:20,f:"#eef3f9"})}${yaz(640,190,"🖨️",{fs:120})}${yaz(640,340,"FOTOKOPİ",{fs:34,fw:800,c:"#c8661a"})}</g>`;
  for(let i=0;i<3;i++)g+=`<g style="${op(t,1.2+i*.7)}">${kutu(880+i*110,110,90,120,{r:8})}${AMIP(925+i*110,170,26)}</g>`;
  g+=`<g style="${op(t,.6)}">${kutu(150,110,90,120,{r:8,s:"#c8661a",sw:3})}${AMIP(195,170,26)}${yaz(195,260,"ata",{fs:24})}</g>${ok(260,170,440,170,p(t,.8))}`;
  return svg(g)}});

sahne({anim:6,baslik:"1 · Bölünme",yazi:"<b>Bölünme</b>: Tek hücreli canlı ikiye ayrılır. Ata ortadan kalkar, yerine iki yeni canlı oluşur. Örnek: <b>amip, bakteri, öglena, terliksi hayvan</b>.",
 ciz:t=>{const k=p(t,.8,3),x=640;const d=lerp(0,110,k);
  return svg(`${k<.98?AMIP(x-d*.5,220,lerp(80,60,k))+AMIP(x+d*.5,220,lerp(80,60,k)):AMIP(x-140,220,62)+AMIP(x+140,220,62)}
  ${yaz(640,390,"1 amip → 2 amip",{fs:38,fw:800,c:"#c8661a",st:op(t,4)})}`)}});

sahne({anim:6,baslik:"2 · Tomurcuklanma",yazi:"<b>Tomurcuklanma</b>: Atanın vücudunda bir çıkıntı (tomurcuk) oluşur. Tomurcuk büyür; ayrılır ya da bağlı kalır. Örnek: <b>bira mayası, hidra</b>.",
 ciz:t=>{const k=p(t,.8,3.5),ay=p(t,4.4,1.2);
  return svg(`<ellipse cx="560" cy="240" rx="120" ry="90" fill="#f4dca0" stroke="#b78a2a" stroke-width="4"/><circle cx="560" cy="240" r="22" fill="#b78a2a"/>
  <ellipse cx="${lerp(680,760,ay)}" cy="${lerp(220,200,ay)}" rx="${lerp(8,70,k)}" ry="${lerp(6,52,k)}" fill="#f4dca0" stroke="#b78a2a" stroke-width="4"/>
  ${yaz(560,390,"Ana hücre (bira mayası)",{fs:28,st:op(t,0)})}${yaz(860,320,"tomurcuk",{fs:28,c:"#c8661a",st:op(t,1.6)})}`)}});

sahne({anim:6,baslik:"3 · Vejetatif üreme",yazi:"<b>Vejetatif üreme</b> yalnızca <b>bitkilerde</b> olur. Gövde, kök ya da yaprak parçasından yeni bitki yetişir. Örnek: <b>patates, çilek, söğüt, menekşe, soğan</b>.",
 ciz:t=>svg(`${kart(70,20,360,350,"Gövde",yaz(250,200,"🥔",{fs:110})+yaz(250,300,"Filizli patates",{fs:24,fw:400}),t,0,"#8a6a2f")}
 ${kart(460,20,360,350,"Sürünücü gövde",yaz(640,200,"🍓",{fs:110})+yaz(640,300,"Çileğin uzantısı",{fs:24,fw:400}),t,1.4,"#c2417a")}
 ${kart(850,20,360,350,"Dal / yaprak",yaz(1030,200,"🌿",{fs:110})+yaz(1030,300,"Söğüt çeliği, menekşe yaprağı",{fs:22,fw:400}),t,2.8,"#1d8a4b")}`)});

sahne({anim:7,baslik:"4 · Rejenerasyon",yazi:"<b>Rejenerasyon</b>: Canlıdan kopan parça eksiklerini tamamlar ve <b>yeni bir birey</b> olur. Örnek: <b>deniz yıldızı, planarya</b>.",
 ciz:t=>{const ay=p(t,1,1.5),tam=p(t,3,2.5);const kol=(cx,cy,a,s=1)=>`<path d="M${cx} ${cy}L${cx+Math.cos(a-.6)*34} ${cy+Math.sin(a-.6)*34}L${cx+Math.cos(a)*105*s} ${cy+Math.sin(a)*105*s}L${cx+Math.cos(a+.6)*34} ${cy+Math.sin(a+.6)*34}z" fill="#ff8a5c" stroke="#c2411a" stroke-width="3"/>`;
  let a="";for(let i=0;i<5;i++)a+=kol(450,230,-Math.PI/2+i*2*Math.PI/5,i===1?lerp(1,.15,ay):lerp(1,1,0)+0);
  let b=kol(lerp(620,850,ay),lerp(170,230,ay),-Math.PI/2+2*Math.PI/5);
  for(let i=0;i<5;i++)if(i!==1)b+=`<g style="opacity:${tam}">${kol(lerp(620,850,ay)-Math.cos(-Math.PI/2+2*Math.PI/5)*0,lerp(170,230,ay),-Math.PI/2+i*2*Math.PI/5,tam)}</g>`;
  if(tam>0)a+=`<g style="opacity:${tam}">${kol(450,230,-Math.PI/2+2*Math.PI/5,tam)}</g>`;
  return svg(a+b+`${yaz(640,410,"1 deniz yıldızı → 2 deniz yıldızı",{fs:36,fw:800,c:"#c8661a",st:op(t,5.4)})}`)}});

sahne({anim:3,yazi:"Dikkat! Kertenkelenin kopan kuyruğunu yeniden çıkarması <b>üreme değildir</b>. Yeni birey oluşmaz, yalnızca <b>onarım</b> olur.",
 ciz:t=>svg(`${kutu(240,40,800,340,{r:30,s:"#c23a3a",sw:4,f:"#fff5f5",st:op(t,0)})}
 ${yaz(640,120,"⚠️ TUZAK",{fs:46,fw:800,c:"#c23a3a",st:op(t,.3)})}${yaz(640,230,"🦎",{fs:100,st:op(t,.9)})}
 ${yaz(640,330,"Birey sayısı arttı mı? Hayır → üreme değil",{fs:32,fw:700,c:"#c23a3a",st:op(t,1.8)})}`)});

sahne({anim:5,yazi:"Eşeysiz üreme <b>hızlıdır</b>: kısa sürede çok sayıda birey oluşur. Ama hepsi aynı olduğu için <b>çeşitlilik yoktur</b>; bir hastalık hepsini birden etkileyebilir.",
 ciz:t=>{let g="";const n=Math.min(16,Math.floor(Math.pow(2,p(t,0,3)*4)));
  for(let i=0;i<16;i++){const x=200+(i%8)*120,y=110+Math.floor(i/8)*130;g+=`<g style="opacity:${i<n?1:0}">${AMIP(x,y,36,p(t,3.6,1)>0?`rgb(${Math.round(lerp(154,200,p(t,3.6,1)))},${Math.round(lerp(209,150,p(t,3.6,1)))},${Math.round(lerp(165,120,p(t,3.6,1)))})`:"#9ad1a5")}</g>`}
  g+=yaz(1130,70,"🦠 hastalık!",{fs:30,fw:700,c:"#c23a3a",st:op(t,3.6)});return svg(g+yaz(640,400,"Hızlı ✓   Çeşitlilik ✗",{fs:36,fw:800,c:"#c8661a",st:op(t,3)}))}});

sahne({anim:5,baslik:"Karşılaştır",yazi:"Eşeyli üremede <b>iki ata</b> ve <b>döllenme</b> vardır, yavru farklıdır. Eşeysiz üremede <b>tek ata</b> vardır, döllenme yoktur, yavru <b>aynıdır</b>.",
 ciz:t=>{const r=[["Ata sayısı","2","1"],["Döllenme","var","yok"],["Yavru","benzer","aynı"],["Çeşitlilik","var","yok"],["Hız","yavaş","hızlı"]];
  let g=`${yaz(560,50,"Eşeyli",{fs:32,fw:800,c:"#c2417a"})}${yaz(860,50,"Eşeysiz",{fs:32,fw:800,c:"#2e7d4f"})}`;
  r.forEach((x,i)=>{const y=110+i*66;g+=`<g style="${op(t,.4+i*.7)}">${kutu(200,y-40,860,56,{r:12})}${yaz(230,y-3,x[0],{a:"start",fs:26})}${yaz(560,y-3,x[1],{fs:26,c:"#c2417a"})}${yaz(860,y-3,x[2],{fs:26,c:"#2e7d4f"})}</g>`});
  return svg(g)}});
