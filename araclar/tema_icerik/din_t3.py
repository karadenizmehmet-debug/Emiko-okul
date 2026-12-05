"""Din Kültürü 6 · 3. Ünite · Ahlaki Davranışlar · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "din-tema3.pdf"
UST = "DİN KÜLTÜRÜ VE AHLAK BİLGİSİ · 6. SINIF · 3. ÜNİTE · AHLAKİ DAVRANIŞLAR"
AYAK = "Din Kültürü 6 · Ahlaki Davranışlar"
BASLIK = "Din Kültürü 6 · Ahlaki Davranışlar · Ders Notu"
KONU = "Din Kültürü 3. Ünite"


def s1():
    k1 = kart("Doğru sözlülük (6.3.1)", "sar", ul(["Söz, düşünce ve davranışın <b>bir</b> olması", "“Allah'a karşı gelmekten sakının ve <b>doğru söz</b> söyleyin.” (Ahzâb 70)",
        "Peygamberimiz: <b>el-Emin</b> (güvenilir)", "Doğruluk iyiliğe, iyilik cennete götürür"]), "hap")
    k2 = kart("Hz. Şuayb", "mav", ul(["<b>Medyen</b> halkı ölçü ve tartıda <b>hile</b> yapıyordu", "Ölçüyü tam yapın, hakkı eksik vermeyin", "Dürüstlük <b>ticarette</b> de gerekir"]))
    k3 = kart("Merhamet (6.3.2)", "pem", ul(["Başkasının acısını hissedip <b>yardım</b> etmek", "Allah: <b>Rahman, Rahim</b> · “Rahmetim her şeyi kuşatmıştır.” (A'râf 156)",
        "Merhamet etmeyene merhamet edilmez", "İnsan · hayvan · doğa"]))
    k4 = kart("Faydaları", "tur", TBL(["Bireysel", "Toplumsal"], [["vicdan rahatlığı", "<b>güven</b>"], ["saygınlık", "dayanışma"], ["iç huzur", "şiddet azalır"]]))
    k5 = sert("ÖRNEK OLAY", "Fazla para üstünü iade etmek → <b>dürüstlük</b>. Soğukta kediye kulübe yapmak → <b>merhamet</b>.")
    return ("DOĞRULUK VE MERHAMET", "DKAB.6.3.1 · DKAB.6.3.2", "el-Emin<br>= güvenilir", "Rahman<br>Rahim",
            [satir("k2", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Adap ve nezaket (6.3.3)", "sar", TBL(["Grup", "Kural"], [["<b>Selamlaşma</b>", "selam ver; selamı daha güzeliyle al (Nisâ 86)"],
        ["<b>İletişim</b>", "sözü kesme · lütfen · teşekkürler · özür dilerim"], ["<b>Sofra</b>", "besmele · sağ el · israf etme · şükür"],
        ["<b>Dijital</b>", "kaba yorum yok · izinsiz paylaşım yok (<b>mahremiyet</b>)"]]), "hap")
    k2 = kart("Vatan sevgisi (6.3.4)", "mav", TBL(None, [["<b>Vatan</b>", "milletin yurdu"], ["<b>Millet</b>", "ortak tarih, dil, kültür"], ["<b>Bayrak</b>", "bağımsızlık sembolü"],
        ["<b>Şehit</b>", "vatan için hayatını kaybeden"], ["<b>Gazi</b>", "savaşıp <b>sağ dönen</b>"]]))
    k3 = kart("Tarihimizden", "pem", ul(["Çanakkale (1915)", "İstiklal Savaşı", "15 Temmuz 2016", "Kıbrıs Türklerinin mücadelesi"]))
    k4 = kart("Nasıl gösteririm?", "tur", ul(["çalışkan ol", "çevreyi, eserleri koru", "bayrağa, şehide saygı", "yerli üretimi destekle"]))
    k5 = sert("TUZAK", "<b>Şehit ≠ gazi.</b> Gazi savaştan <b>sağ</b> döner.")
    return ("ADAP VE VATAN", "DKAB.6.3.3 · DKAB.6.3.4", "Selam · iletişim<br>· sofra", "Şehit ≠<br>gazi",
            [satir("k12", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def s3():
    k1 = kart("1. Kunut duası", "sar", "<p><b>Allâhümme innâ nesteînüke ve nestağfirüke ve nestehdîk. Ve nü'minü bike ve netûbü ileyk. Ve netevekkelü aleyke ve nüsnî aleykel-hayra küllehû neşkürüke ve lâ nekfürük. Ve nahleu ve netrükü men yefcürük.</b></p>"
        "<p>Allah'ım! Senden yardım, bağışlanma ve hidayet isteriz. Sana inanır, tövbe eder, güveniriz. Seni överiz, şükrederiz, nankörlük etmeyiz. Sana karşı geleni bırakırız.</p>", "hap")
    k2 = kart("2. Kunut duası", "mav", "<p><b>Allâhümme iyyâke na'büdü ve leke nusallî ve nescüdü ve ileyke nes'â ve nahfidü nercû rahmeteke ve nahşâ azâbek. İnne azâbeke bil-küffâri mülhık.</b></p>"
        "<p>Allah'ım! Yalnız sana kulluk eder, senin için namaz kılar, secde ederiz. Rahmetini umar, azabından korkarız.</p>")
    k3 = kart("Nerede okunur?", "pem", ul(["Yatsıdan sonra <b>vitir</b> namazı", "<b>3. rekâtta</b>"]))
    k4 = kart("Bize öğrettikleri", "tur", ul(["Allah'tan <b>yardım</b> iste", "Hata yapınca <b>tövbe</b> et", "<b>Şükret</b>, nankör olma", "<b>Ümit</b> ve korku dengesi"]))
    k5 = sert("SINAV İPUCU", "Anlamı özetlerken <b>anlamı değiştirme</b>: yardım · bağışlanma · hidayet · iman · tövbe · tevekkül · şükür · kulluk.")
    return ("KUNUT DUALARI", "DKAB.6.3.5 · Bir dua öğreniyorum", "Vitir<br>3. rekât", "Yardım ·<br>şükür",
            [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2, s3]
