"""Fen Bilimleri 6 · Deneme Sınavı içeriği (uygulama + Express PDF) · Mehmet Karadeniz, 2026-2027"""
import express_pdf as F

AD = "Fen Bilimleri"
KAPAK_AD = "FEN"
SURE = 30
OZET = "Güneş sistemi, tutulmalar, bileşke kuvvet, sabit sürat ve hız, bitki-hayvanlarda üreme, denetleyici ve düzenleyici sistemler"
KAPAK_P = "Güneş sistemi, tutulma, kuvvet, sürat-hız, üreme, denetleyici sistemler."
NASIL = "En çok soru <b>denetleyici-düzenleyici sistemlerden</b> (4) ve <b>üremeden</b> (3). Sorular tablo, model ve deneyle gelir: önce <b>veriyi oku</b>, sonra bilgini kullan."
HARITA = [("33060302", "Denetleyici ve Düzenleyici Sistemler", 4), ("33060301", "Bitki ve Hayvanlarda Üreme, Büyüme ve Gelişme", 3), ("33060101", "Güneş Sistemi", 2),
          ("33060102", "Güneş ve Ay Tutulmaları", 2), ("33060201", "Bileşke Kuvvet", 2), ("33060202", "Sabit Süratli ve Sabit Hızlı Hareket", 2)]
BOLUMLER = [
 {"id": "df1", "nav": "Güneş sistemi ve tutulma", "renk": "mavi", "baslik": "Güneş sistemi, Güneş ve Ay tutulmaları", "sn": 4, "blok": [
  ("ez", "MERKÜR → VENÜS → DÜNYA → MARS → (asteroit kuşağı) → JÜPİTER → SATÜRN → URANÜS → NEPTÜN"),
  ("svg", "gezegen_svg"),
  ("tb", ["", "Karasal (iç)", "Gazsal (dış)"], [["Gezegenler", "Merkür, Venüs, Dünya, Mars", "Jüpiter, Satürn, Uranüs, Neptün"], ["Yapı", "kayalık, küçük", "gaz, dev"], ["Halka", "<b>yok</b>", "<b>hepsinde var</b>"], ["Uydu", "Merkür, Venüs 0 · Dünya 1 · Mars 2", "çok"]]),
  ("ul", ["En küçük ve en yakın <b>Merkür</b> · en sıcak <b>Venüs</b> · en büyük <b>Jüpiter</b> · en uzak <b>Neptün</b>."]),
  ("svg", "tutulma_svg"),
  ("tb", ["", "Güneş tutulması", "Ay tutulması"], [["Sıralama", "Güneş – <b>Ay</b> – Dünya", "Güneş – <b>Dünya</b> – Ay"], ["Evre", "yeni ay", "dolunay"], ["Zaman, yer", "gündüz, <b>dar bölge</b>", "gece, <b>gece olan her yer</b>"], ["İzleme", "özel tutulma gözlüğü", "çıplak göz"]]),
  ("tz", "Tuzak", ["Güneş'e en yakın gezegen en sıcak değildir: <b>Venüs</b>'ün kalın atmosferi ısıyı tutar.", "Her ay tutulma olmaz; Ay'ın yörüngesi <b>eğiktir</b>."])]},
 {"id": "df2", "nav": "Kuvvet ve hareket", "renk": "turuncu", "baslik": "Bileşke kuvvet, sabit sürat ve sabit hız", "sn": 4, "blok": [
  ("ez", "AYNI YÖN → TOPLA · ZIT YÖN → ÇIKAR, yön BÜYÜĞÜNKİ · R = 0 → DENGELENMİŞ"),
  ("svg", "bileske_svg"),
  ("tb", ["Cisim", "Dengelenmiş (R = 0)", "Dengelenmemiş (R ≠ 0)"], [["Duruyorsa", "durmaya devam", "harekete başlar"], ["Hareketliyse", "<b>aynı süratle</b>, düz devam", "hızlanır, yavaşlar, yön değiştirir"]]),
  ("tb", ["", "Sürat", "Hız"], [["Formül", "alınan <b>yol</b> ÷ zaman", "<b>yer değiştirme</b> ÷ zaman"], ["Yön", "yok", "<b>var</b>"], ["Sabitse", "eşit sürede eşit yol", "sürat <b>ve yön</b> değişmez: düz çizgi"]]),
  ("ul", ["Tablo okuma: 0-1-2-3 s → 0-5-10-15 m: her saniye 5 m → <b>sabit süratli, 5 m/s</b>. Yol-zaman grafiği <b>düz eğik çizgi</b>dir."]),
  ("tz", "Tuzak", ["Virajda gösterge hep 40 km/h ise sürat sabit, <b>hız değişir</b> (yön değişti).", "R = 0 “cisim duruyor” demek değildir; sabit süratle gidiyor da olabilir."])]},
 {"id": "df3", "nav": "Üreme, büyüme, gelişme", "renk": "yesil", "baslik": "Bitki ve hayvanlarda üreme, büyüme ve gelişme", "sn": 3, "blok": [
  ("tb", ["", "Eşeyli", "Eşeysiz"], [["Ata", "2 (genellikle)", "<b>1</b>"], ["Üreme hücresi, döllenme", "var", "yok"], ["Yavru", "benzer, aynısı değil", "atanın <b>aynısı</b>"], ["Çeşitlilik", "<b>var</b>", "yok"]]),
  ("svg", "eseysiz_svg"),
  ("tb", ["Eşeysiz üreme", "Örnek"], [["Bölünme", "amip, bakteri, öglena"], ["Tomurcuklanma", "bira mayası, hidra"], ["Vejetatif", "patates, çilek, söğüt dalı"], ["Rejenerasyon", "deniz yıldızı, planarya"]]),
  ("svg", "cicek_svg"),
  ("ez", "TOZLAŞMA (başçık → tepecik) → DÖLLENME → yumurtalık MEYVE, döllenmiş yumurta TOHUM → ÇİMLENME"),
  ("ul", ["<b>Çimlenme:</b> su + uygun sıcaklık + oksijen. Işık <b>gerekmez</b>; fidenin büyümesine gerekir.",
          "<b>Deney:</b> bağımsız = değiştirdiğim (sıcaklık), bağımlı = gözlediğim (çimlenen tohum), kontrol edilen = sabit tuttuğum (su, tohum türü).",
          "<b>Doğuranlar:</b> kedi, yunus, balina, yarasa · <b>Yumurtlayanlar:</b> tavuk, yılan, balık, kurbağa.",
          "<b>Başkalaşım:</b> yumurta → larva (tırtıl) → pupa → kelebek."]),
  ("tz", "Tuzak", ["Kertenkelenin kuyruğunu yenilemesi <b>üreme değildir</b>, yeni birey oluşmaz.", "Yunus ve balina balık değildir, <b>doğurur</b>."])]},
 {"id": "df4", "nav": "Denetleyici sistemler", "renk": "mor", "baslik": "Denetleyici ve düzenleyici sistemler", "sn": 4, "blok": [
  ("ez", "DENETLEYİCİ-DÜZENLEYİCİ = SİNİR SİSTEMİ (hızlı, kısa etki) + İÇ SALGI BEZLERİ (yavaş, uzun etki)"),
  ("tb", ["Merkezî sinir sistemi", "Görevi", "Soruda görürsen…"], [["<b>Beyin</b>", "düşünme, öğrenme, hafıza, istemli hareket, duyular", "problem çözmek, şarkıyı hatırlamak"], ["<b>Beyincik</b>", "<b>denge</b>, uyumlu hareket", "ip üstünde yürümek, bisiklet"],
    ["<b>Omurilik soğanı</b>", "<b>istemsiz</b>: solunum, kalp, yutma, hapşırma", "uyurken nefes almak"], ["<b>Omurilik</b>", "<b>refleks</b>, beyinle vücut arası iletim", "sıcaktan eli çekmek"]]),
  ("ul", ["<b>Çevresel sinir sistemi:</b> merkez ile organlar arasında haber taşıyan <b>sinirler</b>.",
          "<b>Doğuştan refleks:</b> göz kırpma, eli çekme. Bisiklet sürmek <b>öğrenilmiştir</b>, doğuştan değildir."]),
  ("tb", ["Bez", "Hormon", "Görevi"], [["<b>Hipofiz</b>", "büyüme hormonu", "büyüme; diğer bezleri yönetir"], ["<b>Tiroit</b>", "tiroksin", "metabolizma hızı"], ["<b>Böbrek üstü</b>", "adrenalin", "korku, heyecan: kalp hızlanır"],
    ["<b>Pankreas</b>", "insülin / glukagon", "kan şekerini <b>düşürür</b> / <b>yükseltir</b>"], ["<b>Eşeysel bezler</b>", "eşeysel hormonlar", "ergenlik değişimleri, üreme hücresi"]]),
  ("tz", "Tuzak", ["Beyin<b>cik</b> denge, beyin düşünme. Omurilik <b>soğanı</b> solunum, omurilik refleks.", "Hormon <b>kanla</b>, sinir iletisi <b>sinirle</b> taşınır.", "İnsülin <b>indirir</b>, glukagon yükseltir."])]},
]
SORULAR = [
 ("Güneş sistemi modeli yapan öğrenci, <b>dördüncü ve beşinci</b> gezegen arasına küçük taşlar serpiyor. Taşlar neyi temsil eder?", ["Satürn'ün halkasını", "Asteroit kuşağını", "Ay'ı", "Kuyruklu yıldızı"], 1, "4. Mars, 5. Jüpiter: arada asteroit kuşağı."),
 ('<div class="metin"><b>K:</b> halkası yok, uydusu yok, en sıcak gezegen<br><b>L:</b> halkası var, en büyük gezegen<br><b>M:</b> halkası yok, 1 uydusu var</div>Bu gezegenlerin Güneş\'e yakından uzağa sıralanışı hangisidir?', ["K – M – L", "M – K – L", "L – M – K", "K – L – M"], 0, "K Venüs, M Dünya, L Jüpiter."),
 ('<div class="metin"><span class="bas">Bir aracın aldığı yol</span>0 s: 0 m · 1 s: 5 m · 2 s: 10 m · 3 s: 15 m · 4 s: 20 m</div>Bu araç için hangisi <b>yanlıştır</b>?', ["Eşit sürelerde eşit yol almıştır.", "Sürati 5 m/s'dir.", "Sabit süratle hareket etmiştir.", "Sürati gittikçe artmıştır."], 3, "Her saniye 5 m: sürat sabit."),
 ("Masada duran kutuya sağa 12 N, sola 7 N ve sola 5 N kuvvet uygulanıyor. Kutu için hangisi doğrudur?", ["Sağa hareket eder.", "Sola hareket eder.", "Durmaya devam eder.", "Önce sağa, sonra sola gider."], 2, "Sola 7 + 5 = 12, sağa 12 → R = 0, dengelenmiş."),
 ("Dairesel pistte göstergesi hep 40 km/h olan bisikletli için hangisi doğrudur?", ["Sürati ve hızı sabittir.", "Sürati sabit, hızı değişkendir.", "Sürati değişken, hızı sabittir.", "Sürati ve hızı değişkendir."], 1, "Yön sürekli değiştiği için hız değişir."),
 ("Bir cisme sağa 10 N, sola 6 N kuvvet etki ediyor. Bileşke kuvvetin <b>8 N sola</b> olması için hangi kuvvet eklenmelidir?", ["12 N sola", "8 N sola", "4 N sola", "12 N sağa"], 0, "Sola toplam 18 N olmalı: 18 − 10 = 8. Eksik 12 N sola."),
 ("El feneri (Güneş), büyük top (Dünya) ve küçük topla (Ay) <b>Ay tutulması</b> modeli yapılacaktır. Doğru sıralama hangisidir?", ["Küçük top – fener – büyük top", "Fener – küçük top – büyük top", "Büyük top – fener – küçük top", "Fener – büyük top – küçük top"], 3, "Ay tutulması: Güneş – Dünya – Ay."),
 ("Sıcaklığın çimlenmeye etkisini araştıran öğrenci iki kapta neyi <b>farklı</b> tutmalıdır?", ["Tohum türünü", "Su miktarını", "Ortam sıcaklığını", "Tohum sayısını"], 2, "Bağımsız değişken sıcaklık; diğerleri sabit tutulur."),
 ("Güneş tutulması hakkında hangi öğrencinin söylediği <b>doğrudur</b>?", ["Ada: Dolunayda gerçekleşir.", "Bora: Ay'ın gölgesi Dünya'nın dar bir bölgesine düşer.", "Cem: Çıplak gözle izlemek güvenlidir.", "Duru: Her ay mutlaka gerçekleşir."], 1, "Yeni ayda, dar bölgeden, özel gözlükle; her ay olmaz."),
 ('<div class="metin"><b>1:</b> Yavru anne karnında gelişir, doğunca süt emer.<br><b>2:</b> Yavru yumurtadan çıkar, larva ve pupa evrelerinden geçer.</div>1 ve 2 hangi canlılar olabilir?', ["Yunus – kelebek", "Kelebek – yarasa", "Tavuk – kurbağa", "Balık – kelebek"], 0, "Yunus doğurur ve emzirir; kelebek tam başkalaşım geçirir."),
 ("Bir çiftçi beğendiği çileğin sürünücü gövdesinden yeni çilekler elde ediyor. Yeni bitkiler için hangisi söylenir?", ["Döllenme sonucu oluşmuştur.", "İki atanın özelliğini taşır.", "Kalıtsal çeşitlilik gösterir.", "Ata bitkiyle aynı kalıtsal özelliktedir."], 3, "Vejetatif üreme eşeysizdir: atanın aynısı."),
 ("Bir hastanın düşünmesi ve konuşması normaldir; ancak ayakta <b>dengesini</b> sağlayamaz. Hangi yapı zarar görmüş olabilir?", ["Beyin", "Omurilik soğanı", "Beyincik", "Omurilik"], 2, "Denge → beyincik."),
 ("Eli sıcak tencereye değen Ela elini <b>hemen</b> çekiyor, acıyı sonra fark ediyor. Elini çekmesini yöneten yapı hangisidir?", ["Beyincik", "Omurilik", "Hipofiz", "Tiroit"], 1, "Hızlı, istemsiz tepki: refleks → omurilik."),
 ("I. Hipofiz · II. Beyincik · III. Tiroit · IV. Omurilik<br>Bu yapılar nasıl gruplanmalıdır?", ["I-III iç salgı bezi, II-IV sinir sistemi", "I-II iç salgı bezi, III-IV sinir sistemi", "I-IV iç salgı bezi, II-III sinir sistemi", "Hepsi sinir sistemi"], 0, "Hipofiz ve tiroit hormon salgılar; beyincik ve omurilik merkezî sinir sistemindedir."),
 ('<div class="metin"><span class="bas">Sağlıklı bir kişinin kan şekeri</span>Yemekten önce: 90 · 1 saat sonra: 135 · 3 saat sonra: 92</div>Kan şekerinin 135\'ten 92\'ye inmesinde en etkili hormon hangisidir?', ["Adrenalin", "Tiroksin", "Büyüme hormonu", "İnsülin"], 3, "İnsülin (pankreas) kan şekerini düşürür."),
]
SON5 = ["Güneş tutulması G-Ay-D yeni ay, Ay tutulması G-D-Ay dolunay.", "R = 0: duran durur, giden aynı süratle düz gider.", "Hızın yönü var, süratin yok.", "Eşeysiz: tek ata, aynısı. Çimlenmeye ışık gerekmez.", "Beyincik denge, omurilik soğanı solunum, omurilik refleks, insülin şekeri düşürür."]
Q = {
 "det": [
  {"title": "Kızaran Ay", "story": "Gece gökyüzüne bakan Elif, dolunayın yavaş yavaş karardığını, sonra bakır kırmızısına döndüğünü gördü.", "clues": ["Olay gece oldu.", "Ay dolunay evresindeydi."], "q": "Elif hangi olayı izlemiştir?", "o": ["Güneş tutulması", "Ay tutulması", "Yeni ay", "Meteor yağmuru"], "a": 1, "ex": "Dolunay + gece + kızıl Ay = Ay tutulması."},
  {"title": "Sahne heyecanı", "story": "Sahneye çıkmadan önce Mert'in kalbi hızlandı, avuçları terledi.", "clues": ["Heyecan ve korku anı.", "Kalp atışı hızlandı."], "q": "Hangi hormon etkili olmuştur?", "o": ["İnsülin", "Tiroksin", "Adrenalin", "Büyüme hormonu"], "a": 2, "ex": "Böbrek üstü bezinden adrenalin."}],
 "dy": [
  {"q": "Güneş'e en yakın gezegen en sıcak gezegendir.", "a": 1, "ex": "Yanlış. En sıcak Venüs."}, {"q": "Ay tutulmasında Dünya ortadadır.", "a": 0, "ex": "Doğru."},
  {"q": "Sabit süratle düz giden araca etki eden kuvvetler dengelenmiştir.", "a": 0, "ex": "Doğru."}, {"q": "Hızın yönü yoktur.", "a": 1, "ex": "Yanlış. Yönü olmayan sürattir."},
  {"q": "Eşeysiz üremede yavru atasının aynısıdır.", "a": 0, "ex": "Doğru."}, {"q": "Tohumun çimlenmesi için ışık şarttır.", "a": 1, "ex": "Yanlış. Su, uygun sıcaklık ve oksijen gerekir."},
  {"q": "Beyincik dengeyi sağlar.", "a": 0, "ex": "Doğru."}, {"q": "Hormonlar sinirlerle taşınır.", "a": 1, "ex": "Yanlış. Kanla taşınır."}],
 "match": [
  {"title": "Yapı ve görev", "p": [["Beyin", "Düşünme, öğrenme"], ["Beyincik", "Denge"], ["Omurilik soğanı", "Solunum, kalp atışı"], ["Omurilik", "Refleks"], ["Pankreas", "Kan şekeri"]]},
  {"title": "Üreme çeşidi", "p": [["Amip", "Bölünme"], ["Bira mayası", "Tomurcuklanma"], ["Patates", "Vejetatif üreme"], ["Deniz yıldızı", "Rejenerasyon"], ["Kedi", "Eşeyli üreme"]]}],
 "fill": {"items": [
  {"t": "Güneş tutulmasında ortadaki gök cismi ___ olur.", "a": "Ay"}, {"t": "Mars ile Jüpiter arasında ___ kuşağı vardır.", "a": "asteroit"},
  {"t": "Bileşke kuvvet sıfırsa kuvvetler ___ kuvvetlerdir.", "a": "dengelenmiş"}, {"t": "Çiçek tozunun tepeciğe taşınmasına ___ denir.", "a": "tozlaşma"},
  {"t": "Ani uyarılara verilen istemsiz, hızlı tepkiye ___ denir.", "a": "refleks"}, {"t": "Kan şekerini düşüren hormon ___ adını taşır.", "a": "insülin"}], "extra": ["glukagon", "Dünya", "döllenme", "dengelenmemiş"]},
 "sira": [
  {"title": "Gezegenleri Güneş'e yakından uzağa sırala.", "i": ["Merkür", "Venüs", "Dünya", "Mars", "Jüpiter", "Satürn", "Uranüs", "Neptün"]},
  {"title": "Çiçekli bitkide üreme sırası", "i": ["Çiçek tozu başçıkta oluşur", "Tozlaşma", "Döllenme", "Tohum ve meyve oluşur", "Tohum çimlenir"]}],
 "klasik": [
  {"q": "Sürat ile hız arasındaki farkı bir örnekle açıkla.", "s": "Süratin yönü yoktur, hızın yönü vardır. 60 km/h sürattir; 60 km/h ile kuzeye gitmek hızdır.", "p": [{"t": "Yön farkı", "k": ["yön"]}, {"t": "Örnek", "k": ["km/h", "kuzey", "doğu", "güney", "batı"]}]},
  {"q": "Eşeyli üremenin eşeysiz üremeye göre bir üstünlüğünü yaz.", "s": "Kalıtsal çeşitlilik olur; değişen ortam koşullarına uyum kolaylaşır.", "p": [{"t": "Çeşitlilik", "k": ["çeşitlilik", "farklı"]}, {"t": "Uyum", "k": ["uyum", "ortam", "hastalık"]}]},
  {"q": "Sinir sistemi ile iç salgı bezlerini hız ve etki süresi bakımından karşılaştır.", "s": "Sinir sistemi hızlıdır, etkisi kısa sürer. Hormonlar yavaştır, etkisi uzun sürer.", "p": [{"t": "Hız", "k": ["hızlı", "yavaş"]}, {"t": "Süre", "k": ["kısa", "uzun"]}]}]}
