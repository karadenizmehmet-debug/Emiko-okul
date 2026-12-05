"""Sosyal Bilgiler 6 · 3. Tema · Ortak Mirasımız · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "sos-tema3.pdf"
UST = "SOSYAL BİLGİLER · 6. SINIF · 3. TEMA · ORTAK MİRASIMIZ"
AYAK = "Sosyal Bilgiler 6 · Ortak Mirasımız"
BASLIK = "Sosyal Bilgiler 6 · Ortak Mirasımız · Ders Notu"
KONU = "Sosyal Bilgiler 3. Tema"


def s1():
    k1 = kart("Türkistan", "sar", ul(["Türklerin ilk yurdu: <b>Orta Asya (Türkistan)</b>", "<b>Karasal iklim</b>, bozkır (step), yüksek dağlar",
        "Tarım zor, otlak bol → <b>hayvancılık</b>", "Yaz-kış yurdu arasında göç → <b>konargöçer</b> hayat"]), "hap")
    k2 = kart("Bozkır kavramları", "mav", TBL(None, [["<b>Töre</b>", "yazısız hukuk; hükümdar da uyar"], ["<b>Kurultay</b>", "devlet meclisi"],
        ["<b>Otağ</b>", "hükümdar çadırı"], ["<b>Kut</b>", "yönetme yetkisi Tanrı'dan"]]))
    k3 = kart("İnanç ve gelenek", "pem", TBL(None, [["<b>Gök Tengri</b>", "tek, yüce Tanrı; ahiret inancı"], ["<b>Kurgan</b>", "eşyalarla gömülen mezar"],
        ["<b>Balbal</b>", "öldürülen düşman sayısınca taş"], ["<b>Yuğ</b>", "yas töreni"], ["<b>Destan</b>", "Oğuz Kağan, Ergenekon, Türeyiş"]]))
    k4 = kart("Neden önemli?", "tur", ul(["Doğa → yaşam biçimi → kültür", "At: ulaşım, savaş, günlük hayat", "Ergenekon bugün <b>Nevruz</b>la yaşar"]))
    k5 = sert("BÖYLE HATIRLA", "<b>Bozkır → hayvancılık → göç → çadır ve at.</b> Doğa, Türklerin yaşamını şekillendirdi.")
    return ("TÜRKİSTAN", "SB.6.3.1 · Bozkır hayatı ve gelenekler", "At Türk'ün<br>kanadıdır", "Töre<br>herkese",
            [satir("k2", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("İlk Türk devletleri", "sar", TBL(["Devlet", "Öne çıkan", "Katkı"], [
        ["<b>Asya Hun</b>", "Mete Han", "<b>onlu sistem</b>, İpek Yolu denetimi"],
        ["<b>Göktürk</b> (552)", "Bumin, Bilge Kağan", "<b>Türk</b> adı, alfabe, <b>Orhun Yazıtları</b>"],
        ["<b>Uygur</b> (744)", "yerleşik hayat", "tarım, şehir, <b>kâğıt ve baskı</b>, fresk"]]), "hap")
    k2 = kart("Alanlara göre", "mav", TBL(None, [["Yönetim", "kurultay, kut, doğu-batı teşkilatı"], ["Askerî", "onlu sistem, atlı okçu"],
        ["Hukuk", "töre"], ["Ekonomi", "hayvancılık, İpek Yolu"], ["Sanat", "hayvan üslubu, maden işçiliği"]]))
    k3 = kart("Orhun Yazıtları", "pem", ul(["VIII. yy · Bilge Kağan, Kül Tigin, Tonyukuk", "<b>Türk adının geçtiği ilk Türkçe yazılı belge</b>",
        "Adalet, millet sevgisi, öğüt"]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Çin Seddi Türkleri korumak için.", "Çinliler Hun akınlarına karşı yaptı."],
        ["Onlu sistem Göktürklerin.", "Asya Hun, Mete Han."]]))
    k5 = sert("KAYNAĞI SORGULA", "5N1K: Kim yazdı? Ne zaman? Dönemin kaynağı mı (yazıt)? Başka kaynaklarla <b>tutarlı mı</b>?")
    return ("İLK TÜRK DEVLETLERİ", "SB.6.3.1 · Asya Hun · Göktürk · Uygur", "Hun = onlu<br>Göktürk = yazıt", "Uygur =<br>yerleşik",
            [satir("k1", k1), satir("k2", k2, k3), satir("k21", k4, k5)])


def s3():
    k1 = kart("Dönemlere göre", "sar", TBL(["Dönem", "Katkı"], [
        ["<b>Hz. Muhammed</b>", "<b>Suffa</b> (ilk eğitim yeri), Medine Sözleşmesi"],
        ["<b>Dört Halife</b>", "Kur'an kitap hâline, <b>hicri takvim</b>, divan"],
        ["<b>Emeviler</b>", "Kubbetü's-Sahra, Emevi Camii, ilk paralar"],
        ["<b>Abbasiler</b>", "<b>Beytülhikme</b> (Bağdat): çeviri, kütüphane, bilim"]]), "hap")
    k2 = kart("Altı alan", "mav", TBL(None, [["Eğitim", "Suffa, Beytülhikme, Nizamiye"], ["Bilim", "Harezmi (cebir, <b>algoritma</b>), İbn Sina"],
        ["Hukuk", "Medine Sözleşmesi"], ["Kültür", "kâğıt, kütüphane"], ["Sanat", "hat, tezhip, çini"], ["Mimari", "cami, medrese, hastane"]]))
    k3 = kart("Kâğıdın yolculuğu", "pem", '<div class="kural">Çin → <b>Talas (751)</b> → Semerkant → Bağdat</div><p>Kitap ucuzladı, bilgi hızla yayıldı.</p>')
    k4 = kart("Bugün de kullanıyoruz", "tur", ul(["<b>0</b> ve onluk sistem Avrupa'ya İslam bilginleriyle geçti", "“Algoritma” = <b>Harezmi</b>nin adı"]))
    k5 = sert("SINAV İPUCU", "Katkıyı yazarken <b>alanı</b> da söyle: “Beytülhikme → <b>eğitim ve bilim</b> alanında katkı.”")
    return ("İSLAM MEDENİYETİ", "SB.6.3.2 · VII-XIII. yüzyıllar ortak miras", "Beytülhikme<br>= bilgelik evi", "Alan +<br>örnek",
            [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def s4():
    k1 = kart("Neden İslamiyet?", "sar", ul(["Gök Tengri'de <b>tek Tanrı</b>, ahiret → benzerlik", "<b>Talas (751)</b>: Çin'e karşı Abbasilerle birlikte",
        "İpek Yolu'nda <b>ticaret</b>", "<b>Ahmet Yesevi</b>: dini Türkçe, sade anlattı"]), "hap")
    k2 = kart("İlk Müslüman Türk devletleri", "mav", TBL(None, [
        ["<b>Karahanlı</b>", "<b>ilk</b> Müslüman Türk devleti · Satuk Buğra Han"], ["<b>Gazneli</b>", "Sultan Mahmud · Hindistan seferleri"],
        ["<b>Büyük Selçuklu</b>", "<b>1040 Dandanakan</b> · Nizamiye Medreseleri"]]))
    k3 = kart("Eserler", "pem", TBL(None, [["Kutadgu Bilig", "Yusuf Has Hacib"], ["Divanü Lügati't-Türk", "Kaşgarlı Mahmud"],
        ["Atabetü'l-Hakayık", "Edip Ahmet Yükneki"], ["Divan-ı Hikmet", "Ahmet Yesevi"]]))
    k4 = kart("Önce → Sonra", "tur", TBL(None, [["Gök Tengri", "İslamiyet"], ["kurgan, balbal", "kümbet, türbe"], ["Göktürk/Uygur alfabesi", "Arap alfabesi"],
        ["çadır, otağ", "cami, medrese, kervansaray"], ["<b>Süren:</b> töre, misafirperverlik, at sevgisi", ""]]))
    k5 = sert("TARİHSEL EMPATİ", "Olayı <b>bugünün</b> değil <b>o dönemin</b> koşullarıyla açıkla: göç, ticaret, savaş, inanç.")
    return ("İSLAMİYET'İN KABULÜ", "SB.6.3.3 · Sosyal ve kültürel değişim", "İlk Müslüman<br>= Karahanlı", "Dönemin<br>gözüyle bak",
            [satir("k12", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def s5():
    k1 = kart("Tarih şeridi", "sar", TBL(["Yıl", "Olay", "Sonuç"], [
        ["1040", "Dandanakan", "Büyük Selçuklu kuruldu"], ["<b>1071</b>", "<b>Malazgirt</b> · Alparslan", "Anadolu'nun <b>kapısı açıldı</b>"],
        ["1075", "Türkiye Selçuklu", "Süleyman Şah · İznik, sonra Konya"], ["1096-1192", "Haçlı Seferleri (I, II, III)", "İznik kaybı, başkent Konya"],
        ["<b>1176</b>", "<b>Miryokefalon</b> · II. Kılıç Arslan", "Anadolu <b>kesin Türk yurdu</b>"]]), "hap")
    k2 = kart("İlk beylikler", "mav", ul(["Saltuklular", "Danişmentliler", "Mengücekliler", "Artuklular", "Çaka Beyliği: <b>ilk Türk donanması</b>"]))
    k3 = kart("İmar ve iskân", "pem", TBL(None, [["Kervansaray", "Sultanhanı · ticaret"], ["Medrese", "Karatay, İnce Minareli · eğitim"],
        ["Darüşşifa", "Divriği · sağlık"], ["Vakıf · Ahilik", "Ahi Evran · dürüst ticaret"]]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Malazgirt ile Anadolu kesin Türk yurdu oldu.", "Kapıyı açtı; kesinleştiren Miryokefalon."],
        ["Haçlı Seferi bir imar faaliyetidir.", "Avrupalıların Kudüs'e seferleri."]]))
    k5 = sert("BÖYLE HATIRLA", "<b>Malazgirt kapıyı açar, Miryokefalon kapıyı kilitler</b>; kervansaray, medrese ve vakıf Anadolu'yu yurt yapar.")
    return ("ANADOLU TÜRK YURDU", "SB.6.3.4 · XI-XIII. yüzyıllar", "1071<br>kapı açıldı", "1176<br>kesinleşti",
            [satir("k1", k1), satir("k2", k2, k3), satir("k21", k4, k5)])


SAYFALAR = [s1, s2, s3, s4, s5]
