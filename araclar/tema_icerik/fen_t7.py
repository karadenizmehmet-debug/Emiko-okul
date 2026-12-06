"""Fen 6 · 7. Tema · Sürdürülebilir Yaşam ve Etkileşim · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "fen-tema7.pdf"
UST = "FEN BİLİMLERİ · 6. SINIF · 7. TEMA · SÜRDÜRÜLEBİLİR YAŞAM VE ETKİLEŞİM"
AYAK = "Fen 6 · Sürdürülebilir Yaşam ve Etkileşim"
BASLIK = "Fen 6 · Sürdürülebilir Yaşam · Ders Notu"
KONU = "Fen 7. Tema"


def s1():
    k1 = kart("Kavramlar", "sar", TBL(None, [
        ["<b>Biyoçeşitlilik</b>", "bir bölgedeki canlı türlerinin çeşitliliği"], ["<b>Habitat</b>", "canlının doğal yaşam alanı"],
        ["<b>Ekosistem</b>", "canlılar + cansız çevre"], ["<b>Endemik</b>", "yalnızca bir bölgeye özgü tür"]]), "hap")
    k2 = kart("Neden önemli?", "mav", ul([
        "Besin, ilaç ve hammadde sağlar.", "Bitkiler oksijen üretir; orman ve sulak alan suyu süzer.",
        "Arılar <b>tozlaşma</b> sağlar → meyve.", "Her tür besin ağında bir halka → <b>denge</b>."]))
    k3 = kart("Tehditler", "pem", ul([
        "Habitat kaybı (şehirleşme, kurutulan bataklık).", "Orman yangınları (çoğu <b>insan</b> kaynaklı).",
        "Ormansızlaşma → <b>erozyon</b>.", "Kirlilik, aşırı ve kaçak avlanma, iklim değişikliği."]))
    k4 = kart("Türler", "tur", TBL(None, [
        ["Kelaynak", "Birecik'te koruma"], ["Akdeniz foku", "nesli tehlikede"], ["Caretta caretta", "kumsallar korunur"],
        ["Anadolu parsı", "ülkemizde tükendiği kabul edilir"]]))
    k5 = sert("BÖYLE HATIRLA", "Bir halka kopar → <b>zincir</b> etkilenir. Nesli tükenen tür <b>geri gelmez</b>.")
    return ("BİYOÇEŞİTLİLİK", "FB.6.7.1 · FB.6.7.2", "Türkiye: ~12 bin bitki<br>üçte biri endemik", "11 Kasım<br>Ağaçlandırma Günü",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Isınma yakıtlarının etkileri", "sar", ul([
        "<b>Hava kirliliği</b>: is, kurum, zararlı gazlar.", "<b>Sera etkisi</b>: CO₂ ısıyı tutar → küresel ısınma.",
        "<b>Ormansızlaşma</b>: odun için ağaç kesimi.", "<b>Karbonmonoksit</b>: renksiz, kokusuz, ölümcül."]), "hap")
    k2 = kart("Yakıt karşılaştırma", "mav", TBL(["Yakıt", "Kirlilik"], [
        ["Kömür", "çok fazla"], ["Odun", "çok + orman kaybı"], ["Fuel-oil", "çok"], ["Doğal gaz", "az (yine fosil)"], ["Güneş", "yok denecek kadar az"]]))
    k3 = kart("Çözümler", "pem", ul([
        "Ev <b>yalıtımı</b> → daha az yakıt.", "Kaliteli yakıt, doğru yakma.",
        "Güneş, jeotermal gibi <b>yenilenebilir</b> enerji.", "Baca ve soba bakımı."]))
    k4 = kart("Çözüm projesi", "tur", TBL(None, [
        ["1", "Sorunu gözlemle"], ["2", "Nedenini araştır"], ["3", "Uygulanabilir çözüm öner"], ["4", "Afiş/sunum ile paylaş"]]))
    k5 = sert("SÜRDÜRÜLEBİLİRLİK", "Bugünün ihtiyacını karşılarken <b>yarının</b> kaynaklarını korumak.")
    return ("ISINMA VE ÇEVRE", "FB.6.7.3 · FB.6.7.4", "Yalıtım =<br>az yakıt", "Baca bakımı<br>hayat kurtarır",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2]
