/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
tema("mat",{
id:"t3",no:"5. Tema · 24 ders saati",ad:"İstatistiksel Araştırma Süreci",ozet:"Araştırma sorusu, veri toplama, nokta grafiği, kök-yaprak gösterimi, ortalama, ortanca, tepe değer, açıklık ve yanlı yorumlar",pdf:"pdf/mat-tema3.pdf",pdfAd:"Mat6_Tema5_Istatistiksel_Arastirma.pdf",pdfSayfa:4,ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 42h38M6 42V6" stroke="var(--ink)" stroke-width="2.5"/><g fill="var(--teal)"><circle cx="14" cy="36" r="3.2"/><circle cx="22" cy="36" r="3.2"/><circle cx="22" cy="29" r="3.2"/><circle cx="30" cy="36" r="3.2"/><circle cx="30" cy="29" r="3.2"/><circle cx="30" cy="22" r="3.2"/><circle cx="38" cy="36" r="3.2"/></g><path d="M28 12h12" stroke="var(--amber)" stroke-width="3" stroke-linecap="round"/></svg>',
/* ---------- KONU ANLATIMI ---------- */
konu:[
{id:"m3s1",nav:"Araştırma Sorusu",html:`
<div class="eyebrow">Bölüm 1 · İstatistiksel araştırma süreci (MAT.6.5.1)</div>
<h2>Merak et, sor, veriyle cevapla</h2>
<p>“Sınıfımızda en çok hangi spor seviliyor?”, “6/A mı 6/B mi daha çok kitap okuyor?” Bu sorulara tahminle değil <b>veriyle</b> cevap vermek için <span class="hl">istatistiksel araştırma</span> yaparız. Araştırma dört adımda ilerler:</p>
<div class="chain"><div class="st"><b>1. Soru oluştur</b></div><span class="ar">→</span><div class="st"><b>2. Veri topla</b></div><span class="ar">→</span><div class="st"><b>3. Analiz et</b></div><span class="ar">→</span><div class="st"><b>4. Yorumla</b></div></div>
<div class="box know"><span class="bt">Her soru istatistik sorusu değildir</span><p>“Emir'in boyu kaç cm?” sorusunun <b>tek</b> cevabı vardır; veri toplamaya gerek yok. “Sınıfımızdaki öğrencilerin boyları nasıl dağılıyor?” sorusunun cevabı kişiden kişiye <b>değişir</b>; birçok veri toplamak gerekir. İstatistiksel soru, cevabı <b>değişkenlik gösteren</b> sorudur.</p></div>
<h2>İki tür araştırma sorusu</h2>
<div class="cards4">
 <div class="mini"><h4>Betimleme sorusu</h4><p>Bir grubu <b>tanımlar</b>. “Sınıfımızdaki öğrenciler haftada kaç kitap okuyor?”</p></div>
 <div class="mini"><h4>Karşılaştırma sorusu</h4><p>İki grubu <b>karşılaştırır</b>. “6/A ile 6/B'nin haftalık kitap sayıları nasıl farklılaşıyor?”</p></div>
</div>
<!--PAGE--><h2>İyi bir araştırma sorusunun özellikleri</h2>
<div class="tbl"><table>
<tr><th>Ölçüt</th><th>Anlamı</th><th>Kötü örnek → İyi örnek</th></tr>
<tr><td><b>Amacı net</b></td><td>Ne öğrenmek istediğin belli</td><td>“Spor nasıl?” → “Sınıfımızda en çok sevilen spor hangisi?”</td></tr>
<tr><td><b>Değişkeni belli</b></td><td>Neyi ölçeceğin belli</td><td>“Telefon kullanımı” → “Hafta içi günlük ekran süresi (saat)”</td></tr>
<tr><td><b>Grubu belli</b></td><td>Kimden veri toplayacağın belli</td><td>“Çocuklar” → “Okulumuzdaki 6. sınıf öğrencileri”</td></tr>
<tr><td><b>Veriyle cevaplanabilir</b></td><td>Toplanabilir veri var</td><td>“En güzel renk hangisi?” → “Sınıfta en çok sevilen renk hangisi?”</td></tr>
</table></div>
<div class="widget"><div class="wh">Etkileşimli · Bu bir istatistik sorusu mu?</div><div class="wb" data-w="istSoru"></div></div>`},

{id:"m3s2",nav:"Veri Toplama",html:`
<div class="eyebrow">Bölüm 2 · Veri toplama planı</div>
<h2>Veri nereden gelir?</h2>
<div class="cards4">
 <div class="mini"><h4>Anket</h4><p>Kendin soru hazırlayıp kişilere sorarsın. Okul, sınıf, aile anketleri.</p></div>
 <div class="mini"><h4>Gözlem / ölçüm</h4><p>Sayarak ya da ölçerek toplarsın: okul önünden geçen araç sayısı, fidan boyları.</p></div>
 <div class="mini"><h4>Hazır veri</h4><p>Başkasının topladığı veri: TÜİK, Meteoroloji, okulun kütüphane kayıtları.</p></div>
</div>
<h2>Veri türleri</h2>
<div class="tbl"><table>
<tr><th>Tür</th><th>Neye benzer?</th><th>Örnek</th></tr>
<tr><td><b>Kategorik veri</b></td><td>Sözcükle ifade edilen gruplar</td><td>Sevilen meyve, göz rengi, ulaşım şekli</td></tr>
<tr><td><b>Nicel (kesikli) veri</b></td><td>Sayılarak elde edilen sayılar</td><td>Kardeş sayısı, okunan kitap sayısı, attığı gol</td></tr>
</table></div>
<div class="box myth"><span class="bt">Dikkat</span><p>Forma numarası, telefon numarası sayı gibi görünse de <b>sayılarak</b> elde edilmez, toplanıp ortalaması alınmaz. Bunlar bir <b>etiket</b>tir; kategorik veri gibi davranır.</p></div>
<!--PAGE--><h2>Plan yap: kimden, nasıl, ne kadar?</h2>
<div class="box teach"><span class="bt">Örnek plan</span><p><b>Soru:</b> Okulumuzdaki 6. sınıf öğrencileri hafta sonu günde kaç saat ekran başında geçiriyor?<br><b>Grup:</b> 6. sınıfların tamamı (4 şube, 112 öğrenci).<br><b>Yöntem:</b> Anonim anket; tek soru: “Hafta sonu bir günde yaklaşık kaç saat ekran kullanıyorsun? (tam sayı yaz)”<br><b>Zaman:</b> Pazartesi ilk ders, sınıf öğretmenleri dağıtır.</p></div>
<div class="box myth"><span class="bt">Yanlılık tuzağı</span><p>Bu soruyu sadece <b>bilgisayar kulübündeki</b> öğrencilere sorsaydık, sonuç bütün 6. sınıfları temsil etmezdi. Veri toplanan grup, sorudaki grubu <b>temsil etmelidir</b>. Ayrıca “Sen de çok fazla ekrana bakmıyor musun?” gibi <b>yönlendiren</b> sorular yazılmamalıdır.</p></div>
<div class="rule">Doğru grup + yönlendirmeyen soru + yeterli sayıda kişi = güvenilir veri.</div>`},

{id:"m3s3",nav:"Nokta Grafiği ve Kök-Yaprak",html:`
<div class="eyebrow">Bölüm 3 · Veriyi görselleştirme</div>
<h2>Nokta grafiği</h2>
<p>Sayı doğrusu üzerinde her veri için bir nokta koyulur. Aynı değer tekrar ederse noktalar <b>üst üste</b> dizilir. Küçük veri gruplarında dağılımı bir bakışta gösterir.</p>
<div class="box life"><span class="bt">Örnek</span><p>10 öğrencinin kardeş sayıları: 0, 1, 1, 2, 1, 3, 2, 1, 0, 1. Nokta grafiğinde 1'in üstünde <b>5 nokta</b> olur; en çok tekrar eden değer hemen görülür.</p></div>
<h2>Kök-yaprak gösterimi</h2>
<p>Sayılar <b>kök</b> (onlar basamağı) ve <b>yaprak</b> (birler basamağı) diye ikiye ayrılır. Aynı köke sahip yapraklar <b>küçükten büyüğe</b> yan yana yazılır. Bu gösterim 6. sınıfta ilk kez öğrenilir.</p>
<div class="tbl"><table><tr><th>Kök</th><th>Yaprak</th></tr><tr><td>2</td><td>3 5 8</td></tr><tr><td>3</td><td>0 2 2 7</td></tr><tr><td>4</td><td>1 6</td></tr></table></div>
<p class="partnote">Anahtar: 3 | 2 = 32. Bu tablo şu verileri gösterir: 23, 25, 28, 30, 32, 32, 37, 41, 46.</p>
<!--PAGE--><h2>Kendi verinle dene</h2>
<p>Sayıları virgülle yaz; nokta grafiği, kök-yaprak gösterimi ve özet değerler anında oluşsun.</p>
<div class="widget"><div class="wh">Etkileşimli · Veri laboratuvarı</div><div class="wb" data-w="veriLab"></div></div>
<div class="box myth"><span class="bt">Sık yapılan hata</span><p>Kök-yaprakta yaprakları sıraya koymayı unutmak ya da <b>hiç yaprağı olmayan kökü</b> silmek. 50'li veri yoksa bile 5 kökü yazılır, yaprak kısmı <b>boş</b> bırakılır; böylece aradaki boşluk görünür.</p></div>`},

{id:"m3s4",nav:"Ortalama, Ortanca, Tepe Değer",html:`
<div class="eyebrow">Bölüm 4 · Veriyi özetleme</div>
<h2>Dört özet değer</h2>
<div class="cards4">
 <div class="mini"><h4>Aritmetik ortalama</h4><p>Bütün verileri topla, <b>veri sayısına</b> böl. “Herkes eşit paylaşsaydı” değeri.</p></div>
 <div class="mini"><h4>Ortanca</h4><p>Veriler <b>sıralanınca tam ortadaki</b> değer. Çift sayıda veri varsa ortadaki <b>iki</b> değerin ortalaması.</p></div>
 <div class="mini"><h4>Tepe değer</h4><p><b>En çok tekrar eden</b> değer. Kategorik veride de kullanılabilir.</p></div>
 <div class="mini"><h4>Açıklık</h4><p><b>En büyük − en küçük</b>. Verinin ne kadar <b>yayıldığını</b> gösterir.</p></div>
</div>
<div class="box teach"><span class="bt">Çözümlü örnek</span><p>Bir haftada okunan sayfa sayıları: <b>12, 30, 18, 12, 28</b><br>Sırala: 12, 12, 18, 28, 30<br>Ortalama: (12+12+18+28+30) ÷ 5 = 100 ÷ 5 = <b>20</b><br>Ortanca: ortadaki (3.) değer = <b>18</b><br>Tepe değer: <b>12</b> (2 kez)<br>Açıklık: 30 − 12 = <b>18</b></p></div>
<!--PAGE--><h2>Hangi özet değeri seçmeliyim?</h2>
<div class="tbl"><table>
<tr><th>Durum</th><th>Uygun araç</th><th>Neden?</th></tr>
<tr><td>Kategorik veri (sevilen meyve)</td><td><b>Tepe değer</b></td><td>Meyvelerin ortalaması alınamaz</td></tr>
<tr><td>Çok uç bir değer var (bir öğrenci 300 kitap)</td><td><b>Ortanca</b></td><td>Ortalama uç değerden çok etkilenir</td></tr>
<tr><td>Uç değer yok, sayılar dengeli</td><td><b>Ortalama</b></td><td>Bütün verileri hesaba katar</td></tr>
<tr><td>İki grubun ne kadar dağınık olduğu</td><td><b>Açıklık</b></td><td>Yayılmayı gösterir</td></tr>
</table></div>
<div class="box life"><span class="bt">Uç değer etkisi</span><p>5 arkadaşın harçlığı: 20, 25, 25, 30, 400 TL. Ortalama 100 TL çıkar ama hiç kimse 100 TL'ye yakın harçlık almıyor! Ortanca 25 TL ise gruba daha uygun bir “orta” değerdir.</p></div>
<div class="rule">Ortalama: topla-böl. Ortanca: sırala-ortayı al. Tepe: en çok tekrar. Açıklık: büyük − küçük.</div>`},

{id:"m3s5",nav:"Sonuç ve Karar",html:`
<div class="eyebrow">Bölüm 5 · Yorumla ve karar ver</div>
<h2>Veriden karara</h2>
<p>Analizden sonra sonucu <b>araştırma sorusuna</b> geri bağlarız: “Sorumuza cevap verdik mi?” Cevap yetersizse adımları yeniden planlarız (daha çok kişi, daha net soru, farklı grafik).</p>
<div class="box teach"><span class="bt">Karşılaştırma örneği</span><p>Günlük kitap okuma süreleri (dakika):<br><b>6/A:</b> 10, 15, 20, 20, 25, 30 → ortalama 20, ortanca 20, açıklık 20<br><b>6/B:</b> 0, 5, 10, 35, 40, 30 → ortalama 20, ortanca 20, açıklık 40<br><b>Yorum:</b> İki sınıfın ortalaması aynı ama 6/B'de okuma süreleri çok daha <b>dağınık</b>; bazı öğrenciler hiç okumuyor. Okul yönetimi 6/B'de okuma saatini artırmaya karar verebilir.</p></div>
<div class="box know"><span class="bt">Değişkenlik</span><p>Veriler arasındaki farklılığa <b>değişebilirlik</b> denir. Ortalama tek başına yetmez; açıklık ve grafik, verinin nasıl yayıldığını gösterir.</p></div>
<!--PAGE--><h2>Başkalarının yorumlarını tartış (MAT.6.5.2)</h2>
<p>Haberlerde, reklamlarda veriye dayalı iddialarla karşılaşırız. Her iddiayı kabul etmeden önce sor:</p>
<div class="tbl"><table>
<tr><th>Soru</th><th>Yakalanan hata</th></tr>
<tr><td>Veri <b>kimden</b> toplanmış?</td><td>Yanlı grup: sadece basketbol takımına sorulup “Okulun en sevdiği spor basketbol” denmesi</td></tr>
<tr><td>Kaç kişiye sorulmuş?</td><td>Az veri: 5 kişiye sorup bütün şehir hakkında konuşmak</td></tr>
<tr><td>Soru yönlendirici mi?</td><td>“Sağlıklı meyve suyumuzu sevdiniz, değil mi?”</td></tr>
<tr><td>Grafik doğru mu çizilmiş?</td><td>Ekseni 0'dan başlatmayıp küçük farkı büyük göstermek</td></tr>
<tr><td>Doğru özet değer mi seçilmiş?</td><td>Uç değer varken ortalamayla “herkes zengin” demek</td></tr>
</table></div>
<div class="widget"><div class="wh">Etkileşimli · İddia avcısı</div><div class="wb" data-w="iddiaAvi"></div></div>
<div class="rule">İddiayı ya istatistiksel gerekçeyle kabul et ya da hatasını göstererek çürüt.</div>`}
],
/* ---------- PEKİŞTİRME İSTASYONU ---------- */
q:{
det:[
{title:"Okulun en sevilen sporu",story:"Okul gazetesi “Okulumuzun en sevdiği spor basketbol!” başlığıyla haber yaptı. Muhabir Can, anketi antrenman sonrası basketbol salonundaki 30 öğrenciye uygulamış.",clues:["Okulda 480 öğrenci var.","Ankete katılanlar basketbol salonundaydı."],q:"Bu iddiadaki temel sorun nedir?",o:["Veri yanlı bir gruptan toplanmış","Ortalama yanlış hesaplanmış","Kategorik veri kullanılmış","Nokta grafiği çizilmemiş"],a:0,ex:"Basketbol salonundaki öğrenciler bütün okulu temsil etmez; veri yanlıdır."},
{title:"Zengin mahalle",story:"Bir sitede 5 ailenin aylık geliri 30, 32, 35, 38 ve 900 bin TL. Emlakçı ilanına “Sitemizde ortalama aile geliri 207 bin TL!” yazdı.",clues:["Bir aile diğerlerinden çok farklı.","Dört ailenin geliri 30-38 bin arası."],q:"Siteyi en iyi temsil eden özet değer hangisidir?",o:["Ortalama, 207 bin","Ortanca, 35 bin","Açıklık, 870 bin","Tepe değer, 900 bin"],a:1,ex:"Uç değer ortalamayı yükseltir; ortanca (35 bin) ortadaki aileyi gösterir."},
{title:"Büyüyen sütun",story:"Bir reklamdaki grafikte A markası 52, B markası 50 puan almış. Dikey eksen 48'den başladığı için A'nın sütunu B'nin iki katı uzun görünüyor.",clues:["Fark sadece 2 puan.","Eksen 0'dan başlamıyor."],q:"Grafikteki yanıltıcı durum nedir?",o:["Veriler kategorik","Eksen 0'dan başlamadığı için küçük fark büyük görünüyor","Tepe değer gösterilmemiş","Kök-yaprak kullanılmamış"],a:1,ex:"Kesik eksen küçük farkı abartır."},
{title:"Kayıp veri",story:"Ayşe 6 arkadaşının haftalık spor saatini kaydetti: 2, 4, 4, 5, ?, 7. Not defterine ortalamanın 5 olduğunu yazmıştı ama bir sayı silinmiş.",clues:["6 veri var.","Ortalama 5."],q:"Silinen sayı kaçtır?",o:["4","6","8","10"],a:2,ex:"Toplam = 6 × 5 = 30. Bilinenler 22, eksik 30 − 22 = 8."},
{title:"Hangi sınıf daha istikrarlı?",story:"Matematik kulübü iki sınıfın deneme netlerini inceledi. 6/A: 12, 14, 15, 15, 16, 18. 6/C: 4, 9, 15, 15, 20, 27.",clues:["İki sınıfın ortancası 15.","Açıklıkları farklı."],q:"Hangi yorum doğrudur?",o:["6/C daha istikrarlı","6/A'nın netleri birbirine daha yakın; açıklığı 6, 6/C'ninki 23","İki sınıf tamamen aynı","6/A'nın tepe değeri yoktur"],a:1,ex:"Açıklık küçükse veriler birbirine yakındır."}
],
dy:[
{q:"“Emir'in kaç kardeşi var?” bir istatistiksel araştırma sorusudur.",a:1,ex:"Tek cevabı var; değişkenlik yok."},
{q:"“6/A ile 6/B'nin uyku süreleri nasıl farklılaşıyor?” bir karşılaştırma sorusudur.",a:0,ex:"İki grubu karşılaştırır."},
{q:"Sevilen meyve türü kategorik veridir.",a:0,ex:"Sözcükle ifade edilen gruplar."},
{q:"Kardeş sayısı nicel (kesikli) veridir.",a:0,ex:"Sayılarak elde edilir."},
{q:"Forma numaralarının ortalaması anlamlı bir bilgidir.",a:1,ex:"Forma numarası etikettir."},
{q:"Kök-yaprak gösteriminde yapraklar küçükten büyüğe sıralanır.",a:0,ex:"Sıralama okumayı kolaylaştırır."},
{q:"Kök-yaprak gösteriminde 4 | 7 ifadesi 74 sayısını gösterir.",a:1,ex:"Kök onlar basamağıdır: 47."},
{q:"Ortanca, veriler sıralanmadan bulunabilir.",a:1,ex:"Önce sıralanmalıdır."},
{q:"Çift sayıda veride ortanca, ortadaki iki sayının ortalamasıdır.",a:0,ex:"Örnek: 4, 6 → 5."},
{q:"Tepe değer kategorik verilerde de kullanılabilir.",a:0,ex:"En çok seçilen kategori."},
{q:"Açıklık, en büyük değer ile en küçük değerin toplamıdır.",a:1,ex:"Farkıdır."},
{q:"Uç değer ortalamayı ortancadan daha çok etkiler.",a:0,ex:"Ortalama bütün değerleri toplar."},
{q:"Ortalaması aynı olan iki veri grubunun dağılımı da kesinlikle aynıdır.",a:1,ex:"Açıklıkları farklı olabilir."},
{q:"Sadece bir kulübün üyelerine yapılan anket bütün okulu temsil eder.",a:1,ex:"Yanlı örneklem."},
{q:"Ekseni 0'dan başlamayan grafik farkları olduğundan büyük gösterebilir.",a:0,ex:"Kesik eksen yanıltır."},
{q:"Araştırma sorusunu cevaplayamayan bir sonuç çıkarsa adımlar yeniden planlanmalıdır.",a:0,ex:"Süreç döngüseldir."}
],
test:[
{q:"Aşağıdakilerden hangisi istatistiksel araştırma sorusudur?",o:["Okulumuz kaç yılında açıldı?","Türkiye'nin başkenti neresidir?","Sınıfımızdaki öğrenciler günde kaç saat uyuyor?","Öğretmenimizin adı nedir?"],a:2,ex:"Cevabı kişiden kişiye değişir."},
{q:"Hangisi nicel (kesikli) veridir?",o:["Göz rengi","Doğum yeri","Okunan kitap sayısı","Sevilen ders"],a:2,ex:"Sayılarak bulunur."},
{q:"8, 3, 5, 3, 6 verilerinin aritmetik ortalaması kaçtır?",o:["3","5","6","25"],a:1,ex:"Toplam 25 ÷ 5 = 5."},
{q:"9, 2, 7, 4, 11 verilerinin ortancası kaçtır?",o:["4","7","9","6,6"],a:1,ex:"Sırala: 2, 4, 7, 9, 11 → ortadaki 7."},
{q:"3, 8, 5, 10 verilerinin ortancası kaçtır?",o:["5","6,5","8","6"],a:1,ex:"Sırala: 3, 5, 8, 10 → (5+8) ÷ 2 = 6,5."},
{q:"4, 7, 7, 2, 9, 7, 4 verilerinin tepe değeri kaçtır?",o:["4","7","9","2"],a:1,ex:"7 üç kez tekrar eder."},
{q:"15, 22, 9, 30, 18 verilerinin açıklığı kaçtır?",o:["21","30","9","18"],a:0,ex:"30 − 9 = 21."},
{q:"Kök-yaprak gösteriminde “2 | 0 4 4 9” satırı hangi verileri gösterir?",o:["2, 0, 4, 4, 9","20, 24, 24, 29","20, 4, 4, 9","02, 42, 42, 92"],a:1,ex:"Kök 2 = onlar basamağı."},
{q:"Sınıfta en çok tutulan takımı bulmak için hangi özet değer kullanılır?",o:["Ortalama","Ortanca","Tepe değer","Açıklık"],a:2,ex:"Kategorik veri: tepe değer."},
{q:"20, 22, 24, 25, 200 verilerini en iyi temsil eden “orta” değer hangisidir?",o:["Ortalama 58,2","Ortanca 24","Açıklık 180","En büyük 200"],a:1,ex:"Uç değer (200) varken ortanca daha uygun."},
{q:"5 sayının ortalaması 12'dir. Sayıların toplamı kaçtır?",o:["17","60","12","7"],a:1,ex:"5 × 12 = 60."},
{q:"Hangi anket sorusu yönlendiricidir?",o:["Kaç saat uyuyorsun?","En sevdiğin meyve hangisi?","Zararlı abur cuburları bırakmayı düşünmez misin?","Okula nasıl geliyorsun?"],a:2,ex:"Cevabı belli bir yöne iter."},
{q:"Nokta grafiğinde 3'ün üzerinde 6 nokta varsa ne anlarız?",o:["3 kişi 6 değerini seçti","6 kişinin verisi 3","Ortalama 3","Açıklık 6"],a:1,ex:"Her nokta bir veridir."},
{q:"İki sınıfın ortalaması eşit, A'nın açıklığı 5, B'nin açıklığı 25. Hangisi doğrudur?",o:["A'nın verileri daha dağınık","B'nin verileri daha dağınık","İkisi aynı dağınıklıkta","Ortalama eşitse açıklık önemsiz"],a:1,ex:"Büyük açıklık = çok yayılma."},
{q:"“Okulumuzdaki 6. sınıf öğrencilerinin hafta sonu ekran süresi” için en uygun veri toplama yolu hangisidir?",o:["Sadece bir arkadaşa sormak","Bütün 6. sınıflara anonim anket","İnternetteki bir yorumu okumak","Öğretmenin tahmini"],a:1,ex:"Doğru grup, yönlendirmeyen soru."},
{q:"Hangisi MAT.6.5.2'ye göre bir iddiayı çürütmek için güçlü bir gerekçedir?",o:["Grafiğin renkleri güzel değil","Veri sadece 4 kişiden toplanmış","Sonuç hoşuma gitmedi","Yazı tipi küçük"],a:1,ex:"Az veri genelleme için yetersizdir."}
],
match:[
{title:"Kavram eşleştir",p:[["Aritmetik ortalama","Toplam ÷ veri sayısı"],["Ortanca","Sıralanınca ortadaki değer"],["Tepe değer","En çok tekrar eden değer"],["Açıklık","En büyük − en küçük"],["Kök-yaprak","Onlar ve birler basamağına ayırma"]]},
{title:"Veri türü ve araç",p:[["Sevilen renk","Kategorik veri"],["Kardeş sayısı","Nicel (kesikli) veri"],["Forma numarası","Etiket; ortalaması alınmaz"],["Göz rengi verisinin özeti","Tepe değer"]]},
{title:"Hata avı",p:[["Sadece kulüp üyelerine anket","Yanlı grup"],["Eksen 45'ten başlıyor","Yanıltıcı grafik"],["“Değil mi?” diye biten soru","Yönlendirici soru"],["3 kişiyle şehir hakkında sonuç","Yetersiz veri"]]}
],
fill:{items:[
{t:"Cevabı kişiden kişiye değişen sorulara ___ soru denir.",a:"istatistiksel"},
{t:"Sözcükle ifade edilen gruplardan oluşan veriye ___ veri denir.",a:"kategorik"},
{t:"Veriler sıralandığında tam ortada kalan değere ___ denir.",a:"ortanca"},
{t:"En çok tekrar eden değere ___ değer denir.",a:"tepe"},
{t:"En büyük değerden en küçük değer çıkarılınca ___ bulunur.",a:"açıklık"},
{t:"Kök-yaprak gösteriminde kök ___ basamağıdır.",a:"onlar"},
{t:"Uç değer olduğunda ___ ortalamadan daha iyi temsil eder.",a:"ortanca"},
{t:"Veri toplanan grup bütün grubu temsil etmiyorsa sonuç ___ olur.",a:"yanlı"}],extra:["birler","ortalama","nicel","toplam"]},
sira:[
{title:"İstatistiksel araştırmanın adımlarını sırala.",i:["Araştırma sorusunu oluştur","Veri toplama planı yap","Veriyi topla","Grafikle göster ve özetle","Sonucu soruya bağlayıp yorumla"]},
{title:"Ortancayı bulma adımlarını sırala (7, 3, 9, 1, 5).",i:["Verileri küçükten büyüğe sırala: 1, 3, 5, 7, 9","Veri sayısını belirle: 5","Ortadaki sırayı bul: 3.","Ortanca = 5"]},
{title:"Aritmetik ortalama adımlarını sırala.",i:["Bütün verileri topla","Veri sayısını say","Toplamı veri sayısına böl","Sonucu birimiyle yaz"]}
],
klasik:[
{q:"“Öğrenciler kitap okur mu?” sorusunu iyi bir istatistiksel araştırma sorusuna dönüştür. Hangi ölçütleri sağladığını belirt.",s:"“Okulumuzdaki 6. sınıf öğrencileri haftada kaç kitap okuyor?” Amaç net, grup belli (6. sınıflar), değişken belli (haftalık kitap sayısı), veriyle cevaplanabilir ve cevaplar kişiden kişiye değişir.",p:[{t:"Grubu belirtti",k:["6. sınıf","sınıf","okul"]},{t:"Ölçülebilir değişken yazdı",k:["kaç","sayı","saat"]},{t:"Ölçütleri açıkladı",k:["net","değiş","grup","veri"]}]},
{q:"6, 9, 4, 9, 12 verilerinin ortalamasını, ortancasını, tepe değerini ve açıklığını bul.",s:"Toplam 40, ortalama 40 ÷ 5 = 8. Sıralı: 4, 6, 9, 9, 12; ortanca 9. Tepe değer 9. Açıklık 12 − 4 = 8.",p:[{t:"Ortalama 8",k:["8"]},{t:"Ortanca 9",k:["9"]},{t:"Açıklık doğru",k:["12 − 4","12-4","8"]}]},
{q:"Şu verilerin kök-yaprak gösterimini yap: 34, 21, 47, 38, 25, 31, 40, 29.",s:"2 | 1 5 9 · 3 | 1 4 8 · 4 | 0 7 (Anahtar: 3 | 4 = 34)",p:[{t:"Kökleri 2, 3, 4 yazdı",k:["2 |","3 |","4 |","2|","3|"]},{t:"Yaprakları sıraladı",k:["1 5 9","1 4 8","0 7"]}]},
{q:"Bir firma “Müşterilerimizin %100'ü ürünümüzden memnun!” diyor. Anket yalnızca ürünü tekrar alan 8 müşteriye yapılmış. Bu iddiayı değerlendir.",s:"İddia güvenilir değildir. Anket yalnızca ürünü tekrar alan, yani zaten memnun olan müşterilere yapılmış; grup yanlıdır. Ayrıca 8 kişi çok azdır. Bütün müşterilerden rastgele seçilmiş daha çok kişiye sorulmalıdır.",p:[{t:"Yanlılığı belirtti",k:["yanlı","temsil","memnun olan","tekrar alan"]},{t:"Az veriyi belirtti",k:["az","8"]},{t:"Çözüm önerdi",k:["bütün","rastgele","daha çok"]}]},
{q:"İki takımın son 5 maçtaki golleri: A: 2, 2, 3, 2, 1 · B: 0, 5, 1, 4, 0. Ortalama ve açıklıkları karşılaştırarak hangi takımın daha istikrarlı olduğunu yaz.",s:"A: ortalama 10 ÷ 5 = 2, açıklık 3 − 1 = 2. B: ortalama 10 ÷ 5 = 2, açıklık 5 − 0 = 5. Ortalamalar eşit ama A'nın açıklığı küçük; A daha istikrarlıdır.",p:[{t:"Ortalamaları 2 buldu",k:["2"]},{t:"Açıklıkları buldu",k:["5"]},{t:"A'nın istikrarlı olduğunu yazdı",k:["A"]}]}
]
}
});
