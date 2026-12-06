"""Mat 6 · 2. Tema · Cebirsel Düşünme · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "mat-tema5.pdf"
UST = "MATEMATİK · 6. SINIF · 2. TEMA · İŞLEMLERLE CEBİRSEL DÜŞÜNME VE DEĞİŞİMLER"
AYAK = "Mat 6 · Cebirsel Düşünme"
BASLIK = "Mat 6 · Cebirsel Düşünme · Ders Notu"
KONU = "Mat 2. Tema"


def s1():
    k1 = kart("Cebirsel ifade", "sar", ul([
        "<b>Değişken:</b> değeri değişebilen, harfle gösterilen nicelik.",
        "<b>Terim:</b> + / − ile ayrılan parça. 3x + 5 → 3x ve 5.",
        "<b>Katsayı:</b> harfin önündeki sayı (x'in katsayısı <b>1</b>).",
        "<b>Sabit terim:</b> harfsiz terim, işaretiyle: 5m − 2 → <b>−2</b>.",
        "4 · a = <b>4a</b>, a · b = <b>ab</b>."]), "hap")
    k2 = kart("Sözelden cebire", "mav", TBL(["Sözel", "Cebirsel"], [
        ["5 fazlası", "x + 5"], ["3 eksiği", "x − 3"], ["4 katı", "4x"], ["yarısı", "x/2"],
        ["3 katının 2 fazlası", "<b>3x + 2</b>"], ["2 fazlasının 3 katı", "<b>3(x + 2)</b>"]]))
    k3 = kart("Değer hesapla", "pem", TBL(["İfade", "Değer", "Sonuç"], [
        ["2x + 1", "x = 4", "9"], ["5a − 3", "a = 2", "7"], ["3(n + 2)", "n = 5", "21"], ["15k + 20", "k = 6", "110"]]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([
        ["x'in katsayısı yoktur.", "Katsayısı 1."], ["3x + 2 ile 3(x + 2) aynıdır.", "Sıra farklı → sonuç farklı."]]))
    k5 = sert("BÖYLE HATIRLA", "Cümlede <b>en son</b> söylenen işlem <b>en son</b> yapılır.")
    return ("HARFLER SAYILARIN YERİNE", "MAT.6.2.1 · Cebirsel ifadeler", "Taksi: 15k + 20<br>15 katsayı", "20 sabit terim",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Örüntünün kuralı", "sar", ul([
        "1) Ardışık terimler arası <b>farkı</b> bul.", "2) Fark = n'nin <b>katsayısı</b>.",
        "3) İlk terime göre <b>düzelt</b> (+ / −).", "4) Başka terimle <b>kontrol et</b>."]), "hap")
    k2 = kart("Örnekler", "mav", TBL(["Örüntü", "Kural", "20. terim"], [
        ["5, 8, 11, 14", "3n + 2", "62"], ["2, 5, 8, 11", "3n − 1", "59"], ["4, 8, 12", "4n", "80"], ["kibrit kare: 4, 7, 10", "3n + 1", "61"]]))
    k3 = kart("Algoritma", "pem", ul([
        "Sıralı, açık adımlar = <b>algoritma</b>.", "Al → ×2 → +5 : <b>2x + 5</b>.",
        "Al → +5 → ×2 : <b>2(x + 5)</b>.", "Tersine çöz: son işlemden geriye git."]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([
        ["Her adım 3 artıyorsa kural n + 3.", "Kural 3n + …"], ["Adımların sırası önemsizdir.", "Sıra sonucu değiştirir."]]))
    k5 = sert("BÖYLE HATIRLA", "<b>Fark katsayı olur</b>, ilk terim düzeltmeyi söyler.")
    return ("ÖRÜNTÜ VE ALGORİTMA", "MAT.6.2.2 · MAT.6.2.3", "Fark 3 →<br>3n", "17'yi veren 2x+5:<br>(17−5)÷2 = 6",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2]
