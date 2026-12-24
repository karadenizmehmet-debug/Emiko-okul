"""Fen 6 · 6. Tema · Elektriğin İletimi ve Direnç · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "fen-tema6.pdf"
UST = "FEN BİLİMLERİ · 6. SINIF · 6. TEMA · ELEKTRİĞİN İLETİMİ VE DİRENÇ"
AYAK = "Fen 6 · Elektriğin İletimi ve Direnç"
BASLIK = "Fen 6 · Elektriğin İletimi ve Direnç · Ders Notu"
KONU = "Fen 6. Tema"


def s1():
    k1 = kart("İletken · yalıtkan", "sar", TBL(["İletken", "Yalıtkan"], [
        ["bütün <b>metaller</b>", "plastik"], ["<b>grafit</b> (kalem ucu)", "cam, porselen"], ["tuzlu su, musluk suyu", "kuru tahta"],
        ["insan vücudu", "kauçuk, kâğıt, hava"], ["", "saf su (çok zayıf)"]]), "hap")
    k2 = kart("Test devresi", "mav", ul([
        "Pil + ampul + kablolar, devrede <b>açık uç</b>.",
        "Uçlara madde bağla: ampul <b>yanarsa iletken</b>.", "Ampul <b>yanmazsa yalıtkan</b>.",
        "Kablo: içi <b>bakır</b> (iletir), dışı <b>plastik</b> (korur)."]))
    k3 = kart("Ampul parlaklığı", "pem", TBL(["Değişiklik", "Parlaklık"], [
        ["Pil sayısı ↑", "<b>artar</b>"], ["Ampul sayısı ↑ (arka arkaya)", "<b>azalır</b>"], ["Direnç ↑", "<b>azalır</b>"], ["Direnç ↓", "<b>artar</b>"]]))
    k4 = kart("Değişkenler", "tur", TBL(None, [
        ["<b>Bağımsız</b>", "değiştirdiğim (pil sayısı)"], ["<b>Bağımlı</b>", "ölçtüğüm (parlaklık)"], ["<b>Kontrol</b>", "sabit tuttuğum (ampul, tel)"]]))
    k5 = sert("GÜVENLİK", "Islak elle prize ve aletlere <b>dokunma</b>. Çarpılana çıplak elle değil, <b>yalıtkanla</b> müdahale et.")
    return ("ELEKTRİĞİ KİM İLETİR?", "FB.6.6.1 · FB.6.6.2", "Metal + grafit<br>= iletken", "Her deneyde<br>tek değişken",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Direnç", "sar", ul([
        "Maddenin elektrik akımına karşı gösterdiği <b>zorluk</b>.",
        "Direnç artınca akım azalır, ampul <b>sönükleşir</b>.",
        "Nikel-krom (yüksek direnç): ütü, ısıtıcı, kızartma makinesi.",
        "Bakır (düşük direnç): ev kabloları."]), "hap")
    k2 = kart("Üç faktör", "mav", TBL(["Faktör", "Değişim", "Direnç"], [
        ["Uzunluk", "artar", "<b>artar</b>"], ["Kesit (kalınlık)", "artar", "<b>azalır</b>"], ["Cins", "bakır → nikel-krom", "<b>artar</b>"]]))
    k3 = kart("Reosta", "pem", ul([
        "Direnci <b>ayarlanabilen</b> araç: sürgü telin boyunu değiştirir.",
        "Tel uzar → direnç artar → ampul sönük.",
        "Işık ayarlı lamba, ses düğmesi, vantilatör hızı.",
        "Reosta enerji <b>üretmez</b>, akımı <b>ayarlar</b>."]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([
        ["Kalın tel daha çok direnç gösterir.", "Kalın tel <b>az</b> direnç gösterir."],
        ["Grafit metal değil, yalıtkandır.", "Grafit <b>iletkendir</b>."],
        ["Saf su iyi iletir.", "Saf su çok zayıf iletir."]]))
    k5 = sert("BÖYLE HATIRLA", "<b>Uzun</b> ve <b>ince</b> tel → <b>çok</b> direnç. <b>Kısa</b> ve <b>kalın</b> tel → <b>az</b> direnç.")
    return ("DİRENÇ VE REOSTA", "FB.6.6.3", "Koridor uzun:<br>zorluk artar", "Koridor geniş:<br>zorluk azalır",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2]


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Test yorumu", "sar", ul(["Yanan: anahtar, folyo, kalem ucu.", "Grafit <b>metal değil</b> ama iletken.", "Yanmazsa önce uçları birbirine değdir: <b>devre sağlam mı?</b>", "Paratoner: iletken, yıldırımı <b>toprağa</b> taşır."]), "hap")
    k2 = kart("Pil deneyi", "mav", TBL(["Pil", "Ampul", "Parlaklık"], [["1", "1", "sönük"], ["2", "1", "parlak"], ["3", "1", "çok parlak"]]) + '<div class="kural">Yalnız <b>pil sayısı</b> değişti</div>')
    k3 = kart("Değişkenleri bul", "pem", TBL(["Soru", "Bağımsız", "Bağımlı", "Kontrol"], [["Ampul sayısı etkiler mi?", "ampul sayısı", "parlaklık", "pil, tel"], ["Tel kalınlığı etkiler mi?", "kalınlık", "parlaklık", "boy, cins, pil, ampul"]]))
    k5 = sert("DİKKAT", "<b>Hipotez</b> test edilebilen tahmindir. İki şeyi birden değiştirirsen nedeni bilemezsin.")
    return ("DENEY OKUMA", "FB.6.6.1 · FB.6.6.2 · Çözümlü örnekler", "Metal → iletken<br>iletken → hep metal değil", "Fazla pil<br>ampulü bozar", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


def e2():
    sek = '<svg viewBox="0 0 360 150" style="width:100%;max-height:46mm"><g stroke="#ffb066" stroke-linecap="round"><path d="M20 25H120" stroke-width="4"/><path d="M20 60H220" stroke-width="4"/><path d="M20 98H120" stroke-width="13"/><path d="M20 135H120" stroke-width="4"/></g><g font-size="16" fill="#f5f2e7"><text x="235" y="30">K kısa ince</text><text x="235" y="65">L uzun ince</text><text x="235" y="103">M kısa kalın</text><text x="235" y="140">N kısa ince</text></g></svg>'
    k1 = kart("Aynı cins dört tel", "sar", sek, "hap")
    k2 = kart("Karşılaştır", "mav", TBL(None, [["K - L", "L büyük (uzun)"], ["M - N", "N büyük (ince)"], ["K - N", "eşit"], ["En büyük", "<b>L</b>"]]) + '<div class="kural">Birim: <b>ohm (Ω)</b></div>')
    k3 = kart("Reosta zinciri", "pem", ul(["Tel kısalır → direnç <b>azalır</b>", "Akım <b>artar</b> → ampul <b>parlaklaşır</b>", "Tel uzarsa hepsi <b>tersine</b> döner."]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["L ile M karşılaştırılıp uzunluk incelenir.", "İki şey değişti; K ile L seçilmeli."], ["Reosta ışığı aniden söndürür.", "Yavaş yavaş kısar."]]))
    k5 = sert("BÖYLE HATIRLA", "Uzun ve ince pipetle ayran içmek zordur: <b>uzun + ince = çok direnç</b>.")
    return ("DİRENÇ SORULARI", "FB.6.6.3 · Çözümlü örnekler", "Tek fark<br>ara", "Yalıtkanın direnci<br>çok büyük", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR += [e1, e2]
