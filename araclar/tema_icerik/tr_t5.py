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


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Nesnel mi, öznel mi?", "sar", TBL(None, [["Kahraman on iki yaşındadır.", "nesnel"], ["Cesareti hayran bırakıyor.", "öznel"], ["Kitap 2019'da basıldı.", "nesnel"], ["Kapağı yakışmamış.", "öznel"]]) + '<div class="kural">Nesnel = <b>kontrol edilebilir</b></div>', "hap")
    k2 = kart("Yapıcı eleştiri", "mav", ul(["<b>Bilgi:</b> Oyun 40 dakika sürdü.", "<b>Olumlu:</b> Oyuncular çok doğaldı.", "<b>Eksik + gerekçe:</b> Ses duyulmadı, çünkü mikrofon yoktu.", "<b>Öneri:</b> İki mikrofon konulabilir."]))
    k3 = kart("Davranıştan özelliğe", "pem", TBL(None, [["17. kez denedi", "kararlılık"], ["hedef koydu", "vizyon"], ["arkadaşını dinledi", "empati"], ["hatasını kabul etti", "sorumluluk"]]))
    k4 = kart("Çözüm seç", "tur", ul(["Önce <b>nedeni</b> bul: unutuyorlar mı, kaybediyorlar mı?", "En az <b>üç çözüm</b> yaz.", "Kolaylık, masraf, sonuç: <b>karşılaştır</b>.", "Seçimini <b>çünkü</b> ile açıkla."]))
    k5 = sert("BÖYLE HATIRLA", "Nesnel <b>ölçülür</b>, öznel <b>hissedilir</b>.")
    return ("ELEŞTİRİ VE ÇÖZÜM", "T.O.6.24-26 · T.Y.6.13 · Çözümlü örnekler", "Liderlik unvan<br>değil davranış", "Çıkarımı metinle<br>destekle", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def e2():
    k1 = kart("-ma eki", "sar", ul(["Sakın geç kal<b>ma</b>! → <b>olumsuzluk</b>", "Yüz<b>me</b> kursu → işin <b>adı</b>, olumsuzluk yok.", "Tuz<b>suz</b> çorba → olumsuzluk", "deniz<b>imsi</b> renk → benzerlik"]), "hap")
    k2 = kart("Benzerlik sözleri", "mav", ul(["âdeta, sanki, gibi, aynı şekilde", "-mış gibi: uyuyor<b>muş gibi</b> yaptı", "-msı/-msi: deniz<b>imsi</b>"]))
    k3 = kart("Büyük harf hataları", "pem", TBL(["Yanlış", "Doğru"], [["Türkçe Dersi", "Türkçe dersi"], ["Van gölü", "Van Gölü"], ["geçen Ekim ayında", "geçen ekim ayında"], ["Ayşe Teyze", "Ayşe teyze"], ["23 nisan 1920", "23 Nisan 1920"]]))
    k5 = sert("BÖYLE HATIRLA", "Unvan adla büyük: <b>Doktor Ayşe Hanım</b>. Akrabalık küçük: <b>Ayşe teyze</b>. Ay adı yalnız <b>belirli tarihte</b> büyük.")
    return ("EK VE BÜYÜK HARF", "T.Y.6.21 · Çözümlü örnekler", "Her pazartesi<br>küçük", "Ağrı Dağı'na<br>kesme işareti", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


SAYFALAR += [e1, e2]
