"""Arapça 6 · 3. Tema · Vücudum · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir
from tema_icerik._ar import EK_CSS, ar, kural

CIKTI = "ar-tema3.pdf"
UST = "ARAPÇA · 6. SINIF · 3. TEMA · VÜCUDUM"
AYAK = "Arapça 6 · Vücudum"
BASLIK = "Arapça 6 · Vücudum · Ders Notu"
KONU = "Arapça 3. Tema"


def s1():
    k1 = kart("Organlar", "sar", TBL(["Arapça", "Türkçe"], [
        [ar("رَأْسٌ"), "baş"], [ar("شَعْرٌ"), "saç"], [ar("وَجْهٌ"), "yüz"], [ar("عَيْنٌ"), "göz"], [ar("أُذُنٌ"), "kulak"],
        [ar("أَنْفٌ"), "burun"], [ar("فَمٌ"), "ağız"], [ar("لِسَانٌ"), "dil"], [ar("يَدٌ"), "el"], [ar("إِصْبَعٌ"), "parmak"],
        [ar("رِجْلٌ"), "ayak, bacak"], [ar("بَطْنٌ"), "karın"], [ar("ظَهْرٌ"), "sırt"], [ar("قَلْبٌ"), "kalp"]]), "hap")
    k2 = kart("Bu benim …", "mav", TBL(["Eril (هَذَا)", "Dişil (هَذِهِ)"], [
        [ar("هَذَا رَأْسِي."), ar("هَذِهِ عَيْنِي.")], [ar("هَذَا أَنْفِي."), ar("هَذِهِ أُذُنِي.")],
        [ar("هَذَا وَجْهِي."), ar("هَذِهِ يَدِي.")], [ar("هَذَا فَمِي."), ar("هَذِهِ رِجْلِي.")]]) +
        kural(f'Benim = sona {ar("ـِي")}: {ar("رَأْسٌ")} → {ar("رَأْسِي")}'))
    k3 = kart("Tuzağa düşme", "tur", tuzak([
        (f'Sonu ة olmayan her kelime eril: {ar("هَذَا عَيْنِي.")}', f'Çift organlar dişil: {ar("عَيْنٌ")} {ar("أُذُنٌ")} {ar("يَدٌ")} {ar("رِجْلٌ")} → {ar("هَذِهِ عَيْنِي.")}')]))
    k4 = kart("İki tane", "pem", ul([
        f'{ar("عَيْنَانِ")} iki göz', f'{ar("أُذُنَانِ")} iki kulak', f'{ar("يَدَانِ")} iki el',
        f'Beden eğitiminde: {ar("اِرْفَعْ يَدَكَ!")} Elini kaldır!']))
    k5 = sert("BÖYLE HATIRLA", f'<b>Çift</b> olan organ <b>dişil</b>dir: göz, kulak, el, ayak → {ar("هَذِهِ")}.')
    return ("VÜCUDUM", ar("جِسْمِي"), "Başım, gözüm,<br>elim…", "Çift organ<br>= dişil",
            [satir("k12", k1, k2), satir("k21", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Beş duyu", "sar", TBL(["Duyu", "Organ", "Cümle"], [
        [f'{ar("الْبَصَرُ")} görme', f'{ar("عَيْنٌ")}', f'{ar("أَرَى بِعَيْنِي.")} Gözümle görürüm.'],
        [f'{ar("السَّمْعُ")} işitme', f'{ar("أُذُنٌ")}', f'{ar("أَسْمَعُ بِأُذُنِي.")} Kulağımla işitirim.'],
        [f'{ar("الشَّمُّ")} koklama', f'{ar("أَنْفٌ")}', f'{ar("أَشُمُّ بِأَنْفِي.")} Burnumla koklarım.'],
        [f'{ar("الذَّوْقُ")} tatma', f'{ar("لِسَانٌ")}', f'{ar("أَذُوقُ بِلِسَانِي.")} Dilimle tadarım.'],
        [f'{ar("اللَّمْسُ")} dokunma', f'{ar("يَدٌ")}', f'{ar("أَلْمِسُ بِيَدِي.")} Elimle dokunurum.']]), "hap")
    k2 = kart("Bir yerim ağrıyor", "mav", TBL(None, [
        [ar("مَاذَا بِكَ؟"), "Neyin var?"], [ar("عِنْدِي أَلَمٌ فِي رَأْسِي."), "Başım ağrıyor."],
        [ar("عِنْدِي أَلَمٌ فِي بَطْنِي."), "Karnım ağrıyor."], [ar("عِنْدِي أَلَمٌ فِي أُذُنِي."), "Kulağım ağrıyor."],
        [ar("سَلَامَتُكَ."), "Geçmiş olsun."]]))
    k3 = kart("Dikkat", "pem", ul([
        f'“Ben … yaparım” = fiilin başında {ar("أَ")}: {ar("أَسْمَعُ")} işitirim.',
        f'{ar("بِـ")} = ile: {ar("بِيَدِي")} elimle.',
        f'Dokunma duyusunun asıl organı deri: {ar("جِلْدٌ")}.']))
    k4 = kart("Tuzağa düşme", "tur", tuzak([
        (f'Kulakla tadarız: {ar("أَذُوقُ بِأُذُنِي.")}', f'Dille tadarız: {ar("أَذُوقُ بِلِسَانِي.")}'),
        (f'{ar("رَأْسٌ")} yüz demektir.', f'{ar("رَأْسٌ")} baş, {ar("وَجْهٌ")} yüz.')]))
    k5 = sert("SINAV İPUCU", f'Ağrı sorusunda kalıp sabit: {ar("عِنْدِي أَلَمٌ فِي")} + organ + {ar("ـِي")}.')
    return ("DUYULARIM", ar("الْحَوَاسُّ الْخَمْسُ"), "Görür, işitir,<br>koklarım", "Ağrı =<br>أَلَمٌ",
            [satir("k1", k1), satir("k12", k2, k3), satir("k21", k4, k5)])


def s3():
    k1 = kart("Duygular", "sar", TBL(["Türkçe", "Erkek", "Kız"], [
        ["mutlu", ar("سَعِيدٌ"), ar("سَعِيدَةٌ")], ["üzgün", ar("حَزِينٌ"), ar("حَزِينَةٌ")], ["kızgın", ar("غَاضِبٌ"), ar("غَاضِبَةٌ")],
        ["korkmuş", ar("خَائِفٌ"), ar("خَائِفَةٌ")], ["yorgun", ar("مُتْعَبٌ"), ar("مُتْعَبَةٌ")], ["hasta", ar("مَرِيضٌ"), ar("مَرِيضَةٌ")],
        ["aç", ar("جَائِعٌ"), ar("جَائِعَةٌ")]]), "hap")
    k2 = kart("Nasılsın?", "mav", TBL(None, [
        [ar("كَيْفَ حَالُكَ؟"), "Nasılsın? (erkeğe)"], [ar("كَيْفَ حَالُكِ؟"), "Nasılsın? (kıza)"],
        [ar("أَنَا سَعِيدٌ."), "Ben mutluyum. (erkek)"], [ar("أَنَا سَعِيدَةٌ."), "Ben mutluyum. (kız)"],
        [ar("هُوَ مُتْعَبٌ."), "O yorgun. (erkek)"], [ar("هِيَ مُتْعَبَةٌ."), "O yorgun. (kız)"],
        [ar("أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ."), "İyiyim, Allah'a hamdolsun."]]))
    k3 = kart("Tuzağa düşme", "tur", tuzak([
        (f'Ayşe: {ar("أَنَا سَعِيدٌ.")}', f'Kız konuşur: {ar("أَنَا سَعِيدَةٌ.")}'),
        (f'Kıza da {ar("كَيْفَ حَالُكَ؟")}', f'Kıza: {ar("كَيْفَ حَالُكِ؟")} (son harf esre)')]))
    k4 = sert("BÖYLE HATIRLA", f'Kız kendini anlatırken duyguya {ar("ـَةٌ")} ekler. Erkeğe {ar("ـكَ")}, kıza {ar("ـكِ")}.')
    return ("DUYGULARIM", ar("كَيْفَ حَالُكَ؟"), "Mutluyum,<br>yorgunum…", "Kız = + ة",
            [satir("k12", k1, k2), satir("k21", k3, k4)])


SAYFALAR = [s1, s2, s3]
