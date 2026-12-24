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


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Mesajın yolculuğu", "sar", TBL(None, [["Gönderici", "Kerem"], ["İleti", "Yarın 3'te parktayız"], ["Kanal", "telefon mesajı"], ["Alıcı", "Aslı"], ["Geri bildirim", "Tamam, top getiririm"]]), "hap")
    k2 = kart("Ben dili kalıbı", "mav", ul(["<b>Davranış:</b> Kalemim sorulmadan alınınca", "<b>Duygu:</b> üzülüyorum.", "<b>İstek:</b> Önce sorarsan sevinirim."]) + '<div class="kural">“<b>Ben</b> senin bencil olduğunu…” hâlâ sen dili!</div>')
    k3 = kart("Örnekten yapıya", "pem", TBL(["Örnek", "Yapı"], [["Basılı kitap pil istemez; e-kitap <b>ise</b> şarj edilir.", "karşılaştırma"], ["Her gün okuduğu <b>için</b> dağarcığı gelişti.", "neden-sonuç"], ["Kitap yoktu, <b>bunun için</b> kitaplık kuruldu.", "sorun-çözüm"], ["<b>Önce</b> seç, <b>sonra</b> oku.", "sıralama"], ["Roman, uzun yazı <b>türüdür</b>.", "tanımlama"]]))
    k5 = sert("AYIR", "Yalnız sebep varsa <b>neden-sonuç</b>; istenmeyen durum + yapılan iş varsa <b>sorun-çözüm</b>.")
    return ("ÖRNEKLERLE İLETİŞİM", "T.O.6.13 · T.O.6.15", "Baş sallamak da<br>geri bildirimdir", "Metnin tamamına<br>bak", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


def e2():
    k1 = kart("“İçin”i çöz", "sar", ul(["Yerine <b>amacıyla</b> koy.", "Kazanmak için çalıştı → uyar → <b>amaç</b>.", "Çalıştığı için kazandı → uymaz → <b>neden</b>.", "Amaç henüz olmamıştır, neden yaşanmıştır."]), "hap")
    k2 = kart("Koşul yalnız -sa değil", "mav", TBL(None, [["Güneş çıktı <b>mı</b> kar erir.", "mı"], ["Getirmek <b>üzere</b> al.", "üzere"], ["Çalış<b>madan</b> başaramazsın.", "-madan"], ["Oku<b>dukça</b> anlarsın.", "-dıkça"]]))
    k3 = kart("Özet örneği", "pem", ul(["Metin: arılar çiçeklere konar, toz taşır, elma-kiraz oluşur, dedemin bahçesi…", "Çıkar: <b>örnek adlar, anı</b>.", "Özet: <b>Arılar toz taşıyarak meyve oluşturur; olmasalar besin azalır.</b>"]))
    k4 = kart("Konuşma iskeleti", "tur", ul(["<b>Öncelikle</b> …", "<b>Bunun yanında</b> …", "<b>Ancak</b> …", "<b>Örneğin</b> …", "<b>Sonuç olarak</b> …"]))
    k5 = sert("SINAV İPUCU", "Özette “bence”, örnek ve yeni bilgi <b>olmaz</b>.")
    return ("AMAÇ, KOŞUL, ÖZET", "Çözümlü örnekler", "Ne için? → amaç<br>Niçin oldu? → neden", "Kendi<br>cümlelerinle", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR += [e1, e2]
