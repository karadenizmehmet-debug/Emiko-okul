"""Din Kültürü 6 · 2. Ünite · Ramazan ve Oruç · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "din-tema2.pdf"
UST = "DİN KÜLTÜRÜ VE AHLAK BİLGİSİ · 6. SINIF · 2. ÜNİTE · RAMAZAN VE ORUÇ"
AYAK = "Din Kültürü 6 · Ramazan ve Oruç"
BASLIK = "Din Kültürü 6 · Ramazan ve Oruç · Ders Notu"
KONU = "Din Kültürü 2. Ünite"


def s1():
    k1 = kart("Oruç ve Kur'an ayı (6.2.1)", "sar", ul([
        "Ramazan: hicri takvimin <b>9.</b> ayı", "<b>Oruç ayı:</b> “Oruç sizden öncekilere farz kılındığı gibi size de farz kılındı.” (Bakara 183)",
        "<b>Kur'an ayı:</b> Kur'an bu ayda indirilmeye başlandı (Bakara 185)", "<b>Kadir Gecesi</b>: bin aydan hayırlı"]), "hap")
    k2 = kart("Kavramlar", "mav", TBL(None, [["<b>Sahur</b>", "imsaktan önce yemek"], ["<b>İmsak</b>", "orucun başladığı vakit"], ["<b>İftar</b>", "akşam orucu açmak"],
        ["<b>Teravih</b>", "Ramazan gecesi namazı"], ["<b>Mukabele</b>", "Kur'an'ı takip ederek okumak"], ["<b>Fitre</b>", "bayramdan önce yardım"]]))
    k3 = kart("Kültürümüzde", "pem", ul(["davulcu · mahya · Ramazan pidesi", "iftar davetleri · hatim", "Ramazan Bayramı: bayramlaşma, küsleri barıştırma"]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["İmsak = orucu açma", "İmsak başlangıç, iftar bitiş"], ["Fitre bayramdan sonra", "Bayramdan önce verilir"]]))
    k5 = sert("BÖYLE HATIRLA", "<b>Ramazan = oruç + Kur'an.</b> Sahur → imsak → oruç → iftar.")
    return ("RAMAZAN", "DKAB.6.2.1 · Oruç ve Kur'an ayı", "Kadir =<br>bin aydan hayırlı", "9. ay",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Oruç ibadeti (6.2.2)", "sar", '<div class="kural">Niyet + imsaktan iftara kadar yeme, içme ve orucu bozanlardan uzak durma</div>' + TBL(None, [
        ["Farz olduğu kişi", "Müslüman · akıllı · <b>ergen</b> · sağlıklı · yolcu olmayan"], ["Hasta / yolcu", "sonra <b>kaza</b> eder"], ["Çok yaşlı / sürekli hasta", "<b>fidye</b> verir"]]), "hap")
    k2 = kart("Oruç çeşitleri", "mav", TBL(None, [["<b>Farz</b>", "Ramazan orucu"], ["<b>Vacip</b>", "adak orucu"], ["<b>Nafile</b>", "Muharrem, Şevval 6 gün, pazartesi-perşembe"]]))
    k3 = kart("Bozar mı?", "pem", TBL(["Bozar", "Bozmaz"], [["bilerek yemek", "<b>unutarak</b> yemek-içmek"], ["bilerek içmek", "yıkanmak"], ["", "diş fırçalamak (yutmadan)"]]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Unutarak su içen orucunu bozar.", "Bozmaz, devam eder."], ["Oruç çocuklara farzdır.", "Ergenlik çağı şartı var."]]))
    k5 = sert("SINAV İPUCU", "Şart sorusunda <b>zenginlik</b> çeldiricidir; o <b>zekâtın</b> şartıdır.")
    return ("ORUÇ İBADETİ", "DKAB.6.2.2 · Kimlere farz, çeşitleri, bozan durumlar", "Unutarak<br>= bozmaz", "Kaza ·<br>fidye",
            [satir("k12", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def s3():
    k1 = kart("Orucun kazandırdıkları (6.2.3)", "sar", TBL(None, [["<b>Sabır</b>", "duygu, düşünce, davranış kontrolü"], ["<b>Empati</b>", "açın hâlini anlamak"],
        ["<b>Yardımseverlik</b>", "fitre, sadaka, iftar daveti"], ["<b>İstikrar</b>", "her gün aynı düzen"], ["<b>Şükür</b>", "nimetin değerini bilmek"]]), "hap")
    k2 = kart("İftar duası (6.2.4)", "mav", "<p><b>Allâhümme leke sumtü ve bike âmentü ve aleyke tevekkeltü ve alâ rızkıke eftartü.</b></p>"
        "<p>Allah'ım! Senin için oruç tuttum, sana inandım, sana güvendim ve senin verdiğin rızıkla orucumu açtım.</p>")
    k3 = kart("Duanın mesajı", "pem", ul(["Niyet: <b>Allah rızası</b>", "<b>Tevekkül</b>: Allah'a güven", "Rızık Allah'tan: <b>şükret</b>, israf etme"]))
    k4 = kart("Oruç sadece açlık değil", "tur", ul(["Yalan ve kötü sözden uzak dur", "Öfkeni kontrol et", "Dili, eli, kalbi koru"]))
    k5 = sert("BÖYLE HATIRLA", "Oruç = <b>sabır + empati + paylaşma + şükür</b>. İftar duası: <b>için tuttum · inandım · güvendim · rızkınla açtım</b>.")
    return ("ORUÇ VE BEN", "DKAB.6.2.3 · DKAB.6.2.4 · Kazanımlar ve iftar duası", "İftar =<br>orucu açmak", "Tevekkül<br>= güven",
            [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2, s3]
