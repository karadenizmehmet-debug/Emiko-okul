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
