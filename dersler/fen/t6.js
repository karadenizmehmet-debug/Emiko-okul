/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/*derin*/tema("fen",{
id:"t6",no:"6. Tema · 18 ders saati",ad:"Elektriğin İletimi ve Direnç",ozet:"İletken ve yalıtkan maddeler, ampul parlaklığını etkileyen değişkenler, direnç ve etkileyen faktörler, reosta",pdf:"pdf/fen-tema6.pdf",pdfAd:"Fen6_Tema6_Elektrigin_Iletimi_ve_Direnc.pdf",pdfSayfa:4,ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="18" r="11" fill="var(--amber)" opacity=".3"/><path d="M17 26a10 10 0 1 1 14 0c-2 2-3 3-3 6h-8c0-3-1-4-3-6z" fill="none" stroke="var(--ink)" stroke-width="2.6"/><path d="M20 36h8M21 40h6" stroke="var(--ink)" stroke-width="2.6"/><path d="M22 14l-2 6h5l-2 6" fill="none" stroke="var(--amber)" stroke-width="2.6"/></svg>',
konu:[
{id:"t6s1",nav:"İletken ve yalıtkan",html:`
<div class="eyebrow">1. Bölüm · Elektriği kim iletir? (FB.6.6.1)</div>
<h2>Kablonun içi neden bakır, dışı neden plastik?</h2>
<p>Bir elektrik kablosunu kesersen iki farklı madde görürsün: içte parlak <b>bakır tel</b>, dışta <b>plastik kılıf</b>. Bakır elektriği kolayca geçirir; plastik ise elektriğin dışarı kaçmasını ve bizi çarpmasını engeller.</p>
<div class="cards4">
 <div class="mini"><h4>İletken madde</h4><p>Elektrik akımını <b>iyi ileten</b> maddeler. Bütün metaller (bakır, alüminyum, demir, altın, gümüş), kurşun kalem ucundaki <b>grafit</b>, tuzlu su.</p></div>
 <div class="mini"><h4>Yalıtkan madde</h4><p>Elektrik akımını <b>iletmeyen</b> ya da çok zayıf ileten maddeler. Plastik, cam, kuru tahta, kauçuk (lastik), porselen, kâğıt, kumaş, hava.</p></div>
</div>
<div class="widget"><div class="wh">Etkileşimli · İletkenlik test devresi</div><div class="wb" data-w="iletkenTest"></div></div>
<!--PAGE--><h2>İletkenliği test etmek</h2>
<p>Bir pil, bir ampul ve bağlantı kablolarıyla devre kurulur, devrenin bir yerinde <b>açık uç</b> bırakılır. Uçlar arasına test edilecek madde konur.</p>
<div class="chain"><div class="st"><b>Ampul yanar</b></div><span class="ar">→</span><div class="st"><b>Devre tamamlandı</b></div><span class="ar">→</span><div class="st"><b>Madde iletken</b></div></div>
<div class="chain"><div class="st"><b>Ampul yanmaz</b></div><span class="ar">→</span><div class="st"><b>Akım geçmedi</b></div><span class="ar">→</span><div class="st"><b>Madde yalıtkan</b></div></div>
<div class="tbl"><table><tr><th>Nerede kullanılır?</th><th>İletken</th><th>Yalıtkan</th></tr>
<tr><td>Elektrik kablosu</td><td>Bakır tel</td><td>Plastik kılıf</td></tr>
<tr><td>Priz ve fiş</td><td>Metal uçlar</td><td>Plastik gövde</td></tr>
<tr><td>Elektrik direkleri</td><td>Alüminyum teller</td><td>Porselen/cam tutucular</td></tr>
<tr><td>Tornavida</td><td>Metal uç</td><td>Plastik sap</td></tr></table></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Su hep elektriği iletir.”</b> Saf su elektriği çok zayıf iletir. Musluk suyu, deniz suyu ve tuzlu su içindeki çözünmüş maddeler sayesinde iletkendir. İnsan vücudu da elektriği iletir! Bu yüzden <b>ıslak elle</b> elektrikli aletlere dokunmak tehlikelidir.</p></div>
<div class="box teach"><span class="bt">Güvenlik</span><p>Prize metal cisim sokma. Kablosu soyulmuş aletleri kullanma. Elektrik çarpan birine <b>çıplak elle</b> dokunma; önce sigortayı kapat ya da kuru tahta gibi yalıtkan bir cisimle ayır.</p></div>
<!--PAGE--><h2>Evdeki eşyaları inceleyelim</h2>
<p>Mutfaktaki tost makinesine bak: ısınan tel metal, tutma yeri plastik, kablonun dışı kauçuk ya da plastik. Her parça için ayrı bir soru sorulmuş: “Burada akım <b>geçsin mi, geçmesin mi?</b>” Geçmesi istenen yere iletken, bize dokunan yere yalıtkan konmuş.</p>
<div class="tbl"><table><tr><th>Eşya</th><th>Metal kısım ne işe yarar?</th><th>Yalıtkan kısım ne işe yarar?</th></tr><tr><td>Kontrol kalemi</td><td>Akımı uçtan alır</td><td>Sapı eli korur</td></tr><tr><td>Uzatma kablosu</td><td>Akımı taşır</td><td>Kılıf teması önler</td></tr><tr><td>Ampul duyu</td><td>Ampule bağlantı sağlar</td><td>Porselen gövde dışarı akım vermez</td></tr></table></div>
<h3>Test sonucunu yorumlama</h3>
<p>Ela test devresine sırayla anahtar, silgi, alüminyum folyo ve kurşun kalemin ucunu bağladı. Ampul anahtarda, folyoda ve kalem ucunda yandı. Buradan “Metaller iletkendir” diyebiliriz. Ama kalem ucu <b>metal değildir</b>, grafittir. Yani her iletken metal olmak zorunda değildir.</p>
<div class="box teach"><span class="bt">Ampul yanmadıysa hemen karar verme</span><p>Önce uçları <b>doğrudan birbirine</b> değdir. Ampul yine yanmıyorsa sorun maddede değil, devrededir: pil bitmiş, ampul bozulmuş ya da bağlantı gevşemiş olabilir. Bilim insanları da ölçüm yapmadan önce aletini kontrol eder.</p></div>
<div class="box life"><span class="bt">Yıldırım ve paratoner</span><p>Hava yalıtkandır; ama çok güçlü elektrikte yıldırım havadan geçebilir. Yüksek binalara konan <b>paratoner</b>, iletken bir çubuk ve kablodur. Yıldırımı binadan geçirmeden toprağa iletir.</p></div>
<div class="box know"><span class="bt">Kısaca</span><p>İletken akımı geçirir, yalıtkan geçirmez. Bütün metaller iletkendir ama grafit ve tuzlu su gibi metal olmayan iletkenler de vardır.</p></div>`},
{id:"t6s2",nav:"Ampulün parlaklığı",html:`
<div class="eyebrow">2. Bölüm · Parlaklığı neler değiştirir? (FB.6.6.2)</div>
<h2>Bir deneyde değişkenler</h2>
<p>Ampulün parlaklığını neyin etkilediğini anlamak için her seferinde <b>yalnızca bir şeyi</b> değiştiririz. Diğerlerini aynı tutarız. Böylece sonucu neyin değiştirdiğinden emin oluruz.</p>
<div class="cards4">
 <div class="mini"><h4>Bağımsız değişken</h4><p>Bizim <b>değiştirdiğimiz</b>. Örnek: pil sayısı.</p></div>
 <div class="mini"><h4>Bağımlı değişken</h4><p>Değişikliğe göre <b>ölçtüğümüz</b> sonuç. Örnek: ampul parlaklığı.</p></div>
 <div class="mini"><h4>Kontrol (sabit) değişken</h4><p><b>Aynı tuttuğumuz</b> her şey. Örnek: ampul sayısı, aynı tel, aynı tür pil.</p></div>
</div>
<div class="tbl"><table><tr><th>Değiştirilen</th><th>Ne olur?</th></tr>
<tr><td>Arka arkaya bağlı <b>pil sayısı artar</b></td><td>Ampul <b>daha parlak</b> yanar</td></tr>
<tr><td>Arka arkaya bağlı <b>ampul sayısı artar</b></td><td>Her ampul <b>daha sönük</b> yanar</td></tr>
<tr><td>Devredeki <b>direnç artar</b> (uzun, ince ya da direnci yüksek tel)</td><td>Ampul <b>daha sönük</b> yanar</td></tr>
<tr><td>Devredeki <b>direnç azalır</b></td><td>Ampul <b>daha parlak</b> yanar</td></tr></table></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>El fenerinin pili zayıflayınca ışık sönükleşir. Uzaktan kumandaya iki pil takılmasının bir nedeni de devreye yeterli enerjiyi sağlamaktır.</p></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Daha büyük pil her zaman daha parlak ampul demektir.”</b> Pilin boyutu değil, devreye verdiği enerji önemlidir. Deneyde adil karşılaştırma için <b>aynı tür</b> piller kullanılır.</p></div>
<!--PAGE--><h2>Deney raporu okuyalım</h2>
<p>Bir öğrenci “Arka arkaya bağlı pil sayısı arttıkça ampul daha parlak yanar” diye düşündü. Bu bir <span class="hl">hipotezdir</span>: test edilebilen bir tahmin. Üç devre kurdu; hepsinde bir ampul ve aynı kablolar vardı.</p>
<div class="svgbox"><svg viewBox="0 0 360 130" role="img" aria-label="Bir, iki ve üç pilli devrelerde ampul parlaklığı" font-family="Lexend,sans-serif" font-size="13" fill="var(--ink)" style="display:block;width:100%;max-width:520px;margin:auto"><rect x="20" y="40" width="96" height="60" stroke="var(--ink)" stroke-width="2.4" fill="none"/><circle cx="68" cy="40" r="14" fill="var(--amber)" opacity="0.35"/><circle cx="68" cy="40" r="9" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M62 34l12 12M74 34l-12 12" stroke="var(--ink)" stroke-width="2.4" fill="none"/><rect x="56" y="92" width="20" height="16" rx="3" fill="var(--teal)"/><text x="54" y="126">1 pil</text><rect x="138" y="40" width="96" height="60" stroke="var(--ink)" stroke-width="2.4" fill="none"/><circle cx="186" cy="40" r="17" fill="var(--amber)" opacity="0.55"/><circle cx="186" cy="40" r="9" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M180 34l12 12M192 34l-12 12" stroke="var(--ink)" stroke-width="2.4" fill="none"/><rect x="162" y="92" width="20" height="16" rx="3" fill="var(--teal)"/><rect x="186" y="92" width="20" height="16" rx="3" fill="var(--teal)"/><text x="172" y="126">2 pil</text><rect x="256" y="40" width="96" height="60" stroke="var(--ink)" stroke-width="2.4" fill="none"/><circle cx="304" cy="40" r="20" fill="var(--amber)" opacity="0.7500000000000001"/><circle cx="304" cy="40" r="9" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M298 34l12 12M310 34l-12 12" stroke="var(--ink)" stroke-width="2.4" fill="none"/><rect x="268" y="92" width="20" height="16" rx="3" fill="var(--teal)"/><rect x="292" y="92" width="20" height="16" rx="3" fill="var(--teal)"/><rect x="316" y="92" width="20" height="16" rx="3" fill="var(--teal)"/><text x="290" y="126">3 pil</text></svg></div>
<div class="tbl"><table><tr><th>Devre</th><th>Pil</th><th>Ampul</th><th>Parlaklık</th></tr><tr><td>1</td><td>1</td><td>1</td><td>sönük</td></tr><tr><td>2</td><td>2</td><td>1</td><td>parlak</td></tr><tr><td>3</td><td>3</td><td>1</td><td>çok parlak</td></tr></table></div>
<p><b>Yorum:</b> Değişen yalnızca pil sayısı olduğu için parlaklığı pil sayısının etkilediğini söyleyebiliriz. Hipotez <b>desteklendi</b>. İkinci devrede ampul de iki yapılsaydı neyin etkilediğini bilemezdik.</p>
<div class="tbl"><table><tr><th>Araştırma sorusu</th><th>Bağımsız</th><th>Bağımlı</th><th>Kontrol</th></tr><tr><td>Ampul sayısı parlaklığı etkiler mi?</td><td>ampul sayısı</td><td>parlaklık</td><td>pil sayısı, tel</td></tr><tr><td>Telin kalınlığı parlaklığı etkiler mi?</td><td>telin kalınlığı</td><td>parlaklık</td><td>telin boyu ve cinsi, pil, ampul</td></tr></table></div>
<div class="box myth"><span class="bt">Dikkat</span><p>Oyuncağa kutusunda yazandan <b>fazla</b> pil bağlanmaz. Ampul ya da motor dayanamayıp bozulabilir.</p></div>
<div class="box know"><span class="bt">Kısaca</span><p>Bir soruda değiştirilen bağımsız, gözlenen bağımlı, aynı tutulan kontrol değişkenidir.</p></div>`},
{id:"t6s3",nav:"Direnç",html:`
<div class="eyebrow">3. Bölüm · Akıma karşı koyan zorluk (FB.6.6.3)</div>
<h2>Direnç nedir?</h2>
<div class="vidkutu"><div class="vh">🎬 Video · Direnç neye bağlı? <span>1 dk 31 sn</span></div><video controls playsinline preload="none" poster="video/direnc.jpg?s=2" src="video/direnc.mp4?s=2"></video></div>
<p>Kalabalık bir koridordan geçmek, boş ve geniş bir koridordan geçmekten zordur. Elektrik akımı da maddelerin içinden geçerken bir zorlukla karşılaşır. Maddenin elektrik akımına karşı gösterdiği bu zorluğa <span class="hl">direnç</span> denir.</p>
<div class="rule">Direnç büyüdükçe devreden geçen akım azalır, ampul <b>sönükleşir</b>.</div>
<div class="widget"><div class="wh">Etkileşimli · Direnç laboratuvarı</div><div class="wb" data-w="direncLab"></div></div>
<!--PAGE--><h2>Direnci etkileyen üç faktör</h2>
<div class="tbl"><table><tr><th>Faktör</th><th>Değişim</th><th>Direnç</th></tr>
<tr><td><b>Uzunluk</b></td><td>Tel uzar</td><td><b>Artar</b></td></tr>
<tr><td><b>Kesit alanı</b> (kalınlık)</td><td>Tel kalınlaşır</td><td><b>Azalır</b></td></tr>
<tr><td><b>Telin cinsi</b> (maddenin türü)</td><td>Bakır yerine nikel-krom</td><td><b>Artar</b></td></tr></table></div>
<div class="box life"><span class="bt">Koridor benzetmesi</span><p><b>Uzun</b> koridor: yol uzar, zorluk artar. <b>Geniş</b> koridor: aynı anda çok kişi geçer, zorluk azalır. <b>Kalabalık</b> koridor (farklı madde): her adım zorlaşır.</p></div>
<div class="box know"><span class="bt">Biliyor muydun?</span><p>Ütü, saç kurutma makinesi, ekmek kızartma makinesi ve elektrikli ısıtıcıların içinde direnci yüksek <b>nikel-krom</b> teller vardır. Akım bu tellerden geçerken teller ısınır. Evdeki kablolarda ise ısınma istemediğimiz için direnci düşük <b>bakır</b> kullanılır.</p></div>
<div class="box teach"><span class="bt">Deney · Adil test</span><p>Uzunluğun etkisini incelerken telin <b>cinsi ve kalınlığı aynı</b>, yalnızca <b>uzunluğu farklı</b> olmalıdır. Kalınlığı incelerken ise uzunluk ve cins aynı tutulur. Her deneyde tek değişken!</p></div>
<!--PAGE--><h2>Hangi telin direnci daha büyük?</h2>
<p>Tel sorularında önce iki teli yan yana yaz ve <b>neyin farklı olduğunu</b> bul. Yalnız bir şey farklıysa karar kolaydır. Uzunluk farklıysa uzun olanın, kalınlık farklıysa ince olanın direnci büyüktür.</p>
<div class="svgbox"><svg viewBox="0 0 360 150" role="img" aria-label="Uzunluğu ve kalınlığı farklı teller" font-family="Lexend,sans-serif" font-size="13" fill="var(--ink)" style="display:block;width:100%;max-width:520px;margin:auto"><path d="M20 25H120" stroke="var(--acc)" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M20 60H220" stroke="var(--acc)" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M20 100H120" stroke="var(--acc)" stroke-width="12"/><path d="M20 135H120" stroke="var(--acc)" stroke-width="2.6" fill="none" stroke-linecap="round"/><text x="235" y="30">K: kısa, ince</text><text x="235" y="65">L: uzun, ince</text><text x="235" y="105">M: kısa, kalın</text><text x="235" y="140">N: kısa, ince</text></svg></div>
<div class="tbl"><table><tr><th>Karşılaştır</th><th>Fark</th><th>Sonuç</th></tr><tr><td>K ile L</td><td>uzunluk</td><td>L’nin direnci büyük</td></tr><tr><td>M ile N</td><td>kalınlık</td><td>N’nin direnci büyük</td></tr><tr><td>K ile N</td><td>yok (aynı cins)</td><td>dirençleri eşit</td></tr><tr><td>L ile M</td><td>hem boy hem kalınlık</td><td>L’nin direnci en büyük</td></tr></table></div>
<div class="box teach"><span class="bt">Bir deney planla</span><p>Uzunluğun etkisini görmek için <b>K ve L</b>’yi seçersin. Kalınlığın etkisi için <b>M ve N</b>’yi. L ile M’yi seçersen iki şey birden değişir; sonuç hangisinden geldi, bilemezsin.</p></div>
<p>Direnç <b>ohm</b> birimiyle ölçülür. Ohm’un simgesi <b>Ω</b>’dur ve ölçen araca ohmmetre denir. İletkenlerin direnci küçük, yalıtkanların direnci çok büyüktür. Yani iletken ve yalıtkan arasındaki farkı da aslında direnç belirler.</p>
<div class="box life"><span class="bt">İnce pipet</span><p>Aynı ayranı ince ve uzun bir pipetle içmek, kalın ve kısa bir pipetle içmekten zordur. Telde akım da böyle zorlanır.</p></div>`},
{id:"t6s4",nav:"Reosta",html:`
<div class="eyebrow">4. Bölüm · Ayarlanabilir direnç (FB.6.6.3)</div>
<h2>Sesi açıp kısmanın sırrı</h2>
<p>Bir direnç telinin üzerinde kayabilen bir <b>sürgü</b> düşün. Sürgüyü kaydırınca akımın geçtiği telin <b>uzunluğu</b> değişir, dolayısıyla direnç de değişir. Direnci isteğe göre ayarlanabilen bu araca <span class="hl">reosta</span> denir.</p>
<div class="widget"><div class="wh">Etkileşimli · Reosta</div><div class="wb" data-w="reosta"></div></div>
<div class="cards4">
 <div class="mini"><h4>Işık ayarlı lamba</h4><p>Düğme çevrilince direnç değişir, ışık parlaklaşır ya da sönükleşir.</p></div>
 <div class="mini"><h4>Ses düğmesi</h4><p>Radyo ve hoparlörlerde ses seviyesi benzer şekilde ayarlanır.</p></div>
 <div class="mini"><h4>Oyuncak araba</h4><p>Kumandadaki ayar, motordan geçen akımı değiştirip hızı ayarlar.</p></div>
 <div class="mini"><h4>Vantilatör</h4><p>Hız kademesi değişince motor daha hızlı ya da yavaş döner.</p></div>
</div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Reosta elektrik üretir.”</b> Hayır! Reosta enerji üretmez; yalnızca direnci değiştirerek devreden geçen akımı <b>ayarlar</b>.</p></div>
<!--PAGE--><h2>Reostalı devreyi okuyalım</h2>
<p>Reostalı devrede ampulün parlaklığını sürgünün yeri belirler. Şunu sor: “Akım telin <b>ne kadarından</b> geçiyor?” Uzun kısmından geçiyorsa direnç büyük, ampul sönüktür.</p>
<div class="chain"><div class="st"><b>Sürgü kayar</b></div><span class="ar">→</span><div class="st"><b>Akımın geçtiği tel kısalır</b></div><span class="ar">→</span><div class="st"><b>Direnç azalır</b></div><span class="ar">→</span><div class="st"><b>Akım artar</b></div><span class="ar">→</span><div class="st"><b>Ampul parlaklaşır</b></div></div>
<p>Sürgü ters yöne kayarsa zincirin bütün sözcükleri de tersine döner: tel uzar, direnç artar, akım azalır, ampul sönükleşir.</p>
<div class="tbl"><table><tr><th>Yapmak istediğim</th><th>Reosta ile</th><th>Reosta olmadan</th></tr><tr><td>Ampulü sönükleştirmek</td><td>direnci artırırım</td><td>bir pil çıkarırım</td></tr><tr><td>Ampulü parlaklaştırmak</td><td>direnci azaltırım</td><td>bir pil eklerim</td></tr><tr><td>Işığı yavaş yavaş kısmak</td><td>sürgüyü yavaşça kaydırırım</td><td>yapamam; pil tek tek azalır</td></tr></table></div>
<div class="box teach"><span class="bt">Kendi reostanı yap (öğretmeninle)</span><p>Kurşun kalemin içindeki grafit ucu açığa çıkar. Pil ve küçük bir ampulden oluşan devrede bir kabloyu ucun başına bağla, diğerini grafit üzerinde kaydır. Yalnızca <b>pil</b> kullan, asla prizi kullanma. Aradaki grafit kısaldıkça ampul parlaklaşır.</p></div>
<div class="box know"><span class="bt">Kısaca</span><p>Reosta = boyu ayarlanan direnç. Tel kısa: direnç az, ışık çok. Tel uzun: direnç çok, ışık az.</p></div>`}
],
q:{
det:[
{title:"Yanmayan ampul",story:"Zeynep test devresinin açık uçlarına sırayla dört cisim bağladı: plastik tarak, alüminyum folyo, silgi, tahta cetvel. Yalnızca birinde ampul yandı.",clues:["Metaller iletkendir.","Plastik, kauçuk ve tahta yalıtkandır."],q:"Ampul hangi cisimde yandı?",o:["Alüminyum folyo","Plastik tarak","Silgi","Tahta cetvel"],a:0,ex:"Alüminyum metaldir, iletkendir ve devreyi tamamlar."},
{title:"Elektrikçinin aleti",story:"Elektrikçi Hasan Usta'nın pensesinin ucu metal, sapı ise kalın plastik kaplıdır.",clues:["Sap elle tutulur.","Plastik yalıtkandır."],q:"Sapın plastik olmasının nedeni nedir?",o:["Elektrik çarpmasını önlemek","Pensenin hafif olması","Metali paslanmaktan korumak","Akımı artırmak"],a:0,ex:"Yalıtkan sap, akımın ustanın eline geçmesini engeller."},
{title:"Sönük fener",story:"Can iki aynı ampulü arka arkaya bağladığı devrede ampullerin, tek ampullü devreye göre daha sönük yandığını gördü. Pil aynıydı.",clues:["Pil sayısı değişmedi.","Ampul sayısı arttı."],q:"Sönüklüğün nedeni nedir?",o:["Ampul sayısının artması","Pil sayısının artması","Kabloların yalıtkan olması","Ampullerin bozuk olması"],a:0,ex:"Arka arkaya bağlı ampul sayısı artınca her biri daha sönük yanar."},
{title:"Isıtıcının teli",story:"Elektrikli ısıtıcının içinde ince ve uzun, nikel-krom bir tel kıvrılmıştır. Akım geçince tel kızarır.",clues:["İnce tel → çok direnç","Uzun tel → çok direnç","Nikel-krom → çok direnç"],q:"Bu tel neden seçilmiştir?",o:["Direnci yüksek olduğu ve ısındığı için","Direnci düşük olduğu için","Yalıtkan olduğu için","Ucuz olduğu için"],a:0,ex:"Yüksek direnç akım geçerken ısınmayı sağlar."},
{title:"Tiyatro ışığı",story:"Sahnede perde kapanırken ışık birden değil, yavaş yavaş sönüyor. Görevli bir sürgüyü kaydırıyor.",clues:["Işık kademesiz azalıyor","Sürgü kayıyor"],q:"Sürgü kayarken devrede ne olur?",o:["Direnç artar, akım azalır","Direnç azalır, akım artar","Pil sayısı artar","Teller yalıtkana dönüşür"],a:0,ex:"Reostanın direnci artınca ışık sönükleşir."}
],
dy:[
{q:"Bütün metaller elektriği iletir.",a:0,ex:"Metaller iletkendir."},
{q:"Kurşun kalemin ucundaki grafit yalıtkandır.",a:1,ex:"Grafit metal olmadığı hâlde iletkendir."},
{q:"Saf su elektriği çok iyi iletir.",a:1,ex:"Saf su çok zayıf iletir; tuzlu su iletkendir."},
{q:"Arka arkaya bağlı pil sayısı artarsa ampul daha parlak yanar.",a:0,ex:"Devreye verilen enerji artar."},
{q:"Telin uzunluğu artarsa direnci azalır.",a:1,ex:"Uzunluk artınca direnç artar."},
{q:"Kalın telin direnci, aynı cins ve uzunluktaki ince telden küçüktür.",a:0,ex:"Kesit alanı büyüyünce direnç azalır."},
{q:"Telin direnci yapıldığı maddenin cinsine bağlıdır.",a:0,ex:"Bakır az, nikel-krom çok direnç gösterir."},
{q:"Reosta devreye enerji veren bir araçtır.",a:1,ex:"Reosta direnci ayarlar, enerji üretmez."},
{q:"Deneyde değiştirdiğimiz değişkene bağımsız değişken denir.",a:0,ex:"Ölçtüğümüz sonuç bağımlı değişkendir."},
{q:"Her iletken madde metaldir.",a:1,ex:"Grafit ve tuzlu su metal olmadığı hâlde iletkendir."},
{q:"Direnç birimi ohm'dur.",a:0,ex:"Simgesi Ω."},
{q:"Test edilebilen tahmine hipotez denir.",a:0,ex:"Deneyle sınanır."},
{q:"Bir deneyde iki değişken birden değiştirilirse sonuç daha kesin olur.",a:1,ex:"Hangisinin etkilediği anlaşılamaz."},
{q:"Yalıtkanların direnci çok büyüktür.",a:0,ex:"Akım geçmekte çok zorlanır."},
{q:"Paratoner yalıtkan maddeden yapılır.",a:1,ex:"Yıldırımı toprağa iletmek için iletken olmalıdır."},
{q:"Reostada akımın geçtiği tel kısalırsa ampul parlaklaşır.",a:0,ex:"Direnç azalır."}
],
test:[
{q:"Aşağıdakilerden hangisi yalıtkandır?",o:["Porselen","Bakır","Demir","Alüminyum"],a:0,ex:"Porselen yalıtkandır; elektrik direklerinde tutucu olarak kullanılır."},
{q:"Elektrik kablolarının dışının plastikle kaplanmasının amacı nedir?",o:["Elektrik çarpmasını önlemek","Akımı artırmak","Kabloyu ağırlaştırmak","Direnci azaltmak"],a:0,ex:"Plastik yalıtkandır."},
{q:"Test devresine hangisi bağlanırsa ampul yanar?",o:["Madenî para","Lastik silgi","Cam bilye","Kâğıt"],a:0,ex:"Madenî para metaldir, iletkendir."},
{q:"Ampulün parlaklığını artırmak için ne yapılmalıdır?",o:["Arka arkaya pil sayısını artırmak","Arka arkaya ampul sayısını artırmak","Daha uzun tel kullanmak","Daha ince tel kullanmak"],a:0,ex:"Pil sayısı artınca ampul parlaklaşır."},
{q:"Hangisi direnci ARTIRIR?",o:["Teli uzatmak","Teli kalınlaştırmak","Teli kısaltmak","Bakır tel kullanmak"],a:0,ex:"Uzunluk arttıkça direnç artar."},
{q:"Pil sayısının parlaklığa etkisini inceleyen deneyde hangisi SABİT tutulmalıdır?",o:["Ampul sayısı","Pil sayısı","Ampul parlaklığı","Hiçbiri"],a:0,ex:"Pil sayısı bağımsız, parlaklık bağımlı, ampul sayısı kontrol değişkenidir."},
{q:"Telin kalınlığının dirence etkisini incelemek için hangi iki tel karşılaştırılmalıdır?",o:["Aynı cins, aynı uzunluk, farklı kalınlık","Farklı cins, aynı uzunluk","Aynı kalınlık, farklı uzunluk","Farklı cins, farklı kalınlık"],a:0,ex:"Yalnızca incelenen değişken farklı olmalıdır."},
{q:"Reostanın sürgüsü kaydırılıp akımın geçtiği tel uzatılırsa ampul ne olur?",o:["Sönükleşir","Parlaklaşır","Değişmez","Patlar"],a:0,ex:"Tel uzar, direnç artar, ampul sönükleşir."},
{q:"Hangisinde reosta mantığı kullanılmaz?",o:["Kibrit","Ses ayar düğmesi","Işık ayarlı lamba","Vantilatör hız ayarı"],a:0,ex:"Kibrit elektrikle çalışmaz."},
{q:"Ütünün ısıtıcı telinde hangisi kullanılır?",o:["Direnci yüksek nikel-krom","Direnci düşük bakır","Plastik","Cam"],a:0,ex:"Yüksek direnç ısı üretimini sağlar."},
{q:"Test devresinde uçlar doğrudan birleştirildiği hâlde ampul yanmıyor. Hangisi söylenebilir?",o:["Devrede arıza vardır","Hava iletkendir","Test edilen madde yalıtkandır","Ampul çok parlaktır"],a:0,ex:"Önce devre kontrol edilir."},
{q:"Metal olmadığı hâlde iletken olan hangisidir?",o:["Grafit","Cam","Bakır","Kauçuk"],a:0,ex:"Kalem ucundaki grafit iletkendir."},
{q:"Aynı cins tellerden hangisinin direnci en büyüktür?",o:["Uzun ve ince","Uzun ve kalın","Kısa ve ince","Kısa ve kalın"],a:0,ex:"Uzunluk artırır, kalınlık azaltır."},
{q:"Uzunluğun dirence etkisi için hangi iki tel seçilmelidir?",o:["Kısa ince bakır, uzun ince bakır","Kısa ince bakır, uzun kalın bakır","Kısa ince bakır, uzun ince demir","Kısa kalın demir, uzun ince bakır"],a:0,ex:"Yalnız uzunluk farklı olmalıdır."},
{q:"Ampul sayısının parlaklığa etkisi araştırılırken bağımlı değişken hangisidir?",o:["Parlaklık","Ampul sayısı","Pil sayısı","Telin cinsi"],a:0,ex:"Gözlenen sonuç bağımlı değişkendir."},
{q:"Işığın yavaş yavaş kısılması için devreye hangisi eklenir?",o:["Reosta","İkinci bir pil","Yalıtkan silgi","Daha kısa kablo"],a:0,ex:"Reosta direnci azar azar değiştirir."}
],
match:[
{title:"Madde ve özellik",p:[["Bakır","İletken metal"],["Grafit","Metal olmayan iletken"],["Kauçuk","Yalıtkan"],["Tuzlu su","İletken sıvı"],["Nikel-krom","Direnci yüksek tel"]]},
{title:"Değişiklik ve sonuç",p:[["Pil sayısı artar","Ampul parlaklaşır"],["Ampul sayısı artar","Ampuller sönükleşir"],["Tel uzar","Direnç artar"],["Tel kalınlaşır","Direnç azalır"],["Reosta sürgüsü","Direnci ayarlar"]]},
{title:"Deneyin parçaları",p:[["Bağımsız değişken","değiştirdiğim"],["Bağımlı değişken","gözlediğim sonuç"],["Kontrol değişkeni","aynı tuttuğum"],["Hipotez","test edilebilen tahmin"]]}
],
fill:{items:[
{t:"Elektrik akımını iyi ileten maddelere ___ madde denir.",a:"iletken"},
{t:"Elektrik akımını iletmeyen maddelere ___ madde denir.",a:"yalıtkan"},
{t:"Maddenin elektrik akımına karşı gösterdiği zorluğa ___ denir.",a:"direnç"},
{t:"Telin kesit alanı artarsa direnci ___.",a:"azalır"},
{t:"Direnci ayarlanabilen araca ___ denir.",a:"reosta"},
{t:"Deneyde ölçtüğümüz sonuca ___ değişken denir.",a:"bağımlı"}
],extra:["artar","bağımsız","sigorta","ampul"]},
sira:[
{title:"İletkenlik testi: sıraya koy.",i:["Pil, ampul ve kablolarla devre kur","Devrede açık uç bırak","Test edilecek maddeyi uçlara bağla","Ampulün yanıp yanmadığını gözle","Maddeyi iletken ya da yalıtkan olarak sınıflandır"]},
{title:"Direnci küçükten büyüğe sırala (aynı uzunluk ve kalınlık).",i:["Bakır","Alüminyum","Demir","Nikel-krom"]},
{title:"Reosta sürgüsü telin boyunu uzatıyor. Neler olur?",i:["Akımın geçtiği tel uzar","Direnç artar","Akım azalır","Ampul sönükleşir"]}
],
klasik:[
{q:"Elektrik kablolarında neden bakır ve plastik birlikte kullanılır? Açıklayınız.",s:"Bakır iletkendir ve akımı iletir. Plastik yalıtkandır; akımın dışarı çıkmasını ve elektrik çarpmasını önler.",p:[{t:"Bakır iletken",k:["bakır","ilet"]},{t:"Plastik yalıtkan",k:["plastik","yalıtkan"]},{t:"Güvenlik",k:["çarp","güven","koru"]}]},
{q:"Telin uzunluğunun ampul parlaklığına etkisini inceleyen bir deneyin bağımsız, bağımlı ve kontrol değişkenlerini yazınız.",s:"Bağımsız: telin uzunluğu. Bağımlı: ampulün parlaklığı. Kontrol: telin cinsi, kalınlığı, pil sayısı, ampul sayısı.",p:[{t:"Bağımsız",k:["uzunluk"]},{t:"Bağımlı",k:["parlaklık"]},{t:"Kontrol",k:["cins","kalınlık","pil"]}]},
{q:"Işık ayarlı bir lambanın nasıl çalıştığını direnç kavramıyla açıklayınız.",s:"Düğme bir reosta gibi akımın geçtiği telin uzunluğunu değiştirir. Direnç artınca akım azalır ve lamba sönükleşir; direnç azalınca lamba parlaklaşır.",p:[{t:"Reosta/ayarlı direnç",k:["reosta","ayar"]},{t:"Direnç değişir",k:["direnç"]},{t:"Parlaklık ilişkisi",k:["sönük","parlak"]}]},
{q:"Yusuf uzun ince bir bakır tel ile kısa kalın bir bakır teli karşılaştırıp “Uzunluk direnci artırır” sonucuna vardı. Deneydeki hatayı yazınız.",s:"İki değişkeni birden değiştirmiştir: uzunluk ve kalınlık. Uzunluğu incelemek için kalınlık ve cins aynı olmalıydı.",p:[{t:"İki değişken",k:["uzunluk","kalınlık"]},{t:"Sabit tutma",k:["aynı","sabit"]},{t:"Sonuç",k:["bilinemez","anlaşılmaz","hangisi"]}]},
{q:"Evinizdeki bir elektrikli aletin iletken ve yalıtkan kısımlarını yazıp görevlerini açıklayınız.",s:"Örnek: Ütünün fişindeki metal uçlar ve teller iletkendir, akımı taşır. Plastik fiş gövdesi ve kablo kılıfı yalıtkandır, bizi elektrik çarpmasından korur.",p:[{t:"İletken kısım",k:["metal","tel"]},{t:"Yalıtkan kısım",k:["plastik","kauçuk","porselen"]},{t:"Görev",k:["korur","taşır","iletir"]}]}
]
}
});
