"""İngilizce 6 · 4. Tema · Family Life · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "ing-tema4.pdf"
UST = "İNGİLİZCE · 6. SINIF · 4. TEMA · FAMILY LIFE"
AYAK = "İngilizce 6 · Family Life"
BASLIK = "İngilizce 6 · Family Life · Ders Notu"
KONU = "İngilizce 4. Tema"

def s1():
    k1 = kart("Jobs · workplaces", "sar", TBL(None, [["pilot", "airport"], ["cook", "restaurant"], ["engineer", "factory, construction"], ["journalist / reporter", "newspaper, TV"], ["lawyer", "court"], ["professor", "university"]]), "hap")
    k2 = kart("Home", "mav", ul(["flat / apartment · upstairs · downstairs · roof · entrance", "bookshelf · drawer · curtain · mirror · pillow · carpet", "cooker · refrigerator · sink · towel · bin"]))
    k3 = kart("Future", "pem", TBL(["Form", "Use", "Example"], [["am/is/are + -ing", "plan", "We <b>are moving</b> next week."], ["simple present", "timetable", "The plane <b>takes off</b> at 9:15."]]))
    k4 = kart("Grammar box", "tur", ul(["<b>Reflexive:</b> myself, yourself, himself, herself, itself, ourselves, themselves", "<b>when</b> = -dığında · <b>while</b> = -ken", "<b>Which</b> job does she do?"]))
    k5 = sert("SOCIAL LANGUAGE", "“Make yourself at home!” · “My father works all hours!” · “Keep that secret in the family!”")
    return ("FAMILY LIFE", "ENG.6.4 · Jobs · Homes", "cook = aşçı<br>cooker = ocak", "plan → -ing<br>timetable → -s",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1]
