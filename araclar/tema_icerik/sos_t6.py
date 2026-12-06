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
