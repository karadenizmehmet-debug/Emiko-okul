/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/*derin*/tema("mat",{
id:"t5",no:"2. Tema · 33 ders saati",ad:"İşlemlerle Cebirsel Düşünme ve Değişimler",ozet:"Değişken, terim, katsayı, sabit terim; sözel ifadeyi cebirsel ifadeye çevirme, değer hesaplama, sayı ve şekil örüntülerinin kuralı, algoritmalar",pdf:"pdf/mat-tema5.pdf",pdfAd:"Mat6_Cebirsel_Dusunme.pdf",pdfSayfa:4,ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><text x="3" y="24" font-size="19" font-weight="800" fill="var(--teal)" font-family="JetBrains Mono">3x</text><text x="24" y="24" font-size="16" font-weight="800" fill="var(--ink)" font-family="JetBrains Mono">+5</text><path d="M6 32h36" stroke="var(--amber)" stroke-width="3"/><circle cx="12" cy="41" r="3" fill="var(--amber)"/><circle cx="22" cy="41" r="3" fill="var(--amber)"/><circle cx="32" cy="41" r="3" fill="var(--amber)"/></svg>',
konu:[
{id:"m5s1",nav:"Cebirsel ifade",html:`
<div class="eyebrow">Bölüm 1 · Harfler sayıların yerine (MAT.6.2.1)</div>
<h2>Bilinmeyeni harfle yazmak</h2>
<p>Bir kalem 7 TL ise 3 kalem 21 TL'dir. Peki kaç kalem alacağımızı bilmiyorsak? Kalem sayısına <b>k</b> dersek ödeyeceğimiz para <b>7·k</b> olur. Değeri değişebilen ve harfle gösterilen niceliklere <span class="hl">değişken</span> denir.</p>
<p>İçinde en az bir değişken ve işlem bulunan ifadelere <span class="hl">cebirsel ifade</span> denir: 7k, x + 4, 3a − 2, 2(n + 1).</p>
<div class="cards4">
 <div class="mini"><h4>Terim</h4><p>Cebirsel ifadede <b>+</b> veya <b>−</b> işaretiyle ayrılan her parça. 3x + 5 → terimler: <b>3x</b> ve <b>5</b>.</p></div>
 <div class="mini"><h4>Katsayı</h4><p>Değişkenin önündeki sayı. 3x → katsayı <b>3</b>. x yazılınca katsayı <b>1</b>'dir.</p></div>
 <div class="mini"><h4>Sabit terim</h4><p>Değişken içermeyen terim. 3x + 5 → sabit terim <b>5</b>.</p></div>
 <div class="mini"><h4>Çarpma gösterimi</h4><p>4 · a yerine <b>4a</b> yazılır. a · b = <b>ab</b>. Sayı her zaman <b>önde</b> yazılır.</p></div>
</div>
<div class="widget"><div class="wh">Etkileşimli · Terim avı</div><div class="wb" data-w="terimAvi"></div></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“x'in katsayısı yoktur.”</b> Var! x = 1·x olduğu için katsayısı <b>1</b>'dir. <b>“5m − 2 ifadesinin sabit terimi 2'dir.”</b> Hayır, işaretiyle birlikte <b>−2</b>'dir.</p></div>
<!--PAGE--><h2>Terimleri sayalım, benzerleri toplayalım</h2>
<p>Manavdan sabah 3 kasa, öğleden sonra 2 kasa elma aldın. Kasalarda kaç elma olduğunu bilmiyorsun ama toplam <b>5 kasa</b> aldığını biliyorsun. Bir kasadaki elma sayısına <b>e</b> dersek 3e + 2e = <b>5e</b> olur. Değişkeni aynı olan terimlere <span class="hl">benzer terim</span> denir; benzer terimlerin yalnızca <b>katsayıları</b> toplanır.</p>
<p>Peki 3 kasa elma ile 2 kasa armut? Bunlar “5 kasa elma” etmez. Aynı şekilde 3e + 2a daha kısa yazılamaz, çünkü değişkenler farklıdır.</p>
<div class="tbl"><table><tr><th>İfade</th><th>Terimler</th><th>Katsayılar</th><th>Sabit terim</th></tr><tr><td>4x + 9</td><td>4x, 9</td><td>4</td><td>9</td></tr><tr><td>y − 6</td><td>y, −6</td><td>1</td><td>−6</td></tr><tr><td>2a + 5b + 1</td><td>2a, 5b, 1</td><td>2 ve 5</td><td>1</td></tr><tr><td>7m</td><td>7m</td><td>7</td><td>yok (0)</td></tr></table></div>
<div class="box teach"><span class="bt">Adım adım: 6k + 4 + 2k − 1</span><p>1) Benzer terimleri yan yana getir: 6k + 2k + 4 − 1.<br>2) Katsayıları topla: <b>8k</b>.<br>3) Sayıları hesapla: 4 − 1 = <b>3</b>.<br>Sonuç: <b>8k + 3</b>. Artık yalnızca iki terim var.</p></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“3x + 2 = 5x olur.”</b> Hayır! 3x ile 2 benzer terim değildir. x yerine 10 yaz: 3·10 + 2 = 32, ama 5·10 = 50.</p></div>
<div class="box know"><span class="bt">Kısaca</span><p>Terim + ve − ile ayrılır. Katsayı harfin önündeki sayıdır. Harfi olmayan terim sabit terimdir. Yalnızca benzer terimler toplanır.</p></div>`},
{id:"m5s2",nav:"Sözelden cebire",html:`
<div class="eyebrow">Bölüm 2 · Çevir ve hesapla (MAT.6.2.1)</div>
<h2>Sözel ifadeyi cebirsel ifadeye çevirme</h2>
<div class="tbl"><table><tr><th>Sözel ifade</th><th>Cebirsel ifade</th></tr>
<tr><td>Bir sayının 5 fazlası</td><td>x + 5</td></tr>
<tr><td>Bir sayının 3 eksiği</td><td>x − 3</td></tr>
<tr><td>Bir sayının 4 katı</td><td>4x</td></tr>
<tr><td>Bir sayının yarısı</td><td>x/2</td></tr>
<tr><td>Bir sayının 3 katının 2 fazlası</td><td>3x + 2</td></tr>
<tr><td>Bir sayının 2 fazlasının 3 katı</td><td>3(x + 2)</td></tr>
<tr><td>Bir sayının 7 eksiğinin yarısı</td><td>(x − 7)/2</td></tr></table></div>
<div class="box teach"><span class="bt">Dikkat · Sıra önemli</span><p>“3 katının 2 fazlası”: <b>önce</b> 3 ile çarp, <b>sonra</b> 2 ekle → 3x + 2. “2 fazlasının 3 katı”: <b>önce</b> 2 ekle, <b>sonra</b> 3 ile çarp → 3(x + 2). Son yapılan işlem cümlenin <b>sonunda</b> söylenir.</p></div>
<!--PAGE--><h2>Değişkene değer ver, ifadeyi hesapla</h2>
<p>Bir cebirsel ifadenin değerini bulmak için değişkenin yerine verilen sayı yazılır ve işlem önceliğine göre hesaplanır.</p>
<div class="tbl"><table><tr><th>İfade</th><th>Değer</th><th>Hesap</th></tr>
<tr><td>2x + 1</td><td>x = 4</td><td>2·4 + 1 = <b>9</b></td></tr>
<tr><td>5a − 3</td><td>a = 2</td><td>5·2 − 3 = <b>7</b></td></tr>
<tr><td>3(n + 2)</td><td>n = 5</td><td>3·7 = <b>21</b></td></tr>
<tr><td>(m − 1)/2</td><td>m = 9</td><td>8/2 = <b>4</b></td></tr></table></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Bir taksi 20 TL açılış ücreti ve her kilometre için 15 TL alıyor. k km için ücret: <b>15k + 20</b>. 6 km için: 15·6 + 20 = <b>110 TL</b>. Burada 15 katsayı, 20 sabit terimdir.</p></div>
<!--PAGE--><h2>Problemi okurken cebire çevir</h2>
<p>Uzun bir problemi tek seferde çevirmek zordur. Önce <b>neyi bilmediğini</b> bul ve ona bir harf ver. Sonra cümleyi parça parça oku; her parçayı bir işlem olarak yaz.</p>
<div class="chain"><div class="st"><b>1. Harf ver</b><span>Defterin fiyatı d</span></div><span class="ar">→</span><div class="st"><b>2. Parçayı yaz</b><span>4 defter: 4d</span></div><span class="ar">→</span><div class="st"><b>3. Sonrakini ekle</b><span>12 TL kalem: + 12</span></div><span class="ar">→</span><div class="st"><b>4. Birleştir</b><span>4d + 12</span></div></div>
<p>Örnek: Zeynep’in <b>z</b> tane çıkartması var. Kardeşine 8 tane verdi, kalanı iki albüme eşit paylaştırdı. Önce verdi: z − 8. Sonra paylaştırdı: <b>(z − 8)/2</b>. Zeynep’in 30 çıkartması varsa her albüme (30 − 8) ÷ 2 = <b>11</b> çıkartma düşer.</p>
<div class="tbl"><table><tr><th>Durum</th><th>İfade</th><th>Değer</th></tr><tr><td>Boyu x cm olan fidan 15 cm uzadı</td><td>x + 15</td><td>x = 40 → 55 cm</td></tr><tr><td>Biletler b TL, 3 bilet alıp 200 TL verdim, para üstü</td><td>200 − 3b</td><td>b = 45 → 65 TL</td></tr><tr><td>Kısa kenarı n, uzun kenarı 12 olan dikdörtgenin çevresi</td><td>2(n + 12)</td><td>n = 5 → 34</td></tr><tr><td>Babam benim yaşımın 3 katından 2 küçük (yaşım y)</td><td>3y − 2</td><td>y = 12 → 34</td></tr></table></div>
<div class="box teach"><span class="bt">Parantez ne zaman gerekir?</span><p>Toplama ya da çıkarma <b>önce</b> yapılıp sonucun <b>tamamı</b> çarpılacak ya da bölünecekse parantez koy. “Kaleme 5 TL zam geldi, sonra 6 tane aldım” → <b>6(k + 5)</b>.</p></div>
<div class="box myth"><span class="bt">Dikkat</span><p>“Bir sayının 7 eksiği” <b>x − 7</b>’dir, 7 − x değil. Çıkarmada sıra değişirse sonuç da değişir.</p></div>`},
{id:"m5s3",nav:"Örüntüler",html:`
<div class="eyebrow">Bölüm 3 · Kuralı bul (MAT.6.2.2)</div>
<h2>Sayı örüntülerinin kuralı</h2>
<div class="vidkutu"><div class="vh">🎬 Video · Örüntünün kuralını bulmak <span>1 dk 33 sn</span></div><video controls playsinline preload="none" poster="video/oruntu.jpg?s=2" src="video/oruntu.mp4?s=2"></video></div>
<p>Belirli bir kurala göre devam eden sayı ya da şekil dizisine <span class="hl">örüntü</span> denir. Örüntüdeki her elemana <b>terim</b>, kaçıncı terim olduğuna <b>adım (n)</b> denir.</p>
<div class="tbl"><table><tr><th>n</th><td>1</td><td>2</td><td>3</td><td>4</td><td>…</td><td>n</td></tr>
<tr><th>Terim</th><td>5</td><td>8</td><td>11</td><td>14</td><td>…</td><td><b>3n + 2</b></td></tr></table></div>
<div class="chain"><div class="st"><b>1. Farkı bul</b><span>8−5 = 3</span></div><span class="ar">→</span><div class="st"><b>2. Fark = katsayı</b><span>3n</span></div><span class="ar">→</span><div class="st"><b>3. Düzelt</b><span>3·1 = 3, 5'e 2 eksik → +2</span></div><span class="ar">→</span><div class="st"><b>Kural</b><span>3n + 2</span></div></div>
<div class="box teach"><span class="bt">Kontrol et</span><p>n = 4 için 3·4 + 2 = 14 ✓. 20. terim: 3·20 + 2 = <b>62</b>. Kuralı bulunca istediğin terimi tek işlemle hesaplarsın!</p></div>
<!--PAGE--><h2>Şekil örüntüleri</h2>
<div class="widget"><div class="wh">Etkileşimli · Kibrit örüntüsü</div><div class="wb" data-w="oruntuKibrit"></div></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Her adımda 3 artıyorsa kural n + 3'tür.”</b> Hayır! Sabit artış miktarı <b>n'nin katsayısı</b> olur: 3n + (düzeltme sayısı).</p></div>
<!--PAGE--><h2>Kuralı bulmanın yolu: iki örnek</h2>
<p>Bir salonda ilk sırada 6, ikinci sırada 10, üçüncü sırada 14 koltuk var. 15. sırada kaç koltuk olduğunu tek tek saymadan bulabiliriz.</p>
<div class="tbl"><table><tr><th>Adım</th><th>Yaptığımız</th><th>Sonuç</th></tr><tr><td>1</td><td>Farkı bul: 10 − 6</td><td>4</td></tr><tr><td>2</td><td>Farkı n ile çarp</td><td>4n</td></tr><tr><td>3</td><td>n = 1 dene: 4·1 = 4, ilk terim 6</td><td>2 eksik → + 2</td></tr><tr><td>4</td><td>Kuralı yaz</td><td><b>4n + 2</b></td></tr><tr><td>5</td><td>Kontrol, n = 3: 4·3 + 2</td><td>14 ✓</td></tr><tr><td>6</td><td>n = 15: 4·15 + 2</td><td><b>62 koltuk</b></td></tr></table></div>
<p>Bazen düzeltme sayısı çıkarılır. 5, 11, 17, 23 örüntüsünde fark 6’dır. 6·1 = 6, ama ilk terim 5; bir fazla geldi. Kural <b>6n − 1</b>.</p>
<h3>Bu sayı örüntüde var mı?</h3>
<p>4n + 2 örüntüsünde <b>50</b> var mı? 50 − 2 = 48, 48 ÷ 4 = 12. Sonuç doğal sayı çıktı; demek ki 50, <b>12. terimdir</b>. Peki 45? 45 − 2 = 43, 43 dörde kalansız bölünmez. <b>45 bu örüntüde yoktur.</b></p>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Kumbaranda 20 TL var ve her hafta 15 TL atıyorsun. Hafta sonundaki paran: 35, 50, 65… Kural <b>15n + 20</b>. 10. haftanın sonunda 170 TL olur.</p></div>
<div class="box know"><span class="bt">Kısaca</span><p>Fark katsayıdır, ilk terim düzeltmeyi söyler. Kural varsa 1000. terim bile tek satırda bulunur.</p></div>`},
{id:"m5s4",nav:"Algoritmalar",html:`
<div class="eyebrow">Bölüm 4 · Adım adım işlem (MAT.6.2.3)</div>
<h2>Sayı makinesi: girdi, kural, çıktı</h2>
<p>Bir problemi çözmek için izlenen <b>sıralı ve açık</b> adımlara <span class="hl">algoritma</span> denir. Bir sayı makinesi girdiye sırayla işlemler uygular. Bu adımlar bir cebirsel ifadeyle yazılabilir.</p>
<div class="widget"><div class="wh">Etkileşimli · Sayı makinesi</div><div class="wb" data-w="cebirMakine"></div></div>
<div class="tbl"><table><tr><th>Algoritma</th><th>Cebirsel ifade</th></tr>
<tr><td>1) Sayıyı al. 2) 2 ile çarp. 3) 5 ekle.</td><td>2x + 5</td></tr>
<tr><td>1) Sayıyı al. 2) 5 ekle. 3) 2 ile çarp.</td><td>2(x + 5)</td></tr>
<tr><td>1) Sayıyı al. 2) 1 çıkar. 3) 2'ye böl.</td><td>(x − 1)/2</td></tr></table></div>
<div class="box know"><span class="bt">Biliyor muydun?</span><p>“Algoritma” sözcüğü, 9. yüzyılda yaşamış matematikçi <b>el-Hârizmî</b>'nin adından gelir. Bugün bilgisayar programları da algoritmalarla yazılır.</p></div>
<div class="box teach"><span class="bt">Tersine çalış</span><p>Makine 2x + 5 kuralıyla 17 verdiyse girdi neydi? Son işlemden geri git: 17 − 5 = 12, 12 ÷ 2 = <b>6</b>.</p></div>
<!--PAGE--><h2>Algoritmayı kurmak ve geri sarmak</h2>
<p>Çay demlemek de bir algoritmadır: suyu kaynat, çayı demliğe koy, suyu ekle, bekle. Suyu eklemeden beklersen çay olmaz; yani <b>sıra önemlidir</b>. Matematikte de öyledir.</p>
<div class="tbl"><table><tr><th>Girdi</th><th>“×3, sonra −2” → 3x − 2</th><th>“−2, sonra ×3” → 3(x − 2)</th></tr><tr><td>2</td><td>4</td><td>0</td></tr><tr><td>5</td><td>13</td><td>9</td></tr><tr><td>10</td><td>28</td><td>24</td></tr></table></div>
<p>Aynı iki işlem, farklı sıra: çıktılar her satırda farklı.</p>
<h3>Çıktıdan girdiye dönmek</h3>
<p>Ayakkabını giyerken önce çorap, sonra ayakkabı giyersin. Çıkarırken tersini yaparsın: önce ayakkabı, sonra çorap. Algoritmayı geri sararken de <b>son işlemden</b> başlanır ve her işlemin <b>tersi</b> yapılır.</p>
<div class="chain"><div class="st"><b>Çıktı 34</b></div><span class="ar">→</span><div class="st"><b>+ 6 geri al</b><span>34 − 6 = 28</span></div><span class="ar">→</span><div class="st"><b>× 4 geri al</b><span>28 ÷ 4 = 7</span></div><span class="ar">→</span><div class="st"><b>Girdi 7</b></div></div>
<p>Bu makinenin kuralı 4x + 6 idi. Kontrol edelim: 4·7 + 6 = 34 ✓</p>
<div class="box teach"><span class="bt">Karar veren algoritma</span><p>Bazı algoritmalarda “eğer” vardır. Örnek: <b>Sayı çift ise 2’ye böl, tek ise 1 ekle.</b> 14 girerse 7, 9 girerse 10 çıkar. Bilgisayar oyunlarının kuralları da böyle yazılır.</p></div>
<div class="box know"><span class="bt">Kısaca</span><p>Algoritma sıralı ve açık adımlardır. Sıra değişirse ifade de değişir. Geri dönerken son işlemden başla, tersini yap.</p></div>`}
],
q:{
det:[
{title:"Kırtasiye hesabı",story:"Elif tanesi 8 TL olan defterlerden d tane ve 15 TL'lik bir kalem kutusu aldı.",clues:["Defterlerin tutarı 8·d","Kalem kutusu sabit 15 TL"],q:"Elif'in ödediği para hangi ifadeyle gösterilir?",o:["8d + 15","15d + 8","8 + d + 15","23d"],a:0,ex:"Değişken kısım 8d, sabit kısım 15."},
{title:"Taksi ücreti",story:"Bir taksi açılışta 20 TL, her kilometre için 15 TL alıyor. Ayşe 4 km yol gitti.",clues:["Ücret = 15k + 20","k = 4"],q:"Ayşe kaç TL ödedi?",o:["80","95","100","140"],a:0,ex:"15·4 + 20 = 80 TL."},
{title:"Kibrit kuleleri",story:"Ege kibritlerle yan yana kareler yapıyor: 1 kare 4, 2 kare 7, 3 kare 10 kibrit.",clues:["Her yeni kare 3 kibrit ekliyor.","İlk kare 4 kibrit."],q:"10 kare için kaç kibrit gerekir?",o:["31","30","34","40"],a:0,ex:"Kural 3n + 1 → 3·10 + 1 = 31."},
{title:"Gizli sayı",story:"Can bir sayı tuttu. Sayıyı 3 ile çarptı, sonra 4 çıkardı ve 20 buldu.",clues:["İfade: 3x − 4","Geriye doğru çöz."],q:"Can'ın tuttuğu sayı kaçtır?",o:["8","6","7","9"],a:0,ex:"20 + 4 = 24, 24 ÷ 3 = 8."},
{title:"Kumbara planı",story:"Defne'nin kumbarasında 20 TL var. Her hafta 15 TL ekliyor.",clues:["Haftalık artış 15","Başlangıç 20"],q:"Kaçıncı haftanın sonunda 170 TL'si olur?",o:["10","8","9","11"],a:0,ex:"15n + 20 = 170 → 15n = 150 → n = 10."}
],
dy:[
{q:"3x + 7 ifadesinde x'in katsayısı 3'tür.",a:0,ex:"Değişkenin önündeki sayı katsayıdır."},
{q:"x ifadesinin katsayısı 0'dır.",a:1,ex:"x = 1·x → katsayı 1."},
{q:"4a − 9 ifadesinin sabit terimi 9'dur.",a:1,ex:"İşaretiyle birlikte −9'dur."},
{q:"“Bir sayının 2 fazlasının 5 katı” 5(x + 2) ile gösterilir.",a:0,ex:"Önce 2 ekle, sonra 5 ile çarp."},
{q:"2n + 3 ifadesinin n = 4 için değeri 11'dir.",a:0,ex:"2·4 + 3 = 11."},
{q:"6, 10, 14, 18 örüntüsünün kuralı 4n + 2'dir.",a:0,ex:"Fark 4; 4·1 = 4, 6 için +2."},
{q:"a · b çarpımı ab şeklinde yazılabilir.",a:0,ex:"Değişkenler arasındaki çarpma işareti yazılmayabilir."},
{q:"x + 5 ifadesi iki terimlidir.",a:0,ex:"Terimler x ve 5."},
{q:"Algoritma adımlarının sırası değişse de sonuç hep aynı olur.",a:1,ex:"2x + 5 ile 2(x + 5) farklıdır."},
{q:"4x ile 7x benzer terimlerdir.",a:0,ex:"Değişkenleri aynıdır; toplamları 11x olur."},
{q:"5a + 3 ifadesi 8a olarak yazılabilir.",a:1,ex:"5a ile 3 benzer terim değildir."},
{q:"“12'den bir sayının çıkarılması” 12 − x ile gösterilir.",a:0,ex:"12'den x çıkarılır."},
{q:"y − 6 ifadesinde y'nin katsayısı 1'dir.",a:0,ex:"y = 1·y."},
{q:"4n + 2 örüntüsünde 50 sayısı 12. terimdir.",a:0,ex:"4·12 + 2 = 50."},
{q:"Bir algoritmada geri giderken ilk işlemden başlanır.",a:1,ex:"Son işlemden başlanır ve tersi yapılır."},
{q:"2(x + 3) ile 2x + 3 her x için aynı değeri verir.",a:1,ex:"x = 1 için 8 ve 5 olur."}
],
test:[
{q:"5m + 8 ifadesinde terimler hangileridir?",o:["5m ve 8","5 ve 8","m ve 8","5, m ve 8"],a:0,ex:"+ işareti 5m ve 8'i ayırır."},
{q:"“Bir sayının 4 katının 3 eksiği” hangisidir?",o:["4x − 3","4(x − 3)","3x − 4","x − 12"],a:0,ex:"Önce 4 katı, sonra 3 eksik."},
{q:"“Bir sayının 6 eksiğinin yarısı” hangisidir?",o:["(x − 6)/2","x/2 − 6","6 − x/2","2(x − 6)"],a:0,ex:"Önce 6 çıkar, sonra ikiye böl."},
{q:"a = 3 için 4a + 5 ifadesinin değeri kaçtır?",o:["17","12","35","20"],a:0,ex:"4·3 + 5 = 17."},
{q:"3(n − 1) ifadesinin n = 6 için değeri kaçtır?",o:["15","17","18","16"],a:0,ex:"3·5 = 15."},
{q:"2, 5, 8, 11, … örüntüsünün kuralı hangisidir?",o:["3n − 1","3n + 2","n + 3","2n + 1"],a:0,ex:"Fark 3; 3·1 = 3, 2 için −1."},
{q:"Kuralı 5n + 1 olan örüntünün 12. terimi kaçtır?",o:["61","60","66","56"],a:0,ex:"5·12 + 1 = 61."},
{q:"7, 12, 17, 22, … örüntüsünün 30. terimi kaçtır?",o:["152","150","157","147"],a:0,ex:"Kural 5n + 2 → 5·30 + 2 = 152."},
{q:"“Sayıyı al, 5 ekle, 3 ile çarp.” algoritmasının ifadesi hangisidir?",o:["3(x + 5)","3x + 5","5x + 3","x + 15"],a:0,ex:"Önce ekleme yapıldığı için parantez gerekir."},
{q:"Bir sayı makinesi 2x − 1 kuralıyla çalışıyor ve 13 çıktısı verdi. Girdi kaçtır?",o:["7","6","8","25"],a:0,ex:"13 + 1 = 14, 14 ÷ 2 = 7."},
{q:"6k + 4 + 2k − 1 ifadesinin en sade hâli hangisidir?",o:["8k + 3","8k + 5","11k","12k + 3"],a:0,ex:"6k + 2k = 8k, 4 − 1 = 3."},
{q:"b TL'lik 3 bilet alıp 200 TL veren kişinin para üstü hangi ifadedir?",o:["200 − 3b","3b − 200","200 − b","3(200 − b)"],a:0,ex:"Biletler 3b eder, 200'den çıkarılır."},
{q:"Kısa kenarı n cm, uzun kenarı 12 cm olan dikdörtgenin çevresi hangisidir?",o:["2(n + 12)","n + 12","12n","2n + 12"],a:0,ex:"Çevre = 2 × (kısa + uzun)."},
{q:"6, 10, 14, … koltuk düzeninde 15. sırada kaç koltuk vardır?",o:["62","60","66","58"],a:0,ex:"Kural 4n + 2 → 62."},
{q:"Kuralı 7n − 3 olan örüntünün ilk üç terimi hangisidir?",o:["4, 11, 18","7, 14, 21","4, 7, 10","10, 17, 24"],a:0,ex:"7−3, 14−3, 21−3."},
{q:"“4 ile çarp, 6 ekle” makinesinden 34 çıktı. Girdi kaçtır?",o:["7","10","8","28"],a:0,ex:"34 − 6 = 28, 28 ÷ 4 = 7."}
],
match:[
{title:"Sözel ve cebirsel",p:[["Bir sayının 9 fazlası","x + 9"],["Bir sayının 9 katı","9x"],["Bir sayının 9 eksiği","x − 9"],["Bir sayının dokuzda biri","x/9"],["Bir sayının 2 katının 9 fazlası","2x + 9"]]},
{title:"Örüntü ve kural",p:[["3, 5, 7, 9","2n + 1"],["4, 8, 12, 16","4n"],["5, 9, 13, 17","4n + 1"],["2, 7, 12, 17","5n − 3"],["6, 9, 12, 15","3n + 3"]]},
{title:"Algoritma ve ifade",p:[["Al, 3 ile çarp, 2 çıkar","3x − 2"],["Al, 2 çıkar, 3 ile çarp","3(x − 2)"],["Al, 2 ekle, 3'e böl","(x + 2)/3"],["Al, 3'e böl, 2 ekle","x/3 + 2"],["Al, 3 ekle, 2 ile çarp","2(x + 3)"]]}
],
fill:{items:[
{t:"Değeri değişebilen ve harfle gösterilen niceliğe ___ denir.",a:"değişken"},
{t:"Değişkenin önündeki sayıya ___ denir.",a:"katsayı"},
{t:"Değişken içermeyen terime ___ terim denir.",a:"sabit"},
{t:"Belirli bir kurala göre devam eden diziye ___ denir.",a:"örüntü"},
{t:"Bir problemi çözmek için sıralı ve açık adımlara ___ denir.",a:"algoritma"},
{t:"Örüntüde ardışık terimler arasındaki sabit fark, n'nin ___ olur.",a:"katsayısı"}
],extra:["terim","üs","bölen","eşitlik"]},
sira:[
{title:"Örüntünün kuralını bulma adımları.",i:["Ardışık terimler arasındaki farkı bul","Farkı n'nin katsayısı olarak yaz","İlk terimle karşılaştırıp sabit sayıyı bul","Kuralı başka bir terimle kontrol et"]},
{title:"Algoritma: 3(x + 4) için girdi 2.",i:["Girdi olarak 2'yi al","4 ekle: 6","3 ile çarp: 18","Çıktıyı yaz: 18"]},
{title:"4x + 6 makinesinden 34 çıktı. Girdiyi bul.",i:["Çıktıyı yaz: 34","Son işlemi geri al: 34 − 6 = 28","Çarpmayı geri al: 28 ÷ 4 = 7","Kontrol et: 4·7 + 6 = 34"]}
],
klasik:[
{q:"“Bir sayının 3 katının 4 eksiği” ile “Bir sayının 4 eksiğinin 3 katı” ifadelerini cebirsel olarak yazınız; x = 10 için değerlerini karşılaştırınız.",s:"3x − 4 ve 3(x − 4). x = 10 için 26 ve 18. İşlem sırası farklı olduğu için sonuçlar farklıdır.",p:[{t:"Birinci ifade",k:["3x − 4","3x-4"]},{t:"İkinci ifade",k:["3(x − 4)","3(x-4)"]},{t:"Değerler",k:["26","18"]}]},
{q:"4, 9, 14, 19, … örüntüsünün kuralını bulup 25. terimini hesaplayınız.",s:"Fark 5 → 5n. 5·1 = 5, 4 için −1 → kural 5n − 1. 25. terim: 5·25 − 1 = 124.",p:[{t:"Fark",k:["5"]},{t:"Kural",k:["5n − 1","5n-1"]},{t:"25. terim",k:["124"]}]},
{q:"Bir otopark ilk saat için 30 TL, sonraki her saat için 10 TL almaktadır. s saat (s ≥ 1) için ücreti cebirsel ifadeyle yazınız ve 5 saat için ücreti bulunuz.",s:"İlk saat 30, kalan (s − 1) saat 10'ar TL: 30 + 10(s − 1) = 10s + 20. 5 saat: 70 TL.",p:[{t:"İfade",k:["10s + 20","10(s − 1)","10(s-1)","10s+20"]},{t:"Hesap",k:["70"]},{t:"Açıklama",k:["ilk saat","sonraki"]}]},
{q:"5, 11, 17, 23, … örüntüsünde 95 sayısı var mıdır? Kuralı bularak açıklayınız.",s:"Fark 6, kural 6n − 1. 6n − 1 = 95 → 6n = 96 → n = 16. Evet, 95 örüntünün 16. terimidir.",p:[{t:"Kural",k:["6n − 1","6n-1"]},{t:"Geri işlem",k:["96"]},{t:"Sonuç",k:["16"]}]},
{q:"3x + 2 ile 5x ifadelerinin aynı olmadığını x yerine bir sayı yazarak gösteriniz.",s:"x = 10 için 3·10 + 2 = 32, 5·10 = 50. Değerler farklıdır; 3x ile 2 benzer terim değildir.",p:[{t:"Değer verme",k:["x =","x yerine","32"]},{t:"Karşılaştırma",k:["farklı","eşit değil","aynı değil"]},{t:"Neden",k:["benzer"]}]}
]
}
});
