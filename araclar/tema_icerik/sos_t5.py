"""Sos 6 · 5. Tema · Hayatımızdaki Ekonomi · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "sos-tema5.pdf"
UST = "SOSYAL BİLGİLER · 6. SINIF · 5. TEMA · HAYATIMIZDAKİ EKONOMİ"
AYAK = "Sos 6 · Hayatımızdaki Ekonomi"
BASLIK = "Sos 6 · Hayatımızdaki Ekonomi · Ders Notu"
KONU = "Sos 5. Tema"


def s1():
    k1 = kart("Kaynak → faaliyet", "sar", TBL(["Yer", "Kaynak", "Faaliyet"], [
        ["Çukurova", "verimli toprak", "pamuk"], ["Rize", "bol yağış", "çay"], ["Konya", "geniş düzlük", "buğday"], ["Erzurum-Kars", "çayır", "büyükbaş"],
        ["Karadeniz", "deniz", "hamsi"], ["Zonguldak", "taş kömürü", "madencilik"], ["Eskişehir", "bor", "madencilik"], ["Antalya", "deniz, güneş", "turizm"]]), "hap")
    k2 = kart("Kavramlar", "mav", ul(["<b>Ekonomik faaliyet:</b> üretim, dağıtım, tüketim.",
        "<b>Doğal kaynak:</b> toprak, su, orman, maden, iklim.", "<b>Beşerî kaynak:</b> insan gücü, bilgi, teknoloji, sermaye.",
        "Kaynak tek başına yetmez; bilgi ve teknoloji gerekir."]))
    k3 = kart("Meslekler", "pem", ul(["Bal: arıcı → gıda teknikeri → şoför → satıcı.", "Teknoloji bazı meslekleri bitirir (telgrafçı),",
        "yenilerini doğurur: veri analisti, dron pilotu,", "siber güvenlik uzmanı, enerji teknisyeni."]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Zonguldak bor ile ünlü.", "Taş kömürü; bor Eskişehir."], ["Teknoloji doğal kaynaktır.", "Beşerî kaynaktır."]]))
    k5 = sert("BÖYLE HATIRLA", "<b>Kaynak</b> → <b>faaliyet</b> → <b>meslek</b>.")
    return ("KAYNAKLAR VE MESLEKLER", "SB.6.5.1 · SB.6.5.2", "Bor rezervlerinin<br>büyüğü bizde", "2045'ten<br>mektup yaz",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Yatırım · pazarlama", "sar", ul(["<b>Yatırım:</b> kazanç için önceden yapılan harcama.",
        "<b>Pazarlama:</b> ürünü tanıtma, fiyatlama, ulaştırma.", "Fikir → maliyet → risk → pazarlama → <b>rapor</b>."]), "hap")
    k2 = kart("GZFT", "mav", TBL(["", "Olumlu", "Olumsuz"], [["<b>İçeriden</b>", "Güçlü yön", "Zayıf yön"], ["<b>Dışarıdan</b>", "Fırsat", "Tehdit"]]))
    k3 = kart("Kermes örneği", "pem", TBL(None, [["Güçlü", "iyi çizim yapan ekip"], ["Zayıf", "az para"], ["Fırsat", "çevre haftası"], ["Tehdit", "kantinde ucuz ürün"]]))
    k4 = kart("Proje rolleri", "tur", TBL(None, [["Bütçe sorumlusu", "gelir-gider"], ["Malzeme yöneticisi", "hammadde, israf"], ["İnsan kaynakları", "görev dağılımı"], ["Pazarlamacı", "fiyat, tanıtım"]]))
    k5 = sert("BÖYLE HATIRLA", "<b>G-Z içeride</b>, <b>F-T dışarıda</b>.")
    return ("ÜRÜN PROJESİ", "SB.6.5.3", "Risk analizi:<br>GZFT", "Rapor ile<br>sun",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2]


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Yer · kaynak · faaliyet", "sar", TBL(None, [["Giresun, Ordu", "fındık"], ["Malatya", "kayısı"], ["Harran", "GAP suyu, pamuk"], ["Batman", "petrol"], ["Denizli", "dokuma, travertenler"], ["Bursa, İzmit", "otomotiv"], ["Konya", "tahıl, un, makarna"]]), "hap")
    k2 = kart("Üç grup", "mav", TBL(None, [["Tarım", "doğadan elde eder"], ["Sanayi", "ham maddeyi işler"], ["Hizmet", "iş görür: öğretmen, şoför"]]) + '<div class="kural">ova → buğday → fabrika → kamyon</div>')
    k3 = kart("Çiftçilik değişti", "pem", TBL(None, [["Dün", "saban, gökyüzüne bakmak"], ["Bugün", "traktör, hava uygulaması"], ["Yarın", "sensör, dron, sürücüsüz traktör"]]))
    k4 = kart("Meslek seçerken", "tur", ul(["Neyi <b>seviyorum</b>?", "Neyi <b>iyi yapıyorum</b>?", "Toplumun neye <b>ihtiyacı</b> var?"]))
    k5 = sert("BÖYLE HATIRLA", "Kaynak faaliyeti doğurur, bir faaliyet <b>diğerini</b> doğurur. Fazla kullanım kaynağı <b>tüketir</b>.")
    return ("EKONOMİ HARİTASI", "SB.6.5.1 · SB.6.5.2", "Haritaya bak,<br>işi tahmin et", "Meslek kaybolur,<br>değişir, doğar", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def e2():
    k1 = kart("Bez çanta hesabı", "sar", TBL(None, [["Gider (yatırım)", "400 TL"], ["20 çanta × 45 TL", "900 TL gelir"], ["<b>Kâr = gelir − gider</b>", "<b>500 TL</b>"], ["Masraf kaçıncıda çıkar?", "9. çanta (405 TL)"]]), "hap")
    k2 = kart("Pazarlama", "mav", TBL(None, [["Ürün", "ne satıyoruz?"], ["Fiyat", "kaça?"], ["Yer", "nerede?"], ["Tanıtım", "nasıl duyuruyoruz?"]]))
    k3 = kart("GZFT", "pem", TBL(["", "Olumlu", "Olumsuz"], [["<b>İçeriden</b>", "Güçlü: ham madde bedava", "Zayıf: dikişi iki kişi biliyor"], ["<b>Dışarıdan</b>", "Fırsat: velilerin çevre ilgisi", "Tehdit: yağmur yağabilir"]]))
    k5 = sert("TÜKETİCİ OLARAK", "İhtiyacını isteğinden ayır, fiyat karşılaştır, son kullanma tarihine bak, <b>fişini al</b>. GZFT <b>önlem almak</b> için yapılır.")
    return ("KERMES PROJESİ", "SB.6.5.3 · Çözümlü örnek", "Poşete son!", "Kâr ≠ gelir", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


SAYFALAR += [e1, e2]
