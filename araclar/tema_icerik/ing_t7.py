"""İngilizce 6 · 7. Tema · Life in Nature & Global Problems · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "ing-tema7.pdf"
UST = "İNGİLİZCE · 6. SINIF · 7. TEMA · NATURE & GLOBAL PROBLEMS"
AYAK = "İngilizce 6 · Life in Nature & Global Problems"
BASLIK = "İngilizce 6 · Life in Nature & Global Problems · Ders Notu"
KONU = "İngilizce 7. Tema"

def s1():
    k1 = kart("Irregular past", "sar", TBL(None, [["go → went", "see → saw"], ["swim → swam", "ride → rode"], ["catch → caught", "take → took"], ["build → built", "eat → ate"], ["run → ran", "buy → bought"]]), "hap")
    k2 = kart("Nature", "mav", ul(["hiking · camping · rafting · climbing · sailing · snowboarding", "camp · cycle · fish · plant · pick · ski", "an adventure · high"]))
    k3 = kart("Problems → solutions", "pem", TBL(None, [["pollution, smoke", "reduce, prevent"], ["rubbish, plastic", "recycle, reusable bottle"], ["destroy, increase", "protect, save"], ["little · less · least", "use less plastic"]]))
    k4 = kart("must · have to", "tur", TBL(None, [["must / have to", "gereklilik"], ["he/she/it", "<b>has to</b>"], ["mustn't", "yasak"]]) + ul(["You went camping, <b>didn't you?</b>"]))
    k5 = sert("SOCIAL LANGUAGE", "“Nature's calling!” · “My dad has green fingers!” · “She's wild about protecting nature!”")
    return ("NATURE & GLOBAL PROBLEMS", "ENG.6.7", "goed ✗<br>went ✓", "She have to ✗<br>She has to ✓",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1]
