"""DKAB 6 · 4. Ünite · Peygamberliğinden Önce Hz. Muhammed · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "din-tema4.pdf"
UST = "DİN KÜLTÜRÜ VE AHLAK BİLGİSİ · 6. SINIF · 4. ÜNİTE · PEYGAMBERLİĞİNDEN ÖNCE HZ. MUHAMMED"
AYAK = "DKAB 6 · Peygamberliğinden Önce Hz. Muhammed"
BASLIK = "DKAB 6 · Peygamberliğinden Önce Hz. Muhammed · Ders Notu"
KONU = "DKAB 4. Ünite"


def s1():
    k1 = kart("Doğduğu çevre", "sar", ul(["<b>Mekke</b>: kurak vadi, ticaret yollarının kavşağı.", "Önemi <b>Kâbe</b>'den gelir; ama içi putlarla doluydu.",
        "<b>Cahiliye</b>: Allah'ı tanımama, haksızlık, ahlaki bozukluk.", "Kabile taassubu, kan davası, kız çocuğunun değersiz görülmesi.",
        "Olumlu: misafirperverlik, şiir (Ukâz panayırı), Hanifler."]), "hap")
    k2 = kart("Ailesi", "mav", TBL(None, [["Babası", "Abdullah (o doğmadan vefat)"], ["Annesi", "Âmine (6 yaşında vefat)"], ["Sütannesi", "Halime"],
        ["Dedesi", "Abdülmuttalib (8 yaşına kadar)"], ["Amcası", "Ebû Tâlib"]]))
    k3 = kart("Zaman çizgisi", "pem", TBL(None, [["571", "Fil Yılı'nda doğum"], ["12 yaş", "Şam yolculuğu, Rahip Bahîra"], ["Gençlik", "Hilfulfudul, el-Emin"],
        ["25 yaş", "Hz. Hatice ile evlilik"], ["35 yaş", "Kâbe hakemliği"], ["40 yaş", "Hira, ilk vahiy"]]))
    k4 = kart("Hakemlik", "tur", ul(["Hacerülesved'i <b>örtüye</b> koydu.", "Her kabile bir ucundan tuttu.", "Taşı kendi eliyle yerleştirdi → <b>kan dökülmedi</b>."]))
    k5 = sert("BÖYLE HATIRLA", "Yetim büyüdü → yetime şefkat. Dürüst yaşadı → <b>el-Emin</b>.")
    return ("PEYGAMBERLİKTEN ÖNCE", "DKAB.6.4.1 · 6.4.2 · 6.4.3", "Çocukları: Kasım, Zeynep,<br>Rukiye, Ümmü Gülsüm", "Fâtıma, Abdullah",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Fil Suresi", "sar", TBL(None, [["Elem tera keyfe fe'ale rabbüke bi ashâbi'l-fîl.", "Rabbinin fil sahiplerine ne yaptığını görmedin mi?"],
        ["Elem yec'al keydehüm fî tadlîl.", "Onların tuzaklarını boşa çıkarmadı mı?"], ["Ve ersele aleyhim tayran ebâbîl.", "Üzerlerine sürü sürü kuşlar gönderdi."],
        ["Termîhim bi hicâratin min siccîl.", "Onlara pişmiş çamurdan taşlar atıyorlardı."], ["Fe ce'alehüm ke'asfin me'kûl.", "Onları yenilmiş ekin yaprağı gibi yaptı."]]), "hap")
    k2 = kart("Sure kartı", "mav", ul(["Mekke'de indi, <b>5 ayet</b>.", "Konu: <b>Ebrehe</b>'nin fillerle Kâbe'ye saldırısı.",
        "<b>Ebâbîl</b>: sürü sürü kuşlar · <b>siccîl</b>: pişmiş çamur.", "Abdülmuttalib: “Kâbe'nin sahibi onu korur.”"]))
    k3 = kart("Ana fikir", "pem", ul(["Allah Kâbe'yi korudu.", "Güç ve kibirle yapılan haksızlık başarısız olur.", "İnsan gücüne değil, Allah'a güvenmeli."]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Fil suresi 7 ayet.", "5 ayet."], ["Cahiliye = okuma bilmemek.", "Allah'ı tanımama, haksızlık."], ["Saldıran Ebû Cehil.", "Ebrehe."]]))
    k5 = sert("BÖYLE HATIRLA", "Fil Yılı = 571 = <b>Peygamberimizin doğum yılı</b>.")
    return ("FİL SURESİ", "DKAB.6.4.4", "Mekkî sure", "Ebrehe ve<br>fil ordusu",
            [satir("k1", k1), satir("k12", k2, k3), satir("k1", k4), satir("k1", k5)])


SAYFALAR = [s1, s2]
