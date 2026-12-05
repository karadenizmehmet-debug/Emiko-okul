"""Matematik 6 · Sayılar ve Nicelikler (2) · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "mat-tema4.pdf"
UST = "MATEMATİK · 6. SINIF · 1. TEMA (2. BÖLÜM) · SAYILAR VE NİCELİKLER (2)"
AYAK = "Matematik 6 · Sayılar ve Nicelikler (2)"
BASLIK = "Matematik 6 · Sayılar ve Nicelikler (2) · Ders Notu"
KONU = "Matematik Sayılar ve Nicelikler (2)"


def s1():
    k1 = kart("Basamaklar", "sar", TBL(["Basamak", "Kesir", "Ondalık"], [
        ["onda birler", "1/10", "0,1"], ["yüzde birler", "1/100", "0,01"], ["binde birler", "1/1000", "0,001"]]) +
        '<div class="kural">4,325 = 4 + <b>3/10</b> + <b>2/100</b> + <b>5/1000</b></div>', "hap")
    k2 = kart("Okuma", "mav", ul(["4,325 → dört tam <b>binde</b> üç yüz yirmi beş", "3,12 → üç tam <b>yüzde</b> on iki",
        "0,7 → sıfır tam <b>onda</b> yedi", "Son basamak adı okunuşu belirler."]))
    k3 = kart("Günlük hayat", "pem", TBL(None, [["1 kuruş", "0,01 TL"], ["1 cm", "0,01 m"], ["1 mm", "0,001 m"], ["1 g", "0,001 kg"]]))
    k4 = kart("Karşılaştırma", "tur", tuzak([["0,7 < 0,65 (7 < 65)", "0,70 > 0,65 → sağa 0 ekle, eşitle"], ["0,5 ≠ 0,50", "Sağa eklenen 0 değeri değiştirmez"]]))
    k5 = sert("BÖYLE HATIRLA", "Virgülden sonra <b>ON-YÜZ-BİN</b>: onda birler, yüzde birler, binde birler.")
    return ("ONDALIK GÖSTERİM", "MAT.6.1.5 · Basamak değeri ve çözümleme", "Virgül =<br>tam | parça", "Sağa sıfır<br>değer aynı",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Kesir = bölme", "sar", '<div class="kural">a/b = a ÷ b · 3 pizza 4 kişi → 3/4 = <b>0,75</b></div>' + TBL(None, [
        ["1/2 = 0,5", "1/4 = 0,25"], ["3/5 = 0,6", "7/8 = 0,875"], ["7/20 = 0,35", "9/25 = 0,36"]]), "hap")
    k2 = kart("Devirli ondalık", "mav", ul(["1 ÷ 3 = 0,333… kalan hep 1", "Yazılışı: <b>0,3̅</b> (tekrarın üstüne çizgi)",
        "2/3 = 0,6̅ · 1/6 = 0,16̅ · 5/11 = 0,4̅5̅", "Devirliyi kesre çevirme <b>yok</b>."]))
    k3 = kart("Genelleme", "pem", ul(["Önce <b>sadeleştir</b>.", "Paydayı asal çarpanlara ayır.",
        "Yalnız <b>2 ve 5</b> → <b>sonlu</b>.", "3, 7, 11… varsa → <b>devirli</b>.", "6/15 = 2/5 = 0,4 → sonlu!"]))
    k4 = kart("Örüntüler", "tur", TBL(None, [["a/9", "0,a̅ (1/9=0,1̅)"], ["a/11", "9'un katları: 0,0̅9̅ · 0,1̅8̅"], ["1/2, 1/4, 1/8", "0,5 · 0,25 · 0,125"]]))
    k5 = sert("SINAV İPUCU", "“Sonlu mu devirli mi?” sorusunda bölme yapmadan <b>paydaya bak</b>; gerekçeni <b>asal çarpanlarla</b> yaz.")
    return ("KESİR VE BÖLME", "MAT.6.1.6 · Sonlu ve devirli ondalıklar", "Kesir çizgisi<br>= ÷", "2 ve 5<br>= sonlu",
            [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def s3():
    k1 = kart("Kesirlerle işlemler", "sar", TBL(["İşlem", "Kural", "Örnek"], [
        ["+ / −", "paydaları <b>eşitle</b>", "2/3 + 1/4 = 8/12 + 3/12 = <b>11/12</b>"],
        ["×", "pay×pay, payda×payda", "2/3 × 3/5 = 6/15 = <b>2/5</b>"],
        ["÷", "ikinciyi <b>ters çevir</b>, çarp", "3/4 ÷ 1/8 = 3/4 × 8 = <b>6</b>"],
        ["…'nin kesri", "çarpma", "60'ın 3/4'ü = <b>45</b>"]]), "hap")
    k2 = kart("Ondalıkla işlemler", "mav", TBL(None, [
        ["+ / −", "<b>virgüller alt alta</b>"], ["×", "virgülsüz çarp, toplam ondalık basamak kadar virgül"],
        ["× 10, 100, 1000", "virgül <b>sağa</b> 1, 2, 3"], ["÷ 10, 100, 1000", "virgül <b>sola</b> 1, 2, 3"]]))
    k3 = kart("Örnekler", "pem", ul(["12,5 + 3,75 = <b>16,25</b>", "1,2 × 0,3 = <b>0,36</b>", "3,45 × 100 = <b>345</b>", "52 ÷ 100 = <b>0,52</b>"]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Çarpma hep büyütür.", "20 × 1/2 = 10 küçüldü!"], ["Bölme hep küçültür.", "3 ÷ 1/2 = 6 büyüdü!"]]))
    k5 = sert("STRATEJİ", "Önce <b>tahmin et</b> (18,75 × 2,4 ≈ 19 × 2,5), sonra hesapla, sonucu tahminle <b>kontrol et</b>.")
    return ("DÖRT İŞLEM", "MAT.6.1.7 · Kesir ve ondalık gösterimle işlemler", "Böl =<br>ters çevir, çarp", "Tahmin et,<br>kontrol et",
            [satir("k1", k1), satir("k2", k2, k3), satir("k21", k4, k5)])


def s4():
    k1 = kart("Yüzde = /100", "sar", TBL(["%", "Kesir", "Ondalık"], [
        ["%50", "1/2", "0,5"], ["%25", "1/4", "0,25"], ["%20", "1/5", "0,2"], ["%10", "1/10", "0,1"], ["%75", "3/4", "0,75"], ["%1", "1/100", "0,01"]]), "hap")
    k2 = kart("%1 stratejisi", "mav", '<div class="kural">Önce %1 (÷100), sonra × yüzde</div>' + ul([
        "240'ın %15'i: %1 = 2,4 → × 15 = <b>36</b>", "350'nin %30'u: 3,5 × 30 = <b>105</b>"]))
    k3 = kart("İndirim", "pem", ul(["400 TL, <b>%20</b> indirim → 80 TL düşer → <b>320 TL</b>", "Kısa yol: %80'ini öde: 400 × 0,8",
        "3/5 mi %55 mi? 3/5 = <b>%60</b> → 3/5 büyük"]))
    k4 = kart("Tuzak", "tur", tuzak([["%10 zam + %10 indirim = aynı fiyat", "100 → 110 → <b>99</b>"], ["Kesir ile yüzde doğrudan kıyaslanır", "Önce aynı biçime çevir"]]))
    k5 = sert("BÖYLE HATIRLA", "<b>Yüzde, paydası 100 olan kesirdir.</b> Kesir, ondalık, yüzde: aynı sayının üç kıyafeti.")
    return ("YÜZDE", "MAT.6.1.7 · Yüzde problemleri", "%1'i bul,<br>çarp", "İndirim yeni<br>fiyata!",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s5():
    k1 = kart("Uzunluk birimleri", "sar", TBL(["Birim", "Sembol", "Metreye göre"], [
        ["kilometre", "km", "1 km = 1000 m"], ["hektometre", "hm", "100 m"], ["dekametre", "dam", "10 m"], ["<b>metre</b>", "<b>m</b>", "<b>ölçüt</b>"],
        ["desimetre", "dm", "1 m = 10 dm"], ["santimetre", "cm", "1 m = 100 cm"], ["milimetre", "mm", "1 m = 1000 mm"]]), "hap")
    k2 = kart("Dönüştürme", "mav", '<div class="kural">Büyükten küçüğe <b>çarp</b> · küçükten büyüğe <b>böl</b></div>' + ul([
        "3,5 km = <b>3500 m</b>", "2400 m = <b>2,4 km</b>", "1,25 m = 12,5 dm = 125 cm = <b>1250 mm</b>", "48 cm = <b>0,48 m</b>"]))
    k3 = kart("Uygun birim", "pem", TBL(None, [["karınca", "mm"], ["kalem", "cm"], ["sınıf", "m"], ["şehirler arası", "km"]]))
    k4 = kart("Karşılaştır", "tur", ul(["1200 m mi 1,5 km mi? → 1500 m > 1200 m", "Önce <b>aynı birime</b> çevir!", "Adım ≈ 60-70 cm, karış ≈ 15-20 cm"]))
    k5 = sert("SINAV İPUCU", "Dönüşümler bu temada <b>m-km</b> ve <b>m-dm-cm-mm</b> arasında. Cevaba birimi <b>mutlaka</b> yaz.")
    return ("UZUNLUK ÖLÇME", "MAT.6.1.8 · Standart uzunluk birimleri", "Metre<br>= ölçüt", "Aynı birime<br>çevir",
            [satir("k12", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2, s3, s4, s5]
