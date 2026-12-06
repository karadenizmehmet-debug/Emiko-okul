/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/* ====================== SOSYAL BİLGİLER · ETKİLEŞİMLİ PARÇALAR ====================== */
const SFT='font-family="Lexend"';

/* 1) Elif'in grupları ve rolleri: zaman içinde değişim */
W.rolAgi=el=>{
  const D=[
    {y:5,nt:"Elif henüz anaokulunda. Gruplarının sayısı az, rollerinin çoğu ailesiyle ilgili.",g:[["Aile","çocuk"],["Anaokulu","öğrenci"],["Mahalle","oyun arkadaşı"]]},
    {y:11,nt:"Kardeşi doğdu, Elif artık abla. Ortaokula başladı, sınıf başkanı seçildi, voleybol takımına girdi. Grupları da rolleri de çoğaldı.",g:[["Aile","abla"],["Okul","6. sınıf öğrencisi"],["Sınıf","sınıf başkanı"],["Spor kulübü","voleybolcu"],["Arkadaşlar","yakın arkadaş"]]},
    {y:17,nt:"Lisede okuyor. Hafta sonları bir çevre derneğinde gönüllü. İlk kez bir yazılımcılık kursuna katıldı.",g:[["Aile","abla, torun"],["Lise","öğrenci"],["Çevre derneği","gönüllü"],["Kurs","kursiyer"],["Arkadaşlar","arkadaş"]]},
    {y:32,nt:"Öğretmen oldu, evlendi, bir çocuk annesi. Aynı aile grubunda yeni roller kazandı: eş ve anne.",g:[["Aile","anne, eş, evlat"],["Okul","öğretmen"],["Apartman","yönetici"],["Kızılay","gönüllü"],["Veli grubu","veli"]]},
    {y:66,nt:"Emekli oldu. Öğretmenlik rolü bitti; büyükanne rolü başladı. Mahallede kurs veren bir gönüllü oldu.",g:[["Aile","büyükanne, anne"],["Emekliler derneği","üye"],["Mahalle","komşu, kurs gönüllüsü"],["Halk eğitim","kursiyer"]]}];
  const C=["var(--d-sos)","var(--disp)","var(--ok)","var(--force)","var(--know)"];
  let k=1;
  el.innerHTML=`<div class="seg" id="rS">${D.map((d,i)=>`<button data-k="${i}" aria-pressed="${i===k}">${d.y} yaş</button>`).join("")}</div>
  <div class="svgbox"><svg id="rG" viewBox="0 0 380 260" role="img" aria-label="Elif'in gruplarını ve rollerini gösteren ağ"></svg></div>
  <div class="say" id="rY"></div>`;
  function draw(){
    const d=D[k],n=d.g.length;let s=gridBg(380,260);
    d.g.forEach((g,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=190+Math.cos(a)*128,y=130+Math.sin(a)*92;
      s+=`<line x1="190" y1="130" x2="${x}" y2="${y}" stroke="${C[i%5]}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
      s+=`<rect x="${x-58}" y="${y-22}" width="116" height="44" rx="10" fill="var(--surface)" stroke="${C[i%5]}" stroke-width="2.5"/>
      <text x="${x}" y="${y-5}" text-anchor="middle" font-size="11" font-weight="700" fill="${C[i%5]}" ${SFT}>${g[0]}</text>
      <text x="${x}" y="${y+12}" text-anchor="middle" font-size="10.5" fill="var(--ink)" ${SFT}>${g[1]}</text>`});
    s+=`<circle cx="190" cy="130" r="30" fill="var(--d-sos)"/><text x="190" y="127" text-anchor="middle" font-size="13" font-weight="700" fill="var(--paper)" ${SFT}>Elif</text><text x="190" y="143" text-anchor="middle" font-size="10.5" fill="var(--paper)" ${SFT}>${d.y} yaş</text>`;
    $("#rG",el).innerHTML=s;
    $("#rY",el).innerHTML=`<b>${n} grup, ${d.g.reduce((a,g)=>a+g[1].split(",").length,0)} rol.</b> ${d.nt}`;
    $$("#rS button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.k===k));
  }
  $$("#rS button",el).forEach(b=>b.onclick=()=>{k=+b.dataset.k;draw()});draw();
};

/* 2) Müzakere masası: okul bahçesi sorunu */
W.muzakere=el=>{
  const R=[
    {t:"1. Adım · Sorunu doğru tanımla",q:"Teneffüste futbol sahası hep 8. sınıflarda kalıyor; 5, 6 ve 7. sınıflar oynayamıyor. Sorunu nasıl ifade edersin?",o:[
      ["“8. sınıflar bencil, onları sahadan atalım.”",0,"Bu bir suçlama, sorun tanımı değil. Suçlayan dil karşı tarafı savunmaya iter."],
      ["“Saha bir tane, kullanmak isteyen çok. Herkesin oynayabileceği bir düzen yok.”",2,"Doğru! Kişileri değil durumu anlattın. Herkes bu cümlede kendini suçlanmış hissetmez."],
      ["“Boş ver, nasılsa bir yıl sonra biz büyük olacağız.”",0,"Sorunu görmezden gelmek onu çözmez; sonraki küçük sınıflar aynı haksızlığı yaşar."]]},
    {t:"2. Adım · Tarafları dinle",q:"Sınıf temsilcileri toplandı. 8. sınıf temsilcisi “Sınava hazırlanıyoruz, tek rahatladığımız an teneffüs.” diyor. Ne yaparsın?",o:[
      ["Sözünü keser, kendi isteğini tekrar söylersin.",0,"Dinlemeden müzakere olmaz. Karşı taraf da seni dinlemez."],
      ["Gerekçesini anladığını söyler, sonra kendi sınıfının ihtiyacını anlatırsın.",2,"Harika! Empati kurdun ve ihtiyacını saygıyla dile getirdin. Müzakerenin kalbi budur."],
      ["“Peki, siz oynayın.” deyip vazgeçersin.",1,"Kavga çıkmadı ama senin ihtiyacın yok sayıldı. Uzlaşma iki tarafın da kazanmasıdır."]]},
    {t:"3. Adım · Ortak çözüm bul",q:"Hangi öneri herkesin ihtiyacını gözetir?",o:[
      ["Saha sadece 8. sınıflara verilsin.",0,"Bir tarafın kazandığı, diğerlerinin kaybettiği bir karar uzlaşma değildir."],
      ["Haftanın günleri sınıf seviyelerine paylaştırılsın; liste panoya asılsın, okul meclisi bir ay sonra değerlendirsin.",2,"Mükemmel! Adil, uygulanabilir ve sonradan değerlendirilebilir bir çözüm. Okul meclisi de işin içinde."],
      ["Futbol tamamen yasaklansın, kimse oynamasın.",0,"Sorunu çözmek yerine herkesi kaybettiren bir karar. Kimse memnun kalmaz."]]}];
  let r=0,pt=0,done=[];
  el.innerHTML=`<div class="tlcard" id="mC"></div><div class="opts" id="mO"></div><div id="mF"></div>
  <div class="readout"><span class="pill accp" id="mP"></span></div><div class="ctrls"><button class="btn" id="mN" hidden>Sonraki adım →</button><button class="btn ghost" id="mR">Baştan</button></div>`;
  function show(){
    const x=R[r];$("#mC",el).innerHTML=`<span class="pill accp">${x.t}</span><p>${x.q}</p>`;
    $("#mO",el).innerHTML=x.o.map((o,i)=>`<button class="opt" data-k="${i}"><span class="L">${"ABC"[i]}</span><span>${o[0]}</span></button>`).join("");
    $("#mF",el).innerHTML="";$("#mN",el).hidden=true;meter();
    $$("#mO .opt",el).forEach(b=>b.onclick=()=>{if(done[r]!=null)return;const i=+b.dataset.k,o=x.o[i];done[r]=o[1];pt+=o[1];
      b.classList.add(o[1]===2?"right":"wrong");$$("#mO .opt",el).forEach(q=>q.disabled=true);
      $("#mF",el).innerHTML=`<div class="fb ${o[1]===2?"ok":"no"}"><b>${o[1]===2?"Uzlaşmaya bir adım daha!":"Bir daha düşün."}</b>${o[2]}</div>`;
      meter();if(r<R.length-1)$("#mN",el).hidden=false;else $("#mF",el).innerHTML+=`<div class="say" style="margin-top:8px">${pt===6?"Tebrikler! Bütün adımlarda uzlaşmacı davrandın. Okulunun sorunu çözüldü.":"Müzakere bitti. Puanın "+pt+"/6. Baştan deneyip herkesin kazandığı yolu bulabilirsin."}</div>`});
  }
  function meter(){$("#mP",el).textContent=`Uzlaşma ölçer: ${"●".repeat(pt)}${"○".repeat(6-pt)} ${pt}/6`}
  $("#mN",el).onclick=()=>{r++;show()};$("#mR",el).onclick=()=>{r=0;pt=0;done=[];show()};show();
};

/* 3) Paralel-meridyen gezgini (şematik dünya haritası) */
W.koordinat=el=>{
  const K={"Kuzey Amerika":[[-165,65],[-140,70],[-95,75],[-65,62],[-55,50],[-80,30],[-81,25],[-97,18],[-80,8],[-105,20],[-118,33],[-125,45],[-135,57]],
    "Güney Amerika":[[-80,10],[-60,10],[-35,-6],[-40,-22],[-58,-38],[-68,-55],[-75,-45],[-71,-18],[-81,-5]],
    "Avrupa":[[-10,37],[-9,44],[-4,48],[5,52],[9,57],[5,62],[15,70],[30,71],[45,68],[60,68],[60,50],[50,46],[40,42],[29,41],[26,40],[23,36],[15,38],[10,44],[3,43],[-5,36]],
    "Afrika":[[-17,15],[-13,27],[-6,35],[10,37],[32,31],[34,28],[43,12],[51,12],[40,-15],[32,-28],[20,-35],[14,-23],[12,-5],[9,4],[-8,4]],
    "Asya":[[60,68],[100,77],[140,72],[180,68],[170,60],[140,52],[130,42],[122,30],[109,20],[105,9],[100,2],[96,16],[88,22],[78,8],[72,20],[57,24],[52,17],[43,12],[34,28],[36,36],[29,41],[40,42],[50,46],[60,50]],
    "Okyanusya":[[114,-22],[130,-12],[142,-11],[153,-27],[147,-39],[135,-35],[115,-34]],
    "Grönland":[[-55,60],[-22,70],[-30,83],[-70,80]]};
  const OK=[["Büyük Okyanus",-150,0],["Atlas Okyanusu",-35,25],["Hint Okyanusu",78,-25],["Güney Okyanusu",-20,-58],["Kuzey Buz Denizi",-10,80]];
  const KA=[["Kuzey Amerika",-100,48],["Güney Amerika",-60,-15],["Avrupa",15,52],["Afrika",20,8],["Asya",95,50],["Okyanusya",134,-25],["Antarktika",40,-76]];
  const X=b=>10+(b+180)/360*360,Y=e=>10+(90-e)/180*180;
  let e=39,b=35,lab=true;
  el.innerHTML=`<div class="svgbox"><svg id="kS" viewBox="0 0 380 200" role="img" aria-label="Paralel ve meridyenlerle şematik dünya haritası"></svg></div>
  <div class="ctrls"><label for="kE">Enlem <input type="range" id="kE" min="-80" max="80" value="39"></label><label for="kB">Boylam <input type="range" id="kB" min="-175" max="175" value="35"></label></div>
  <div class="ctrls"><button class="btn" id="kT">Türkiye'ye git</button><button class="btn ghost" id="kL">Adları gizle</button></div>
  <div class="readout" id="kR"></div><div class="say" id="kY"></div>`;
  const poly=p=>p.map(q=>X(q[0]).toFixed(1)+","+Y(q[1]).toFixed(1)).join(" ");
  function draw(){
    let s=`<rect x="10" y="10" width="360" height="180" fill="color-mix(in srgb,var(--disp) 14%,var(--paper))"/>`;
    for(let p=-60;p<=60;p+=30)s+=`<line x1="10" x2="370" y1="${Y(p)}" y2="${Y(p)}" stroke="${p===0?"var(--force)":"var(--muted)"}" stroke-width="${p===0?1.6:.6}" stroke-dasharray="${p===0?"":"3 3"}"/>`;
    for(let m=-150;m<=150;m+=30)s+=`<line y1="10" y2="190" x1="${X(m)}" x2="${X(m)}" stroke="${m===0?"var(--force)":"var(--muted)"}" stroke-width="${m===0?1.6:.6}" stroke-dasharray="${m===0?"":"3 3"}"/>`;
    Object.values(K).forEach(p=>s+=`<polygon points="${poly(p)}" fill="color-mix(in srgb,var(--ok) 45%,var(--paper))" stroke="var(--ok)" stroke-width=".8"/>`);
    s+=`<rect x="10" y="${Y(-65)}" width="360" height="${Y(-90)-Y(-65)}" fill="color-mix(in srgb,var(--ink) 8%,var(--paper))" stroke="var(--muted)" stroke-width=".6"/>`;
    s+=`<rect x="${X(26)}" y="${Y(42)}" width="${X(45)-X(26)}" height="${Y(36)-Y(42)}" fill="var(--force)" fill-opacity=".35" stroke="var(--force)" stroke-width="1.2"/>`;
    if(lab){KA.forEach(a=>s+=`<text x="${X(a[1])}" y="${Y(a[2])}" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)" ${SFT}>${a[0]}</text>`);
      OK.forEach(a=>s+=`<text x="${X(a[1])}" y="${Y(a[2])}" text-anchor="middle" font-size="7.5" font-style="italic" fill="var(--disp)" ${SFT}>${a[0]}</text>`)}
    s+=`<text x="${X(0)+3}" y="18" font-size="7" fill="var(--force)" ${SFT}>Başlangıç meridyeni 0°</text><text x="14" y="${Y(0)-3}" font-size="7" fill="var(--force)" ${SFT}>Ekvator 0°</text>`;
    s+=`<line x1="${X(b)}" x2="${X(b)}" y1="10" y2="190" stroke="var(--acc)" stroke-width="1.4"/><line y1="${Y(e)}" y2="${Y(e)}" x1="10" x2="370" stroke="var(--acc)" stroke-width="1.4"/><circle cx="${X(b)}" cy="${Y(e)}" r="5" fill="var(--acc)" stroke="var(--paper)" stroke-width="1.5"/>`;
    $("#kS",el).innerHTML=s;
    const ey=e>0?"Kuzey":e<0?"Güney":"Ekvator üzeri",by=b>0?"Doğu":b<0?"Batı":"Başlangıç meridyeni",tr=e>=36&&e<=42&&b>=26&&b<=45;
    $("#kR",el).innerHTML=`<span class="pill accp">${Math.abs(e)}° ${e>0?"K":e<0?"G":""} enlemi</span><span class="pill accp">${Math.abs(b)}° ${b>0?"D":b<0?"B":""} boylamı</span><span class="pill ${tr?"okp":""}">${tr?"Türkiye'nin aralığında":"Türkiye dışında"}</span>`;
    $("#kY",el).innerHTML=`Nokta <b>${ey}${e?" Yarım Küre":""}</b> ve <b>${by}${b?" Yarım Küre":""}</b>'de. ${tr?"Türkiye 36°-42° kuzey paralelleri ile 26°-45° doğu meridyenleri arasındadır. Kırmızı alan bu aralığı gösterir.":"Kaydırıcıları oynatarak noktayı kırmızı alana (Türkiye) taşı."} <span style="color:var(--muted)">Harita şematiktir, gerçek ölçekte değildir.</span>`;
  }
  $("#kE",el).oninput=ev=>{e=+ev.target.value;draw()};$("#kB",el).oninput=ev=>{b=+ev.target.value;draw()};
  $("#kT",el).onclick=()=>{e=39;b=35;$("#kE",el).value=39;$("#kB",el).value=35;draw()};
  $("#kL",el).onclick=ev=>{lab=!lab;ev.target.textContent=lab?"Adları gizle":"Adları göster";draw()};draw();
};

/* 4) Doğal çevre → beşerî çevre: bölge kartları */
W.cevreBag=el=>{
  const B=[
    ["Karadeniz","Her mevsim yağışlı, dağlar kıyıya paralel, yamaçlar ormanlık.","Yamaçlarda çay ve fındık tarımı; dağınık köy yerleşmeleri, yayla evleri.","Yağış bol ama düz arazi az. Bu yüzden tarım eğimli yamaçlarda, evler de birbirinden uzak."],
    ["Akdeniz","Yazları sıcak-kuru, kışları ılık-yağışlı. Kıyıda maki bitki örtüsü.","Turunçgil, muz, seracılık ve deniz turizmi. Yaz aylarında nüfus artar.","Kışın don olmaması örtü altı tarıma, uzun ve güneşli yaz turizme imkân verir."],
    ["Ege","Dağlar kıyıya dik uzanır, ovalar denize açılır. İklim ılıman.","Zeytin, incir, üzüm, pamuk; limanlar ve ticaret. Kıyı kentleri kalabalık.","Denize dik dağlar deniz etkisini içerilere taşır; verimli ovalar tarımı ve ticareti geliştirir."],
    ["Marmara","İki kıtayı ve iki denizi bağlayan boğazlar. Ilıman iklim.","Sanayi, ticaret, ulaşım. Türkiye'nin en kalabalık bölgesi.","Kara ve deniz yollarının kesiştiği yer olması fabrikaları, limanları ve iş arayan insanları çeker."],
    ["İç Anadolu","Az yağış, kışları soğuk-yazları sıcak karasal iklim. Bozkır.","Buğday, arpa gibi tahıllar ve küçükbaş hayvancılık. Toplu köy yerleşmeleri.","Yağış az olduğu için orman yetişmez; az suyla yetişen tahıl tarımı ve meraya dayalı hayvancılık öne çıkar."],
    ["Doğu Anadolu","Yüksek ve dağlık, kışlar çok soğuk ve uzun. Yazın gür çayırlar.","Büyükbaş hayvancılık, yaylacılık. Nüfus seyrek.","Engebe ve soğuk tarımı zorlaştırır; yaz çayırları ise hayvancılık için idealdir."],
    ["Güneydoğu Anadolu","Yazları çok sıcak ve kuru, geniş düzlükler.","Barajlarla sulanan pamuk, mercimek, Antep fıstığı. GAP ile tarım ve sanayi gelişti.","Düz ve sıcak topraklar barajlarla sulanınca verimli tarım alanlarına dönüştü: İnsan doğal çevreyi değiştirdi."]];
  let k=0;
  el.innerHTML=`<div class="seg" id="cS">${B.map((x,i)=>`<button data-k="${i}" aria-pressed="${i===0}">${x[0]}</button>`).join("")}</div>
  <div class="chain" id="cC" style="margin-top:10px"></div><div class="say" id="cY"></div>`;
  function draw(){const x=B[k];
    $("#cC",el).innerHTML=`<div class="st"><b>Doğal çevre</b><span>${x[1]}</span></div><div class="ar">→</div><div class="st"><b>Beşerî çevre</b><span>${x[2]}</span></div>`;
    $("#cY",el).innerHTML=`<b>Neden?</b> ${x[3]}`;$$("#cS button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.k===k))}
  $$("#cS button",el).forEach(b=>b.onclick=()=>{k=+b.dataset.k;draw()});draw();
};

/* 5) Türk dünyası iş birliği kartları */
W.turkDunya=el=>{
  const T=[
    ["Türk Devletleri Teşkilatı","Kuruluş: 2009, Nahçıvan Anlaşması (önceki adı Türk Keneşi; 2021'den beri bu adla).","Türk devletlerinin siyaset, ekonomi, eğitim ve kültür alanında birlikte çalışmasını sağlar. Üyeler: Türkiye, Azerbaycan, Kazakistan, Kırgızistan, Özbekistan."],
    ["TÜRKSOY","Türk Kültürü Uluslararası Teşkilatı, 1993.","Türk dünyasının ortak kültürünü, sanatını ve dilini korur ve tanıtır. Her yıl bir şehri “Türk Dünyası Kültür Başkenti” seçer."],
    ["TİKA","Türk İşbirliği ve Koordinasyon Ajansı, 1992.","Okul, hastane, su kuyusu, kütüphane gibi projelerle kardeş ülkelere destek olur; tarihî eserleri onarır."],
    ["Yunus Emre Enstitüsü","Türkiye'nin kültür kurumu, 2007.","Dünyanın birçok ülkesinde Türkçe kursları açar; Türk kültürünü, sanatını ve mutfağını tanıtır."],
    ["Dünya Göçebe Oyunları","İlki 2014'te Kırgızistan'da düzenlendi.","Atlı okçuluk, güreş, kökbörü gibi ata sporlarını yaşatır; Türk dünyasının gençlerini bir araya getirir."],
    ["Ortak değerler","Nevruz, Dede Korkut, Manas Destanı, Nasreddin Hoca, Yunus Emre.","Aynı bayramı kutlamak, aynı hikâyeleri anlatmak gönül bağını güçlendirir. Nasreddin Hoca'nın şehri Akşehir'de her yıl uluslararası şenlik yapılır."]];
  let k=0;
  el.innerHTML=`<div class="seg" id="tS">${T.map((x,i)=>`<button data-k="${i}" aria-pressed="${i===0}">${x[0]}</button>`).join("")}</div><div class="tlcard" id="tC" style="margin-top:10px"></div>`;
  function draw(){const x=T[k];$("#tC",el).innerHTML=`<span class="pill accp">${x[1]}</span><h3>${x[0]}</h3><p>${x[2]}</p>`;$$("#tS button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.k===k))}
  $$("#tS button",el).forEach(b=>b.onclick=()=>{k=+b.dataset.k;draw()});draw();
};

/* İlk Türk devletleri (SB.6.3.1) */
W.ilkDevlet=el=>{
  const D=[
    ["Asya Hun Devleti","Bilinen ilk Türk devleti · en parlak dönemi Mete Han (MÖ 209'dan itibaren)",[["Askerî","Onlu sistem: 10, 100, 1000, 10 000 kişilik birlikler; atlı okçular"],["Yönetim","Kurultay; ülkenin doğu-batı diye ikiye ayrılması"],["Ekonomi","İpek Yolu'nun denetimi, hayvancılık"],["Not","Çinliler Seddi, Hun akınlarına karşı genişletti"]]],
    ["Göktürk Devleti","552 · Bumin Kağan · “Türk” adını devlet adı olarak kullanan ilk devlet",[["Yazı","Göktürk alfabesi; Orhun Yazıtları (Bilge Kağan, Kül Tigin, Tonyukuk)"],["Yönetim","Kut anlayışı, töre, kurultay; ikili teşkilat"],["Kültür","Ergenekon Destanı; balbal ve kurganlar"],["Not","Orhun Yazıtları Türk adının geçtiği ilk Türkçe yazılı belgelerdir"]]],
    ["Uygur Devleti","744 · yerleşik hayata geçen Türk devleti",[["Yaşam","Tarım, şehirler, tapınak ve saraylar; yerleşik hayat"],["Yazı","Uygur alfabesi; kâğıt ve tahta kalıplarla baskı"],["Sanat","Duvar resimleri (fresk), minyatür, kitap süsleme"],["Not","Yerleşik hayat, konargöçer yaşamdan farklı bir kültür doğurdu"]]]];
  let k=0;
  el.innerHTML=`<div class="seg" id="idS">${D.map((d,i)=>`<button data-k="${i}">${d[0]}</button>`).join("")}</div><div class="tlcard" id="idC" style="margin-top:10px"></div>`;
  function draw(){const d=D[k];$("#idC",el).innerHTML=`<span class="pill accp">${d[1]}</span><h3>${d[0]}</h3>${d[2].map(x=>`<p><b>${x[0]}:</b> ${x[1]}</p>`).join("")}`;$$("#idS button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.k===k))}
  $$("#idS button",el).forEach(b=>b.onclick=()=>{k=+b.dataset.k;draw()});draw();
};

/* Miras haritası: altı alan (SB.6.3.2) */
W.mirasAlan=el=>{
  const A=[
    ["Eğitim","Suffa (ilk eğitim yeri), Beytülhikme, Nizamiye Medreseleri. Bilgi herkese açık hâle geldi."],
    ["Bilim","Harezmi: cebir, algoritma · İbn Sina: tıp ansiklopedisi · Biruni: Dünya'nın çapını hesapladı. Rasathaneler kuruldu."],
    ["Hukuk","Medine Sözleşmesi ile farklı toplulukların hakları yazıya geçti; adalet ve kayıt düzeni (divan) kuruldu."],
    ["Kültür","Hicri takvim, kâğıt atölyeleri, büyük kütüphaneler; çeviri hareketiyle eski bilgiler korundu."],
    ["Sanat","Hat (güzel yazı), tezhip, çini; geometrik süslemeler."],
    ["Mimari","Kubbetü's-Sahra, Emevi Camii; medrese, hastane ve kervansaray gibi kamu yapıları."]];
  let k=0;
  el.innerHTML=`<div class="seg" id="maS">${A.map((a,i)=>`<button data-k="${i}">${a[0]}</button>`).join("")}</div><div class="tlcard" id="maC" style="margin-top:10px"></div>`;
  function draw(){$("#maC",el).innerHTML=`<h3>${A[k][0]}</h3><p>${A[k][1]}</p>`;$$("#maS button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.k===k))}
  $$("#maS button",el).forEach(b=>b.onclick=()=>{k=+b.dataset.k;draw()});draw();
};

/* İslamiyet öncesi / sonrası (SB.6.3.3) */
W.onceSonra=el=>{
  const R=[["İnanç","Gök Tengri; tek ve yüce Tanrı, ahiret inancı","İslamiyet; Allah inancı, namaz, oruç"],
    ["Defin","Kurgan mezarlar, balbal, yuğ töreni","İslami usulle defin; kümbet ve türbeler"],
    ["Yazı","Göktürk ve Uygur alfabeleri","Arap alfabesi; Türkçe eserler bu alfabeyle yazıldı"],
    ["Mimari","Çadır, otağ; Uygurlarda tapınak","Cami, medrese, kervansaray, kümbet"],
    ["Eğitim","Usta-çırak, sözlü kültür","Medreseler; Nizamiye"],
    ["Edebiyat","Sözlü destanlar (Oğuz Kağan, Ergenekon)","Kutadgu Bilig, Divanü Lügati't-Türk, Divan-ı Hikmet"],
    ["Devam eden","Töre, misafirperverlik, at sevgisi, kahramanlık","Bu değerler İslamiyet'le birlikte yaşamaya devam etti"]];
  let k=0,sonra=false;
  el.innerHTML=`<div class="ctrls"><span class="seg" id="osA">${R.map((r,i)=>`<button data-k="${i}">${r[0]}</button>`).join("")}</span></div>
  <div class="ctrls" style="margin-top:8px"><span class="seg" id="osB"><button data-s="0">İslamiyet öncesi</button><button data-s="1">İslamiyet sonrası</button></span></div><div class="tlcard" id="osC" style="margin-top:10px"></div>`;
  function draw(){const r=R[k];$("#osC",el).innerHTML=`<span class="pill ${sonra?"okp":"accp"}">${sonra?"Sonra":"Önce"}</span><h3>${r[0]}</h3><p>${sonra?r[2]:r[1]}</p>`;
    $$("#osA button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.k===k));$$("#osB button",el).forEach(b=>b.setAttribute("aria-pressed",!!+b.dataset.s===sonra))}
  $$("#osA button",el).forEach(b=>b.onclick=()=>{k=+b.dataset.k;draw()});$$("#osB button",el).forEach(b=>b.onclick=()=>{sonra=!!+b.dataset.s;draw()});draw();
};

/* Tarih şeridi: kronolojik sıralama (SB.6.3.4) */
W.tarihSerit=el=>{
  const O=[[552,"Göktürk Devleti kuruldu"],[751,"Talas Savaşı"],[1040,"Dandanakan Savaşı"],[1071,"Malazgirt Savaşı"],[1075,"Türkiye Selçuklu Devleti"],[1096,"I. Haçlı Seferi başladı"],[1176,"Miryokefalon Savaşı"]];
  let karisik,secilen;
  el.innerHTML=`<p class="say">Olaylara <b>en eskiden başlayarak</b> sırayla dokun.</p><div class="ctrls" id="tsB"></div><div class="readout" id="tsR" style="margin-top:10px"></div><div class="say" id="tsX"></div><button class="btn ghost" id="tsN" style="margin-top:8px">Karıştır, yeniden dene</button>`;
  function yeni(){karisik=[...O].sort(()=>Math.random()-.5);secilen=[];draw()}
  function draw(){
    $("#tsB",el).innerHTML=karisik.map((o,i)=>`<button class="btn ${secilen.includes(i)?"":"ghost"}" data-i="${i}" ${secilen.includes(i)?"disabled":""}>${o[1]}</button>`).join("");
    $("#tsR",el).innerHTML=secilen.map(i=>`<span class="pill okp">${karisik[i][0]} · ${karisik[i][1]}</span>`).join("");
    $$("#tsB button",el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i,bek=O[secilen.length];
      if(karisik[i][0]===bek[0]){secilen.push(i);$("#tsX",el).textContent=secilen.length===O.length?"Harika! Tarih şeridi tamam.":"Doğru, devam et.";draw()}
      else $("#tsX",el).innerHTML=`Bu olay daha <b>${karisik[i][0]>bek[0]?"yeni":"eski"}</b>. Sıradaki olayı düşün.`});
  }
  $("#tsN",el).onclick=yeni;yeni();
};

/* ===== 2. dönem ortak: sınıflandırma oyunu ===== */
function sosSinifla(el,kat,og){
  let i=0,puan=0,cev=false;const sira=og.map((_,k)=>k).sort(()=>Math.random()-.5);
  el.innerHTML=`<div class="readout"><span class="pill" id="ssN"></span><span class="pill okp" id="ssP"></span></div><div class="tlcard" id="ssQ" style="margin-top:8px"></div>
  <div class="ctrls" style="margin-top:8px" id="ssK">${kat.map((k,j)=>`<button class="btn ghost" data-j="${j}">${k}</button>`).join("")}</div><div class="say" id="ssX" style="margin-top:8px"></div><button class="btn" id="ssS" style="margin-top:8px" hidden>Sonraki →</button>`;
  function draw(){const o=og[sira[i]];cev=false;$("#ssN",el).textContent=`${i+1} / ${og.length}`;$("#ssP",el).textContent=`Doğru: ${puan}`;$("#ssQ",el).innerHTML=`<p style="font-size:1.05rem;margin:0">${o[0]}</p>`;$("#ssX",el).innerHTML="Hangi gruba girer?";$("#ssS",el).hidden=true}
  $$("#ssK button",el).forEach(b=>b.onclick=()=>{if(cev||i>=og.length)return;cev=true;const o=og[sira[i]],ok=+b.dataset.j===o[1];if(ok)puan++;$("#ssP",el).textContent=`Doğru: ${puan}`;
    $("#ssX",el).innerHTML=`${ok?'<span class="pill okp">Doğru</span>':`<span class="pill badp">Doğrusu: ${kat[o[1]]}</span>`} ${o[2]||""}`;if(i<og.length-1)$("#ssS",el).hidden=false;else $("#ssX",el).innerHTML+=` <br><b>Bitti! ${puan} / ${og.length}</b>`});
  $("#ssS",el).onclick=()=>{i++;draw()};draw();
}

/* ===== 4. Tema · Yaşayan Demokrasimiz ===== */
W.kararCark=el=>{
  const U={kamu:["Kamuoyu","Toplumun çoğunluğunun bir konudaki ortak düşüncesi. Yöneticiler kamuoyunu dikkate alır."],medya:["Medya","Gazete, televizyon, internet. Sorunları duyurur, kamuoyu oluşturur."],stk:["STK","Sivil toplum kuruluşları (dernek, vakıf, sendika). Sorunlara dikkat çeker, öneri ve kampanya hazırlar."],parti:["Siyasi partiler","Seçimlerle yönetime gelmek isteyen kuruluşlar; programlarıyla kararları etkiler, muhalefetle denetler."],hukuk:["Hukuk","Anayasa ve kanunlar. Alınan kararlar hukuka uygun olmak zorundadır."],birey:["Vatandaş","Oy kullanır, dilekçe verir, CİMER'e başvurur, görüş bildirir."]};
  const S=[["Mahalledeki boş arsaya park yapılması",["birey","stk","medya","kamu","hukuk"]],["Okul önüne yaya geçidi konması",["birey","kamu","medya","hukuk"]],["Yeni bir trafik kanunu çıkarılması",["parti","hukuk","kamu","medya"]],["Sokak hayvanları için barınak açılması",["stk","medya","kamu","birey","hukuk"]]];
  let s=0,u="kamu";
  el.innerHTML=`<div class="ctrls"><span class="seg" id="kcS">${S.map((x,i)=>`<button data-i="${i}">${x[0]}</button>`).join("")}</span></div>
  <div class="svgbox" style="margin-top:10px"><svg viewBox="0 0 360 230" id="kcG" role="img" aria-label="Karar almayı etkileyen unsurlar"></svg></div><div class="tlcard" id="kcX" style="margin-top:8px"></div>`;
  function draw(){
    const ak=S[s][1],ks=Object.keys(U);let g="";
    ks.forEach((k,i)=>{const a=i/ks.length*2*Math.PI-Math.PI/2,x=180+130*Math.cos(a),y=115+88*Math.sin(a),on=ak.includes(k);
      g+=`<line x1="180" y1="115" x2="${x}" y2="${y}" stroke="${on?"var(--acc)":"var(--line)"}" stroke-width="${on?3:1.5}"/><g data-k="${k}" style="cursor:pointer"><rect x="${x-52}" y="${y-15}" width="104" height="30" rx="15" fill="${k===u?"var(--acc)":on?"var(--acc-soft)":"var(--surface2)"}" stroke="${on?"var(--acc)":"var(--line)"}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="12" fill="${k===u?"#fff":"var(--ink)"}">${U[k][0]}</text></g>`});
    g+=`<circle cx="180" cy="115" r="34" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2"/><text x="180" y="112" text-anchor="middle" font-size="11" fill="var(--ink)">Yönetimin</text><text x="180" y="126" text-anchor="middle" font-size="11" fill="var(--ink)">kararı</text>`;
    $("#kcG",el).innerHTML=g;$$("#kcG g",el).forEach(n=>n.onclick=()=>{u=n.dataset.k;draw()});
    $("#kcX",el).innerHTML=`<h3>${U[u][0]}</h3><p>${U[u][1]}</p><p><b>Bu karar için öne çıkanlar:</b> ${ak.map(k=>U[k][0]).join(", ")}. Unsurlar birbirini etkiler: medya duyurur → kamuoyu oluşur → STK ve vatandaş talep eder → yönetim hukuka uygun karar alır.</p>`;
    $$("#kcS button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.i===s));
  }
  $$("#kcS button",el).forEach(b=>b.onclick=()=>{s=+b.dataset.i;draw()});draw();
};
W.hakAyir=el=>sosSinifla(el,["Temel hak","Siyasi hak","Sorumluluk / ödev"],[
 ["Eğitim ve öğrenim görmek","0","Anayasa'da temel haklar arasındadır."],["Seçimlerde oy kullanmak (seçme)","1","Seçme ve seçilme siyasi haklardır."],["Vergi vermek","2","Kamu giderleri için herkesin ödevidir."],
 ["Düşünceyi açıklama özgürlüğü","0",""],["Siyasi parti kurmak ya da üye olmak","1",""],["Vatan hizmeti (askerlik)","2","Anayasa'da vatandaşlık ödevi olarak yer alır."],
 ["Yaşama hakkı","0","En temel haktır."],["Dilekçe ile yetkili makamlara başvurmak","1","Dilekçe hakkı Anayasa'da siyasi haklar bölümündedir."],["Başkalarının haklarına saygı göstermek","2","Hakkımızı kullanırken başkasının hakkını çiğneyemeyiz."],
 ["Konut dokunulmazlığı","0",""],["Kamu malını korumak","2",""],["Seçimlerde aday olmak (seçilme)","1",""]].map(x=>[x[0],+x[1],x[2]]));
W.dijitalVatandas=el=>sosSinifla(el,["Güvenli ✓","Riskli ✗"],[
 ["Şifremi en yakın arkadaşımla paylaşırım.",1,"Şifre kişiseldir, kimseyle paylaşılmaz."],["Sınıf grubunda bir arkadaşla dalga geçen paylaşımı yaymam ve öğretmene bildiririm.",0,"Siber zorbalığa ortak olmamak ve bildirmek doğru davranıştır."],
 ["Ev adresimi oyun sohbetinde yazarım.",1,"Kişisel veriler yabancılarla paylaşılmaz."],["Haberin kaynağını başka sitelerden de kontrol ederim.",0,"Bilgiyi doğrulamak dijital okuryazarlıktır."],
 ["Gece saatlerce telefonla oynarım.",1,"Teknoloji bağımlılığı sağlığı ve dersleri etkiler."],["e-Okul'dan notlarımı ailemle birlikte takip ederim.",0,"Dijital kamu hizmetini doğru kullanmak."],
 ["Bilmediğim kişiden gelen bağlantıya tıklarım.",1,"Dolandırıcılık ve virüs riski."],["Başkasının fotoğrafını izni olmadan paylaşmam.",0,"Mahremiyete saygı."]]);

/* ===== 5. Tema · Hayatımızdaki Ekonomi ===== */
W.kaynakFaaliyet=el=>{
  const K=[["Verimli toprak + bol güneş","Çukurova (Adana)","Tarım: pamuk, mısır, narenciye","çiftçi, ziraat mühendisi, tekstil işçisi"],
   ["Bol yağış + eğimli arazi","Doğu Karadeniz (Rize)","Tarım: çay; Ordu-Giresun'da fındık","çay üreticisi, gıda teknikeri"],
   ["Geniş düzlükler + yarı kurak iklim","Konya ve İç Anadolu","Tarım: buğday, arpa (tahıl)","çiftçi, değirmenci, gıda mühendisi"],
   ["Yaylalar + gür çayırlar","Erzurum-Kars","Büyükbaş hayvancılık, peynir","veteriner hekim, besici"],
   ["Deniz + akıntılar","Karadeniz kıyıları","Balıkçılık (hamsi)","balıkçı, su ürünleri mühendisi"],
   ["Taş kömürü yatakları","Zonguldak","Madencilik","maden mühendisi, maden işçisi"],
   ["Bor ve mermer","Eskişehir, Balıkesir, Kütahya · Afyonkarahisar","Madencilik ve sanayi","jeoloji mühendisi, kimyager"],
   ["Deniz, güneş, tarihî yerler","Antalya, Muğla","Turizm","rehber, aşçı, otel çalışanı"],
   ["Ormanlar","Batı Karadeniz, Akdeniz","Ormancılık, mobilyacılık","orman mühendisi, marangoz"]];
  let k=0;
  el.innerHTML=`<div class="ctrls" style="flex-wrap:wrap">${K.map((x,i)=>`<button class="btn ghost" data-i="${i}">${x[0]}</button>`).join("")}</div><div class="chain" id="kfC" style="margin-top:10px"></div>`;
  function draw(){const x=K[k];$("#kfC",el).innerHTML=`<div class="st"><b>Kaynak</b><span>${x[0]}</span></div><span class="ar">→</span><div class="st"><b>Nerede?</b><span>${x[1]}</span></div><span class="ar">→</span><div class="st"><b>Ekonomik faaliyet</b><span>${x[2]}</span></div><span class="ar">→</span><div class="st"><b>Meslekler</b><span>${x[3]}</span></div>`;
    $$("[data-i]",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.i===k))}
  $$("[data-i]",el).forEach(b=>b.onclick=()=>{k=+b.dataset.i;draw()});draw();
};
W.gzft=el=>sosSinifla(el,["Güçlü yön","Zayıf yön","Fırsat","Tehdit"],[
 ["Ürünümüz geri dönüştürülmüş plastikten yapılıyor ve çevre dostu.",0,"Ürünün kendi iç özelliği ve avantajı → güçlü yön."],["Üretim için yeterli paramız yok.",1,"İç eksiklik → zayıf yön."],
 ["Okullarda çevre bilinci kampanyası başladı.",2,"Dışarıdaki uygun koşul → fırsat."],["Benzer ürünü daha ucuza satan büyük bir firma var.",3,"Dışarıdan gelen risk → tehdit."],
 ["Ekibimizde çizimde çok iyi olan arkadaşlar var.",0,""],["Ürünü tanıtacak bir web sitemiz yok.",1,""],
 ["Belediye genç girişimcilere ücretsiz stant veriyor.",2,""],["Hammadde fiyatları hızla artıyor.",3,""]]);

/* ===== 6. Tema · Teknoloji ve Sosyal Bilimler ===== */
W.iletisimHiz=el=>{
  const D=[["Ulak ve atlı posta","haftalar","Haberi atlılar menzilden menzile taşırdı. İpek Yolu'nda kervanlar mal ile birlikte kültürü de taşırdı."],["Matbaa (15. yy)","aylar","Kitaplar çoğaldı; bilgi ve fikirler daha çok insana ulaştı."],["Buharlı gemi ve tren (19. yy)","günler","Yolculuk kısaldı; ticaret ve göç arttı, kültürler daha çok karşılaştı."],["Telgraf ve telefon (19. yy)","dakikalar","Mesaj kablolarla anında iletildi."],["Radyo ve televizyon (20. yy)","anında, milyonlara","Müzik, haber, dizi; ortak bir kültür dünyası oluştu."],["Uçak (20. yy)","saatler","Kıtalar arası yolculuk saatlere indi; turizm gelişti."],["İnternet ve akıllı telefon","saniyeler, herkese","Görüntülü konuşma, sosyal medya; yemekler, müzikler, kelimeler dünyaya hızla yayılıyor."]];
  el.innerHTML=`<div class="ctrls"><label for="ihT">Zaman <input type="range" id="ihT" min="0" max="${D.length-1}" value="0"></label></div><div class="tlcard" id="ihC" style="margin-top:10px"></div><div class="svgbox" style="margin-top:8px"><svg viewBox="0 0 360 60" id="ihS"></svg></div>`;
  function draw(){const i=+$("#ihT",el).value,d=D[i];$("#ihC",el).innerHTML=`<h3>${d[0]}</h3><p><b>İstanbul'dan uzak bir şehre haber:</b> ${d[1]}</p><p>${d[2]}</p>`;
    let s=`<line x1="20" y1="30" x2="340" y2="30" stroke="var(--line)" stroke-width="4"/>`;D.forEach((_,j)=>{const x=20+j*320/(D.length-1);s+=`<circle cx="${x}" cy="30" r="${j===i?10:6}" fill="${j<=i?"var(--acc)":"var(--surface2)"}" stroke="var(--ink)"/>`});$("#ihS",el).innerHTML=s}
  $("#ihT",el).oninput=draw;draw();
};
W.fikriMulk=el=>sosSinifla(el,["Patent","Telif hakkı","Marka"],[
 ["Yeni geliştirilen, daha az su harcayan çamaşır makinesi mekanizması",0,"Yeni bir buluş → patent."],["Bir yazarın romanı",1,"Edebiyat eseri → telif hakkı."],["Bir firmanın logosu ve adı",2,"Ürünü ayırt eden işaret → marka."],
 ["Bir bestecinin şarkısı",1,"Müzik eseri → telif."],["Bir öğrencinin icat ettiği yeni tip güneş paneli",0,""],["Bir çikolata ambalajındaki özel isim",2,""],
 ["Bir bilgisayar oyunu yazılımı",1,"Yazılımlar telif hakkıyla korunur."],["Bir fotoğrafçının çektiği fotoğraf",1,""]]);
