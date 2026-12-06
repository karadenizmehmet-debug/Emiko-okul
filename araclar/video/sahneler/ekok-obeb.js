/* Matematik 6 · 1. Tema · EKOK ve OBEB */
meta({etiket:"Matematik · Çarpanlar ve Katlar",renk:"#2563c9",baslik:"EKOK ve OBEB"});
const SATIR=(y,ad,dizi,t,a,vurgu,renk)=>{let g=yaz(150,y+8,ad,{fs:30,fw:800,a:"end",c:renk});dizi.forEach((n,i)=>{const on=vurgu.includes(n),x=200+i*88;
 g+=`<g style="${op(t,a+i*.25,.5)}">${kutu(x,y-30,76,56,{r:14,f:on&&t>a+dizi.length*.25+.6?"#ffe9b0":"#fff",s:on&&t>a+dizi.length*.25+.6?"#c8661a":"#d3dcea",sw:on?3:2})}${yaz(x+38,y+8,n,{fs:28})}</g>`});return g};

sahne({anim:2.5,baslik:" ",yazi:"İki otobüs aynı duraktan biri <b>4 dakikada bir</b>, diğeri <b>6 dakikada bir</b> kalkıyor. Şimdi birlikte kalktılar. <b>Tekrar ne zaman</b> birlikte kalkacaklar?",
 ciz:t=>svg(`${yaz(640,140,"EKOK ve OBEB",{fs:84,fw:800,c:"#2563c9",st:op(t,0,1)})}<g style="${op(t,.8,1)}">${yaz(470,320,"🚌",{fs:110})}${yaz(470,400,"4 dk'da bir",{fs:28})}${yaz(810,320,"🚍",{fs:110})}${yaz(810,400,"6 dk'da bir",{fs:28})}</g>`)});

sahne({anim:7,baslik:"Katları yaz",yazi:"Bir sayının <b>katları</b>, o sayının 1, 2, 3, ... ile çarpımlarıdır. 4'ün ve 6'nın katlarını yazalım. İkisinde de bulunan sayılar <b>ortak katlardır</b>: 12, 24, ...",
 ciz:t=>svg(SATIR(110,"4:",[4,8,12,16,20,24,28,32,36],t,.3,[12,24,36],"#2563c9")+SATIR(240,"6:",[6,12,18,24,30,36],t,2.8,[12,24,36],"#c2417a")+yaz(640,380,"Ortak katlar: 12, 24, 36, ...",{fs:34,fw:800,c:"#c8661a",st:op(t,5.6)}))});

sahne({anim:4,baslik:"EKOK",yazi:"Ortak katların <b>en küçüğüne</b> <b>EKOK</b> (en küçük ortak kat) denir. EKOK(4, 6) = <b>12</b>. Otobüsler <b>12 dakika sonra</b> yine birlikte kalkar!",
 ciz:t=>svg(`${yaz(640,130,"EKOK(4, 6) = 12",{fs:76,fw:800,c:"#2563c9",st:op(t,0)})}${yaz(640,230,"En Küçük Ortak Kat",{fs:34,fw:400,st:op(t,.6)})}<g style="${op(t,1.6)}">${yaz(540,360,"🚌🚍",{fs:80})}${yaz(780,350,"⏰ 12 dk",{fs:46,fw:800,c:"#c8661a"})}</g>`)});

sahne({anim:2.5,baslik:"Şimdi OBEB",yazi:"Bir terzinin <b>12 m</b> ve <b>18 m</b> uzunluğunda iki kumaşı var. Hiç artmayacak şekilde, <b>eşit ve olabildiğince uzun</b> parçalara kesecek. Her parça kaç metre olmalı?",
 ciz:t=>svg(`<g style="${op(t,0)}"><rect x="200" y="120" width="${12*42}" height="60" rx="8" fill="#8ec5ff" stroke="#2563c9" stroke-width="3"/>${yaz(200+12*21,160,"12 m",{fs:28})}</g><g style="${op(t,.6)}"><rect x="200" y="240" width="${18*42}" height="60" rx="8" fill="#f7a1c4" stroke="#c2417a" stroke-width="3"/>${yaz(200+18*21,280,"18 m",{fs:28})}</g>${yaz(1100,220,"✂️",{fs:80,st:op(t,1.2)})}`)});

sahne({anim:7,baslik:"Bölenleri yaz",yazi:"Bir sayıyı <b>tam bölen</b> sayılara o sayının <b>bölenleri</b> denir. 12'nin ve 18'in bölenlerini yazalım. Ortak bölenler: <b>1, 2, 3, 6</b>.",
 ciz:t=>svg(SATIR(110,"12:",[1,2,3,4,6,12],t,.3,[1,2,3,6],"#2563c9")+SATIR(240,"18:",[1,2,3,6,9,18],t,2.6,[1,2,3,6],"#c2417a")+yaz(640,380,"Ortak bölenler: 1, 2, 3, 6",{fs:34,fw:800,c:"#c8661a",st:op(t,5.4)}))});

sahne({anim:6,baslik:"OBEB",yazi:"Ortak bölenlerin <b>en büyüğüne</b> <b>OBEB</b> (en büyük ortak bölen) denir. OBEB(12, 18) = <b>6</b>. Terzi kumaşları <b>6 metrelik</b> parçalara keser: 2 + 3 = 5 parça.",
 ciz:t=>{const k=p(t,1.6,2);let g=yaz(640,60,"OBEB(12, 18) = 6",{fs:56,fw:800,c:"#2563c9",st:op(t,0)});
  for(let i=0;i<2;i++)g+=`<rect x="${200+i*(6*42+k*20)}" y="140" width="${6*42}" height="60" rx="8" fill="#8ec5ff" stroke="#2563c9" stroke-width="3"/>`;
  for(let i=0;i<3;i++)g+=`<rect x="${200+i*(6*42+k*20)}" y="260" width="${6*42}" height="60" rx="8" fill="#f7a1c4" stroke="#c2417a" stroke-width="3"/>`;
  return svg(g+yaz(640,410,"Her parça 6 m · toplam 5 parça",{fs:32,fw:700,c:"#c8661a",st:op(t,4)}))}});

sahne({anim:4,baslik:"Hangisini kullanayım?",yazi:"<b>“Tekrar birlikte, aynı anda, en az kaç”</b> soruları → <b>EKOK</b>. <b>“Eşit parçalara böl, en büyük, en az sayıda parça”</b> soruları → <b>OBEB</b>.",
 ciz:t=>svg(`${kart(100,30,500,330,"EKOK",yaz(350,150,"🚌⏰🔔",{fs:70})+yaz(350,230,"tekrar buluşma",{fs:26,fw:400})+yaz(350,270,"aynı anda olma",{fs:26,fw:400})+yaz(350,310,"sonuç sayılardan büyük",{fs:24,c:"#2563c9"}),t,0,"#2563c9")}
 ${kart(680,30,500,330,"OBEB",yaz(930,150,"✂️🧵🍫",{fs:70})+yaz(930,230,"eşit parçalara bölme",{fs:26,fw:400})+yaz(930,270,"en büyük parça",{fs:26,fw:400})+yaz(930,310,"sonuç sayılardan küçük",{fs:24,c:"#c2417a"}),t,1.2,"#c2417a")}`)});

sahne({anim:3,yazi:"İpucu: EKOK, sayıların <b>en büyüğüne eşit ya da ondan büyüktür</b>. OBEB, sayıların <b>en küçüğüne eşit ya da ondan küçüktür</b>. Sonucunu böyle kontrol edebilirsin!",
 ciz:t=>svg(`${kutu(200,60,880,300,{r:30,s:"#1d8a4b",sw:4,f:"#f2fbf5",st:op(t,0)})}${yaz(640,140,"✅ KONTROL",{fs:44,fw:800,c:"#1d8a4b",st:op(t,.3)})}${yaz(640,230,"EKOK(4, 6) = 12 ≥ 6",{fs:36,fw:700,c:"#2563c9",st:op(t,.9)})}${yaz(640,300,"OBEB(12, 18) = 6 ≤ 12",{fs:36,fw:700,c:"#c2417a",st:op(t,1.6)})}`)});
