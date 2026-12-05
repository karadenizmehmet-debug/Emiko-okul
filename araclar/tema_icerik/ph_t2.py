"""Peygamberimizin Hayatı 6 · 2. Ünite · Peygamberimizin Çevresindeki Gençler · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "ph-tema2.pdf"
UST = "PEYGAMBERİMİZİN HAYATI · 6. SINIF · 2. ÜNİTE · PEYGAMBERİMİZİN ÇEVRESİNDEKİ GENÇLER"
AYAK = "Peygamberimizin Hayatı 6 · Çevresindeki Gençler"
BASLIK = "Peygamberimizin Hayatı 6 · Peygamberimizin Çevresindeki Gençler · Ders Notu"
KONU = "Peygamberimizin Hayatı 2. Ünite"


def s1():
    k1 = kart("Gençlerle iletişimi (PH.6.2.1)", "sar", TBL(None, [
        ["<b>Dinler, danışır</b>", "<b>istişare</b> · Uhud öncesi gençlerin görüşü"], ["<b>Sorumluluk verir</b>", "<b>Üsame bin Zeyd</b> genç komutan · <b>Muaz bin Cebel</b> Yemen'e"],
        ["<b>Yeteneği destekler</b>", "<b>Zeyd bin Sabit</b>: dil ve yazı → vahiy kâtibi"], ["<b>Sevgiyle yaklaşır</b>", "şakalaşır, oyunlarını teşvik eder"]]), "hap")
    k2 = kart("Gence kazandırdığı", "mav", ul(["özgüven", "liderlik ve olgunluk", "bilgi ve beceri", "güvenli bağ, ona benzeme isteği"]))
    k3 = kart("Kavramlar", "pem", TBL(None, [["<b>İstişare</b>", "danışma"], ["<b>Tebliğ</b>", "İslam'ı duyurmak"], ["<b>Cihat</b>", "Allah yolunda <b>her türlü</b> çaba"], ["<b>Şehadet</b>", "Allah yolunda can vermek"]]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Cihat = yalnızca savaş", "Allah yolunda bütün çaba"], ["İstişare = tek başına karar", "Danışarak karar"]]))
    k5 = sert("BÖYLE HATIRLA", "<b>Dinle · danış · güven · görev ver</b>: Peygamberimizin gençlerle iletişimi.")
    return ("GENÇLERE DEĞER", "PH.6.2.1 · Peygamberimizin gençlerle iletişimi", "Üsame<br>genç komutan", "İstişare<br>= danışma",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Asrısaadet gençlerinin sevgisi (PH.6.2.2)", "sar", '<div class="kural">Güzel ahlak → sevgi ve saygı → örnek alma → fedakârlık</div>' + ul([
        "<b>Asrısaadet</b> = mutluluk çağı", "Hicret gecesi <b>Hz. Ali</b> onun yatağına yattı → sadakat, fedakârlık",
        "Gençler sözünü dikkatle dinlerdi → saygı", "Abdullah bin Ömer her davranışını izlerdi → örnek alma"]), "hap")
    k2 = kart("Sevgi davranışa yansır", "mav", ul(["dürüstlüğünü", "merhametini", "çalışkanlığını", "kendi hayatlarına taşıdılar"]))
    k3 = kart("Bugün ben", "pem", ul(["dürüst ve güvenilir ol", "yardıma koş", "görevini özenle yap", "büyüklere saygı göster"]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Sevgi sadece sözle gösterilir.", "Gerçek sevgi davranışa yansır."]]))
    k5 = sert("SINAV İPUCU", "Sevgi sorusunda <b>unsuru adlandır</b> (sevgi, saygı, örnek alma, fedakârlık) ve <b>bir örnek olayla</b> açıkla.")
    return ("ONU ÇOK SEVDİLER", "PH.6.2.2 · Gençlerin dünyasında Peygamberimiz", "Asrısaadet<br>= mutluluk çağı", "Sevgi<br>= davranış",
            [satir("k12", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def s3():
    k1 = kart("Yanında yetişen gençler (PH.6.2.3)", "sar", TBL(["Genç", "Olay", "Değer"], [
        ["<b>Hz. Zeyneb</b>", "en büyük kızı · gerdanlık · Medine'ye hicret", "vefa, sabır"],
        ["<b>Cafer bin Ebu Talib</b>", "Habeşistan'da <b>Necaşi</b>'ye konuştu · <b>Mûte</b>'de şehit", "cesaret, güzel konuşma"],
        ["<b>Mus'ab bin Umeyr</b>", "zenginliği bıraktı · Medine'nin <b>ilk öğretmeni</b> · <b>Uhud</b>'da sancaktar, şehit", "fedakârlık, tebliğ"],
        ["<b>Abdullah bin Ömer</b>", "çocukken Müslüman · Hendek'e katıldı · her davranışını örnek aldı", "sünnete bağlılık, ilim"]]), "hap")
    k2 = kart("5N1K ile sorgula", "mav", ul(["Kim? Ne yaptı? Nerede? Ne zaman?", "Neden? Nasıl?", "Kaynaktan topla, <b>doğruluğunu</b> kontrol et", "Çıkarım yaz"]))
    k3 = kart("Tuzağa düşme", "pem", tuzak([["Mus'ab Bedir'de şehit oldu.", "Uhud'da şehit oldu."], ["Zeyneb en küçük kızı.", "En büyük kızıdır."]]))
    k4 = kart("Zaman şeridi", "tur", ul(["615 Habeşistan · Cafer", "Akabe sonrası · Mus'ab Medine'de", "622 Hicret · Hz. Ali", "625 Uhud · Mus'ab şehit", "629 Mûte · Cafer şehit"]))
    k5 = sert("BÖYLE HATIRLA", "<b>Zeyneb vefa, Cafer cesaret, Mus'ab fedakârlık, Abdullah bin Ömer örnek alma.</b>")
    return ("ÖRNEK GENÇLER", "PH.6.2.3 · Peygamberimizi rehber edinen gençler", "Mus'ab<br>ilk öğretmen", "Cafer<br>Necaşi",
            [satir("k1", k1), satir("k3", k2, k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2, s3]
