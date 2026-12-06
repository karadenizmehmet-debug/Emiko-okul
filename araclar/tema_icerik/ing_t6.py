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
