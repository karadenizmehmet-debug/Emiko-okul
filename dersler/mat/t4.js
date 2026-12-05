/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
tema("mat",{
id:"t4",no:"1. Tema (2. bölüm) · 38 ders saati",ad:"Sayılar ve Nicelikler (2)",ozet:"Ondalık gösterim ve basamak değeri, kesir-bölme ilişkisi, sonlu ve devirli ondalıklar, kesir-ondalık-yüzde problemleri, uzunluk ölçme",pdf:"pdf/mat-tema4.pdf",pdfAd:"Mat6_Sayilar_ve_Nicelikler_2.pdf",pdfSayfa:5,ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><text x="4" y="22" font-size="17" font-weight="800" fill="var(--teal)" font-family="JetBrains Mono">3,5</text><path d="M6 30h18" stroke="var(--ink)" stroke-width="2.5"/><text x="9" y="44" font-size="12" font-weight="800" fill="var(--amber)" font-family="JetBrains Mono">%</text><circle cx="36" cy="30" r="10" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M36 30V20A10 10 0 0 1 46 30z" fill="var(--amber)"/></svg>',
/* ---------- KONU ANLATIMI ---------- */
konu:[
{id:"m4s1",nav:"Ondalık Gösterim",html:`
<div class="eyebrow">Bölüm 1 · Ondalık gösterimlerde basamak değeri (MAT.6.1.5)</div>
<h2>Virgülün sağında ne var?</h2>
<p>Bir bütünü 10, 100 ya da 1000 eş parçaya böldüğümüzde parçaları <b>ondalık gösterimle</b> yazabiliriz. Virgülün solu <b>tam kısım</b>, sağı <b>ondalık kısımdır</b>.</p>
<div class="tbl"><table>
<tr><th>Basamak</th><th>Kesir</th><th>Ondalık</th><th>Günlük hayat</th></tr>
<tr><td>Onda birler</td><td>1/10</td><td>0,1</td><td>1 dm = 0,1 m</td></tr>
<tr><td>Yüzde birler</td><td>1/100</td><td>0,01</td><td>1 kuruş = 0,01 TL · 1 cm = 0,01 m</td></tr>
<tr><td>Binde birler</td><td>1/1000</td><td>0,001</td><td>1 mm = 0,001 m · 1 g = 0,001 kg</td></tr>
</table></div>
<div class="box teach"><span class="bt">Çözümleme</span><p><b>4,325</b> = 4 + 3/10 + 2/100 + 5/1000<br>= 4 birlik + 3 onda birlik + 2 yüzde birlik + 5 binde birlik<br>Okunuşu: <b>dört tam binde üç yüz yirmi beş</b></p></div>
<!--PAGE--><h2>Basamak tablosu</h2>
<p>Bir sayı yaz; her basamağın değerini ve kesirlerle çözümlemesini gör.</p>
<div class="widget"><div class="wh">Etkileşimli · Basamak tablosu</div><div class="wb" data-w="basamakTab"></div></div>
<div class="box life"><span class="bt">Market fişi</span><p>Fişte <b>27,45 TL</b> yazıyor: 27 tam lira, 4 onda birlik (40 kuruş) ve 5 yüzde birlik (5 kuruş). Kuruş, liranın <b>yüzde biridir</b>.</p></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“0,7 küçüktür 0,65 çünkü 7 &lt; 65.”</b> Hayır! 0,7 = 0,70 = 70 yüzde birlik; 0,65 = 65 yüzde birlik. <b>0,7 daha büyüktür.</b> Karşılaştırırken basamak sayılarını sağa sıfır ekleyerek eşitle.</p></div>
<div class="rule">Virgülden sonra: onda birler · yüzde birler · binde birler. Sağa eklenen sıfır değeri değiştirmez.</div>`},

{id:"m4s2",nav:"Kesir ve Bölme",html:`
<div class="eyebrow">Bölüm 2 · Kesir ile bölme ilişkisi (MAT.6.1.6)</div>
<h2>Kesir çizgisi = bölme işareti</h2>
<p>3 pizzayı 4 arkadaş eşit paylaşırsa herkese <b>3 ÷ 4</b> pizza düşer. Her pizzayı 4 dilime bölersek herkes 3 dilim alır: <b>3/4 pizza</b>. Demek ki:</p>
<div class="rule">a/b = a ÷ b &nbsp;&nbsp;·&nbsp;&nbsp; 3/4 = 3 ÷ 4 = 0,75</div>
<div class="cards4">
 <div class="mini"><h4>1/2</h4><p>1 ÷ 2 = <b>0,5</b></p></div>
 <div class="mini"><h4>1/4</h4><p>1 ÷ 4 = <b>0,25</b></p></div>
 <div class="mini"><h4>3/5</h4><p>3 ÷ 5 = <b>0,6</b></p></div>
 <div class="mini"><h4>7/8</h4><p>7 ÷ 8 = <b>0,875</b></p></div>
</div>
<div class="box teach"><span class="bt">Tümevarım: önce örnekler, sonra kural</span><p>1 ÷ 3 bölmesini yap: 0,3 kalan 1 → 0,33 kalan 1 → 0,333 kalan 1… Kalan hep 1 olduğu için 3 rakamı <b>sonsuza kadar tekrar eder</b>. Bu ondalık gösterime <b>devirli ondalık</b> denir ve <b>0,3̅</b> şeklinde yazılır (tekrar eden kısmın üstüne çizgi).</p></div>
<!--PAGE--><h2>Sonlu mu, devirli mi?</h2>
<div class="tbl"><table>
<tr><th>Sonlu ondalık</th><th>Devirli ondalık</th></tr>
<tr><td>1/2 = 0,5</td><td>1/3 = 0,333… = 0,3̅</td></tr>
<tr><td>3/8 = 0,375</td><td>2/3 = 0,6̅</td></tr>
<tr><td>7/20 = 0,35</td><td>1/6 = 0,16̅</td></tr>
<tr><td>9/25 = 0,36</td><td>5/11 = 0,4̅5̅ (45 tekrar)</td></tr>
</table></div>
<div class="box know"><span class="bt">Genelleme</span><p>Kesri en sade hâline getir. Paydanın asal çarpanlarında <b>yalnızca 2 ve 5</b> varsa ondalık gösterim <b>sonludur</b> (çünkü payda 10, 100, 1000'e tamamlanabilir). Paydada 3, 7, 11 gibi başka asal çarpan varsa <b>devirlidir</b>.</p></div>
<div class="widget"><div class="wh">Etkileşimli · Kesri böl, ondalığa bak</div><div class="wb" data-w="kesirBolme"></div></div>
<!--PAGE--><h2>Ondalık örüntüler</h2>
<div class="tbl"><table>
<tr><th>Kesir</th><th>Ondalık</th><th>Örüntü</th></tr>
<tr><td>1/9, 2/9, 4/9</td><td>0,1̅ · 0,2̅ · 0,4̅</td><td>Pay tekrar eder</td></tr>
<tr><td>1/11, 2/11, 3/11</td><td>0,0̅9̅ · 0,1̅8̅ · 0,2̅7̅</td><td>9'un katları tekrar eder</td></tr>
<tr><td>1/2, 1/4, 1/8</td><td>0,5 · 0,25 · 0,125</td><td>Her adımda yarısı</td></tr>
</table></div>
<div class="box myth"><span class="bt">Dikkat</span><p>6/15 kesrinin paydasında 3 var ama önce sadeleştir: 6/15 = <b>2/5</b> = 0,4 → <b>sonlu</b>! Karar vermeden önce kesri en sade hâle getirmeyi unutma.</p></div>
<div class="rule">Sadeleştir → paydayı asal çarpanlara ayır → yalnız 2 ve 5 varsa sonlu, değilse devirli.</div>`},

{id:"m4s3",nav:"Kesirlerle İşlemler",html:`
<div class="eyebrow">Bölüm 3 · Kesirlerle dört işlem (MAT.6.1.7)</div>
<h2>Toplama ve çıkarma: paydaları eşitle</h2>
<div class="box teach"><span class="bt">Örnek</span><p>2/3 + 1/4 → paydaların EKOK'u 12 → 8/12 + 3/12 = <b>11/12</b><br>2 1/2 − 3/4 → 5/2 − 3/4 = 10/4 − 3/4 = <b>7/4 = 1 3/4</b></p></div>
<h2>Çarpma: pay ile pay, payda ile payda</h2>
<div class="box teach"><span class="bt">Örnek</span><p>2/3 × 3/5 = 6/15 = <b>2/5</b> · 4 × 3/8 = 12/8 = <b>3/2</b><br>“Bir şeyin kesri” çarpmadır: 60 TL'nin 3/4'ü = 60 × 3/4 = <b>45 TL</b></p></div>
<h2>Bölme: ikinciyi ters çevir, çarp</h2>
<div class="box teach"><span class="bt">Örnek</span><p>3/4 ÷ 1/8 = 3/4 × 8/1 = 24/4 = <b>6</b> → 3/4 litre suda 6 tane 1/8 litrelik bardak var.</p></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Çarpma her zaman büyütür.”</b> 1'den küçük bir kesirle çarpınca sonuç <b>küçülür</b>: 20 × 1/2 = 10. <b>“Bölme her zaman küçültür.”</b> 1'den küçük kesre bölünce sonuç <b>büyür</b>: 3 ÷ 1/2 = 6.</p></div>
<!--PAGE--><h2>Ondalık gösterimlerle işlemler</h2>
<div class="tbl"><table>
<tr><th>İşlem</th><th>Kural</th><th>Örnek</th></tr>
<tr><td>Toplama / çıkarma</td><td><b>Virgüller alt alta</b>, eksik basamağa 0</td><td>12,5 + 3,75 = 16,25</td></tr>
<tr><td>Çarpma</td><td>Virgülsüz çarp; çarpanlardaki toplam ondalık basamak kadar virgül koy</td><td>1,2 × 0,3 = 0,36</td></tr>
<tr><td>10, 100, 1000 ile çarpma</td><td>Virgül <b>sağa</b> 1, 2, 3 basamak</td><td>3,45 × 100 = 345</td></tr>
<tr><td>10, 100, 1000'e bölme</td><td>Virgül <b>sola</b> 1, 2, 3 basamak</td><td>52 ÷ 100 = 0,52</td></tr>
</table></div>
<div class="box life"><span class="bt">Tahmin et, sonra hesapla</span><p>Kilosu 18,75 TL olan elmadan 2,4 kg alırsan yaklaşık <b>19 × 2 = 38</b>, biraz fazlası ödersin. Gerçek sonuç: 18,75 × 2,4 = <b>45 TL</b>. Tahmin 0,4 kg'ı hesaba katmadığı için düşük kaldı; sonucun mantıklı olduğunu tahminle kontrol et.</p></div>`},

{id:"m4s4",nav:"Yüzde Problemleri",html:`
<div class="eyebrow">Bölüm 4 · Yüzde (MAT.6.1.7)</div>
<h2>Yüzde = paydası 100 olan kesir</h2>
<p>%25 “yüzde yirmi beş” diye okunur ve <b>25/100</b> demektir. Bir bütünü 100 eş parçaya böldüğümüzde 25 parçasını alırız.</p>
<div class="tbl"><table>
<tr><th>Yüzde</th><th>Kesir</th><th>Ondalık</th></tr>
<tr><td>%50</td><td>1/2</td><td>0,5</td></tr><tr><td>%25</td><td>1/4</td><td>0,25</td></tr><tr><td>%20</td><td>1/5</td><td>0,2</td></tr><tr><td>%10</td><td>1/10</td><td>0,1</td></tr><tr><td>%75</td><td>3/4</td><td>0,75</td></tr><tr><td>%1</td><td>1/100</td><td>0,01</td></tr>
</table></div>
<div class="box know"><span class="bt">%1 stratejisi</span><p>Önce bütünün <b>%1'ini</b> bul (100'e böl), sonra istenen yüzde ile çarp.<br>240 TL'nin %15'i: %1 = 240 ÷ 100 = 2,4 → %15 = 2,4 × 15 = <b>36 TL</b>.</p></div>
<!--PAGE--><h2>Yüzde ızgarası</h2>
<div class="widget"><div class="wh">Etkileşimli · Yüzde ızgarası</div><div class="wb" data-w="yuzdeIzgara"></div></div>
<h2>İndirim ve zam</h2>
<div class="box teach"><span class="bt">İndirim</span><p>400 TL'lik ayakkabıya <b>%20 indirim</b>: %1 = 4 TL, %20 = 80 TL. Yeni fiyat 400 − 80 = <b>320 TL</b>. Kısa yol: %80'ini öde → 400 × 0,8 = 320.</p></div>
<div class="box teach"><span class="bt">Kesir mi, yüzde mi büyük?</span><p>3/5 mi, %55 mi? 3/5 = 60/100 = %60 → <b>3/5 daha büyük</b>. Karşılaştırmak için hepsini aynı biçime (yüzde ya da ondalık) çevir.</p></div>
<div class="box myth"><span class="bt">Tuzak</span><p>%10 zam ve sonra %10 indirim fiyatı eski hâline <b>getirmez</b>! 100 TL → %10 zam → 110 TL → %10 indirim (11 TL) → <b>99 TL</b>. Çünkü indirim yeni fiyat üzerinden yapılır.</p></div>`},

{id:"m4s5",nav:"Uzunluk Ölçme",html:`
<div class="eyebrow">Bölüm 5 · Standart uzunluk birimleri (MAT.6.1.8)</div>
<h2>Metre: uzunluğun ölçütü</h2>
<p>Uzunluk ölçmede temel birim <b>metre (m)</b>dir. Metreden büyük ve küçük birimler metreye göre tanımlanır.</p>
<div class="tbl"><table>
<tr><th>Birim</th><th>Sembol</th><th>Metreye göre</th></tr>
<tr><td>kilometre</td><td>km</td><td>1 km = 1000 m</td></tr>
<tr><td>hektometre</td><td>hm</td><td>1 hm = 100 m</td></tr>
<tr><td>dekametre</td><td>dam</td><td>1 dam = 10 m</td></tr>
<tr><td><b>metre</b></td><td><b>m</b></td><td><b>1 m</b></td></tr>
<tr><td>desimetre</td><td>dm</td><td>1 m = 10 dm</td></tr>
<tr><td>santimetre</td><td>cm</td><td>1 m = 100 cm</td></tr>
<tr><td>milimetre</td><td>mm</td><td>1 m = 1000 mm</td></tr>
</table></div>
<div class="rule">Büyük birimden küçüğe: çarp. Küçük birimden büyüğe: böl.</div>
<!--PAGE--><h2>Dönüştür ve karşılaştır</h2>
<div class="box teach"><span class="bt">Örnekler</span><p>3,5 km = 3,5 × 1000 = <b>3500 m</b><br>2400 m = 2400 ÷ 1000 = <b>2,4 km</b><br>1,25 m = <b>12,5 dm</b> = <b>125 cm</b> = <b>1250 mm</b><br>48 cm = 48 ÷ 100 = <b>0,48 m</b></p></div>
<div class="box life"><span class="bt">Hangi birim uygun?</span><p>Karıncanın boyu → <b>mm</b> · Kalemin boyu → <b>cm</b> · Sınıfın uzunluğu → <b>m</b> · Akşehir–Konya yolu → <b>km</b>. Uygun birim seçmek, sonucu anlaşılır kılar.</p></div>
<div class="box myth"><span class="bt">Karşılaştırma tuzağı</span><p>“1200 m mi, 1,5 km mi daha uzun?” Önce <b>aynı birime</b> çevir: 1,5 km = 1500 m → 1,5 km daha uzun. Farklı birimdeki sayıları doğrudan karşılaştırma!</p></div>
<div class="box know"><span class="bt">Vücudun cetvel</span><p>Bir adımın yaklaşık 60-70 cm, karışın yaklaşık 15-20 cm'dir. Sınıfı adımlayarak tahmin et, sonra şerit metreyle ölç ve tahminini yargıla.</p></div>`}
],
/* ---------- PEKİŞTİRME İSTASYONU ---------- */
q:{
det:[
{title:"Fişteki gizem",story:"Zeynep'in market fişinde ekmek 12,5 TL, süt 34,75 TL, peynir 98,05 TL yazıyor. Kasada 150 TL verdi.",clues:["Toplam = 12,5 + 34,75 + 98,05","Virgüller alt alta yazılır."],q:"Zeynep kaç TL para üstü alır?",o:["4,70 TL","5,70 TL","14,70 TL","4,07 TL"],a:0,ex:"Toplam 145,30 TL; 150 − 145,30 = 4,70 TL."},
{title:"Pizza paylaşımı",story:"5 pizza 8 kişiye eşit paylaştırılacak. Ali “herkese 0,625 pizza düşer” diyor, Ece ise “5/8 pizza” diyor.",clues:["Kesir çizgisi bölme demektir.","5 ÷ 8 bölmesi yapılabilir."],q:"Kim haklıdır?",o:["Yalnız Ali","Yalnız Ece","İkisi de; 5/8 = 5 ÷ 8 = 0,625","İkisi de yanlış"],a:2,ex:"5/8 = 0,625 aynı sayının iki gösterimidir."},
{title:"Bitmeyen bölme",story:"Kerem 2/3 kesrini ondalığa çevirirken bölmeyi bir türlü bitiremedi: 0,6666… Defterine “hesap makinem bozuk” yazdı.",clues:["Paydada 3 var.","Kalan hep 2 çıkıyor."],q:"Doğru açıklama hangisidir?",o:["Hesap makinesi bozuk","2/3 devirli ondalıktır: 0,6̅","2/3 = 0,6 sonlu ondalık","Bölme yanlış yapılmış"],a:1,ex:"Paydada 2 ve 5 dışında asal çarpan (3) var; devirlidir."},
{title:"Hangi indirim?",story:"Aynı mont iki mağazada 600 TL. A mağazası %25 indirim, B mağazası 140 TL indirim yapıyor.",clues:["%1 = 6 TL.","%25 = 6 × 25"],q:"Hangi mağaza daha ucuzdur?",o:["A, 450 TL","B, 460 TL","İkisi eşit","B, 440 TL"],a:0,ex:"A: 600 − 150 = 450 TL; B: 600 − 140 = 460 TL."},
{title:"Koşu parkuru",story:"Okul bahçesindeki parkurun bir turu 400 m. Mert 6 tur, Defne 2,5 km koştu.",clues:["1 km = 1000 m","6 × 400 = ?"],q:"Kim daha çok koştu, fark kaç metre?",o:["Mert, 100 m","Defne, 100 m","Defne, 1000 m","Eşit"],a:1,ex:"Mert 2400 m, Defne 2500 m; Defne 100 m fazla."}
],
dy:[
{q:"0,4 ile 4/10 aynı sayıyı gösterir.",a:0,ex:"Onda dört."},
{q:"2,305 sayısında 3 rakamı yüzde birler basamağındadır.",a:1,ex:"3 onda birler, 0 yüzde birler, 5 binde birler basamağındadır."},
{q:"0,8 sayısı 0,75 sayısından büyüktür.",a:0,ex:"0,80 > 0,75."},
{q:"3/4 kesri 3 ÷ 4 bölmesinin sonucudur.",a:0,ex:"Kesir çizgisi bölmedir."},
{q:"1/3 kesrinin ondalık gösterimi sonludur.",a:1,ex:"0,3̅ devirlidir."},
{q:"Paydası yalnız 2 ve 5 çarpanlarından oluşan sade kesirler sonlu ondalıktır.",a:0,ex:"Genelleme."},
{q:"6/15 kesrinin ondalık gösterimi devirlidir.",a:1,ex:"6/15 = 2/5 = 0,4 sonludur."},
{q:"Bir sayıyı 1'den küçük bir kesirle çarpınca sonuç küçülür.",a:0,ex:"20 × 1/2 = 10."},
{q:"3/4 ÷ 1/4 işleminin sonucu 3'tür.",a:0,ex:"3/4 × 4 = 3."},
{q:"%50 ile 0,5 ve 1/2 aynı değerdir.",a:0,ex:"Üçü de yarım."},
{q:"200'ün %15'i 15'tir.",a:1,ex:"%1 = 2, %15 = 30."},
{q:"%10 zam ve ardından %10 indirim fiyatı ilk hâline getirir.",a:1,ex:"100 → 110 → 99."},
{q:"1 km = 100 m'dir.",a:1,ex:"1 km = 1000 m."},
{q:"1 m = 1000 mm'dir.",a:0,ex:"Doğru."},
{q:"Küçük birimden büyük birime çevirirken çarparız.",a:1,ex:"Böleriz."},
{q:"Bir kalemin boyunu ölçmek için en uygun birim kilometredir.",a:1,ex:"Santimetre uygundur."}
],
test:[
{q:"5,047 sayısının çözümlenmiş hâli hangisidir?",o:["5 + 4/10 + 7/100","5 + 0/10 + 4/100 + 7/1000","5 + 4/100 + 7/10","50 + 4/10 + 7/100"],a:1,ex:"0 onda birler, 4 yüzde birler, 7 binde birler."},
{q:"“Üç tam yüzde on iki” hangisidir?",o:["3,012","3,12","3,120","31,2"],a:1,ex:"Yüzde on iki = 0,12."},
{q:"Hangisi en büyüktür?",o:["0,09","0,9","0,089","0,099"],a:1,ex:"0,900 en büyük."},
{q:"7/20 kesrinin ondalık gösterimi hangisidir?",o:["0,7","0,35","0,72","3,5"],a:1,ex:"7/20 = 35/100."},
{q:"Hangi kesrin ondalık gösterimi devirlidir?",o:["3/8","9/25","5/12","7/50"],a:2,ex:"12 = 2·2·3; 3 çarpanı var."},
{q:"0,4̅ hangi kesre eşittir?",o:["4/10","4/9","4/100","2/5"],a:1,ex:"Örüntü: a/9 = 0,a̅."},
{q:"2/3 + 3/4 işleminin sonucu hangisidir?",o:["5/7","17/12","5/12","6/12"],a:1,ex:"8/12 + 9/12 = 17/12."},
{q:"72 TL'nin 5/8'i kaç TL'dir?",o:["40","45","50","9"],a:1,ex:"72 ÷ 8 × 5 = 45."},
{q:"2 litre limonata 1/4 litrelik bardaklara dolduruluyor. Kaç bardak dolar?",o:["4","6","8","1/2"],a:2,ex:"2 ÷ 1/4 = 2 × 4 = 8."},
{q:"1,5 × 0,4 işleminin sonucu kaçtır?",o:["6","0,6","0,06","60"],a:1,ex:"15 × 4 = 60, iki ondalık basamak → 0,60."},
{q:"36,8 ÷ 100 işleminin sonucu kaçtır?",o:["3,68","0,368","3680","36,800"],a:1,ex:"Virgül 2 basamak sola."},
{q:"350 TL'nin %30'u kaç TL'dir?",o:["30","105","115","120"],a:1,ex:"%1 = 3,5; × 30 = 105."},
{q:"Fiyatı 250 TL olan oyuncağa %40 indirim yapılırsa yeni fiyat kaç TL olur?",o:["100","150","210","160"],a:1,ex:"İndirim 100 TL, yeni fiyat 150 TL."},
{q:"Hangisi en büyüktür?",o:["%45","2/5","0,48","9/20"],a:2,ex:"%45 = 0,45; 2/5 = 0,40; 9/20 = 0,45; 0,48 en büyük."},
{q:"4,2 km kaç metredir?",o:["42","420","4200","42 000"],a:2,ex:"× 1000."},
{q:"85 mm kaç santimetredir?",o:["0,85","8,5","850","85"],a:1,ex:"1 cm = 10 mm; 85 ÷ 10 = 8,5."}
],
match:[
{title:"Kesir · ondalık · yüzde",p:[["1/4","0,25 = %25"],["1/2","0,5 = %50"],["1/5","0,2 = %20"],["3/4","0,75 = %75"],["1/10","0,1 = %10"]]},
{title:"Basamak değeri (6,372)",p:[["6","Birler, 6"],["3","Onda birler, 3/10"],["7","Yüzde birler, 7/100"],["2","Binde birler, 2/1000"]]},
{title:"Uzunluk",p:[["1 km","1000 m"],["1 m","100 cm"],["1 cm","10 mm"],["1 dm","10 cm"],["1 dam","10 m"]]}
],
fill:{items:[
{t:"0,001'in kesir gösterimi 1/___ olur.",a:"1000"},
{t:"Kesir çizgisi ___ işlemi anlamına gelir.",a:"bölme"},
{t:"Ondalık kısmında bir ya da birkaç rakamı sonsuza kadar tekrar eden sayıya ___ ondalık denir.",a:"devirli"},
{t:"Kesirlerle toplama yapmak için önce ___ eşitlenir.",a:"paydalar"},
{t:"Kesirle bölmede ikinci kesir ters çevrilip ___ yapılır.",a:"çarpma"},
{t:"Yüzde, paydası ___ olan kesirdir.",a:"100"},
{t:"Uzunluk ölçmede temel birim ___ dir.",a:"metre"},
{t:"Küçük birimden büyük birime geçerken ___ yaparız.",a:"bölme"}],extra:["toplama","10","kilometre","sonlu"]},
sira:[
{title:"Küçükten büyüğe sırala.",i:["0,089","0,1","0,15","0,5","0,51"]},
{title:"Bir kesrin sonlu mu devirli mi olduğuna karar verme adımlarını sırala.",i:["Kesri en sade hâle getir","Paydayı asal çarpanlarına ayır","Çarpanlarda 2 ve 5 dışında sayı var mı bak","Yoksa sonlu, varsa devirli de"]},
{title:"Kısadan uzuna sırala.",i:["35 mm","5 cm","0,8 m","12 dm","0,002 km"]}
],
klasik:[
{q:"7,406 sayısını basamak değerlerini kullanarak kesirlerle çözümle ve okunuşunu yaz.",s:"7,406 = 7 + 4/10 + 0/100 + 6/1000. Okunuşu: yedi tam binde dört yüz altı.",p:[{t:"4/10 yazdı",k:["4/10"]},{t:"6/1000 yazdı",k:["6/1000"]},{t:"Okunuşu yazdı",k:["binde"]}]},
{q:"3/8 ve 5/6 kesirlerini ondalık gösterime çevir. Hangisinin sonlu hangisinin devirli olduğunu payda üzerinden açıkla.",s:"3/8 = 0,375 sonludur; 8 = 2·2·2, yalnız 2 çarpanı var. 5/6 = 0,83̅ devirlidir; 6 = 2·3, 3 çarpanı var.",p:[{t:"0,375 buldu",k:["0,375"]},{t:"5/6'yı devirli buldu",k:["0,83","devirli"]},{t:"Payda çarpanlarını açıkladı",k:["2","3","çarpan"]}]},
{q:"Bir kitap 320 sayfa. Elif ilk gün kitabın 1/4'ünü, ikinci gün kalanın %25'ini okudu. Geriye kaç sayfa kaldı?",s:"İlk gün 320 × 1/4 = 80 sayfa, kalan 240. İkinci gün 240'ın %25'i = 60 sayfa. Geriye 240 − 60 = 180 sayfa kaldı.",p:[{t:"80 sayfa buldu",k:["80"]},{t:"60 sayfa buldu",k:["60"]},{t:"180 sonucuna ulaştı",k:["180"]}]},
{q:"Bir manav kilosu 24,50 TL olan domatesten 3,2 kg satıyor. Önce sonucu tahmin et, sonra hesapla ve tahminini değerlendir.",s:"Tahmin: 25 × 3 = 75 TL civarı. Hesap: 24,50 × 3,2 = 78,40 TL. Tahmin sonuca yakın; 0,2 kg'ı hesaba katmadığı için biraz düşük kaldı.",p:[{t:"Tahmin yaptı",k:["tahmin","75","yaklaşık"]},{t:"78,40 buldu",k:["78,4"]},{t:"Tahmini değerlendirdi",k:["yakın","düşük","fark"]}]},
{q:"Ev ile okul arası 1,35 km, okul ile kütüphane arası 870 m. Evden okula, oradan kütüphaneye giden Can toplam kaç metre yürür? Kaç km eder?",s:"1,35 km = 1350 m. 1350 + 870 = 2220 m. 2220 ÷ 1000 = 2,22 km.",p:[{t:"1350 m'ye çevirdi",k:["1350"]},{t:"2220 m buldu",k:["2220"]},{t:"2,22 km yazdı",k:["2,22"]}]}
]
}
});
