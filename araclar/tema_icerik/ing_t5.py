"""İngilizce 6 · 5. Tema · Life in the Neighbourhood & City · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "ing-tema5.pdf"
UST = "İNGİLİZCE · 6. SINIF · 5. TEMA · NEIGHBOURHOOD & CITY"
AYAK = "İngilizce 6 · Life in the Neighbourhood & City"
BASLIK = "İngilizce 6 · Life in the Neighbourhood & City · Ders Notu"
KONU = "İngilizce 5. Tema"

def s1():
    k1 = kart("was / were", "sar", TBL(["", "+", "−", "tag"], [["I/he/she/it", "was", "wasn't", "wasn't it?"], ["you/we/they", "were", "weren't", "weren't they?"]]) + ul(["<b>When</b> was it? → time · <b>Why</b> were you late? → Because..."]), "hap")
    k2 = kart("Festivals", "mav", ul(["festival · audience · musician · wedding · jazz, pop, rock, rap", "celebrate · perform · organise · practise · raise money", "pleased · creative · local · crowded · tired"]))
    k3 = kart("Transport", "pem", ul(["tram · tube/underground · lorry · van · ship · motorcycle", "<b>on foot</b> · <b>by</b> bus / car / tram · public transport", "catch the bus · cross the road · overpass · underpass"]))
    k4 = kart("-ing or to?", "tur", TBL(None, [["like / love / enjoy / hate", "+ -ing (skating)"], ["want / plan / decide", "+ to (to organise)"], ["Place", "next to, across, through, along"], ["Time", "on Sat · in July · at 7 · for 2 hours"]]))
    k5 = sert("SOCIAL LANGUAGE", "“The festival is the talk of the town!” · “We were stuck in a traffic jam!” · “Can I get a lift?”")
    return ("NEIGHBOURHOOD & CITY", "ENG.6.5 · Festivals · Transport", "by foot ✗<br>on foot ✓", "They was ✗<br>They were ✓",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1]


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Today → yesterday", "sar", TBL(None, [["I <b>am</b> tired.", "I <b>was</b> tired."], ["She <b>is</b> at home.", "She <b>was</b> at home."], ["They <b>are</b> happy.", "They <b>were</b> happy."]]), "hap")
    k2 = kart("Reading: The street festival", "mav", '<p>Last Saturday there <b>was</b> a street festival. We <b>were</b> there for three hours. The musicians <b>were</b> great. The food <b>wasn&#39;t</b> expensive. At the end we <b>were</b> tired but pleased.</p>')
    k3 = kart("Tag in two steps", "pem", ul(["1) Ters çevir: was → <b>wasn't</b>", "2) Zamir yap: the food → <b>it</b>", "The food was good, <b>wasn't it?</b>", "You weren't late, <b>were you?</b>"]))
    k4 = kart("-ing / to", "tur", TBL(None, [["enjoy, hate, love", "+ <b>-ing</b>"], ["want, plan, decide", "+ <b>to</b>"]]))
    k5 = sert("WHY? WHEN?", "Why were you late? <b>Because</b> I missed the bus. · When was it? <b>On</b> Saturday.")
    return ("IT WAS FUN!", "ENG.6.5 · Reading and examples", "I he she it<br>was", "we you they<br>were", [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def e2():
    k1 = kart("Directions", "sar", TBL(None, [["Go straight", "düz git"], ["Turn left / right", "sola / sağa dön"], ["Go past the park", "parkın önünden geç"], ["Cross the road", "karşıya geç"], ["Get on / get off", "bin / in"]]), "hap")
    k2 = kart("in · on · at", "mav", TBL(None, [["<b>in</b>", "May, 2027, summer"], ["<b>on</b>", "Monday, 23 April"], ["<b>at</b>", "9:30, night"]]) + '<div class="kural"><b>by</b> bus · <b>on</b> foot</div>')
    k3 = kart("Dialogue", "pem", '<p><b>Tourist:</b> Excuse me, how can I get to the museum?</p><p><b>Emir:</b> Go straight along this street. Go past the park and turn left at the traffic lights. It is next to the library.</p><p><b>Tourist:</b> Thank you very much! <b>Emir:</b> You&#39;re welcome.</p>')
    k5 = sert("BUS WORDS", "catch = yakala · miss = kaçır · be stuck in traffic = trafikte sıkış")
    return ("HOW CAN I GET THERE?", "ENG.6.5 · Dialogue", "Excuse me<br>ile başla", "You're welcome<br>= rica ederim", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


SAYFALAR += [e1, e2]
