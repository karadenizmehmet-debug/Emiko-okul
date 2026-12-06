"""Mat 6 · 4. Tema · Geometrik Nicelikler · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "mat-tema7.pdf"
UST = "MATEMATİK · 6. SINIF · 4. TEMA · GEOMETRİK NİCELİKLER"
AYAK = "Mat 6 · Geometrik Nicelikler"
BASLIK = "Mat 6 · Geometrik Nicelikler · Ders Notu"
KONU = "Mat 4. Tema"


def s1():
    k1 = kart("Alan birimleri", "sar", '<div class="kural">m² →×100→ dm² →×100→ cm² →×100→ mm²</div>' + ul([
        "Büyükten küçüğe <b>×100</b>, küçükten büyüğe <b>÷100</b>.", "1 m² = <b>10 000 cm²</b>.",
        "1 km² = <b>1 000 000 m²</b>.", "Neden 100? 1 dm² = 10 × 10 cm²."]), "hap")
    k2 = kart("Dönüşüm örnekleri", "mav", TBL(None, [
        ["3 m²", "300 dm²"], ["2 m²", "20 000 cm²"], ["4500 cm²", "45 dm²"], ["2,5 km²", "2 500 000 m²"]]))
    k3 = kart("Alan bağıntıları", "pem", '<div class="kural">Paralelkenar = taban × h<br>Üçgen = taban × h ÷ 2</div>' + ul([
        "<b>h</b>: tabana <b>dik</b> uzaklık; eğik kenar değil.", "Kaydırınca taban, h aynı → alan <b>aynı</b>.",
        "Köşegen paralelkenarı iki <b>eş üçgene</b> böler."]))
    k4 = kart("Örnek", "tur", TBL(None, [
        ["taban 9, h 4", "36 cm²"], ["üçgen 10, h 6", "30 cm²"], ["alan 48, taban 8", "h = 6"], ["üçgen alan 20, h 5", "taban 8"]]))
    k5 = sert("TUZAK", "1 m² ≠ 100 cm². <b>1 m² = 10 000 cm²</b>.")
    return ("ALAN", "MAT.6.4.1 · MAT.6.4.2 · MAT.6.4.3", "Birim kare<br>ile ölçülür", "Yükseklik<br>dik çizilir",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Çember", "sar", ul([
        "<b>Merkez</b>: her noktaya eşit uzak.", "<b>Yarıçap</b> r; <b>çap</b> = 2r (en uzun kiriş).",
        "<b>Kiriş</b>: iki noktayı birleştiren doğru parçası.", "<b>Yay</b>: çemberin bir parçası."]), "hap")
    k2 = kart("π ve çevre", "mav", '<div class="kural">π = çevre ÷ çap ≈ 3,14<br>Ç = 2 · π · r</div>' + TBL(None, [
        ["r = 5 (3,14)", "31,4"], ["çap 20 (3)", "60"], ["Ç 36 (3) → r", "6"]]))
    k3 = kart("Merkez açı ve yay", "pem", '<div class="kural">yay = Ç × açı ÷ 360</div>' + TBL(None, [
        ["180°", "1/2"], ["90°", "1/4"], ["120°", "1/3"], ["60°", "1/6"]]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([
        ["Büyük çemberde π büyür.", "π hep aynı."], ["π = çap ÷ çevre.", "π = çevre ÷ çap."]]))
    k5 = sert("BÖYLE HATIRLA", "Tekerlek <b>bir tur</b> = <b>bir çevre</b> yol. Saatte iki sayı arası <b>30°</b>.")
    return ("ÇEMBER", "MAT.6.4.4 · MAT.6.4.5 · MAT.6.4.6", "r = 30 cm tekerlek<br>1 tur ≈ 180 cm", "Tam çember<br>360°",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2]
