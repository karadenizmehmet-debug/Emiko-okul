/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/*derin*/tema("fen",{
id:"t5",no:"5. Tema · 32 ders saati",ad:"Maddenin Ayırt Edici Özellikleri",ozet:"Genleşme ve büzülme, erime-donma-kaynama noktası, yoğunluk hesabı, suyun katı ve sıvı yoğunluğu, yoğunluk modeli",pdf:"pdf/fen-tema5.pdf",pdfAd:"Fen6_Tema5_Maddenin_Ayirt_Edici_Ozellikleri.pdf",pdfSayfa:4,ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><path d="M16 6h16M18 6v12L8 40a3 3 0 0 0 3 4h26a3 3 0 0 0 3-4L30 18V6" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 32h24l3 8H9z" fill="var(--amber)"/><circle cx="20" cy="26" r="2.5" fill="var(--amber)"/><circle cx="27" cy="22" r="1.8" fill="var(--amber)"/></svg>',
konu:[
{id:"t5s1",nav:"Genleşme ve büzülme",html:`
<div class="eyebrow">1. Bölüm · Isı ve hacim (FB.6.5.1)</div>
<h2>Maddeler ısınınca neden büyür?</h2>
<p>Sıkı kapanmış bir reçel kavanozunun metal kapağını açamadığında annen kapağı birkaç saniye <b>sıcak suya</b> tutar. Kapak birden kolayca açılır. Sihir değil, bilim! Metal kapak ısınınca biraz <b>büyümüş</b>, cama daha az sıkışmıştır.</p>
<p>Maddeler ısı alınca hacimleri artar, buna <span class="hl">genleşme</span> denir. Isı verince (soğuyunca) hacimleri azalır, buna da <span class="hl">büzülme</span> denir.</p>
<div class="chain"><div class="st"><b>Isı alır</b><span>sıcaklık artar</span></div><span class="ar">→</span><div class="st"><b>Tanecikler hızlanır</b></div><span class="ar">→</span><div class="st"><b>Boşluk artar</b></div><span class="ar">→</span><div class="st"><b>Hacim artar</b><span>genleşme</span></div></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Isınınca tanecikler büyür.”</b> Hayır! Taneciklerin boyutu <b>değişmez</b>. Tanecikler daha hızlı titreşir ve aralarındaki <b>boşluk</b> artar. Madde bu yüzden daha çok yer kaplar.</p></div>
<div class="widget"><div class="wh">Etkileşimli · Genleşme laboratuvarı</div><div class="wb" data-w="genlesme"></div></div>
<!--PAGE--><h2>Katı, sıvı ve gaz farklı genleşir</h2>
<p>Katılar, sıvılar ve gazların hepsi genleşir. Aynı sıcaklık artışında en çok <b>gazlar</b>, en az <b>katılar</b> genleşir.</p>
<div class="rule">Genleşme miktarı: <b>Gaz &gt; Sıvı &gt; Katı</b></div>
<p>Aynı hâldeki farklı maddeler de farklı miktarda genleşir. Örneğin eşit uzunluktaki alüminyum ve demir çubuklar aynı miktar ısıtılırsa alüminyum <b>daha çok</b> uzar. Bu yüzden genleşme, maddeyi tanımaya yardım eden bir özelliktir.</p>
<div class="tbl"><table><tr><th>Durum</th><th>Ne oluyor?</th></tr>
<tr><td>Tren rayları arasında boşluk bırakılır</td><td>Yazın raylar genleşince eğrilmesin diye</td></tr>
<tr><td>Köprülerde dişli <b>genleşme derzi</b> vardır</td><td>Köprü sıcakta uzayıp soğukta kısalabilsin diye</td></tr>
<tr><td>Elektrik telleri yazın sarkık görünür</td><td>Sıcakta teller uzar; kışın büzülüp gerilir</td></tr>
<tr><td>Termometredeki sıvı yükselir</td><td>Sıvı ısınınca genleşir</td></tr>
<tr><td>Güneşte bırakılan top daha sert olur</td><td>İçindeki hava genleşir</td></tr></table></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Sıcak bir yaz gününde araba lastikleri fazla şişirilmez. Yolda ısınan hava genleşir ve lastik içindeki basınç artar.</p></div>
<div class="box teach"><span class="bt">Deney · Balonlu şişe</span><p>Boş bir cam şişenin ağzına balon geçir. Şişeyi sıcak su dolu kaba koy: balon <b>şişer</b> (hava genleşti). Sonra buzlu suya koy: balon <b>söner</b> (hava büzüldü).</p></div>`},
{id:"t5s2",nav:"Erime, donma, kaynama",html:`
<div class="eyebrow">2. Bölüm · Hâl değişimi sıcaklıkları (FB.6.5.2)</div>
<h2>Her maddenin kendi “sıcaklık kimliği” var</h2>
<p>Buzu ısıtırsan önce erir, sonra su kaynar ve buhar olur. Saf bir maddenin hangi sıcaklıkta eriyip kaynadığı <b>o maddeye özgüdür</b>. Bu yüzden bu sıcaklıklar <b>ayırt edici özelliktir</b>.</p>
<div class="cards4">
 <div class="mini"><h4>Erime noktası</h4><p>Katı maddenin sıvı hâle geçtiği sıcaklık. Saf su için <b>0 °C</b>.</p></div>
 <div class="mini"><h4>Donma noktası</h4><p>Sıvının katı hâle geçtiği sıcaklık. Saf maddede <b>erime noktasına eşittir</b>.</p></div>
 <div class="mini"><h4>Kaynama noktası</h4><p>Sıvının her yerinden buharlaşarak gaza dönüştüğü sıcaklık. Saf su için <b>100 °C</b> (deniz seviyesinde).</p></div>
 <div class="mini"><h4>Buharlaşma</h4><p>Her sıcaklıkta, sıvının <b>yüzeyinden</b> olur. Kaynama ise belirli sıcaklıkta, sıvının <b>her yerinden</b> olur.</p></div>
</div>
<div class="rule">Saf maddede: <b>erime noktası = donma noktası</b></div>
<div class="widget"><div class="wh">Etkileşimli · Isıtma grafiği</div><div class="wb" data-w="halGrafik"></div></div>
<!--PAGE--><h2>Grafikteki düz çizginin sırrı</h2>
<p>Isıtma deneyinde ocak hep yanar, madde hep ısı alır. Ama erime ve kaynama sırasında termometre <b>yerinde sayar</b>. Çünkü verilen ısı sıcaklığı artırmaya değil, <b>hâl değiştirmeye</b> harcanır. Grafikte bu bölümler <b>yatay çizgi</b> olarak görünür.</p>
<div class="tbl"><table><tr><th>Madde</th><th>Erime noktası</th><th>Kaynama noktası</th></tr>
<tr><td>Saf su</td><td>0 °C</td><td>100 °C</td></tr>
<tr><td>Etil alkol</td><td>−114 °C</td><td>78 °C</td></tr>
<tr><td>Demir</td><td>1538 °C</td><td>2862 °C</td></tr>
<tr><td>Altın</td><td>1064 °C</td><td>2856 °C</td></tr></table></div>
<div class="box know"><span class="bt">Biliyor muydun?</span><p>Kuyumcular altının erime noktasından yararlanır. Bir bileziğin saf altın olup olmadığı, eridiği sıcaklık ve yoğunluğu ölçülerek anlaşılabilir.</p></div>
<div class="box teach"><span class="bt">Deney · Değişkenleri ayır</span><p>Aynı ocakta 100 mL ve 200 mL suyu ısıt. 200 mL su <b>daha geç</b> kaynar ama yine <b>100 °C'de</b> kaynar. <b>Miktar</b> kaynama süresini değiştirir, kaynama sıcaklığını değiştirmez. Yani kaynama noktası maddenin miktarına bağlı değildir.</p></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Ocağı kısarsak su daha düşük sıcaklıkta kaynar.”</b> Hayır. Ocak, suyun ne kadar <b>sürede</b> kaynayacağını değiştirir. Saf su deniz seviyesinde yine 100 °C'de kaynar.</p></div>
<!--PAGE--><h2>Kimlik kartından maddeyi bul</h2>
<p>Bir laboratuvarda etiketsiz üç renksiz sıvı var. Tadına bakmak ya da koklamak tehlikelidir. Onları tanımanın güvenli yolu, ısıtıp <b>kaynama noktalarını</b> ölçmektir. 78 °C’de kaynayan sıvı etil alkol, 100 °C’de kaynayan saf su olabilir.</p>
<p>Erime ve kaynama noktası bize maddenin belli bir sıcaklıkta <b>hangi hâlde</b> olduğunu da söyler. Sıcaklık erime noktasının altındaysa madde <b>katı</b>, iki nokta arasındaysa <b>sıvı</b>, kaynama noktasının üstündeyse <b>gazdır</b>.</p>
<div class="tbl"><table><tr><th>Madde</th><th>Erime</th><th>Kaynama</th><th>25 °C’de hâli</th></tr><tr><td>Etil alkol</td><td>−114 °C</td><td>78 °C</td><td>sıvı</td></tr><tr><td>Demir</td><td>1538 °C</td><td>2862 °C</td><td>katı</td></tr><tr><td>Oksijen</td><td>−219 °C</td><td>−183 °C</td><td>gaz</td></tr><tr><td>Cıva</td><td>−39 °C</td><td>357 °C</td><td>sıvı</td></tr></table></div>
<div class="box teach"><span class="bt">Adım adım: cıva −50 °C’de hangi hâlde?</span><p>1) Erime noktasına bak: −39 °C.<br>2) −50, −39’dan <b>daha soğuk</b>.<br>3) Demek ki henüz erimedi: <b>katı</b>. Çok soğuk yerlerde cıvalı termometre bu yüzden işe yaramaz.</p></div>
<div class="box myth"><span class="bt">Dikkat</span><p>Tuzlu su gibi <b>karışımların</b> belirli bir kaynama noktası yoktur; kaynarken sıcaklıkları değişmeye devam eder. Sabit sıcaklık <b>saf maddelere</b> özgüdür.</p></div>
<div class="box know"><span class="bt">Kısaca</span><p>Erime noktasının altında katı, arada sıvı, kaynama noktasının üstünde gaz. Bu noktalar miktara değil, maddenin cinsine bağlıdır.</p></div>`},
{id:"t5s3",nav:"Yoğunluk",html:`
<div class="eyebrow">3. Bölüm · Kütle ve hacim ilişkisi (FB.6.5.3 · FB.6.5.4)</div>
<h2>Bir kilo pamuk mu ağır, bir kilo demir mi?</h2>
<div class="vidkutu"><div class="vh">🎬 Video · Yoğunluk ve buzun yüzmesi <span>2 dk 8 sn</span></div><video controls playsinline preload="none" poster="video/yogunluk.jpg?s=2" src="video/yogunluk.mp4?s=2"></video></div>
<p>İkisi de 1 kg, kütleleri <b>eşit</b>! Ama 1 kg pamuk koca bir çuval doldurur, 1 kg demir avucuna sığar. Fark <b>hacimde</b>dir. Birim hacimdeki madde miktarına <span class="hl">yoğunluk</span> denir.</p>
<div class="rule">Yoğunluk = Kütle ÷ Hacim &nbsp;&nbsp; <b>d = m / V</b> &nbsp;&nbsp; birimi: <b>g/cm³</b> (veya g/mL)</div>
<div class="cards4">
 <div class="mini"><h4>Kütle (m)</h4><p>Maddenin miktarı. <b>Eşit kollu terazi</b> veya dijital terazi ile ölçülür. Birimi g, kg.</p></div>
 <div class="mini"><h4>Hacim (V)</h4><p>Maddenin kapladığı yer. Sıvılarda <b>dereceli silindir</b>, düzgün katılarda <b>en × boy × yükseklik</b>, düzensiz katılarda <b>taşırma</b> yöntemiyle bulunur.</p></div>
</div>
<div class="widget"><div class="wh">Etkileşimli · Yoğunluk laboratuvarı</div><div class="wb" data-w="yogunlukLab"></div></div>
<!--PAGE--><h2>Adım adım yoğunluk hesabı</h2>
<div class="tbl"><table><tr><th>Soru</th><th>Çözüm</th></tr>
<tr><td>Kütlesi 54 g, hacmi 20 cm³ olan maddenin yoğunluğu?</td><td>d = 54 ÷ 20 = <b>2,7 g/cm³</b> (alüminyum)</td></tr>
<tr><td>Yoğunluğu 8 g/cm³ olan 5 cm³ metalin kütlesi?</td><td>m = d × V = 8 × 5 = <b>40 g</b></td></tr>
<tr><td>Yoğunluğu 0,8 g/cm³ olan 40 g sıvının hacmi?</td><td>V = m ÷ d = 40 ÷ 0,8 = <b>50 cm³</b></td></tr>
<tr><td>Kenarı 2 cm olan küpün kütlesi 24 g. Yoğunluğu?</td><td>V = 2×2×2 = 8 cm³ → d = 24 ÷ 8 = <b>3 g/cm³</b></td></tr></table></div>
<div class="box teach"><span class="bt">Taşırma yöntemi</span><p>Dereceli silindirde 50 mL su var. Taşı içine atınca su 65 mL'ye çıktı. Taşın hacmi = 65 − 50 = <b>15 cm³</b> (1 mL = 1 cm³).</p></div>
<h2>Hipotez: Miktar yoğunluğu değiştirir mi?</h2>
<p>Bir öğrenci “Büyük demir parçasının yoğunluğu küçük parçadan fazladır.” diye düşündü. Ölçtü: 10 cm³ demir 79 g, 20 cm³ demir 158 g. İkisinde de d = <b>7,9 g/cm³</b>. Hipotezi <b>yanlışlandı</b>.</p>
<div class="rule">Aynı sıcaklıkta aynı saf maddenin yoğunluğu, miktarı ne olursa olsun <b>sabittir</b>. Bu yüzden yoğunluk <b>ayırt edici özelliktir</b>.</div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Kütlesi büyük olanın yoğunluğu da büyüktür.”</b> Hayır! Kocaman bir kütük, küçük bir çividen ağırdır ama tahta suda yüzer, demir çivi batar. Tahtanın yoğunluğu daha <b>küçüktür</b>.</p></div>`},
{id:"t5s4",nav:"Suyun sıra dışı hâli",html:`
<div class="eyebrow">4. Bölüm · Suyun katı ve sıvı yoğunluğu (FB.6.5.5)</div>
<h2>Buz neden suda yüzer?</h2>
<p>Çoğu madde donunca büzülür, yoğunluğu artar. Su ise <b>tersini</b> yapar! Su donarken tanecikleri düzenli ama aralıklı bir yapı kurar ve hacmi <b>artar</b>. Kütle aynı, hacim arttı, öyleyse yoğunluk <b>azaldı</b>.</p>
<div class="tbl"><table><tr><th></th><th>Sıvı su</th><th>Buz</th></tr>
<tr><td>Yoğunluk</td><td>yaklaşık <b>1 g/cm³</b></td><td>yaklaşık <b>0,92 g/cm³</b></td></tr>
<tr><td>Donunca hacim</td><td colspan="2">yaklaşık <b>%9 artar</b> (genleşir)</td></tr>
<tr><td>Sonuç</td><td colspan="2">Buz, sudan daha az yoğun → buz suda <b>yüzer</b></td></tr></table></div>
<div class="cards4">
 <div class="mini"><h4>Göller yukarıdan donar</h4><p>Buz yüzeyde kalır, alttaki suyu bir <b>yorgan</b> gibi örter. Dipteki su donmaz; balıklar ve diğer canlılar kışı <b>yaşayarak</b> geçirir.</p></div>
 <div class="mini"><h4>Borular patlar</h4><p>Kışın su boruda donunca genleşir ve boruyu <b>çatlatır</b>. Bu yüzden borular yalıtılır.</p></div>
 <div class="mini"><h4>Kayalar parçalanır</h4><p>Kaya çatlağına dolan su donunca genleşir, çatlağı büyütür. Zamanla kaya <b>ufalanır</b>, toprak oluşumuna katkı sağlar.</p></div>
 <div class="mini"><h4>Şişe çatlar</h4><p>Ağzına kadar su dolu cam şişe derin dondurucuda <b>çatlar</b>. Dondurucuya konan kaplar tam doldurulmaz.</p></div>
</div>
<div class="box know"><span class="bt">Biliyor muydun?</span><p>Buz suya göre daha yoğun olsaydı oluşan buz dibe çöker, göller alttan üste doğru tamamen donardı. Sudaki yaşam büyük ölçüde yok olurdu. Suyun bu sıra dışı özelliği <b>canlı yaşamı</b> için çok önemlidir.</p></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Buz donunca kütlesi artar, o yüzden şişeyi patlatır.”</b> Hayır! Kütle <b>değişmez</b>, yalnızca <b>hacim</b> artar.</p></div>`},
{id:"t5s5",nav:"Yoğunluk modeli",html:`
<div class="eyebrow">5. Bölüm · Yoğunluk kulesi (FB.6.5.6)</div>
<h2>Sıvılar kendi kendine sıraya girer</h2>
<p>Birbirine karışmayan sıvılar aynı kaba dökülünce <b>katman katman</b> ayrılır. En yoğun sıvı <b>en alta</b>, en az yoğun sıvı <b>en üste</b> yerleşir. Döküş sırası önemli değildir.</p>
<div class="widget"><div class="wh">Etkileşimli · Yoğunluk kulesi</div><div class="wb" data-w="yogunlukKule"></div></div>
<div class="rule">Cismin yoğunluğu sıvınınkinden <b>küçükse yüzer</b>, <b>büyükse batar</b>, <b>eşitse askıda</b> kalır.</div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Tankerden denize sızan petrol suyun üstünde yayılır, çünkü petrolün yoğunluğu sudan küçüktür. Kurtarma ekipleri yüzeydeki petrolü bariyerlerle toplar. Zeytinyağlı salata sosunu karıştırıp bekletince yağ yine <b>üste</b> çıkar.</p></div>
<div class="box teach"><span class="bt">Model kur · Kendi kuleni yap</span><p>Şeffaf bir bardağa sırasıyla bal, renkli su ve zeytinyağı dök. Sonra içine bir üzüm, bir plastik boncuk ve bir mantar parçası at. Her cismin nerede durduğunu çiz ve yoğunluklarını sırala.</p></div>
<!--PAGE--><h2>Yüzer mi, batar mı, askıda mı kalır?</h2>
<p>Yoğunluk kulesini okumak kolaydır: her cisim, kendisinden <b>daha yoğun</b> ilk sıvının üstünde durur. Bir bardakta altta bal (1,4), ortada su (1,0), üstte zeytinyağı (0,92) olsun. İçine dört cisim bırakalım.</p>
<div class="tbl"><table><tr><th>Cisim</th><th>Yoğunluk (g/cm³)</th><th>Nerede durur?</th><th>Neden?</th></tr><tr><td>Mantar</td><td>0,24</td><td>En üstte yüzer</td><td>Üç sıvıdan da az yoğun</td></tr><tr><td>Buz</td><td>0,92 (yağa çok yakın)</td><td>Yağın içinde, suyun üstünde</td><td>Sudan az yoğun</td></tr><tr><td>Plastik boncuk</td><td>1,1</td><td>Su ile bal arasında</td><td>Sudan yoğun, baldan az yoğun</td></tr><tr><td>Demir bilye</td><td>7,9</td><td>En dipte</td><td>Hepsinden yoğun</td></tr></table></div>
<h3>Aynı madde, farklı davranış: gemi</h3>
<p>Demir çivi batar ama demirden yapılmış gemi yüzer. Geminin içi <b>hava doludur</b>. Geminin toplam kütlesini kapladığı toplam hacme bölersen sonuç 1 g/cm³’ten küçük çıkar. Gemi su alırsa hava yerine su dolar, ortalama yoğunluk büyür ve gemi batar.</p>
<div class="box teach"><span class="bt">Deney · Yumurta askıda kalır mı?</span><p>Taze yumurta musluk suyunda batar, çünkü yoğunluğu sudan biraz büyüktür. Suya kaşık kaşık tuz ekle ve karıştır. Tuzlu suyun yoğunluğu artar. Yumurtanın yoğunluğuna eşit olunca yumurta <b>askıda kalır</b>, daha fazla tuzda <b>yüzer</b>.</p></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Denizde havuzdakinden daha kolay yüzeriz. Deniz suyu tuzlu olduğu için yoğunluğu daha büyüktür ve bizi daha çok kaldırır.</p></div>`}
],
q:{
det:[
{title:"Açılmayan kavanoz",story:"Mert sıkışan metal kapaklı kavanozu açamadı. Babası kapağı 30 saniye sıcak suya tuttu ve kapak kolayca açıldı.",clues:["Kapak metal, kavanoz cam.","Sıcak su kapağı ısıttı."],q:"Kapağın açılmasının nedeni nedir?",o:["Metal kapak ısınınca genleşti","Cam ısınınca büzüldü","Kapağın kütlesi azaldı","Kapak eridi"],a:0,ex:"Isınan metal kapak genleşip biraz büyür, cama daha az sıkışır."},
{title:"Patlayan su borusu",story:"Kış tatilinden dönen bir aile bahçedeki su borusunun çatladığını gördü. Geceleri hava −8 °C'ye düşmüştü.",clues:["Boru su doluydu.","Su donunca hacmi artar."],q:"Borunun çatlamasının nedeni nedir?",o:["Su donarken genleşti","Su donarken büzüldü","Boru ısınarak genleşti","Suyun kütlesi arttı"],a:0,ex:"Su donunca hacmi yaklaşık %9 artar ve boruyu çatlatır. Kütle değişmez."},
{title:"Gizemli sıvı",story:"Laboratuvarda etiketi düşmüş bir sıvı şişesi bulundu. Isıtılan sıvı 78 °C'de kaynamaya başladı ve kaynama bitene kadar sıcaklık 78 °C'de kaldı.",clues:["Kaynama sıcaklığı sabit kaldı.","Su 100 °C'de, etil alkol 78 °C'de kaynar."],q:"Sıvı hangisi olabilir?",o:["Etil alkol","Saf su","Tuzlu su","Zeytinyağı"],a:0,ex:"Kaynama noktası ayırt edicidir. 78 °C'de sabit kaynayan saf sıvı etil alkoldür."},
{title:"Taç gerçekten altın mı?",story:"Kuyumcu, 386 g kütleli bir süs eşyasını suya batırdı. Taşan su 20 cm³ geldi. Saf altının yoğunluğu 19,3 g/cm³'tür.",clues:["d = m / V","Taşan su hacmi = cismin hacmi"],q:"Süs eşyası hakkında ne söylenebilir?",o:["d = 19,3 g/cm³; saf altın olabilir","d = 10 g/cm³; altın değil","Kütleye bakmak yeterli","Hacim ölçülemez"],a:0,ex:"386 ÷ 20 = 19,3 g/cm³. Yoğunluk saf altınla aynı, altın olabilir."},
{title:"Askıdaki yumurta",story:"Deniz bir yumurtayı musluk suyuna koydu, battı. Suya tuz ekledikçe yumurta yükseldi ve ortada durdu.",clues:["Tuz suyun yoğunluğunu artırır","Yumurta değişmedi"],q:"Yumurta ortada dururken ne söylenir?",o:["Yoğunluğu tuzlu suyunkine eşittir","Yoğunluğu tuzlu sudan büyüktür","Kütlesi azalmıştır","Hacmi artmıştır"],a:0,ex:"Yoğunluklar eşitse cisim askıda kalır."}
],
dy:[
{q:"Isınan maddelerin tanecikleri büyür.",a:1,ex:"Tanecikler büyümez; aralarındaki boşluk artar."},
{q:"Aynı sıcaklık artışında en çok gazlar genleşir.",a:0,ex:"Gaz > sıvı > katı."},
{q:"Saf maddelerde erime noktası ile donma noktası aynıdır.",a:0,ex:"Örneğin saf su 0 °C'de erir ve 0 °C'de donar."},
{q:"Su miktarı artarsa kaynama noktası yükselir.",a:1,ex:"Kaynama süresi uzar, kaynama noktası değişmez."},
{q:"Hâl değişimi sırasında saf maddenin sıcaklığı sabit kalır.",a:0,ex:"Verilen ısı hâl değişimine harcanır."},
{q:"Yoğunluğun birimi g/cm³ olabilir.",a:0,ex:"d = m / V → g / cm³."},
{q:"Büyük bir demir parçasının yoğunluğu küçük bir demir parçasınınkinden fazladır.",a:1,ex:"Aynı maddenin yoğunluğu miktara bağlı değildir."},
{q:"Buzun yoğunluğu sıvı sudan küçüktür.",a:0,ex:"Buz yaklaşık 0,92, su yaklaşık 1 g/cm³; bu yüzden buz yüzer."},
{q:"Göllerin alttan üste doğru donması canlıları korur.",a:1,ex:"Göller üstten donar; buz alttaki suyu yalıtır."},
{q:"Birbirine karışmayan sıvılarda en yoğun sıvı en üste çıkar.",a:1,ex:"En yoğun sıvı en alta yerleşir."},
{q:"Erime noktası −39 °C olan cıva, −50 °C'de katı hâldedir.",a:0,ex:"−50, erime noktasının altındadır."},
{q:"Tuzlu suyun kaynarken sıcaklığı saf su gibi sabit kalır.",a:1,ex:"Karışımların belirli kaynama noktası yoktur."},
{q:"Taze yumurta suya yeterince tuz eklenince yüzebilir.",a:0,ex:"Tuzlu suyun yoğunluğu artar."},
{q:"Demirden yapılan her cisim suda batar.",a:1,ex:"Gemi içindeki hava sayesinde yüzer."},
{q:"Sıcaklık, erime ve kaynama noktaları arasındaysa madde sıvıdır.",a:0,ex:"Erimiştir ama henüz gazlaşmamıştır."},
{q:"Donan suyun kütlesi artar.",a:1,ex:"Kütle aynı kalır, hacim artar."}
],
test:[
{q:"Demir yolu raylarının arasına boşluk bırakılmasının nedeni nedir?",o:["Yazın genleşen rayların eğrilmemesi","Trenin daha hızlı gitmesi","Rayların paslanmaması","Kışın rayların erimemesi"],a:0,ex:"Raylar sıcakta genleşir; boşluk eğrilmeyi önler."},
{q:"Aşağıdakilerden hangisi büzülmeye örnektir?",o:["Kışın elektrik tellerinin gerilmesi","Güneşte bırakılan topun sertleşmesi","Termometre sıvısının yükselmesi","Sıcak suya tutulan kapağın açılması"],a:0,ex:"Soğuyan teller büzülür, kısalır ve gerilir."},
{q:"Saf suyun deniz seviyesindeki kaynama noktası kaç °C'dir?",o:["0","50","78","100"],a:3,ex:"Saf su deniz seviyesinde 100 °C'de kaynar."},
{q:"Kütlesi 60 g, hacmi 20 cm³ olan maddenin yoğunluğu kaç g/cm³'tür?",o:["3","40","80","1200"],a:0,ex:"60 ÷ 20 = 3 g/cm³."},
{q:"Yoğunluğu 2 g/cm³ olan maddenin 15 cm³'ünün kütlesi kaç gramdır?",o:["7,5","13","17","30"],a:3,ex:"m = d × V = 2 × 15 = 30 g."},
{q:"Dereceli silindirdeki su 40 mL'den 52 mL'ye yükseldi. Atılan taşın hacmi kaç cm³'tür?",o:["12","40","52","92"],a:0,ex:"52 − 40 = 12 mL = 12 cm³."},
{q:"Hangisi maddeler için ayırt edici özellik DEĞİLDİR?",o:["Kütle","Yoğunluk","Erime noktası","Kaynama noktası"],a:0,ex:"Kütle maddenin miktarına bağlıdır; her maddede herhangi bir değerde olabilir."},
{q:"Buzun suda yüzmesinin nedeni nedir?",o:["Buzun yoğunluğunun sudan küçük olması","Buzun kütlesinin sudan küçük olması","Buzun soğuk olması","Buzun içinde hava olması"],a:0,ex:"Buz yaklaşık 0,92 g/cm³; su yaklaşık 1 g/cm³."},
{q:"Bal (1,4), su (1), zeytinyağı (0,92) aynı kaba dökülürse en üstte hangisi olur?",o:["Zeytinyağı","Su","Bal","Hepsi karışır"],a:0,ex:"En az yoğun sıvı en üste çıkar."},
{q:"Yoğunluğu 0,6 g/cm³ olan bir tahta parçası suya bırakılırsa ne olur?",o:["Yüzer","Batar","Askıda kalır","Erir"],a:0,ex:"0,6 < 1 olduğu için yüzer."},
{q:"Erime noktası 10 °C, kaynama noktası 90 °C olan madde 50 °C'de hangi hâldedir?",o:["Sıvı","Katı","Gaz","Önce gaz sonra katı"],a:0,ex:"50 °C iki nokta arasındadır."},
{q:"Oksijen −183 °C'de kaynar. Oda sıcaklığında hangi hâldedir?",o:["Gaz","Sıvı","Katı","Erimekte"],a:0,ex:"25 °C, kaynama noktasının üstündedir."},
{q:"Yoğunluğu 1,1 g/cm³ olan boncuk su (1) ve bal (1,4) bulunan kapta nerede durur?",o:["Su ile balın arasında","Suyun üstünde","Balın dibinde","Suyun tam ortasında askıda"],a:0,ex:"Sudan yoğun, baldan az yoğundur."},
{q:"Demir gemi neden yüzer?",o:["İçindeki havayla ortalama yoğunluğu sudan küçüktür","Demirin yoğunluğu sudan küçüktür","Deniz suyu demiri itmez","Gemi durdukça hafifler"],a:0,ex:"Toplam kütle ÷ toplam hacim < 1."},
{q:"Etiketsiz bir sıvıyı tanımanın güvenli yolu hangisidir?",o:["Kaynama noktasını ölçmek","Tadına bakmak","Derin derin koklamak","Kütlesini tartmak"],a:0,ex:"Kaynama noktası ayırt edicidir; kütle değildir."},
{q:"Kütlesi 158 g, hacmi 20 cm³ olan metal hangisi olabilir?",o:["Demir (7,9)","Alüminyum (2,7)","Kurşun (11,3)","Altın (19,3)"],a:0,ex:"158 ÷ 20 = 7,9 g/cm³."}
],
match:[
{title:"Kavram ve tanım",p:[["Genleşme","Isı alan maddenin hacminin artması"],["Büzülme","Isı veren maddenin hacminin azalması"],["Erime noktası","Katının sıvıya dönüştüğü sabit sıcaklık"],["Kaynama noktası","Sıvının her yerinden gaza dönüştüğü sabit sıcaklık"],["Yoğunluk","Birim hacimdeki madde miktarı"]]},
{title:"Olay ve açıklama",p:[["Köprüdeki dişli derzler","Sıcakta uzayan köprüye yer açar"],["Göllerin üstten donması","Buz sudan az yoğundur"],["Petrolün denizde yüzmesi","Petrol sudan az yoğundur"],["Taşırma yöntemi","Düzensiz cismin hacmini bulur"],["Çatlayan kaya","Çatlaktaki su donup genleşir"]]},
{title:"Sıcaklığa göre hâl",p:[["Alkol (−114 / 78), 25 °C","sıvı"],["Demir (1538 / 2862), 25 °C","katı"],["Oksijen (−219 / −183), 25 °C","gaz"]]}
],
fill:{items:[
{t:"Isı alan maddenin hacminin artmasına ___ denir.",a:"genleşme"},
{t:"Aynı ısı verildiğinde en çok ___ genleşir.",a:"gazlar"},
{t:"Saf maddede erime noktası ___ noktasına eşittir.",a:"donma"},
{t:"Yoğunluk, kütlenin ___ bölünmesiyle bulunur.",a:"hacme"},
{t:"Su donunca hacmi artar, yoğunluğu ___.",a:"azalır"},
{t:"Yoğunluğu sudan büyük olan cisimler suda ___.",a:"batar"}
],extra:["büzülme","katılar","kaynama","kütleye","artar","yüzer"]},
sira:[
{title:"Buzun ısıtılması: sıraya koy.",i:["Buz ısınır, sıcaklığı 0 °C'ye çıkar","0 °C'de buz erir, sıcaklık sabit kalır","Su ısınır, sıcaklık 100 °C'ye çıkar","100 °C'de su kaynar, sıcaklık sabit kalır","Su buharı ısınmaya devam eder"]},
{title:"Taşırma yöntemiyle yoğunluk bulma.",i:["Cismin kütlesini terazide ölç","Dereceli silindire su koy ve seviyeyi oku","Cismi suya bırak, yeni seviyeyi oku","Seviyeler farkından hacmi bul","Kütleyi hacme bölerek yoğunluğu hesapla"]},
{title:"En alttan en üste: yoğunluk kulesi",i:["Demir bilye","Bal","Su","Zeytinyağı","Mantar"]}
],
klasik:[
{q:"Göllerin yüzeyi donduğu hâlde balıkların kış boyunca yaşayabilmesini suyun özelliğiyle açıklayınız.",s:"Buzun yoğunluğu sudan küçük olduğu için buz yüzeyde kalır. Yüzeydeki buz alttaki suyu yalıtır, dipteki su donmaz ve canlılar yaşamaya devam eder.",p:[{t:"Buzun yoğunluğu küçük",k:["yoğunluk","küçük","az"]},{t:"Buz yüzeyde kalır",k:["yüzey","üst","yüzer"]},{t:"Alttaki su donmaz",k:["alt","dip","donmaz","yalıt"]}]},
{q:"Kütlesi 135 g olan bir metal küpün kenarı 3 cm'dir. Yoğunluğunu hesaplayıp işlem basamaklarını yazınız.",s:"Hacim = 3 × 3 × 3 = 27 cm³. Yoğunluk = 135 ÷ 27 = 5 g/cm³.",p:[{t:"Hacmi bulur",k:["27"]},{t:"Formülü kullanır",k:["135","böl","÷","/"]},{t:"Doğru sonuç ve birim",k:["5","g/cm"]}]},
{q:"Kaynama noktasının maddenin miktarına bağlı olup olmadığını test eden bir deney tasarlayınız.",s:"Aynı ocakta 100 mL ve 200 mL saf suyu ısıtırım, termometreyle sıcaklığı ölçerim. İkisi de 100 °C'de kaynar ama 200 mL daha geç kaynar. Kaynama noktası miktara bağlı değildir.",p:[{t:"Farklı miktarlar",k:["100","200","miktar","farklı"]},{t:"Sabit tutulan değişken",k:["aynı ocak","aynı","sabit"]},{t:"Sonuç",k:["100 °C","değişmez","bağlı değil","aynı sıcaklık"]}]},
{q:"Erime noktası 80 °C, kaynama noktası 218 °C olan bir maddenin 25 °C, 100 °C ve 250 °C'deki hâlini yazınız.",s:"25 °C: katı (erime noktasının altında). 100 °C: sıvı (iki nokta arasında). 250 °C: gaz (kaynama noktasının üstünde).",p:[{t:"25 °C",k:["katı"]},{t:"100 °C",k:["sıvı"]},{t:"250 °C",k:["gaz"]}]},
{q:"Demir çivi suda batarken demirden yapılan gemi neden yüzer? Yoğunluk kavramıyla açıklayınız.",s:"Geminin içinde çok hava vardır; toplam kütlesinin toplam hacmine oranı sudan küçüktür. Çivinin içi doludur, yoğunluğu sudan büyüktür.",p:[{t:"Hava",k:["hava"]},{t:"Ortalama yoğunluk",k:["yoğunluk"]},{t:"Karşılaştırma",k:["küçük","büyük"]}]}
]
}
});
