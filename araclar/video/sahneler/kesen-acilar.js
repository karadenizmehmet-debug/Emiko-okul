/* Matematik 6 · 3. Tema · Paralel doğrular ve kesen */
meta({etiket:"Matematik · Geometrik Şekiller",renk:"#2563c9",baslik:"Paraleller ve Kesen"});
const A0=60;
function KESEN(t,grup,aci=A0,o={}){const r=aci*Math.PI/180,dx=Math.cos(r),dy=-Math.sin(r),tn=Math.tan(r);const k1=[640+95/tn,110],k2=[640-95/tn,300];
 const bis=[aci/2,(aci+180)/2,180+aci/2,270+aci/2],ang=[aci,180-aci,aci,180-aci];
 let g=`<line x1="120" y1="110" x2="1160" y2="110" stroke="#1b2a4a" stroke-width="5"/><line x1="120" y1="300" x2="1160" y2="300" stroke="#1b2a4a" stroke-width="5"/>
 ${yaz(130,98,"d₁",{fs:26,a:"start"})}${yaz(130,288,"d₂",{fs:26,a:"start"})}<line x1="${k1[0]+dx*120}" y1="${110+dy*120}" x2="${k2[0]-dx*120}" y2="${300-dy*120}" stroke="#c23a3a" stroke-width="5" style="opacity:${o.kesen??1}"/>`;
 if(o.etiket!==false)[k1,k2].forEach((K,j)=>bis.forEach((b,q)=>{const i=j*4+q,on=grup.some(gr=>gr.includes(i));const br=b*Math.PI/180;const x=K[0]+52*Math.cos(br),y=K[1]-52*Math.sin(br);
  const renk=on?(grup.find(gr=>gr.includes(i)).renk||"#c8661a"):"#fff";g+=`<g style="opacity:${o.op?o.op(i):1}"><circle cx="${x}" cy="${y}" r="28" fill="${renk}" stroke="#d3dcea" stroke-width="2"/>${yaz(x,y+7,o.sayi===false?"?":ang[q]+"°",{fs:20,c:on?"#fff":"#1b2a4a"})}</g>`}));
 return g}
const G=(arr,renk)=>Object.assign(arr,{renk});

sahne({anim:3,yazi:"Demir yolu rayları gibi hiç kesişmeyen doğrulara <b>paralel doğrular</b> denir. Onları kesen doğruya <b>kesen</b> denir. Kesen, iki kesişme noktasında toplam <b>sekiz açı</b> oluşturur.",
 ciz:t=>svg(`<g transform="translate(0 10)" style="${op(t,.2)}">${KESEN(t,[],A0,{kesen:p(t,1.2),sayi:false,op:i=>p(t,1.6+i*.12,.4)})}</g>`)});

sahne({anim:4,baslik:"Sekiz açı, iki ölçü",yazi:"Kesen 60° ile geçerse sekiz açının hepsi ya <b>60°</b> ya da <b>120°</b> olur. Dar görünenler birbirine, geniş görünenler birbirine <b>eşittir</b>. 60 + 120 = 180.",
 ciz:t=>svg(`<g transform="translate(0 10)">${KESEN(t,[G([0,2,4,6],"#2563c9"),G([1,3,5,7],"#c8661a")],A0,{op:i=>p(t,.3+i*.2,.5)})}</g>${yaz(640,440,"🔵 60°   🟠 120°",{fs:32,fw:700,st:op(t,2.6)})}`)});

sahne({anim:3,baslik:"Yöndeş açılar",yazi:"<b>Yöndeş açılar</b> kesenin aynı tarafında, iki köşede <b>aynı konumdadır</b>. Üstteki köşeyi aşağı kaydırsan üst üste gelirler: <b>eşittirler</b>.",
 ciz:t=>svg(`<g transform="translate(0 10)">${KESEN(t,[G([0,4],"#c8661a")],A0)}</g>${yaz(640,440,"Yöndeş: eşit",{fs:34,fw:800,c:"#c8661a",st:op(t,1.5)})}`)});

sahne({anim:3,baslik:"İç ters açılar",yazi:"<b>İç ters açılar</b> iki paralelin <b>arasında</b> ve kesenin <b>farklı taraflarındadır</b>. Z harfinin köşeleri gibi: <b>eşittirler</b>.",
 ciz:t=>svg(`<g transform="translate(0 10)">${KESEN(t,[G([2,4],"#1d8a4b")],A0)}</g>${yaz(640,440,"İç ters: eşit (Z harfi)",{fs:34,fw:800,c:"#1d8a4b",st:op(t,1.5)})}`)});

sahne({anim:3,baslik:"Dış ters açılar",yazi:"<b>Dış ters açılar</b> iki paralelin <b>dışında</b> ve kesenin <b>farklı taraflarındadır</b>. Onlar da <b>eşittir</b>.",
 ciz:t=>svg(`<g transform="translate(0 10)">${KESEN(t,[G([0,6],"#8a5ac2")],A0)}</g>${yaz(640,440,"Dış ters: eşit",{fs:34,fw:800,c:"#8a5ac2",st:op(t,1.5)})}`)});

sahne({anim:3,baslik:"Yan yana açılar",yazi:"Aynı köşede bir doğru üzerinde <b>yan yana</b> duran iki açının toplamı <b>180°</b>'dir. Bunlara <b>komşu bütünler</b> açılar denir.",
 ciz:t=>svg(`<g transform="translate(0 10)">${KESEN(t,[G([0,1],"#c23a3a")],A0)}</g>${yaz(640,440,"60° + 120° = 180°",{fs:34,fw:800,c:"#c23a3a",st:op(t,1.5)})}`)});

sahne({anim:5,baslik:"Soru çözelim",yazi:"d₁ // d₂ ve bir açı <b>72°</b> ise öbür açıları bul. Ona eş olanlar <b>72°</b>, yanındakiler 180 − 72 = <b>108°</b>. Tek bir açı bilmek hepsini bulmaya yeter!",
 ciz:t=>svg(`<g transform="translate(0 10)">${KESEN(t,[G([0,2,4,6],"#2563c9"),G([1,3,5,7],"#c8661a")],72,{op:i=>i===0?1:p(t,1+i*.3,.5)})}</g>`)});

sahne({anim:3,yazi:"Dikkat! Bu eşitlikler yalnızca doğrular <b>paralel</b> olduğunda geçerlidir. Doğrular paralel değilse yöndeş açılar eşit olmaz.",
 ciz:t=>svg(`${kutu(240,40,800,340,{r:30,s:"#c23a3a",sw:4,f:"#fff5f5",st:op(t,0)})}${yaz(640,120,"⚠️ TUZAK",{fs:46,fw:800,c:"#c23a3a",st:op(t,.3)})}${yaz(640,230,"d₁ // d₂ şart!",{fs:56,fw:800,st:op(t,.9)})}${yaz(640,320,"Paralel değilse eşitlik yok",{fs:32,fw:700,c:"#c23a3a",st:op(t,1.8)})}`)});
