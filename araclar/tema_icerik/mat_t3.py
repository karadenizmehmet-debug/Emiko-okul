"""Matematik 6 · 5. Tema · İstatistiksel Araştırma Süreci · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "mat-tema3.pdf"
UST = "MATEMATİK · 6. SINIF · 5. TEMA · İSTATİSTİKSEL ARAŞTIRMA SÜRECİ"
AYAK = "Matematik 6 · İstatistiksel Araştırma"
BASLIK = "Matematik 6 · İstatistiksel Araştırma Süreci · Ders Notu"
KONU = "Matematik 5. Tema"


def s1():
    k1 = kart("Araştırma döngüsü", "sar", '<div class="kural">1 Soru → 2 Veri topla → 3 Analiz → 4 Yorumla</div>' + ul([
        "İstatistik sorusu: cevabı <b>kişiden kişiye değişir</b>.", "“Emir kaç yaşında?” ✗ · “Sınıfımız kaç saat uyuyor?” ✓",
        "<b>Betimleme</b>: bir grubu tanımlar.", "<b>Karşılaştırma</b>: iki grubu karşılaştırır."]), "hap")
    k2 = kart("İyi soru ölçütleri", "mav", ul(["Amacı <b>net</b>", "Değişkeni <b>belli</b> (saat, adet…)", "Grubu <b>belli</b> (6. sınıflar)",
        "Veriyle <b>cevaplanabilir</b>", "Cevaplar <b>değişken</b>"]))
    k3 = kart("Veri türleri", "pem", TBL(["Tür", "Örnek"], [
        ["<b>Kategorik</b>", "sevilen meyve, göz rengi, ulaşım"], ["<b>Nicel (kesikli)</b>", "kardeş sayısı, kitap sayısı, gol"],
        ["Etiket", "forma no → ortalaması <b>alınmaz</b>"]]))
    k4 = kart("Veri toplama", "tur", ul(["<b>Anket</b>: soruyu sen sorarsın", "<b>Gözlem / ölçüm</b>: say, ölç",
        "<b>Hazır veri</b>: TÜİK, kütüphane kaydı", "Grup sorudaki grubu <b>temsil</b> etmeli", "Soru <b>yönlendirmemeli</b>"]))
    k5 = sert("TUZAK", "Sadece bilgisayar kulübüne sorup “6. sınıflar çok ekran kullanıyor” demek <b>yanlı</b> sonuçtur.")
    return ("SORU SOR, VERİ TOPLA", "MAT.6.5.1 · Araştırma sorusu ve veri", "Değişen cevap<br>= istatistik", "Grup temsil<br>etmeli!",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Nokta grafiği", "sar", ul([
        "Sayı doğrusuna her veri için <b>bir nokta</b>.", "Aynı değer → noktalar <b>üst üste</b>.",
        "Kardeş sayısı: 0,1,1,2,1,3,2,1,0,1 → 1'in üstünde <b>5 nokta</b>.", "Küçük veride dağılımı bir bakışta gösterir."]), "hap")
    k2 = kart("Kök-yaprak", "mav", TBL(["Kök", "Yaprak"], [["2", "3&nbsp;&nbsp;&nbsp;5&nbsp;&nbsp;&nbsp;8"], ["3", "0&nbsp;&nbsp;&nbsp;2&nbsp;&nbsp;&nbsp;2&nbsp;&nbsp;&nbsp;7"], ["4", "1&nbsp;&nbsp;&nbsp;6"]]) +
        '<div class="kural">Anahtar: 3 | 2 = <b>32</b></div>' + ul(["Kök = <b>onlar</b>, yaprak = <b>birler</b>", "Yapraklar <b>küçükten büyüğe</b>", "Boş kök de yazılır"]))
    k3 = kart("Okuma örneği", "pem", "<p>Tablo: 23, 25, 28, 30, 32, 32, 37, 41, 46.<br>En küçük <b>23</b>, en büyük <b>46</b>, en kalabalık kök <b>3</b> (30'lar).</p>")
    k4 = kart("Tuzağa düşme", "tur", tuzak([["4 | 7 = 74", "4 | 7 = 47 (kök onlar basamağı)"], ["Yaprakları karışık yazmak", "Her satırda sırala"]]))
    k5 = sert("SINAV İPUCU", "Kök-yaprak sorusunda önce <b>anahtarı</b> oku, sonra her satırı tek tek sayıya çevir.")
    return ("GÖRSELLEŞTİR", "Nokta grafiği · Kök-yaprak gösterimi", "Kök | yaprak<br>onlar | birler", "Her nokta<br>bir veri",
            [satir("k2", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s3():
    k1 = kart("Dört özet değer", "sar", TBL(None, [
        ["<b>Aritmetik ortalama</b>", "toplam ÷ veri sayısı"], ["<b>Ortanca</b>", "sırala, <b>ortadaki</b>; çiftse ortadaki ikisinin ortalaması"],
        ["<b>Tepe değer</b>", "en çok <b>tekrar eden</b>"], ["<b>Açıklık</b>", "en büyük − en küçük"]]), "hap")
    k2 = kart("Çözümlü örnek", "mav", "<p>12, 30, 18, 12, 28<br>Sıralı: 12, 12, 18, 28, 30</p>" + TBL(None, [
        ["Ortalama", "100 ÷ 5 = <b>20</b>"], ["Ortanca", "<b>18</b>"], ["Tepe", "<b>12</b>"], ["Açıklık", "30 − 12 = <b>18</b>"]]))
    k3 = kart("Hangi araç?", "pem", TBL(None, [
        ["Kategorik veri", "<b>tepe değer</b>"], ["Uç değer var", "<b>ortanca</b>"], ["Dengeli sayılar", "<b>ortalama</b>"], ["Dağınıklık", "<b>açıklık</b>"]]))
    k4 = kart("Uç değer etkisi", "tur", "<p>Harçlıklar: 20, 25, 25, 30, 400<br>Ortalama <b>100</b> (kimse 100 almıyor!)<br>Ortanca <b>25</b> → daha iyi temsil.</p>")
    k5 = sert("BÖYLE HATIRLA", "<b>Topla-böl</b> ortalama · <b>sırala-ortayı al</b> ortanca · <b>en sık</b> tepe · <b>büyük eksi küçük</b> açıklık.")
    return ("ÖZETLE", "Ortalama · ortanca · tepe değer · açıklık", "Önce<br>sırala!", "Uç değer →<br>ortanca",
            [satir("k12", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def s4():
    k1 = kart("Karşılaştır ve karar ver", "sar", TBL(["", "6/A", "6/B"], [
        ["Veri (dk)", "10,15,20,20,25,30", "0,5,10,30,35,40"], ["Ortalama", "20", "20"], ["Açıklık", "<b>20</b>", "<b>40</b>"]]) +
        "<p>Ortalama aynı ama 6/B <b>daha dağınık</b>: okuma saati artırılabilir.</p>", "hap")
    k2 = kart("Değişebilirlik", "mav", ul(["Veriler arasındaki farklılık = <b>değişebilirlik</b>", "Ortalama tek başına <b>yetmez</b>",
        "Grafik + açıklık yayılmayı gösterir", "Cevap yetersizse adımları <b>yeniden planla</b>"]))
    k3 = kart("İddia avı (MAT.6.5.2)", "pem", TBL(["Sor", "Hata"], [
        ["Kimden toplanmış?", "<b>yanlı grup</b>"], ["Kaç kişi?", "<b>yetersiz veri</b>"], ["Soru nasıl?", "<b>yönlendirici</b>"],
        ["Eksen 0'dan mı?", "<b>yanıltıcı grafik</b>"], ["Hangi özet?", "uç değerde ortalama"]]))
    k4 = kart("Örnek çürütme", "tur", "<p>“Müşterilerin %100'ü memnun!” → yalnız ürünü <b>tekrar alan 8 kişiye</b> sorulmuş: hem yanlı hem az veri. <b>Çürütülür.</b></p>")
    k5 = sert("SINAV İPUCU", "Kabul ya da red yazarken mutlaka <b>istatistiksel gerekçe</b> ver: grup, sayı, soru, grafik, özet değer.")
    return ("YORUMLA, TARTIŞ", "MAT.6.5.1 · MAT.6.5.2 · Karar ve eleştiri", "Ortalama<br>yetmez", "Gerekçe<br>= puan",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2, s3, s4]
