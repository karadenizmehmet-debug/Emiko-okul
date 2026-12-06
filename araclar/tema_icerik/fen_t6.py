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
