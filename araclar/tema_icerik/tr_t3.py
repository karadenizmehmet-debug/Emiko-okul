"""Türkçe 6 · 4. Tema · İletişim ve Sosyal İlişkiler · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "tr-tema3.pdf"
UST = "TÜRKÇE · 6. SINIF · 4. TEMA · İLETİŞİM VE SOSYAL İLİŞKİLER"
AYAK = "Türkçe 6 · İletişim ve Sosyal İlişkiler"
BASLIK = "Türkçe 6 · İletişim ve Sosyal İlişkiler · Ders Notu"
KONU = "Türkçe 4. Tema"


def s1():
    k1 = kart("İletişim", "sar", ul(["Gönderici → ileti → kanal → alıcı → <b>geri bildirim</b>.", "<b>Etkin dinleme</b>: sözü kesme, göz teması, soru sor.",
        "<b>Empati</b>: kendini karşındakinin yerine koy.", "Engeller: suçlama, alay, emir, ön yargı, gürültü."]), "hap")
    k2 = kart("Sen dili → Ben dili", "mav", TBL(["Sen dili", "Ben dili"], [["Hep geç kalıyorsun!", "Geç kalınca endişeleniyorum."],
        ["Sus artık!", "Sözüm kesilince anlatamıyorum."], ["Ne dağınıksın!", "Oda dağınıkken bir şey bulamıyorum."]]))
    k3 = kart("Metin yapıları", "pem", TBL(["Yapı", "İpucu"], [["Karşılaştırma", "oysa, ise, farklı olarak"], ["Neden-sonuç", "çünkü, bu yüzden"],
        ["Sorun-çözüm", "sorun, önlem, çözüm"], ["Sıralama", "önce, ardından, son olarak"], ["Tanımlama", "... denir, ... demektir"]]))
    k4 = kart("Önemli bilgi", "tur", ul(["Başlık, ara başlık", "Koyu / renkli sözcük", "Görsel, tablo, grafik", "Paragrafın ilk cümlesi"]))
    k5 = sert("BÖYLE HATIRLA", "Suçlama yok, duygu var: <b>“... olunca ... hissediyorum.”</b>")
    return ("İLETİŞİM VE METİN", "T.O.6.13 · T.O.6.15", "Mesajda yüz yok:<br>nazik ve açık yaz", "İpucu sözcük<br>yapıyı ele verir",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Amaç · koşul · neden", "sar", TBL(["İşlev", "Yapılar", "Örnek"], [["<b>Amaç</b>", "-mak için, amacıyla, diye, üzere", "Okumak için gitti."],
        ["<b>Koşul</b>", "-sa/-se, eğer, şayet, -dıkça", "Gelirsen gideriz."], ["<b>Neden</b>", "-dığı için, -dığından", "Yağdığı için ıslandık."]]), "hap")
    k2 = kart("Özet", "mav", ul(["Oku → işaretle → ayıkla → <b>kendi cümlenle</b> yaz → kontrol et.", "Ana fikir ve önemli bilgi kalır.", "Örnek, ayrıntı, <b>yorum</b> çıkar."]))
    k3 = kart("Geçiş ifadeleri", "pem", TBL(None, [["Başlama", "öncelikle, ilk olarak"], ["Ekleme", "ayrıca, bunun yanında"], ["Karşıtlık", "ancak, buna karşın"],
        ["Örnek", "örneğin, mesela"], ["Sonuç", "sonuç olarak, kısacası"]]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["“için” hep amaçtır.", "“-dığı için” nedendir."], ["Özet = kopyala-yapıştır.", "Kendi cümlelerinle."]]))
    k5 = sert("BÖYLE HATIRLA", "<b>Ne için?</b> → amaç · <b>Hangi şartla?</b> → koşul · <b>Niçin oldu?</b> → neden.")
    return ("DİL YAPILARI VE ÖZET", "T.Y.6.12 · T.K.6.24 · T.O.6.22", "Çoklu ortam:<br>yazı+görsel+ses", "Konuşma: giriş,<br>gelişme, sonuç",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2]
