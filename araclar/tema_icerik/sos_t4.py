"""Sos 6 · 4. Tema · Yaşayan Demokrasimiz · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "sos-tema4.pdf"
UST = "SOSYAL BİLGİLER · 6. SINIF · 4. TEMA · YAŞAYAN DEMOKRASİMİZ"
AYAK = "Sos 6 · Yaşayan Demokrasimiz"
BASLIK = "Sos 6 · Yaşayan Demokrasimiz · Ders Notu"
KONU = "Sos 4. Tema"


def s1():
    k1 = kart("Karara etki edenler", "sar", TBL(None, [
        ["<b>Kamuoyu</b>", "toplumun ortak düşüncesi"], ["<b>Medya</b>", "duyurur, kamuoyu oluşturur"],
        ["<b>STK</b>", "dernek, vakıf, sendika: kampanya, öneri"], ["<b>Siyasi parti</b>", "iktidar uygular, muhalefet denetler"],
        ["<b>Hukuk</b>", "her karar Anayasa ve kanuna uygun"], ["<b>Vatandaş</b>", "oy, dilekçe, CİMER"]]), "hap")
    k2 = kart("Zincir", "mav", ul(["Sorun ortaya çıkar", "Medya duyurur", "Kamuoyu oluşur", "STK ve vatandaş talep eder", "Yönetim <b>hukuka uygun</b> karar alır"]))
    k3 = kart("Hak ve ödev", "pem", TBL(["Temel", "Siyasi", "Ödev"], [
        ["yaşama", "seçme-seçilme", "vergi"], ["eğitim", "parti kurma", "vatan hizmeti"], ["düşünce özgürlüğü", "dilekçe", "kanunlara uyma"], ["konut dokunulmazlığı", "kamu hizmetine girme", "kamu malını koruma"]]))
    k4 = kart("Bil", "tur", ul(["<b>YSK</b>: seçimlerin yönetim ve denetimi.", "<b>18 yaş</b>: oy kullanma ve milletvekili seçilme.",
        "23 Nisan 1920: TBMM → <b>millî egemenlik</b>.", "Sorumluluk yoksa düzen bozulur: vergi yoksa hizmet aksar."]))
    k5 = sert("BÖYLE HATIRLA", "Hakkımı kullanırken <b>başkasının hakkına</b> saygı gösteririm.")
    return ("KARAR, HAK, SORUMLULUK", "SB.6.4.1 · SB.6.4.2", "Anayasa =<br>temel kanun", "Medya haberini<br>doğrula",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Dijital hizmetler", "sar", TBL(None, [
        ["e-Devlet", "belge, başvuru"], ["e-Nabız", "sağlık kayıtları"], ["e-Okul · EBA", "not, devamsızlık · ders içeriği"], ["CİMER", "istek, şikâyet, öneri"]]), "hap")
    k2 = kart("Dijital riskler", "mav", TBL(["Risk", "Korunma"], [
        ["Siber zorbalık", "yanıt verme, kanıt sakla, bildir"], ["Kişisel veri", "güçlü şifre, paylaşma"], ["Yanlış bilgi", "3 kaynaktan doğrula"], ["Bağımlılık", "ekran süresini sınırla"]]))
    k3 = kart("Dilekçe", "pem", ul(["Sağ üstte <b>tarih</b>.", "Ortada <b>kurumun adı</b>.", "Konu ve açıklama.",
        "“<b>Gereğini saygılarımla arz ederim.</b>”", "Ad-soyad, imza, adres."]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([
        ["Vergi bir haktır.", "Vergi bir ödevdir."], ["İnternetteki her bilgi doğrudur.", "Kaynağı doğrula."], ["Dilekçe hakkı temel haktır.", "Siyasi haklar bölümündedir."]]))
    k5 = sert("DİJİTAL VATANDAŞ", "Teknolojiyi <b>bilinçli, güvenli, saygılı ve sorumlu</b> kullanır.")
    return ("DİJİTAL VATANDAŞLIK", "SB.6.4.3 · Performans: dilekçe", "Şifre<br>kişiseldir", "Kişisel Verilerin<br>Korunması Kanunu",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2]
