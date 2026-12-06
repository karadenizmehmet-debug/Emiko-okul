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
