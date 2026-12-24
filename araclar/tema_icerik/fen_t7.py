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


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Ağdan bir ip çekersek", "sar", ul(["Küçük balık azalır →", "onu <b>yiyen</b> büyük balık azalır,", "onun <b>yediği</b> su bitkisi çoğalır.", "Çeşit çoksa ekosistem <b>dayanıklıdır</b>."]), "hap")
    k2 = kart("Neden → sonuç", "mav", TBL(None, [["Sulak alan kurutulur", "kuşlar habitatsız"], ["Orman yanar", "erozyon"], ["Fazla tarım ilacı", "arı azalır, meyve azalır"], ["Denize plastik", "kaplumbağa zarar görür"]]))
    k3 = kart("Koruma", "pem", ul(["<b>Yerinde:</b> millî park, av yasağı.", "<b>Başka yerde:</b> üretme istasyonu, tohum gen bankası.", "Caretta kumsalı: gece <b>ışık sınırı</b>."]))
    k4 = kart("Ülkemizden", "tur", TBL(None, [["Manyas Kuş Cenneti", "göçmen kuşlar"], ["Tuz Gölü", "flamingo"], ["Birecik", "kelaynak"], ["Kaçkarlar", "boz ayı, yaban keçisi"]]))
    k5 = sert("BÖYLE HATIRLA", "Biyoçeşitlilik doğanın <b>sigortasıdır</b>.")
    return ("NEDEN VE SONUÇ", "FB.6.7.1 · FB.6.7.2", "Neden önce,<br>sonuç sonra", "Tehditlerin çoğu<br>insan kaynaklı", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def e2():
    k1 = kart("Isınma", "sar", ul(["Önce ısı kaybını azalt: <b>yalıtım</b>.", "Kömür: çok is · doğal gaz: az is ama <b>CO₂ var</b>.", "Güneş, jeotermal: <b>yenilenebilir</b>.", "Sera etkisi gerekli; <b>fazlası</b> sorun."]), "hap")
    k2 = kart("Karbonmonoksit", "mav", ul(["Renksiz, <b>kokusuz</b>, ölümcül.", "Belirti: baş ağrısı, bulantı, uyku hâli.", "Pencereyi aç, <b>dışarı çık</b>, 112'yi ara.", "Baca her yıl temizlenir."]))
    k3 = kart("Örnek proje: damlayan musluk", "pem", TBL(["Adım", "Ne yaptık?"], [["Ölçme", "10 dakikada 50 mL"], ["Hesap", "1 saat 300 mL → 1 gün <b>7,2 L</b> → 30 gün <b>216 L</b>"], ["Çözüm", "conta değişti"], ["Değerlendirme", "yeniden ölçüldü: 0 mL"]]))
    k5 = sert("ÖNERİNİ SINA", "Yapılabilir mi? Ucuz mu? Kalıcı mı? <b>Ölçülebilir mi?</b> Atıkta sıra: azalt → yeniden kullan → geri dönüştür.")
    return ("ISINMA VE PROJE", "FB.6.7.3 · FB.6.7.4", "Delik kovaya su<br>doldurma", "Sayıyla anlat:<br>216 litre", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


SAYFALAR += [e1, e2]
