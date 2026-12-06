/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
(()=>{
const A=arA;
tema("ar",{
id:"t2",no:"2. Tema · Haydi Okula!",ad:"Haydi Okula!",ozet:"Okulun bölümleri, okul eşyaları, yer-yön bildiren kelimeler ve sıra sayıları",
pdf:"pdf/ar-tema2.pdf",pdfAd:"Arapca6_Tema2_Haydi_Okula.pdf",pdfSayfa:3,
ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 20 24 8l18 12" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="20" width="28" height="22" rx="2" fill="var(--amber)" opacity=".85"/><rect x="20" y="30" width="8" height="12" fill="var(--ink)"/><rect x="13" y="24" width="5" height="5" fill="var(--paper)"/><rect x="30" y="24" width="5" height="5" fill="var(--paper)"/><path d="M24 8V2h7v4h-7" fill="var(--teal)"/></svg>',
konu:[
{id:"a2s1",nav:"Okulumuz",html:`
<div class="eyebrow">Bölüm 1 · Okulun bölümleri</div>
<h2>${A("هَيَّا إِلَى الْمَدْرَسَةِ!")} Haydi okula!</h2>
<p>Okul Arapçada ${A("مَدْرَسَةٌ")} demektir. Okulumuzda pek çok bölüm vardır. Her bölümün Arapça adını öğrenince okulumuzu Arapça gezdirebiliriz.</p>
<div class="cards4">
 <div class="mini"><h4>${A("فَصْلٌ")}</h4><p>sınıf (derslik)</p></div>
 <div class="mini"><h4>${A("مَكْتَبَةٌ")}</h4><p>kütüphane</p></div>
 <div class="mini"><h4>${A("مَقْصَفٌ")}</h4><p>kantin</p></div>
 <div class="mini"><h4>${A("سَاحَةٌ")}</h4><p>okul bahçesi</p></div>
 <div class="mini"><h4>${A("مُخْتَبَرٌ")}</h4><p>laboratuvar</p></div>
 <div class="mini"><h4>${A("مَلْعَبٌ")}</h4><p>spor sahası, oyun alanı</p></div>
 <div class="mini"><h4>${A("مَسْجِدٌ")}</h4><p>mescit</p></div>
 <div class="mini"><h4>${A("غُرْفَةُ الْمُدِيرِ")}</h4><p>müdür odası</p></div>
</div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Okulun ilk gününde yeni gelen bir öğrenciye okulu gezdirdiğini düşün. “Burası kütüphane.” demek için ${A("هَذِهِ مَكْتَبَةٌ.")} diyebilirsin. Okulunun adını söylemek için de ${A("هَذِهِ مَدْرَسَتِي.")} (Bu benim okulum.) dersin.</p></div>
<!--PAGE--><h2>Okulumda … var</h2>
<p>Okulda bir yerin olduğunu söylemek için ${A("فِي مَدْرَسَتِي")} (okulumda) kalıbını kullanırız. Ardından yerin adı gelir.</p>
<div class="tbl sm"><table>
<tr><th>Arapça</th><th>Türkçe</th></tr>
<tr><td>${A("فِي مَدْرَسَتِي مَكْتَبَةٌ.")}</td><td>Okulumda kütüphane var.</td></tr>
<tr><td>${A("فِي مَدْرَسَتِي مَلْعَبٌ.")}</td><td>Okulumda spor sahası var.</td></tr>
<tr><td>${A("فِي مَدْرَسَتِي مَسْجِدٌ.")}</td><td>Okulumda mescit var.</td></tr>
<tr><td>${A("فِي مَدْرَسَتِي مُخْتَبَرٌ.")}</td><td>Okulumda laboratuvar var.</td></tr>
</table></div>
<div class="box know"><span class="bt">Biliyor musun?</span><p>${A("مَدْرَسَةٌ")} (okul), ${A("مَكْتَبَةٌ")} (kütüphane) ve ${A("مَلْعَبٌ")} (oyun alanı) kelimelerinin başında ${A("مَـ")} vardır. Arapçada başı ${A("مَـ")} ile başlayan pek çok kelime bir işin yapıldığı <b>yeri</b> anlatır: ders okunan yer, kitapların durduğu yer, oyun oynanan yer.</p></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Türkçedeki medrese ile Arapçadaki ${A("مَدْرَسَةٌ")} ilgisizdir.”</b> Hayır! Türkçedeki “medrese” kelimesi Arapçadaki ${A("مَدْرَسَةٌ")} kelimesinden gelir. İkisi de ders okunan yer, yani okul demektir.</p></div>`},
{id:"a2s2",nav:"Okulda ne yaparız?",html:`
<div class="eyebrow">Bölüm 2 · Bölümler ve etkinlikler</div>
<h2>Hangi bölümde ne yaparız?</h2>
<p>Okulun her bölümünde farklı bir şey yaparız. Arapçada “biz” için fiilin başına ${A("نَـ")} gelir: ${A("نَقْرَأُ")} okuruz, ${A("نَلْعَبُ")} oynarız.</p>
<div class="tbl sm"><table>
<tr><th>Arapça</th><th>Türkçe</th></tr>
<tr><td>${A("نَدْرُسُ فِي الْفَصْلِ.")}</td><td>Sınıfta ders çalışırız.</td></tr>
<tr><td>${A("نَقْرَأُ فِي الْمَكْتَبَةِ.")}</td><td>Kütüphanede okuruz.</td></tr>
<tr><td>${A("نَأْكُلُ فِي الْمَقْصَفِ.")}</td><td>Kantinde yemek yeriz.</td></tr>
<tr><td>${A("نَلْعَبُ فِي السَّاحَةِ.")}</td><td>Bahçede oynarız.</td></tr>
<tr><td>${A("نُصَلِّي فِي الْمَسْجِدِ.")}</td><td>Mescitte namaz kılarız.</td></tr>
</table></div>
<div class="widget"><div class="wh">Etkileşimli · Okul haritası</div><div class="wb" data-w="arOkulHarita"></div></div>
<!--PAGE--><h2>Nerede? ${A("أَيْنَ؟")}</h2>
<p>Bir yerin nerede olduğunu sormak için ${A("أَيْنَ")} (nerede) kullanırız. Cevapta ${A("فِي")} (-de, -da) gelir.</p>
<div class="cards4">
 <div class="mini"><h4>${A("أَيْنَ أَحْمَدُ؟")}</h4><p>Ahmet nerede?</p></div>
 <div class="mini"><h4>${A("أَحْمَدُ فِي الْمَكْتَبَةِ.")}</h4><p>Ahmet kütüphanede.</p></div>
 <div class="mini"><h4>${A("أَيْنَ الْمُعَلِّمُ؟")}</h4><p>Öğretmen nerede?</p></div>
 <div class="mini"><h4>${A("الْمُعَلِّمُ فِي الْفَصْلِ.")}</h4><p>Öğretmen sınıfta.</p></div>
</div>
<div class="box know"><span class="bt">Dikkat</span><p>${A("فِي")} kelimesinden sonra gelen kelimenin sonu <b>esre</b> (i sesi) alır: ${A("الْمَكْتَبَةُ")} → ${A("فِي الْمَكْتَبَةِ")}, ${A("الْفَصْلُ")} → ${A("فِي الْفَصْلِ")}.</p></div>
<div class="box teach"><span class="bt">Sınıfta dene</span><p>Bir arkadaşın ${A("أَيْنَ أَنْتَ؟")} (Neredesin?) diye sorsun. Sen de okulda olduğun yeri söyle: ${A("أَنَا فِي الْفَصْلِ.")} (Ben sınıftayım.)</p></div>`},
{id:"a2s3",nav:"Okul eşyalarım",html:`
<div class="eyebrow">Bölüm 3 · Okul eşyaları</div>
<h2>Çantamda neler var?</h2>
<p>Okul eşyalarının bir kısmı erkek (eril), bir kısmı kadın (dişil) kelimedir. Sonu ${A("ـَةٌ")} ile biten kelimeler genellikle dişildir.</p>
<div class="tbl sm"><table>
<tr><th>Eril (${A("هَذَا")})</th><th>Dişil (${A("هَذِهِ")})</th></tr>
<tr><td>${A("قَلَمٌ")} kalem</td><td>${A("حَقِيبَةٌ")} çanta</td></tr>
<tr><td>${A("كِتَابٌ")} kitap</td><td>${A("مِسْطَرَةٌ")} cetvel</td></tr>
<tr><td>${A("دَفْتَرٌ")} defter</td><td>${A("مِمْحَاةٌ")} silgi</td></tr>
<tr><td>${A("كُرْسِيٌّ")} sandalye</td><td>${A("مِبْرَاةٌ")} kalemtıraş</td></tr>
<tr><td>${A("بَابٌ")} kapı</td><td>${A("سَبُّورَةٌ")} yazı tahtası</td></tr>
<tr><td>${A("حَاسُوبٌ")} bilgisayar</td><td>${A("طَاوِلَةٌ")} masa, sıra</td></tr>
</table></div>
<div class="rule">Eril eşya: ${A("هَذَا قَلَمٌ.")} &nbsp;|&nbsp; Dişil eşya: ${A("هَذِهِ حَقِيبَةٌ.")}</div>
<!--PAGE--><h2>Bu ne? ${A("مَا هَذَا؟")} · ${A("مَا هَذِهِ؟")}</h2>
<p>Bir eşyanın adını sormak için ${A("مَا هَذَا؟")} (eril) ya da ${A("مَا هَذِهِ؟")} (dişil) deriz. Eşyanın bizim olduğunu söylemek için 1. temada öğrendiğimiz ${A("ـِي")} ekini kullanırız.</p>
<div class="cards4">
 <div class="mini"><h4>${A("مَا هَذَا؟")}</h4><p>${A("هَذَا كِتَابِي.")} Bu benim kitabım.</p></div>
 <div class="mini"><h4>${A("مَا هَذِهِ؟")}</h4><p>${A("هَذِهِ حَقِيبَتِي.")} Bu benim çantam.</p></div>
 <div class="mini"><h4>${A("عِنْدِي قَلَمٌ.")}</h4><p>Kalemim var.</p></div>
 <div class="mini"><h4>${A("عِنْدِي مِسْطَرَةٌ.")}</h4><p>Cetvelim var.</p></div>
</div>
<div class="box know"><span class="bt">Hatırla</span><p>Sonu ${A("ـَةٌ")} olan kelimeye ${A("ـِي")} eklenince ${A("ة")} harfi ${A("ت")} olur: ${A("حَقِيبَةٌ")} → ${A("حَقِيبَتِي")}, ${A("مِسْطَرَةٌ")} → ${A("مِسْطَرَتِي")}.</p></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Teneffüste arkadaşın silgini ödünç istedi. ${A("هَذِهِ مِمْحَاتِي.")} (Bu benim silgim.) diyerek uzatabilirsin.</p></div>`},
{id:"a2s4",nav:"Nerede? Yer ve yön",html:`
<div class="eyebrow">Bölüm 4 · Yer-yön bildiren kelimeler</div>
<h2>Kalem nerede?</h2>
<p>Bir eşyanın yerini anlatmak için yer-yön kelimeleri kullanırız. Bu kelimelerden sonra gelen kelime de esre (i sesi) ile biter.</p>
<div class="tbl sm"><table>
<tr><th>Arapça</th><th>Türkçe</th><th>Örnek</th></tr>
<tr><td>${A("فِي")}</td><td>içinde</td><td>${A("الْكِتَابُ فِي الْحَقِيبَةِ.")} Kitap çantanın içinde.</td></tr>
<tr><td>${A("عَلَى")}</td><td>üzerinde</td><td>${A("الْقَلَمُ عَلَى الطَّاوِلَةِ.")} Kalem masanın üzerinde.</td></tr>
<tr><td>${A("تَحْتَ")}</td><td>altında</td><td>${A("الْحَقِيبَةُ تَحْتَ الطَّاوِلَةِ.")} Çanta masanın altında.</td></tr>
<tr><td>${A("فَوْقَ")}</td><td>üstünde, yukarısında</td><td>${A("السَّاعَةُ فَوْقَ السَّبُّورَةِ.")} Saat tahtanın üstünde.</td></tr>
<tr><td>${A("أَمَامَ")}</td><td>önünde</td><td>${A("الْمُعَلِّمُ أَمَامَ السَّبُّورَةِ.")} Öğretmen tahtanın önünde.</td></tr>
<tr><td>${A("خَلْفَ")}</td><td>arkasında</td><td>${A("الْكُرْسِيُّ خَلْفَ الطَّاوِلَةِ.")} Sandalye masanın arkasında.</td></tr>
<tr><td>${A("بِجَانِبِ")}</td><td>yanında</td><td>${A("الْمِمْحَاةُ بِجَانِبِ الْقَلَمِ.")} Silgi kalemin yanında.</td></tr>
<tr><td>${A("بَيْنَ")}</td><td>arasında</td><td>${A("الْمِسْطَرَةُ بَيْنَ الْكِتَابِ وَالدَّفْتَرِ.")} Cetvel kitap ile defterin arasında.</td></tr>
</table></div>
<div class="widget"><div class="wh">Etkileşimli · Top nerede?</div><div class="wb" data-w="arNerede"></div></div>
<!--PAGE--><h2>${A("عَلَى")} mı, ${A("فَوْقَ")} mu?</h2>
<p>İkisi de Türkçeye “üstünde” diye çevrilebilir ama anlamları farklıdır.</p>
<div class="cards4">
 <div class="mini"><h4>${A("عَلَى")}</h4><p>Eşya bir yere <b>değiyor</b>, onun üzerinde duruyor: ${A("الْكِتَابُ عَلَى الطَّاوِلَةِ.")}</p></div>
 <div class="mini"><h4>${A("فَوْقَ")}</h4><p>Eşya <b>daha yukarıda</b>, aralarında boşluk var: ${A("الْمِصْبَاحُ فَوْقَ الطَّاوِلَةِ.")} (Lamba masanın üstünde.)</p></div>
</div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Yer-yön kelimesinden sonra kelimenin sonu hep ötre (u) olur.”</b> Hayır! Yer-yön kelimelerinden sonra gelen kelime esre (i) alır: ${A("عَلَى الطَّاوِلَةِ")}, ${A("تَحْتَ الْكُرْسِيِّ")}, ${A("فِي الْحَقِيبَةِ")}.</p></div>
<div class="box teach"><span class="bt">Sınıfta dene</span><p>Kalemini masanın farklı yerlerine koy. Arkadaşın ${A("أَيْنَ الْقَلَمُ؟")} diye sorsun, sen cevap ver: ${A("الْقَلَمُ تَحْتَ الطَّاوِلَةِ.")}</p></div>`},
{id:"a2s5",nav:"Sıra sayıları",html:`
<div class="eyebrow">Bölüm 5 · Sıra sayıları</div>
<h2>Birinci, ikinci, üçüncü…</h2>
<p>Sıra sayıları bir şeyin kaçıncı olduğunu söyler. Eril kelimelerle eril biçim, dişil kelimelerle dişil biçim kullanılır. Dişil biçimlerin çoğu ${A("ـَةُ")} ile biter.</p>
<div class="tbl sm"><table>
<tr><th>Sıra</th><th>Eril</th><th>Dişil</th></tr>
<tr><td>1.</td><td>${A("الْأَوَّلُ")}</td><td>${A("الْأُولَى")}</td></tr>
<tr><td>2.</td><td>${A("الثَّانِي")}</td><td>${A("الثَّانِيَةُ")}</td></tr>
<tr><td>3.</td><td>${A("الثَّالِثُ")}</td><td>${A("الثَّالِثَةُ")}</td></tr>
<tr><td>4.</td><td>${A("الرَّابِعُ")}</td><td>${A("الرَّابِعَةُ")}</td></tr>
<tr><td>5.</td><td>${A("الْخَامِسُ")}</td><td>${A("الْخَامِسَةُ")}</td></tr>
<tr><td>6.</td><td>${A("السَّادِسُ")}</td><td>${A("السَّادِسَةُ")}</td></tr>
<tr><td>7.</td><td>${A("السَّابِعُ")}</td><td>${A("السَّابِعَةُ")}</td></tr>
<tr><td>8.</td><td>${A("الثَّامِنُ")}</td><td>${A("الثَّامِنَةُ")}</td></tr>
<tr><td>9.</td><td>${A("التَّاسِعُ")}</td><td>${A("التَّاسِعَةُ")}</td></tr>
<tr><td>10.</td><td>${A("الْعَاشِرُ")}</td><td>${A("الْعَاشِرَةُ")}</td></tr>
</table></div>
<div class="box know"><span class="bt">Dikkat</span><p>“Birinci” düzensizdir: eril ${A("الْأَوَّلُ")}, dişil ${A("الْأُولَى")}. Diğerlerinde dişil biçim için sona ${A("ـَةُ")} eklemek yeter.</p></div>
<!--PAGE--><h2>Kaçıncı kat? Kaçıncı ders?</h2>
<p>Okulda sıra sayılarını en çok kat ve ders saati için kullanırız. ${A("طَابَقٌ")} (kat) eril, ${A("حِصَّةٌ")} (ders saati) dişil kelimedir.</p>
<div class="cards4">
 <div class="mini"><h4>${A("الطَّابَقُ الْأَوَّلُ")}</h4><p>birinci kat</p></div>
 <div class="mini"><h4>${A("الْحِصَّةُ الْأُولَى")}</h4><p>birinci ders</p></div>
 <div class="mini"><h4>${A("الطَّابَقُ الثَّانِي")}</h4><p>ikinci kat</p></div>
 <div class="mini"><h4>${A("الْحِصَّةُ الثَّانِيَةُ")}</h4><p>ikinci ders</p></div>
</div>
<div class="tbl sm"><table>
<tr><th>Arapça</th><th>Türkçe</th></tr>
<tr><td>${A("أَنَا فِي الصَّفِّ السَّادِسِ.")}</td><td>Ben 6. sınıftayım.</td></tr>
<tr><td>${A("الْمَكْتَبَةُ فِي الطَّابَقِ الثَّانِي.")}</td><td>Kütüphane ikinci kattadır.</td></tr>
<tr><td>${A("الْحِصَّةُ الْأُولَى حِصَّةُ الْعَرَبِيَّةِ.")}</td><td>Birinci ders Arapça dersidir.</td></tr>
</table></div>
<div class="widget"><div class="wh">Etkileşimli · Okul binası</div><div class="wb" data-w="arKat"></div></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Arapçada sınıf düzeyi için ${A("صَفٌّ")} kelimesi kullanılır. Sen 6. sınıftasın: ${A("أَنَا فِي الصَّفِّ السَّادِسِ.")} Derslik (sınıf odası) için ise ${A("فَصْلٌ")} deriz.</p></div>`},
{id:"a2s6",nav:"Hızlı tekrar",html:`
<div class="eyebrow">Bölüm 6 · Özet</div>
<h2>Bu temada öğrendiklerimiz</h2>
<div class="chain">
 <div class="st"><b>Okulun bölümleri</b><span>${A("فَصْلٌ")} ${A("مَكْتَبَةٌ")} ${A("مَقْصَفٌ")} ${A("سَاحَةٌ")}</span></div><span class="ar">→</span>
 <div class="st"><b>Okul eşyaları</b><span>${A("قَلَمٌ")} ${A("كِتَابٌ")} ${A("حَقِيبَةٌ")} ${A("مِسْطَرَةٌ")}</span></div><span class="ar">→</span>
 <div class="st"><b>Yer-yön</b><span>${A("فِي")} ${A("عَلَى")} ${A("تَحْتَ")} ${A("أَمَامَ")} ${A("خَلْفَ")}</span></div><span class="ar">→</span>
 <div class="st"><b>Sıra sayıları</b><span>${A("الْأَوَّلُ")} ${A("الثَّانِي")} ${A("الثَّالِثُ")}</span></div>
</div>
<div class="tbl sm"><table>
<tr><th>Kalıp</th><th>Örnek</th></tr>
<tr><td>Nerede?</td><td>${A("أَيْنَ الْمَكْتَبَةُ؟")} Kütüphane nerede?</td></tr>
<tr><td>… -de / -da</td><td>${A("الْمُعَلِّمُ فِي الْفَصْلِ.")} Öğretmen sınıfta.</td></tr>
<tr><td>Bu ne?</td><td>${A("مَا هَذَا؟")} ${A("هَذَا دَفْتَرِي.")} Bu benim defterim.</td></tr>
<tr><td>Kaçıncı kat?</td><td>${A("الْمَسْجِدُ فِي الطَّابَقِ الْأَوَّلِ.")} Mescit birinci kattadır.</td></tr>
</table></div>
<div class="box teach"><span class="bt">Kendini dene</span><p>Okulunu üç cümleyle tanıt. Örnek: ${A("هَذِهِ مَدْرَسَتِي. فِي مَدْرَسَتِي مَكْتَبَةٌ. الْمَكْتَبَةُ فِي الطَّابَقِ الثَّانِي.")} (Bu benim okulum. Okulumda kütüphane var. Kütüphane ikinci kattadır.)</p></div>`}
],
/* ---------- PEKİŞTİRME İSTASYONU ---------- */
q:{
visual:[
{word:"قَلَمٌ",a:0,o:[{pic:"✏️",alt:"kalem"},{pic:"📏",alt:"cetvel"},{pic:"🎒",alt:"çanta"}],ex:"قَلَمٌ kalem demektir."},
{word:"حَقِيبَةٌ",a:2,o:[{pic:"📕",alt:"kitap"},{pic:"🪑",alt:"sandalye"},{pic:"🎒",alt:"çanta"}],ex:"حَقِيبَةٌ çanta demektir."},
{word:"كِتَابٌ",a:1,o:[{pic:"✏️",alt:"kalem"},{pic:"📕",alt:"kitap"},{pic:"💻",alt:"bilgisayar"}],ex:"كِتَابٌ kitap demektir."},
{word:"مِسْطَرَةٌ",a:0,o:[{pic:"📏",alt:"cetvel"},{pic:"✂️",alt:"makas"},{pic:"📓",alt:"defter"}],ex:"مِسْطَرَةٌ cetvel demektir."},
{word:"كُرْسِيٌّ",a:1,o:[{pic:"🚪",alt:"kapı"},{pic:"🪑",alt:"sandalye"},{pic:"🕰️",alt:"saat"}],ex:"كُرْسِيٌّ sandalye demektir."},
{word:"حَاسُوبٌ",a:2,o:[{pic:"📚",alt:"kitaplar"},{pic:"🎒",alt:"çanta"},{pic:"💻",alt:"bilgisayar"}],ex:"حَاسُوبٌ bilgisayar demektir."},
{word:"مُخْتَبَرٌ",a:0,o:[{pic:"🧪",alt:"laboratuvar"},{pic:"⚽",alt:"spor sahası"},{pic:"🍽️",alt:"kantin"}],ex:"مُخْتَبَرٌ laboratuvar demektir."},
{word:"مَسْجِدٌ",a:1,o:[{pic:"🏫",alt:"okul"},{pic:"🕌",alt:"mescit"},{pic:"📚",alt:"kütüphane"}],ex:"مَسْجِدٌ mescit demektir."}
],
dy:[
{q:`${A("مَكْتَبَةٌ")} kelimesi “kütüphane” demektir.`,a:0,ex:`Doğru. ${A("مَكْتَبَةٌ")} kitapların bulunduğu yer, yani kütüphanedir.`},
{q:`${A("مَقْصَفٌ")} kelimesi “laboratuvar” demektir.`,a:1,ex:`Yanlış. ${A("مَقْصَفٌ")} kantindir. Laboratuvar ${A("مُخْتَبَرٌ")} olur.`},
{q:`${A("حَقِيبَةٌ")} dişil bir kelimedir, bu yüzden ${A("هَذِهِ حَقِيبَةٌ.")} deriz.`,a:0,ex:`Doğru. Sonu ${A("ـَةٌ")} ile biter ve ${A("هَذِهِ")} ile kullanılır.`},
{q:`“Kalem masanın altında.” cümlesi ${A("الْقَلَمُ عَلَى الطَّاوِلَةِ.")} şeklindedir.`,a:1,ex:`Yanlış. ${A("عَلَى")} “üzerinde” demektir. “Altında” için ${A("تَحْتَ")} kullanılır: ${A("الْقَلَمُ تَحْتَ الطَّاوِلَةِ.")}`},
{q:`${A("خَلْفَ")} kelimesi “arkasında” demektir.`,a:0,ex:`Doğru. “Önünde” ise ${A("أَمَامَ")} olur.`},
{q:`“Birinci kat” Arapçada ${A("الطَّابَقُ الْأُولَى")} şeklinde söylenir.`,a:1,ex:`Yanlış. ${A("طَابَقٌ")} eril kelimedir, eril biçim gelir: ${A("الطَّابَقُ الْأَوَّلُ")}.`},
{q:`${A("الْحِصَّةُ الثَّانِيَةُ")} “ikinci ders” demektir.`,a:0,ex:`Doğru. ${A("حِصَّةٌ")} dişil olduğu için dişil sıra sayısı ${A("الثَّانِيَةُ")} kullanılır.`},
{q:`${A("أَيْنَ")} soru kelimesi “ne” anlamına gelir.`,a:1,ex:`Yanlış. ${A("أَيْنَ")} “nerede” demektir. “Ne” için ${A("مَا")} kullanılır.`},
{q:`${A("فِي")} kelimesinden sonra gelen kelime esre (i) ile biter: ${A("فِي الْفَصْلِ")}.`,a:0,ex:`Doğru. ${A("الْفَصْلُ")} → ${A("فِي الْفَصْلِ")}.`},
{q:`${A("هَذَا حَقِيبَتِي.")} cümlesi doğrudur.`,a:1,ex:`Yanlış. ${A("حَقِيبَةٌ")} dişildir: ${A("هَذِهِ حَقِيبَتِي.")}`}
],
test:[
{q:"Kantinde yemek yediğimizi söylemek isteyen Elif hangi cümleyi kurmalıdır?",o:[A("نَقْرَأُ فِي الْمَكْتَبَةِ."),A("نَأْكُلُ فِي الْمَقْصَفِ."),A("نَلْعَبُ فِي السَّاحَةِ."),A("نَدْرُسُ فِي الْفَصْلِ.")],a:1,ex:`${A("نَأْكُلُ")} yeriz, ${A("الْمَقْصَفِ")} kantin demektir.`},
{q:"“Saat tahtanın üstünde.” cümlesinin Arapçası hangisidir?",o:[A("السَّاعَةُ تَحْتَ السَّبُّورَةِ."),A("السَّاعَةُ خَلْفَ السَّبُّورَةِ."),A("السَّاعَةُ فَوْقَ السَّبُّورَةِ."),A("السَّاعَةُ فِي السَّبُّورَةِ.")],a:2,ex:`Saat tahtaya değmeden yukarıda durur, bu yüzden ${A("فَوْقَ")} kullanılır.`},
{q:"Aşağıdakilerden hangisi dişil (kadın) bir kelimedir?",o:[A("قَلَمٌ"),A("دَفْتَرٌ"),A("كِتَابٌ"),A("مِسْطَرَةٌ")],a:3,ex:`${A("مِسْطَرَةٌ")} sonu ${A("ـَةٌ")} ile biten dişil bir kelimedir.`},
{q:`${A("الْكِتَابُ فِي الْحَقِيبَةِ.")} cümlesinin Türkçesi hangisidir?`,o:["Kitap çantanın yanında.","Kitap çantanın içinde.","Kitap çantanın altında.","Kitap çantanın önünde."],a:1,ex:`${A("فِي")} “içinde” demektir.`},
{q:`“Kütüphane ikinci kattadır.” cümlesinde boşluğa hangisi gelir? ${A("الْمَكْتَبَةُ فِي الطَّابَقِ")} ___`,o:[A("الثَّانِي"),A("الثَّانِيَةِ"),A("الْأَوَّلِ"),A("الثَّالِثِ")],a:0,ex:`${A("طَابَقٌ")} eril olduğu için eril biçim ${A("الثَّانِي")} gelir.`},
{q:"Kerem 6. sınıfta olduğunu söylemek istiyor. Hangi cümleyi kullanır?",o:[A("أَنَا فِي الصَّفِّ الْخَامِسِ."),A("أَنَا فِي الصَّفِّ السَّابِعِ."),A("أَنَا فِي الصَّفِّ السَّادِسِ."),A("أَنَا فِي الصَّفِّ الثَّالِثِ.")],a:2,ex:`6. = ${A("السَّادِسُ")}, cümlede ${A("السَّادِسِ")} olur.`},
{q:`Öğretmen tahtanın önünde duruyor. Hangi kelime kullanılır?`,o:[A("خَلْفَ"),A("أَمَامَ"),A("بَيْنَ"),A("تَحْتَ")],a:1,ex:`${A("أَمَامَ")} önünde, ${A("خَلْفَ")} arkasında demektir.`},
{q:`${A("مَا هَذِهِ؟")} sorusuna hangisi cevap olabilir?`,o:[A("هَذِهِ مِمْحَاةٌ."),A("هَذَا قَلَمٌ."),A("هَذَا كِتَابٌ."),A("هَذَا دَفْتَرٌ.")],a:0,ex:`${A("هَذِهِ")} dişil kelime için sorulur; cevapta da dişil kelime gelir: ${A("مِمْحَاةٌ")}.`},
{q:"Çanta, sandalye ile masanın arasında. Hangi kelime kullanılır?",o:[A("بِجَانِبِ"),A("فَوْقَ"),A("بَيْنَ"),A("عَلَى")],a:2,ex:`${A("بَيْنَ")} “arasında” demektir.`},
{q:`“Birinci ders” için doğru söyleyiş hangisidir?`,o:[A("الْحِصَّةُ الْأَوَّلُ"),A("الْحِصَّةُ الْأُولَى"),A("الْحِصَّةُ الثَّانِي"),A("الْحِصَّةُ الْعَاشِرُ")],a:1,ex:`${A("حِصَّةٌ")} dişildir. “Birinci”nin dişil biçimi ${A("الْأُولَى")}.`},
{q:`${A("فِي مَدْرَسَتِي مَلْعَبٌ.")} cümlesinin anlamı nedir?`,o:["Okulumda spor sahası var.","Okulumda kantin var.","Okulum çok büyük.","Okuluma gidiyorum."],a:0,ex:`${A("فِي مَدْرَسَتِي")} okulumda, ${A("مَلْعَبٌ")} spor sahası.`},
{q:`${A("حَقِيبَةٌ")} kelimesinin “benim” biçimi hangisidir?`,o:[A("حَقِيبَةِي"),A("حَقِيبَتِي"),A("حَقِيبِي"),A("حَقِيبَتُ")],a:1,ex:`${A("ة")} harfi ${A("ت")} olur, sona ${A("ـِي")} gelir: ${A("حَقِيبَتِي")}.`}
],
match:[
{title:"Okulun bölümleri",p:[[A("فَصْلٌ"),"sınıf"],[A("مَكْتَبَةٌ"),"kütüphane"],[A("مَقْصَفٌ"),"kantin"],[A("سَاحَةٌ"),"okul bahçesi"],[A("مُخْتَبَرٌ"),"laboratuvar"],[A("مَسْجِدٌ"),"mescit"]]},
{title:"Yer-yön kelimeleri",p:[[A("فِي"),"içinde"],[A("عَلَى"),"üzerinde"],[A("تَحْتَ"),"altında"],[A("أَمَامَ"),"önünde"],[A("خَلْفَ"),"arkasında"],[A("بِجَانِبِ"),"yanında"]]},
{title:"Sıra sayıları",p:[[A("الْأَوَّلُ"),"birinci"],[A("الثَّانِي"),"ikinci"],[A("الثَّالِثُ"),"üçüncü"],[A("الرَّابِعُ"),"dördüncü"],[A("الْخَامِسُ"),"beşinci"],[A("السَّادِسُ"),"altıncı"]]}
],
fill:{items:[
{t:"“Kalem” anlamına gelen Arapça kelime ___ dir.",a:A("قَلَمٌ")},
{t:"“Altında” anlamına gelen yer-yön kelimesi ___ dir.",a:A("تَحْتَ")},
{t:"“Nerede?” sorusu Arapçada ___ kelimesiyle sorulur.",a:A("أَيْنَ")},
{t:"“Birinci” sayısının dişil biçimi ___ dir.",a:A("الْأُولَى")},
{t:"“Kütüphane” anlamına gelen kelime ___ dir.",a:A("مَكْتَبَةٌ")},
{t:"“Bu benim çantam.” cümlesinde “bu” için ___ kullanılır.",a:A("هَذِهِ")},
{t:"“Arasında” anlamına gelen kelime ___ dir.",a:A("بَيْنَ")}
],extra:[A("فَوْقَ"),A("الْأَوَّلُ"),A("هَذَا"),A("مَا")]},
sira:[
{title:"Sıra sayılarını küçükten büyüğe doğru sırala.",i:[`${A("الْأَوَّلُ")} · birinci`,`${A("الثَّانِي")} · ikinci`,`${A("الثَّالِثُ")} · üçüncü`,`${A("الرَّابِعُ")} · dördüncü`,`${A("الْخَامِسُ")} · beşinci`]},
{title:"Okul tanıtma konuşmasını doğru sıraya koy.",i:[`${A("هَذِهِ مَدْرَسَتِي.")} · Bu benim okulum.`,`${A("فِي مَدْرَسَتِي مَكْتَبَةٌ.")} · Okulumda kütüphane var.`,`${A("أَيْنَ الْمَكْتَبَةُ؟")} · Kütüphane nerede?`,`${A("الْمَكْتَبَةُ فِي الطَّابَقِ الثَّانِي.")} · Kütüphane ikinci katta.`]},
{title:"“Kalem masanın üzerinde.” cümlesini kur. (Arapça kelimeleri sağdan sola doğru sırala.)",i:[A("الْقَلَمُ"),A("عَلَى"),A("الطَّاوِلَةِ")]}
],
det:[
{title:"Kayıp Silgi",story:"Zeynep silgisini bulamıyor. Arkadaşı Arapça ipuçları veriyor.",clues:["Silgi çantanın içinde değil.","Silgi masaya değmiyor, masanın aşağısında duruyor.","Silgi yerde, masanın altında."],q:"Arkadaşı silginin yerini hangi cümleyle söyler?",o:[A("الْمِمْحَاةُ فِي الْحَقِيبَةِ."),A("الْمِمْحَاةُ عَلَى الطَّاوِلَةِ."),A("الْمِمْحَاةُ تَحْتَ الطَّاوِلَةِ."),A("الْمِمْحَاةُ فَوْقَ الطَّاوِلَةِ.")],a:2,ex:`Masanın altı ${A("تَحْتَ الطَّاوِلَةِ")} olur.`},
{title:"Yeni Öğrenci",story:"Okula yeni gelen Yusuf kitap okumak istiyor. Nöbetçi öğrenci ona Arapça yol tarif ediyor.",clues:["Yusuf kitap okuyacağı yeri arıyor.","Bu yer zemin katta ya da birinci katta değil.","Bu yer ikinci katta."],q:"Nöbetçi öğrenci hangi cümleyi söyler?",o:[A("الْمَقْصَفُ فِي الطَّابَقِ الْأَوَّلِ."),A("الْمَكْتَبَةُ فِي الطَّابَقِ الثَّانِي."),A("الْمَلْعَبُ فِي السَّاحَةِ."),A("الْمَكْتَبَةُ فِي الطَّابَقِ الْأَوَّلِ.")],a:1,ex:`Kitap okunan yer ${A("الْمَكْتَبَةُ")}, ikinci kat ${A("الطَّابَقِ الثَّانِي")}.`},
{title:"Ders Programı",story:"Ahmet, ders programındaki ilk dersi Arapça söylemek istiyor. İlk ders Arapça dersi.",clues:["Ders saati için kullanılan kelime dişildir.","Sıra sayısı kelimeye uymalıdır.","İlk ders = birinci ders."],q:"Ahmet hangi ifadeyi kullanır?",o:[A("الْحِصَّةُ الْأُولَى"),A("الْحِصَّةُ الْأَوَّلُ"),A("الطَّابَقُ الْأُولَى"),A("الْحِصَّةُ الثَّانِيَةُ")],a:0,ex:`${A("حِصَّةٌ")} dişil olduğu için ${A("الْأُولَى")} gelir.`}
],
klasik:[
{q:"Okulunda bulunan üç bölümün Arapça adını yaz ve her birinde ne yaptığınızı birer cümleyle anlat. Türkçesini de ekle.",s:`${A("نَقْرَأُ فِي الْمَكْتَبَةِ.")} (Kütüphanede okuruz.) ${A("نَأْكُلُ فِي الْمَقْصَفِ.")} (Kantinde yeriz.) ${A("نَلْعَبُ فِي السَّاحَةِ.")} (Bahçede oynarız.)`,p:[{t:"Bölüm adları",k:["kütüphane","kantin","bahçe","sınıf","mescit","laboratuvar","spor"]},{t:"Ne yaptığımız",k:["okuruz","yeriz","oynarız","çalışırız","kılarız"]}]},
{q:"Masandaki üç eşyanın yerini yer-yön kelimeleriyle Arapça anlat. Her cümlenin Türkçesini yaz.",s:`${A("الْقَلَمُ عَلَى الطَّاوِلَةِ.")} (Kalem masanın üzerinde.) ${A("الْحَقِيبَةُ تَحْتَ الطَّاوِلَةِ.")} (Çanta masanın altında.) ${A("الْكِتَابُ فِي الْحَقِيبَةِ.")} (Kitap çantanın içinde.)`,p:[{t:"Yer-yön kelimesi",k:["üzerinde","altında","içinde","önünde","arkasında","yanında","arasında","üstünde"]},{t:"Eşya adları",k:["kalem","kitap","çanta","defter","silgi","cetvel"]}]},
{q:`${A("عَلَى")} ile ${A("فَوْقَ")} arasındaki farkı birer örnekle açıkla.`,s:`${A("عَلَى")}: eşya yüzeye değer. ${A("الْكِتَابُ عَلَى الطَّاوِلَةِ.")} ${A("فَوْقَ")}: eşya daha yukarıdadır, arada boşluk vardır. ${A("السَّاعَةُ فَوْقَ السَّبُّورَةِ.")}`,p:[{t:"عَلَى değme / üzerinde",k:["değ","üzerinde","temas"]},{t:"فَوْقَ yukarıda / boşluk",k:["yukarı","boşluk","üstünde"]}]},
{q:"Sıra sayılarının eril ve dişil biçimini birer örnekle göster. (Örnek: birinci kat, birinci ders)",s:`Eril: ${A("الطَّابَقُ الْأَوَّلُ")} (birinci kat). Dişil: ${A("الْحِصَّةُ الْأُولَى")} (birinci ders).`,p:[{t:"Eril örnek",k:["kat","eril"]},{t:"Dişil örnek",k:["ders","dişil"]}]}
]
}
});
})();
