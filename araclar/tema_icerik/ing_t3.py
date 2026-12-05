"""İngilizce 6 · 3. Tema · Personal Life · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "ing-tema3.pdf"
UST = "İNGİLİZCE · 6. SINIF · 3. TEMA · PERSONAL LIFE"
AYAK = "İngilizce 6 · Personal Life"
BASLIK = "İngilizce 6 · Personal Life · Ders Notu"
KONU = "İngilizce 3. Tema"


def s1():
    k1 = kart("Body parts (V1)", "sar", TBL(None, [["<b>back</b>", "sırt"], ["<b>leg</b> · <b>knee</b>", "bacak · diz"], ["<b>ankle</b>", "ayak bileği"],
        ["<b>heart</b>", "kalp"], ["<b>stomach</b>", "mide, karın"], ["<b>skin</b>", "cilt"]]), "hap")
    k2 = kart("Appearance", "mav", TBL(None, [["Height", "tall · short · medium height"], ["Build", "slim · thin · well-built"],
        ["Hair", "long/short · straight/curly/wavy · blonde/dark"], ["Face", "freckles · glasses · beard"]]) +
        '<div class="kural">Saç: <b>uzunluk → şekil → renk</b> · long curly black hair</div>')
    k3 = kart("look · seem", "pem", ul(["She <b>looks</b> happy. (+ sıfat)", "She <b>looks like</b> her mum. (+ isim)", "He <b>seems</b> tired.", "lovely · attractive · physical"]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["black long curly hair", "long curly black hair"], ["ankle = omuz", "ankle = ayak bileği"]]))
    k5 = sert("SORU AYRIMI", "<b>What does she look like?</b> → görünüş · <b>What is she like?</b> → kişilik.")
    return ("BODY & LOOKS", "Kelime · Vücut bölümleri ve dış görünüş", "Look like<br>= benzemek", "uzun → şekil<br>→ renk",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Clothes & accessories", "sar", TBL(["Clothes", "", "Accessories", ""], [
        ["<b>swimsuit</b>", "mayo", "<b>necklace</b>", "kolye"], ["<b>tights</b>", "külotlu çorap", "<b>bracelet</b>", "bilezik"],
        ["<b>trainers</b>", "spor ayakkabı", "<b>chain</b>", "zincir"], ["<b>kit</b>", "forma", "<b>jewellery</b>", "takı"],
        ["<b>pocket</b>", "cep", "<b>wallet / purse</b>", "cüzdan"]]), "hap")
    k2 = kart("Personality", "mav", TBL(["+", "−"], [["caring · helpful · patient", "lazy · rude"], ["polite · clever · brilliant", "crazy · weak"],
        ["organised · tidy · focused", "serious (nötr)"], ["social · independent", "simple (nötr)"]]))
    k3 = kart("Social language", "pem", ul(["<b>Keep your cool!</b> → sakin ol", "<b>full of beans</b> → enerji dolu", "<b>smarty pants</b> → ukala (şaka)"]))
    k4 = kart("Hep çoğul", "tur", ul(["trainers · tights · jeans · glasses", "My trainers <b>are</b> new."]))
    k5 = sert("ÖRNEK", "My best friend is <b>helpful</b> and <b>patient</b>. She is never <b>rude</b>. Her desk is always <b>tidy</b>.")
    return ("CLOTHES & CHARACTER", "Kelime · Kıyafet, takı ve kişilik", "What is<br>she like?", "trainers<br>= çoğul",
            [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def s3():
    k1 = kart("have got / has got", "sar", TBL(["", "+", "−", "?"], [
        ["I/You/We/They", "<b>have got</b> ('ve got)", "<b>haven't got</b>", "<b>Have</b> you got…? Yes, I have."],
        ["He/She/It", "<b>has got</b> ('s got)", "<b>hasn't got</b>", "<b>Has</b> she got…? No, she hasn't."]]), "hap")
    k2 = kart("Whose?", "mav", TBL(None, [["<b>Whose</b> wallet is this?", "It's Ali<b>'s</b>. / It's <b>his</b>."], ["<b>Whose</b> trainers are these?", "They're Ece<b>'s</b>. / <b>hers</b>."]]) +
        '<div class="kural">mine · yours · his · hers · ours · theirs</div>')
    k3 = kart("Tuzağa düşme", "tur", tuzak([["She have got long hair.", "She has got long hair."], ["Who's bag is this?", "Whose bag is this?"],
        ["Yes, I have got.", "Yes, I have."]]))
    k4 = kart("Örnek", "pem", ul(["She <b>has got</b> a lovely necklace.", "I <b>have got</b> a new swimsuit.", "<b>Has</b> your dad <b>got</b> a beard?"]))
    k5 = sert("BÖYLE HATIRLA", "<b>He / she / it → has</b>, diğerleri <b>have</b>. Whose = kimin, who's = who is.")
    return ("HAVE GOT · WHOSE", "Dil bilgisi · Sahiplik", "has got<br>he she it", "Whose<br>= kimin",
            [satir("k12", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def s4():
    k1 = kart("Comparatives & superlatives", "sar", TBL(["Sıfat", "+ than", "the …"], [
        ["tall", "tall<b>er</b>", "the tall<b>est</b>"], ["nice", "nice<b>r</b>", "the nice<b>st</b>"], ["big", "bi<b>gg</b>er", "the bi<b>gg</b>est"],
        ["lazy", "laz<b>ier</b>", "the laz<b>iest</b>"], ["patient", "<b>more</b> patient", "<b>the most</b> patient"],
        ["good · bad", "<b>better · worse</b>", "<b>the best · the worst</b>"]]), "hap")
    k2 = kart("Örnek", "mav", ul(["She is <b>taller than</b> her sister.", "She is <b>the tallest</b> person in the room.", "Ece is <b>more patient than</b> me.", "This is <b>the best</b> day!"]))
    k3 = kart("Tuzağa düşme", "pem", tuzak([["more taller", "taller"], ["gooder", "better"], ["the bigest", "the biggest"]]))
    k4 = kart("Okuma · yazma", "tur", ul(["R2: personal profile → konu: görünüş, kıyafet, kişilik", "R3: True/False → metinde yazanı seç",
        "W4: profil: has got + kıyafet + 2 sıfat + than + the …est"]))
    k5 = sert("SINAV İPUCU", "<b>than</b> görürsen comparative, <b>the</b> + in the class / in the world görürsen superlative.")
    return ("COMPARE!", "Dil bilgisi · Karşılaştırma ve en üstünlük · R2 R3 W3 W4", "-er than", "the -est",
            [satir("k12", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2, s3, s4]
