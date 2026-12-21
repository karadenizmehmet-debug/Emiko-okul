"""Sosyal Bilgiler 6 · Deneme Sınavı içeriği (uygulama + Express PDF) · Mehmet Karadeniz, 2026-2027"""
AD = "Sosyal Bilgiler"
KAPAK_AD = "SOSYAL"
SURE = 20
OZET = "Gruplar ve roller, kültürel bağlar, müzakere, konum, doğal-beşerî çevre, Türk dünyası, ilk Türk devletleri"
KAPAK_P = "Gruplar-roller, müzakere, konum, çevre, Türk dünyası ve ilk Türk devletleri."
NASIL = "En çok soru <b>gruplar ve roller</b>den (3), sonra <b>konum</b>dan (2). Soru metin, şema ya da tabloyla gelirse cevabı <b>verilen kaynaktan</b> doğrula."
HARITA = [
    ("44060111", "Dâhil olduğu grupların ve bu gruplardaki rollerinin zaman içerisinde değişebileceğine ilişkin çıkarım yapabilme", 3),
    ("44060211", "Ülkemizin, kıtaların ve okyanusların konum özelliklerini belirleyebilme", 2),
    ("44060112", "Kültürel bağlarımızın toplumsal birliğe etkisini yorumlayabilme", 1),
    ("44060113", "Toplumsal hayatta karşılaşılan sorunlara yönelik çözüm önerilerini müzakere edebilme", 1),
    ("44060212", "Ülkemizin doğal ve beşerî çevre özellikleri arasındaki ilişkiyi çözümleyebilme", 1),
    ("44060213", "Ülkemizin Türk dünyasıyla kültürel iş birliklerini yorumlayabilme", 1),
    ("44060311", "Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme", 1)]

BOLUMLER = [
 {"id": "ds1", "nav": "Gruplar, bağlar, müzakere", "renk": "mor", "baslik": "Gruplar ve roller, kültürel bağlar, müzakere", "sn": 5, "blok": [
  ("ez", "GRUP: ortak amaç · ROL: gruptaki görev = HAK + SORUMLULUK · ikisi de ZAMANLA DEĞİŞİR"),
  ("tb", ["Grup", "Nasıl girilir?", "Örnek roller"], [
    ["Aile, akraba", "<b>doğuştan</b>", "evlat, kardeş, torun"],
    ["Okul, sınıf", "zamanla", "öğrenci, sınıf başkanı"],
    ["Takım, kulüp", "<b>kendi isteğiyle</b>", "oyuncu, kaptan, üye"]]),
  ("ul", ["Bir kişinin <b>aynı anda birçok rolü</b> olur: evde kardeş, okulda öğrenci, takımda kaleci.",
          "<b>Değişme sebepleri:</b> yaş, okul bitirme, taşınma, meslek, evlenme. Öğrenci → öğretmen → emekli.",
          "Bazı roller <b>sona erer</b> (öğrencilik), bazısı <b>sürer</b> (evlatlık), yenisi <b>eklenir</b> (abla olmak)."]),
  ("tb", ["Kültürel bağ", "Birliğe etkisi"], [
    ["Ortak dil, tarih, bayrak, İstiklal Marşı", "aynı millete ait olma duygusu"],
    ["Millî ve dinî bayramlar, düğün, asker uğurlama", "bir araya gelme, sevinci paylaşma"],
    ["İmece, Ahilik, vakıf, askıda ekmek", "yardımlaşma ve dayanışma"]]),
  ("ez", "MÜZAKERE: sorunu tanımla → herkesi dinle → seçenek üret → ORTAK KARAR → uygula"),
  ("tz", "Tuzak", ["“Güçlü olan karar verdi” ya da “tartışıp küstüler” müzakere <b>değildir</b>.", "Rol değişince grup hep değişmez: oyuncu, <b>aynı takımda</b> kaptan olabilir."])]},
 {"id": "ds2", "nav": "Konum", "renk": "mavi", "baslik": "Ülkemizin, kıtaların ve okyanusların konumu", "sn": 2, "blok": [
  ("ez", "PARALEL → ENLEM → SICAKLIK, MEVSİM · MERİDYEN → BOYLAM → SAAT"),
  ("tb", ["", "Paralel", "Meridyen"], [["Uzanış", "doğu-batı", "kuzey-güney"], ["Başlangıç", "Ekvator 0° (Kuzey-Güney)", "Greenwich 0° (Doğu-Batı)"], ["Boy", "kutuplara doğru <b>küçülür</b>", "hepsi <b>eşit</b>"]]),
  ("tb", ["", "Mutlak konum", "Göreceli konum"], [["Nedir?", "<b>derece</b> ile; değişmez", "<b>çevresine</b> göre; önemi değişebilir"],
    ["Türkiye", "36°-42° K · 26°-45° D", "Asya-Avrupa köprüsü, üç yanı deniz, boğazlar"],
    ["Sonuç", "4 mevsim · <b>76 dk</b> yerel saat farkı", "ticaret, turizm, enerji yolları"]]),
  ("tb", ["", "En büyük", "En küçük"], [["7 kıta", "<b>Asya</b>", "<b>Okyanusya</b>"], ["5 okyanus", "<b>Büyük (Pasifik)</b>", "<b>Kuzey Buz Denizi</b>"]]),
  ("ul", ["<b>Atlas:</b> Avrupa-Afrika ile Amerika arası · <b>Hint:</b> Afrika-Asya-Okyanusya arası · <b>Güney:</b> Antarktika çevresi."]),
  ("tz", "Tuzak", ["Saat farkını <b>meridyen</b> belirler, paralel değil.", "Akdeniz okyanus değil, denizdir."])]},
 {"id": "ds3", "nav": "Çevre ve Türk dünyası", "renk": "yesil", "baslik": "Doğal-beşerî çevre, Türk dünyası, ilk Türk devletleri", "sn": 3, "blok": [
  ("tb", ["Doğa → İnsan", "İnsan → Doğa"], [
    ["Düz, verimli ova → tarım, <b>yoğun</b> nüfus", "Baraj → akarsu ve çevre değişir"],
    ["Dağlık, soğuk yer → <b>seyrek</b> nüfus, hayvancılık", "Orman kesme → <b>erozyon</b>, sel"],
    ["Bol yağış (Karadeniz) → <b>dik çatı</b>, çay", "Teraslama, ağaçlandırma → erozyon azalır"]]),
  ("tb", ["Türk dünyası kurumu", "Ne yapar?"], [
    ["<b>TÜRKSOY</b>", "ortak <b>kültür ve sanat</b> etkinlikleri"],
    ["<b>TİKA</b>", "kalkınma yardımı, <b>tarihî eser onarımı</b>"],
    ["<b>Türk Devletleri Teşkilatı</b>", "devletler arası siyaset, ekonomi, kültür iş birliği"],
    ["<b>Yunus Emre Enstitüsü</b>", "<b>Türkçe</b> ve Türk kültürünü öğretir"],
    ["<b>Türkiye Bursları</b>", "yabancı öğrencilere üniversite bursu"]]),
  ("ul", ["Ortak değerler: <b>Nevruz</b> (21 Mart), Dede Korkut, Manas Destanı, Nasreddin Hoca, benzer dil."]),
  ("tb", ["Devlet", "Medeniyetimize katkısı"], [
    ["<b>Asya Hun</b>", "Mete Han: <b>onlu sistem</b> (bugünkü ordu düzeni), kurultay"],
    ["<b>Göktürk</b>", "“Türk” adıyla kurulan ilk devlet, <b>Orhun Yazıtları</b>, kendi alfabesi"],
    ["<b>Uygur</b>", "<b>yerleşik hayat</b>, şehir ve tapınaklar, kâğıt, tahta kalıpla <b>baskı</b>"]]),
  ("ul", ["<b>Töre:</b> yazısız hukuk · <b>Kurultay:</b> devlet meclisi · <b>Kut:</b> yönetme yetkisinin Tanrı'dan geldiği inancı."]),
  ("tz", "Tuzak", ["Baraj gölü, yol, fabrika <b>beşerî</b>dir.", "Orhun Yazıtları <b>Göktürk</b>, onlu sistem <b>Hun</b>, baskı <b>Uygur</b>."])]},
]

SORULAR = [
 ("Bir apartmanda bahçenin otopark mı oyun alanı mı olacağı tartışılıyor. Hangi davranış <b>müzakereye</b> uygundur?", ["Yöneticinin tek başına karar vermesi", "En çok aracı olanın sözünün geçmesi", "Herkesin dinlenip bahçenin ortak kararla bölünmesi", "Konunun bir daha açılmaması"], 2, "Müzakere: dinle, seçenek üret, ortak karar ver."),
 ("TÜRKSOY'un Türk cumhuriyetlerinden sanatçılarla ortak konserler düzenlemesi en çok neyi güçlendirir?", ["Kültürel bağları", "Askerî gücü", "Sınır güvenliğini", "Yer altı kaynaklarını"], 0, "Ortak sanat etkinliği kültürel iş birliğidir."),
 ("I. Karadeniz'de çatıların dik yapılması<br>II. Akarsu üzerine baraj kurulması<br>III. Soğuk ve dağlık yerlerde nüfusun az olması<br>Hangileri doğanın <b>insanı etkilemesine</b> örnektir?", ["Yalnız II", "I ve II", "II ve III", "I ve III"], 3, "II'de insan doğayı değiştiriyor; I ve III'te doğa insanı etkiliyor."),
 ("Bayramda mahalleli büyükleri ziyaret eder, küsler barışır, ikramlar paylaşılır. Bu gelenek toplumu nasıl etkiler?", ["İnsanları birbirinden uzaklaştırır.", "Birlik ve beraberliği güçlendirir.", "Yalnızca çocukları ilgilendirir.", "Kültürün unutulmasına yol açar."], 1, "Kültürel bağlar insanları bir araya getirir."),
 ("“Bilge Kağan bu taşlara milletine öğütlerini yazdırdı. Türk adının geçtiği ilk Türkçe yazılı belgelerdir.” Bu bilgi hangi devletin medeniyetimize katkısıdır?", ["Asya Hun", "Uygur", "Göktürk", "Karahanlı"], 2, "Orhun Yazıtları → Göktürk."),
 ("Türkiye'nin en doğusunda güneş, en batısından 76 dakika önce doğar. Bunun nedeni hangisidir?", ["36°-42° kuzey paralelleri arasında olması", "Farklı meridyenler üzerinde uzanması", "Üç tarafının denizlerle çevrili olması", "Dağlık bir ülke olması"], 1, "Yerel saat farkını meridyen belirler: 19 × 4 = 76 dk."),
 ("Avrupa ve Afrika kıtaları ile Amerika kıtaları <b>arasında</b> yer alan okyanus hangisidir?", ["Hint Okyanusu", "Büyük Okyanus", "Güney Okyanusu", "Atlas Okyanusu"], 3, "Atlas: doğusunda Avrupa-Afrika, batısında Amerika."),
 ("Aşağıdaki gruplardan hangisine <b>doğuştan</b> dâhil oluruz?", ["Aile", "Satranç kulübü", "Futbol takımı", "Okul korosu"], 0, "Aileye doğuştan, kulübe ve takıma isteğimizle katılırız."),
 ('<div class="metin"><span class="bas">Zeynep\'in yaşam şeridi</span>2020: Anaokulu öğrencisi → 2022: Abla oldu → 2024: Halk oyunları üyesi → 2026: Halk oyunları ekip başı</div>Bu şemaya göre hangisi <b>söylenemez</b>?', ["Zamanla yeni roller kazanmıştır.", "Ailesindeki rolüne yenisi eklenmiştir.", "2026'da halk oyunları grubundan ayrılmıştır.", "Aynı grupta rolü değişmiştir."], 2, "Gruptan ayrılmadı; üyelikten ekip başılığına geçti."),
 ("Eskiden öğrenci olan Murat Bey, bugün aynı okulda öğretmendir. Buradan hangi sonuca ulaşılır?", ["Roller hiç değişmez.", "Kişinin rolleri ve sorumlulukları zamanla değişebilir.", "Bir kişinin tek bir rolü olur.", "Rollerin sorumluluğu yoktur."], 1, "Öğrenci → öğretmen: rol ve sorumluluk değişti."),
]
SON5 = ["Rol = hak + sorumluluk; zamanla değişir.", "Müzakere = herkes dinlenir, ortak karar verilir.", "Paralel → mevsim, meridyen → saat.", "Hun: onlu sistem · Göktürk: Orhun Yazıtları · Uygur: yerleşik hayat, baskı.", "TÜRKSOY kültür-sanat, TİKA yardım-onarım, Yunus Emre Enstitüsü Türkçe."]
Q = {
 "det": [
  {"title": "Erken uyanan şehir", "story": "Iğdır'daki Ali ile Edirne'deki Can aynı anda telefonda konuşuyor. Ali'de güneş doğmuş, Can'da hava hâlâ karanlık.", "clues": ["Iğdır doğuda, Edirne batıda.", "Yerel saat farkını meridyenler belirler."], "q": "Bu durumun nedeni nedir?", "o": ["Türkiye'nin üç yanının deniz olması", "İki şehrin farklı meridyenlerde olması", "Edirne'nin Avrupa'da olması", "Iğdır'ın daha sıcak olması"], "a": 1, "ex": "Doğudaki meridyende güneş daha erken doğar."},
  {"title": "Gizemli devlet", "story": "Kazıda duvar resimli tapınaklar, şehir kalıntıları ve tahta harf kalıpları bulundu.", "clues": ["Şehir ve tapınak: yerleşik hayat.", "Tahta kalıp: baskı."], "q": "Kalıntılar hangi Türk devletine aittir?", "o": ["Asya Hun", "Göktürk", "Uygur", "Avrupa Hun"], "a": 2, "ex": "Yerleşik hayat + baskı = Uygur."}],
 "dy": [
  {"q": "Bir kişinin aynı anda birden fazla rolü olabilir.", "a": 0, "ex": "Doğru."},
  {"q": "Aileye kendi isteğimizle sonradan katılırız.", "a": 1, "ex": "Yanlış. Doğuştan dâhil oluruz."},
  {"q": "Müzakerede herkesin görüşü dinlenir.", "a": 0, "ex": "Doğru."},
  {"q": "Meridyenlerin boyları kutuplara doğru küçülür.", "a": 1, "ex": "Yanlış. Küçülen paralellerdir."},
  {"q": "En büyük okyanus Büyük (Pasifik) Okyanus'tur.", "a": 0, "ex": "Doğru."},
  {"q": "Baraj gölü doğal çevre unsurudur.", "a": 1, "ex": "Yanlış. Beşerîdir."},
  {"q": "Onlu sistemi Mete Han kurmuştur.", "a": 0, "ex": "Doğru. Asya Hun."},
  {"q": "Orhun Yazıtları Uygurlara aittir.", "a": 1, "ex": "Yanlış. Göktürklere aittir."}],
 "match": [
  {"title": "Kurumlar", "p": [["TÜRKSOY", "Ortak kültür ve sanat"], ["TİKA", "Kalkınma yardımı, eser onarımı"], ["Yunus Emre Enstitüsü", "Türkçe öğretimi"], ["Türkiye Bursları", "Üniversite bursu"]]},
  {"title": "Türk tarihinden kavramlar", "p": [["Töre", "Yazısız hukuk"], ["Kurultay", "Devlet meclisi"], ["Onlu sistem", "Asya Hun ordusu"], ["Orhun Yazıtları", "Göktürk"], ["Tahta kalıpla baskı", "Uygur"]]}],
 "fill": {"items": [
  {"t": "Grupta üstlendiğimiz göreve ___ denir.", "a": "rol"},
  {"t": "Sorunu konuşarak ortak karara varmaya ___ denir.", "a": "müzakere"},
  {"t": "Türkiye 36°-42° ___ paralelleri arasındadır.", "a": "kuzey"},
  {"t": "Bir yerin derece ile verilen konumuna ___ konum denir.", "a": "mutlak"},
  {"t": "Türk dünyasında baharın gelişi ___ ile kutlanır.", "a": "Nevruz"},
  {"t": "Köyde ortak işin birlikte yapılmasına ___ denir.", "a": "imece"}], "extra": ["göreceli", "güney", "kurultay", "Ahilik"]},
 "sira": [
  {"title": "Müzakere adımları", "i": ["Sorunu tanımla", "Tarafları dinle", "Seçenek üret", "Ortak karar ver", "Uygula ve değerlendir"]},
  {"title": "İlk Türk devletlerini kuruluş sırasına koy.", "i": ["Asya Hun Devleti", "Göktürk Devleti", "Uygur Devleti"]}],
 "klasik": [
  {"q": "Beş yıl önceki ve bugünkü rollerinden birer örnek yaz, neden değiştiğini açıkla.", "s": "Beş yıl önce ilkokula yeni başlayan öğrenciydim; bugün ortaokul öğrencisi ve takım kaptanıyım. Yaşım ve okulum değişti.", "p": [{"t": "Rol örneği", "k": ["öğrenci", "abi", "abla", "kardeş", "üye", "kaptan", "başkan"]}, {"t": "Sebep", "k": ["yaş", "büyü", "okul", "taşın"]}]},
  {"q": "Türkiye'nin mutlak ve göreceli konumuna birer örnek yaz.", "s": "Mutlak: 36°-42° kuzey paralelleri arasındadır. Göreceli: Asya ile Avrupa arasında köprüdür.", "p": [{"t": "Mutlak", "k": ["36", "42", "26", "45", "paralel", "meridyen"]}, {"t": "Göreceli", "k": ["köprü", "asya", "avrupa", "deniz", "boğaz"]}]},
  {"q": "Asya Hun, Göktürk ve Uygur devletlerinin medeniyetimize birer katkısını yaz.", "s": "Hunlar onlu sistemi kurdu, Göktürkler Orhun Yazıtlarını bıraktı, Uygurlar baskı tekniğini kullandı.", "p": [{"t": "Hun", "k": ["onlu", "ordu"]}, {"t": "Göktürk", "k": ["orhun", "yazıt", "alfabe"]}, {"t": "Uygur", "k": ["baskı", "yerleşik", "kâğıt", "matbaa"]}]}]}
