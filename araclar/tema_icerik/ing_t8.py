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
