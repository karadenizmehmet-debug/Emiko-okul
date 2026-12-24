"""İngilizce 6 · 8. Tema · Life in the Universe & Future · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "ing-tema8.pdf"
UST = "İNGİLİZCE · 6. SINIF · 8. TEMA · UNIVERSE & FUTURE"
AYAK = "İngilizce 6 · Life in the Universe & Future"
BASLIK = "İngilizce 6 · Life in the Universe & Future · Ders Notu"
KONU = "İngilizce 8. Tema"

def s1():
    k1 = kart("Planets", "sar", TBL(None, [["Mercury", "closest to the Sun"], ["Venus", "hottest"], ["Earth", "water and life"], ["Mars", "the red planet"], ["Jupiter", "largest"], ["Saturn", "rings"], ["Uranus", "on its side"], ["Neptune", "farthest"]]), "hap")
    k2 = kart("Extreme weather", "mav", TBL(None, [["storm · thunderstorm", "fırtına"], ["thunder · lightning", "gök gürültüsü · şimşek"], ["flood · drought", "sel · kuraklık"], ["tornado · hurricane · blizzard", "hortum · kasırga · tipi"]]))
    k3 = kart("going to · will", "pem", TBL(["Form", "Use"], [["be going to", "plan, kanıta dayalı tahmin"], ["will", "fikir, tahmin (I think...)"]]) + ul(["Look! It's going to rain.", "Robots will drive cars."]))
    k4 = kart("Tags", "tur", TBL(None, [["It will rain,", "won't it?"], ["We're going to fly,", "aren't we?"], ["It won't snow,", "will it?"]]))
    k5 = sert("SOCIAL LANGUAGE", "“We need to take care of our green planet!” · “Tomorrow's world will be different with new technologies!”")
    return ("UNIVERSE & FUTURE", "ENG.6.8", "will rains ✗<br>will rain ✓", "My Very Easy<br>Method: M V E M J S U N",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1]


# --- derinleştirme: çözümlü örnekler ve ek sayfalar ---
def e1():
    k1 = kart("Compare", "sar", TBL(None, [["hot", "hott<b>er than</b>", "<b>the</b> hott<b>est</b>"], ["large", "larg<b>er than</b>", "<b>the</b> larg<b>est</b>"], ["far", "farther than", "the farthest"], ["beautiful", "<b>more</b> … than", "<b>the most</b> …"]]), "hap")
    k2 = kart("Planet facts", "mav", TBL(None, [["Mercury", "smallest, closest to the Sun"], ["Venus", "<b>hottest</b>"], ["Earth", "water, air, life"], ["Mars", "the Red Planet"], ["Jupiter", "largest"], ["Saturn", "bright rings"]]))
    k3 = kart("Reading: Our home", "pem", '<p>The Earth is the third planet from the Sun. It has got one moon. The <b>atmosphere</b> protects us. About 70 percent of the surface is <b>water</b>. We must take care of it!</p>')
    k5 = sert("SURPRISE", "Güneş'e en yakın <b>Mercury</b>, en sıcak <b>Venus</b>: kalın atmosferi ısıyı tutar.")
    return ("COMPARE THE PLANETS", "ENG.6.8 · Reading and examples", "-er than", "the -est", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


def e2():
    k1 = kart("going to / will", "sar", TBL(None, [["Kara bulut", "It <b>is going to</b> rain."], ["Bilet hazır", "I <b>am going to</b> fly."], ["Tahmin", "I think it <b>will</b> snow."], ["O an karar", "I <b>will</b> answer it!"]]), "hap")
    k2 = kart("Danger → advice", "mav", TBL(None, [["Thunderstorm", "Don't stand under a tree."], ["Flood", "Go to a high place."], ["Blizzard", "Stay at home."], ["Drought", "Save water."]]))
    k3 = kart("Model: My city in 2050", "pem", '<p>In 2050, my city <b>will be</b> greener. People <b>will use</b> electric buses and robots <b>will clean</b> the streets. There <b>won'+"'"+'t be</b> any plastic bags. Experts will find new energy sources. <b>I hope</b> all children will live in peace.</p>')
    k5 = sert("TAGS", "It will rain, <b>won't it?</b> · They won't come, <b>will they?</b> · It is going to rain, <b>isn't it?</b>")
    return ("MY FUTURE CITY", "ENG.6.8 · Writing model", "will + yalın fiil<br>(no -s, no to)", "maybe = belki", [satir("k2", k1, k2), satir("k1", k3), satir("k1", k5)])


SAYFALAR += [e1, e2]
