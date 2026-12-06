"""Arapça 6 · 2. Tema · Haydi Okula! · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir
from tema_icerik._ar import EK_CSS, ar, kural

CIKTI = "ar-tema2.pdf"
UST = "ARAPÇA · 6. SINIF · 2. TEMA · HAYDİ OKULA!"
AYAK = "Arapça 6 · Haydi Okula!"
BASLIK = "Arapça 6 · Haydi Okula! · Ders Notu"
KONU = "Arapça 2. Tema"


def s1():
    k1 = kart("Okulun bölümleri", "sar", TBL(["Arapça", "Türkçe"], [
        [ar("مَدْرَسَةٌ"), "okul"], [ar("فَصْلٌ"), "sınıf (derslik)"], [ar("مَكْتَبَةٌ"), "kütüphane"],
        [ar("مَقْصَفٌ"), "kantin"], [ar("سَاحَةٌ"), "okul bahçesi"], [ar("مُخْتَبَرٌ"), "laboratuvar"],
        [ar("مَلْعَبٌ"), "spor sahası"], [ar("مَسْجِدٌ"), "mescit"], [ar("غُرْفَةُ الْمُدِيرِ"), "müdür odası"]]), "hap")
    k2 = kart("Orada ne yaparız?", "mav", TBL(None, [
        [ar("نَدْرُسُ فِي الْفَصْلِ."), "Sınıfta ders çalışırız."], [ar("نَقْرَأُ فِي الْمَكْتَبَةِ."), "Kütüphanede okuruz."],
        [ar("نَأْكُلُ فِي الْمَقْصَفِ."), "Kantinde yeriz."], [ar("نَلْعَبُ فِي السَّاحَةِ."), "Bahçede oynarız."],
        [ar("نُصَلِّي فِي الْمَسْجِدِ."), "Mescitte namaz kılarız."]]) + kural(f'“Biz” = fiilin başında {ar("نَـ")}'))
    k3 = kart("Okulumu tanıtıyorum", "pem", TBL(None, [
        [ar("هَذِهِ مَدْرَسَتِي."), "Bu benim okulum."], [ar("فِي مَدْرَسَتِي مَكْتَبَةٌ."), "Okulumda kütüphane var."],
        [ar("أَيْنَ الْمُعَلِّمُ؟"), "Öğretmen nerede?"], [ar("الْمُعَلِّمُ فِي الْفَصْلِ."), "Öğretmen sınıfta."]]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([
        ("Medrese ile مَدْرَسَةٌ ilgisizdir.", f'Türkçe “medrese” {ar("مَدْرَسَةٌ")} kelimesinden gelir.'),
        (f'{ar("فِي")} sonrası kelime ötre (u) alır.', f'Esre (i) alır: {ar("فِي الْفَصْلِ")}.')]))
    k5 = sert("BÖYLE HATIRLA", f'Başı {ar("مَـ")} olan kelimelerin çoğu bir <b>yer</b> bildirir: {ar("مَدْرَسَةٌ")} {ar("مَكْتَبَةٌ")} {ar("مَلْعَبٌ")}.')
    return ("HAYDİ OKULA!", ar("هَيَّا إِلَى الْمَدْرَسَةِ"), "Okulumu<br>gezdiriyorum", "Nerede?<br>أَيْنَ",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Okul eşyaları", "sar", TBL(["Eril (هَذَا)", "Dişil (هَذِهِ)"], [
        [f'{ar("قَلَمٌ")} kalem', f'{ar("حَقِيبَةٌ")} çanta'], [f'{ar("كِتَابٌ")} kitap', f'{ar("مِسْطَرَةٌ")} cetvel'],
        [f'{ar("دَفْتَرٌ")} defter', f'{ar("مِمْحَاةٌ")} silgi'], [f'{ar("كُرْسِيٌّ")} sandalye', f'{ar("مِبْرَاةٌ")} kalemtıraş'],
        [f'{ar("بَابٌ")} kapı', f'{ar("سَبُّورَةٌ")} tahta'], [f'{ar("حَاسُوبٌ")} bilgisayar', f'{ar("طَاوِلَةٌ")} masa, sıra']]), "hap")
    k2 = kart("Bu ne? Benim…", "mav", TBL(None, [
        [ar("مَا هَذَا؟"), "Bu ne? (eril)"], [ar("هَذَا كِتَابِي."), "Bu benim kitabım."],
        [ar("مَا هَذِهِ؟"), "Bu ne? (dişil)"], [ar("هَذِهِ حَقِيبَتِي."), "Bu benim çantam."],
        [ar("عِنْدِي قَلَمٌ."), "Kalemim var."]]) + kural(f'{ar("ة")} → {ar("ت")}: {ar("حَقِيبَةٌ")} → {ar("حَقِيبَتِي")}'))
    k3 = kart("Yer ve yön", "pem", TBL(["Kelime", "Anlam", "Örnek"], [
        [ar("فِي"), "içinde", ar("الْكِتَابُ فِي الْحَقِيبَةِ.")], [ar("عَلَى"), "üzerinde", ar("الْقَلَمُ عَلَى الطَّاوِلَةِ.")],
        [ar("تَحْتَ"), "altında", ar("الْحَقِيبَةُ تَحْتَ الطَّاوِلَةِ.")], [ar("فَوْقَ"), "üstünde", ar("السَّاعَةُ فَوْقَ السَّبُّورَةِ.")],
        [ar("أَمَامَ"), "önünde", ar("الْمُعَلِّمُ أَمَامَ السَّبُّورَةِ.")], [ar("خَلْفَ"), "arkasında", ar("الْكُرْسِيُّ خَلْفَ الطَّاوِلَةِ.")],
        [ar("بِجَانِبِ"), "yanında", ar("الْمِمْحَاةُ بِجَانِبِ الْقَلَمِ.")], [ar("بَيْنَ"), "arasında", ar("الْكُرَةُ بَيْنَ الطَّاوِلَةِ وَالْحَقِيبَةِ.")]]))
    k4 = kart("عَلَى mı, فَوْقَ mu?", "tur", ul([
        f'{ar("عَلَى")}: eşya yüzeye <b>değer</b>. {ar("الْكِتَابُ عَلَى الطَّاوِلَةِ.")}',
        f'{ar("فَوْقَ")}: eşya <b>yukarıda</b>, arada boşluk var. {ar("الْمِصْبَاحُ فَوْقَ الطَّاوِلَةِ.")}',
        "Yer-yön kelimesinden sonra gelen kelime <b>esre (i)</b> alır."]))
    k5 = sert("SINAV İPUCU", f'Sorulan eşya dişilse {ar("هَذِهِ")}, erilse {ar("هَذَا")}. Yanlış: {ar("هَذَا حَقِيبَتِي.")} Doğru: {ar("هَذِهِ حَقِيبَتِي.")}')
    return ("EŞYALARIM NEREDE?", ar("أَيْنَ الْقَلَمُ؟"), "Bu ne?<br>مَا هَذَا؟", "Yer-yön<br>+ esre",
            [satir("k12", k1, k2), satir("k21", k3, k4), satir("k1", k5)])


def s3():
    k1 = kart("Sıra sayıları", "sar", TBL(["", "Eril", "Dişil"], [
        ["1.", ar("الْأَوَّلُ"), ar("الْأُولَى")], ["2.", ar("الثَّانِي"), ar("الثَّانِيَةُ")], ["3.", ar("الثَّالِثُ"), ar("الثَّالِثَةُ")],
        ["4.", ar("الرَّابِعُ"), ar("الرَّابِعَةُ")], ["5.", ar("الْخَامِسُ"), ar("الْخَامِسَةُ")], ["6.", ar("السَّادِسُ"), ar("السَّادِسَةُ")],
        ["7.", ar("السَّابِعُ"), ar("السَّابِعَةُ")], ["8.", ar("الثَّامِنُ"), ar("الثَّامِنَةُ")], ["9.", ar("التَّاسِعُ"), ar("التَّاسِعَةُ")],
        ["10.", ar("الْعَاشِرُ"), ar("الْعَاشِرَةُ")]]), "hap")
    k2 = kart("Kat ve ders saati", "mav", TBL(None, [
        [ar("الطَّابَقُ الْأَوَّلُ"), "birinci kat (eril)"], [ar("الْحِصَّةُ الْأُولَى"), "birinci ders (dişil)"],
        [ar("الطَّابَقُ الْأَرْضِيُّ"), "zemin kat"], [ar("أَنَا فِي الصَّفِّ السَّادِسِ."), "Ben 6. sınıftayım."],
        [ar("الْمَكْتَبَةُ فِي الطَّابَقِ الثَّانِي."), "Kütüphane 2. kattadır."]]))
    k3 = kart("Tuzağa düşme", "tur", tuzak([
        (f'Birinci kat: {ar("الطَّابَقُ الْأُولَى")}', f'{ar("طَابَقٌ")} eril → {ar("الطَّابَقُ الْأَوَّلُ")}'),
        (f'“Birinci”nin dişili {ar("الْأَوَّلَةُ")}', f'Düzensiz: {ar("الْأُولَى")}'),
        (f'{ar("صَفٌّ")} ile {ar("فَصْلٌ")} aynı', f'{ar("صَفٌّ")} sınıf düzeyi (6. sınıf), {ar("فَصْلٌ")} derslik.')]))
    k4 = kart("Okulumu anlatıyorum", "pem", ul([
        ar("هَذِهِ مَدْرَسَتِي."), ar("فِي مَدْرَسَتِي مَكْتَبَةٌ وَمَسْجِدٌ."),
        ar("الْمَكْتَبَةُ فِي الطَّابَقِ الثَّانِي."), ar("أَنَا فِي الصَّفِّ السَّادِسِ.")]))
    k5 = sert("BÖYLE HATIRLA", f'Dişil sıra sayısı = sona {ar("ـَةُ")}. Tek istisna: {ar("الْأَوَّلُ")} → {ar("الْأُولَى")}.')
    return ("KAÇINCI?", ar("الْأَوَّلُ، الثَّانِي، الثَّالِثُ"), "Kat ve<br>ders saati", "Eril / dişil<br>uyumu",
            [satir("k12", k1, k2), satir("k21", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2, s3]
