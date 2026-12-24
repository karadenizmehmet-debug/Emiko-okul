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


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Irregular groups", "sar", TBL(None, [["i → a", "swim-sw<b>a</b>m, sing-s<b>a</b>ng"], ["-ought", "buy-b<b>ought</b>, think-th<b>ought</b>"], ["→ o", "ride-r<b>o</b>de, speak-sp<b>o</b>ke"], ["aynı", "put-put, cut-cut"], ["özel", "go-went, see-saw, eat-ate, have-had, make-made"]]), "hap")
    k2 = kart("Did + yalın", "mav", ul(["Where <b>did</b> they <b>go</b>?", "They <b>went</b> camping.", "They <b>didn't see</b> a bear.", "✗ Did they went? ✓ Did they <b>go</b>?"]))
    k3 = kart("Reading: Our camping trip", "pem", '<p>Last summer we <b>went</b> camping near a lake. We <b>took</b> our tent. I <b>swam</b> in the lake and my father <b>caught</b> two fish. We <b>ate</b> lunch under a tree. In the evening we <b>saw</b> a deer! It <b>ran</b> away when I <b>spoke</b>. I <b>had</b> a great time.</p>')
    k5 = sert("TIP", "Fiilleri <b>gruplayarak</b> ezberle; her gün beş fiil, bir cümle.")
    return ("CAMPING STORY", "ENG.6.7 · Irregular verbs", "catch<br>caught", "read – read<br>(red)", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


def e2():
    k1 = kart("must ailesi", "sar", TBL(None, [["must", "-meli"], ["have to / has to", "zorunda"], ["<b>mustn't</b>", "<b>yasak</b>"], ["<b>don't have to</b>", "<b>gerek yok</b>"], ["should", "-se iyi olur"]]), "hap")
    k2 = kart("Green rules", "mav", ul(["We <b>must</b> turn off the lights.", "We <b>mustn't</b> leave the tap running.", "We <b>have to</b> put plastic in the yellow bin.", "We <b>don't have to</b> buy new bags."]))
    k3 = kart("Problem → solution", "pem", TBL(None, [["too much plastic", "use a reusable bottle"], ["dirty air", "go on foot or by bike"], ["we waste water", "take shorter showers"], ["people cut down trees", "plant trees, recycle paper"]]))
    k5 = sert("LESS / FEWER", "<b>less</b> water, plastic (sayılamaz) · <b>fewer</b> bags, cars (sayılır) · Reduce → Reuse → Recycle")
    return ("GREEN SCHOOL", "ENG.6.7 · Rules and solutions", "mustn't ≠<br>don't have to", "He has to<br>She has to", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


SAYFALAR += [e1, e2]
