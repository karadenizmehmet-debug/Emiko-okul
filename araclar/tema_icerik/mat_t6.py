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


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    sek = '<svg viewBox="0 0 360 180" style="width:100%;max-height:52mm"><path d="M20 60H340M20 130H340" stroke="#f5f2e7" stroke-width="3"/><path d="M110 178L250 10" stroke="#ffb066" stroke-width="3"/><g font-size="17" font-weight="700" fill="#f7d95e"><text x="184" y="50">1</text><text x="226" y="50">2</text><text x="178" y="80">3</text><text x="214" y="80">4</text><text x="126" y="120">5</text><text x="168" y="120">6</text><text x="120" y="150">7</text><text x="156" y="150">8</text></g></svg>'
    k1 = kart("Sekiz açı", "sar", sek, "hap")
    k2 = kart("Çiftler", "mav", TBL(None, [["Yöndeş", "1-5, 2-6, 3-7, 4-8"], ["İç ters", "3-6, 4-5"], ["Dış ters", "1-8, 2-7"], ["Ters", "1-4, 2-3, 5-8, 6-7"]]))
    k3 = kart("2 numara 50° ise", "pem", ul(["Tersi <b>3 = 50°</b>.", "Yanı 1 ve 4: 180 − 50 = <b>130°</b>.", "Alt köşeye <b>kopyala</b>: 6 ve 7 = 50°, 5 ve 8 = 130°.", "Kontrol: toplam <b>720°</b>."]))
    k4 = kart("Üçgen türleri", "tur", TBL(None, [["Eşkenar", "60°, 60°, 60°"], ["İkizkenar, tepe 40°", "taban 70°, 70°"], ["Dik", "dar açılar toplamı 90°"], ["x, x + 20, 2x", "40°, 60°, 80°"]]))
    k5 = sert("BÖYLE HATIRLA", "Bir köşeyi bul, diğerine <b>kopyala</b>. Yöndeş açılar eşitse doğrular <b>paraleldir</b>.")
    return ("AÇI PROBLEMLERİ", "MAT.6.3.1 · MAT.6.3.2 · Çözümlü örnekler", "Ters: eşit<br>Yan: 180°", "Köprüde üçgen:<br>şekli bozulmaz", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def e2():
    k1 = kart("Adını bul", "sar", ul(["Karşılıklı kenarlar paralel → <b>paralelkenar</b>.", "+ açılar 90° → <b>dikdörtgen</b>.", "+ dört kenar eş → <b>eşkenar dörtgen</b>.", "İkisi birden → <b>kare</b>.", "Yalnız bir çift paralel → <b>yamuk</b>."]), "hap")
    sek = '<svg viewBox="0 0 360 140" style="width:100%;max-height:44mm"><g fill="none" stroke-width="3"><path d="M20 30H150V110H20Z" stroke="#f5f2e7"/><path d="M20 30L150 110M150 30L20 110" stroke="#ffb066"/><path d="M260 15L330 70L260 125L190 70Z" stroke="#f5f2e7"/><path d="M260 15V125M190 70H330" stroke="#ffb066"/></g></svg>'
    k2 = kart("Köşegen: eş mi, dik mi?", "mav", sek + '<div class="kural">dikdörtgende <b>eş</b> · eşkenar dörtgende <b>dik</b></div>')
    k3 = kart("Soru ve cevap", "pem", TBL(["Soru", "Cevap"], [["Dikdörtgenin bir köşegeni 14 cm, diğeri?", "14 cm"], ["Kesişme noktasından köşeye?", "7 cm"], ["Eşkenar dörtgende açı 64°, yanındaki?", "116°"], ["Paralelkenar: çevre 30, kenar 9, komşu?", "6 cm"], ["Yamukta alt köşe 65°, aynı yan kenarda üst köşe?", "115°"]]))
    k5 = sert("SINAV İPUCU", "Köşegen <b>eş</b> → dikdörtgen, <b>dik</b> → eşkenar dörtgen, <b>ikisi de</b> → kare (hepsinde köşegenler birbirini ortalar).")
    return ("DÖRTGEN DEDEKTİFİ", "MAT.6.3.3 · Çözümlü örnekler", "İç açılar<br>360°", "Kare: iki ailenin<br>de üyesi", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


SAYFALAR += [e1, e2]
