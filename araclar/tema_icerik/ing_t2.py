"""İngilizce 6 · 2. Tema · Classroom Life · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "ing-tema2.pdf"
UST = "İNGİLİZCE · 6. SINIF · 2. TEMA · CLASSROOM LIFE"
AYAK = "İngilizce 6 · Classroom Life"
BASLIK = "İngilizce 6 · Classroom Life · Ders Notu"
KONU = "İngilizce 2. Tema"


def s1():
    k1 = kart("Study routines (V1)", "sar", TBL(["English", "Türkçe"], [
        ["<b>review</b> my notes", "gözden geçirmek"], ["<b>revise</b> for a test", "sınava tekrar"], ["<b>practise</b>", "pratik yapmak"],
        ["<b>focus</b> on", "odaklanmak"], ["<b>repeat</b> · <b>remember</b>", "tekrar et · hatırla"], ["<b>search</b> · <b>research</b>", "ara · araştırma"],
        ["<b>rest</b> · <b>recycle</b>", "dinlen · geri dönüştür"], ["<b>habit</b> · <b>regular</b>", "alışkanlık · düzenli"]]), "hap")
    k2 = kart("Learning activities", "mav", TBL(None, [
        ["work in <b>pairs / groups</b>", "ikili / grup"], ["read <b>aloud / silently</b>", "sesli / sessiz"], ["<b>share</b> · <b>sort</b>", "paylaş · sınıflandır"],
        ["<b>mark</b> · <b>count</b>", "puanla · say"], ["<b>in turns</b> · together", "sırayla · birlikte"], ["<b>creative</b> · <b>effective</b>", "yaratıcı · etkili"]]))
    k3 = kart("Classroom talk", "pem", ul(["“I got <b>full marks</b>!” → tam puan", "“Do we <b>have to</b> discuss in pairs?”", "“I <b>need some help with</b> vocabulary!”"]))
    k4 = kart("Routine words", "tur", ul(["<b>firstly</b> · ilk olarak", "<b>normally</b> · normalde", "<b>before / after</b> school", "<b>peer</b> · akran"]))
    k5 = sert("YANLIŞ BİLİNEN", "<b>practise</b> fiil, <b>practice</b> isim (İngiliz yazımı). <b>read silently</b> = sessiz, <b>aloud</b> = sesli.")
    return ("STUDY & ACTIVITIES", "Kelime · Ders çalışma rutinleri ve sınıf etkinlikleri", "Review<br>before a test", "In turns<br>= sırayla",
            [satir("k2", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Cardinal 100-500", "sar", TBL(None, [
        ["105", "one hundred <b>and</b> five"], ["250", "two hundred <b>and</b> fifty"], ["318", "three hundred <b>and</b> eighteen"],
        ["479", "four hundred <b>and</b> seventy-nine"], ["500", "five hundred"]]), "hap")
    k2 = kart("Ordinal 1-50", "mav", TBL(None, [
        ["1st 2nd 3rd", "<b>first · second · third</b>"], ["5th 9th 12th", "<b>fifth · ninth · twelfth</b>"], ["11th 12th 13th", "-th (istisna!)"],
        ["20th 30th 40th", "twent<b>ieth</b> · thirt<b>ieth</b> · fort<b>ieth</b>"], ["21st 32nd 43rd", "twenty-<b>first</b> · thirty-<b>second</b> · forty-<b>third</b>"]]))
    k3 = kart("Kullanım", "pem", ul(["Republic Day is on the <b>twenty-ninth</b> of October.", "She came <b>first</b> in the race.", "Our school has got <b>three hundred and twelve</b> students."]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["two hundreds", "two hundred"], ["twelveth · fiveth · nineth", "twelfth · fifth · ninth"], ["eleventst", "eleventh"]]))
    k5 = sert("BÖYLE HATIRLA", "Son rakam <b>1-2-3</b> → <b>st-nd-rd</b>; ama <b>11-12-13</b> → hep <b>th</b>. Hundred çoğul olmaz.")
    return ("NUMBERS", "Kelime · 100-500 ve 1st-50th", "and<br>after hundred", "11-12-13<br>= th",
            [satir("k2", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s3():
    k1 = kart("Present continuous (G1)", "sar", TBL(["Özne", "+", "−", "?"], [
        ["I", "I <b>am</b> review<b>ing</b>", "I'm not", "Am I…?"], ["He/She/It", "She <b>is</b> mark<b>ing</b>", "isn't", "Is she…?"],
        ["You/We/They", "They <b>are</b> work<b>ing</b>", "aren't", "Are they…?"]]) +
        '<div class="kural">now · right now · at the moment · today · Look! · Listen!</div>', "hap")
    k2 = kart("-ing kuralları", "mav", TBL(None, [["+ing", "reading, focusing"], ["-e düşer", "sharing, revising"], ["ikizlenir", "sitting, swimming, running"]]))
    k3 = kart("Simple present vs continuous", "pem", TBL(["Rutin (every day)", "Şimdi (now / today)"], [
        ["I <b>brush</b> my teeth every morning,", "but today I <b>am brushing</b> them after breakfast."],
        ["He normally <b>studies</b> in his room,", "but now he <b>is studying</b> in the library."]]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["I am review my notes.", "I am reviewing."], ["She is marks.", "She is marking."]]))
    k5 = sert("SINAV İPUCU", "Önce <b>zaman ifadesini</b> bul: every / usually / normally → simple present · now / today / Look! → present continuous.")
    return ("NOW OR EVERY DAY?", "Dil bilgisi · Present continuous ve simple present", "am / is / are<br>+ ing", "Zaman ifadesi<br>= ipucu",
            [satir("k12", k1, k2), satir("k21", k3, k4), satir("k1", k5)])


def s4():
    k1 = kart("Question tags", "sar", '<div class="kural">Olumlu → olumsuz tag · Olumsuz → olumlu tag</div>' + TBL(None, [
        ["She <b>is</b> marking,", "<b>isn't she?</b>"], ["They study every day,", "<b>don't they?</b>"], ["He reviews his notes,", "<b>doesn't he?</b>"],
        ["She <b>doesn't</b> read aloud,", "<b>does she?</b>"], ["I'm sitting here,", "<b>aren't I?</b>"]]), "hap")
    k2 = kart("Possessive adjectives", "mav", TBL(None, [["I → <b>my</b>", "you → <b>your</b>"], ["he → <b>his</b>", "she → <b>her</b>"], ["it → <b>its</b>", "we → <b>our</b>"], ["they → <b>their</b>", ""]]))
    k3 = kart("How often + word order", "pem", ul(["<b>How often do you</b> review your notes?", "I <b>usually</b> review them before a test.",
        "Zarf <b>ana fiilden önce</b>: He <b>normally</b> brushes…", "am/is/are'dan <b>sonra</b>: She is <b>always</b> on time."]))
    k4 = kart("Okuma · yazma", "tur", ul(["R2: tür + konu (diary, e-mail, poster)", "R3: who / what / when + ayrıntı", "W3: modeli değiştirerek yaz", "W4: diary entry · now + usually"]))
    k5 = sert("BÖYLE HATIRLA", "Tag = <b>yardımcı fiil + zamir</b>, tersine çevrilir. <b>it's</b> = it is, <b>its</b> = onun.")
    return ("TAGS & MORE", "Dil bilgisi · Question tags, possessives, how often · R2 R3 W3 W4", "…, isn't she?", "my your his<br>her our their",
            [satir("k12", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2, s3, s4]
