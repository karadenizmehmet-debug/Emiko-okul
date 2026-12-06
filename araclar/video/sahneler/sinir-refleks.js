/* Fen 6 · 3. Tema · Sinir sistemi ve refleks */
meta({etiket:"Fen Bilimleri · Denetleyici Sistemler",renk:"#c8661a",baslik:"Sinir Sistemi ve Refleks"});
const INSAN=(x,y)=>`<circle cx="${x}" cy="${y}" r="52" fill="#ffe1c9" stroke="#1b2a4a" stroke-width="3"/><rect x="${x-40}" y="${y+56}" width="80" height="150" rx="30" fill="#e8eef7" stroke="#1b2a4a" stroke-width="3"/>`;
const SINYAL=(pts,k,c)=>{if(k<=0)return "";const n=pts.length-1,s=k*n,i=Math.min(n-1,Math.floor(s)),f=s-i;const x=lerp(pts[i][0],pts[i+1][0],f),y=lerp(pts[i][1],pts[i+1][1],f);
 return `<polyline points="${pts.map(q=>q.join(",")).join(" ")}" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="10 8" style="opacity:.5"/><circle cx="${x}" cy="${y}" r="13" fill="${c}"/>`};

sahne({anim:2.5,baslik:" ",yazi:"Sinir sistemi vücudumuzun <b>yönetim merkezidir</b>. Çevremizi algılamamızı, düşünmemizi ve hareket etmemizi sağlar.",
 ciz:t=>svg(`${yaz(640,150,"Sinir Sistemi",{fs:84,fw:800,c:"#c8661a",st:op(t,0,1)})}${yaz(640,215,"Vücudun haberleşme ağı",{fs:34,fw:400,st:op(t,.6,1)})}${yaz(640,340,"🧠 ⚡ 🦵",{fs:90,st:op(t,1.2,1)})}`)});

sahne({anim:5,yazi:"<b>Merkezî sinir sistemi</b> beyin, beyincik, omurilik soğanı ve omurilikten oluşur; karar verir. <b>Çevresel sinir sistemi</b> ise bütün vücuda dağılan <b>sinirlerdir</b>; haberleri taşır.",
 ciz:t=>{let n="";const uc=[[540,300],[740,300],[560,430],[720,430],[640,460]];
  uc.forEach((u,i)=>n+=`<line x1="640" y1="${i<2?190:330}" x2="${u[0]}" y2="${u[1]}" stroke="#2563c9" stroke-width="4" style="opacity:${p(t,2+i*.3)}"/>`);
  return svg(`<g style="${op(t,0)}"><ellipse cx="640" cy="110" rx="75" ry="60" fill="#f7a1c4" stroke="#c2417a" stroke-width="4"/><rect x="630" y="160" width="20" height="220" rx="10" fill="#f7a1c4" stroke="#c2417a" stroke-width="3"/></g>${n}
  <g style="${op(t,1)}">${kart(70,40,380,300,"Merkezî",yaz(260,150,"beyin · beyincik",{fs:24,fw:400})+yaz(260,195,"omurilik soğanı",{fs:24,fw:400})+yaz(260,240,"omurilik",{fs:24,fw:400})+yaz(260,300,"karar verir",{fs:26,c:"#c2417a"}),t,1,"#c2417a")}</g>
  <g>${kart(830,40,380,300,"Çevresel",yaz(1020,170,"vücuda dağılan",{fs:24,fw:400})+yaz(1020,215,"sinirler",{fs:24,fw:400})+yaz(1020,300,"haberi taşır",{fs:26,c:"#2563c9"}),t,2.4,"#2563c9")}</g>`)}});

sahne({anim:6,baslik:"Hangi bölüm ne yapar?",yazi:"<b>Beyin</b> düşünür, öğrenir, hatırlar. <b>Beyincik</b> dengeyi sağlar. <b>Omurilik soğanı</b> kalp atışı ve solunum gibi istemsiz işleri yönetir. <b>Omurilik</b> refleks merkezidir.",
 ciz:t=>{const b=[["🧠","Beyin","düşünme, hafıza, konuşma"],["🤸","Beyincik","denge, uyumlu hareket"],["❤️","Omurilik soğanı","kalp atışı, solunum, hapşırma"],["⚡","Omurilik","refleks, beyin-vücut bağlantısı"]];
  return svg(b.map((x,i)=>{const X=165+i*317;return kart(X-140,30,280,330,x[1],yaz(X,180,x[0],{fs:90})+yaz(X,265,x[2].split(", ")[0]+",",{fs:21,fw:400})+yaz(X,295,x[2].split(", ").slice(1).join(", "),{fs:21,fw:400}),t,i*1.1,"#c8661a")}).join(""))}});

sahne({anim:9,baslik:"Refleks",yazi:"Elin sıcak ütüye değdiğinde haber <b>omuriliğe</b> gider, omurilik hemen “elini çek!” emrini verir. Beyne gidip dönmeyi beklemez. Bu çok hızlı, istemsiz tepkiye <b>refleks</b> denir.",
 ciz:t=>{const el=[[860,330],[760,300],[660,260],[640,230]],geri=[[640,230],[700,270],[800,300],[880,330]];
  const cek=p(t,5.2,.8);
  return svg(`${INSAN(640,60)}<rect x="632" y="120" width="16" height="150" rx="8" fill="#f7a1c4" stroke="#c2417a" stroke-width="2"/>${yaz(590,200,"omurilik",{fs:22,c:"#c2417a",a:"end"})}
  <path d="M680 160L${lerp(860,820,cek)} ${lerp(330,250,cek)}" stroke="#1b2a4a" stroke-width="16" stroke-linecap="round"/>
  <rect x="840" y="335" width="190" height="40" rx="12" fill="#c23a3a"/>${yaz(935,410,"🔥 sıcak ütü",{fs:26,c:"#c23a3a"})}
  ${SINYAL(el,p(t,.8,2),"#c23a3a")}${SINYAL(geri,p(t,3,2),"#1d8a4b")}
  ${yaz(330,330,"1. Haber omuriliğe",{fs:26,c:"#c23a3a",st:op(t,.8)})}${yaz(330,370,"2. Omurilik emir verir",{fs:26,c:"#1d8a4b",st:op(t,3)})}${yaz(330,410,"3. El çekilir!",{fs:26,c:"#c8661a",st:op(t,5.2)})}
  ${yaz(640,30,"💭 “Ah, sıcakmış!”",{fs:28,st:op(t,7)})}`)}});

sahne({anim:4,yazi:"Refleks örnekleri: göze yaklaşan cisimle <b>göz kırpma</b>, çiviye basınca <b>ayağı kaldırma</b>, dizine hafifçe vurulunca <b>bacağın sıçraması</b>.",
 ciz:t=>svg(`${kart(80,30,340,330,"Göz kırpma",yaz(250,210,"😑",{fs:110}),t,0,"#2563c9")}${kart(470,30,340,330,"Ayağı kaldırma",yaz(640,210,"🦶",{fs:110}),t,1,"#c23a3a")}${kart(860,30,340,330,"Diz refleksi",yaz(1030,210,"🦵",{fs:110}),t,2,"#1d8a4b")}`)});

sahne({anim:3,yazi:"Dikkat! Bisiklet sürmek, klavyede hızlı yazmak <b>refleks değildir</b>. Bunlar öğrenilmiş <b>alışkanlıklardır</b>. Refleks <b>doğuştan</b> gelir, öğrenilmez.",
 ciz:t=>svg(`${kutu(240,40,800,340,{r:30,s:"#c23a3a",sw:4,f:"#fff5f5",st:op(t,0)})}${yaz(640,120,"⚠️ TUZAK",{fs:46,fw:800,c:"#c23a3a",st:op(t,.3)})}${yaz(640,230,"🚲 ≠ ⚡",{fs:90,st:op(t,.9)})}${yaz(640,330,"Öğrenilen davranış → refleks değil",{fs:32,fw:700,c:"#c23a3a",st:op(t,1.8)})}`)});

sahne({anim:4,baslik:"Özet",yazi:"Merkezî sinir sistemi <b>karar verir</b>, çevresel sinir sistemi <b>haberi taşır</b>. Refleks; <b>istemsiz</b>, <b>hızlı</b> ve <b>doğuştandır</b>, omurilik yönetir.",
 ciz:t=>{const m=[["🧠","Karar: merkez"],["〰️","Taşıma: sinirler"],["⚡","Refleks: omurilik"],["🚲","Alışkanlık ≠ refleks"]];
  return svg(m.map((x,i)=>{const X=190+i*300;return `<g style="${op(t,i*.8)}">${kutu(X-130,60,260,260,{r:24,s:"#c8661a",sw:3})}${yaz(X,190,x[0],{fs:80})}${yaz(X,280,x[1],{fs:22,fw:700})}</g>`}).join(""))}});
