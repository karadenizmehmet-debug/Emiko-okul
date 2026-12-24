"""Fen 6 · 5. Tema · Maddenin Ayırt Edici Özellikleri · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "fen-tema5.pdf"
UST = "FEN BİLİMLERİ · 6. SINIF · 5. TEMA · MADDENİN AYIRT EDİCİ ÖZELLİKLERİ"
AYAK = "Fen 6 · Maddenin Ayırt Edici Özellikleri"
BASLIK = "Fen 6 · Maddenin Ayırt Edici Özellikleri · Ders Notu"
KONU = "Fen 5. Tema"


def s1():
    k1 = kart("Genleşme · büzülme", "sar", ul([
        "Isı alan madde <b>genleşir</b> (hacim artar); ısı veren madde <b>büzülür</b>.",
        "Tanecikler <b>büyümez</b>; hızlanır, aradaki <b>boşluk</b> artar.",
        "Genleşme miktarı: <b>gaz &gt; sıvı &gt; katı</b>.",
        "Aynı hâldeki farklı maddeler farklı genleşir (alüminyum &gt; demir)."]), "hap")
    k2 = kart("Günlük hayatta", "mav", TBL(["Olay", "Neden"], [
        ["Ray arası boşluk", "yazın genleşme"], ["Köprü derzi", "uzayıp kısalma"], ["Yazın sarkık tel", "telin uzaması"],
        ["Sıcak suda açılan kapak", "metal kapak genleşir"], ["Termometre", "sıvı genleşir"]]))
    k3 = kart("Hâl değişimi sıcaklıkları", "pem", ul([
        "Saf maddede <b>erime noktası = donma noktası</b> (su: 0 °C).",
        "Kaynama: sıvının <b>her yerinden</b> gaza geçiş (su: 100 °C, deniz seviyesi).",
        "Hâl değişirken sıcaklık <b>sabit</b>: ısı hâl değişimine harcanır.",
        "Bu sıcaklıklar <b>miktara bağlı değil</b> → <b>ayırt edici</b>."]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([
        ["Isınınca tanecik büyür.", "Aradaki boşluk artar."],
        ["Çok su daha yüksek sıcaklıkta kaynar.", "Daha geç kaynar, yine 100 °C."],
        ["Ocağı kısınca su 100 °C'den önce kaynar.", "Süre değişir, sıcaklık değişmez."]]))
    k5 = sert("BÖYLE HATIRLA", "Isı al → <b>genleş</b>. Isı ver → <b>büzül</b>. Hâl değişirken termometre <b>yerinde sayar</b>.")
    return ("ISI VE MADDE", "FB.6.5.1 · FB.6.5.2 · Genleşme, erime, kaynama", "Gaz &gt; sıvı &gt; katı", "Erime = donma<br>(saf madde)",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Yoğunluk", "sar", '<div class="kural">d = m ÷ V &nbsp;·&nbsp; birim: g/cm³</div>' + ul([
        "Birim hacimdeki madde miktarı.", "m = d × V &nbsp;&nbsp; V = m ÷ d",
        "Aynı saf maddede miktar değişse de yoğunluk <b>sabit</b> → <b>ayırt edici</b>.",
        "Kütle ve hacim tek başına ayırt edici <b>değildir</b>."]), "hap")
    k2 = kart("Ölçme araçları", "mav", TBL(None, [
        ["Kütle", "eşit kollu / dijital terazi"], ["Sıvı hacmi", "dereceli silindir"],
        ["Düzgün katı", "en × boy × yükseklik"], ["Düzensiz katı", "<b>taşırma</b>: son − ilk seviye"], ["1 mL", "= 1 cm³"]]))
    k3 = kart("Hesap örnekleri", "pem", TBL(["Verilen", "İşlem", "Sonuç"], [
        ["m=54 g, V=20 cm³", "54 ÷ 20", "<b>2,7 g/cm³</b>"], ["d=8, V=5", "8 × 5", "<b>40 g</b>"],
        ["d=0,8, m=40 g", "40 ÷ 0,8", "<b>50 cm³</b>"], ["küp kenar 2 cm, 24 g", "24 ÷ 8", "<b>3 g/cm³</b>"]]))
    k4 = kart("Yoğunluk tablosu (g/cm³)", "tur", TBL(None, [
        ["Mantar 0,24", "Tahta ~0,5"], ["Alkol 0,79", "Buz / zeytinyağı 0,92"], ["Su 1", "Bal 1,4"], ["Alüminyum 2,7", "Demir 7,9"], ["Cıva 13,6", "Altın 19,3"]]))
    k5 = sert("BÖYLE HATIRLA", "Kütle <b>miktar</b>, hacim <b>yer</b>, yoğunluk <b>kimlik</b>.")
    return ("YOĞUNLUK", "FB.6.5.3 · FB.6.5.4 · Hesaplama ve hipotez", "d = m / V", "Miktar değişir,<br>yoğunluk değişmez",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s3():
    k1 = kart("Suyun sıra dışı hâli", "sar", ul([
        "Su donunca hacmi yaklaşık <b>%9 artar</b>, kütle <b>aynı</b> kalır.",
        "Buz ≈ <b>0,92</b> &lt; su ≈ <b>1</b> g/cm³ → buz <b>yüzer</b>.",
        "Göller <b>üstten</b> donar; buz alttaki suyu yalıtır, canlılar yaşar.",
        "Donan su boruyu, cam şişeyi, kaya çatlağını <b>patlatır</b>."]), "hap")
    k2 = kart("Yüzme · batma", "mav", TBL(["Cisim yoğunluğu", "Sonuç"], [
        ["sıvıdan <b>küçük</b>", "<b>yüzer</b>"], ["sıvıdan <b>büyük</b>", "<b>batar</b>"], ["sıvıya <b>eşit</b>", "<b>askıda</b>"]]))
    k3 = kart("Yoğunluk kulesi", "pem", ul([
        "Karışmayan sıvılar <b>katmanlanır</b>: en yoğun <b>en altta</b>.",
        "Bal (alt) → su → zeytinyağı → alkol (üst).",
        "Döküş sırası <b>önemli değil</b>.",
        "Denize sızan petrol suyun <b>üstünde</b> yayılır."]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([
        ["Ağır cisim batar, hafif cisim yüzer.", "Yoğunluğa bak! Dev kütük yüzer, küçük çivi batar."],
        ["Su donunca kütlesi artar.", "Hacim artar, kütle aynı."]]))
    k5 = sert("BÖYLE HATIRLA", "Buz <b>yüzer</b>, göl <b>üstten</b> donar, balık <b>yaşar</b>.")
    return ("SU VE YOĞUNLUK MODELİ", "FB.6.5.5 · FB.6.5.6", "Buz 0,92<br>Su 1", "En yoğun<br>en altta",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2, s3]


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Hangi hâlde?", "sar", ul(["Sıcaklık &lt; erime noktası → <b>katı</b>", "Erime ile kaynama arası → <b>sıvı</b>", "Sıcaklık &gt; kaynama noktası → <b>gaz</b>", "Karışımların belirli kaynama noktası <b>yoktur</b>."]), "hap")
    k2 = kart("25 °C'de", "mav", TBL(["Madde", "Erime / kaynama", "Hâl"], [["Alkol", "−114 / 78", "sıvı"], ["Demir", "1538 / 2862", "katı"], ["Oksijen", "−219 / −183", "gaz"], ["Cıva", "−39 / 357", "sıvı"]]))
    k3 = kart("Kulede kim nerede?", "pem", TBL(["Cisim (g/cm³)", "Yeri"], [["Mantar 0,24", "en üstte"], ["Boncuk 1,1", "su ile bal arasında"], ["Demir 7,9", "en dipte"]]))
    k4 = kart("Gemi ve yumurta", "tur", ul(["Gemi: içi hava dolu, <b>ortalama yoğunluk</b> sudan küçük → yüzer.", "Yumurta: suya tuz → suyun yoğunluğu <b>artar</b> → yumurta yükselir."]))
    k5 = sert("BÖYLE HATIRLA", "Az yoğun <b>üstte</b>, çok yoğun <b>altta</b>, eşit yoğun <b>askıda</b>.")
    return ("ÇÖZÜMLÜ ÖRNEKLER", "FB.6.5.2 · FB.6.5.6", "Bal 1,4 · su 1<br>yağ 0,92", "Deniz tuzlu:<br>kolay yüzersin", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR += [e1]
