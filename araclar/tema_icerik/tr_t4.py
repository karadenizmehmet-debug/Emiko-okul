"""Türkçe 6 · 5. Tema · Bilim ve Teknoloji · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "tr-tema4.pdf"
UST = "TÜRKÇE · 6. SINIF · 5. TEMA · BİLİM VE TEKNOLOJİ"
AYAK = "Türkçe 6 · Bilim ve Teknoloji"
BASLIK = "Türkçe 6 · Bilim ve Teknoloji · Ders Notu"
KONU = "Türkçe 5. Tema"


def s1():
    k1 = kart("Hikâye unsurları", "sar", TBL(None, [["<b>Olay</b>", "ne oldu?"], ["<b>Kişiler</b>", "kim? (başkişi)"], ["<b>Yer</b>", "nerede?"],
        ["<b>Zaman</b>", "ne zaman?"], ["<b>Anlatıcı</b>", "1. kişi (ben) · 3. kişi (o)"]]), "hap")
    k2 = kart("Metnin bölümleri", "mav", TBL(None, [["Giriş (serim)", "kişi, yer, zaman tanıtılır"], ["Gelişme (düğüm)", "sorun çıkar, merak artar"], ["Sonuç (çözüm)", "sorun çözülür"]]))
    k3 = kart("Söz sanatları", "pem", TBL(["Sanat", "Örnek"], [["<b>Benzetme</b>", "yıldız <b>gibi</b> parlak göz"], ["<b>Kişileştirme</b>", "bilgisayar <b>yoruldu</b>"],
        ["<b>Konuşturma</b>", "telefon “Şarjım bitti!” <b>dedi</b>"], ["<b>Abartma</b>", "<b>bin yıl</b> bekledim"]]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Anlatıcı = yazar.", "Anlatıcı hikâyeyi anlatan sestir."], ["Konuşturmada kişileştirme yok.", "Konuşmak insana özgü; ikisi birlikte."]]))
    k5 = sert("BÖYLE HATIRLA", "<b>gibi</b> → benzetme · <b>insan gibi davranır</b> → kişileştirme · <b>konuşur</b> → konuşturma · <b>aşırı</b> → abartma.")
    return ("HİKÂYE VE SÖZ SANATLARI", "T.O.6.14 · T.O.6.20 · T.K.6.11", "Tahmin:<br>başlık + görsel", "Başkişi =<br>olayın merkezi",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Açık · örtük", "sar", TBL(["Açık", "Örtük"], [["doğrudan söylenir", "dolaylı söylenir"], ["“Işığı kapat.”", "“Burada ışık hiç sönmez galiba.”"],
        ["yoruma gerek yok", "ipucundan anlam çıkarılır"]]), "hap")
    k2 = kart("Tartışma", "mav", ul(["<b>Görüş</b> → <b>gerekçe</b> → <b>kanıt/örnek</b> → karşı görüşe yanıt → sonuç.", "Söz sırasına uy, karşı görüşe saygı göster.",
        "Alay etmek, bağırmak tartışma değildir."]))
    k3 = kart("Bağlantı ifadeleri", "pem", TBL(None, [["Görüş", "bence, bana göre"], ["Gerekçe", "çünkü, bu nedenle"], ["Karşıtlık", "ancak, öte yandan"], ["Sonuç", "kısacası, sonuç olarak"]]))
    k4 = kart("Bilim insanı gibi", "tur", ul(["Merak et, şüphe duy, gözlem yap, kanıt topla.", "Aziz Sancar · Cahit Arf · Canan Dağdeviren."]))
    k5 = sert("YAZILI İPUCU", "Paragraf sorusunda <b>görüş + çünkü + örneğin + ancak + kısacası</b> kalıbını kullan.")
    return ("AÇIK-ÖRTÜK VE TARTIŞMA", "T.K.6.23 · T.Y.6.14 · T.Y.6.19 · T.Y.6.20", "Sitem =<br>örtük istek", "Gerekçesiz görüş<br>zayıf kalır",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2]


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Köprüdeki Robot", "sar", TBL(None, [["Olay", "kedinin robotla kurtarılması"], ["Kişiler", "Defne (başkişi), kedi"], ["Yer", "dere üstündeki köprü"], ["Zaman", "sonbaharın ilk sabahı"], ["Anlatıcı", "3. kişi"]]), "hap")
    k2 = kart("Bölümleri", "mav", ul(["<b>Giriş:</b> Defne robotuyla yola çıkar.", "<b>Gelişme:</b> kediyi görür, yetişemez.", "<b>Sonuç:</b> robot kediyi kurtarır."]))
    k3 = kart("Anlatıcıyı bul", "pem", ul(["Fiilin ekine bak: uzattı<b>m</b> → 1. kişi.", "uzattı → 3. kişi.", "Tırnak içindeki “ben” <b>kişinin sözüdür</b>, anlatıcıyı göstermez."]))
    k4 = kart("Benzetmenin parçaları", "tur", TBL(None, [["Benzeyen", "bilgisayar"], ["Benzetilen", "kaplumbağa"], ["Yön", "yavaş"], ["Edat", "gibi"]]))
    k5 = sert("DİKKAT", "“Saat beş <b>gibi</b> geldi.” Benzetme <b>yok</b>, yaklaşıklık var.")
    return ("HİKÂYE ÇÖZÜMÜ", "T.O.6.14 · T.O.6.20", "Merak nerede<br>artıyor? Düğüm!", "Defne<br>başkişi", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def e2():
    k1 = kart("Hangi sanat?", "sar", ul(["Konuşuyor mu? → <b>konuşturma</b>", "İnsan gibi mi davranıyor? → <b>kişileştirme</b>", "Bir şeye mi benziyor? → <b>benzetme</b>", "Olamayacak kadar mı büyük? → <b>abartma</b>"]), "hap")
    k2 = kart("Örnekler", "mav", TBL(None, [["Ay saklandı.", "kişileştirme"], ["Ağaç “Kırmayın!” dedi.", "konuşturma"], ["Bir fırın ekmek yerim.", "abartma"], ["Melek gibi uyuyor.", "benzetme"]]))
    k3 = kart("Satır arası", "pem", TBL(["Söz", "Örtük anlam"], [["“Vakit epey geçmiş.”", "kalkmak istiyor"], ["Ali <b>bile</b> çözdü.", "beklemiyorduk"], ["<b>Artık</b> geç kalmıyor.", "eskiden kalıyordu"]]))
    k4 = kart("Tartışma", "tur", ul(["<b>Bence</b> … (görüş)", "<b>Çünkü</b> … (gerekçe)", "<b>Örneğin</b> … (kanıt)", "<b>Ancak</b> … (karşı görüş)"]))
    k5 = sert("KURAL", "<b>Düşünceye</b> cevap ver, kişiye saldırma. “Saçmalıyorsun!” karşı görüş değildir.")
    return ("SANAT VE ÖRTÜK ANLAM", "T.O.6.20 · T.K.6.23 · T.Y.6.14", "bile, artık, yine:<br>gizli anlam", "Gerekçe +<br>örnek", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR += [e1, e2]
