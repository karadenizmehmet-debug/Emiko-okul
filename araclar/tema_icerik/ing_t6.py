"""İngilizce 6 · 6. Tema · Life in the World & Culture · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "ing-tema6.pdf"
UST = "İNGİLİZCE · 6. SINIF · 6. TEMA · WORLD & CULTURE"
AYAK = "İngilizce 6 · Life in the World & Culture"
BASLIK = "İngilizce 6 · Life in the World & Culture · Ders Notu"
KONU = "İngilizce 6. Tema"

def s1():
    k1 = kart("Countries", "sar", TBL(["Country", "Nationality", "Language"], [["Germany", "German", "German"], ["Austria", "Austrian", "German"], ["Belgium", "Belgian", "Dutch, French, German"], ["The Netherlands", "Dutch", "Dutch"], ["Greece · Poland", "Greek · Polish", "Greek · Polish"], ["Denmark · Sweden", "Danish · Swedish", "Danish · Swedish"]]), "hap")
    k2 = kart("Food", "mav", ul(["appetiser → main course → dessert · dish · cuisine · ingredient", "sour · bitter · spicy · crispy · crunchy · homemade · flavourful", "street food · food stalls · pop-up markets · “Enjoy your meal!”"]))
    k3 = kart("Simple past (regular)", "pem", TBL(None, [["visit", "visited"], ["dance", "danced (+d)"], ["study", "studied (y→ied)"], ["play", "played"], ["stop", "stopped"]]) + ul(["Did you visit...? · I didn't visit..."]))
    k4 = kart("Question tags", "tur", TBL(None, [["You tasted it,", "didn't you?"], ["They didn't come,", "did they?"]]))
    k5 = sert("SOCIAL LANGUAGE", "“I had culture shock!” · “We speak the same language!” · “The Topkapı Palace is world famous!”")
    return ("WORLD & CULTURE", "ENG.6.6 · Countries · Food", "Did you visited ✗<br>Did you visit ✓", "29 Oct<br>Republic Day",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1]


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Three patterns", "sar", TBL(None, [["I am <b>from</b> …", "Spain (ülke)"], ["I <b>am</b> …", "Spanish (milliyet)"], ["I <b>speak</b> …", "Spanish (dil)"]]) + '<div class="kural">Hepsi <b>büyük harfle</b> başlar</div>', "hap")
    k2 = kart("Capitals", "mav", TBL(None, [["Türkiye", "Ankara"], ["Germany", "Berlin"], ["England", "London"], ["Italy", "Rome"], ["Greece", "Athens"], ["Poland", "Warsaw"], ["Austria", "Vienna"]]))
    k3 = kart("Reading: E-friends", "pem", '<p>I'+"'"+'m <b>Lena</b>. I'+"'"+'m from Austria. I'+"'"+'m Austrian and I speak German.</p><p>I'+"'"+'m <b>Marco</b>. I'+"'"+'m Italian. I live in Rome. I can speak Italian and English.</p>')
    k4 = kart("Tuzağa düşme", "tur", tuzak([["I am from Italian.", "I am from Italy."], ["She speaks Germany.", "She speaks German."]]))
    k5 = sert("ENDINGS", "<b>-ish</b>: Turkish, Polish · <b>-ian</b>: Italian, Austrian · <b>-ese</b>: Japanese · <b>özel</b>: Greek, Dutch")
    return ("WHERE ARE YOU FROM?", "ENG.6.6 · Reading and examples", "from +<br>country", "speak +<br>language", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def e2():
    k1 = kart("-ed spelling", "sar", TBL(None, [["visit", "visit<b>ed</b>"], ["taste", "taste<b>d</b>"], ["try", "tr<b>ied</b>"], ["stop", "sto<b>pped</b>"], ["enjoy", "enjoy<b>ed</b>"]]), "hap")
    k2 = kart("Did geldi, -ed gitti", "mav", TBL(None, [["+", "I lik<b>ed</b> it."], ["−", "I <b>didn't like</b> it."], ["?", "<b>Did</b> you <b>like</b> it?"], ["Kısa", "Yes, I did. / No, I didn't."], ["Tag", "…, <b>didn't she?</b>"]]))
    k3 = kart("Reading: Food festival", "pem", '<p>Last weekend we <b>visited</b> a world food festival. First, I <b>tried</b> sushi but I <b>didn'+"'"+'t like</b> it. Then my sister <b>tasted</b> pasta. After that we <b>watched</b> a cooking competition. Finally, a Turkish chef <b>finished</b> first!</p>')
    k5 = sert("STORY WORDS", "<b>First</b> → <b>Then</b> → <b>After that</b> → <b>Finally</b>")
    return ("YESTERDAY'S STORY", "ENG.6.6 · Simple past", "yesterday,<br>last week, ago", "Bütün öznelerde<br>aynı", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


SAYFALAR += [e1, e2]
