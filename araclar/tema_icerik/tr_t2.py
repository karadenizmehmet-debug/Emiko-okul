"""Türkçe 6 · 2-3. Tema · 2. ortak yazılıya hazırlık · kara tahta ders notu · Mehmet Karadeniz, 2026-2027"""
from kara_tahta import kart, TBL, ul, tuzak, sert, satir

CIKTI = "tr-tema2.pdf"
UST = "TÜRKÇE · 6. SINIF · 2-3. TEMA · BAĞIMSIZLIK YOLU · FARKLI DÜNYALAR"
AYAK = "Türkçe 6 · 2. ortak yazılıya hazırlık"
BASLIK = "Türkçe 6 · Bağımsızlık Yolu · Farklı Dünyalar · Ders Notu"
KONU = "Türkçe 2-3. Tema"


def s1():
    k1 = kart("Görsel okuma (T.O.6.7)", "sar", '<div class="kural">Gör → Yazıyı oku → İlişkilendir → <b>Mesaj</b></div>' + ul([
        "<b>Afiş</b>: duyurur ya da davranışa çağırır", "<b>Karikatür</b>: abartıyla eleştirir, mesaj örtülü",
        "<b>Grafik</b>: başlık + birim + değişim", "<b>Fotoğraf</b>: duygu yüz ifadesinde"]), "hap")
    k2 = kart("Örnek afiş", "mav", "<p>Kuru toprakta tek damla, içinde fidan · “<b>HER DAMLA BİR HAYAT</b>”</p>" + TBL(None, [
        ["Kuru toprak", "susuzluk"], ["Fidan", "yaşam"], ["<b>Mesaj</b>", "Suyu tasarruflu kullanmalıyız."]]))
    k3 = kart("Basit çıkarım (T.O.6.8)", "pem", ul(["Yüzey anlam: <b>yazanı</b> bul", "Çıkarım: <b>ipucundan</b> yazmayanı bul",
        "“Çantasını fırlattı, odasına kapandı.” → <b>üzgün / kızgın</b>", "İpucu yoksa → <b>çıkarılamaz</b>"]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Mesaj = görselde ne var.", "Mesaj = görsel bize ne düşündürüyor."],
        ["Tahmin = çıkarım.", "Çıkarımın metinde ipucu olur."]]))
    k5 = sert("SINAV İPUCU", "Çıkarım sorusunda cevabın yanına <b>ipucunu</b> yaz: “…çünkü metinde ‘…’ deniyor.”")
    return ("GÖR VE ÇIKAR", "T.O.6.7 · T.O.6.8 · Görsel okuma ve basit çıkarım", "Görsel<br>konuşur", "İpucu yoksa<br>çıkarım yok",
            [satir("k2", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s2():
    k1 = kart("Üst düzey çıkarım (T.O.6.9)", "sar", TBL(None, [
        ["<b>Konu</b>", "ne hakkında? (kısa öbek)"], ["<b>Ana fikir</b>", "asıl mesaj · <b>yargı</b> cümlesi · metnin bütünü"],
        ["<b>Yardımcı fikir</b>", "ana fikri destekleyen düşünce"], ["<b>Tema</b>", "vatan sevgisi, dostluk, fedakârlık…"],
        ["<b>Amaç</b>", "bilgi ver · ikna et · eğlendir · duygu aktar"]]), "hap")
    k2 = kart("Örnek", "mav", "<p>Kadınlar kağnıyla cephane taşıdı, köylüler son buğdayını verdi…</p>" + TBL(None, [
        ["Konu", "halkın cepheye desteği"], ["Ana fikir", "Zafer, milletin <b>birlik ve fedakârlığıyla</b> kazanıldı."]]))
    k3 = kart("Ana fikri bul", "pem", ul(["“Yazar bana ne <b>öğütlüyor</b>?”", "Çoğu zaman <b>ilk / son</b> cümle", "Hikâyede: olayların <b>sonucundan</b>",
        "Rüzgâr-güneş → <b>nezaket kaba kuvvetten etkili</b>"]))
    k4 = kart("Tuzağa düşme", "tur", tuzak([["Konu: “Kitap okumak insanı geliştirir.”", "Bu ana fikir; konu: “kitap okumak”."],
        ["Bir paragrafın fikri = ana fikir", "Bütünü kapsamazsa yardımcı fikir"]]))
    k5 = sert("EN SIK ÇIKAN", "T.O.6.9 yedi senaryonun <b>beşinde</b> var. Ana fikri <b>tam cümleyle</b> ve <b>yargı</b> bildirerek yaz.")
    return ("DERİN ANLAM", "T.O.6.9 · Ana fikir, yardımcı fikir, mesaj", "Konu ≠<br>ana fikir", "Bütünü<br>kapsasın",
            [satir("k12", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


def s3():
    k1 = kart("Karşılaştırma", "sar", TBL(None, [
        ["<b>Metin içi</b> (6.10)", "aynı metinde iki kişi / yer / olay / önce-sonra"],
        ["<b>Metinler arası</b> (6.11)", "iki metin: <b>konu, tür, amaç, bakış açısı</b>"]]) +
        '<div class="kural">Nerede benziyor? · Nerede ayrılıyor?</div>', "hap")
    k2 = kart("Örnek: köy - şehir", "mav", TBL(["", "Köy", "Şehir"], [["Ses", "horoz", "korna"], ["Koku", "taze ekmek", "egzoz"], ["Ortak", "erken kalkma", "ailece kahvaltı"]]))
    k3 = kart("Metinler arası", "pem", TBL(["", "Ansiklopedi", "Mektup"], [["Konu", "Çanakkale", "Çanakkale"], ["Tür", "bilgilendirici", "mektup"],
        ["Amaç", "bilgi", "duygu"], ["Dil", "nesnel", "öznel"]]))
    k4 = kart("Sınıflandırma (6.12)", "tur", ul(["Önce <b>ölçüt</b>: canlı/cansız, doğal/insan yapımı, olumlu/olumsuz", "Sonra grupla",
        "Her unsur <b>tek</b> gruba", "ağaç, dere | köprü, okul"]))
    k5 = sert("BÖYLE HATIRLA", "Karşılaştırma = <b>benzerlik + fark</b>. Sınıflandırma = <b>ölçüt + grup</b>.")
    return ("KARŞILAŞTIR, GRUPLA", "T.O.6.10 · 6.11 · 6.12", "Venn<br>şeması", "Önce<br>ölçüt",
            [satir("k2", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def s4():
    k1 = kart("Şiirin yapısı (T.O.6.18)", "sar", TBL(None, [
        ["<b>Dize</b>", "her satır"], ["<b>Dörtlük / beyit</b>", "4 / 2 dizelik bölüm"],
        ["<b>Redif</b>", "aynı görevli <b>ek veya kelime</b> tekrarı"], ["<b>Kafiye</b>", "rediften <b>önceki</b> ses benzerliği"],
        ["<b>Hece ölçüsü</b>", "dizelerde <b>eşit</b> hece (7, 8, 11…)"], ["Serbest ölçü", "hece sayısı eşit değil"]]), "hap")
    k2 = kart("Kafiye türleri", "mav", TBL(None, [["<b>Yarım</b>", "1 ses · taş – kuş"], ["<b>Tam</b>", "2 ses · yol – kol"], ["<b>Zengin</b>", "3+ ses · yaşam – akşam"]]) +
        '<div class="kural">aabb düz · abab çapraz · abba sarma · aaxa mani</div>')
    k3 = kart("Çözümlü örnek", "pem", "<p>Yollar uzar dağa <b>doğru</b> · Rüzgâr eser bağa <b>doğru</b></p>" + TBL(None, [
        ["Redif", "-a/-e doğru"], ["Kafiye", "d<b>ağ</b> – b<b>ağ</b> (tam)"], ["Ölçü", "8'li hece"]]))
    k4 = kart("Hece say", "tur", ul(["Hece sayısı = <b>ünlü</b> sayısı", "Bah-çe-miz-de gül-ler aç-tı = <b>8</b>", "Bu sa-bah o-ku-la er-ken gel-dim = <b>10</b>"]))
    k5 = sert("EN SIK ÇIKAN", "Kafiye bulmadan önce <b>redifi at</b>: gel-<b>iyor</b> / gül-<b>üyor</b> → redif -iyor, kafiye “l” (yarım).")
    return ("ŞİİRİN BİÇİMİ", "T.O.6.18 · Dize, redif, kafiye, ölçü", "Hece =<br>ünlü sayısı", "Önce<br>redifi at",
            [satir("k12", k1, k2), satir("k2", k3, k4), satir("k1", k5)])


def s5():
    k1 = kart("Düşünceyi geliştirme (T.O.6.19)", "sar", TBL(["Yol", "İpucu"], [
        ["<b>Tanımlama</b>", "“… denir”, “…-dır”"], ["<b>Örneklendirme</b>", "örneğin, mesela, gibi"], ["<b>Karşılaştırma</b>", "daha, -e göre, oysa"],
        ["<b>Tanık gösterme</b>", "ünlü birinin sözü"], ["<b>Sayısal veri</b>", "sayı, oran, %"], ["<b>Benzetme</b>", "gibi, sanki, kadar"]]), "hap")
    k2 = kart("Yazma görevleri", "mav", TBL(None, [
        ["<b>Yaratıcı</b> (6.7)", "kişi-yer-zaman-olay · giriş-gelişme-sonuç · özgün fikir"],
        ["<b>Karşılaştırma</b> (6.9)", "ikisi de… · oysa, ise"], ["<b>Sınıflandırma</b> (6.10)", "“…göre ikiye ayrılır”"],
        ["<b>Yorum</b> (6.11)", "bence + çünkü + örneğin + sonuç"], ["<b>Geliştirme</b> (6.17)", "tanım, örnek, veri ekle"]]))
    k3 = kart("“Gibi” tuzağı", "pem", tuzak([["“Elma, armut gibi meyveler” = benzetme", "Örneklendirme!"],
        ["“Kar pamuk gibi beyaz” = örnek", "Benzetme!"]]))
    k4 = kart("Puan kaybettirir", "tur", ul(["Gerekçesiz görüş", "Başlık ve paragraf yok", "Büyük harf / noktalama hatası", "Aynı kelimeyi tekrar"]))
    k5 = sert("BÖYLE HATIRLA", "<b>Yorum = görüş + çünkü + örnek + sonuç.</b> Kelimeye değil, cümlenin <b>ne yaptığına</b> bak.")
    return ("GELİŞTİR VE YAZ", "T.O.6.19 · T.Y.6.7 · 6.9 · 6.10 · 6.11 · 6.17", "Bence…<br>çünkü…", "Örneğin<br>= örnek",
            [satir("k2", k1, k2), satir("k12", k3, k4), satir("k1", k5)])


SAYFALAR = [s1, s2, s3, s4, s5]
