/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/* ====================== TÜRKÇE · ETKİLEŞİMLİ PARÇALAR ====================== */

/* Ortak: çoktan seçmeli kart dizisi (soru, seçenekler, doğru, açıklama) */
const trKartlar=(el,K,bas)=>{
  let i=0,dogru=0;
  const ciz=()=>{
    if(i>=K.length){el.innerHTML=`<p><b>${dogru} / ${K.length}</b> doğru. ${dogru===K.length?"Harika, hepsini bildin!":"Yanlışlarını tekrar dene."}</p><div class="ctrls"><button class="btn" data-r>Baştan başla</button></div>`;
      $("[data-r]",el).onclick=()=>{i=0;dogru=0;ciz()};return}
    const k=K[i];
    el.innerHTML=`<div class="meta"><span>${bas} · ${i+1} / ${K.length}</span></div><p style="font-size:1.05rem">${k[0]}</p>
    <div class="bank">${k[1].map((o,n)=>`<button class="chip" data-n="${n}">${o}</button>`).join("")}</div><p class="trSonuc" aria-live="polite"></p>`;
    $$("[data-n]",el).forEach(b=>b.onclick=()=>{
      const n=+b.dataset.n,ok=n===k[2];if(ok)dogru++;
      $$("[data-n]",el).forEach(x=>{x.disabled=true;if(+x.dataset.n===k[2])x.style.borderWidth="3px"});
      b.style.background=ok?"var(--ok,#2e8b57)":"var(--bad,#c0392b)";b.style.color="#fff";
      $(".trSonuc",el).innerHTML=`<b>${ok?"Doğru!":"Olmadı."}</b> ${k[3]} <button class="btn" data-s style="margin-left:8px">Sonraki →</button>`;
      $("[data-s]",el).onclick=()=>{i++;ciz()}});
  };ciz();
};

/* 1) Anlam dedektifi: bağlamdan anlam */
W.trBaglam=el=>trKartlar(el,[
  ["Ali çok <b>mahcup</b>, yani utangaç bir çocuktu.",["korkusuz","utangaç","neşeli"],1,"“yani utangaç” bir eş anlam ipucudur."],
  ["Kardeşim <b>cesur</b>, ben ise korkağın tekiyim.",["korkusuz","yorgun","tembel"],0,"“ben ise korkak” zıt anlam ipucudur."],
  ["Çok <b>müsrif</b> davrandı, ay bitmeden harçlığı tükendi.",["tutumlu","savurgan","dikkatli"],1,"Harçlığın erken bitmesi sonuç ipucudur."],
  ["Maçtan sonra öyle <b>bitap</b> düştüm ki yürüyecek hâlim kalmadı.",["çok yorgun","çok mutlu","çok aç"],0,"“Yürüyecek hâlim kalmadı” ipucudur."],
  ["Dedem <b>cömert</b> biriydi; elindekini hep komşularıyla paylaşırdı.",["cimri","eli açık","sinirli"],1,"Paylaşma davranışı açıklama ipucudur."],
  ["Bu gelenek <b>kuşak</b>tan kuşağa aktarılarak bugüne geldi.",["kemer","nesil","yol"],1,"Geleneğin aktarılması nesilleri düşündürür."]
],"Anlamı tahmin et");

/* 2) Kelime çözümleyici: kök ve ekler */
W.trKokEk=el=>{
  const K=[["gözlükçülerde",["göz","lük","çü","ler","de"],["kök","yapım","yapım","çekim","çekim"]],
    ["evlerimizden",["ev","ler","imiz","den"],["kök","çekim","çekim","çekim"]],
    ["kitaplık",["kitap","lık"],["kök","yapım"]],
    ["balıkçılar",["balık","çı","lar"],["kök","yapım","çekim"]],
    ["silgimi",["sil","gi","mi"],["kök","yapım","çekim"]],
    ["tuzsuzluk",["tuz","suz","luk"],["kök","yapım","yapım"]]];
  const RENK={kök:"var(--d-tr)",yapım:"var(--amber,#d4a017)",çekim:"var(--d-mat,#2563c9)"};
  let i=0,acik=0;
  const ciz=()=>{const [kel,p,t]=K[i];
    el.innerHTML=`<p>Kelimeyi parçalarına ayırmak için <b>Ayır</b> düğmesine bas. Her basışta bir parça açılır.</p>
    <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:1.5rem;font-weight:700;justify-content:center;align-items:flex-start">${p.slice(0,acik).map((x,n)=>`<span style="padding:6px 10px;border-radius:10px;border:2px solid ${RENK[t[n]]};color:${RENK[t[n]]};text-align:center">${x}<small style="display:block;font-size:.7rem;font-weight:600">${t[n]}</small></span>`).join("")}${acik<p.length?`<span style="padding:6px 10px;border:2px dashed var(--line);border-radius:10px">${p.slice(acik).join("")}</span>`:""}</div>
    <p style="text-align:center;color:var(--muted)">${acik>=p.length?"Tamam! "+kel+" = "+p.join(" + "):"Kelime: "+kel}</p>
    <div class="ctrls"><button class="btn ghost" data-o>← Önceki kelime</button><button class="btn" data-a ${acik>=p.length?"disabled":""}>Ayır</button><button class="btn ghost" data-n>Sonraki kelime →</button></div>
    <p style="font-size:.85rem"><span style="color:${RENK.kök}">■ kök</span> &nbsp; <span style="color:${RENK.yapım}">■ yapım eki (yeni kelime)</span> &nbsp; <span style="color:${RENK.çekim}">■ çekim eki (cümleye bağlar)</span></p>`;
    $("[data-a]",el).onclick=()=>{acik++;ciz()};
    $("[data-n]",el).onclick=()=>{i=(i+1)%K.length;acik=0;ciz()};
    $("[data-o]",el).onclick=()=>{i=(i+K.length-1)%K.length;acik=0;ciz()};
  };ciz();
};

/* 3) Ayrı mı bitişik mi: de/da, ki, mi */
W.trDeDa=el=>trKartlar(el,[
  ["Ben___ seninle geleceğim.",["Ben de","Bende"],0,"Bağlaç olan de ayrı yazılır; çıkarınca anlam bozulmaz."],
  ["Kitaplar dolap___ duruyor.",["dolap da","dolapta"],1,"Bulunma hâl eki bitişik yazılır."],
  ["Yarın bizimle gelir___?",["gelir misin","gelirmisin"],0,"Soru eki ayrı yazılır, sonraki ekler ona bitişir."],
  ["Sınıf___ kitapları kim topladı?",["sınıftaki","sınıf da ki"],0,"Hâl eki de bitişik, -ki eki de bitişik: sınıftaki."],
  ["Duydum___ yarışmayı kazanmışsın.",["Duydum ki","Duydumki"],0,"Bağlaç olan ki ayrı yazılır."],
  ["Bu kalem senin mi, benim___?",["benimki mi","benim ki mi"],0,"-ki eki bitişik, soru eki ayrı yazılır."],
  ["Sen___ mi Ankara'ya gidiyorsun?",["sen de","sende"],0,"Bağlaç de: “Sen de mi gidiyorsun?”"],
  ["Para cüzdan___ kalmış.",["cüzdanda","cüzdan da"],0,"“Cüzdanda” yer bildirir; ek bitişiktir."]
],"Doğru yazımı seç");

/* Venn kutuları: metin içi karşılaştırma (T.O.6.10) */
W.trVenn=el=>{
  const M="Köyde sabahlar horoz sesiyle başlar. Havada taze ekmek kokusu olur. Şehirde ise sabahlar korna sesiyle başlar, egzoz kokusu gelir. İki yerde de insanlar erkenden işe koşar ve kahvaltıyı ailece yapar.";
  const O=[["Horoz sesiyle uyanma","A"],["Taze ekmek kokusu","A"],["Korna sesiyle uyanma","B"],["Egzoz kokusu","B"],["Erkenden işe koşma","AB"],["Ailece kahvaltı","AB"]];
  let i=0,p=0;const sira=[...O.keys()].sort(()=>Math.random()-.5);
  el.innerHTML=`<p class="say"><b>Metin:</b> ${M}</p><p class="say" id="tvQ"></p><div class="ctrls"><span class="seg"><button data-v="A">Yalnız köy</button><button data-v="AB">İkisi de</button><button data-v="B">Yalnız şehir</button></span></div><div class="readout" id="tvR"></div>`;
  const show=()=>{if(i>=O.length){$("#tvQ",el).innerHTML=`<b>Bitti!</b> ${O.length} unsurdan ${p} tanesini doğru yerleştirdin. Ortadaki kutu <b>benzerlikleri</b>, yanlar <b>farkları</b> gösterir.`;return}$("#tvQ",el).innerHTML=`<b>${i+1}/${O.length}.</b> “${O[sira[i]][0]}” hangi kutuya girer?`};
  $$(".seg button",el).forEach(b=>b.onclick=()=>{if(i>=O.length)return;const o=O[sira[i]],ok=b.dataset.v===o[1];if(ok)p++;
    $("#tvR",el).insertAdjacentHTML("beforeend",`<span class="pill ${ok?"okp":"badp"}">${o[0]} → ${o[1]==="A"?"köy":o[1]==="B"?"şehir":"ikisi de"}</span>`);i++;show()});
  show();
};

/* Hece sayacı ve kafiye bulucu (T.O.6.18) */
W.trHece=el=>{
  el.innerHTML=`<p class="say">Her satıra bir dize yaz. Hece = ünlü sayısı. Son kelimelerin ortak sonu gösterilir.</p>
  <textarea id="thT" rows="4" style="width:100%;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);font:inherit;line-height:1.5">Yollar uzar dağa doğru
Rüzgâr eser bağa doğru
Kuşlar uçar göğe doğru
Gönlüm koşar köye doğru</textarea><div class="tbl" id="thO" style="margin-top:10px"></div><div class="say" id="thX"></div>`;
  const unlu=c=>"aeıioöuüâîû".includes(c);
  const kelimeHece=w=>{const c=[...w],v=c.map((x,i)=>unlu(x)?i:-1).filter(i=>i>=0);if(!v.length)return[w];const r=[];let bas=0;
    for(let k=0;k<v.length-1;k++){const ara=v[k+1]-v[k]-1,kes=ara===0?v[k+1]:v[k+1]-1;r.push(c.slice(bas,kes).join(""));bas=kes}r.push(c.slice(bas).join(""));return r};
  const hece=d=>d.toLocaleLowerCase("tr").replace(/[^a-zçğıöşüâîû ]/g,"").split(/\s+/).filter(Boolean).flatMap(kelimeHece);
  const ortakSon=k=>{if(k.length<2)return"";let s="";for(let n=1;n<=Math.min(...k.map(x=>x.length));n++){const e=k[0].slice(-n);if(k.every(x=>x.slice(-n)===e))s=e;else break}return s};
  function draw(){
    const L=$("#thT",el).value.split("\n").map(x=>x.trim()).filter(Boolean);
    const H=L.map(hece),son=L.map(x=>x.toLocaleLowerCase("tr").replace(/[^a-zçğıöşüâîû ]/g,"").trim().split(/\s+/).slice(-1)[0]||"");
    $("#thO",el).innerHTML=`<table><tr><th>Dize</th><th>Heceler</th><th>Sayı</th></tr>${L.map((l,i)=>`<tr><td>${i+1}</td><td>${H[i].join("-")}</td><td><b>${H[i].length}</b></td></tr>`).join("")}</table>`;
    const say=[...new Set(H.map(h=>h.length))],os=ortakSon(L.map(x=>x.toLocaleLowerCase("tr").replace(/[^a-zçğıöşüâîû ]/g,"").trim()));
    $("#thX",el).innerHTML=`${say.length===1&&L.length>1?`Bütün dizeler <b>${say[0]}</b> heceli → <b>${say[0]}'li hece ölçüsü</b>.`:"Hece sayıları farklı → <b>serbest ölçü</b> olabilir."}<br>Son kelimeler: ${son.join(" · ")}${os.trim()?`<br>Ortak son: <b>“${os.trim()}”</b> → aynı görevli ek/kelimeyse <b>redif</b>; ondan önceki benzer sesler <b>kafiyedir</b>.`:""}`;
  }
  $("#thT",el).oninput=draw;draw();
};

/* Hangi düşünceyi geliştirme yolu? (T.O.6.19) */
W.trGelistir=el=>{
  const Y=["Tanımlama","Örneklendirme","Karşılaştırma","Tanık gösterme","Sayısal veri","Benzetme"];
  const S=[["Ekosistem, canlıların ve çevrelerinin oluşturduğu bütündür.",0],["Kuru baklagiller, örneğin nohut ve mercimek, protein deposudur.",1],["Kedi bağımsızdır; köpek ise sahibine daha bağlıdır.",2],["Mevlânâ'nın dediği gibi “Ne olursan ol, yine gel.”",3],["Sınıftaki 30 öğrencinin 24'ü bisiklet sürebiliyor.",4],["Çocuğun kahkahası şelale gibi coşkuluydu.",5],["Ormanlar, Dünya'nın akciğerleri gibidir.",5],["Bir araştırmaya göre çocukların %60'ı günde 2 saatten fazla ekrana bakıyor.",4]];
  let i=0,p=0,cev=false;const sira=[...S.keys()].sort(()=>Math.random()-.5);
  el.innerHTML=`<p class="say" id="tgQ"></p><div class="ctrls"><span class="seg">${Y.map((y,k)=>`<button data-k="${k}">${y}</button>`).join("")}</span></div><div class="ctrls" style="margin-top:8px"><button class="btn ghost" id="tgN">Sonraki</button><span class="pill accp" id="tgP">Puan: 0</span></div><div class="say" id="tgX"></div>`;
  const show=()=>{cev=false;$("#tgQ",el).innerHTML=`<b>${i+1}/${S.length}.</b> “${S[sira[i]][0]}”`;$("#tgX",el).textContent="";$$(".seg button",el).forEach(b=>b.setAttribute("aria-pressed","false"))};
  $$(".seg button",el).forEach(b=>b.onclick=()=>{if(cev)return;cev=true;const d=S[sira[i]][1],ok=+b.dataset.k===d;if(ok)p++;b.setAttribute("aria-pressed","true");$("#tgP",el).textContent="Puan: "+p;$("#tgX",el).innerHTML=`${ok?"✓ Doğru":"✗ Yanlış"}: <b>${Y[d]}</b>.`});
  $("#tgN",el).onclick=()=>{if(i<S.length-1){i++;show()}else{$("#tgQ",el).innerHTML=`<b>Bitti!</b> ${S.length} cümleden ${p} doğru.`;i=-1;p=0;$("#tgP",el).textContent="Puan: 0"}};
  show();
};

/* ===== 2. dönem ortak: sınıflandırma oyunu ===== */
function trSinifla(el,kat,og,soru){
  let i=0,puan=0,cev=false;const sira=og.map((_,k)=>k).sort(()=>Math.random()-.5);
  el.innerHTML=`<div class="readout"><span class="pill" id="tsN"></span><span class="pill okp" id="tsP"></span></div><div class="tlcard" id="tsQ" style="margin-top:8px"></div>
  <div class="ctrls" style="margin-top:8px">${kat.map((k,j)=>`<button class="btn ghost" data-j="${j}">${k}</button>`).join("")}</div><div class="say" id="tsX" style="margin-top:8px"></div><button class="btn" id="tsS" style="margin-top:8px" hidden>Sonraki →</button>`;
  function draw(){const o=og[sira[i]];cev=false;$("#tsN",el).textContent=`${i+1} / ${og.length}`;$("#tsP",el).textContent=`Doğru: ${puan}`;$("#tsQ",el).innerHTML=`<p style="font-size:1.05rem;margin:0">${o[0]}</p>`;$("#tsX",el).innerHTML=soru||"Hangisi?";$("#tsS",el).hidden=true}
  $$("[data-j]",el).forEach(b=>b.onclick=()=>{if(cev)return;cev=true;const o=og[sira[i]],ok=+b.dataset.j===o[1];if(ok)puan++;$("#tsP",el).textContent=`Doğru: ${puan}`;
    $("#tsX",el).innerHTML=`${ok?'<span class="pill okp">Doğru</span>':`<span class="pill badp">Doğrusu: ${kat[o[1]]}</span>`} ${o[2]||""}`;if(i<og.length-1)$("#tsS",el).hidden=false;else $("#tsX",el).innerHTML+=` <br><b>Bitti! ${puan} / ${og.length}</b>`});
  $("#tsS",el).onclick=()=>{i++;draw()};draw();
}

/* ===== 4. Tema · İletişim ve Sosyal İlişkiler ===== */
W.trBenDili=el=>trSinifla(el,["Sen dili","Ben dili"],[
 ["“Hep geç kalıyorsun, sana güvenilmez!”",0,"Suçlayıcı, karşıdakini hedef alıyor."],
 ["“Geç kaldığında merak ediyorum, endişeleniyorum.”",1,"Duygusunu anlatıyor, suçlamıyor."],
 ["“Odanı yine dağıtmışsın, ne dağınık birisin!”",0,"Kişiliğe saldırı."],
 ["“Oda dağınık olunca aradığımı bulamıyorum, bu beni üzüyor.”",1,"Durum + duygu."],
 ["“Sus artık, hiç dinlemiyorsun!”",0,"Emir ve suçlama."],
 ["“Sözüm kesildiğinde anlatmak istediğimi unutuyorum.”",1,"Kendi yaşadığını açıklıyor."],
 ["“Sen zaten hiçbir şeyi beceremezsin.”",0,"Genelleme ve kırıcı yargı."],
 ["“Ödevi birlikte yapabilirsek daha rahat ederim.”",1,"İsteğini nazikçe anlatıyor."]],"Bu cümle hangi dille kurulmuş?");
W.trMetinYapi=el=>trSinifla(el,["Karşılaştırma / zıtlık","Neden-sonuç","Sorun-çözüm","Sıralama / zaman","Tanımlama / açıklama"],[
 ["Mektup günlerce yolda kalırdı; e-posta ise saniyeler içinde ulaşır. İkisi de iletişim aracıdır ama hızları çok farklıdır.",0,"İpucu: “ise, ama, farklı, benzer”."],
 ["Sosyal medyada saatlerce kalan gençlerin uyku süresi azaldı. Bu yüzden derslerde dikkat dağınıklığı arttı.",1,"İpucu: “bu yüzden, çünkü, sonucunda”."],
 ["Sınıfta herkes aynı anda konuşunca kimse kimseyi duyamıyordu. Söz hakkı için el kaldırma kuralı konunca sorun çözüldü.",2,"Önce sorun, sonra çözüm."],
 ["Önce konuşmanın konusunu belirleyin. Ardından notlarınızı hazırlayın. Son olarak arkadaşlarınızın önünde prova yapın.",3,"İpucu: “önce, ardından, son olarak”."],
 ["Empati, kendini karşındakinin yerine koyarak onun duygu ve düşüncelerini anlamaya çalışmaktır.",4,"Bir kavram tanımlanıyor."],
 ["Telefonla konuşurken yüz ifadesini göremeyiz; yüz yüze konuşmada ise jest ve mimikler de anlam taşır.",0,"İki durum karşılaştırılıyor."],
 ["Komşular birbirini tanımadığı için apartmanda küçük sorunlar büyüyordu. Yönetici bir tanışma çayı düzenledi ve sorunlar azaldı.",2,"Sorun → çözüm."],
 ["Telgraf 19. yüzyılda kullanılmaya başlandı. Daha sonra telefon icat edildi. 20. yüzyılın sonunda ise internet yaygınlaştı.",3,"Zaman sırası."]],"Metin hangi yapıyla düzenlenmiş?");
W.trAmacKosul=el=>trSinifla(el,["Amaç","Koşul","Neden"],[
 ["Sınavı kazanmak için her gün düzenli çalışıyor.",0,"“için” amaç bildiriyor: ne için?"],
 ["Erken yatarsan sabah dinç uyanırsın.",1,"“-sa/-se” koşul: hangi şartla?"],
 ["Yağmur yağdığı için maç ertelendi.",2,"Gerçekleşmiş bir sonucun sebebi."],
 ["Kardeşine yardım etmek amacıyla erken kalktı.",0,"“amacıyla”."],
 ["Eğer zamanında gelirsen seni de götürürüz.",1,"“eğer … -se”."],
 ["Okudukça kelime hazinesi zenginleşiyor.",1,"“-dıkça”: koşul/ölçü ilişkisi."],
 ["Ders çalışayım diye kütüphaneye gitti.",0,"“diye” amaç bildiriyor."],
 ["Yorulduğundan erkenden uyudu.",2,"“-dığından”: sebep."],
 ["Ödevini bitirmek üzere masaya oturdu.",0,"“üzere”: amaç."],
 ["Şu şartla gelirim: herkes zamanında hazır olacak.",1,"“şu şartla”."]],"Cümlede hangi anlam ilişkisi var?");

/* ===== 5. Tema · Bilim ve Teknoloji ===== */
W.trSozSanati=el=>trSinifla(el,["Benzetme","Kişileştirme","Konuşturma","Abartma"],[
 ["Robotun gözleri iki küçük yıldız gibi parlıyordu.",0,"“gibi” ile benzetme."],
 ["Bilgisayar yorgun düşmüş, homurdanarak kapandı.",1,"İnsana ait özellik (yorulmak) cansıza verilmiş."],
 ["Telefon bana “Şarjım bitiyor, beni unutma!” dedi.",2,"Cansız varlık konuşturulmuş."],
 ["Laboratuvarda bin yıl bekledim, deney bir türlü bitmedi.",3,"Bir olay olduğundan çok büyük anlatılmış."],
 ["Bilim insanı kartal gibi keskin bakışlarla mikroskoba eğildi.",0,"Benzetme."],
 ["Rüzgâr türbinleri tepede kollarını sallayarak bizi selamlıyordu.",1,"Kişileştirme."],
 ["Uzay aracı, “Ben de yıldızları görmek istiyorum!” diye haykırdı.",2,"Konuşturma (kişileştirmeyi de içerir)."],
 ["Yeni oyun o kadar hızlı ki göz açıp kapayıncaya kadar dünyayı dolaşıyorsun.",3,"Abartma."]],"Hangi söz sanatı var?");
W.trAcikOrtuk=el=>trSinifla(el,["Açık ifade","Örtük ifade"],[
 ["“Yarın saat 10.00'da bilim fuarı başlayacak.”",0,"Bilgi doğrudan verilmiş."],
 ["“Ne kadar çok çalışmışsın, bütün deneylerin aynı sonucu vermiş!” (Öğretmen, sonuçların kopya olabileceğini düşünüyor.)",1,"Asıl düşünce dolaylı söylenmiş."],
 ["“Pencereyi açar mısın, burası biraz havasız.”",0,"İstek açık."],
 ["“Bu odada kimse çöp kutusunu görmüyor galiba.”",1,"Çöpleri atın demek istiyor ama doğrudan söylemiyor."],
 ["“Yapay zekâ ödevini yapmana yardım edebilir ama düşünmeyi senin yerine yapamaz.”",0,"Düşünce açıkça söylenmiş."],
 ["“Sizin sınıfın tahtası hep ne kadar temiz duruyor!” (Diğer sınıfa söylenen bir sitem.)",1,"Karşılaştırma ile dolaylı uyarı."]],"Bu söz açık mı, örtük mü?");
W.trHikayeHarita=el=>{
  const M="Geçen kış, Elif'in köyündeki elektrik direklerinden biri fırtınada devrildi. Köy iki gün karanlıkta kaldı. Elif, okulda öğrendiği bilgilerle eski bisikletine küçük bir dinamo bağladı. Pedal çevirdikçe ampul yanıyordu. Komşu çocuklar sırayla pedal çevirip yaşlı Hasan Dede'nin odasını aydınlattı. Elektrik geldiğinde Elif bir karar verdi: büyüyünce enerji mühendisi olacaktı.";
  const U=[["Olay","Fırtınada elektriğin kesilmesi ve Elif'in bisikletle ışık üretmesi"],["Kişiler","Elif (başkişi), komşu çocuklar, Hasan Dede"],["Yer","Elif'in köyü, Hasan Dede'nin odası"],["Zaman","Geçen kış, iki gün"],["Anlatıcı","3. kişi (o) anlatıcı: olayları dışarıdan anlatıyor"],["Ana fikir","Bilgi, zor durumlarda çözüm üretmemizi sağlar."]];
  let ac=new Set();
  el.innerHTML=`<div class="tlcard"><p>${M}</p></div><p class="say" style="margin-top:8px">Önce kendin bul, sonra kutuya dokunup kontrol et.</p><div class="cards4" id="hhK" style="margin-top:8px"></div>`;
  function draw(){$("#hhK",el).innerHTML=U.map((u,i)=>`<div class="mini" data-i="${i}" style="cursor:pointer"><h4>${u[0]}</h4><p>${ac.has(i)?u[1]:"<i>dokun ve gör</i>"}</p></div>`).join("");$$("#hhK .mini",el).forEach(m=>m.onclick=()=>{const i=+m.dataset.i;ac.has(i)?ac.delete(i):ac.add(i);draw()})}
  draw();
};

/* ===== 6. Tema · Lider Ruhlar ===== */
W.trOznelNesnel=el=>trSinifla(el,["Nesnel","Öznel"],[
 ["Selimiye Camii 1575 yılında tamamlandı.",0,"Kanıtlanabilir bilgi."],
 ["Selimiye, dünyanın en etkileyici yapısıdır.",1,"Kişisel beğeni; herkes aynı düşünmeyebilir."],
 ["Naim Süleymanoğlu üç olimpiyatta altın madalya kazandı.",0,"Kanıtlanabilir."],
 ["Bu kitabı okumayan çok şey kaybeder.",1,"Kişisel yargı."],
 ["Aziz Sancar 2015 yılında Nobel Kimya Ödülü'nü aldı.",0,"Kanıtlanabilir."],
 ["Takımımızın kaptanı en cesur oyuncudur.",1,"Kişisel değerlendirme."],
 ["Kitap 12 bölümden oluşuyor.",0,"Sayılabilir, doğrulanabilir."],
 ["Yazarın anlatımı oldukça sürükleyici.",1,"Beğeni bildiriyor."]],"Bu yargı nesnel mi, öznel mi?");
W.trBenzerOlumsuz=el=>trSinifla(el,["Benzerlik","Olumsuzluk"],[
 ["Gökyüzü sanki bir mavi örtü gibiydi.",0,"“sanki, gibi”."],["Maalesef toplantıya yetişemedim.",1,"“maalesef”."],
 ["Kazağının rengi mavimsi bir griydi.",0,"“-msı/-msi” benzerlik."],["Bu işi yapmak asla kolay değil.",1,"“asla, değil”."],
 ["Âdeta uçarak sahneye çıktı.",0,"“âdeta”."],["Ödevini yapmadan oyuna başlamadı.",1,"“-ma/-me”."],
 ["Kardeşi de aynı şekilde düşünüyordu.",0,"“aynı şekilde”."],["Susuz kalan çiçekler soldu.",1,"“-sız/-süz” yokluk bildirir."],
 ["Yorgunmuş gibi davranıyordu.",0,"“-mış gibi”."],["Ne yazık ki bilet kalmamış.",1,"“ne yazık ki”."]],"Cümledeki yapı hangi işlevde?");
W.trBuyukHarf=el=>trSinifla(el,["Doğru yazılmış","Yanlış yazılmış"],[
 ["Ankara'da Anıtkabir'i ziyaret ettik.",0,"Özel adlar büyük harfle başlar, ekler kesmeyle ayrılır."],
 ["Bayram'da dedemlere gittik.",1,"Bayram özel ad değilse küçük yazılır: bayramda. (Ramazan Bayramı gibi adlarda büyük.)"],
 ["Türkiye Büyük Millet Meclisi 23 Nisan 1920'de açıldı.",0,"Kurum adlarının her kelimesi büyük harfle başlar."],
 ["dedem her sabah gazete okur.",1,"Cümle büyük harfle başlar."],
 ["Bu yaz Karadeniz'e gideceğiz.",0,"Deniz adı özel addır."],
 ["Ömer Seyfettin'in hikâyelerini severim.",0,"Kişi adı büyük harfle başlar."],
 ["Pazartesi günü Matematik sınavı var.",1,"Ders adları ve gün adları cümle ortasında küçük yazılır: pazartesi, matematik."],
 ["Süleymaniye Camii, Mimar Sinan'ın eseridir.",0,"Unvan ve yapı adları büyük harfle başlar."]],"Büyük harf kullanımı doğru mu?");
