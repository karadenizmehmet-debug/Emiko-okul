"""Türkçe 6 · 6. Tema · Lider Ruhlar · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "tr-tema5.pdf"
UST = "TÜRKÇE · 6. SINIF · 6. TEMA · LİDER RUHLAR"
AYAK = "Türkçe 6 · Lider Ruhlar"
BASLIK = "Türkçe 6 · Lider Ruhlar · Ders Notu"
KONU = "Türkçe 6. Tema"


def s1():
    k1 = kart("Değerlendirme · eleştiri", "sar", ul(["<b>Değerlendirme</b>: ölçütlere göre olumlu-olumsuz yönler, yargı.", "<b>Eleştiri</b>: gerekçe ve kanıta dayalı inceleme.",
        "Yapıcı eleştiri: <b>olumlu yön → eksik + gerekçe → öneri</b>."]), "hap")
    k2 = kart("Nesnel · öznel", "mav", TBL(["Nesnel", "Öznel"], [["kanıtlanabilir", "kişisel görüş"], ["“Kitap 120 sayfa.”", "“Kitap çok sürükleyici.”"],
        ["sayı, tarih, yer", "bence, güzel, harika, sıkıcı"]]))
    k3 = kart("Probleme çözüm", "pem", ul(["Problemi belirle → nedenini bul →", "çözüm yolları üret → en uygununu seç → <b>gerekçelendir</b>.",
        "Girişimci: sorunu fırsata çevirir.", "<b>Ahilik</b>: dürüstlük, kalite, paylaşma = meslek ahlakı."]))
    k4 = kart("Olumsuzluk · benzerlik", "tur", TBL(["Olumsuzluk", "Benzerlik"], [["değil, asla, yok", "gibi, sanki, âdeta"], ["maalesef, ne yazık ki", "aynı, benzer şekilde"],
        ["-sız, -ma, -maz", "-mış gibi, -msı"]]))
    k5 = sert("BÜYÜK HARF", "Cümle başı, kişi, yer, kurum, eser adları büyük. <b>Gün, ay, ders adları</b> cümle içinde küçük (belirli tarih hariç).")
    return ("LİDER RUHLAR", "T.O.6.24-26 · T.Y.6.13 · 6.15 · 6.16 · 6.21", "Liderlik: vizyon, azim,<br>sorumluluk, empati", "“Berbat!”<br>eleştiri değildir",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1]
