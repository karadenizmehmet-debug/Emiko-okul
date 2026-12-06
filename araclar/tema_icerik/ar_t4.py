"""Arapça 6 · 4. Tema · Bu Hafta Hava Nasıl? · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir
from tema_icerik._ar import EK_CSS, ar, kural

CIKTI = "ar-tema4.pdf"
UST = "ARAPÇA · 6. SINIF · 4. TEMA · BU HAFTA HAVA NASIL?"
AYAK = "Arapça 6 · Bu Hafta Hava Nasıl?"
BASLIK = "Arapça 6 · Bu Hafta Hava Nasıl? · Ders Notu"
KONU = "Arapça 4. Tema"


def s1():
    k1 = kart("Hava durumu", "sar", TBL(["Arapça", "Türkçe"], [
        [ar("الْجَوُّ"), "hava"], [ar("حَارٌّ"), "sıcak"], [ar("بَارِدٌ"), "soğuk"], [ar("مُعْتَدِلٌ"), "ılık, ılıman"],
        [ar("مُشْمِسٌ"), "güneşli"], [ar("غَائِمٌ"), "bulutlu"], [ar("مُمْطِرٌ"), "yağmurlu"], [ar("مُثْلِجٌ"), "karlı"]]), "hap")
    k2 = kart("Zaman", "mav", TBL(None, [
        [ar("الْيَوْمَ"), "bugün"], [ar("غَدًا"), "yarın"], [ar("نَهَارًا"), "gündüz"], [ar("لَيْلًا"), "gece, geceleyin"],
        [ar("الْأُسْبُوعُ"), "hafta"], [ar("هَذَا الْأُسْبُوعَ"), "bu hafta"]]))
    k3 = kart("Cümleler", "pem", TBL(None, [
        [ar("كَيْفَ الْجَوُّ الْيَوْمَ؟"), "Bugün hava nasıl?"], [ar("الْجَوُّ حَارٌّ وَمُشْمِسٌ."), "Hava sıcak ve güneşli."],
        [ar("غَدًا الْجَوُّ مُمْطِرٌ."), "Yarın hava yağmurlu."], [ar("الْجَوُّ بَارِدٌ لَيْلًا."), "Gece hava soğuk."]]))
    k4 = kart("Kökler", "tur", ul([
        f'{ar("شَمْسٌ")} güneş → {ar("مُشْمِسٌ")} güneşli', f'{ar("مَطَرٌ")} yağmur → {ar("مُمْطِرٌ")} yağmurlu',
        f'{ar("ثَلْجٌ")} kar → {ar("مُثْلِجٌ")} karlı']))
    k5 = sert("BÖYLE HATIRLA", f'Hava sorusu: {ar("كَيْفَ الْجَوُّ؟")} Cevap: {ar("الْجَوُّ")} + durum. {ar("الْيَوْمَ")} = bugün, {ar("غَدًا")} = yarın.')
    return ("HAVA NASIL?", ar("كَيْفَ الْجَوُّ هَذَا الْأُسْبُوعَ؟"), "Bugün, yarın<br>gece, gündüz", "Hava =<br>الْجَوُّ",
            [satir("k12", k1, k2), satir("k21", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Kıyafetler ve eşyalar", "sar", TBL(["Arapça", "Türkçe"], [
        [ar("قَمِيصٌ"), "gömlek"], [ar("بِنْطَالٌ"), "pantolon"], [ar("تَنُّورَةٌ"), "etek"], [ar("مِعْطَفٌ"), "palto, mont"],
        [ar("جَوْرَبٌ"), "çorap"], [ar("حِذَاءٌ"), "ayakkabı"], [ar("قُبَّعَةٌ"), "şapka, bere"], [ar("وِشَاحٌ"), "şal, atkı"],
        [ar("مِظَلَّةٌ"), "şemsiye"]]), "hap")
    k2 = kart("Havaya göre", "mav", TBL(["Hava", "Ne yaparım?"], [
        [ar("الْجَوُّ بَارِدٌ."), ar("أَلْبَسُ الْمِعْطَفَ وَالْوِشَاحَ.")], [ar("الْجَوُّ مُمْطِرٌ."), ar("آخُذُ الْمِظَلَّةَ.")],
        [ar("الْجَوُّ حَارٌّ."), ar("أَلْبَسُ الْقُبَّعَةَ.")], [ar("الْجَوُّ مُثْلِجٌ."), ar("أَلْبَسُ الْقُبَّعَةَ وَالْجَوْرَبَ.")]]) +
        kural(f'{ar("أَلْبَسُ")} giyerim · {ar("آخُذُ")} alırım'))
    k3 = kart("Dikkat", "pem", ul([
        f'Fiilden sonra kelime <b>üstün (a)</b> alır: {ar("الْمِعْطَفُ")} → {ar("أَلْبَسُ الْمِعْطَفَ")}.',
        f'Şemsiye giyilmez, alınır: {ar("آخُذُ الْمِظَلَّةَ.")}']))
    k4 = sert("SINAV İPUCU", f'Önce havayı oku, sonra eşyayı seç: yağmur → {ar("مِظَلَّةٌ")}, soğuk → {ar("مِعْطَفٌ")} {ar("وِشَاحٌ")}.')
    return ("NE GİYİYORUM?", ar("أَلْبَسُ الْمِعْطَفَ"), "Giyerim =<br>أَلْبَسُ", "Alırım =<br>آخُذُ",
            [satir("k12", k1, k2), satir("k21", k3, k4)])


def s3():
    k1 = kart("Renkler", "sar", TBL(["", "Eril", "Dişil"], [
        ["kırmızı", ar("أَحْمَرُ"), ar("حَمْرَاءُ")], ["mavi", ar("أَزْرَقُ"), ar("زَرْقَاءُ")], ["yeşil", ar("أَخْضَرُ"), ar("خَضْرَاءُ")],
        ["sarı", ar("أَصْفَرُ"), ar("صَفْرَاءُ")], ["beyaz", ar("أَبْيَضُ"), ar("بَيْضَاءُ")], ["siyah", ar("أَسْوَدُ"), ar("سَوْدَاءُ")],
        ["turuncu", ar("بُرْتُقَالِيٌّ"), ar("بُرْتُقَالِيَّةٌ")], ["kahverengi", ar("بُنِّيٌّ"), ar("بُنِّيَّةٌ")]]), "hap")
    k2 = kart("Renk soruları", "mav", TBL(None, [
        [ar("مَا لَوْنُ الْقَمِيصِ؟"), "Gömleğin rengi ne?"], [ar("لَوْنُهُ أَبْيَضُ."), "Rengi beyaz."],
        [ar("أَيُّ لَوْنٍ تُحِبُّ؟"), "Hangi rengi seversin?"], [ar("أُحِبُّ اللَّوْنَ الْأَزْرَقَ."), "Mavi rengi severim."],
        [ar("عِنْدِي قُبَّعَةٌ حَمْرَاءُ."), "Kırmızı bir şapkam var."]]))
    k3 = kart("Tuzağa düşme", "tur", tuzak([
        (f'Kırmızı etek: {ar("تَنُّورَةٌ أَحْمَرُ")}', f'Etek dişil: {ar("تَنُّورَةٌ حَمْرَاءُ")}'),
        (f'Dişil renk: {ar("أَحْمَرَةٌ")}', f'Kalıp {ar("فَعْلَاءُ")}: {ar("حَمْرَاءُ")}')]))
    k4 = sert("BÖYLE HATIRLA", f'Eril renk {ar("أَفْعَلُ")} (başında {ar("أَ")}), dişil renk {ar("فَعْلَاءُ")} (sonunda {ar("ـَاءُ")}). Renk eşyaya uyar.')
    return ("RENKLER", ar("مَا لَوْنُهُ؟"), "Rengi ne?<br>لَوْنٌ", "Renk eşyaya<br>uyar",
            [satir("k12", k1, k2), satir("k21", k3, k4)])


SAYFALAR = [s1, s2, s3]
