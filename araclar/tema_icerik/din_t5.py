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


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Dilimizdeki izler", "sar", TBL(None, [["İnşallah", "Allah dilerse"], ["Maşallah", "ne güzel, Allah'ın dilediği gibi"], ["Hayırlı olsun", "iyilik getirsin"], ["Allah rahmet eylesin", "vefat eden için"]]), "hap")
    k2 = kart("İbadet mi, gelenek mi?", "mav", TBL(["İbadet", "Gelenek"], [["oruç", "mahya"], ["zekât", "diş kirası"], ["namaz", "aşure"]]) + '<div class="kural">İbadet <b>emirdir</b>, gelenek <b>kültürdür</b></div>')
    k3 = kart("Sınıflandır", "pem", TBL(["Örnek", "Alan"], [["Bebeğin kulağına ezan", "gelenek"], ["Mesnevî", "edebiyat"], ["Segâh Tekbir (Itrî)", "musiki"], ["Yunus'un bestelenmiş ilahisi", "edebiyat <b>ve</b> musiki"]]))
    k5 = sert("BÖYLE HATIRLA", "Gelenek <b>yaşanır</b>, edebiyat <b>yazılır</b>, musiki <b>söylenir</b>.")
    return ("İZLERİ AYIR", "DKAB.6.5.1 · Örnekler", "Aşure kabı<br>boş dönmez", "Yaşatan<br>sensin", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


def e2():
    k1 = kart("Şair kartları", "sar", TBL(None, [["Ahmed Yesevî", "12. yy, Türkistan"], ["Mevlânâ", "13. yy, Konya, Şebiarus 17 Aralık"], ["Hacı Bektaş Velî", "13. yy, “İncinsen de incitme”"], ["Yunus Emre", "13-14. yy, sade Türkçe"], ["Süleyman Çelebi", "Bursa, Mevlid 1409"]]), "hap")
    k2 = kart("Şiir türü: kime sesleniyor?", "mav", TBL(None, [["Allah'ın birliği", "tevhit"], ["Allah'a yakarış", "münacat"], ["Peygamber'e övgü", "na't"]]))
    k3 = kart("Musiki", "pem", ul(["<b>Makam:</b> ezginin izlediği yol.", "Sabah ezanı çoğunlukla <b>sabâ</b>, akşam <b>segâh</b>.", "Ney: “Dinle neyden”, <b>özlemin</b> sesi."]))
    k4 = kart("Dizeden değere", "tur", ul(["Kime sesleniyor?", "Benden ne istiyor?", "Hangi <b>değeri</b> anlatıyor?"]))
    k5 = sert("BÖYLE HATIRLA", "Yesevî <b>Türkistan'da</b> yaktı, Mevlânâ, Hacı Bektaş ve Yunus <b>Anadolu'da</b> büyüttü.")
    return ("ŞİİR VE SES", "DKAB.6.5.1 · Edebiyat ve musiki", "Söz + beste<br>= ilahi", "Mesnevî<br>Mevlânâ'nın", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR += [e1, e2]
