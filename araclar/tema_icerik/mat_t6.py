"""Mat 6 · 3. Tema · Geometrik Şekiller · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "mat-tema6.pdf"
UST = "MATEMATİK · 6. SINIF · 3. TEMA · GEOMETRİK ŞEKİLLER"
AYAK = "Mat 6 · Geometrik Şekiller"
BASLIK = "Mat 6 · Geometrik Şekiller · Ders Notu"
KONU = "Mat 3. Tema"


def s1():
    k1 = kart("Paraleller + kesen", "sar", ul([
        "Kesen sekiz açı oluşturur; yalnızca <b>iki farklı</b> ölçü vardır.",
        "Dar açılar birbirine, geniş açılar birbirine <b>eşit</b>.",
        "Yan yana iki açı <b>bütünler</b>: toplam 180°.",
        "Eşitlikler yalnızca doğrular <b>paralelse</b> geçerli."]), "hap")
    k2 = kart("Açı çiftleri", "mav", TBL(["Çift", "Yer", "İlişki"], [
        ["Yöndeş", "aynı taraf, aynı konum", "eşit"], ["İç ters", "arada, farklı taraf", "eşit"],
        ["Dış ters", "dışta, farklı taraf", "eşit"], ["Ters", "aynı köşe, karşı", "eşit"], ["Komşu", "yan yana", "180°"]]))
    k3 = kart("Üçgen", "pem", ul([
        "İç açılar: <b>A + B + C = 180°</b>.", "Dış açılar toplamı: <b>360°</b>.",
        "İç açı + yanındaki dış açı = 180°.", "Dış açı = komşu olmayan <b>iki iç açının toplamı</b>."]))
    k4 = kart("Örnek", "tur", TBL(None, [
        ["50°, 70° → üçüncü", "60°"], ["İç 70° → dış", "110°"], ["A 40°, B 65° → C dış", "105°"], ["x, 2x, 3x", "30°, 60°, 90°"]]))
    k5 = sert("BÖYLE HATIRLA", "Üçgen <b>180</b>, dörtgen <b>360</b>, dış açılar hep <b>360</b>.")
    return ("AÇILAR", "MAT.6.3.1 · MAT.6.3.2", "d₁ // d₂", "Bir açı 65° ise<br>diğeri 115°",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Dörtgen ailesi", "sar", ul([
        "İç açılar toplamı <b>360°</b>.", "<b>Yamuk:</b> en az bir çift paralel kenar.",
        "<b>Paralelkenar:</b> karşılıklı kenarlar paralel ve eş; karşı açılar eş, ardışıklar 180°.",
        "<b>Kare</b> = dikdörtgen + eşkenar dörtgen."]), "hap")
    k2 = kart("Köşegenler", "mav", TBL(["Dörtgen", "Ortalar", "Eş", "Dik"], [
        ["Paralelkenar", "✓", "–", "–"], ["Eşkenar d.", "✓", "–", "✓"], ["Dikdörtgen", "✓", "✓", "–"], ["Kare", "✓", "✓", "✓"]]))
    k3 = kart("Problem", "pem", ul([
        "Paralelkenarda 70° → karşısı <b>70°</b>, yanı <b>110°</b>.", "Üç açı 80, 95, 100 → dördüncü <b>85°</b>.",
        "Eşkenar üçgen iç açı <b>60°</b>, dış açı <b>120°</b>."]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([
        ["Her dikdörtgen karedir.", "Her kare dikdörtgendir, tersi değil."], ["Büyük üçgende açı toplamı fazladır.", "Hep 180°."]]))
    k5 = sert("BÖYLE HATIRLA", "Eşkenar dörtgen: köşegen <b>dik</b>. Dikdörtgen: köşegen <b>eş</b>. Kare: <b>ikisi de</b>.")
    return ("DÖRTGENLER", "MAT.6.3.3 · MAT.6.3.4", "Köşegen:<br>karşı köşeler", "Kare her şeyi<br>sağlar",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2]
