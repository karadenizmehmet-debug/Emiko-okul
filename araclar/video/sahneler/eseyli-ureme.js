/* Fen 6 · 3. Tema · Eşeyli üreme ve döllenme */
meta({etiket:"Fen Bilimleri · Canlılarda Üreme",renk:"#c8661a",baslik:"Eşeyli Üreme"});

const YUM=(x,y,r,o=1)=>`<g style="opacity:${o}"><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd9c2" stroke="#e08a5a" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r*.32}" fill="#f2a27a"/></g>`;
const SPERM=(x,y,s=1,o=1,ac=0)=>`<g style="opacity:${o}" transform="translate(${x} ${y}) rotate(${ac}) scale(${s})"><ellipse cx="0" cy="0" rx="13" ry="9" fill="#7aa7e8" stroke="#2563c9" stroke-width="3"/><path d="M-12 0q-14 -10 -26 0t-26 0" fill="none" stroke="#2563c9" stroke-width="3"/></g>`;

sahne({anim:2.5,baslik:" ",yazi:"Her canlı bir gün ölür. Türünün devam etmesi için kendine benzer yeni bireyler oluşturur. Buna <b>üreme</b> denir.",
 ciz:t=>svg(`${yaz(640,150,"Eşeyli Üreme",{fs:84,fw:800,c:"#c8661a",st:op(t,0,1)})}
 ${yaz(640,215,"Yeni bir canlı nasıl oluşur?",{fs:34,fw:400,st:op(t,.6,1)})}
 <g style="${op(t,1.2,1)}">${YUM(560,330,48)}${SPERM(700,330,1.4)}</g>`)});

sahne({anim:3,yazi:"Eşeyli üremede <b>iki ata</b> vardır: bir <b>dişi</b> ve bir <b>erkek</b>. Yavru, bu iki atadan oluşur.",
 ciz:t=>svg(`<g style="${op(t,0)}">${kutu(250,70,300,300,{r:30})}${yaz(400,230,"👩",{fs:140})}${yaz(400,340,"Dişi (anne)",{fs:30,c:"#c2417a"})}</g>
 <g style="${op(t,.8)}">${kutu(730,70,300,300,{r:30})}${yaz(880,230,"👨",{fs:140})}${yaz(880,340,"Erkek (baba)",{fs:30,c:"#2563c9"})}</g>
 <g style="${op(t,1.8)}">${yaz(640,235,"+",{fs:90,fw:800,c:"#c8661a"})}</g>`)});

sahne({anim:3.5,yazi:"Dişi bireyde <b>yumurta hücresi</b>, erkek bireyde <b>sperm hücresi</b> oluşur. Bunlara <b>üreme hücresi</b> denir.",
 ciz:t=>svg(`<g style="${op(t,0)}">${yaz(330,70,"Dişi üreme hücresi",{fs:30,c:"#c2417a"})}${YUM(330,230,lerp(20,95,p(t,.3,1.2)))}${yaz(330,390,"YUMURTA",{fs:36,fw:800,c:"#e08a5a",st:op(t,1.4)})}${yaz(330,430,"büyük, hareketsiz",{fs:24,fw:400,st:op(t,1.8)})}</g>
 <g style="${op(t,1)}">${yaz(950,70,"Erkek üreme hücresi",{fs:30,c:"#2563c9"})}${SPERM(lerp(1100,990,p(t,1.2,1.5)),230,2.2)}${yaz(950,390,"SPERM",{fs:36,fw:800,c:"#2563c9",st:op(t,2.2)})}${yaz(950,430,"küçük, kuyruğuyla hareket eder",{fs:24,fw:400,st:op(t,2.6)})}</g>`)});

sahne({anim:6,yazi:"Sperm, yumurtaya ulaşıp onunla birleşir. Bu birleşmeye <b>döllenme</b> denir. Döllenmeyle oluşan ilk hücreye <b>zigot</b> denir.",
 ciz:t=>{const k=p(t,.5,3.5),x=lerp(170,560,k),y=235+Math.sin(t*5)*12*(1-k);const bir=p(t,4,1.2);
  return svg(`${YUM(640,235,lerp(110,100,bir))}
  <circle cx="640" cy="235" r="${120+bir*30}" fill="none" stroke="#f0b400" stroke-width="${6*bir}" style="opacity:${bir*(1-p(t,5,1))}"/>
  ${SPERM(x,y,1.6,1-p(t,3.9,.6))}
  ${yaz(640,415,"DÖLLENME → ZİGOT",{fs:40,fw:800,c:"#c8661a",st:op(t,4.6)})}`)}});

sahne({anim:7,yazi:"Zigot defalarca <b>bölünerek</b> çoğalır. Hücre sayısı artar, canlı büyür ve gelişir. Sonunda yeni bir birey oluşur.",
 ciz:t=>{const asama=[1,2,4,8];let g="";
  asama.forEach((n,i)=>{const a=i*1.3,o=p(t,a),cx=180+i*230,cols=n<=2?n:n===4?2:4,rows=Math.ceil(n/cols),r=n===1?60:n===2?42:n===4?34:24;
   let c="";for(let j=0;j<n;j++){const col=j%cols,row=Math.floor(j/cols);c+=`<circle cx="${cx+(col-(cols-1)/2)*r*1.9}" cy="${220+(row-(rows-1)/2)*r*1.9}" r="${r}" fill="#ffd9c2" stroke="#e08a5a" stroke-width="3"/>`}
   g+=`<g style="opacity:${o}">${c}${yaz(cx,350,n+" hücre",{fs:26})}</g>`;if(i<3)g+=ok(cx+90,220,cx+140,220,p(t,a+.8,.6))});
  g+=`<g style="${op(t,5.4,1)}">${ok(1000,220,1050,220,1)}${yaz(1140,250,"👶",{fs:110})}${yaz(1140,350,"yeni birey",{fs:26})}</g>`;return svg(g)}});

sahne({anim:5,yazi:"Yavru, özelliklerinin bir kısmını anneden, bir kısmını babadan alır. Bu yüzden ikisine de <b>benzer</b> ama hiçbirinin <b>aynısı değildir</b>.",
 ciz:t=>{const m=p(t,2.2,1.5);const r=Math.round(lerp(60,140,m)),gg=Math.round(lerp(130,190,m)),bb=Math.round(lerp(230,60,m));
  return svg(`<g style="${op(t,0)}"><circle cx="320" cy="190" r="90" fill="#3c82e6"/>${yaz(320,330,"Anne: mavi boya",{fs:28})}</g>
  <g style="${op(t,.8)}"><circle cx="960" cy="190" r="90" fill="#f2c41a"/>${yaz(960,330,"Baba: sarı boya",{fs:28})}</g>
  ${ok(420,200,555,240,p(t,1.6,.8),{c:"#3c82e6"})}${ok(860,200,725,240,p(t,1.6,.8),{c:"#f2c41a"})}
  <g style="${op(t,2,1)}"><circle cx="640" cy="270" r="${lerp(30,80,m)}" fill="rgb(${r},${gg},${bb})"/>${yaz(640,400,"Yavru: yeşil! İkisine de benzer, aynısı değil.",{fs:28,c:"#1d8a4b"})}</g>`)}});

sahne({anim:4,yazi:"Aynı anne ve babanın çocukları bile birbirinden farklıdır. Bireyler arasındaki bu farklılıklara <b>çeşitlilik</b> denir.",
 ciz:t=>{const renk=["#2fa36b","#6ab04c","#1e9b8f","#94b83a"];let g="";
  renk.forEach((c,i)=>{const x=250+i*260;g+=`<g style="${op(t,i*.7)}"><circle cx="${x}" cy="180" r="${70+i*6}" fill="${c}"/>${yaz(x,190,["😀","🙂","😄","😊"][i],{fs:70})}${yaz(x,310,(i+1)+". kardeş",{fs:26})}</g>`});
  return svg(g+`${yaz(640,400,"Hepsi yeşil tonlarında ama hiçbiri aynı değil!",{fs:30,c:"#c8661a",st:op(t,3)})}`)}});

sahne({anim:6,yazi:"Çeşitlilik çok önemlidir. Ortam değiştiğinde ya da bir hastalık çıktığında bazı bireyler <b>dayanıklı</b> olur ve tür <b>yaşamaya devam eder</b>.",
 ciz:t=>{const soguk=p(t,2,1.2);let g=`<rect x="0" y="0" width="1280" height="470" fill="#8ed1f2" style="opacity:${soguk*.35}"/>`;
  const d=[0,1,0,1,1,0,1,0];d.forEach((k,i)=>{const x=170+i*135,olu=!k?p(t,3.2,1):0;
   g+=`<g style="opacity:${(1-olu*.75)}"><circle cx="${x}" cy="230" r="48" fill="${k?"#2e7d4f":"#8bc34a"}"/>${k?yaz(x,240,"🧣",{fs:44}):yaz(x,240,"🥶",{fs:44,st:`opacity:${soguk}`})}</g>`});
  g+=yaz(640,90,"❄️ Hava birden çok soğudu!",{fs:36,fw:700,c:"#2563c9",st:op(t,1.6)});
  g+=yaz(640,380,"Soğuğa dayanıklı olanlar hayatta kaldı → tür devam etti",{fs:30,c:"#1d8a4b",st:op(t,4.4)});return svg(g)}});

sahne({anim:4,yazi:"Döllenme vücudun içinde ya da dışında olabilir. İnsan, kedi ve tavukta <b>iç döllenme</b>; çoğu balık ve kurbağada suda <b>dış döllenme</b> olur.",
 ciz:t=>svg(`${kart(120,30,480,340,"İç döllenme",yaz(360,170,"🧍 🐈 🐓",{fs:72})+yaz(360,250,"Döllenme dişinin",{fs:26,fw:400})+yaz(360,290,"vücudunun içinde olur.",{fs:26,fw:400}),t,0,"#c2417a")}
 ${kart(680,30,480,340,"Dış döllenme",yaz(920,170,"🐟 🐸",{fs:72})+yaz(920,250,"Yumurta ve sperm suya",{fs:26,fw:400})+yaz(920,290,"bırakılır, suda birleşir.",{fs:26,fw:400}),t,1.2,"#2563c9")}`)});

sahne({anim:3,yazi:"Dikkat! <b>Yumurtlamak eşeysiz üreme demek değildir.</b> Tavuk, balık ve kurbağa yumurtlar ama döllenme olduğu için <b>eşeyli</b> ürer.",
 ciz:t=>svg(`${kutu(240,40,800,340,{r:30,s:"#c23a3a",sw:4,f:"#fff5f5",st:op(t,0)})}
 ${yaz(640,120,"⚠️ TUZAK",{fs:46,fw:800,c:"#c23a3a",st:op(t,.3)})}
 ${yaz(640,230,"🐔 🥚 → 🐣",{fs:80,st:op(t,.9)})}
 ${yaz(640,330,"Döllenme var → EŞEYLİ üreme",{fs:34,fw:700,c:"#1d8a4b",st:op(t,1.8)})}`)});

sahne({anim:5,baslik:"Özet",yazi:"Eşeyli üreme: <b>iki ata</b>, <b>üreme hücreleri</b>, <b>döllenme</b>. Yavru atalarına <b>benzer ama aynısı değildir</b>; bu da <b>çeşitliliği</b> sağlar.",
 ciz:t=>{const m=[["👩‍❤️‍👨","İki ata"],["🥚","Üreme hücresi"],["💥","Döllenme"],["🧬","Benzer, aynı değil"],["🌈","Çeşitlilik"]];
  return svg(m.map((x,i)=>{const X=140+i*250;return `<g style="${op(t,i*.8)};transform:translateY(${(1-p(t,i*.8))*20}px)">${kutu(X-105,60,210,260,{r:24,s:"#c8661a",sw:3})}${yaz(X,190,x[0],{fs:80})}${yaz(X,280,x[1],{fs:21,fw:700})}</g>`}).join(""))}});
