/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/* ====================== ARAPÇA · ETKİLEŞİMLİ PARÇALAR ====================== */

/* Otomatik okunuş: harf + hareke çözümlemesi. İstisnalar AR_SOZ içinde.
   ince harflerde e/ü, kalın harflerde (ص ض ط ظ ق غ خ ح ع) a/u; uzunlar â î û. */
const AR_SOZ={
  "ـِي":"-î","ـِيّ":"-iyy","ـَةٌ":"-etün","ـَةُ":"-etü","ـَة":"-e","ـَاءُ":"-âü","ـَ":"-e","مُـ":"mu-","مَـ":"me-","نَـ":"ne-",
  "أَحْمَدُ":"ahmedü","لِلَّهِ":"lillâhi","الْعَرَبِيَّةِ":"el-arabiyyeti","الْمُعَلِّمُ":"el-muallimü","مُعَلِّمٌ":"muallimün"
};
const arOto=w=>{
  const H={"َ":"a","ِ":"i","ُ":"u","ً":"an","ٍ":"in","ٌ":"un"};
  const C={"ب":"b","ت":"t","ث":"s","ج":"c","ح":"h","خ":"h","د":"d","ذ":"z","ر":"r","ز":"z","س":"s","ش":"ş","ص":"s","ض":"d","ط":"t","ظ":"z","ع":"'","غ":"ğ","ف":"f","ق":"k","ك":"k","ل":"l","م":"m","ن":"n","ه":"h","و":"v","ي":"y","ء":"'","أ":"'","إ":"'","ؤ":"'","ئ":"'","ة":"t","ى":"","ا":"","ٱ":""};
  const KALIN="صضطظقغخحع";
  const U=[];
  for(const ch of w.replace(/ـ/g,"")){if((H[ch]||ch==="ّ"||ch==="ْ")&&U.length)U[U.length-1].m+=ch;else U.push({c:ch,m:""})}
  let out="",i=0,prev="";
  const harf=u=>C[u.c];
  const sesli=(u,n)=>{const r=u.m.replace(/[ّْ]/g,"");if(!r)return "";const v=H[r[0]],k=KALIN.includes(u.c)||(!!n&&"صضطظقغخ".includes(n.c));
    return v==="a"?(k?"a":"e"):v==="u"?(k?"u":"ü"):v==="an"?(k?"an":"en"):v==="un"?(k?"un":"ün"):v};
  const takiAl=j=>{const n=U[j+1];if(n&&n.m.includes("ّ")&&C[n.c]&&"تثدذرزسشصضطظلن".includes(n.c)){n.m=n.m.replace("ّ","");return "'"+C[n.c]+"-"}return "'l-"};
  /* önekli harf-i tarif: بِالْ فِي الْ وَالْ */
  if(U.length>3&&"بفكول".includes(U[0].c)&&U[0].m&&U[1].c==="ا"&&!U[1].m&&U[2].c==="ل"){
    out=C[U[0].c]+sesli(U[0],null);const t=takiAl(2);out+=t.startsWith("'l")?"'l-":t;prev="";i=3;
  }else if(U.length>2&&(U[0].c==="ا"||U[0].c==="ٱ")&&!U[0].m&&U[1].c==="ل"){
    const t=takiAl(1);out=t.startsWith("'l")?"el-":"e"+t.slice(1);i=2;
  }
  for(;i<U.length;i++){
    const u=U[i],m=u.m,bas=out===""||out.endsWith("-");
    if(!m&&(u.c==="ا"||u.c==="ى")){if(prev==="a"){out=out.replace(/[ae]$/,"â");prev="â"}continue}
    if(!m&&u.c==="ي"&&prev==="i"){out=out.replace(/i$/,"î");prev="î";continue}
    if(!m&&u.c==="و"&&prev==="u"){out=out.replace(/[uü]$/,"û");prev="û";continue}
    if(u.c==="ة"&&!m)continue;
    if(u.c==="آ"){out+=(bas?"":"'")+"â";prev="â";continue}
    let c=harf(u);if(c===undefined)continue;
    if(c==="'"&&bas)c="";
    if(m.includes("ّ"))c+=c;
    const v=sesli(u,U[i+1]);out+=c+v;
    prev=v==="a"||v==="e"?"a":v==="u"||v==="ü"?"u":v==="i"?"i":"";
  }
  return out;
};

/* Türkçe sınıf içi okunuş: ince harflerde e/i/ü, kalın harflerde a/ı/u. */
const arOku = s => {
  const words = {
    "هَذِهِ":"hezihi","هَذَا":"heza","مَنْ":"men","مَا":"mâ",
    "أَبٌ":"ebun","أَبِي":"ebî","أُمٌّ":"ümmün","أُمِّي":"ümmî",
    "أَخٌ":"ehun","أَخِي":"ehî","أُخْتٌ":"uhtün","أُخْتِي":"uhtî",
    "جَدٌّ":"ceddün","جَدِّي":"ceddî","جَدَّةٌ":"ceddetün","جَدَّتِي":"ceddetî",
    "عَمٌّ":"ammun","عَمِّي":"ammî","عَمَّةٌ":"ammetün","عَمَّتِي":"ammetî",
    "خَالٌ":"hâlün","خَالِي":"hâlî","خَالَةٌ":"hâletün","خَالَتِي":"hâletî",
    "أَقَارِبُ":"ekâribü","أَقَارِبِي":"ekâribî","أُسْرَةٌ":"üsretün",
    "عَائِلَةٌ":"âiletün","قَرِيبٌ":"karîbün","اِبْنٌ":"ibnün","بِنْتٌ":"bintün",
    "حَفِيدٌ":"hafîdün","مِهْنَةٌ":"mihnetün","مِهَنٌ":"mihenün",
    "مُعَلِّمٌ":"muallimün","مُعَلِّمَةٌ":"muallimetün",
    "طَبِيبٌ":"tabîbün","طَبِيبَةٌ":"tabîbetün",
    "مُمَرِّضٌ":"mümerridun","مُمَرِّضَةٌ":"mümerridetün",
    "مُهَنْدِسٌ":"mühendisün","مُهَنْدِسَةٌ":"mühendisetün",
    "شُرْطِيٌّ":"şurtiyyün","شُرْطِيَّةٌ":"şurtiyyetün",
    "طَبَّاخٌ":"tabbahun","نَجَّارٌ":"neccârun","خَبَّازٌ":"hebbâzun",
    "خَيَّاطٌ":"hayyâtun","فَلَّاحٌ":"fellâhun","سَائِقٌ":"sâikun","بَائِعٌ":"bâiun"
  };
  const clean = String(s).replace(/[.؟،؛:!?]/g," ").replace(/\s+/g," ").trim();
  return clean.split(" ").map(w => words[w] || AR_SOZ[w] || arOto(w)).join(" ");
};
const arPron = s => {const o=arOku(s);return o?`<span class="ar-pron" style="direction:ltr;unicode-bidi:isolate;font-size:.82em;color:var(--muted);white-space:${o.length>28?"normal":"nowrap"}">(${o})</span>`:""};

const arA=s=>`<span class="ab" lang="ar" dir="rtl">${s}</span> ${arPron(s)}`;
const arBig=s=>`<span class="abbig" lang="ar" dir="rtl">${s}</span><br>${arPron(s)}`;

/* 1) Akraba kartları: dokun, Türkçesini ve cümleyi gör */
W.akraba=el=>{
  /* [Arapça, "benim" biçimi, Türkçe, "benim" Türkçesi, dişil mi, taraf] */
  const G={
    "Çekirdek aile":[
      ["أَبٌ","أَبِي","baba","babam",0,""],
      ["أُمٌّ","أُمِّي","anne","annem",1,""],
      ["أَخٌ","أَخِي","erkek kardeş, ağabey","erkek kardeşim",0,""],
      ["أُخْتٌ","أُخْتِي","kız kardeş, abla","kız kardeşim",1,""],
      ["جَدٌّ","جَدِّي","dede","dedem",0,""],
      ["جَدَّةٌ","جَدَّتِي","nine, büyükanne","ninem",1,""]],
    "Baba tarafı":[
      ["عَمٌّ","عَمِّي","amca","amcam",0,"baba"],
      ["عَمَّةٌ","عَمَّتِي","hala","halam",1,"baba"]],
    "Anne tarafı":[
      ["خَالٌ","خَالِي","dayı","dayım",0,"anne"],
      ["خَالَةٌ","خَالَتِي","teyze","teyzem",1,"anne"]],
    "Kuzenler":[
      ["اِبْنُ العَمِّ","اِبْنُ عَمِّي","amca oğlu","amcamın oğlu",0,"baba"],
      ["اِبْنَةُ العَمَّةِ","اِبْنَةُ عَمَّتِي","hala kızı","halamın kızı",1,"baba"],
      ["اِبْنُ الخَالِ","اِبْنُ خَالِي","dayı oğlu","dayımın oğlu",0,"anne"],
      ["اِبْنَةُ الخَالَةِ","اِبْنَةُ خَالَتِي","teyze kızı","teyzemin kızı",1,"anne"]]
  };
  const keys=Object.keys(G);let cur=keys[0],open=new Set();
  el.innerHTML=`<div class="seg" id="aT">${keys.map(k=>`<button data-k="${k}" aria-pressed="${k===cur}">${k}</button>`).join("")}</div>
  <div class="arcards" id="aG"></div>
  <div class="say" id="aS">Bir karta dokun: Türkçesi, “benim” biçimi ve örnek cümle açılır.</div>`;
  function draw(){
    $$("#aT button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===cur));
    $("#aG",el).innerHTML=G[cur].map((r,i)=>{
      const on=open.has(cur+i),side=r[5];
      const ex=`${arA((r[4]?"هَذِهِ ":"هَذَا ")+r[1]+".")}<br>Bu ${r[3]}.`;
      return `<button class="arc ${side} ${on?"on":""}" data-i="${i}" aria-expanded="${on}">
        ${arBig(r[0])}
        ${side?`<span class="tag">${side==="baba"?"baba tarafı":"anne tarafı"}</span>`:""}
        ${on?`<span class="tr">${r[2]}</span><span class="alt">benim: ${arA(r[1])} (${r[3]})</span><span class="ex">${ex}</span>`:`<span class="hint">dokun</span>`}
      </button>`}).join("");
    $$("#aG .arc",el).forEach(b=>b.onclick=()=>{const k=cur+b.dataset.i;open.has(k)?open.delete(k):open.add(k);draw()});
    $("#aS",el).innerHTML=cur==="Baba tarafı"?`Baba tarafı: ${arA("عَمٌّ")} amca, ${arA("عَمَّةٌ")} hala.`
      :cur==="Anne tarafı"?`Anne tarafı: ${arA("خَالٌ")} dayı, ${arA("خَالَةٌ")} teyze.`
      :cur==="Kuzenler"?`Arapçada “kuzen” için tek kelime yok; Türkçedeki gibi “amca oğlu, teyze kızı” diye söyleriz.`
      :`Dişil (kadın) kelimelerin çoğu ${arA("ـَةٌ")} ile biter: ${arA("جَدٌّ")} → ${arA("جَدَّةٌ")}. İstisna: ${arA("أَخٌ")} → ${arA("أُخْتٌ")}.`;
  }
  $$("#aT button",el).forEach(b=>b.onclick=()=>{cur=b.dataset.k;draw()});draw();
};

/* 2) Meslek kartları: erkek / kadın biçimi ve kalıp süzgeci */
const AR_MESLEK=[
  ["مُعَلِّمٌ","مُعَلِّمَةٌ","öğretmen","mu"],
  ["طَبِيبٌ","طَبِيبَةٌ","doktor","di"],
  ["مُمَرِّضٌ","مُمَرِّضَةٌ","hemşire","mu"],
  ["مُهَنْدِسٌ","مُهَنْدِسَةٌ","mühendis","mu"],
  ["مُحَامٍ","مُحَامِيَةٌ","avukat","mu"],
  ["شُرْطِيٌّ","شُرْطِيَّةٌ","polis","ni"],
  ["جُنْدِيٌّ","جُنْدِيَّةٌ","asker","ni"],
  ["طَبَّاخٌ","طَبَّاخَةٌ","aşçı","fa"],
  ["نَجَّارٌ","نَجَّارَةٌ","marangoz","fa"],
  ["خَبَّازٌ","خَبَّازَةٌ","fırıncı","fa"],
  ["خَيَّاطٌ","خَيَّاطَةٌ","terzi","fa"],
  ["فَلَّاحٌ","فَلَّاحَةٌ","çiftçi","fa"],
  ["سَائِقٌ","سَائِقَةٌ","şoför","fe"],
  ["بَائِعٌ","بَائِعَةٌ","satıcı","fe"]];
W.meslek=el=>{
  const F={all:"Hepsi",mu:"مُـ ile başlayan",ni:"ـِيّ ile biten",fa:"فَعَّال kalıbı",fe:"فَاعِل kalıbı"};
  const N={mu:"başında مُ (mu) var",ni:"sonunda ـِيّ (iyy) var",fa:"فَعَّال (faâl) kalıbı",fe:"فَاعِل (fâil) kalıbı",di:"فَعِيل (faîl) kalıbı"};
  let g=0,f="all",open=new Set();
  el.innerHTML=`<div class="ctrls"><div class="seg" id="mG"><button data-g="0" aria-pressed="true">Erkek</button><button data-g="1" aria-pressed="false">Kadın (+ ة / te)</button></div></div>
  <div class="seg" id="mF">${Object.keys(F).map(k=>`<button data-f="${k}" aria-pressed="${k===f}">${k==="all"?F[k]:F[k].replace(/[؀-ۿ]+(?:\s[؀-ۿ]+)*/,m=>`<span class="ab">${m}</span>`)}</button>`).join("")}</div>
  <div class="arcards" id="mC"></div><div class="say" id="mS"></div>`;
  function draw(){
    $$("#mG button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.g===g));
    $$("#mF button",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===f));
    const L=AR_MESLEK.map((r,i)=>[r,i]).filter(([r])=>f==="all"||r[3]===f);
    $("#mC",el).innerHTML=L.map(([r,i])=>{const on=open.has(i);
      return `<button class="arc ${on?"on":""}" data-i="${i}" aria-expanded="${on}">${arBig(r[g])}${on?`<span class="tr">${r[2]}</span><span class="alt">${N[r[3]]}</span>`:`<span class="hint">dokun</span>`}</button>`}).join("");
    $$("#mC .arc",el).forEach(b=>b.onclick=()=>{const k=+b.dataset.i;open.has(k)?open.delete(k):open.add(k);draw()});
    $("#mS",el).innerHTML=g?`Kadın biçimi için sona ${arA("ـَة")} gelir: ${arA("مُعَلِّمٌ")} → ${arA("مُعَلِّمَةٌ")}. ${arA("ـِيّ")} ile bitenlerde ${arA("شُرْطِيٌّ")} → ${arA("شُرْطِيَّةٌ")} olur.`
      :`${L.length} meslek gösteriliyor. Kalıp süzgeciyle benzer yapıdaki meslekleri bir arada gör.`;
  }
  $$("#mG button",el).forEach(b=>b.onclick=()=>{g=+b.dataset.g;draw()});
  $$("#mF button",el).forEach(b=>b.onclick=()=>{f=b.dataset.f;draw()});draw();
};

/* 3) Cümle kurucu: akraba + meslek */
W.cumle=el=>{
  const R=[["جَدِّي","dedem",0],["جَدَّتِي","ninem",1],["أَبِي","babam",0],["أُمِّي","annem",1],["عَمِّي","amcam",0],["عَمَّتِي","halam",1],["خَالِي","dayım",0],["خَالَتِي","teyzem",1],["أَخِي","erkek kardeşim",0],["أُخْتِي","kız kardeşim",1]];
  const o=(a,i)=>{const p=a.split(" · "),label=/[؀-ۿ]/.test(p[0])?p[0]+" ("+arOku(p[0])+")"+(p.length>1?" · "+p.slice(1).join(" · "):""):a;return `<option value="${i}">${label}</option>`};
  el.innerHTML=`<div class="arsel"><label>Akraba<select id="cR">${R.map((r,i)=>o(r[0]+" · "+r[1],i)).join("")}</select></label>
  <label>Meslek<select id="cM">${AR_MESLEK.map((r,i)=>o(r[0]+" · "+r[2],i)).join("")}</select></label></div>
  <div class="ctrls"><button class="btn ghost" id="cX">Rastgele seç</button></div>
  <div class="arout" id="cO"></div><div class="say" id="cS"></div>`;
  const rs=$("#cR",el),ms=$("#cM",el);rs.value=4;ms.value=3;
  function draw(){
    const r=R[+rs.value],m=AR_MESLEK[+ms.value];
    const ar=r[0]+" "+m[r[2]]+".";
    const trs=r[1].charAt(0).toLocaleUpperCase("tr")+r[1].slice(1)+" "+m[2]+".";
    $("#cO",el).innerHTML=`${arBig(ar)}<div class="tr">${trs}</div>`;
    $("#cS",el).innerHTML=r[2]?`${r[1].charAt(0).toLocaleUpperCase("tr")+r[1].slice(1)} kadın olduğu için mesleğin sonuna ${arA("ـَة")} geldi: ${arA(m[1])}.`
      :`${r[1].charAt(0).toLocaleUpperCase("tr")+r[1].slice(1)} erkek olduğu için meslek erkek biçiminde kaldı: ${arA(m[0])}.`;
  }
  rs.onchange=ms.onchange=draw;
  $("#cX",el).onclick=()=>{rs.value=Math.floor(Math.random()*R.length);ms.value=Math.floor(Math.random()*AR_MESLEK.length);draw()};
  draw();
};

/* ---------- ortak: seçenekli mini soru ---------- */
const arSecenek=(kutu,secenekler,dogru,bitince)=>{
  kutu.innerHTML=`<div class="aropt">${secenekler.map((s,i)=>`<button class="btn ghost" data-i="${i}">${s}</button>`).join("")}</div>`;
  $$("button",kutu).forEach(b=>b.onclick=()=>{
    const ok=+b.dataset.i===dogru;
    $$("button",kutu).forEach(x=>{x.disabled=true;if(+x.dataset.i===dogru)x.classList.add("dog");});
    if(!ok)b.classList.add("yan");
    bitince(ok);
  });
};
const arKar=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);

/* 4) Okul haritası: bölüme dokun, adını ve orada ne yaptığımızı gör; görev modunda doğru bölümü bul */
const AR_OKUL=[
  ["فَصْلٌ","sınıf","نَدْرُسُ فِي الْفَصْلِ.","Sınıfta ders çalışırız.","Nerede ders çalışırız?","📘"],
  ["مَكْتَبَةٌ","kütüphane","نَقْرَأُ فِي الْمَكْتَبَةِ.","Kütüphanede okuruz.","Nerede kitap okuruz?","📚"],
  ["مَقْصَفٌ","kantin","نَأْكُلُ فِي الْمَقْصَفِ.","Kantinde yemek yeriz.","Nerede yemek yeriz?","🥪"],
  ["سَاحَةٌ","okul bahçesi","نَلْعَبُ فِي السَّاحَةِ.","Bahçede oynarız.","Teneffüste nerede oynarız?","🌳"],
  ["مُخْتَبَرٌ","laboratuvar","نُجْرِي التَّجَارِبَ فِي الْمُخْتَبَرِ.","Laboratuvarda deney yaparız.","Nerede deney yaparız?","🧪"],
  ["مَسْجِدٌ","mescit","نُصَلِّي فِي الْمَسْجِدِ.","Mescitte namaz kılarız.","Nerede namaz kılarız?","🕌"],
  ["مَلْعَبٌ","spor sahası","نَلْعَبُ كُرَةَ الْقَدَمِ فِي الْمَلْعَبِ.","Spor sahasında futbol oynarız.","Nerede futbol oynarız?","⚽"],
  ["غُرْفَةُ الْمُدِيرِ","müdür odası","الْمُدِيرُ فِي غُرْفَتِهِ.","Müdür odasındadır.","Müdür nerededir?","🗂️"]];
W.arOkulHarita=el=>{
  let mod="kesfet",hedef=-1,puan=0,say=0;
  el.innerHTML=`<div class="seg" id="ohM"><button data-m="kesfet" aria-pressed="true">Keşfet</button><button data-m="gorev" aria-pressed="false">Görev</button></div>
  <div class="arout" id="ohS" style="margin:10px 0"></div>
  <div class="arcards" id="ohG">${AR_OKUL.map((r,i)=>`<button class="arc" data-i="${i}"><span style="font-size:2rem">${r[5]}</span>${arBig(r[0])}<span class="tr">${r[1]}</span></button>`).join("")}</div>
  <div class="say" id="ohY">Bir bölüme dokun.</div>`;
  const S=$("#ohS",el),Y=$("#ohY",el);
  function yeniGorev(){hedef=Math.floor(Math.random()*AR_OKUL.length);const r=AR_OKUL[hedef];
    S.innerHTML=`${arBig(r[2].replace(/فِي .*$/,"فِي …؟"))}<div class="tr">${r[4]}</div>`;
    Y.innerHTML=`Cümleyi oku: bu işi okulun hangi bölümünde yaparız? Doğru bölüme dokun. Puan: ${puan} / ${say}`;
    $$("#ohG .arc",el).forEach(b=>b.classList.remove("on"));}
  function goster(i){const r=AR_OKUL[i];S.innerHTML=`${arBig(r[2])}<div class="tr">${r[3]}</div>`;
    $$("#ohG .arc",el).forEach(b=>b.classList.toggle("on",+b.dataset.i===i));
    Y.innerHTML=`${arA(r[0])} = ${r[1]}. Bölüm adı ${arA("فِي")} kelimesinden sonra esre (i) ile biter.`;}
  $$("#ohG .arc",el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
    if(mod==="kesfet"){goster(i);return}
    say++;if(i===hedef){puan++;goster(i);Y.innerHTML=`Doğru! ${Y.innerHTML} Puan: ${puan} / ${say}`;setTimeout(yeniGorev,1800)}
    else{b.classList.add("yan");setTimeout(()=>b.classList.remove("yan"),700);Y.innerHTML=`Tekrar dene. Bu bölüm ${arA(AR_OKUL[i][0])} (${AR_OKUL[i][1]}). Puan: ${puan} / ${say}`}});
  $$("#ohM button",el).forEach(b=>b.onclick=()=>{mod=b.dataset.m;$$("#ohM button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));
    if(mod==="gorev"){puan=0;say=0;yeniGorev()}else{S.innerHTML="";Y.textContent="Bir bölüme dokun.";$$("#ohG .arc",el).forEach(x=>x.classList.remove("on"))}});
};

/* 5) Top nerede? Yer-yön kelimeleri: keşfet + soru */
const AR_YER=[
  ["عَلَى","üzerinde","الْكُرَةُ عَلَى الطَّاوِلَةِ.","Top masanın üzerinde.",150,93],
  ["تَحْتَ","altında","الْكُرَةُ تَحْتَ الطَّاوِلَةِ.","Top masanın altında.",150,199],
  ["فَوْقَ","üstünde (yukarısında)","الْكُرَةُ فَوْقَ الطَّاوِلَةِ.","Top masanın üstünde, yukarısında.",150,36],
  ["فِي","içinde","الْكُرَةُ فِي الْحَقِيبَةِ.","Top çantanın içinde.",330,170],
  ["بِجَانِبِ","yanında","الْكُرَةُ بِجَانِبِ الْحَقِيبَةِ.","Top çantanın yanında.",392,199],
  ["بَيْنَ","arasında","الْكُرَةُ بَيْنَ الطَّاوِلَةِ وَالْحَقِيبَةِ.","Top masa ile çantanın arasında.",262,199]];
W.arNerede=el=>{
  let cur=0,mod="kesfet",puan=0,say=0;
  el.innerHTML=`<div class="seg" id="ynM"><button data-m="kesfet" aria-pressed="true">Keşfet</button><button data-m="soru" aria-pressed="false">Soru</button></div>
  <svg viewBox="0 0 420 230" style="width:100%;max-width:520px;display:block;margin:10px auto" role="img" aria-label="Masa, çanta ve top">
   <line x1="0" y1="215" x2="420" y2="215" stroke="var(--line)" stroke-width="3"/>
   <line id="ynC" x1="150" y1="56" x2="150" y2="106" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 4" opacity="0"/>
   <g id="ynB" style="transition:transform .55s cubic-bezier(.3,1.3,.5,1)"><circle r="16" fill="var(--amber)" stroke="var(--ink)" stroke-width="2"/><path d="M-16 0h32M0-16v32" stroke="var(--ink)" stroke-width="1.5" opacity=".5"/></g>
   <rect x="60" y="110" width="180" height="12" rx="3" fill="var(--teal)"/><rect x="72" y="122" width="156" height="16" fill="var(--teal)"/>
   <rect x="76" y="122" width="10" height="93" fill="var(--teal)"/><rect x="214" y="122" width="10" height="93" fill="var(--teal)"/>
   <path d="M296 168h68v42a5 5 0 0 1-5 5h-58a5 5 0 0 1-5-5z" fill="var(--acc)"/><path d="M312 168q18-24 36 0" fill="none" stroke="var(--acc)" stroke-width="5"/>
   <text x="150" y="135" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">masa</text><text x="330" y="200" text-anchor="middle" font-size="13" fill="#fff" font-weight="700">çanta</text>
  </svg>
  <div id="ynK"></div><div class="arout" id="ynS" style="margin-top:10px"></div><div class="say" id="ynY"></div>`;
  const B=$("#ynB",el),K=$("#ynK",el),S=$("#ynS",el),Y=$("#ynY",el);
  /* çantanın içindeyken top çantanın arkasında çizilir */
  function konum(i){const r=AR_YER[i];B.style.transform=`translate(${r[4]}px,${r[5]}px)`;$("#ynC",el).setAttribute("opacity",i===2?1:0);
    const svg=B.ownerSVGElement;if(i===3)svg.insertBefore(B,svg.querySelector("path"));else svg.insertBefore(B,svg.querySelector("rect"));}
  function kesfet(){K.innerHTML=`<div class="seg">${AR_YER.map((r,i)=>`<button data-i="${i}" aria-pressed="${i===cur}"><span class="ab">${r[0]}</span> ${r[1]}</button>`).join("")}</div>`;
    $$("button",K).forEach(b=>b.onclick=()=>{cur=+b.dataset.i;kesfet()});konum(cur);
    S.innerHTML=`${arBig(AR_YER[cur][2])}<div class="tr">${AR_YER[cur][3]}</div>`;
    Y.innerHTML=`${arA(AR_YER[cur][0])} = ${AR_YER[cur][1]}. Sonraki kelime esre (i) ile biter.`;}
  function soru(){cur=Math.floor(Math.random()*AR_YER.length);konum(cur);S.innerHTML=`${arBig("أَيْنَ الْكُرَةُ؟")}<div class="tr">Top nerede?</div>`;
    const sec=arKar([cur,...arKar(AR_YER.map((_,i)=>i).filter(i=>i!==cur)).slice(0,3)]);
    arSecenek(K,sec.map(i=>arA(AR_YER[i][2])),sec.indexOf(cur),ok=>{say++;if(ok)puan++;
      Y.innerHTML=`${ok?"Doğru!":"Olmadı."} ${AR_YER[cur][3]} Puan: ${puan} / ${say} <button class="btn ghost" id="ynN">Sonraki</button>`;$("#ynN",el).onclick=soru;});
    Y.textContent=`Topun yerini anlatan cümleyi seç. Puan: ${puan} / ${say}`;}
  $$("#ynM button",el).forEach(b=>b.onclick=()=>{mod=b.dataset.m;$$("#ynM button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));mod==="soru"?(puan=0,say=0,soru()):kesfet()});
  kesfet();
};

/* 6) Okul binası: katlar ve sıra sayıları */
const AR_KAT=[
  ["الطَّابَقُ الثَّانِي","الطَّابَقِ الثَّانِي","ikinci kat",[["الْمَكْتَبَةُ","kütüphane","📚"],["الْمُخْتَبَرُ","laboratuvar","🧪"]]],
  ["الطَّابَقُ الْأَوَّلُ","الطَّابَقِ الْأَوَّلِ","birinci kat",[["الْفَصْلُ","sınıf","📘"],["الْمَسْجِدُ","mescit","🕌"]]],
  ["الطَّابَقُ الْأَرْضِيُّ","الطَّابَقِ الْأَرْضِيِّ","zemin kat",[["الْمَقْصَفُ","kantin","🥪"],["غُرْفَةُ الْمُدِيرِ","müdür odası","🗂️"]]]];
W.arKat=el=>{
  let puan=0,say=0;
  el.innerHTML=`<div class="arbina">${AR_KAT.map((k,ki)=>`<div class="kat"><div class="kad">${arA(k[0])}<small>${k[2]}</small></div>
    ${k[3].map((o,oi)=>`<button class="oda" data-k="${ki}" data-o="${oi}"><span>${o[2]}</span><span class="ab">${o[0]}</span><small>${o[1]}</small></button>`).join("")}</div>`).join("")}<div class="zemin"></div></div>
  <div class="ctrls" style="margin:10px 0"><button class="btn" id="kQ">Soru sor</button></div>
  <div class="arout" id="kS"></div><div id="kK" style="margin-top:8px"></div><div class="say" id="kY">Bir odaya dokun: hangi katta olduğunu Arapça gör.</div>`;
  const S=$("#kS",el),K=$("#kK",el),Y=$("#kY",el);
  $$(".oda",el).forEach(b=>b.onclick=()=>{const k=AR_KAT[+b.dataset.k],o=k[3][+b.dataset.o];K.innerHTML="";
    S.innerHTML=`${arBig(o[0]+" فِي "+k[1]+".")}<div class="tr">${o[1].charAt(0).toLocaleUpperCase("tr")+o[1].slice(1)} ${k[2]}tadır.</div>`;
    Y.innerHTML=`${arA("طَابَقٌ")} (kat) eril kelime olduğu için sıra sayısı da eril: ${arA(k[0])}.`;});
  function soru(){const ki=Math.floor(Math.random()*3),oi=Math.floor(Math.random()*2),o=AR_KAT[ki][3][oi];
    S.innerHTML=`${arBig("أَيْنَ "+o[0]+"؟")}<div class="tr">${o[1].charAt(0).toLocaleUpperCase("tr")+o[1].slice(1)} nerede?</div>`;
    arSecenek(K,AR_KAT.map(k=>arA(o[0]+" فِي "+k[1]+".")),ki,ok=>{say++;if(ok)puan++;
      Y.innerHTML=`${ok?"Doğru!":"Olmadı."} Doğru cevap: ${AR_KAT[ki][2]}. Puan: ${puan} / ${say}`;});
    Y.textContent="Binaya bak, doğru cümleyi seç.";}
  $("#kQ",el).onclick=soru;
};

/* 7) Vücut haritası: organa dokun; soru modunda Arapça kelimenin organını bul */
const AR_BEDEN=[
  ["رَأْسٌ","baş","رَأْسِي",0,[[150,48,18]]],
  ["شَعْرٌ","saç","شَعْرِي",0,[[124,40,10],[176,40,10]]],
  ["عَيْنٌ","göz","عَيْنِي",1,[[136,66,8],[164,66,8]]],
  ["أُذُنٌ","kulak","أُذُنِي",1,[[109,74,9],[191,74,9]]],
  ["أَنْفٌ","burun","أَنْفِي",0,[[150,80,7]]],
  ["فَمٌ","ağız","فَمِي",0,[[150,96,9]]],
  ["قَلْبٌ","kalp","قَلْبِي",0,[[166,146,11]]],
  ["بَطْنٌ","karın","بَطْنِي",0,[[150,196,20]]],
  ["يَدٌ","el","يَدِي",1,[[66,218,14],[234,218,14]]],
  ["رِجْلٌ","ayak, bacak","رِجْلِي",1,[[126,300,16],[174,300,16]]]];
W.arBeden=el=>{
  let mod="kesfet",hedef=0,puan=0,say=0;
  const hs=AR_BEDEN.flatMap((o,i)=>o[4].map(([x,y,r])=>`<circle class="hs" data-i="${i}" cx="${x}" cy="${y}" r="${r}"/>`)).join("");
  el.innerHTML=`<div class="seg" id="bdM"><button data-m="kesfet" aria-pressed="true">Keşfet</button><button data-m="soru" aria-pressed="false">Soru</button></div>
  <div class="arbeden"><svg viewBox="0 0 300 350" role="img" aria-label="İnsan vücudu">
   <g stroke="var(--ink)" stroke-width="3" stroke-linecap="round">
    <line x1="118" y1="128" x2="70" y2="208"/><line x1="182" y1="128" x2="230" y2="208"/>
    <line x1="132" y1="232" x2="126" y2="318"/><line x1="168" y1="232" x2="174" y2="318"/></g>
   <rect x="114" y="116" width="72" height="120" rx="22" fill="var(--teal)" opacity=".8"/>
   <path d="M159 139c3-5 11-3 9 3-1 5-9 10-9 10s-8-5-9-10c-2-6 6-8 9-3z" fill="#d9534f"/>
   <circle cx="66" cy="218" r="11" fill="var(--amber)"/><circle cx="234" cy="218" r="11" fill="var(--amber)"/>
   <ellipse cx="120" cy="326" rx="15" ry="8" fill="var(--ink)"/><ellipse cx="180" cy="326" rx="15" ry="8" fill="var(--ink)"/>
   <ellipse cx="109" cy="74" rx="6" ry="10" fill="var(--amber)"/><ellipse cx="191" cy="74" rx="6" ry="10" fill="var(--amber)"/>
   <circle cx="150" cy="72" r="40" fill="var(--amber)"/>
   <path d="M110 66q2-36 40-38 38 2 40 38q-8-22-40-22t-40 22z" fill="var(--ink)"/>
   <circle cx="136" cy="66" r="4" fill="var(--ink)"/><circle cx="164" cy="66" r="4" fill="var(--ink)"/>
   <path d="M150 72l-4 10h7" fill="none" stroke="var(--ink)" stroke-width="2"/>
   <path d="M140 94q10 8 20 0" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>
   ${hs}</svg>
   <div><div class="arout" id="bdS">${arBig("جِسْمِي")}<div class="tr">vücudum</div></div><div id="bdK"></div></div></div>
  <div class="say" id="bdY">Bir organa dokun.</div>`;
  const S=$("#bdS",el),Y=$("#bdY",el);
  const isaret=i=>$$(".hs",el).forEach(c=>c.classList.toggle("on",+c.dataset.i===i));
  const TR={"baş":"başım","saç":"saçım","göz":"gözüm","kulak":"kulağım","burun":"burnum","ağız":"ağzım","kalp":"kalbim","karın":"karnım","el":"elim","ayak":"ayağım"};
  function goster(i){const o=AR_BEDEN[i];isaret(i);
    S.innerHTML=`${arBig(o[0])}<div class="tr">${o[1]}</div><div style="margin-top:6px">${arA((o[3]?"هَذِهِ ":"هَذَا ")+o[2]+".")} Bu benim ${TR[o[1].split(",")[0]]}.</div>`;
    Y.innerHTML=o[3]?`${arA(o[0])} dişil bir kelimedir, ${arA("هَذِهِ")} ile kullanılır.`:`${arA(o[0])} eril bir kelimedir, ${arA("هَذَا")} ile kullanılır.`;}
  function soru(){hedef=Math.floor(Math.random()*AR_BEDEN.length);isaret(-1);
    S.innerHTML=`${arBig(AR_BEDEN[hedef][0])}<div class="tr">Bu organ hangisi? Resimde dokun.</div>`;Y.textContent=`Puan: ${puan} / ${say}`;}
  $$(".hs",el).forEach(c=>c.onclick=()=>{const i=+c.dataset.i;
    if(mod==="kesfet"){goster(i);return}
    say++;if(i===hedef){puan++;goster(i);Y.innerHTML=`Doğru! ${Y.innerHTML} Puan: ${puan} / ${say}`;setTimeout(soru,1900)}
    else{isaret(i);Y.innerHTML=`Olmadı, orası ${arA(AR_BEDEN[i][0])} (${AR_BEDEN[i][1]}). Tekrar dene. Puan: ${puan} / ${say}`}});
  $$("#bdM button",el).forEach(b=>b.onclick=()=>{mod=b.dataset.m;$$("#bdM button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));
    if(mod==="soru"){puan=0;say=0;soru()}else{isaret(-1);Y.textContent="Bir organa dokun."}});
};

/* 8) Hangi duyu? Nesneye göre duyu organını seç */
const AR_DUYU=[["أَرَى بِعَيْنِي.","Gözümle görürüm.","görme"],["أَسْمَعُ بِأُذُنِي.","Kulağımla işitirim.","işitme"],["أَشُمُّ بِأَنْفِي.","Burnumla koklarım.","koklama"],["أَذُوقُ بِلِسَانِي.","Dilimle tadarım.","tatma"],["أَلْمِسُ بِيَدِي.","Elimle dokunurum.","dokunma"]];
W.arDuyu=el=>{
  const N=[["🌹","Gülün güzel kokusu",2],["🎵","Radyodaki şarkı",1],["🍋","Limonun ekşi tadı",3],["🌈","Gökkuşağının renkleri",0],["🧸","Oyuncak ayının yumuşaklığı",4],["🔔","Okul zilinin sesi",1],["🍫","Çikolatanın tatlı tadı",3],["🌙","Gökyüzündeki Ay",0],["🧊","Buzun soğukluğu",4],["🍞","Fırından yeni çıkan ekmeğin kokusu",2]];
  let i=0,puan=0,say=0,sira=arKar(N.map((_,k)=>k));
  el.innerHTML=`<div class="arout" id="dyS"></div><div id="dyK" style="margin-top:10px"></div><div class="say" id="dyY"></div>`;
  function ciz(){const n=N[sira[i%N.length]];
    $("#dyS",el).innerHTML=`<div style="font-size:3rem;line-height:1.2">${n[0]}</div><div class="tr">${n[1]}</div><div style="font-size:.9rem;color:var(--muted)">Bunu hangi duyumuzla algılarız?</div>`;
    arSecenek($("#dyK",el),AR_DUYU.map(d=>`${arA(d[0])}<br><small>${d[2]}</small>`),n[2],ok=>{say++;if(ok)puan++;
      $("#dyY",el).innerHTML=`${ok?"Doğru!":"Olmadı."} ${arA(AR_DUYU[n[2]][0])} ${AR_DUYU[n[2]][1]} Puan: ${puan} / ${say} <button class="btn ghost" id="dyN">Sonraki</button>`;
      $("#dyN",el).onclick=()=>{i++;ciz()};});
    $("#dyY",el).textContent=`Puan: ${puan} / ${say}`;}
  ciz();
};

/* 9) Duygu yüzleri: konuşan erkek mi kız mı? */
const AR_DUYGU=[["😄","سَعِيدٌ","mutlu"],["😢","حَزِينٌ","üzgün"],["😠","غَاضِبٌ","kızgın"],["😨","خَائِفٌ","korkmuş"],["😫","مُتْعَبٌ","yorgun"],["🤒","مَرِيضٌ","hasta"],["🍽️","جَائِعٌ","aç"]];
const arDisil=w=>w.replace(/ٌ$/,"َةٌ");
W.arDuygu=el=>{
  let kiz=0,puan=0,say=0;
  el.innerHTML=`<div class="ctrls"><span>Konuşan:</span><div class="seg" id="dgC"><button data-k="0" aria-pressed="true">👦 Erkek</button><button data-k="1" aria-pressed="false">👧 Kız</button></div><button class="btn ghost" id="dgQ">Soru sor</button></div>
  <div class="arcards" id="dgG" style="margin-top:10px">${AR_DUYGU.map((d,i)=>`<button class="arc" data-i="${i}"><span style="font-size:2.2rem">${d[0]}</span><span class="tr">${d[2]}</span></button>`).join("")}</div>
  <div class="arout" id="dgS" style="margin-top:10px">${arBig("كَيْفَ حَالُكَ؟")}<div class="tr">Nasılsın?</div></div><div id="dgK" style="margin-top:8px"></div><div class="say" id="dgY">Bir yüze dokun.</div>`;
  const S=$("#dgS",el),Y=$("#dgY",el),K=$("#dgK",el);
  const cumle=(i,k)=>"أَنَا "+(k?arDisil(AR_DUYGU[i][1]):AR_DUYGU[i][1])+".";
  function soruBasligi(){S.innerHTML=`${arBig(kiz?"كَيْفَ حَالُكِ؟":"كَيْفَ حَالُكَ؟")}<div class="tr">Nasılsın? (${kiz?"kıza":"erkeğe"})</div>`}
  $$("#dgG .arc",el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;K.innerHTML="";$$("#dgG .arc",el).forEach(x=>x.classList.toggle("on",x===b));
    S.innerHTML=`${arBig(cumle(i,kiz))}<div class="tr">Ben ${AR_DUYGU[i][2]}${{"mutlu":"yum","üzgün":"üm","kızgın":"ım","korkmuş":"um","yorgun":"um","hasta":"yım","aç":"ım"}[AR_DUYGU[i][2]]}.</div>`;
    Y.innerHTML=kiz?`Konuşan kız: ${arA(AR_DUYGU[i][1])} → ${arA(arDisil(AR_DUYGU[i][1]))} (sona ${arA("ـَةٌ")} geldi).`:`Konuşan erkek: ${arA(AR_DUYGU[i][1])} olduğu gibi kalır.`;});
  $$("#dgC button",el).forEach(b=>b.onclick=()=>{kiz=+b.dataset.k;$$("#dgC button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));soruBasligi();K.innerHTML="";Y.textContent="Bir yüze dokun."});
  $("#dgQ",el).onclick=()=>{const i=Math.floor(Math.random()*AR_DUYGU.length),k=Math.round(Math.random());
    S.innerHTML=`<div style="font-size:3rem">${k?"👧":"👦"} ${AR_DUYGU[i][0]}</div><div class="tr">${k?"Ayşe":"Ali"} nasıl hissettiğini söylüyor. Hangi cümle doğru?</div>`;
    const j=(i+1+Math.floor(Math.random()*(AR_DUYGU.length-1)))%AR_DUYGU.length;
    const sec=arKar([[i,k],[i,1-k],[j,k],[j,1-k]]);
    arSecenek(K,sec.map(([a,b])=>arA(cumle(a,b))),sec.findIndex(([a,b])=>a===i&&b===k),ok=>{say++;if(ok)puan++;
      Y.innerHTML=`${ok?"Doğru!":"Olmadı."} ${k?"Ayşe kız olduğu için sona ـَةٌ gelir.":"Ali erkek olduğu için kelime olduğu gibi kalır."} Puan: ${puan} / ${say}`;});};
};

/* 10) Haftalık hava durumu: gün + gündüz/gece seç, Arapça cümleyi gör; soru modu */
const AR_DURUM={"مُشْمِسٌ":["☀️","güneşli"],"غَائِمٌ":["☁️","bulutlu"],"مُمْطِرٌ":["🌧️","yağmurlu"],"مُثْلِجٌ":["❄️","karlı"]};
const arSicak=d=>d>=25?["حَارٌّ","sıcak"]:d>=15?["مُعْتَدِلٌ","ılık"]:["بَارِدٌ","soğuk"];
W.arHava=el=>{
  const G=[["Pazartesi","مُشْمِسٌ",28,17],["Salı","غَائِمٌ",22,13],["Çarşamba","مُمْطِرٌ",16,9],["Perşembe","مُمْطِرٌ",13,6],["Cuma","مُثْلِجٌ",2,-4],["Cumartesi","غَائِمٌ",9,1],["Pazar","مُشْمِسٌ",19,8]];
  let g=0,gece=0,puan=0,say=0;
  el.innerHTML=`<div class="ctrls"><div class="seg" id="hvZ"><button data-z="0" aria-pressed="true">☀️ ${arA("نَهَارًا")} gündüz</button><button data-z="1" aria-pressed="false">🌙 ${arA("لَيْلًا")} gece</button></div><button class="btn ghost" id="hvQ">Soru sor</button></div>
  <div class="arhafta" id="hvG"></div><div class="arout" id="hvS" style="margin-top:10px"></div><div id="hvK" style="margin-top:8px"></div><div class="say" id="hvY"></div>`;
  const zaman=i=>i===0?["الْيَوْمَ ","Bugün"]:i===1?["غَدًا ","Yarın"]:["",G[i][0]];
  const cumle=(i,z)=>{const d=G[i],s=arSicak(z?d[3]:d[2]),t=zaman(i);
    return [t[0]+"الْجَوُّ "+d[1]+" وَ"+s[0]+" "+(z?"لَيْلًا":"نَهَارًا")+".",`${t[1]} ${z?"gece":"gündüz"} hava ${AR_DURUM[d[1]][1]} ve ${s[1]}.`]};
  function ciz(){
    $("#hvG",el).innerHTML=G.map((d,i)=>`<button class="gun ${i===g?"on":""}" data-i="${i}"><small>${i===0?"Bugün":i===1?"Yarın":d[0]}</small><span>${AR_DURUM[d[1]][0]}</span><b>${gece?d[3]:d[2]}°</b></button>`).join("");
    $$("#hvG .gun",el).forEach(b=>b.onclick=()=>{g=+b.dataset.i;$("#hvK",el).innerHTML="";ciz()});
    const c=cumle(g,gece);$("#hvS",el).innerHTML=`${arBig(c[0])}<div class="tr">${c[1]}</div>`;
    $("#hvY",el).innerHTML=g<2?`${arA(g?"غَدًا":"الْيَوْمَ")} = ${g?"yarın":"bugün"}. Sıcaklık 25° ve üstü ${arA("حَارٌّ")}, 15-24° ${arA("مُعْتَدِلٌ")}, 15° altı ${arA("بَارِدٌ")}.`
      :`Sıcaklık 25° ve üstü ${arA("حَارٌّ")}, 15-24° ${arA("مُعْتَدِلٌ")}, 15° altı ${arA("بَارِدٌ")}.`;}
  $$("#hvZ button",el).forEach(b=>b.onclick=()=>{gece=+b.dataset.z;$$("#hvZ button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));$("#hvK",el).innerHTML="";ciz()});
  $("#hvQ",el).onclick=()=>{const i=Math.floor(Math.random()*2),z=Math.round(Math.random());g=i;gece=z;
    $$("#hvZ button",el).forEach(x=>x.setAttribute("aria-pressed",+x.dataset.z===z));ciz();
    $("#hvS",el).innerHTML=`<div class="tr">${i?"Yarın":"Bugün"} ${z?"gece":"gündüz"} hava nasıl? Kartlara bak, doğru cümleyi seç.</div>`;
    const yanlis=[cumle(i,1-z)[0],cumle(1-i,z)[0],cumle(1-i,1-z)[0]].filter(x=>x!==cumle(i,z)[0]);
    const sec=arKar([cumle(i,z)[0],...new Set(yanlis)]).slice(0,4);
    arSecenek($("#hvK",el),sec.map(x=>arA(x)),sec.indexOf(cumle(i,z)[0]),ok=>{say++;if(ok)puan++;
      $("#hvY",el).innerHTML=`${ok?"Doğru!":"Olmadı."} ${cumle(i,z)[1]} Puan: ${puan} / ${say}`;});};
  ciz();
};

/* 11) Havaya göre giyin */
const AR_GIYSI=[["قَمِيصٌ","الْقَمِيصَ","gömlek","👕"],["بِنْطَالٌ","الْبِنْطَالَ","pantolon","👖"],["مِعْطَفٌ","الْمِعْطَفَ","palto","🧥"],["وِشَاحٌ","الْوِشَاحَ","atkı","🧣"],["قُبَّعَةٌ","الْقُبَّعَةَ","şapka, bere","🧢"],["جَوْرَبٌ","الْجَوْرَبَ","çorap","🧦"],["حِذَاءٌ","الْحِذَاءَ","ayakkabı","👟"],["مِظَلَّةٌ","الْمِظَلَّةَ","şemsiye","☂️"]];
W.arGiyin=el=>{
  /* [hava cümlesi, Türkçe, gerekli, uygunsuz] dizinler AR_GIYSI'ye göre */
  const H=[["الْجَوُّ حَارٌّ وَمُشْمِسٌ.","Hava sıcak ve güneşli. ☀️",[0,4],[2,3]],["الْجَوُّ بَارِدٌ.","Hava soğuk. 🥶",[2,3],[]],["الْجَوُّ مُمْطِرٌ.","Hava yağmurlu. 🌧️",[7],[]],["الْجَوُّ بَارِدٌ وَمُثْلِجٌ.","Hava soğuk ve karlı. ❄️",[2,3,4],[7]]];
  let h=0,sec=new Set();
  el.innerHTML=`<div class="seg" id="gyH">${H.map((x,i)=>`<button data-h="${i}" aria-pressed="${i===0}">${x[1]}</button>`).join("")}</div>
  <div class="arcards" id="gyG" style="margin-top:10px"></div>
  <div class="ctrls" style="margin:10px 0"><button class="btn" id="gyK">Kontrol et</button><button class="btn ghost" id="gyT">Temizle</button></div>
  <div class="arout" id="gyS"></div><div class="say" id="gyY">Havaya uygun kıyafet ve eşyalara dokun, sonra kontrol et.</div>`;
  function ciz(){$("#gyG",el).innerHTML=AR_GIYSI.map((o,i)=>`<button class="arc ${sec.has(i)?"on":""}" data-i="${i}"><span style="font-size:2rem">${o[3]}</span><span class="ab">${o[0]}</span><span class="tr">${o[2]}</span></button>`).join("");
    $$("#gyG .arc",el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;sec.has(i)?sec.delete(i):sec.add(i);ciz()});
    $("#gyS",el).innerHTML=`${arBig(H[h][0])}<div class="tr">${H[h][1]}</div>`;}
  $$("#gyH button",el).forEach(b=>b.onclick=()=>{h=+b.dataset.h;sec.clear();$$("#gyH button",el).forEach(x=>x.setAttribute("aria-pressed",x===b));$("#gyY",el).textContent="Havaya uygun kıyafet ve eşyalara dokun, sonra kontrol et.";ciz()});
  $("#gyT",el).onclick=()=>{sec.clear();ciz()};
  $("#gyK",el).onclick=()=>{const x=H[h],eksik=x[2].filter(i=>!sec.has(i)),fazla=x[3].filter(i=>sec.has(i));
    const giy=[...sec].filter(i=>i!==7).map(i=>AR_GIYSI[i][1]),al=sec.has(7);
    const c=(giy.length?"أَلْبَسُ "+giy.join(" وَ")+".":"")+(al?(giy.length?" ":"")+"آخُذُ الْمِظَلَّةَ.":"");
    $("#gyS",el).innerHTML=`${arBig(x[0])}${c?arBig(c):""}`;
    $("#gyY",el).innerHTML=!eksik.length&&!fazla.length&&sec.size?`Harika, bu havaya uygun giyindin!`
      :`${eksik.length?`Unutma: ${eksik.map(i=>arA(AR_GIYSI[i][0])+" "+AR_GIYSI[i][2]).join(", ")}. `:""}${fazla.length?`Bu havada gerek yok: ${fazla.map(i=>arA(AR_GIYSI[i][0])+" "+AR_GIYSI[i][2]).join(", ")}.`:""}${!sec.size?"Önce birkaç eşya seç.":""}`;};
  ciz();
};

/* 12) Renkli dolap: eşya + renk = eril/dişil uyum */
const AR_RENK=[["kırmızı","أَحْمَرُ","حَمْرَاءُ","#d9342b"],["mavi","أَزْرَقُ","زَرْقَاءُ","#2563c9"],["yeşil","أَخْضَرُ","خَضْرَاءُ","#2e9e4f"],["sarı","أَصْفَرُ","صَفْرَاءُ","#f2c230"],["beyaz","أَبْيَضُ","بَيْضَاءُ","#ffffff"],["siyah","أَسْوَدُ","سَوْدَاءُ","#222222"],["turuncu","بُرْتُقَالِيٌّ","بُرْتُقَالِيَّةٌ","#f08a24"],["kahverengi","بُنِّيٌّ","بُنِّيَّةٌ","#7a4b2a"]];
const AR_ESYA=[["قَمِيصٌ","gömlek","👕",0],["بِنْطَالٌ","pantolon","👖",0],["مِعْطَفٌ","palto","🧥",0],["حِذَاءٌ","ayakkabı","👟",0],["قُبَّعَةٌ","şapka","🧢",1],["تَنُّورَةٌ","etek","👗",1],["حَقِيبَةٌ","çanta","🎒",1],["مِظَلَّةٌ","şemsiye","☂️",1]];
W.arRenk=el=>{
  let e=0,r=0,puan=0,say=0;
  el.innerHTML=`<div class="seg" id="rkE">${AR_ESYA.map((x,i)=>`<button data-i="${i}" aria-pressed="${i===0}">${x[2]} ${x[1]}</button>`).join("")}</div>
  <div class="arrenk" id="rkR">${AR_RENK.map((x,i)=>`<button data-i="${i}" title="${x[0]}" style="background:${x[3]}" aria-pressed="${i===0}"></button>`).join("")}</div>
  <div class="ctrls" style="margin:8px 0"><button class="btn ghost" id="rkQ">Soru sor</button></div>
  <div class="arout" id="rkS"></div><div id="rkK" style="margin-top:8px"></div><div class="say" id="rkY"></div>`;
  const ifade=(i,j)=>AR_ESYA[i][0]+" "+AR_RENK[j][AR_ESYA[i][3]?2:1];
  function ciz(){$$("#rkE button",el).forEach(x=>x.setAttribute("aria-pressed",+x.dataset.i===e));$$("#rkR button",el).forEach(x=>x.setAttribute("aria-pressed",+x.dataset.i===r));
    $("#rkK",el).innerHTML="";const E=AR_ESYA[e],R=AR_RENK[r];
    $("#rkS",el).innerHTML=`<div class="rkkutu" style="background:${R[3]}">${E[2]}</div>${arBig(ifade(e,r))}<div class="tr">${R[0]} ${E[1]}</div>`;
    $("#rkY",el).innerHTML=E[3]?`${arA(E[0])} dişil kelime (${arA("هَذِهِ")}), bu yüzden renk de dişil: ${arA(R[2])}.`:`${arA(E[0])} eril kelime (${arA("هَذَا")}), bu yüzden renk de eril: ${arA(R[1])}.`;}
  $$("#rkE button",el).forEach(b=>b.onclick=()=>{e=+b.dataset.i;ciz()});
  $$("#rkR button",el).forEach(b=>b.onclick=()=>{r=+b.dataset.i;ciz()});
  $("#rkQ",el).onclick=()=>{const i=Math.floor(Math.random()*AR_ESYA.length),j=Math.floor(Math.random()*AR_RENK.length),E=AR_ESYA[i];
    const k=(j+1+Math.floor(Math.random()*(AR_RENK.length-1)))%AR_RENK.length;
    const ters=E[0]+" "+AR_RENK[j][E[3]?1:2];
    const sec=arKar([ifade(i,j),ters,ifade(i,k),E[0]+" "+AR_RENK[k][E[3]?1:2]]);
    $("#rkS",el).innerHTML=`<div class="rkkutu" style="background:${AR_RENK[j][3]}">${E[2]}</div><div class="tr">${AR_RENK[j][0]} ${E[1]}: Arapçası hangisi?</div>`;
    arSecenek($("#rkK",el),sec.map(x=>arA(x)),sec.indexOf(ifade(i,j)),ok=>{say++;if(ok)puan++;
      $("#rkY",el).innerHTML=`${ok?"Doğru!":"Olmadı."} ${E[3]?"Dişil eşya → dişil renk.":"Eril eşya → eril renk."} Doğrusu: ${arA(ifade(i,j))}. Puan: ${puan} / ${say}`;});};
  ciz();
};
