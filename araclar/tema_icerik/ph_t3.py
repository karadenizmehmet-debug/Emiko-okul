"""PH 6 · 3. Ünite · Rehberim Peygamberim · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "ph-tema3.pdf"
UST = "PEYGAMBERİMİZİN HAYATI · 6. SINIF · 3. ÜNİTE · REHBERİM PEYGAMBERİM"
AYAK = "PH 6 · Rehberim Peygamberim"
BASLIK = "PH 6 · Rehberim Peygamberim · Ders Notu"
KONU = "PH 3. Ünite"


def s1():
    k1 = kart("Allah'a bağlılık", "sar", TBL(None, [["<b>İhlas</b>", "Allah rızası için, samimiyetle"], ["<b>Riya</b>", "gösteriş (karşıtı)"],
        ["<b>İhsan</b>", "Allah'ı görüyormuş gibi ibadet"], ["<b>Tevekkül</b>", "tedbir + sonucu Allah'a bırakmak"], ["<b>Amel</b>", "iş, davranış, ibadet"]]), "hap")
    k2 = kart("Örnek olaylar", "mav", ul(["Mağara: “Üzülme, <b>Allah bizimle</b>.” → tevekkül.", "Taif: taşlandı, beddua etmedi, <b>dua</b> etti.",
        "Hira: tefekkür.", "“Önce deveni bağla, sonra tevekkül et.”"]))
    k3 = kart("Namaz", "pem", ul(["“Namaz <b>gözümün nurudur</b>.”", "Savaşta bile nöbetleşe kıldı.", "Son hastalığında destekle cemaate geldi.",
        "Bebek ağlayınca namazı <b>kısa</b> tuttu."]))
    k4 = kart("Şükür · hamd", "tur", TBL(None, [["Sevinç", "şükür secdesi"], ["Üzüntü", "sabır, hamd"], ["Yemek sonrası", "hamd"],
        ["Gece namazı", "“Şükreden bir kul olmayayım mı?”"], ["İyilik görünce", "teşekkür"]]))
    k5 = sert("BÖYLE HATIRLA", "Şükür <b>dil</b> ile (Elhamdülillah), <b>kalp</b> ile (bilmek), <b>davranış</b> ile (israf etmemek).")
    return ("REHBERİM PEYGAMBERİM", "PH.6.3.1 · 6.3.2 · 6.3.3", "İbrâhîm 7: Şükrederseniz<br>artırırım", "İnsana teşekkür etmeyen<br>Allah'a şükretmez",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1]


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Kendine sor", "sar", TBL(None, [["<b>İhlas</b>", "Kimse görmese de yapar mıydım?"], ["<b>İhsan</b>", "En güzeli bu mu?"], ["<b>Tevekkül</b>", "Üzerime düşeni yaptım mı?"]]), "hap")
    k2 = kart("Hicrette tedbir", "mav", ul(["Hz. Ali'yi yatağına bıraktı.", "Ters yöndeki <b>Sevr</b>'e gitti.", "Üç gün bekledi, <b>kılavuz</b> tuttu.", "Sonra: “Üzülme, <b>Allah bizimle</b>.”"]))
    k3 = kart("Tevekkül zinciri", "pem", ul(["Plan yap", "Gayret et", "Dua et", "Sonuca razı ol"]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Çalışmadım ama güveniyorum.", "Bu tembelliktir."], ["Herkes görsün diye yaptım.", "Bu riyadır."]]))
    k5 = sert("BÖYLE HATIRLA", "Önce <b>tedbir</b>, sonra <b>teslimiyet</b>.")
    return ("NİYET VE GAYRET", "PH.6.3.1 · Örnekler", "İşler<br>niyete göredir", "Önce deveni<br>bağla", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def e2():
    k1 = kart("Namazın kattıkları", "sar", TBL(None, [["Vakit", "zaman planı"], ["Abdest", "temizlik"], ["Saf", "eşitlik"], ["Selam", "barış"]]) + '<div class="kural">Günde beş kez <b>nehirde yıkanmak</b> gibi</div>', "hap")
    k2 = kart("Kararlılık", "mav", ul(["“<b>Az da olsa devamlı</b> olanı.”", "Her gün 20 dakika &gt; bir gece 6 saat.", "Kendine <b>gayretli</b>, başkasına <b>anlayışlı</b>."]))
    k3 = kart("Şükrü göster", "pem", TBL(["Nimet", "Davranışım"], [["Sağlık", "kendime iyi bakarım"], ["Yemek", "yiyeceğim kadar alırım"], ["Bilgi", "bilmeyene anlatırım"], ["Zaman", "boşa geçirmem"]]))
    k4 = kart("Şükür · hamd · sabır", "tur", ul(["<b>Şükür:</b> nimete karşılık.", "<b>Hamd:</b> her durumda övgü.", "<b>Sabır:</b> sıkıntıda.", "Ağlamak sabra <b>aykırı değil</b>."]))
    k5 = sert("BÖYLE HATIRLA", "<b>Fark et, söyle, davranışınla göster.</b>")
    return ("NAMAZ VE ŞÜKÜR", "PH.6.3.2 · PH.6.3.3 · Örnekler", "Fâtiha hamd<br>ile başlar", "Sevinçte şükür<br>darlıkta sabır", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR += [e1, e2]
