/* Matematik 6 · 2. Tema · Örüntüden kurala */
meta({etiket:"Matematik · Cebirsel Düşünme",renk:"#2563c9",baslik:"Örüntünün Kuralı"});
const COP=(x1,y1,x2,y2,o=1)=>`<g style="opacity:${o}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#c9862a" stroke-width="7" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="5" fill="#c23a3a"/></g>`;
const KARELER=(n,x0,y0,a,t,b=0)=>{let g=COP(x0,y0,x0,y0-a,p(t,b));for(let i=0;i<n;i++){const x=x0+i*a,d=b+.3+i*.9;g+=COP(x,y0,x+a,y0,p(t,d))+COP(x,y0-a,x+a,y0-a,p(t,d+.2))+COP(x+a,y0,x+a,y0-a,p(t,d+.4))}return g};

sahne({anim:2.5,baslik:" ",yazi:"Kibrit çöpleriyle yan yana kareler yapıyoruz. 1 kare için 4, 2 kare için 7, 3 kare için 10 çöp gerekiyor. <b>100 kare</b> için kaç çöp gerekir? Tek tek saymadan bulalım!",
 ciz:t=>svg(`${yaz(640,130,"Örüntünün Kuralı",{fs:80,fw:800,c:"#2563c9",st:op(t,0,1)})}${KARELER(3,460,330,110,t,.8)}`)});

sahne({anim:8,baslik:"Adım adım bak",yazi:"Her adımda <b>3 çöp</b> ekleniyor: bir üst, bir alt, bir yan. Sabit artış miktarı bize kuralın ilk parçasını verir: <b>3n</b>.",
 ciz:t=>{let g="";[1,2,3].forEach((n,i)=>{const x0=120+i*[0,250,480][i]*0+[120,330,620][i]-120;g+=`<g>${KARELER(n,[90,330,640][i],220,70,t,i*2)}${yaz([125,435,815][i],290,n+". adım: "+(3*n+1)+" çöp",{fs:26,st:op(t,i*2+.8)})}</g>`});
  return svg(g+`${yaz(640,390,"+3        +3",{fs:40,fw:800,c:"#c8661a",st:op(t,6.2)})}`)}});

sahne({anim:5,baslik:"Tabloya dök",yazi:"Adım sayısına <b>n</b> diyelim. Fark 3 olduğu için kural <b>3n</b> ile başlar. Ama 1. adımda 3·1 = 3 eder, oysa 4 çöp var. <b>1 eksik</b>: kural <b>3n + 1</b>.",
 ciz:t=>{const h=[["n",1,2,3,4],["çöp",4,7,10,13],["3n",3,6,9,12]];let g="";
  h.forEach((r,j)=>r.forEach((v,i)=>{g+=`<g style="${op(t,j*1.2+i*.15)}">${kutu(250+i*160,60+j*90,150,76,{r:12,f:j===2?"#eef3f9":"#fff",s:j===1?"#2563c9":"#d3dcea"})}${yaz(325+i*160,108+j*90,v,{fs:32,fw:j===0||i===0?800:600})}</g>`}));
  return svg(g+yaz(640,420,"Kural: 3n + 1",{fs:44,fw:800,c:"#c8661a",st:op(t,3.8)}))}});

sahne({anim:4,baslik:"Kuralı kullan",yazi:"Artık tek işlemle istediğimiz adımı buluruz. 100. adım için n yerine 100 yaz: 3·100 + 1 = <b>301 çöp</b>. Saymaya gerek yok!",
 ciz:t=>svg(`${yaz(640,140,"3n + 1",{fs:90,fw:800,c:"#2563c9",st:op(t,0)})}${yaz(640,260,"n = 100  →  3 · 100 + 1",{fs:44,fw:700,st:op(t,1)})}${yaz(640,360,"= 301 çöp",{fs:60,fw:800,c:"#c8661a",st:op(t,2.2)})}`)});

sahne({anim:5,baslik:"Kontrol et",yazi:"Kuralı mutlaka başka bir adımla kontrol et. 4. adım: 3·4 + 1 = <b>13</b>. Tablodaki 13 ile aynı ✓. Kural doğru!",
 ciz:t=>svg(`${KARELER(4,350,240,110,t,0)}${yaz(640,340,"3 · 4 + 1 = 13 ✓",{fs:48,fw:800,c:"#1d8a4b",st:op(t,3.6)})}`)});

sahne({anim:4,baslik:"Yöntem",yazi:"Kural bulma yolu: <b>1)</b> ardışık terimler arasındaki farkı bul, <b>2)</b> fark n'nin katsayısı olur, <b>3)</b> ilk terimle karşılaştırıp düzelt, <b>4)</b> başka bir terimle kontrol et.",
 ciz:t=>{const m=[["➖","Farkı bul"],["✖️","Fark = katsayı"],["🔧","İlk terimle düzelt"],["✅","Kontrol et"]];
  return svg(m.map((x,i)=>{const X=190+i*300;return `<g style="${op(t,i*.8)}">${kutu(X-130,60,260,260,{r:24,s:"#2563c9",sw:3})}${yaz(X,190,x[0],{fs:80})}${yaz(X,280,x[1],{fs:22,fw:700})}</g>${i<3?ok(X+133,190,X+167,190,p(t,i*.8+.5,.5)):""}`}).join(""))}});

sahne({anim:3,yazi:"Dikkat! Her adımda 3 artıyorsa kural <b>n + 3 değildir</b>. Sabit artış her zaman <b>n'nin önüne</b> (katsayı olarak) yazılır: <b>3n + ...</b>",
 ciz:t=>svg(`${kutu(240,40,800,340,{r:30,s:"#c23a3a",sw:4,f:"#fff5f5",st:op(t,0)})}${yaz(640,120,"⚠️ TUZAK",{fs:46,fw:800,c:"#c23a3a",st:op(t,.3)})}${yaz(640,230,"n + 3  ✗      3n + 1  ✓",{fs:50,fw:800,st:op(t,.9)})}${yaz(640,320,"Fark → katsayı",{fs:32,fw:700,c:"#c23a3a",st:op(t,1.8)})}`)});
