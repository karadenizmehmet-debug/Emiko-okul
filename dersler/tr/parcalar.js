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
