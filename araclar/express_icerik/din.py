"""Din Kültürü ve Ahlak Bilgisi 6 · Deneme Sınavı içeriği (uygulama + Express PDF) · Mehmet Karadeniz, 2026-2027"""
AD = "Din Kültürü"
KAPAK_AD = "DİN KÜLTÜRÜ"
SURE = 20
OZET = "Peygamber, vahiy, ilahi kitaplar, Felak suresi, Ramazan ayı, oruç ibadeti ve kazandırdıkları"
KAPAK_P = "Peygamber, vahiy, ilahi kitaplar, Felak suresi, Ramazan ve oruç."
NASIL = "10 sorunun <b>6'sı Ramazan ve oruçtan</b>. Kavramları (imsak, iftar, mukabele, kaza, fidye) karıştırma; olay sorusunda <b>hangi değer</b> öne çıkıyor, onu bul."
HARITA = [("66060201", "Oruç ve Kur’an Ayı Ramazan", 2), ("66060202", "Oruç İbadeti", 2), ("66060203", "Oruç İbadetinin İnsana Kazandırdıkları", 2),
          ("66060101", "İnsanlara Rehber: Peygamber", 1), ("66060102", "Peygamberlerin İlettiği Mesaj: Vahiy", 1), ("66060103", "İlahi Kitaplar", 1), ("66060104", "Bir Sure Öğreniyorum: Felak Suresi", 1)]
BOLUMLER = [
 {"id": "dd1", "nav": "Ramazan ve oruç", "renk": "yesil", "baslik": "Ramazan ayı, oruç ibadeti ve kazandırdıkları", "sn": 6, "blok": [
  ("ez", "RAMAZAN = ORUÇ AYI + KUR'AN AYI · Kadir Gecesi: Kur'an'ın inmeye başladığı, BİN AYDAN HAYIRLI gece"),
  ("tb", ["Kavram", "Anlamı", "Kavram", "Anlamı"], [
    ["<b>Sahur</b>", "oruçtan önceki yemek", "<b>Teravih</b>", "Ramazan'da yatsıdan sonra kılınan namaz"],
    ["<b>İmsak</b>", "orucun <b>başladığı</b> vakit", "<b>Mukabele</b>", "okunan Kur'an'ı takip etmek"],
    ["<b>İftar</b>", "orucu <b>açmak</b> (akşam)", "<b>Fitre</b>", "bayramdan önce verilen sadaka"]]),
  ("tb", ["Ramazan orucu", ""], [
    ["Kime farz?", "<b>Müslüman, akıllı, ergen</b>; sağlıklı ve yolcu olmayan"],
    ["Geçici engel (hasta, yolcu)", "sonra tutar → <b>kaza</b>"],
    ["Sürekli engel (çok yaşlı, iyileşmeyecek hasta)", "yoksul doyurur → <b>fidye</b>"],
    ["Bozar", "<b>bilerek</b> yemek, içmek, ilaç yutmak"],
    ["Bozmaz", "<b>unutarak</b> yemek-içmek, duş almak, ağzı çalkalamak (su yutmadan)"]]),
  ("ul", ["<b>Farz:</b> Ramazan orucu · <b>Vacip:</b> adak orucu · <b>Nafile:</b> pazartesi-perşembe, Şevval, Muharrem oruçları."]),
  ("tb", ["Olayda görürsen…", "Kazandırdığı"], [
    ["Aç olduğu hâlde bekliyor, öfkesini tutuyor", "<b>sabır, irade</b>"],
    ["Yoksulun hâlini anlıyor", "<b>empati</b>"],
    ["İftara çağırıyor, fitre veriyor", "<b>paylaşma, dayanışma</b>"],
    ["Bir yudum suyun değerini fark ediyor", "<b>şükür</b>"]]),
  ("tz", "Tuzak", ["İmsak ile iftarı karıştırma: imsak <b>başlar</b>, iftar <b>biter</b>.", "Oruç sadece aç kalmak değildir; <b>yalan ve kötü sözden</b> de uzak durulur.", "Kaza = sonra tutmak, fidye = yoksulu doyurmak."])]},
 {"id": "dd2", "nav": "Peygamber, vahiy, kitaplar", "renk": "mor", "baslik": "Peygamber, vahiy, ilahi kitaplar, Felak suresi", "sn": 4, "blok": [
  ("tb", ["Sıfat", "Anlamı", "Soruda görürsen…"], [
    ["<b>Sıdk</b>", "doğruluk", "hiç yalan söylemedi"], ["<b>Emanet</b>", "güvenilirlik", "eşyalarını ona bıraktılar"],
    ["<b>Fetanet</b>", "akıllılık", "akıllıca çözüm: Kâbe hakemliği"], ["<b>İsmet</b>", "günahtan korunmuşluk", "kötülükten uzak durdu"],
    ["<b>Tebliğ</b>", "bildirme", "vahyi değiştirmeden iletti"]]),
  ("ul", ["Peygamberler <b>insandır</b>, bu yüzden örnek alınır. Peygamberlik çalışarak kazanılmaz, <b>Allah seçer</b>.",
          "<b>Vahiy:</b> Allah'ın mesajı. Allah → Cebrail → peygamber → insanlar. İlham herkese gelebilir, vahiy <b>yalnız peygambere</b>.",
          "Vahyin amacı: Allah'ı tanıtmak, doğru yolu ve güzel ahlakı göstermek."]),
  ("tb", ["Kitap", "Peygamber", "Anahtar"], [["Tevrat", "Hz. Musa", "On Emir"], ["Zebur", "Hz. Davud", "dua, ilahi"], ["İncil", "Hz. İsa", "müjde"], ["Kur'an", "Hz. Muhammed", "son, evrensel, <b>korunmuş</b>"]]),
  ("ez", "Ortak mesaj: Allah birdir (TEVHİT), ahiret, güzel ahlak · Suhuf: Âdem 10, Şit 50, İdris 30, İbrahim 10 sayfa"),
  ("tb", ["Felak suresi", "Anlamı"], [
    ["Kul e'ûzü bi rabbil felak.", "De ki: <b>Sabahın Rabbine</b> sığınırım,"], ["Min şerri mâ halak.", "yarattığı şeylerin kötülüğünden,"],
    ["Ve min şerri ğâsikın izâ vekab.", "karanlığı çöktüğünde <b>gecenin</b> kötülüğünden,"], ["Ve min şerrin neffâsâti fil'ukad.", "<b>düğümlere üfleyenlerin</b> kötülüğünden,"],
    ["Ve min şerri hâsidin izâ hased.", "haset ettiğinde <b>hasetçinin</b> kötülüğünden."]]),
  ("tz", "Tuzak", ["Felak <b>5 ayettir</b>; Felak ve Nas'a <b>Muavvizeteyn</b> denir. Allah'a sığınmak tedbiri bırakmak değildir.", "Haset: onda olmasın. Gıpta: bende de olsun."])]},
]
SORULAR = [
 ("Ramazan'a “Kur'an ayı” denmesinin nedeni hangisidir?", ["Kur'an'ın yalnızca bu ayda okunması", "Kur'an'ın bu ayda indirilmeye başlanması", "Kur'an'ın bu ayda kitap hâline getirilmesi", "Kur'an'ın tamamının bir günde ezberlenmesi"], 1, "Kur'an, Ramazan'da Kadir Gecesi inmeye başladı."),
 ("Ramazan'da camide hafız Kur'an okuyor, cemaat ellerindeki Kur'an'dan takip ediyor. Bu geleneğin adı ve Ramazan'la ilişkisi hangisidir?", ["Teravih – namaz ayı olması", "Fitre – yardım ayı olması", "Sahur – oruç ayı olması", "Mukabele – Kur'an ayı olması"], 3, "Takip ederek okuma = mukabele; Ramazan Kur'an ayıdır."),
 ("Oruç ibadetinin <b>doğru</b> sıralaması hangisidir?", ["Sahur – imsak – iftar", "İmsak – sahur – iftar", "İftar – imsak – sahur", "Sahur – iftar – imsak"], 0, "Sahur yenir, imsakta oruç başlar, iftarda açılır."),
 ("Mekkelilerin, inanmadıkları hâlde değerli eşyalarını Peygamberimize bırakması onun hangi özelliğini gösterir?", ["Fetanet", "Tebliğ", "Emanet", "İsmet"], 2, "Güvenilirlik = emanet."),
 ("Vahiy ile ilgili hangisi <b>yanlıştır</b>?", ["Kaynağı Allah'tır.", "Cebrail aracılığıyla gelebilir.", "Peygamberler onu insanlara bildirir.", "Çok çalışan herkese gelebilir."], 3, "Vahiy yalnız peygamberlere gelir."),
 ("“Bizden önce gönderilen her peygambere ‘Benden başka ilah yoktur, bana kulluk edin.’ diye vahyettik.” (Enbiyâ, 25. ayetin anlamı) Bu ayetten ilahi kitaplarla ilgili hangi sonuç çıkar?", ["Temel mesajları ortaktır: tevhit.", "Hepsi aynı dilde inmiştir.", "Hepsi aynı peygambere gelmiştir.", "Hepsi aynı yıl inmiştir."], 0, "Her peygambere aynı mesaj: Allah birdir."),
 ("Felak suresinin “<b>Ve min şerri hâsidin izâ hased</b>” ayetinde kimin kötülüğünden Allah'a sığınılır?", ["Karanlık gecenin", "Haset edenin", "Düğümlere üfleyenlerin", "Yalan söyleyenin"], 1, "hâsid = haset eden, kıskanan."),
 ('<div class="metin">Ayşe grip oldu, doktor bir hafta oruç tutmamasını söyledi. 85 yaşındaki dedesi ise sağlığı nedeniyle artık hiç oruç tutamıyor.</div>Buna göre hangisi doğrudur?', ["İkisi de kaza eder.", "Ayşe fidye verir, dedesi kaza eder.", "Ayşe iyileşince kaza eder, dedesi fidye verir.", "İkisinin de bir şey yapması gerekmez."], 2, "Geçici engel → kaza, sürekli engel → fidye."),
 ("“Oruçluyken susadım; suyu olmayan insanları düşündüm.” diyen Emre'ye oruç en çok ne kazandırmıştır?", ["Empati", "Rekabet", "Merak", "Cesaret"], 0, "Başkasının hâlini anlamak = empati."),
 ("“Yalan söylemeyi bırakmayan kişinin yemeyi içmeyi bırakmasına Allah'ın ihtiyacı yoktur.” hadisinin anlamından hangisi çıkarılır?", ["Oruç yalnızca aç kalmaktır.", "Yalan söylemek orucu güzelleştirir.", "Sahura kalkmak gereksizdir.", "Oruç, kötü davranışlardan da uzak durmayı gerektirir."], 3, "Oruç, davranışları da güzelleştirmelidir."),
]
SON5 = ["İmsak başlar, iftar açılır; sahur imsaktan öncedir.", "Geçici engel kaza, sürekli engel fidye.", "Unutarak yemek orucu bozmaz.", "Oruç: sabır, irade, empati, paylaşma, şükür.", "Tevrat–Musa, Zebur–Davud, İncil–İsa, Kur'an–Muhammed."]
Q = {
 "det": [
  {"title": "Unutulan oruç", "story": "Oruçlu olan Kerem öğlen dalgınlıkla bir bardak su içti. Sonra oruçlu olduğunu hatırladı.", "clues": ["Bilerek içmedi.", "Hatırlayınca hemen bıraktı."], "q": "Kerem ne yapmalıdır?", "o": ["Orucunu bozup yemeli", "Orucuna devam etmeli", "Fidye vermeli", "Ertesi gün tutmamalı"], "a": 1, "ex": "Unutarak yemek-içmek orucu bozmaz."},
  {"title": "İftar sofrası", "story": "Elif'in ailesi yalnız yaşayan komşularını iftara çağırdı, bayramdan önce de bir aileye fitre verdi.", "clues": ["Sofra paylaşıldı.", "İhtiyaç sahibine yardım edildi."], "q": "Orucun hangi kazanımı öne çıkıyor?", "o": ["Paylaşma ve dayanışma", "Yarışma", "Merak", "Tasarım"], "a": 0, "ex": "İftar daveti ve fitre → paylaşma, dayanışma."}],
 "dy": [
  {"q": "Kadir Gecesi bin aydan hayırlıdır.", "a": 0, "ex": "Doğru."}, {"q": "Oruç iftar vaktinde başlar.", "a": 1, "ex": "Yanlış. İmsakta başlar."},
  {"q": "Unutarak su içmek orucu bozar.", "a": 1, "ex": "Yanlış. Bozmaz."}, {"q": "Yolcu olan kişi orucunu sonra tutabilir.", "a": 0, "ex": "Doğru. Kaza eder."},
  {"q": "Zebur Hz. Musa'ya gönderilmiştir.", "a": 1, "ex": "Yanlış. Hz. Davud'a."}, {"q": "Felak suresi 5 ayettir.", "a": 0, "ex": "Doğru."},
  {"q": "Vahiy yalnızca peygamberlere gelir.", "a": 0, "ex": "Doğru."}, {"q": "Adak orucu nafiledir.", "a": 1, "ex": "Yanlış. Vaciptir."}],
 "match": [
  {"title": "Ramazan kavramları", "p": [["İmsak", "Orucun başladığı vakit"], ["İftar", "Orucu açmak"], ["Mukabele", "Kur'an'ı takip etmek"], ["Teravih", "Ramazan gecesi namazı"], ["Fitre", "Bayramdan önceki sadaka"]]},
  {"title": "Kitaplar", "p": [["Tevrat", "Hz. Musa"], ["Zebur", "Hz. Davud"], ["İncil", "Hz. İsa"], ["Kur'an", "Hz. Muhammed"]]}],
 "fill": {"items": [
  {"t": "Tutulamayan orucu sonra tutmaya ___ denir.", "a": "kaza"}, {"t": "Sürekli hasta olan kişi oruç yerine ___ verir.", "a": "fidye"},
  {"t": "Kur'an'ın inmeye başladığı gece ___ Gecesi'dir.", "a": "Kadir"}, {"t": "Vahyi peygamberlere getiren melek ___ adını taşır.", "a": "Cebrail"},
  {"t": "Felak, ___ aydınlığı demektir.", "a": "sabah"}, {"t": "Allah'ın bir olduğuna inanmaya ___ denir.", "a": "tevhit"}], "extra": ["fitre", "Mikail", "Regaip", "akşam"]},
 "sira": [
  {"title": "Oruçlu bir günü sırala.", "i": ["Sahur yemeği yenir", "İmsakta oruç başlar", "Gün boyu oruç tutulur", "Akşam ezanıyla iftar edilir", "Teravih namazı kılınır"]},
  {"title": "İlahi kitapları indiriliş sırasına koy.", "i": ["Tevrat", "Zebur", "İncil", "Kur'an"]}],
 "klasik": [
  {"q": "Orucun insana kazandırdığı iki değeri birer örnekle açıkla.", "s": "Sabır: aç olduğu hâlde iftarı beklemek. Empati: yoksulun hâlini anlayıp yardım etmek.", "p": [{"t": "Birinci değer", "k": ["sabır", "irade", "şükür"]}, {"t": "İkinci değer", "k": ["empati", "paylaş", "yardım", "dayanışma"]}]},
  {"q": "Kaza ile fidye arasındaki farkı yaz.", "s": "Kaza, tutulamayan orucu sonra tutmaktır. Fidye, hiç tutamayacak kişinin her gün için bir yoksulu doyurmasıdır.", "p": [{"t": "Kaza", "k": ["sonra", "tut"]}, {"t": "Fidye", "k": ["yoksul", "doyur"]}]},
  {"q": "Felak suresinde nelerin kötülüğünden Allah'a sığınılır? İki tanesini yaz.", "s": "Karanlık gecenin ve haset edenin kötülüğünden.", "p": [{"t": "Birinci", "k": ["gece", "karanlık", "yarat"]}, {"t": "İkinci", "k": ["haset", "düğüm", "kıskan"]}]}]}
