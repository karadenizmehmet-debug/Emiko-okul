/* Matematik 6 · 4. Tema · π sayısı ve çemberin uzunluğu */
meta({etiket:"Matematik · Geometrik Nicelikler",renk:"#2563c9",baslik:"π Sayısı"});
function TEKER(t,r,a,d,y=300,x0=160){const k=p(t,a,d),C=2*Math.PI*r,cx=x0+r+k*C,ang=k*360;let g=`<line x1="${x0-20}" y1="${y}" x2="1240" y2="${y}" stroke="#1b2a4a" stroke-width="4"/><line x1="${x0+r}" y1="${y+8}" x2="${x0+r+k*C}" y2="${y+8}" stroke="#c8661a" stroke-width="8"/>`;
 for(let i=1;i<=3;i++)g+=`<g style="opacity:${p(t,a+d+.3+i*.4,.4)}"><line x1="${x0+r+i*2*r}" y1="${y-14}" x2="${x0+r+i*2*r}" y2="${y+24}" stroke="#2563c9" stroke-width="4"/>${yaz(x0+r+i*2*r,y+56,i+" çap",{fs:22,c:"#2563c9"})}</g>`;
 g+=`<g transform="rotate(${ang} ${cx} ${y-r})"><circle cx="${cx}" cy="${y-r}" r="${r}" fill="#d9f1eb" stroke="#1b2a4a" stroke-width="4"/><line x1="${cx-r}" y1="${y-r}" x2="${cx+r}" y2="${y-r}" stroke="#2563c9" stroke-width="4"/><circle cx="${cx}" cy="${y}" r="7" fill="#c8661a"/></g>`;return g}

sahne({anim:2.5,baslik:" ",yazi:"Bisiklet tekerleği bir tam tur dönünce ne kadar yol alır? Bu sorunun cevabı matematiğin en ünlü sayılarından birinde saklı: <b>pi</b>.",
 ciz:t=>svg(`${yaz(640,170,"π",{fs:200,fw:800,c:"#2563c9",st:op(t,0,1)})}${yaz(640,300,"3,14159...",{fs:48,fw:700,st:op(t,.8,1)})}${yaz(640,390,"🚲",{fs:80,st:op(t,1.4,1)})}`)});

sahne({anim:4,baslik:"Çemberin elemanları",yazi:"Çemberin ortasındaki noktaya <b>merkez</b>, merkezden çembere uzanan parçaya <b>yarıçap (r)</b>, merkezden geçip çemberin iki ucunu birleştirene <b>çap</b> denir. <b>Çap = 2r</b>.",
 ciz:t=>svg(`<circle cx="640" cy="220" r="170" fill="#d9f1eb" stroke="#1b2a4a" stroke-width="4" style="${op(t,0)}"/><circle cx="640" cy="220" r="8" fill="#1b2a4a" style="${op(t,.5)}"/>${yaz(640,250,"merkez",{fs:22,st:op(t,.5)})}
 <line x1="640" y1="220" x2="${lerp(640,792,p(t,1.2,1))}" y2="${lerp(220,145,p(t,1.2,1))}" stroke="#c8661a" stroke-width="6"/>${yaz(760,150,"r",{fs:34,fw:800,c:"#c8661a",st:op(t,2)})}
 <line x1="${lerp(640,470,p(t,2.4,1))}" y1="300" x2="${lerp(640,810,p(t,2.4,1))}" y2="300" stroke="#2563c9" stroke-width="6"/>${yaz(640,340,"çap = 2r",{fs:30,fw:800,c:"#2563c9",st:op(t,3.2)})}`)});

sahne({anim:7,baslik:"Tekerleği yuvarla",yazi:"Tekerleği bir tam tur yuvarlayalım. Turuncu çizgi, tekerleğin <b>çevresi</b> kadardır. Bu yol çapın <b>3 katından biraz fazla</b> çıkıyor!",
 ciz:t=>svg(TEKER(t,60,.6,4.5,330))});

sahne({anim:5,baslik:"Hep aynı sayı!",yazi:"Küçük bir bardak, büyük bir tepsi ya da dev bir dönme dolap... Hangi çemberi ölçersen ölç, <b>çevre ÷ çap</b> her zaman yaklaşık <b>3,14</b> çıkar. Bu sayıya <b>π (pi)</b> denir.",
 ciz:t=>{const r=[["🥤 Bardak","22 cm","7 cm"],["🍽️ Tepsi","94,2 cm","30 cm"],["🎡 Dönme dolap","157 m","50 m"]];
  return svg(r.map((x,i)=>`<g style="${op(t,i*1.1)}">${kutu(150,30+i*100,980,80,{r:16})}${yaz(180,82+i*100,x[0],{a:"start",fs:28})}${yaz(560,82+i*100,"çevre "+x[1],{fs:26,fw:400})}${yaz(780,82+i*100,"çap "+x[2],{fs:26,fw:400})}${yaz(1000,82+i*100,"≈ 3,14",{fs:30,fw:800,c:"#c8661a"})}</g>`).join("")+yaz(640,400,"çevre ÷ çap = π",{fs:40,fw:800,c:"#2563c9",st:op(t,3.6)}))}});

sahne({anim:4,baslik:"Formül",yazi:"Çevre = π × çap olduğuna göre, çap = 2r yazarsak: <b>Ç = 2 · π · r</b>. Hesaplarda π yerine genellikle <b>3,14</b> ya da <b>3</b> kullanılır.",
 ciz:t=>svg(`${yaz(640,160,"Ç = 2 · π · r",{fs:96,fw:800,c:"#2563c9",st:op(t,0)})}${yaz(640,280,"r = 5 cm  →  Ç = 2 · 3,14 · 5 = 31,4 cm",{fs:38,fw:700,st:op(t,1.4)})}`)});

sahne({anim:4,baslik:"Soruya dönelim",yazi:"Yarıçapı <b>30 cm</b> olan bisiklet tekerleği bir turda 2 · 3 · 30 = <b>180 cm</b> yol alır (π = 3). <b>10 tur</b> dönerse 1800 cm, yani <b>18 m</b> gider!",
 ciz:t=>svg(`${yaz(640,140,"🚲",{fs:110,st:op(t,0)})}${yaz(640,270,"1 tur = 2 · 3 · 30 = 180 cm",{fs:42,fw:700,st:op(t,1)})}${yaz(640,360,"10 tur = 18 m",{fs:56,fw:800,c:"#c8661a",st:op(t,2.2)})}`)});

sahne({anim:3,yazi:"Dikkat! π, çevrenin çapa bölümüdür; <b>çapın çevreye bölümü değil</b>. Ve π her çemberde <b>aynıdır</b>; çember büyüdükçe büyümez.",
 ciz:t=>svg(`${kutu(240,40,800,340,{r:30,s:"#c23a3a",sw:4,f:"#fff5f5",st:op(t,0)})}${yaz(640,120,"⚠️ TUZAK",{fs:46,fw:800,c:"#c23a3a",st:op(t,.3)})}${yaz(640,230,"π = çevre ÷ çap",{fs:56,fw:800,st:op(t,.9)})}${yaz(640,320,"Her çemberde aynı!",{fs:32,fw:700,c:"#c23a3a",st:op(t,1.8)})}`)});
