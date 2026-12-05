"""Fen 6 · 4. Tema · Işığın Yansıması ve Renkler · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "fen-tema4.pdf"
UST = "FEN BİLİMLERİ · 6. SINIF · 4. TEMA · IŞIĞIN YANSIMASI VE RENKLER"
AYAK = "Fen 6 · Işığın Yansıması ve Renkler"
BASLIK = "Fen 6 · Işığın Yansıması ve Renkler · Ders Notu"
KONU = "Fen 4. Tema"


def s1():
    k1 = kart("Yansıma nedir?", "sar", ul([
        "Işığın bir yüzeye çarpıp geldiği ortama <b>geri dönmesi</b>: yansıma.",
        "Görme: ışık kaynağı → <b>cisim</b> (yansıma) → <b>göz</b>.",
        "Göz ışık üretmez, ışığı <b>alır</b>. Zifiri karanlıkta göremeyiz.",
        "Ay ışık kaynağı değil; Güneş ışığını <b>yansıtır</b>."]), "hap")
    k2 = kart("Düzgün mü, dağınık mı?", "mav", TBL(["", "Düzgün", "Dağınık"], [
        ["Yüzey", "pürüzsüz, parlak", "pürüzlü, mat"], ["Işınlar", "<b>paralel</b> yansır", "<b>her yöne</b> dağılır"],
        ["Görüntü", "<b>oluşur</b>", "oluşmaz"], ["Örnek", "ayna, durgun su", "kâğıt, duvar, tahta"]]))
    k3 = kart("Günlük hayattan", "pem", ul([
        "Durgun gölde dağın görüntüsü var; rüzgâr çıkınca <b>bozulur</b>.",
        "Buruşturulan folyo: aynı madde, <b>pürüzlü yüzey</b>, görüntü yok.",
        "Herkes tahtayı görür: <b>dağınık yansıma</b> sayesinde.",
        "Parlak tahta olsaydı bazı sıralar <b>parlama</b> yüzünden okuyamazdı."]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([
        ["Dağınık yansımada kanun geçersiz.", "Geçerli! Her ışın kendi noktasında kanuna uyar."],
        ["Gözden ışık çıkar.", "Cisimden yansıyan ışık göze gelir."]]))
    k5 = sert("BÖYLE HATIRLA", "<b>Pürüzsüz</b> → düzgün → <b>görüntü var</b>. <b>Pürüzlü</b> → dağınık → <b>görüntü yok</b>.")
    return ("IŞIK YANSIYOR", "FB.6.4.1 · Düzgün ve dağınık yansıma", "Görmek =<br>yansıyan ışık", "Pürüzlü yüzey<br>dağıtır",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Dört kavram", "sar", TBL(None, [
        ["<b>Gelen ışın</b>", "yüzeye gelen ışın"], ["<b>Yansıyan ışın</b>", "yüzeyden dönen ışın"],
        ["<b>Normal</b>", "çarpma noktasından yüzeye <b>dik</b>, kesikli çizgi"],
        ["<b>Gelme açısı</b>", "gelen ışın ile <b>normal</b> arası"], ["<b>Yansıma açısı</b>", "yansıyan ışın ile <b>normal</b> arası"]]), "hap")
    k2 = kart("Yansıma kanunları", "mav", '<div class="kural">1) Gelme açısı = Yansıma açısı<br>2) Gelen ışın, normal, yansıyan ışın <b>aynı düzlemde</b></div>' + ul([
        "Normal üzerinden (dik) gelen ışın <b>kendi üzerinden</b> döner.", "Açılar <b>normalden</b> ölçülür!"]))
    k3 = kart("Hesap örnekleri", "pem", TBL(["Verilen", "Gelme", "Yansıma"], [
        ["ışın-yüzey 30°", "90−30 = <b>60°</b>", "60°"], ["ışın-yüzey 25°", "<b>65°</b>", "65°"],
        ["gelme 40°", "40°", "40° · iki ışın arası <b>80°</b>"], ["yüzeye dik", "<b>0°</b>", "0° (geri döner)"]]))
    k4 = kart("Deney · kanıt", "tur", ul([
        "Aynayı iletkiye dik koy; 90° çizgisi = normal.", "Lazeri 20°, 40°, 60° gönder.",
        "Yansıma açılarını tabloya yaz.", "Her denemede açılar <b>eşit</b> → kanıt."]))
    k5 = sert("SINAV İPUCU", "Şekilde önce <b>normali çiz</b>. Yüzeyle verilen açıyı <b>90'dan çıkar</b>. Bilardo topu da banttan aynı açıyla döner.")
    return ("YANSIMA KANUNLARI", "FB.6.4.2 · Gelen ışın, yansıyan ışın, normal", "Gelme =<br>Yansıma", "Normalden<br>ölç!",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s3():
    k1 = kart("Üç ayna", "sar", TBL(["", "Düz", "Çukur", "Tümsek"], [
        ["Yüzey", "düz", "içe kavisli", "dışa kavisli"], ["Işınlar", "paralel yansır", "<b>toplanır</b>", "<b>dağılır</b>"],
        ["Görüntü", "aynı boy, düz", "yakında <b>büyük</b>, uzakta ters", "hep <b>küçük</b>, düz"],
        ["Görüş alanı", "normal", "dar", "<b>geniş</b>"]]), "hap")
    k2 = kart("Düz ayna", "mav", ul([
        "Görüntü <b>aynı boy</b>, düz, aynaya <b>aynı uzaklıkta</b>.", "<b>Sağ-sol ters</b>: AMBULANS ters yazılır.",
        "Banyo, dikiz, periskop, kuaför."]))
    k3 = kart("Kullanım yerleri", "pem", TBL(None, [
        ["<b>Çukur</b>", "far, el feneri, diş hekimi, makyaj aynası, güneş ocağı, teleskop"],
        ["<b>Tümsek</b>", "araç yan aynası, kavşak-otopark, market güvenlik aynası"],
        ["<b>Düz</b>", "banyo, iç dikiz aynası, periskop, dans salonu"]]))
    k4 = kart("Kaşık deneyi", "tur", ul(["Kaşığın <b>iç yüzü</b> = çukur ayna", "Kaşığın <b>dış yüzü</b> = tümsek ayna",
        "Yan aynada: “nesneler göründüğünden <b>daha yakındır</b>”"]))
    k5 = sert("BÖYLE HATIRLA", "<b>Çukur toplar, büyütür</b> (yakında). <b>Tümsek dağıtır, küçültür, geniş gösterir.</b> Düz ayna sadece <b>sağ-solu</b> çevirir.")
    return ("AYNALAR", "FB.6.4.3 · Düz, çukur ve tümsek ayna", "Çukur<br>= toplar", "Tümsek<br>= geniş görür",
            [satir("k1", k1), satir("k2", k2, k3), satir("k21", k4, k5)])


def s4():
    k1 = kart("Işık + madde = ?", "sar", TBL(None, [
        ["<b>Yansıma</b>", "geri döner · ayna, beyaz duvar"], ["<b>Geçme</b>", "içinden geçer · cam, su"],
        ["<b>Soğurulma</b>", "madde <b>tutar</b>, çoğu <b>ısıya</b> dönüşür · siyah tişört, asfalt"]]), "hap")
    k2 = kart("Renk ve ısınma", "mav", ul([
        "<b>Koyu</b> renk çok soğurur → <b>çok ısınır</b>.", "<b>Açık</b> renk çok yansıtır → az ısınır.",
        "Yazın açık renk giyeriz; sıcak bölgelerde evler beyaz.", "Kirli kar, temiz kardan <b>hızlı</b> erir."]))
    k3 = kart("Deney verisi", "pem", TBL(["Kâğıt", "Başta", "15 dk", "Sonuç"], [
        ["Siyah", "20 °C", "31 °C", "<b>en çok</b> soğurdu"], ["Yeşil", "20 °C", "26 °C", "orta"], ["Beyaz", "20 °C", "22 °C", "<b>en çok</b> yansıttı"]]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Siyah cisim ışığı yansıtır.", "Siyah, ışığın tamamına yakınını soğurur."],
        ["Soğurulan ışık yok olur.", "Çoğunlukla ısı enerjisine dönüşür."]]))
    k5 = sert("SINAV İPUCU", "“Hangisi daha çok ısınır?” sorusunda cevap hep <b>en koyu renk</b>. Gerekçe: <b>daha çok soğurur</b>.")
    return ("IŞIK SOĞURULUR", "FB.6.4.4 · Işığın madde ile etkileşimi", "Siyah =<br>hepsini soğurur", "Beyaz =<br>hepsini yansıtır",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s5():
    k1 = kart("Beyaz ışık ve renkler", "sar", ul([
        "Beyaz ışık = <b>bütün ışık renklerinin</b> birleşimi (gökkuşağı).",
        "Işığın ana renkleri: <b>kırmızı, yeşil, mavi</b> → üçü = <b>beyaz</b>.",
        "Kırmızı+yeşil = <b>sarı</b> · yeşil+mavi = <b>camgöbeği</b> · kırmızı+mavi = <b>eflatun</b>.",
        "Boyanın ana renkleri farklı (kırmızı-sarı-mavi). <b>Işık ≠ boya</b>."]), "hap")
    k2 = kart("Cisim neden renkli?", "mav", TBL(["Cisim", "Ne yapar?"], [
        ["Beyaz", "hepsini <b>yansıtır</b>"], ["Siyah", "hepsini <b>soğurur</b>"], ["Kırmızı", "kırmızıyı yansıtır, diğerlerini soğurur"],
        ["Kırmızı elma + <b>yeşil ışık</b>", "<b>siyah</b> görünür"], ["Beyaz kâğıt + kırmızı ışık", "<b>kırmızı</b> görünür"]]))
    k3 = kart("Güneş enerjisi", "pem", TBL(None, [
        ["<b>Güneş paneli</b>", "ışık → elektrik"], ["<b>Su ısıtıcı</b>", "koyu borular soğurur"],
        ["<b>Güneş ocağı</b>", "çukur ayna toplar"], ["<b>Sera</b>", "ışık camdan geçer, ısıtır"]]))
    k4 = kart("Eleştirel bak", "tur", ul([
        "<b>+</b> temiz, yenilenebilir, ücretsiz kaynak, uzak yerlere elektrik",
        "<b>−</b> gece / bulutta az üretim, pahalı kurulum, geniş alan, pil gerekir"]))
    k5 = sert("BÖYLE HATIRLA", "Cisim <b>hangi rengi yansıtıyorsa</b> o renkte görünür. Göze ışık gelmiyorsa <b>siyah</b>.")
    return ("RENKLER VE GÜNEŞ", "FB.6.4.5 · 4.6 · 4.7 · Beyaz ışık, renkler, Güneş enerjisi", "K + Y + M<br>= beyaz", "Yansıttığı<br>renk görünür",
            [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2, s3, s4, s5]
