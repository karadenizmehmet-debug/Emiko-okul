"""DKAB 6 · 5. Ünite · Kültürümüzdeki Dinî Motifler · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "din-tema5.pdf"
UST = "DİN KÜLTÜRÜ VE AHLAK BİLGİSİ · 6. SINIF · 5. ÜNİTE · KÜLTÜRÜMÜZDEKİ DİNÎ MOTİFLER"
AYAK = "DKAB 6 · Kültürümüzdeki Dinî Motifler"
BASLIK = "DKAB 6 · Kültürümüzdeki Dinî Motifler · Ders Notu"
KONU = "DKAB 5. Ünite"


def s1():
    k1 = kart("Geleneğimizde", "sar", TBL(None, [["İsim koyma", "kulağa ezan, kamet; ad 3 kez"], ["Mevlit", "doğum, sünnet, asker, vefat"],
        ["Kız isteme", "Allah'ın emri, Peygamber'in kavliyle"], ["Asker uğurlama", "dua, Fatiha"], ["Taziye", "sabır dileme, yemek götürme"]]), "hap")
    k2 = kart("Paylaşma gelenekleri", "mav", TBL(None, [["Mahya", "minareler arası ışıklı yazı (~400 yıl)"], ["Mukabele", "Ramazan'da Kur'an takibi"],
        ["Diş kirası", "iftar misafirine hediye"], ["Zimem defteri", "gizlice borç ödeme"], ["Sadaka taşı", "veren de alan da görünmez"], ["Aşure", "Muharrem'de paylaşılır"]]))
    k3 = kart("Edebiyatımızda", "pem", TBL(None, [["Ahmed Yesevî", "Divan-ı Hikmet"], ["Mevlânâ", "Mesnevî"], ["Hacı Bektaş Velî", "Makâlât"],
        ["Yunus Emre", "ilahiler, sade Türkçe"], ["Süleyman Çelebi", "Mevlid (Vesîletü'n-Necât)"]]))
    k4 = kart("Musikimizde", "tur", TBL(None, [["Ezan", "vakit çağrısı"], ["Kamet", "farza başlarken"], ["İlahi", "bestelenmiş dinî şiir"],
        ["Salavat", "Peygamberimize dua"], ["Tekbir", "bestesi Itrî'nin"]]))
    k5 = sert("ŞİİR TÜRLERİ", "<b>Tevhit</b>: Allah'ın birliği · <b>Münacat</b>: dua · <b>Na't</b>: Peygamber övgüsü · <b>İlahi</b>: bestelenmiş.")
    return ("DİNÎ MOTİFLER", "DKAB.6.5.1", "Din ve kültür<br>birbirini etkiler", "“Gelin tanış olalım”<br>Yunus Emre",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1]
