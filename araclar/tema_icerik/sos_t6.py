"""Sos 6 · 6. Tema · Teknoloji ve Sosyal Bilimler · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "sos-tema6.pdf"
UST = "SOSYAL BİLGİLER · 6. SINIF · 6. TEMA · TEKNOLOJİ VE SOSYAL BİLİMLER"
AYAK = "Sos 6 · Teknoloji ve Sosyal Bilimler"
BASLIK = "Sos 6 · Teknoloji ve Sosyal Bilimler · Ders Notu"
KONU = "Sos 6. Tema"


def s1():
    k1 = kart("Kültürel etkileşim", "sar", ul(["Toplumların birbirinden yemek, dil, müzik, bilgi öğrenmesi.",
        "Ulaşım-iletişim gelişir → mesafe kısalır → <b>etkileşim hızlanır</b>.", "Yeni değil: <b>İpek Yolu</b> ile binlerce yıldır var."]), "hap")
    k2 = kart("Zaman çizgisi", "mav", TBL(None, [["Kervan, ulak", "haftalar"], ["Matbaa", "kitaplar çoğaldı"], ["Tren, telgraf", "günler, dakikalar"],
        ["Uçak, TV", "saatler, milyonlar"], ["İnternet", "saniyeler"]]))
    k3 = kart("Fikrî mülkiyet", "pem", TBL(["Tür", "Neyi korur?"], [["<b>Telif</b>", "eser: kitap, şarkı, film, fotoğraf, yazılım"],
        ["<b>Patent</b>", "yeni buluş"], ["<b>Marka</b>", "isim, logo"], ["<b>Tescil</b>", "resmî kayıt"]]))
    k4 = kart("Bil", "tur", ul(["Başvuru: <b>Türk Patent ve Marka Kurumu</b> (Sanayi ve Teknoloji Bakanlığı).",
        "Bilgiyi <b>3 kaynakla</b> doğrula, kaynağını yaz.", "İnternetteki içeriklerin de sahibi var."]))
    k5 = sert("BÖYLE HATIRLA", "<b>Eser → telif</b>, <b>buluş → patent</b>, <b>logo → marka</b>.")
    return ("TEKNOLOJİ VE KÜLTÜR", "SB.6.6.1 · SB.6.6.2", "Döner dünyada,<br>pizza bizde", "Kopyalamak<br>emeğe saygısızlık",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1]


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Alışveriş iki yönlü", "sar", TBL(["Bizden dünyaya", "Dünyadan bize"], [["yoğurt, baklava, döner", "pizza, suşi"], ["lale", "domates, patates, mısır"], ["kahvehane kültürü", "sinema, opera"]]), "hap")
    k2 = kart("Çay mı, tea mi?", "mav", ul(["Çayın anavatanı <b>Çin</b>.", "Karadan gelen: <b>çay</b>", "Denizden gelen: <b>tea, thé, tee</b>", "Yollar <b>sözcük</b> de taşır."]))
    k3 = kart("Yararı", "pem", ul(["Yeni bilgi, tat, teknoloji", "Ön yargı azalır", "Kültürümüzü tanıtırız"]))
    k4 = kart("Riski", "tur", ul(["Yerel yemek ve oyunlar unutulabilir", "Gereksiz yabancı sözcük", "Yanlış bilgi hızla yayılır"]))
    k5 = sert("DENGE", "Başka kültürü tanı, <b>kendi kültürünü yaşat</b>: ninenin tarifini videoya çek.")
    return ("KÜLTÜR YOLCULUĞU", "SB.6.6.1 · Örnekler", "İpek Yolu:<br>mal + fikir", "Hız arttı,<br>etkileşim arttı", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def e2():
    k1 = kart("Akıllı saatte dört hak", "sar", TBL(None, [["Yeni nabız sistemi", "<b>patent</b>"], ["Ad ve logo", "<b>marka</b>"], ["Dış görünüş", "<b>tasarım</b>"], ["Yazılım, müzik", "<b>telif</b>"]]), "hap")
    k2 = kart("Buluştan patente", "mav", ul(["1) Çiz, dene", "2) Benzerini araştır", "3) TÜRKPATENT'e başvur", "4) İnceleme", "5) Belge"]))
    k3 = kart("Ödevde kaynak", "pem", tuzak([["Kopyala, adını yaz.", "İntihaldir. Kendi cümlenle yaz, kaynağı belirt."], ["Kaynak gösterirsem filmi paylaşırım.", "Tamamı için izin gerekir."]]))
    k4 = kart("Korsan kime zarar?", "tur", ul(["<b>Yazar</b> emeğini alamaz", "<b>Yayınevi</b> küçülür", "<b>Devlet</b> vergi alamaz", "<b>Okur</b> yeni eser bulamaz"]))
    k5 = sert("DİKKAT", "Buluşunu başvurmadan <b>herkese açıklama</b>: patent için <b>yeni</b> olmalı.")
    return ("EMEĞİN HAKKI", "SB.6.6.2 · Çözümlü örnekler", "Telif<br>kendiliğinden doğar", "Patent<br>başvuru ister", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR += [e1, e2]
