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


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Örnek olay: Mahalleye kütüphane", "sar", TBL(["Kim?", "Ne yaptı?", "Etkisi"], [["Vatandaş", "dilekçe, 850 imza", "isteği duyurdu"], ["Yerel gazete", "haber yaptı", "gündeme taşıdı"], ["STK", "3000 kitap sözü", "çözümü kolaylaştırdı"], ["Siyasi partiler", "mecliste görüş", "seçenekler tartışıldı"], ["Belediye", "kanuna baktı, karar aldı", "uyguladı"]]), "hap")
    k2 = kart("Karıştırma", "mav", ul(["<b>STK:</b> fayda sağlar, yönetime gelmeyi amaçlamaz.", "<b>Siyasi parti:</b> seçim kazanıp yönetmek ister.", "Demokrasi yalnız sandık değil: dilekçe, toplantı, dernek."]))
    k3 = kart("Hak + sorumluluk", "pem", TBL(None, [["Eğitim", "arkadaşını engelleme"], ["İfade", "hakaret etme"], ["Park", "zarar verme"], ["Seçme", "bilgi edin, oy kullan"]]))
    k5 = sert("BÖYLE HATIRLA", "Hakkımın sınırı <b>başkasının hakkıdır</b>. Vergi → bütçe → okul, yol, hastane.")
    return ("KARAR VE HAK", "SB.6.4.1 · SB.6.4.2 · Örnek olay", "5 Aralık 1934<br>kadına seçilme hakkı", "KDV de<br>vergidir", [satir("k1", k1), satir("k2", k2, k3), satir("k1", k5)])


def e2():
    k1 = kart("Paylaşmadan önce", "sar", ul(["<b>DUR:</b> hemen paylaşma.", "<b>DÜŞÜN:</b> birini üzer mi?", "<b>SOR:</b> izni var mı?", "Dijital ayak izi <b>silinmeyebilir</b>."]), "hap")
    k2 = kart("Tuzak mesaj işaretleri", "mav", ul(["Katılmadığın çekiliş", "“10 dakika içinde” acelesi", "Bilinmeyen bağlantı", "<b>Şifre, kart</b> istemesi"]))
    k3 = kart("Dilekçe örneği", "pem", '<p style="text-align:right">12.04.2027</p><p style="text-align:center"><b>AKŞEHİR BELEDİYE BAŞKANLIĞINA</b></p><p>Okulumuzun önündeki yaya geçidinin çizgileri silinmiştir. Yeniden boyanmasını istiyorum.</p><p>Gereğini saygılarımla arz ederim.</p><p style="text-align:right">Ad Soyad · İmza</p><p>Adres: …</p>')
    k5 = sert("SINAV İPUCU", "Dilekçe: <b>tarih, kurum, istek, arz ederim, ad soyad, imza, adres</b>. İmzasız dilekçe işleme alınmayabilir.")
    return ("DİJİTAL GÜVENLİK", "SB.6.4.3 · Dilekçe", "Tıklama,<br>büyüğüne göster", "Tek dilekçe,<br>tek konu", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


SAYFALAR += [e1, e2]
