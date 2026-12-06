/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
tema("mat",{
id:"t6",no:"3. Tema · 20 ders saati",ad:"Geometrik Şekiller",ozet:"Paralel iki doğru ve keseninin oluşturduğu açılar, üçgenin iç ve dış açıları, özel dörtgenler ve köşegenleri, açı problemleri",pdf:"pdf/mat-tema6.pdf",pdfAd:"Mat6_Geometrik_Sekiller.pdf",pdfSayfa:2,ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><path d="M4 16h40M4 34h40" stroke="var(--ink)" stroke-width="2.6"/><path d="M14 44L34 4" stroke="var(--acc)" stroke-width="2.6"/><path d="M27 16a5 5 0 0 1 3-4M18 34a5 5 0 0 1 3-4" fill="none" stroke="var(--teal)" stroke-width="2.6"/></svg>',
konu:[
{id:"m6s1",nav:"Paraleller ve kesen",html:`
<div class="eyebrow">Bölüm 1 · Paralel iki doğru ve bir kesen (MAT.6.3.1)</div>
<h2>Sekiz açı, yalnızca iki ölçü</h2>
<div class="vidkutu"><div class="vh">🎬 Video · Paraleller ve kesen: sekiz açı <span>1 dk 41 sn</span></div><video controls playsinline preload="none" poster="video/kesen-acilar.jpg?s=2" src="video/kesen-acilar.mp4?s=2"></video></div>
<p>Aynı düzlemde olup hiç kesişmeyen doğrulara <span class="hl">paralel doğrular</span> denir (d₁ // d₂). Bu doğruları kesen üçüncü doğruya <span class="hl">kesen</span> denir. Kesen, iki köşede toplam <b>sekiz açı</b> oluşturur.</p>
<div class="widget"><div class="wh">Etkileşimli · Kesen açıları</div><div class="wb" data-w="kesenAci"></div></div>
<!--PAGE--><h2>Açı çiftleri</h2>
<div class="tbl"><table><tr><th>Açı çifti</th><th>Nerede?</th><th>İlişki</th></tr>
<tr><td><b>Yöndeş</b></td><td>Kesenin aynı tarafında, iki köşede aynı konumda</td><td>Eşit</td></tr>
<tr><td><b>İç ters</b></td><td>Paralellerin arasında, kesenin farklı taraflarında</td><td>Eşit</td></tr>
<tr><td><b>Dış ters</b></td><td>Paralellerin dışında, kesenin farklı taraflarında</td><td>Eşit</td></tr>
<tr><td><b>Ters açılar</b></td><td>Aynı köşede karşı karşıya</td><td>Eşit</td></tr>
<tr><td><b>Komşu bütünler</b></td><td>Aynı köşede yan yana, bir doğru üzerinde</td><td>Toplamı 180°</td></tr></table></div>
<div class="box teach"><span class="bt">Hızlı yol</span><p>Bir açı 65° ise: ona eş olanlar <b>65°</b>, yanındakiler <b>115°</b>. Dar görünen açılar birbirine, geniş görünen açılar birbirine eşittir.</p></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Yaya geçidindeki şeritler, merdiven korkulukları ve demir yolu rayları paralel çizgilere; onları çapraz kesen yollar kesene örnektir.</p></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Doğrular paralel olmasa da yöndeş açılar eşittir.”</b> Hayır! Bu eşitlikler yalnızca doğrular <b>paralel</b> olduğunda geçerlidir.</p></div>`},
{id:"m6s2",nav:"Üçgenin açıları",html:`
<div class="eyebrow">Bölüm 2 · İç ve dış açılar (MAT.6.3.2)</div>
<h2>Üçgenin iç açıları toplamı 180°</h2>
<p>Kâğıttan bir üçgen kes, üç köşesini yırtıp yan yana koy: üç açı birlikte bir <b>doğru açı</b> (180°) oluşturur.</p>
<div class="rule">İç açılar: <b>A + B + C = 180°</b> &nbsp;·&nbsp; Dış açılar toplamı: <b>360°</b></div>
<div class="widget"><div class="wh">Etkileşimli · Üçgen açıölçer</div><div class="wb" data-w="ucgenAci"></div></div>
<!--PAGE--><h2>Dış açı</h2>
<p>Üçgenin bir kenarı uzatılınca dışarıda oluşan açıya <b>dış açı</b> denir. Dış açı ile yanındaki iç açı <b>bütünlerdir</b> (toplamı 180°).</p>
<div class="rule">Bir dış açı = kendisine <b>komşu olmayan</b> iki iç açının toplamı</div>
<div class="tbl"><table><tr><th>Soru</th><th>Çözüm</th></tr>
<tr><td>İki iç açı 50° ve 70°. Üçüncü?</td><td>180 − 120 = <b>60°</b></td></tr>
<tr><td>İç açı 70°. Yanındaki dış açı?</td><td>180 − 70 = <b>110°</b></td></tr>
<tr><td>A = 40°, B = 65°. C'deki dış açı?</td><td>40 + 65 = <b>105°</b></td></tr>
<tr><td>Eşkenar üçgenin bir iç açısı?</td><td>180 ÷ 3 = <b>60°</b></td></tr></table></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Büyük üçgenin açıları toplamı daha fazladır.”</b> Hayır! Üçgen ne kadar büyük ya da küçük olursa olsun iç açılar toplamı hep <b>180°</b>'dir.</p></div>`},
{id:"m6s3",nav:"Dörtgenler",html:`
<div class="eyebrow">Bölüm 3 · Özel dörtgenler ve köşegenler (MAT.6.3.3)</div>
<h2>Dörtgen ailesi</h2>
<p>Dört kenarı olan kapalı şekillere <b>dörtgen</b> denir. Dörtgenin iç açıları toplamı <b>360°</b>'dir (bir köşegen onu iki üçgene ayırır: 180 + 180). Karşı köşeleri birleştiren doğru parçasına <span class="hl">köşegen</span> denir.</p>
<div class="widget"><div class="wh">Etkileşimli · Dörtgen ailesi</div><div class="wb" data-w="dortgenAile"></div></div>
<!--PAGE--><div class="tbl"><table><tr><th>Özellik</th><th>Yamuk</th><th>Paralel­kenar</th><th>Eşkenar dörtgen</th><th>Dikdörtgen</th><th>Kare</th></tr>
<tr><td>Karşılıklı kenarlar paralel</td><td>en az 1 çift</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
<tr><td>Tüm kenarlar eş</td><td>–</td><td>–</td><td>✓</td><td>–</td><td>✓</td></tr>
<tr><td>Tüm açılar 90°</td><td>–</td><td>–</td><td>–</td><td>✓</td><td>✓</td></tr>
<tr><td>Köşegenler birbirini ortalar</td><td>–</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
<tr><td>Köşegenler eş</td><td>–</td><td>–</td><td>–</td><td>✓</td><td>✓</td></tr>
<tr><td>Köşegenler dik</td><td>–</td><td>–</td><td>✓</td><td>–</td><td>✓</td></tr></table></div>
<div class="box teach"><span class="bt">Aile ağacı</span><p>Kare hem <b>dikdörtgendir</b> hem <b>eşkenar dörtgendir</b>. Dikdörtgen ve eşkenar dörtgen birer <b>paralelkenardır</b>. Ama her paralelkenar dikdörtgen değildir!</p></div>
<div class="box teach"><span class="bt">Problem</span><p>Paralelkenarın bir açısı 70° ise karşısındaki açı <b>70°</b>, yanındaki açılar 180 − 70 = <b>110°</b>'dir. Kontrol: 70 + 110 + 70 + 110 = 360 ✓</p></div>`}
],
q:{
det:[
{title:"Raylar ve yol",story:"İki paralel demir yolu rayını bir yol kesiyor. Yolun üst raya yaptığı açılardan biri 55°.",clues:["Ray çizgileri paralel.","Yöndeş açılar eşittir."],q:"Alt rayda aynı konumdaki açı kaç derecedir?",o:["55°","125°","35°","180°"],a:0,ex:"Yöndeş açılar eşittir."},
{title:"Eksik köşe",story:"Bir üçgen biçimli bahçenin iki köşesindeki açılar 48° ve 77° ölçülmüş.",clues:["İç açılar toplamı 180°"],q:"Üçüncü açı kaç derecedir?",o:["55°","65°","45°","125°"],a:0,ex:"180 − 125 = 55°."},
{title:"Gizemli dörtgen",story:"Bir dörtgenin dört kenarı eş, köşegenleri birbirini dik ortalıyor ama açıları 90° değil.",clues:["Kenarlar eş","Açılar 90° değil"],q:"Bu dörtgen hangisidir?",o:["Eşkenar dörtgen","Kare","Dikdörtgen","Yamuk"],a:0,ex:"Kenarları eş, açıları dik değil: eşkenar dörtgen."},
{title:"Dış açı dedektifi",story:"Bir üçgenin A ve B açıları 35° ve 80°. C köşesindeki kenar uzatılarak dış açı oluşturuluyor.",clues:["Dış açı = komşu olmayan iki iç açının toplamı"],q:"C'deki dış açı kaç derecedir?",o:["115°","65°","145°","100°"],a:0,ex:"35 + 80 = 115°."}
],
dy:[
{q:"Paralel iki doğruyu kesen bir doğru sekiz açı oluşturur.",a:0,ex:"Her köşede dört, toplam sekiz."},
{q:"İç ters açılar paralel doğruların dışında yer alır.",a:1,ex:"İç ters açılar paralellerin arasındadır."},
{q:"Yan yana bir doğru üzerindeki iki açının toplamı 180°'dir.",a:0,ex:"Komşu bütünler açılardır."},
{q:"Üçgenin dış açıları toplamı 180°'dir.",a:1,ex:"Dış açılar toplamı 360°'dir."},
{q:"Bir üçgende iki açı 90° olabilir.",a:1,ex:"İkisinin toplamı 180° olur, üçüncüye yer kalmaz."},
{q:"Dörtgenin iç açıları toplamı 360°'dir.",a:0,ex:"İki üçgene ayrılır: 2 × 180°."},
{q:"Her kare aynı zamanda bir dikdörtgendir.",a:0,ex:"Karenin dört açısı da 90°'dir."},
{q:"Her dikdörtgen bir karedir.",a:1,ex:"Dikdörtgenin kenarları eş olmak zorunda değildir."},
{q:"Eşkenar dörtgenin köşegenleri birbirine diktir.",a:0,ex:"Köşegenler dik kesişir ve birbirini ortalar."},
{q:"Paralelkenarın karşılıklı açıları eşittir.",a:0,ex:"Karşı açılar eş, ardışık açılar bütünlerdir."}
],
test:[
{q:"d₁ // d₂ ve kesenin oluşturduğu bir açı 72° ise ona yöndeş olan açı kaç derecedir?",o:["72°","108°","18°","144°"],a:0,ex:"Yöndeş açılar eşittir."},
{q:"Paralel doğrularda bir açı 40° ise iç ters açısının yanındaki açı kaç derecedir?",o:["140°","40°","50°","90°"],a:0,ex:"İç ters açı 40°, yanındaki 180 − 40 = 140°."},
{q:"Bir üçgenin iki açısı 65° ve 45° ise üçüncü açısı kaç derecedir?",o:["70°","80°","110°","60°"],a:0,ex:"180 − 110 = 70°."},
{q:"İç açısı 128° olan köşedeki dış açı kaç derecedir?",o:["52°","128°","62°","232°"],a:0,ex:"180 − 128 = 52°."},
{q:"Bir dik üçgenin dar açılarından biri 35° ise diğeri kaç derecedir?",o:["55°","45°","65°","145°"],a:0,ex:"90 + 35 + x = 180 → 55°."},
{q:"Köşegenleri eş ve birbirini ortalayan ama dik olmayan dörtgen hangisidir?",o:["Dikdörtgen","Kare","Eşkenar dörtgen","Yamuk"],a:0,ex:"Dikdörtgenin köşegenleri eş, dik değildir."},
{q:"Bir paralelkenarın bir açısı 105° ise yanındaki açı kaç derecedir?",o:["75°","105°","85°","255°"],a:0,ex:"Ardışık açılar bütünler: 180 − 105 = 75°."},
{q:"Yalnızca bir çift karşılıklı kenarı paralel olan dörtgen hangisidir?",o:["Yamuk","Paralelkenar","Dikdörtgen","Kare"],a:0,ex:"Yamuk."},
{q:"Bir dörtgenin üç açısı 80°, 95° ve 100° ise dördüncü açısı kaç derecedir?",o:["85°","95°","75°","105°"],a:0,ex:"360 − 275 = 85°."},
{q:"Eşkenar üçgenin bir dış açısı kaç derecedir?",o:["120°","60°","90°","180°"],a:0,ex:"İç açı 60°, dış açı 120°."}
],
match:[
{title:"Açı çifti ve ilişki",p:[["Yöndeş açılar","Eşit, aynı konumda"],["İç ters açılar","Eşit, paralellerin arasında"],["Dış ters açılar","Eşit, paralellerin dışında"],["Komşu bütünler","Toplamı 180°"],["Üçgenin dış açıları","Toplamı 360°"]]},
{title:"Dörtgen ve ayırt edici özellik",p:[["Yamuk","En az bir çift paralel kenar"],["Paralelkenar","Karşılıklı kenarlar paralel ve eş"],["Eşkenar dörtgen","Dört kenar eş, köşegenler dik"],["Dikdörtgen","Dört açı dik, köşegenler eş"],["Kare","Hem eşkenar dörtgen hem dikdörtgen"]]}
],
fill:{items:[
{t:"Aynı düzlemde hiç kesişmeyen doğrulara ___ doğrular denir.",a:"paralel"},
{t:"Paralel doğruları kesen doğruya ___ denir.",a:"kesen"},
{t:"Üçgenin iç açıları toplamı ___ derecedir.",a:"180"},
{t:"Dörtgenin iç açıları toplamı ___ derecedir.",a:"360"},
{t:"Dörtgenin karşı köşelerini birleştiren doğru parçasına ___ denir.",a:"köşegen"},
{t:"Bir dış açı, komşu olmayan iki ___ açının toplamına eşittir.",a:"iç"}
],extra:["dik","90","yükseklik","kenar","dış"]},
sira:[
{title:"Genelden özele: dörtgen ailesi.",i:["Dörtgen","Paralelkenar","Dikdörtgen","Kare"]},
{title:"Üçgende bilinmeyen dış açıyı bulma.",i:["Verilen iki iç açıyı yaz","İç açılar toplamından üçüncü açıyı bul","Dış açı = 180° − yanındaki iç açı","Sonucu iki iç açının toplamıyla kontrol et"]}
],
klasik:[
{q:"d₁ // d₂ ve kesenin d₁ ile yaptığı bir açı 58°'dir. Oluşan sekiz açının ölçülerini yazınız ve kullandığınız açı ilişkilerini belirtiniz.",s:"Dört açı 58° (ters, yöndeş, iç ters, dış ters açılar), dört açı 180 − 58 = 122° (komşu bütünler).",p:[{t:"58° olanlar",k:["58"]},{t:"122° olanlar",k:["122"]},{t:"İlişki adı",k:["yöndeş","ters","bütünler"]}]},
{q:"Bir üçgenin açıları x, 2x ve 3x'tir. Açıları bulunuz.",s:"x + 2x + 3x = 6x = 180 → x = 30. Açılar 30°, 60°, 90°.",p:[{t:"Toplam 180",k:["180"]},{t:"x = 30",k:["30"]},{t:"Açılar",k:["60","90"]}]},
{q:"“Her kare bir eşkenar dörtgendir ama her eşkenar dörtgen kare değildir.” cümlesini köşegen ve açı özellikleriyle açıklayınız.",s:"Karenin dört kenarı eş olduğu için eşkenar dörtgendir. Eşkenar dörtgenin açıları 90° olmak zorunda değildir ve köşegenleri eş değildir; karede ise köşegenler eş ve açılar 90°'dir.",p:[{t:"Kenarlar eş",k:["kenar","eş"]},{t:"Açılar",k:["90","açı"]},{t:"Köşegenler",k:["köşegen"]}]}
]
}
});
