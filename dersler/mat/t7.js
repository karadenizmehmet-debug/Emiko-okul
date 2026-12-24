/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/*derin*/tema("mat",{
id:"t7",no:"4. Tema · 33 ders saati",ad:"Geometrik Nicelikler",ozet:"Alan ölçü birimleri ve dönüşümler, paralelkenar ve üçgenin alanı, çemberin elemanları, π sayısı, çemberin uzunluğu, merkez açı ve yay",pdf:"pdf/mat-tema7.pdf",pdfAd:"Mat6_Geometrik_Nicelikler.pdf",pdfSayfa:4,ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><path d="M4 40h22l8-18H12z" fill="var(--teal-soft)" stroke="var(--ink)" stroke-width="2.4"/><circle cx="34" cy="14" r="10" fill="none" stroke="var(--ink)" stroke-width="2.4"/><path d="M34 14h10" stroke="var(--acc)" stroke-width="2.6"/><text x="26" y="47" font-size="9" fill="var(--amber)" font-weight="800">π</text></svg>',
konu:[
{id:"m7s1",nav:"Alan birimleri",html:`
<div class="eyebrow">Bölüm 1 · Alan ölçme ve birim dönüşümü (MAT.6.4.1)</div>
<h2>Bir yüzeyi neyle ölçeriz?</h2>
<p>Bir yüzeyin kapladığı yerin ölçüsüne <span class="hl">alan</span> denir. Alanı ölçmek için birim kareler kullanılır. Kenarı 1 cm olan karenin alanı <b>1 cm²</b> (santimetrekare), kenarı 1 m olan karenin alanı <b>1 m²</b>'dir.</p>
<div class="tbl"><table><tr><th>Birim</th><th>Nerede kullanılır?</th></tr>
<tr><td>mm²</td><td>Pul, çip, çok küçük yüzeyler</td></tr>
<tr><td>cm²</td><td>Defter sayfası, fotoğraf</td></tr>
<tr><td>dm²</td><td>Masa yüzeyi, fayans</td></tr>
<tr><td>m²</td><td>Sınıf, ev, bahçe</td></tr>
<tr><td>km²</td><td>Şehir, göl, ülke yüzölçümü</td></tr></table></div>
<div class="widget"><div class="wh">Etkileşimli · Alan birimi çevirici</div><div class="wb" data-w="alanBirim"></div></div>
<!--PAGE--><h2>Neden 10 değil de 100?</h2>
<p>1 dm = 10 cm. Kenarı 1 dm olan kare, kenarı 1 cm olan <b>10 × 10 = 100</b> küçük kareden oluşur. Bu yüzden <b>1 dm² = 100 cm²</b>.</p>
<div class="chain"><div class="st"><b>m²</b></div><span class="ar">×100 →</span><div class="st"><b>dm²</b></div><span class="ar">×100 →</span><div class="st"><b>cm²</b></div><span class="ar">×100 →</span><div class="st"><b>mm²</b></div></div>
<div class="rule">1 km² = 1 000 000 m² &nbsp;·&nbsp; 1 m² = 10 000 cm²</div>
<div class="tbl"><table><tr><th>Dönüşüm</th><th>Çözüm</th></tr>
<tr><td>3 m² = ? dm²</td><td>3 × 100 = <b>300 dm²</b></td></tr>
<tr><td>2 m² = ? cm²</td><td>2 × 10 000 = <b>20 000 cm²</b></td></tr>
<tr><td>4500 cm² = ? dm²</td><td>4500 ÷ 100 = <b>45 dm²</b></td></tr>
<tr><td>2,5 km² = ? m²</td><td>2,5 × 1 000 000 = <b>2 500 000 m²</b></td></tr></table></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“1 m² = 100 cm².”</b> Hayır! Uzunlukta 1 m = 100 cm ama alanda 1 m² = 100 × 100 = <b>10 000 cm²</b>.</p></div>
<!--PAGE--><h2>Uygun birimi seç, doğru çevir</h2>
<p>Bir kentin alanını cm² ile yazarsan sayı çok büyür, bir pulun alanını km² ile yazarsan sayı çok küçülür. Bu yüzden önce <b>uygun birim</b> seçilir. Sonra karşılaştırma ya da toplama yapacaksan bütün alanları <b>aynı birime</b> çevirirsin.</p>
<div class="box teach"><span class="bt">Adım adım: 0,35 m² kaç cm²?</span><p>1) m²’den cm²’ye iki basamak iniyoruz: m² → dm² → cm².<br>2) Her basamakta × 100, yani 100 × 100 = 10 000.<br>3) 0,35 × 10 000 = <b>3500 cm²</b>. Virgül <b>dört</b> basamak sağa kaydı.</p></div>
<div class="tbl"><table><tr><th>Soru</th><th>Çözüm</th></tr><tr><td>60 000 cm² kaç m²?</td><td>60 000 ÷ 10 000 = <b>6 m²</b></td></tr><tr><td>7 dm² + 50 cm² kaç cm²?</td><td>700 + 50 = <b>750 cm²</b></td></tr><tr><td>800 000 m² kaç km²?</td><td>800 000 ÷ 1 000 000 = <b>0,8 km²</b></td></tr><tr><td>Hangisi büyük: 2 m² mi, 1500 dm² mi?</td><td>2 m² = 200 dm² → <b>1500 dm²</b></td></tr></table></div>
<h3>Bir problem: fayans</h3>
<p>Banyo zemini 2 m × 3 m. Fayansların kenarı 20 cm. Kaç fayans gerekir? Zemin: 6 m² = <b>60 000 cm²</b>. Bir fayans: 20 × 20 = <b>400 cm²</b>. 60 000 ÷ 400 = <b>150 fayans</b>. Kontrol: 200 ÷ 20 = 10, 300 ÷ 20 = 15, 10 × 15 = 150 ✓</p>
<div class="box myth"><span class="bt">Dikkat</span><p>Alan soruda m², parça cm² ise doğrudan bölme! Önce aynı birime çevir.</p></div>`},
{id:"m7s2",nav:"Paralelkenar ve üçgen",html:`
<div class="eyebrow">Bölüm 2 · Alan bağıntıları (MAT.6.4.2 · MAT.6.4.3)</div>
<h2>Paralelkenarı dikdörtgene çevir</h2>
<p>Paralelkenarın bir ucundan dik bir üçgen kesip diğer uca taşıyınca <b>dikdörtgen</b> elde edilir. Alan değişmez! Dikdörtgenin kısa kenarı paralelkenarın <b>yüksekliğidir</b>.</p>
<div class="rule">Paralelkenarın alanı = <b>taban × yükseklik</b> &nbsp;·&nbsp; Üçgenin alanı = <b>(taban × yükseklik) ÷ 2</b></div>
<div class="widget"><div class="wh">Etkileşimli · Kaydırınca alan değişir mi?</div><div class="wb" data-w="pkAlan"></div></div>
<!--PAGE--><h2>Örnek problemler</h2>
<div class="tbl"><table><tr><th>Soru</th><th>Çözüm</th></tr>
<tr><td>Tabanı 9 cm, yüksekliği 4 cm olan paralelkenarın alanı?</td><td>9 × 4 = <b>36 cm²</b></td></tr>
<tr><td>Tabanı 10 cm, yüksekliği 6 cm olan üçgenin alanı?</td><td>10 × 6 ÷ 2 = <b>30 cm²</b></td></tr>
<tr><td>Alanı 48 cm², tabanı 8 cm olan paralelkenarın yüksekliği?</td><td>48 ÷ 8 = <b>6 cm</b></td></tr>
<tr><td>Alanı 20 m², yüksekliği 5 m olan üçgenin tabanı?</td><td>20 × 2 ÷ 5 = <b>8 m</b></td></tr></table></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Paralelkenarın alanı iki komşu kenarın çarpımıdır.”</b> Hayır! Eğik kenar yükseklik değildir. Yükseklik, tabana <b>dik</b> çizilen uzaklıktır.</p></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Bir çatının üçgen biçimli alın duvarını boyayacak usta, boya miktarını hesaplamak için tabanı ve yüksekliği ölçer, alanı (taban × yükseklik) ÷ 2 ile bulur.</p></div>
<!--PAGE--><h2>Yüksekliği doğru bul</h2>
<p>Bir üçgenin üç kenarı vardır ve her kenar <b>taban</b> seçilebilir. Hangi tabanı seçersen yükseklik <b>o tabana dik</b> çizilir. Dik üçgende iki dik kenar zaten birbirine diktir: biri taban, diğeri yüksekliktir.</p>
<div class="svgbox"><svg viewBox="0 0 360 165" role="img" aria-label="Paralelkenarda yükseklik ve üçgenin paralelkenarın yarısı oluşu" font-family="Lexend,sans-serif" font-size="13" fill="var(--ink)" style="display:block;width:100%;max-width:520px;margin:auto"><path d="M20 125H140L175 45H55Z" stroke="var(--ink)" stroke-width="2.4" fill="none"/><path d="M55 45V125" stroke="var(--acc)" stroke-width="2.6" fill="none" stroke-dasharray="5 4"/><path d="M55 115h10v10" stroke="var(--ink)" stroke-width="2.4" fill="none"/><text x="62" y="92" fill="var(--acc)">h</text><text x="74" y="145">taban</text><path d="M200 125H320L355 45H235Z" stroke="var(--ink)" stroke-width="2.4" fill="none"/><path d="M200 125L355 45L320 125Z" fill="var(--teal-soft)" stroke="var(--ink)" stroke-width="2"/><text x="222" y="145">üçgen = yarısı</text></svg></div>
<p>Aynı paralelkenarı köşegeninden kesersen <b>iki eş üçgen</b> çıkar. “÷ 2” buradan gelir.</p>
<div class="tbl"><table><tr><th>Soru</th><th>Çözüm</th></tr><tr><td>Dik kenarları 6 cm ve 8 cm olan dik üçgenin alanı?</td><td>6 × 8 ÷ 2 = <b>24 cm²</b></td></tr><tr><td>Tabanı 10 cm, yan kenarı 7 cm, yüksekliği 6 cm olan paralelkenar?</td><td>10 × 6 = <b>60 cm²</b> (7 kullanılmaz)</td></tr><tr><td>Alanı 36 cm², tabanı 9 cm olan üçgenin yüksekliği?</td><td>36 × 2 ÷ 9 = <b>8 cm</b></td></tr></table></div>
<h3>Birleşik şekil</h3>
<p>Ev biçimindeki bir şeklin altı 8 m × 5 m dikdörtgen, üstü tabanı 8 m ve yüksekliği 3 m olan üçgen. Parçala: 8 × 5 = 40, 8 × 3 ÷ 2 = 12. Toplam <b>52 m²</b>.</p>
<div class="box teach"><span class="bt">Taban iki katına çıkarsa?</span><p>Tabanı 5, yüksekliği 4 olan paralelkenarın alanı 20’dir. Taban 10 olursa alan 40 olur: <b>iki katı</b>. Hem taban hem yükseklik iki katına çıkarsa alan 10 × 8 = 80, yani <b>dört katı</b> olur.</p></div>
<div class="box know"><span class="bt">Kısaca</span><p>Yükseklik tabana diktir. Paralelkenar: taban × yükseklik. Üçgen: bunun yarısı. Karışık şekli tanıdık parçalara ayır.</p></div>`},
{id:"m7s3",nav:"Çember ve π",html:`
<div class="eyebrow">Bölüm 3 · Çemberin uzunluğu (MAT.6.4.4 · MAT.6.4.5)</div>
<h2>Çemberin elemanları</h2>
<div class="vidkutu"><div class="vh">🎬 Video · π sayısı nereden çıkıyor? <span>1 dk 32 sn</span></div><video controls playsinline preload="none" poster="video/pi.jpg?s=2" src="video/pi.mp4?s=2"></video></div>
<div class="cards4">
 <div class="mini"><h4>Merkez (O)</h4><p>Çember üzerindeki bütün noktalara <b>eşit uzaklıktaki</b> nokta.</p></div>
 <div class="mini"><h4>Yarıçap (r)</h4><p>Merkezi çember üzerindeki bir noktaya birleştiren doğru parçası.</p></div>
 <div class="mini"><h4>Çap</h4><p>Merkezden geçip çemberin iki noktasını birleştiren en uzun kiriş. <b>Çap = 2r</b>.</p></div>
 <div class="mini"><h4>Kiriş ve yay</h4><p>Kiriş: çemberin iki noktasını birleştiren doğru parçası. Yay: çemberin iki nokta arasındaki parçası.</p></div>
</div>
<div class="widget"><div class="wh">Etkileşimli · π tekerleği</div><div class="wb" data-w="cemberPi"></div></div>
<!--PAGE--><h2>π sayısı</h2>
<p>Bardak, tabak, saat... Hangi çemberi ölçersen ölç, <b>çevre ÷ çap</b> hep aynı sayıya yakın çıkar: <b>3,14...</b>. Bu sayıya <span class="hl">pi (π)</span> denir. Sonsuza kadar devam eden bir sayıdır; hesaplarda 3,14 ya da 3 alınır.</p>
<div class="rule">Çemberin uzunluğu: <b>Ç = 2 · π · r</b> &nbsp;(= π · çap)</div>
<div class="tbl"><table><tr><th>Verilen</th><th>Çözüm</th></tr>
<tr><td>r = 5 cm (π = 3,14)</td><td>2 · 3,14 · 5 = <b>31,4 cm</b></td></tr>
<tr><td>Çap = 20 cm (π = 3)</td><td>3 · 20 = <b>60 cm</b></td></tr>
<tr><td>Çevre = 36 cm (π = 3), r?</td><td>36 ÷ 6 = <b>6 cm</b></td></tr></table></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Yarıçapı 30 cm olan bisiklet tekerleği bir tur dönünce yaklaşık 2 · 3 · 30 = <b>180 cm</b> yol alır. 10 tur → 18 m!</p></div>
<!--PAGE--><h2>Çember problemleri</h2>
<p>Çember sorusunda ilk iş verilenin <b>yarıçap mı, çap mı</b> olduğunu anlamaktır. Çap verildiyse π × çap, yarıçap verildiyse 2 × π × r. İkisi aynı şeydir, çünkü çap zaten iki yarıçaptır.</p>
<div class="tbl"><table><tr><th>Soru (π = 3)</th><th>Çözüm</th></tr><tr><td>Çapı 40 cm olan tepsinin kenarına şerit</td><td>3 × 40 = <b>120 cm</b></td></tr><tr><td>Yarıçapı 7 cm olan bardağın ağzı</td><td>2 × 3 × 7 = <b>42 cm</b></td></tr><tr><td>Uzunluğu 54 m olan havuz kenarının çapı</td><td>54 ÷ 3 = <b>18 m</b></td></tr><tr><td>Aynı havuzun yarıçapı</td><td>18 ÷ 2 = <b>9 m</b></td></tr></table></div>
<h3>Tekerlek soruları</h3>
<p>Tekerlek bir tam tur dönünce çevresi kadar yol alır. Çapı 50 cm olan tekerleğin bir turu 3 × 50 = 150 cm = 1,5 m. 300 m yol için 300 ÷ 1,5 = <b>200 tur</b> döner. Tur sayısını bulmadan önce birimleri eşitlemeyi unutma.</p>
<h3>Yarım çember</h3>
<p>Kapı üstündeki yarım daire camın çapı 80 cm. Yalnızca eğri kısım: 3 × 80 ÷ 2 = <b>120 cm</b>. Camın bütün çevresine bant çekilecekse düz kenarı da ekle: 120 + 80 = <b>200 cm</b>.</p>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Yarıçap 2 katına çıkarsa çevre 4 katına çıkar.”</b> Hayır, çevre de <b>2 katına</b> çıkar. r = 5 → 30 cm, r = 10 → 60 cm (π = 3).</p></div>
<div class="box teach"><span class="bt">Kendin dene</span><p>Evdeki bir tabağın çevresine ip sar, ipi cetvelle ölç. Sonra tabağın çapını ölç ve ipi çapa böl. 3,14’e yakın bir sayı bulacaksın. Küçük fark, ölçme hatasından gelir.</p></div>`},
{id:"m7s4",nav:"Merkez açı ve yay",html:`
<div class="eyebrow">Bölüm 4 · Merkez açının gördüğü yay (MAT.6.4.6)</div>
<h2>Pastadan dilim almak</h2>
<p>Köşesi çemberin merkezinde olan açıya <span class="hl">merkez açı</span> denir. Merkez açının kolları arasında kalan yaya <b>gördüğü yay</b> denir. Tam çember 360°'dir.</p>
<div class="rule">Yay uzunluğu = Çemberin uzunluğu × (merkez açı ÷ 360)</div>
<div class="widget"><div class="wh">Etkileşimli · Merkez açı ve yay</div><div class="wb" data-w="merkezAci"></div></div>
<div class="tbl"><table><tr><th>Merkez açı</th><th>Çemberin kaçta kaçı?</th><th>r = 10 cm, π = 3 ise yay</th></tr>
<tr><td>360°</td><td>tamamı</td><td>60 cm</td></tr>
<tr><td>180°</td><td>1/2</td><td>30 cm</td></tr>
<tr><td>90°</td><td>1/4</td><td>15 cm</td></tr>
<tr><td>60°</td><td>1/6</td><td>10 cm</td></tr>
<tr><td>120°</td><td>1/3</td><td>20 cm</td></tr></table></div>
<div class="box teach"><span class="bt">Saatte merkez açı</span><p>Saatin akrebi 12'den 3'e gelince 90° döner; ucu çemberin dörtte birini çizer. Saatteki her iki sayı arası 360 ÷ 12 = <b>30°</b>'dir.</p></div>
<!--PAGE--><h2>Açıdan yaya, yaydan açıya</h2>
<p>Merkez açı büyüdükçe gördüğü yay da aynı oranda büyür. Açı çemberin kaçta kaçıysa yay da çevrenin o kadarıdır. Bu yüzden önce şu soruyu sor: “Bu açı 360’ın <b>kaçta kaçı</b>?”</p>
<div class="chain"><div class="st"><b>1. Çevre</b><span>r = 9, π = 3 → 54 cm</span></div><span class="ar">→</span><div class="st"><b>2. Kesir</b><span>40 ÷ 360 = 1/9</span></div><span class="ar">→</span><div class="st"><b>3. Çarp</b><span>54 × 1/9</span></div><span class="ar">→</span><div class="st"><b>Yay</b><span>6 cm</span></div></div>
<h3>Tersine: yay belliyse açı</h3>
<p>Çevresi 48 cm olan çemberde 8 cm’lik yayı gören merkez açı kaç derecedir? Yay, çevrenin 8/48 = <b>1/6</b>’sıdır. 360 ÷ 6 = <b>60°</b>.</p>
<div class="tbl"><table><tr><th>Durum</th><th>Merkez açı</th></tr><tr><td>Pizza 8 eş dilim</td><td>360 ÷ 8 = <b>45°</b></td></tr><tr><td>Yelkovan 10 dakikada</td><td>360 × 10/60 = <b>60°</b></td></tr><tr><td>Yelkovan 25 dakikada</td><td>360 × 25/60 = <b>150°</b></td></tr><tr><td>Akrep 1 saatte</td><td>360 ÷ 12 = <b>30°</b></td></tr></table></div>
<div class="box life"><span class="bt">Dönme dolap</span><p>Yarıçapı 20 m olan dönme dolapta 12 kabin eşit aralıklı duruyor. Çevre 2 × 3 × 20 = 120 m. İki komşu kabin arası yay 120 ÷ 12 = <b>10 m</b>, merkez açı <b>30°</b>.</p></div>
<div class="box myth"><span class="bt">Dikkat</span><p>Yayın <b>ölçüsü</b> derecedir, <b>uzunluğu</b> cm’dir. 90°’lik yay küçük çemberde kısa, büyük çemberde uzundur; ama ikisi de çemberin dörtte biridir.</p></div>
<div class="box know"><span class="bt">Kısaca</span><p>Yay uzunluğu = çevre × (açı ÷ 360). Tersine giderken yayı çevreye böl, bulduğun kesri 360 ile çarp.</p></div>`}
],
q:{
det:[
{title:"Sınıfın halısı",story:"Okul, zemini 6 m × 8 m olan sınıf için halı alacak. Satıcı fiyatı m² üzerinden veriyor.",clues:["Alan = uzunluk × genişlik","Birim m²"],q:"Kaç m² halı gerekir?",o:["48 m²","28 m²","14 m²","4800 m²"],a:0,ex:"6 × 8 = 48 m²."},
{title:"Eğik bahçe",story:"Paralelkenar biçimindeki bir bahçenin tabanı 12 m, yan kenarı 7 m, tabana olan yüksekliği 5 m'dir.",clues:["Alan = taban × yükseklik","Yan kenar yükseklik değildir."],q:"Bahçenin alanı kaç m²'dir?",o:["60","84","35","42"],a:0,ex:"12 × 5 = 60 m²."},
{title:"Tekerlek turu",story:"Yarıçapı 35 cm olan bir tekerlek 1 tam tur döndü (π = 3 alınız).",clues:["Bir tur = çemberin uzunluğu","Ç = 2πr"],q:"Tekerlek kaç cm yol aldı?",o:["210","105","70","350"],a:0,ex:"2 · 3 · 35 = 210 cm."},
{title:"Pizza dilimi",story:"Yarıçapı 20 cm olan pizza 6 eş dilime bölündü (π = 3).",clues:["Her dilimin merkez açısı 360 ÷ 6","Dış kenar yayı"],q:"Bir dilimin dış kenarının (yay) uzunluğu kaç cm'dir?",o:["20","60","40","120"],a:0,ex:"Çevre 120 cm, 120 ÷ 6 = 20 cm."},
{title:"Dönme dolap",story:"Yarıçapı 20 m olan dönme dolapta 12 kabin eşit aralıklı. (π = 3)",clues:["Çevre = 2 · 3 · 20","12 eş yay"],q:"Komşu iki kabin arasındaki yay kaç m'dir?",o:["10","12","20","5"],a:0,ex:"120 ÷ 12 = 10 m."}
],
dy:[
{q:"1 m² = 100 cm²'dir.",a:1,ex:"1 m² = 10 000 cm²."},
{q:"Alan birimleri 100'er 100'er büyür.",a:0,ex:"mm² → cm² → dm² → m²."},
{q:"1 km² = 1 000 000 m²'dir.",a:0,ex:"1000 × 1000."},
{q:"Paralelkenarın alanı taban ile yüksekliğin çarpımıdır.",a:0,ex:"Doğru."},
{q:"Üçgenin alanı taban ile yüksekliğin çarpımına eşittir.",a:1,ex:"Çarpımın yarısıdır."},
{q:"Çap, yarıçapın iki katıdır.",a:0,ex:"Çap = 2r."},
{q:"π sayısı çemberin çapının çevresine bölümüdür.",a:1,ex:"π = çevre ÷ çap."},
{q:"Büyük çemberlerde çevre ÷ çap oranı daha büyüktür.",a:1,ex:"Her çemberde aynıdır: π."},
{q:"90°'lik merkez açının gördüğü yay çemberin dörtte biridir.",a:0,ex:"90/360 = 1/4."},
{q:"0,35 m² = 3500 cm²'dir.",a:0,ex:"0,35 × 10 000 = 3500."},
{q:"Dik üçgende dik kenarlardan biri taban, diğeri yükseklik alınabilir.",a:0,ex:"Birbirlerine diktirler."},
{q:"Paralelkenarın hem tabanı hem yüksekliği iki katına çıkarsa alanı dört katına çıkar.",a:0,ex:"2 × 2 = 4."},
{q:"Yarıçap iki katına çıkarsa çemberin uzunluğu dört katına çıkar.",a:1,ex:"İki katına çıkar."},
{q:"Saatin yelkovanı 10 dakikada 60° döner.",a:0,ex:"360 × 10/60 = 60."},
{q:"90°'lik yayın uzunluğu her çemberde aynıdır.",a:1,ex:"Çemberin büyüklüğüne göre değişir."},
{q:"Tekerlek bir tam turda çevresi kadar yol alır.",a:0,ex:"Bir tur = bir çevre."}
],
test:[
{q:"5 m² kaç dm²'dir?",o:["500","50","5000","50 000"],a:0,ex:"5 × 100 = 500 dm²."},
{q:"30 000 cm² kaç m²'dir?",o:["3","30","300","0,3"],a:0,ex:"30 000 ÷ 10 000 = 3 m²."},
{q:"0,4 km² kaç m²'dir?",o:["400 000","4000","40 000","4 000 000"],a:0,ex:"0,4 × 1 000 000."},
{q:"Tabanı 14 cm, yüksekliği 6 cm olan paralelkenarın alanı kaç cm²'dir?",o:["84","42","40","20"],a:0,ex:"14 × 6 = 84."},
{q:"Tabanı 12 cm, yüksekliği 7 cm olan üçgenin alanı kaç cm²'dir?",o:["42","84","19","38"],a:0,ex:"12 × 7 ÷ 2 = 42."},
{q:"Alanı 45 cm², tabanı 9 cm olan paralelkenarın yüksekliği kaç cm'dir?",o:["5","10","4,5","36"],a:0,ex:"45 ÷ 9 = 5."},
{q:"Yarıçapı 8 cm olan çemberin uzunluğu kaç cm'dir? (π = 3)",o:["48","24","16","64"],a:0,ex:"2 · 3 · 8 = 48."},
{q:"Çapı 10 cm olan çemberin uzunluğu kaç cm'dir? (π = 3,14)",o:["31,4","62,8","15,7","3,14"],a:0,ex:"3,14 × 10 = 31,4."},
{q:"Uzunluğu 90 cm olan çemberin yarıçapı kaç cm'dir? (π = 3)",o:["15","30","45","9"],a:0,ex:"90 ÷ 6 = 15."},
{q:"Yarıçapı 12 cm olan çemberde 120°'lik merkez açının gördüğü yay kaç cm'dir? (π = 3)",o:["24","72","36","12"],a:0,ex:"Çevre 72, 72 × 120/360 = 24."},
{q:"2 m × 3 m zemin için kenarı 20 cm olan kaç fayans gerekir?",o:["150","15","60","300"],a:0,ex:"60 000 ÷ 400 = 150."},
{q:"Dik kenarları 6 cm ve 8 cm olan dik üçgenin alanı kaç cm²'dir?",o:["24","48","14","28"],a:0,ex:"6 × 8 ÷ 2."},
{q:"8 m × 5 m dikdörtgenin üstünde tabanı 8 m, yüksekliği 3 m olan üçgen var. Toplam alan kaç m²'dir?",o:["52","64","40","43"],a:0,ex:"40 + 12 = 52."},
{q:"Çapı 50 cm olan tekerlek 300 m yolda kaç tur atar? (π = 3)",o:["200","100","600","2000"],a:0,ex:"Bir tur 1,5 m; 300 ÷ 1,5 = 200."},
{q:"Çapı 80 cm olan yarım daire camın bütün çevresi kaç cm'dir? (π = 3)",o:["200","120","240","160"],a:0,ex:"120 + 80 = 200."},
{q:"Çevresi 48 cm olan çemberde 8 cm'lik yayı gören merkez açı kaç derecedir?",o:["60","45","80","30"],a:0,ex:"8/48 = 1/6 → 360 ÷ 6 = 60."}
],
match:[
{title:"Dönüşüm",p:[["1 m²","100 dm²"],["1 dm²","100 cm²"],["1 cm²","100 mm²"],["1 m²","10 000 cm²"],["1 km²","1 000 000 m²"]]},
{title:"Kavram ve formül",p:[["Paralelkenarın alanı","taban × yükseklik"],["Üçgenin alanı","(taban × yükseklik) ÷ 2"],["Çemberin uzunluğu","2 · π · r"],["π","çevre ÷ çap"],["Yay uzunluğu","çevre × açı ÷ 360"]]},
{title:"Merkez açı ve çemberdeki payı",p:[["30°","1/12"],["45°","1/8"],["60°","1/6"],["90°","1/4"],["120°","1/3"]]}
],
fill:{items:[
{t:"Kenarı 1 m olan karenin alanı 1 ___'dir.",a:"m²"},
{t:"Paralelkenarın alanı taban ile ___ çarpımıdır.",a:"yüksekliğin"},
{t:"Çemberin uzunluğunun çapına oranına ___ denir.",a:"pi"},
{t:"Çapın uzunluğu yarıçapın ___ katıdır.",a:"iki"},
{t:"Köşesi çemberin merkezinde olan açıya ___ açı denir.",a:"merkez"},
{t:"Üçgenin alanı, aynı taban ve yükseklikteki paralelkenarın ___ kadardır.",a:"yarısı"}
],extra:["cm","kenarın","üç","çevre","dik"]},
sira:[
{title:"Alan birimlerini küçükten büyüğe sırala.",i:["mm²","cm²","dm²","m²","km²"]},
{title:"Yay uzunluğu bulma adımları.",i:["Yarıçapı belirle","Çemberin uzunluğunu 2πr ile hesapla","Merkez açının 360°'nin kaçta kaçı olduğunu bul","Çevreyi bu kesirle çarp"]},
{title:"Fayans problemini çöz.",i:["Zeminin alanını bul: 6 m²","cm²'ye çevir: 60 000 cm²","Bir fayansın alanını bul: 400 cm²","Böl: 150 fayans"]}
],
klasik:[
{q:"Kenarları 3 m ve 4 m olan dikdörtgen bir odanın alanını cm² cinsinden bulunuz. Açıklayınız.",s:"Alan = 3 × 4 = 12 m². 1 m² = 10 000 cm² olduğu için 12 × 10 000 = 120 000 cm².",p:[{t:"12 m²",k:["12"]},{t:"Dönüşüm katsayısı",k:["10 000","10000"]},{t:"Sonuç",k:["120 000","120000"]}]},
{q:"Tabanı 16 cm olan bir paralelkenarın alanı 96 cm²'dir. Aynı taban ve yükseklikteki üçgenin alanını ve yüksekliği bulunuz.",s:"Yükseklik = 96 ÷ 16 = 6 cm. Üçgenin alanı = 16 × 6 ÷ 2 = 48 cm².",p:[{t:"Yükseklik",k:["6"]},{t:"Üçgen alanı",k:["48"]},{t:"Yarısı ilişkisi",k:["yarı","÷ 2","/2"]}]},
{q:"Yarıçapı 15 cm olan dairesel bir pistte bir oyuncak araba 3 tam tur atıyor. Arabanın aldığı yolu bulunuz (π = 3).",s:"Bir tur = 2 · 3 · 15 = 90 cm. 3 tur = 270 cm.",p:[{t:"Bir tur",k:["90"]},{t:"Üç tur",k:["270"]},{t:"Formül",k:["2πr","2 · 3","2·3"]}]},
{q:"Alanı 36 cm², tabanı 9 cm olan üçgenin yüksekliğini bulunuz; neden önce 2 ile çarptığınızı açıklayınız.",s:"36 × 2 = 72, 72 ÷ 9 = 8 cm. Üçgenin alanı taban × yüksekliğin yarısı olduğu için önce 2 ile çarpıp bütünü buluruz.",p:[{t:"2 ile çarpma",k:["72"]},{t:"Sonuç",k:["8"]},{t:"Açıklama",k:["yarı","÷ 2"]}]},
{q:"Yelkovanının uzunluğu 10 cm olan saatte yelkovanın ucu 25 dakikada kaç cm yol alır? (π = 3)",s:"Çevre 60 cm. 25 dakika 25/60 = 5/12 tur. 60 × 5/12 = 25 cm.",p:[{t:"Çevre",k:["60"]},{t:"Kesir ya da açı",k:["5/12","25/60","150"]},{t:"Sonuç",k:["25"]}]}
]
}
});
