"""Türkçe 6 · Deneme Sınavı içeriği (uygulama + Express PDF) · Mehmet Karadeniz, 2026-2027"""
AD = "Türkçe"
KAPAK_AD = "TÜRKÇE"
SURE = 25
OZET = "Sözcükte anlam, söz sanatları, deyimler, metin ve grafik yorumlama, yazım, noktalama, öznel-nesnel"
KAPAK_P = "Sözcükte anlam, söz sanatları, metin, tablo-görsel, yazım ve noktalama."
NASIL = "Altın kural: <b>önce soru kökü, sonra metin.</b> “değinilmemiştir, çıkarılamaz” gibi <b>olumsuz</b> kökün altını çiz. Cevap her zaman <b>metinde</b>; kendi bilgine güvenme."
HARITA = [
    ("2060101", "Sözcük ve Sözcük Gruplarında Anlam", 1), ("22060116", "Yabancı Kelimelerin Türkçe Karşılığı", 1),
    ("2060106", "Söz Sanatları", 1), ("2060107", "Deyimler", 1), ("2060314", "Metinle İlgili Sorulara Cevap Verme", 2),
    ("2060315", "Tablo ve Grafik Yorumlama", 2), ("2060309", "Duyular - Duygular - Karakter", 1),
    ("22606040200", "Bilgilendirici Metinler", 1), ("22060114", "Metinde Ortaya Konulan Probleme Çözüm Üretme", 1),
    ("2060312", "Görsel Yorumlama", 1), ("2061003", "Mi, Ki, De'nin Yazımı", 1), ("22061101", "Nokta, Virgül", 1),
    ("2050201", "Öznel ve Nesnel Anlatımlı Cümleler", 1)]

BOLUMLER = [
 {"id": "dt1", "nav": "Sözcük ve söz sanatı", "renk": "mavi", "baslik": "Sözcükte anlam, Türkçe karşılık, söz sanatı, deyim", "sn": 4, "blok": [
  ("ez", "Bilinmeyen kelime: İPUCUNU BUL → TAHMİN ET → YERİNE KOY → anlam bozulmuyorsa DOĞRU"),
  ("tb", ["Anlam", "Nedir?", "Örnek"], [
    ["<b>Gerçek</b>", "akla ilk gelen anlam", "<b>Soğuk</b> su içti."],
    ["<b>Mecaz</b>", "gerçek anlamdan tamamen uzak", "Bana <b>soğuk</b> davrandı."],
    ["<b>Terim</b>", "bir bilim, sanat, spor dalına özel", "Üçgenin <b>açısı</b>"]]),
  ("tb", ["Yabancı", "Türkçesi", "Yabancı", "Türkçesi"], [
    ["selfie", "<b>özçekim</b>", "online", "<b>çevrim içi</b>"], ["link", "<b>bağlantı</b>", "e-mail", "<b>e-posta</b>"],
    ["printer", "<b>yazıcı</b>", "trend", "<b>eğilim</b>"], ["feedback", "<b>geri bildirim</b>", "laptop", "<b>dizüstü bilgisayar</b>"]]),
  ("tb", ["Söz sanatı", "İpucu", "Örnek"], [
    ["<b>Benzetme</b>", "gibi, kadar, sanki", "Pamuk <b>gibi</b> elleri vardı."],
    ["<b>Kişileştirme</b>", "insana ait özellik başka varlıkta", "Güneş bize <b>gülümsedi</b>."],
    ["<b>Konuşturma</b>", "insan dışı varlık <b>söz söyler</b>", "Karınca: “Yazın çalış!” dedi."],
    ["<b>Abartma</b>", "olduğundan çok büyük/küçük", "Bir <b>deniz</b> gözyaşı döktü."],
    ["<b>Karşıtlık</b>", "zıt kavramlar yan yana", "Bir yanım <b>yaz</b>, bir yanım <b>kış</b>."]]),
  ("tb", ["Deyim", "Anlamı", "Deyim", "Anlamı"], [
    ["kulak kabartmak", "gizlice dinlemek", "göz atmak", "kısaca bakmak"],
    ["etekleri zil çalmak", "çok sevinmek", "burun kıvırmak", "beğenmemek"],
    ["küplere binmek", "çok öfkelenmek", "ağzı kulaklarına varmak", "çok sevinmek"]]),
  ("tz", "Tuzak", ["Konuşturma varsa kişileştirme de vardır; soru “konuşturma” sorarsa <b>söylenen sözü</b> ara.",
                   "Deyim <b>durum</b> anlatır, öğüt vermez. Kelime kelime çevirme, <b>bütününe</b> bak."])]},
 {"id": "dt2", "nav": "Metin ve duygu", "renk": "yesil", "baslik": "Metin soruları, duygu-karakter, probleme çözüm", "sn": 5, "blok": [
  ("tb", ["Soru", "Ne yaparsın?"], [
    ["Metne göre…", "Cevabın <b>altını metinde çiz</b>"],
    ["Değinilmemiştir / cevabı yoktur", "Seçenekleri metinde ara, <b>bulamadığın</b> cevaptır"],
    ["Çıkarılabilir", "Açıkça yazmaz ama metindeki ipucu <b>kanıtlar</b>"],
    ["Çözüm önerisi", "Önce <b>problemi</b> tek cümleyle söyle; çözüm <b>o sorunun sebebine</b> yönelik olsun"]]),
  ("tb", ["", "İpucu", "Örnek"], [
    ["<b>Duyu</b>", "görme, işitme, koklama, tatma, dokunma", "“mis gibi ekmek” → koklama"],
    ["<b>Duygu</b>", "sevinç, özlem, kaygı, pişmanlık", "“Keşke söylemeseydim.” → pişmanlık"],
    ["<b>Karakter</b>", "kişinin <b>davranışından</b> çıkar", "bulduğu parayı geri verdi → dürüst"]]),
  ("tb", ["Bilgilendirici metin", "Hikâye edici metin"], [
    ["Amaç <b>bilgi vermek</b>", "Amaç olay anlatmak"], ["Tanım, sayı, örnek; dili açık", "Kişi, yer, zaman, olay"],
    ["makale, haber, ansiklopedi yazısı", "hikâye, masal, fabl"]]),
  ("tz", "Tuzak", ["Doğru ama metinde <b>olmayan</b> bilgi yanlış cevaptır.",
                   "Duygu ile karakter karışmasın: <b>üzgün</b> geçicidir (duygu), <b>sabırlı</b> kalıcıdır (karakter)."])]},
 {"id": "dt3", "nav": "Tablo ve görsel", "renk": "mor", "baslik": "Tablo, grafik ve görsel yorumlama", "sn": 3, "blok": [
  ("ez", "BAŞLIK → SATIR/SÜTUN (EKSEN) → BİRİM → sonra seçenekler"),
  ("ul", ["“En çok, en az, eşit, toplam, fark” kelimelerinin altını çiz; her seçeneği tek tek kontrol et.",
          "“Her gün arttı”, “hepsi” gibi <b>genellemede</b> tek bir aykırı sayı seçeneği yanlış yapar.",
          "Görselde önce <b>ne gördüğünü</b> say, sonra <b>hangi mesajı</b> verdiğini söyle. Semboller mesaj taşır: ampul → enerji, fikir; yaprak → doğa."]),
  ("tz", "Tuzak", ["Tablo <b>sebebi</b> söylemez. “Salı az okudu çünkü hastaydı” tablodan <b>çıkarılamaz</b>."])]},
 {"id": "dt4", "nav": "Yazım, noktalama, cümle", "renk": "turuncu", "baslik": "Mi-ki-de, nokta-virgül, öznel-nesnel", "sn": 3, "blok": [
  ("ez", "“de”yi çıkar: anlam bozulmuyorsa AYRI · “mi” DAİMA AYRI · bağlaç “ki” AYRI, -ki eki (evdeki) BİTİŞİK"),
  ("tb", ["Yanlış", "Doğru", "Neden?"], [
    ["Bende geldim.", "Ben <b>de</b> geldim.", "bağlaç: çıkınca anlam bozulmaz"],
    ["Kitap ta aldım.", "Kitap <b>da</b> aldım.", "bağlaç asla “te/ta” olmaz"],
    ["Gelirmisin?", "Gelir <b>misin</b>?", "soru eki ayrı, sonrası ona bitişik"],
    ["Yarın ki gezi", "<b>Yarınki</b> gezi", "“hangi?” sorusuna cevap → bitişik"],
    ["Duydumki gelmiş.", "Duydum <b>ki</b> gelmiş.", "bağlaç ki ayrı"]]),
  ("ul", ["<b>Nokta:</b> cümle sonu, kısaltma (Dr.), sıra sayısı (6. sınıf), tarih (29.10.1923), saat (08.30).",
          "<b>Virgül:</b> eş görevli sözcükler, sıralı cümleler, hitap (Sevgili dostum,), evet/hayır sonrası.",
          "Kalıplaşmış, bitişik “ki”ler: <b>belki, sanki, çünkü, hâlbuki, mademki, oysaki</b>."]),
  ("tb", ["Öznel", "Nesnel"], [["<b>Kişiye göre</b> değişir", "<b>Kanıtlanır</b>, herkes için aynı"],
    ["güzel, sıkıcı, bence, en sevimli", "sayı, tarih, ölçü, yer"], ["Kitabın kapağı çok hoş.", "Kitap 120 sayfadır."]]),
  ("tz", "Tuzak", ["“ve, veya, ile” önüne virgül konmaz.", "İçinde sayı olan her cümle nesnel değil: “Bu 120 sayfa <b>çok sıkıcı</b>.” özneldir."])]},
]

M1 = '<div class="metin">Deniz, okuldan dönerken kaldırımda bir cüzdan buldu. İçinde para ve bir kimlik vardı. Kimlikteki adrese gitti, kapıyı yaşlı bir kadın açtı. Kadın cüzdanı görünce derin bir nefes aldı, gözleri doldu. “Emekli maaşımın tamamı buradaydı.” dedi. Ona para vermek istedi. Deniz, “Ben yapmam gerekeni yaptım.” diyerek teşekkür etti ve evine yürüdü.</div>'
M2 = '<div class="metin">Arılar yalnızca bal yapmaz; çiçekten çiçeğe konarken çiçek tozlarını da taşır. Böylece birçok meyve ve sebze oluşur. Tarım ilaçlarının bilinçsiz kullanılması arıların sayısını azaltmaktadır. Arılar azaldıkça sofralarımıza gelen ürünler de azalır.</div>'
T1 = '<div class="metin"><span class="bas">Bir sınıfın bir haftada okuduğu sayfa sayısı</span>Pazartesi: 120 · Salı: 90 · Çarşamba: 150 · Perşembe: 150 · Cuma: 60</div>'
T2 = '<div class="metin"><span class="bas">Kulüplere katılan öğrenci sayısı</span>Satranç: 18 (10 kız, 8 erkek) · Müzik: 24 (14 kız, 10 erkek) · Spor: 30 (12 kız, 18 erkek)</div>'
G1 = ('<div class="metin" style="text-align:center"><svg width="110" height="130" viewBox="0 0 110 130" role="img" aria-label="İçinde filiz bulunan bir ampul">'
      '<path d="M55 8a38 38 0 0 0-22 69c5 4 7 9 7 15h30c0-6 2-11 7-15A38 38 0 0 0 55 8z" fill="#fff6cf" stroke="#c98a00" stroke-width="3"/>'
      '<path d="M41 98h28M43 106h24M47 114h16" stroke="#777" stroke-width="5" stroke-linecap="round"/>'
      '<path d="M55 90V50" stroke="#2f8f4e" stroke-width="4"/><path d="M55 60c-16 0-20-10-20-18 14 0 20 8 20 18zM55 52c0-12 8-18 20-18 0 12-8 18-20 18z" fill="#4fb36c"/></svg></div>')
SORULAR = [
 ("Hangi cümlede altı çizili sözcük <b>mecaz</b> anlamda kullanılmıştır?", ["Çorba çok <u>sıcak</u>, biraz bekle.", "Bizi <u>sıcak</u> bir gülüşle karşıladı.", "Dün hava <u>sıcak</u>tı.", "<u>Sıcak</u> suyla yıkandı."], 1, "Gülüşün ısısı ölçülemez: içten, samimi anlamında mecaz."),
 ("“Toplantı <u>online</u> yapılacak, <u>link</u> size <u>e-mail</u> ile gönderilecek.” Altı çizili sözcüklerin Türkçe karşılıkları sırasıyla hangisidir?", ["çevrim içi – bağlantı – e-posta", "çevrim dışı – adres – mektup", "bağlantı – çevrim içi – ileti", "uzaktan – yazıcı – e-posta"], 0, "online = çevrim içi, link = bağlantı, e-mail = e-posta."),
 ("“Rüzgâr, yaprakların kulağına bir şeyler <b>fısıldadı</b>.” cümlesindeki söz sanatı hangisidir?", ["Benzetme", "Abartma", "Karşıtlık", "Kişileştirme"], 3, "Fısıldamak insana aittir; rüzgâra verilmiş → kişileştirme."),
 ("“Takıma seçildiğini duyunca <b>etekleri zil çaldı</b>.” cümlesindeki deyimin anlamı hangisidir?", ["Çok öfkelenmek", "Çok sevinmek", "Merak etmek", "Telaşlanıp kaçmak"], 1, "Etekleri zil çalmak = çok sevinmek. İpucu: takıma seçilmek."),
 (M1 + "Bu metinde aşağıdaki sorulardan hangisinin cevabı <b>yoktur</b>?", ["Deniz cüzdanı nerede buldu?", "Cüzdanın içinde ne vardı?", "Cüzdan ne zaman düşürüldü?", "Kapıyı kim açtı?"], 2, "Cüzdanın düşürüldüğü zaman metinde geçmiyor."),
 (T1 + "Tabloya göre hangisi <b>yanlıştır</b>?", ["En az sayfa cuma günü okunmuştur.", "Çarşamba ve perşembe eşit sayfa okunmuştur.", "Pazartesi, salıdan 30 sayfa fazla okunmuştur.", "Okunan sayfa sayısı her gün artmıştır."], 3, "Salı ve cuma azalma var: “her gün arttı” genellemesi yanlış."),
 ("Cüzdan metninde Deniz'in davranışı onun hangi <b>karakter özelliğini</b> gösterir?", ["Dürüst", "Kaygılı", "Çekingen", "Sabırsız"], 0, "Parayı sahibine götürdü, karşılık istemedi → dürüst."),
 (M2 + "Bu metin için hangisi söylenebilir?", ["Bir olayı kişi, yer ve zamanla anlatmaktadır.", "Olağanüstü olaylara yer vermiştir.", "Okuyucuya bilgi vermek amacıyla yazılmıştır.", "Yazarın bir anısını anlatmaktadır."], 2, "Arıların görevi açıklanıyor: bilgilendirici metin."),
 ("Arı metnine göre meyve ve sebzelerin <b>azalmasının</b> nedeni hangisidir?", ["Arıların çok bal yapması", "Çiçek tozlarını taşıyan arıların azalması", "Çiçeklerin çoğalması", "İnsanların az sebze yemesi"], 1, "Arı azalır → çiçek tozu taşınmaz → ürün azalır."),
 (T2 + "Tabloya göre hangisine <b>ulaşılabilir</b>?", ["Spor kulübü en eğlenceli kulüptür.", "Müzik kulübünde erkekler kızlardan fazladır.", "Satranca ilgi geçen yıla göre artmıştır.", "Kulüplere katılan toplam öğrenci 72'dir."], 3, "18 + 24 + 30 = 72. A yorum, B yanlış, C tabloda yok."),
 ("Arı metninde ortaya konan problem için <b>en uygun</b> çözüm hangisidir?", ["Tarım ilaçlarını bilinçli ve ölçülü kullanmak", "Balı daha ucuza satmak", "Meyveleri yurt dışından almak", "Çiçekleri koparıp vazoya koymak"], 0, "Problem: bilinçsiz ilaç arıları azaltıyor. Çözüm sebebe yönelik olmalı."),
 (G1 + "Bu görselin vermek istediği mesaj aşağıdakilerden hangisidir?", ["Bitkiler geceleri büyür.", "Ampuller kırılgandır.", "Doğayla dost enerji kullanılmalıdır.", "Evde çiçek yetiştirmek zordur."], 2, "Ampul = enerji, filiz = doğa → doğa dostu enerji."),
 ("Hangi cümlede yazım yanlışı <b>yoktur</b>?", ["Sende bizimle gelsene.", "Akşam ki filmi izledin mi?", "Bu soruyu çözdünmü?", "Masadaki kitap da benim."], 3, "Masadaki (-ki bitişik), kitap da (bağlaç ayrı). A: Sen de, B: Akşamki, C: çözdün mü."),
 ("“Evet( ) pazardan elma( ) armut ve üzüm aldım( )” cümlesinde ayraçlara sırasıyla hangileri gelmelidir?", ["(.) (,) (.)", "(,) (,) (.)", "(,) (.) (,)", "(.) (.) (,)"], 1, "Evet'ten sonra virgül, eş görevliler arasına virgül, cümle sonuna nokta."),
 ("Aşağıdaki cümlelerin hangisi <b>nesneldir</b>?", ["Müze, 1985 yılında açılmıştır.", "Müzenin en güzel salonu girişteydi.", "Gezi bence çok kısa sürdü.", "Rehberin anlatımı sıkıcıydı."], 0, "Açılış yılı kanıtlanabilir. güzel, bence, sıkıcı → öznel."),
]
SON5 = ["Önce soru kökü, sonra metin; olumsuz kökün altını çiz.", "Söz sanatı: gibi → benzetme, insan özelliği → kişileştirme, söz söyleme → konuşturma.",
        "Tabloda “her gün, hepsi” genellemesini tek tek kontrol et.", "“de”yi çıkar, anlam bozulmuyorsa ayrı; “mi” daima ayrı.", "Kişiye göre değişiyorsa öznel, kanıtlanıyorsa nesnel."]
Q = {
 "det": [
  {"title": "Fısıldayan orman", "story": "Bir şiirde şu dize yazıyor: “Yaşlı çınar, ‘Hoş geldin çocuk!’ dedi bana.”", "clues": ["Çınar bir ağaç.", "Ağaç söz söylüyor."], "q": "Bu dizede hangi söz sanatı <b>özellikle</b> öne çıkar?", "o": ["Konuşturma", "Karşıtlık", "Abartma", "Benzetme"], "a": 0, "ex": "İnsan dışı varlık söz söylüyor → konuşturma."},
  {"title": "Kayıp çöp kutusu", "story": "Parkta yerler çöp dolu. Çocuklar inceleyince parkta tek bir çöp kutusu olduğunu, onun da taştığını görüyor.", "clues": ["Problem: yerdeki çöpler.", "Sebep: yetersiz çöp kutusu."], "q": "Probleme en uygun çözüm hangisidir?", "o": ["Parkı kapatmak", "Çöp kutusu sayısını artırmak", "Banka boya yapmak", "Çocukları parka almamak"], "a": 1, "ex": "Çözüm sebebe yönelik olmalı: kutu sayısı artırılır."}],
 "dy": [
  {"q": "“Bana soğuk davrandı.” cümlesinde “soğuk” mecaz anlamlıdır.", "a": 0, "ex": "Doğru."},
  {"q": "“Selfie” sözcüğünün Türkçe karşılığı “özçekim”dir.", "a": 0, "ex": "Doğru."},
  {"q": "“Pamuk gibi elleri vardı.” cümlesinde abartma vardır.", "a": 1, "ex": "Yanlış. “gibi” → benzetme."},
  {"q": "“Küplere binmek” çok öfkelenmek demektir.", "a": 0, "ex": "Doğru."},
  {"q": "Tablo, verilerin neden değiştiğini her zaman açıklar.", "a": 1, "ex": "Yanlış. Tablo yalnızca veriyi gösterir."},
  {"q": "“Gelirmisin?” yazımı doğrudur.", "a": 1, "ex": "Yanlış. Gelir misin?"},
  {"q": "Hitap sözünden sonra virgül konur.", "a": 0, "ex": "Doğru. Sevgili dostum,"},
  {"q": "“Kitap 120 sayfadır.” öznel bir cümledir.", "a": 1, "ex": "Yanlış. Kanıtlanabilir → nesnel."}],
 "match": [
  {"title": "Söz sanatları", "p": [["Aslan gibi güçlüydü.", "Benzetme"], ["Güneş gülümsedi.", "Kişileştirme"], ["Tilki: “Peyniri ver!” dedi.", "Konuşturma"], ["Dünya kadar işim var.", "Abartma"]]},
  {"title": "Yabancı sözcük – Türkçesi", "p": [["online", "çevrim içi"], ["link", "bağlantı"], ["printer", "yazıcı"], ["trend", "eğilim"], ["feedback", "geri bildirim"]]}],
 "fill": {"items": [
  {"t": "İnsana ait özelliğin başka varlığa verilmesine ___ denir.", "a": "kişileştirme"},
  {"t": "Çok sevinmek anlamındaki deyim: etekleri ___ çalmak.", "a": "zil"},
  {"t": "Kişiden kişiye değişen yargılar ___ yargılardır.", "a": "öznel"},
  {"t": "Soru eki “mi” her zaman ___ yazılır.", "a": "ayrı"},
  {"t": "Bilgi vermek için yazılan metinlere ___ metin denir.", "a": "bilgilendirici"},
  {"t": "“Keşke” sözcüğü çoğunlukla ___ duygusu bildirir.", "a": "pişmanlık"}], "extra": ["nesnel", "bitişik", "abartma", "davul"]},
 "sira": [
  {"title": "Bilinmeyen kelimenin anlamını bulma adımları", "i": ["Cümledeki ipucunu bul", "Anlamı tahmin et", "Tahminini kelimenin yerine koy", "Anlam bozulmuyorsa kabul et"]},
  {"title": "Metindeki probleme çözüm üretme", "i": ["Problemi belirle", "Problemin sebebini bul", "Çözüm seçenekleri üret", "Sebebe en uygun çözümü seç"]}],
 "klasik": [
  {"q": "“Sende mi geldin?” cümlesindeki yazım yanlışını düzelt, kuralını yaz.", "s": "Sen de mi geldin? “de” bağlaçtır, çıkarınca anlam bozulmaz; ayrı yazılır.", "p": [{"t": "Doğru yazım", "k": ["sen de"]}, {"t": "Kural", "k": ["bağlaç", "ayrı", "çıkar"]}]},
  {"q": "Okulun hakkında bir öznel, bir nesnel cümle yaz.", "s": "Öznel: Okulumuzun bahçesi çok güzel. Nesnel: Okulumuzda 12 derslik var.", "p": [{"t": "Öznel", "k": ["güzel", "bence", "hoş", "sevimli", "sıkıcı", "eğlenceli"]}, {"t": "Nesnel", "k": ["var", "tane", "yıl", "kat", "sınıf", "derslik"]}]},
  {"q": "“Bulutlar ağlıyordu.” cümlesindeki söz sanatını bul, nedenini açıkla.", "s": "Kişileştirme. Ağlamak insana ait bir özelliktir ve buluta verilmiştir.", "p": [{"t": "Söz sanatı", "k": ["kişileştirme"]}, {"t": "Neden", "k": ["insan"]}]}]}
APP_METIN = {6: M1, 8: M2, 10: M2}   # uygulamada sorular tek tek çıktığı için metin tekrar eklenir
