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


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Talk about a job", "sar", TBL(None, [["Job", "He is <b>an</b> engineer."], ["Place", "He works <b>at</b> a construction site."], ["What", "He design<b>s</b> bridges."], ["When", "He start<b>s</b> work at 8."]]), "hap")
    k2 = kart("Reading: Aunt Selin", "mav", '<p>My aunt Selin is a <b>journalist</b>. She works for a newspaper in Ankara. She talks to people and writes reports. She <b>doesn&#39;t work</b> in an office all day. She loves her job because every day is different.</p>')
    k3 = kart("Questions", "pem", TBL(None, [["What does she do?", "She is a journalist."], ["Where does she work?", "For a newspaper in Ankara."], ["Why does she love it?", "Because every day is different."]]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["She work at a hospital.", "She works at a hospital."], ["He is engineer.", "He is an engineer."]]))
    k5 = sert("REMEMBER", "he / she + <b>-s</b>; ama does / doesn't gelince <b>-s düşer</b>.")
    return ("JOBS IN USE", "ENG.6.4 · Reading and examples", "journalist<br>= gazeteci", "doesn't work<br>(no -s)", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def e2():
    k1 = kart("Kendi kendine", "sar", TBL(None, [["I", "myself"], ["he", "himself"], ["she", "herself"], ["we", "ourselves"], ["they", "themselves"], ["you (tek / çok)", "yourself / yourselves"]]), "hap")
    k2 = kart("Plan or timetable?", "mav", TBL(None, [["We <b>are having</b> a party tomorrow.", "plan"], ["The film <b>starts</b> at 7:30.", "program"], ["I <b>am meeting</b> my cousin.", "plan"], ["The bus <b>leaves</b> at 6.", "tarife"]]))
    k3 = kart("Dialogue", "pem", '<p><b>Ece:</b> What are you doing this weekend?</p><p><b>Can:</b> We are moving to our new flat!</p><p><b>Ece:</b> When does the lorry arrive?</p><p><b>Can:</b> It arrives at nine. While my uncle is carrying the boxes, I am tidying my room.</p>')
    k5 = sert("WHEN / WHILE", "<b>while</b>: iki uzun iş aynı anda · <b>when</b>: o anda, -ınca · <b>which</b>: hangisi")
    return ("HOME AND PLANS", "ENG.6.4 · Dialogue", "upstairs ↑<br>downstairs ↓", "between: iki şeyin<br>arasında", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


SAYFALAR += [e1, e2]
