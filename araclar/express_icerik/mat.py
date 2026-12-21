"""Matematik 6 · Deneme Sınavı içeriği (uygulama + Express PDF) · Mehmet Karadeniz, 2026-2027"""


def k(p, q):
    return f'<span class="kesir"><span>{p}</span><span>{q}</span></span>'


AD = "Matematik"
KAPAK_AD = "MATEMATİK"
SURE = 30
OZET = "Çarpan-kat, bölünebilme, asal sayılar, EKOK-OBEB, kesirlerle dört işlem ve tahmin, ondalık gösterim, deneysel olasılık"
KAPAK_P = "Çarpan-kat, bölünebilme, asal, EKOK-OBEB, kesirler, ondalık, deneysel olasılık."
NASIL = "Denemenin <b>yaklaşık yarısı kesir</b>. Soruda “kalanın, tamamının, kaç tane” kelimelerinin altını çiz; sonucu <b>sadeleştir</b>."
HARITA = [("1060205", "Ortak Katlar ve Ortak Bölenler", 2), ("1060203", "Asal Sayılar ve Asal Çarpanlar", 2), ("1060510", "Kesir Hesabı", 2),
          ("1060202", "Bölünebilme Kriterleri", 1), ("1060201", "Çarpanlar ve Katlar", 1), ("1060507", "Kesirlerle İşlemlerde Tahmin", 1),
          ("1060601", "Kesir - Bölme İlişkisi", 1), ("1060602", "Ondalık Gösterimleri Çözümleme ve Yuvarlama", 1), ("1060502", "Kesirlerle Toplama ve Çıkarma İşlemi", 1),
          ("1061601", "Deneysel Olasılık", 1), ("1060505", "Kesirlerle Bölme İşlemi", 1), ("1060503", "Kesirlerle Çarpma İşlemi", 1)]
BOLUMLER = [
 {"id": "dm1", "nav": "Çarpan, asal, EKOK-OBEB", "renk": "mavi", "baslik": "Çarpan-kat, bölünebilme, asal, ortak kat ve bölen", "sn": 6, "blok": [
  ("ul", ["<b>Çarpan (bölen):</b> sayıyı kalansız böler, <b>sınırlı</b>. 12 → 1, 2, 3, 4, 6, 12. <b>Kat:</b> 12, 24, 36… <b>sonsuz</b>."]),
  ("tb", ["÷", "Kural", "÷", "Kural"], [["2", "son rakam çift", "6", "hem 2 hem 3"], ["3", "rakamlar toplamı 3'ün katı", "9", "rakamlar toplamı 9'un katı"],
    ["4", "<b>son iki basamak</b> 4'ün katı", "10", "son rakam 0"], ["5", "son rakam 0 ya da 5", "", ""]]),
  ("ez", "1 asal DEĞİL · 2 tek ÇİFT asal · 2, 3, 5, 7, 11, 13, 17, 19, 23, 29"),
  ("tb", ["", "En küçük ortak kat (EKOK)", "En büyük ortak bölen (OBEB)"], [["İşaret", "tekrar <b>birlikte</b>, aynı anda, en az", "<b>en büyük</b> eşit parça, artmadan"],
    ["12 ve 18", "<b>36</b>", "<b>6</b>"], ["Nasıl?", "katları yaz, ilk ortak olan", "bölenleri yaz, son ortak olan"]]),
  ("vr", "Vurucu", ["60 = 2² × 3 × 5 → asal çarpanları <b>2, 3, 5</b>; tekrar eden <b>bir kez</b> sayılır.",
                    "“Kaç torba, kaç parça?” → önce OBEB, sonra <b>her birini böl ve topla</b>."]),
  ("tz", "Tuzak", ["4 kuralında rakam toplamına bakılmaz.", "Her tek sayı asal değil: 9, 15, 21, 27, 51."])]},
 {"id": "dm2", "nav": "Kesirler", "renk": "turuncu", "baslik": "Kesir-bölme ilişkisi, dört işlem, tahmin, kesir hesabı", "sn": 7, "blok": [
  ("ez", "KESİR = PAY ÷ PAYDA · Paylaşılan → PAY, kişi sayısı → PAYDA"),
  ("tb", ["Durum", "Sonuç"], [
    ["3 pizza 4 kişiye", f"3 ÷ 4 = {k(3,4)}"], ["17 ÷ 5", f"3 kalan 2 → 3 {k(2,5)}"],
    ["Toplama / çıkarma", f"<b>paydayı eşitle</b>: {k(1,4)} + {k(1,6)} = {k(3,12)} + {k(2,12)} = {k(5,12)}"],
    ["Çarpma", f"pay × pay, payda × payda: {k(2,3)} × {k(3,5)} = {k(6,15)} = {k(2,5)}"],
    ["Bölme", f"ikinciyi <b>ters çevir, çarp</b>: 6 ÷ {k(3,4)} = 6 × {k(4,3)} = 8"],
    ["Tahmin", f"kesri <b>0, yarım, bütün</b>e yuvarla: {k(7,8)} + {k(5,9)} ≈ 1 + {k(1,2)}"]]),
  ("tb", ["Kesir hesabı", "Yol", "Örnek"], [
    ["Bütün belli, <b>parça</b> soruluyor", "paydaya böl, payla çarp", f"40'ın {k(3,5)}'i: 40 ÷ 5 × 3 = <b>24</b>"],
    ["Parça belli, <b>bütün</b> soruluyor", "paya böl, paydayla çarp", f"{k(3,5)}'i 24 olan: 24 ÷ 3 × 5 = <b>40</b>"],
    ["<b>Kalan</b> soruluyor", "bütün = 1'den çıkar", f"1 − {k(3,5)} = {k(2,5)}"]]),
  ("tz", "Tuzak", [f"{k(1,2)} + {k(1,3)} ≠ {k(2,5)}! Paydalar toplanmaz, doğrusu {k(5,6)}.",
                   "Bölmede <b>birinci</b> kesri değil, <b>ikinciyi</b> ters çevir.", "1'den küçük kesre bölünce sonuç <b>büyür</b>."])]},
 {"id": "dm3", "nav": "Ondalık ve olasılık", "renk": "yesil", "baslik": "Ondalık çözümleme-yuvarlama ve deneysel olasılık", "sn": 2, "blok": [
  ("tb", ["Birler", ",", "Onda birler", "Yüzde birler", "Binde birler"], [["4", ",", "3 → 0,3", "7 → 0,07", "5 → 0,005"]]),
  ("ul", ["<b>Çözümleme:</b> 36,52 = 30 + 6 + 0,5 + 0,02. Olmayan basamak 0: 4,07 = 4 + 0,07.",
          "<b>Yuvarlama:</b> istenen basamağın <b>sağındaki</b> rakama bak: 5 ve üstü → 1 artır, 4 ve altı → aynı kalır.",
          "12,46<b>7</b> → yüzde birler: <b>12,47</b> · 12,4<b>6</b>7 → onda birler: <b>12,5</b>"]),
  ("ez", "DENEYSEL OLASILIK = OLAYIN GERÇEKLEŞME SAYISI ÷ TOPLAM DENEME SAYISI"),
  ("ul", [f"40 atışta 22 tura → {k(22,40)} = 0,55. Deneme sayısı arttıkça {k(1,2)}'ye <b>yaklaşır</b>."]),
  ("tz", "Tuzak", ["Yuvarlarken yalnız <b>hemen sağdaki</b> rakama bak.", "Paydaya diğer sonuç değil, <b>toplam deneme</b> yazılır.", "Olasılık 1'den büyük olamaz."])]},
]
SORULAR = [
 ("Aşağıdakilerden hangisi 18 ile 24'ün <b>ortak bölenlerinden</b> biri değildir?", ["2", "3", "6", "8"], 3, "Ortak bölenler 1, 2, 3, 6. 8, 18'i bölmez."),
 ("Üç basamaklı “4B2” sayısı hem 3'e hem 4'e kalansız bölünüyor. B hangisi olabilir?", ["1", "3", "5", "6"], 1, "4+B+2 = 3'ün katı → B = 0, 3, 6, 9. Son iki basamak 32, 4'ün katı → B = 3."),
 ("84 sayısının <b>birbirinden farklı</b> asal çarpanlarının toplamı kaçtır?", ["10", "11", "12", "14"], 2, "84 = 2² × 3 × 7 → 2 + 3 + 7 = 12."),
 ("Alanı 36 cm², kenar uzunlukları cm cinsinden doğal sayı olan kaç farklı dikdörtgen çizilebilir? (Kare de sayılacaktır.)", ["4", "5", "6", "9"], 1, "1×36, 2×18, 3×12, 4×9, 6×6 → 5."),
 ("48 kg pirinç ve 60 kg bulgur, birbirine karıştırılmadan ve hiç artmadan <b>en büyük</b> eşit kütleli torbalara konacak. Toplam kaç torba gerekir?", ["9", "12", "27", "108"], 0, "OBEB(48, 60) = 12 kg. 48÷12 + 60÷12 = 4 + 5 = 9."),
 (f"{k(9,10)} + {k(11,12)} işleminin sonucu aşağıdakilerden hangisine <b>en yakındır</b>?", [f"{k(1,2)}", "1", f"1 {k(1,2)}", "2"], 3, "İki kesir de 1'e çok yakın: 1 + 1 = 2."),
 ("En küçük iki basamaklı asal sayı ile çift olan tek asal sayının çarpımı kaçtır?", ["20", "26", "22", "33"], 2, "11 × 2 = 22."),
 ("7 m kurdele 4 kişiye eşit paylaştırılıyor. Her birine kaç metre düşer?", [f"1 {k(3,4)}", k(4,7), f"1 {k(1,4)}", f"2 {k(1,4)}"], 0, "7 ÷ 4 = 7/4 = 1 tam 3/4."),
 ("36,478 sayısı <b>yüzde birler</b> basamağına göre yuvarlanırsa hangisi elde edilir?", ["36,4", "36,47", "36,5", "36,48"], 3, "Sağındaki rakam 8 ≥ 5 → 7, 8 olur: 36,48."),
 (f"Bir sürahinin {k(5,6)}'sı su doludur. Sürahinin {k(1,4)}'ü kadar su içilirse ne kadarı dolu kalır?", [k(1,2), k(7,12), k(2,3), k(4,10)], 1, "5/6 − 1/4 = 10/12 − 3/12 = 7/12."),
 ('<div class="metin"><span class="bas">60 kez atılan zarın sonuçları</span>1: 8 · 2: 12 · 3: 9 · 4: 11 · 5: 14 · 6: 6</div>Buna göre 5 gelmesinin <b>deneysel olasılığı</b> kaçtır?', [k(1,6), k(1,5), k(7,30), k(14,46)], 2, "14/60 = 7/30. 1/6 teorik olasılıktır."),
 (f"6 litre süt, {k(3,4)} litrelik şişelere doldurulacak. Kaç şişe gerekir?", ["8", f"4 {k(1,2)}", "6", "9"], 0, "6 ÷ 3/4 = 6 × 4/3 = 8."),
 (f"Bir bahçenin {k(2,3)}'üne sebze ekilmiştir. Sebze ekilen kısmın {k(3,5)}'i domatestir. Domates bahçenin kaçta kaçıdır?", [k(5,8), k(2,5), k(1,15), k(4,15)], 1, "Kesrin kesri → çarpma: 2/3 × 3/5 = 6/15 = 2/5."),
 (f"240 sayfalık bir kitabın {k(3,8)}'i okundu. Geriye kaç sayfa kaldı?", ["90", "120", "150", "160"], 2, "Okunan 240 ÷ 8 × 3 = 90. Kalan 240 − 90 = 150."),
 (f"Parasının {k(2,5)}'i 80 TL olan Mert'in tamamı kaç TL'dir?".replace("Mert'in tamamı", "Mert'in tüm parası"), ["32", "120", "160", "200"], 3, "Parça belli: 80 ÷ 2 × 5 = 200."),
]
SON5 = ["“Tekrar birlikte” EKOK, “en büyük eşit parça” OBEB.", "Toplama-çıkarmada paydayı eşitle; çarpmada düz çarp; bölmede ikinciyi ters çevir.",
        "Bütün belli: paydaya böl, payla çarp. Parça belli: paya böl, paydayla çarp.", "Yuvarlarken hemen sağdaki rakama bak: 5 ve üstü artırır.", "Deneysel olasılık = gerçekleşen ÷ toplam deneme."]
Q = {
 "det": [
  {"title": "Birlikte çalan ziller", "story": "Bir lamba 6 saniyede, diğeri 8 saniyede bir yanıyor. İkisi aynı anda yandı.", "clues": ["“Tekrar birlikte” soruluyor.", "En küçük ortak kat aranıyor."], "q": "Kaç saniye sonra tekrar birlikte yanarlar?", "o": ["14", "24", "36", "48"], "a": 1, "ex": "EKOK(6, 8) = 24."},
  {"title": "Kayıp bilyeler", "story": "Ali bilyelerinin 3/7'sini kaybetti. Kaybettiği bilye sayısı 12.", "clues": ["Parça belli: 12.", "Bütün soruluyor."], "q": "Ali'nin başta kaç bilyesi vardı?", "o": ["21", "24", "28", "36"], "a": 2, "ex": "12 ÷ 3 × 7 = 28."}],
 "dy": [
  {"q": "1 asal sayıdır.", "a": 1, "ex": "Yanlış. En küçük asal 2'dir."}, {"q": "9'a bölünen her sayı 3'e de bölünür.", "a": 0, "ex": "Doğru."},
  {"q": "Bir sayının katları sonsuzdur.", "a": 0, "ex": "Doğru."}, {"q": "1/2 + 1/3 = 2/5'tir.", "a": 1, "ex": "Yanlış. 5/6."},
  {"q": "4 ÷ 1/2 işleminin sonucu 8'dir.", "a": 0, "ex": "Doğru. 4 × 2 = 8."}, {"q": "12,46 onda birler basamağına yuvarlanınca 12,4 olur.", "a": 1, "ex": "Yanlış. 6 ≥ 5 → 12,5."},
  {"q": "5 pizza 8 kişiye paylaştırılırsa herkese 5/8 düşer.", "a": 0, "ex": "Doğru."}, {"q": "Deneysel olasılık 1'den büyük olabilir.", "a": 1, "ex": "Yanlış. En fazla 1 olur."}],
 "match": [
  {"title": "Bölünebilme", "p": [["Son iki basamağa bak", "4"], ["Son rakam 0 ya da 5", "5"], ["Hem 2 hem 3", "6"], ["Rakamlar toplamı 9'un katı", "9"], ["Son rakam 0", "10"]]},
  {"title": "İşlem – sonuç", "p": [["1/4 + 1/2", "3/4"], ["2/3 × 1/2", "1/3"], ["3 ÷ 1/2", "6"], ["1 − 3/8", "5/8"], ["20'nin 2/5'i", "8"]]}],
 "fill": {"items": [
  {"t": "Yalnızca 1'e ve kendisine bölünen, 1'den büyük doğal sayıya ___ sayı denir.", "a": "asal"}, {"t": "“Tekrar birlikte” sorularında ___ bulunur.", "a": "EKOK"},
  {"t": "“En büyük eşit parça” sorularında ___ bulunur.", "a": "OBEB"}, {"t": "Kesirleri toplarken önce ___ eşitlenir.", "a": "paydalar"},
  {"t": "Kesirlerle bölmede ___ kesir ters çevrilip çarpılır.", "a": "ikinci"}, {"t": "36 sayfalık kitabın 1/4'ü ___ sayfadır.", "a": "9"}], "extra": ["birinci", "paylar", "çift", "12"]},
 "sira": [
  {"title": "Farklı paydalı kesirleri toplama adımları", "i": ["Paydaların ortak katını bul", "Kesirleri genişlet", "Payları topla", "Sonucu sadeleştir"]},
  {"title": "Deneysel olasılık bulma adımları", "i": ["Deneyi yap", "Sonuçları tabloya yaz", "Gerçekleşme sayısını toplam denemeye böl", "Sonucu yorumla"]}],
 "klasik": [
  {"q": "24 m ve 36 m'lik iki ip artmadan, eşit ve en uzun parçalara kesilecek. Bir parça kaç m, toplam kaç parça olur?", "s": "OBEB(24, 36) = 12 m. 24 ÷ 12 + 36 ÷ 12 = 2 + 3 = 5 parça.", "p": [{"t": "OBEB", "k": ["12", "obeb"]}, {"t": "Parça sayısı", "k": ["5"]}]},
  {"q": "Bir sınıfın 3/5'i kız, 12 öğrencisi erkektir. Sınıf mevcudunu bul, adımlarını yaz.", "s": "Erkekler 1 − 3/5 = 2/5. 2/5'i 12 ise tamamı 12 ÷ 2 × 5 = 30.", "p": [{"t": "Erkek kesri", "k": ["2/5"]}, {"t": "Mevcut", "k": ["30"]}]},
  {"q": "8,364 sayısını çözümle ve onda birler basamağına yuvarla.", "s": "8 + 0,3 + 0,06 + 0,004. Yüzde birler 6 ≥ 5 olduğu için 8,4.", "p": [{"t": "Çözümleme", "k": ["0,06", "0,004"]}, {"t": "Yuvarlama", "k": ["8,4"]}]}]}
