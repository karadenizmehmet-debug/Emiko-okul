/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
(()=>{
const A=arA;
tema("ar",{
id:"t3",no:"3. Tema · Vücudum",ad:"Vücudum",ozet:"Organlar, beş duyu ve duygular; “benim gözüm, başım ağrıyor, ben mutluyum”",
pdf:"pdf/ar-tema3.pdf",pdfAd:"Arapca6_Tema3_Vucudum.pdf",pdfSayfa:3,
ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="10" r="7" fill="var(--amber)"/><path d="M14 44V26a10 10 0 0 1 20 0v18" fill="var(--teal)" opacity=".85"/><path d="M14 26 6 34M34 26l8 8" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><circle cx="21.5" cy="9" r="1.2" fill="var(--ink)"/><circle cx="26.5" cy="9" r="1.2" fill="var(--ink)"/><path d="M21 12.5q3 2 6 0" fill="none" stroke="var(--ink)" stroke-width="1.2"/></svg>',
konu:[
{id:"a3s1",nav:"Vücudumuz",html:`
<div class="eyebrow">Bölüm 1 · Organlar</div>
<h2>${A("جِسْمِي")} Vücudum</h2>
<p>Vücut Arapçada ${A("جِسْمٌ")} demektir. “Vücudum” için sona ${A("ـِي")} ekleriz: ${A("جِسْمِي")}. Önce başımızdaki organları tanıyalım.</p>
<div class="cards4">
 <div class="mini"><h4>${A("رَأْسٌ")}</h4><p>baş</p></div>
 <div class="mini"><h4>${A("شَعْرٌ")}</h4><p>saç</p></div>
 <div class="mini"><h4>${A("وَجْهٌ")}</h4><p>yüz</p></div>
 <div class="mini"><h4>${A("عَيْنٌ")}</h4><p>göz</p></div>
 <div class="mini"><h4>${A("أُذُنٌ")}</h4><p>kulak</p></div>
 <div class="mini"><h4>${A("أَنْفٌ")}</h4><p>burun</p></div>
 <div class="mini"><h4>${A("فَمٌ")}</h4><p>ağız</p></div>
 <div class="mini"><h4>${A("لِسَانٌ")}</h4><p>dil</p></div>
</div>
<div class="widget"><div class="wh">Etkileşimli · Vücut haritası</div><div class="wb" data-w="arBeden"></div></div>
<!--PAGE--><h2>Kollarımız, bacaklarımız</h2>
<p>Vücudumuzun diğer bölümlerinin de Arapça adlarını öğrenelim.</p>
<div class="cards4">
 <div class="mini"><h4>${A("يَدٌ")}</h4><p>el</p></div>
 <div class="mini"><h4>${A("إِصْبَعٌ")}</h4><p>parmak</p></div>
 <div class="mini"><h4>${A("رِجْلٌ")}</h4><p>ayak, bacak</p></div>
 <div class="mini"><h4>${A("بَطْنٌ")}</h4><p>karın</p></div>
 <div class="mini"><h4>${A("ظَهْرٌ")}</h4><p>sırt</p></div>
 <div class="mini"><h4>${A("قَلْبٌ")}</h4><p>kalp</p></div>
</div>
<div class="box know"><span class="bt">Biliyor musun?</span><p>Arapçada “iki tane” için ayrı bir biçim vardır: ${A("عَيْنَانِ")} (iki göz), ${A("أُذُنَانِ")} (iki kulak), ${A("يَدَانِ")} (iki el). Bu biçimi ileride daha ayrıntılı öğreneceksin.</p></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Beden eğitimi dersinde öğretmen ${A("اِرْفَعْ يَدَكَ!")} (Elini kaldır!) dediğinde ne yapacağını artık biliyorsun.</p></div>`},
{id:"a3s2",nav:"Benim gözüm, benim elim",html:`
<div class="eyebrow">Bölüm 2 · “Benim” ve “bu”</div>
<h2>Bu benim gözüm: ${A("هَذِهِ عَيْنِي.")}</h2>
<p>1. temada öğrendiğimiz ${A("ـِي")} ekiyle “benim” deriz: ${A("رَأْسٌ")} → ${A("رَأْسِي")} (başım). Bir organı gösterirken ${A("هَذَا")} ya da ${A("هَذِهِ")} kullanırız.</p>
<div class="tbl sm"><table>
<tr><th>Eril (${A("هَذَا")})</th><th>Dişil (${A("هَذِهِ")})</th></tr>
<tr><td>${A("هَذَا رَأْسِي.")} Bu benim başım.</td><td>${A("هَذِهِ عَيْنِي.")} Bu benim gözüm.</td></tr>
<tr><td>${A("هَذَا أَنْفِي.")} Bu benim burnum.</td><td>${A("هَذِهِ أُذُنِي.")} Bu benim kulağım.</td></tr>
<tr><td>${A("هَذَا وَجْهِي.")} Bu benim yüzüm.</td><td>${A("هَذِهِ يَدِي.")} Bu benim elim.</td></tr>
<tr><td>${A("هَذَا فَمِي.")} Bu benim ağzım.</td><td>${A("هَذِهِ رِجْلِي.")} Bu benim ayağım.</td></tr>
</table></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Sonu ${A("ـَةٌ")} ile bitmeyen her kelime erildir.”</b> Hayır! Vücudumuzda çift olan bazı organlar sonu ${A("ـَةٌ")} ile bitmediği hâlde dişildir: ${A("عَيْنٌ")} (göz), ${A("أُذُنٌ")} (kulak), ${A("يَدٌ")} (el), ${A("رِجْلٌ")} (ayak). Bu yüzden ${A("هَذِهِ عَيْنِي.")} deriz.</p></div>
<!--PAGE--><h2>Bir yerim ağrıyor</h2>
<p>Doktora ya da okul hemşiresine nerenin ağrıdığını söylemek için ${A("عِنْدِي أَلَمٌ فِي…")} (…de ağrım var) kalıbını kullanırız.</p>
<div class="tbl sm"><table>
<tr><th>Arapça</th><th>Türkçe</th></tr>
<tr><td>${A("عِنْدِي أَلَمٌ فِي رَأْسِي.")}</td><td>Başım ağrıyor.</td></tr>
<tr><td>${A("عِنْدِي أَلَمٌ فِي بَطْنِي.")}</td><td>Karnım ağrıyor.</td></tr>
<tr><td>${A("عِنْدِي أَلَمٌ فِي أُذُنِي.")}</td><td>Kulağım ağrıyor.</td></tr>
<tr><td>${A("عِنْدِي أَلَمٌ فِي ظَهْرِي.")}</td><td>Sırtım ağrıyor.</td></tr>
</table></div>
<div class="box teach"><span class="bt">Doktorda (canlandırma)</span><p>Doktor: ${A("مَاذَا بِكَ؟")} (Neyin var?) — Hasta: ${A("عِنْدِي أَلَمٌ فِي رَأْسِي.")} (Başım ağrıyor.) — Doktor: ${A("سَلَامَتُكَ.")} (Geçmiş olsun.)</p></div>
<div class="box know"><span class="bt">Dikkat</span><p>${A("فِي")} kelimesinden sonra organın sonu esre (i) alır ama ${A("ـِي")} eki zaten i sesiyle biter: ${A("فِي رَأْسِي")}, ${A("فِي يَدِي")}.</p></div>`},
{id:"a3s3",nav:"Beş duyu",html:`
<div class="eyebrow">Bölüm 3 · Duyu organları</div>
<h2>${A("الْحَوَاسُّ الْخَمْسُ")} Beş duyu</h2>
<p>Duyu organlarımızla çevremizi tanırız. Her duyu organının bir görevi vardır. Arapçada “ben … yaparım” için fiilin başına ${A("أَ")} gelir: ${A("أَسْمَعُ")} işitirim.</p>
<div class="tbl sm"><table>
<tr><th>Duyu</th><th>Organ</th><th>Cümle</th></tr>
<tr><td>${A("الْبَصَرُ")} görme</td><td>${A("عَيْنٌ")} göz</td><td>${A("أَرَى بِعَيْنِي.")} Gözümle görürüm.</td></tr>
<tr><td>${A("السَّمْعُ")} işitme</td><td>${A("أُذُنٌ")} kulak</td><td>${A("أَسْمَعُ بِأُذُنِي.")} Kulağımla işitirim.</td></tr>
<tr><td>${A("الشَّمُّ")} koklama</td><td>${A("أَنْفٌ")} burun</td><td>${A("أَشُمُّ بِأَنْفِي.")} Burnumla koklarım.</td></tr>
<tr><td>${A("الذَّوْقُ")} tatma</td><td>${A("لِسَانٌ")} dil</td><td>${A("أَذُوقُ بِلِسَانِي.")} Dilimle tadarım.</td></tr>
<tr><td>${A("اللَّمْسُ")} dokunma</td><td>${A("يَدٌ")} el</td><td>${A("أَلْمِسُ بِيَدِي.")} Elimle dokunurum.</td></tr>
</table></div>
<div class="widget"><div class="wh">Etkileşimli · Hangi duyu?</div><div class="wb" data-w="arDuyu"></div></div>
<div class="box know"><span class="bt">Fen Bilimleri ile bağlantı</span><p>Deri yalnızca elde değil, bütün vücudumuzu kaplar. Bu yüzden dokunma duyusunun organı aslında deridir: ${A("جِلْدٌ")}. Biz cümlelerde en çok ${A("يَدٌ")} kelimesini kullanırız.</p></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Annen mutfakta kek pişiriyor. Kokusunu alınca ${A("أَشُمُّ رَائِحَةً جَمِيلَةً.")} (Güzel bir koku alıyorum.) diyebilirsin.</p></div>`},
{id:"a3s4",nav:"Duygularım",html:`
<div class="eyebrow">Bölüm 4 · Duygular</div>
<h2>Nasılsın? ${A("كَيْفَ حَالُكَ؟")}</h2>
<p>Duygularımızı söylemek için ${A("أَنَا")} (ben) ve ardından duygu kelimesini kullanırız. Konuşan kız ise duygu kelimesinin sonuna ${A("ـَةٌ")} gelir.</p>
<div class="tbl sm"><table>
<tr><th>Türkçe</th><th>Erkek</th><th>Kız</th></tr>
<tr><td>mutlu</td><td>${A("سَعِيدٌ")}</td><td>${A("سَعِيدَةٌ")}</td></tr>
<tr><td>üzgün</td><td>${A("حَزِينٌ")}</td><td>${A("حَزِينَةٌ")}</td></tr>
<tr><td>kızgın</td><td>${A("غَاضِبٌ")}</td><td>${A("غَاضِبَةٌ")}</td></tr>
<tr><td>korkmuş</td><td>${A("خَائِفٌ")}</td><td>${A("خَائِفَةٌ")}</td></tr>
<tr><td>yorgun</td><td>${A("مُتْعَبٌ")}</td><td>${A("مُتْعَبَةٌ")}</td></tr>
<tr><td>hasta</td><td>${A("مَرِيضٌ")}</td><td>${A("مَرِيضَةٌ")}</td></tr>
<tr><td>aç</td><td>${A("جَائِعٌ")}</td><td>${A("جَائِعَةٌ")}</td></tr>
</table></div>
<div class="widget"><div class="wh">Etkileşimli · Duygu yüzleri</div><div class="wb" data-w="arDuygu"></div></div>
<!--PAGE--><h2>Erkeğe mi, kıza mı soruyoruz?</h2>
<p>“Nasılsın?” sorusu da karşımızdakine göre değişir. Erkeğe ${A("كَيْفَ حَالُكَ؟")}, kıza ${A("كَيْفَ حَالُكِ؟")} deriz. Fark yalnızca son harfin harekesindedir.</p>
<div class="cards4">
 <div class="mini"><h4>${A("كَيْفَ حَالُكَ؟")}</h4><p>(erkeğe) ${A("أَنَا سَعِيدٌ.")} Ben mutluyum.</p></div>
 <div class="mini"><h4>${A("كَيْفَ حَالُكِ؟")}</h4><p>(kıza) ${A("أَنَا سَعِيدَةٌ.")} Ben mutluyum.</p></div>
 <div class="mini"><h4>${A("هُوَ")} o (erkek)</h4><p>${A("هُوَ مُتْعَبٌ.")} O yorgun.</p></div>
 <div class="mini"><h4>${A("هِيَ")} o (kız)</h4><p>${A("هِيَ مُتْعَبَةٌ.")} O yorgun.</p></div>
</div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Biri hâlini sorduğunda iyi olduğunu söylemenin en güzel yolu: ${A("أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.")} (İyiyim, Allah'a hamdolsun.)</p></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Duygu kelimeleri herkes için aynı kalır.”</b> Hayır! Kız kendisi için konuşurken ${A("ـَةٌ")} ekler: Ali ${A("أَنَا حَزِينٌ.")} der, Ayşe ${A("أَنَا حَزِينَةٌ.")} der.</p></div>`},
{id:"a3s5",nav:"Hızlı tekrar",html:`
<div class="eyebrow">Bölüm 5 · Özet</div>
<h2>Bu temada öğrendiklerimiz</h2>
<div class="chain">
 <div class="st"><b>Organlar</b><span>${A("رَأْسٌ")} ${A("عَيْنٌ")} ${A("أُذُنٌ")} ${A("يَدٌ")} ${A("رِجْلٌ")}</span></div><span class="ar">→</span>
 <div class="st"><b>Benim</b><span>${A("رَأْسِي")} ${A("يَدِي")} · ${A("هَذِهِ عَيْنِي.")}</span></div><span class="ar">→</span>
 <div class="st"><b>Beş duyu</b><span>${A("أَرَى")} ${A("أَسْمَعُ")} ${A("أَشُمُّ")} ${A("أَذُوقُ")} ${A("أَلْمِسُ")}</span></div><span class="ar">→</span>
 <div class="st"><b>Duygular</b><span>${A("أَنَا سَعِيدٌ.")} · ${A("أَنَا سَعِيدَةٌ.")}</span></div>
</div>
<div class="tbl sm"><table>
<tr><th>Kalıp</th><th>Örnek</th></tr>
<tr><td>Bu benim …</td><td>${A("هَذَا أَنْفِي.")} · ${A("هَذِهِ أُذُنِي.")}</td></tr>
<tr><td>… ağrıyor</td><td>${A("عِنْدِي أَلَمٌ فِي بَطْنِي.")} Karnım ağrıyor.</td></tr>
<tr><td>… ile …</td><td>${A("أَسْمَعُ بِأُذُنِي.")} Kulağımla işitirim.</td></tr>
<tr><td>Nasılsın?</td><td>${A("كَيْفَ حَالُكَ؟")} (erkeğe) · ${A("كَيْفَ حَالُكِ؟")} (kıza)</td></tr>
</table></div>
<div class="box teach"><span class="bt">Kendini dene</span><p>Aynaya bak ve üç organını Arapça göster: ${A("هَذَا رَأْسِي. هَذِهِ عَيْنِي. هَذِهِ يَدِي.")} Sonra bugün nasıl hissettiğini söyle.</p></div>`}
],
/* ---------- PEKİŞTİRME İSTASYONU ---------- */
q:{
visual:[
{word:"عَيْنٌ",a:0,o:[{pic:"👁️",alt:"göz"},{pic:"👂",alt:"kulak"},{pic:"👃",alt:"burun"}],ex:"عَيْنٌ göz demektir."},
{word:"أُذُنٌ",a:2,o:[{pic:"👄",alt:"ağız"},{pic:"✋",alt:"el"},{pic:"👂",alt:"kulak"}],ex:"أُذُنٌ kulak demektir."},
{word:"أَنْفٌ",a:1,o:[{pic:"👁️",alt:"göz"},{pic:"👃",alt:"burun"},{pic:"🦶",alt:"ayak"}],ex:"أَنْفٌ burun demektir."},
{word:"يَدٌ",a:0,o:[{pic:"✋",alt:"el"},{pic:"🦶",alt:"ayak"},{pic:"👅",alt:"dil"}],ex:"يَدٌ el demektir."},
{word:"رِجْلٌ",a:2,o:[{pic:"✋",alt:"el"},{pic:"👂",alt:"kulak"},{pic:"🦶",alt:"ayak"}],ex:"رِجْلٌ ayak, bacak demektir."},
{word:"لِسَانٌ",a:1,o:[{pic:"🦷",alt:"diş"},{pic:"👅",alt:"dil"},{pic:"👃",alt:"burun"}],ex:"لِسَانٌ dil demektir."},
{word:"سَعِيدٌ",a:0,o:[{pic:"😄",alt:"mutlu"},{pic:"😢",alt:"üzgün"},{pic:"😠",alt:"kızgın"}],ex:"سَعِيدٌ mutlu demektir."},
{word:"خَائِفٌ",a:2,o:[{pic:"😴",alt:"uykulu"},{pic:"😄",alt:"mutlu"},{pic:"😨",alt:"korkmuş"}],ex:"خَائِفٌ korkmuş demektir."},
{word:"قَلْبٌ",a:1,o:[{pic:"🧠",alt:"beyin"},{pic:"🫀",alt:"kalp"},{pic:"🦴",alt:"kemik"}],ex:"قَلْبٌ kalp demektir."}
],
dy:[
{q:`${A("أُذُنٌ")} kelimesi “kulak” demektir.`,a:0,ex:`Doğru. ${A("أُذُنٌ")} kulak, ${A("أَنْفٌ")} burun.`},
{q:`${A("رَأْسٌ")} kelimesi “yüz” demektir.`,a:1,ex:`Yanlış. ${A("رَأْسٌ")} baş demektir. Yüz ${A("وَجْهٌ")} olur.`},
{q:`${A("عَيْنٌ")} dişil bir kelimedir, bu yüzden ${A("هَذِهِ عَيْنِي.")} deriz.`,a:0,ex:`Doğru. Çift organlardan ${A("عَيْنٌ")}, ${A("أُذُنٌ")}, ${A("يَدٌ")}, ${A("رِجْلٌ")} dişildir.`},
{q:`Kulağımızla tat alırız: ${A("أَذُوقُ بِأُذُنِي.")}`,a:1,ex:`Yanlış. Dilimizle tadarız: ${A("أَذُوقُ بِلِسَانِي.")} Kulakla işitiriz: ${A("أَسْمَعُ بِأُذُنِي.")}`},
{q:`${A("أَشُمُّ بِأَنْفِي.")} cümlesi “Burnumla koklarım.” demektir.`,a:0,ex:`Doğru. ${A("أَشُمُّ")} koklarım, ${A("أَنْفِي")} burnum.`},
{q:`Ayşe mutlu olduğunu söylerken ${A("أَنَا سَعِيدٌ.")} demelidir.`,a:1,ex:`Yanlış. Ayşe kız olduğu için ${A("أَنَا سَعِيدَةٌ.")} der.`},
{q:`Bir kıza “Nasılsın?” diye sorarken ${A("كَيْفَ حَالُكِ؟")} deriz.`,a:0,ex:`Doğru. Erkeğe ${A("كَيْفَ حَالُكَ؟")}, kıza ${A("كَيْفَ حَالُكِ؟")}.`},
{q:`${A("عِنْدِي أَلَمٌ فِي بَطْنِي.")} cümlesi “Başım ağrıyor.” demektir.`,a:1,ex:`Yanlış. ${A("بَطْنِي")} karnım demektir: “Karnım ağrıyor.” Başım ${A("رَأْسِي")} olur.`},
{q:`${A("حَزِينٌ")} kelimesi “üzgün” demektir.`,a:0,ex:`Doğru. Kız için ${A("حَزِينَةٌ")} olur.`},
{q:`${A("الْحَوَاسُّ الْخَمْسُ")} “beş duyu” demektir.`,a:0,ex:`Doğru. Görme, işitme, koklama, tatma ve dokunma.`}
],
test:[
{q:"Aşağıdakilerden hangisi “göz” anlamına gelir?",o:[A("أَنْفٌ"),A("فَمٌ"),A("عَيْنٌ"),A("أُذُنٌ")],a:2,ex:`${A("عَيْنٌ")} göz demektir.`},
{q:"Elini göstererek “Bu benim elim.” demek isteyen Kerem hangi cümleyi kurar?",o:[A("هَذَا يَدِي."),A("هَذِهِ يَدِي."),A("هَذِهِ رِجْلِي."),A("هَذَا رَأْسِي.")],a:1,ex:`${A("يَدٌ")} dişil olduğu için ${A("هَذِهِ")} kullanılır: ${A("هَذِهِ يَدِي.")}`},
{q:"Okul hemşiresine başının ağrıdığını söylemek isteyen Elif ne demelidir?",o:[A("عِنْدِي أَلَمٌ فِي رَأْسِي."),A("عِنْدِي أَلَمٌ فِي ظَهْرِي."),A("هَذَا رَأْسِي."),A("أَنَا سَعِيدَةٌ.")],a:0,ex:`Baş ${A("رَأْسٌ")}, “başımda ağrı var” ${A("عِنْدِي أَلَمٌ فِي رَأْسِي.")}`},
{q:"Hangi cümle işitme duyusunu anlatır?",o:[A("أَرَى بِعَيْنِي."),A("أَسْمَعُ بِأُذُنِي."),A("أَذُوقُ بِلِسَانِي."),A("أَلْمِسُ بِيَدِي.")],a:1,ex:`${A("أَسْمَعُ")} işitirim demektir.`},
{q:`Limonun ekşi olduğunu hangi organla anlarız?`,o:[A("لِسَانٌ"),A("أُذُنٌ"),A("ظَهْرٌ"),A("شَعْرٌ")],a:0,ex:`Tadı dilimizle alırız: ${A("أَذُوقُ بِلِسَانِي.")}`},
{q:`${A("أَنَا مُتْعَبٌ.")} cümlesinin anlamı nedir?`,o:["Ben açım.","Ben hastayım.","Ben yorgunum.","Ben korktum."],a:2,ex:`${A("مُتْعَبٌ")} yorgun demektir.`},
{q:"Zeynep sınavdan iyi not aldı ve çok sevindi. Hangi cümleyi söyler?",o:[A("أَنَا سَعِيدٌ."),A("أَنَا حَزِينَةٌ."),A("أَنَا سَعِيدَةٌ."),A("أَنَا غَاضِبَةٌ.")],a:2,ex:`Zeynep kız ve mutlu: ${A("أَنَا سَعِيدَةٌ.")}`},
{q:`${A("كَيْفَ حَالُكَ؟")} sorusu kime sorulur?`,o:["Bir kıza","Bir erkeğe","Bir gruba","Kendimize"],a:1,ex:`Sondaki üstün (ـَ) erkeğe sorulduğunu gösterir. Kıza ${A("كَيْفَ حَالُكِ؟")} denir.`},
{q:"Hangi kelime “kızgın” anlamına gelir?",o:[A("خَائِفٌ"),A("غَاضِبٌ"),A("جَائِعٌ"),A("مَرِيضٌ")],a:1,ex:`${A("غَاضِبٌ")} kızgın, ${A("خَائِفٌ")} korkmuş demektir.`},
{q:`${A("هَذَا ___")} cümlesinde boşluğa hangisi gelemez?`,o:[A("رَأْسِي"),A("أَنْفِي"),A("وَجْهِي"),A("أُذُنِي")],a:3,ex:`${A("أُذُنٌ")} dişildir, ${A("هَذِهِ أُذُنِي.")} denir.`},
{q:`${A("قَلْبٌ")} kelimesinin anlamı nedir?`,o:["karın","sırt","kalp","parmak"],a:2,ex:`${A("قَلْبٌ")} kalp demektir.`},
{q:"Ali çok acıktığını söylemek istiyor. Hangi cümleyi kurar?",o:[A("أَنَا جَائِعٌ."),A("أَنَا جَائِعَةٌ."),A("أَنَا خَائِفٌ."),A("أَنَا مَرِيضٌ.")],a:0,ex:`Ali erkek: ${A("أَنَا جَائِعٌ.")} (Ben açım.)`}
],
match:[
{title:"Organlar",p:[[A("رَأْسٌ"),"baş"],[A("عَيْنٌ"),"göz"],[A("أُذُنٌ"),"kulak"],[A("أَنْفٌ"),"burun"],[A("فَمٌ"),"ağız"],[A("يَدٌ"),"el"]]},
{title:"Duyu ve organ",p:[[A("أَرَى"),"göz"],[A("أَسْمَعُ"),"kulak"],[A("أَشُمُّ"),"burun"],[A("أَذُوقُ"),"dil"],[A("أَلْمِسُ"),"el (deri)"]]},
{title:"Duygular",p:[[A("سَعِيدٌ"),"mutlu"],[A("حَزِينٌ"),"üzgün"],[A("غَاضِبٌ"),"kızgın"],[A("خَائِفٌ"),"korkmuş"],[A("مُتْعَبٌ"),"yorgun"],[A("مَرِيضٌ"),"hasta"]]}
],
fill:{items:[
{t:"“Kulak” anlamına gelen kelime ___ dir.",a:A("أُذُنٌ")},
{t:"“Başım” anlamına gelen kelime ___ dir.",a:A("رَأْسِي")},
{t:"“Bu benim gözüm.” cümlesinde “bu” için ___ kullanılır.",a:A("هَذِهِ")},
{t:"“Kulağımla işitirim.” cümlesinde “işitirim” ___ dir.",a:A("أَسْمَعُ")},
{t:"Kız mutlu olduğunu söylerken ___ der.",a:A("أَنَا سَعِيدَةٌ.")},
{t:"Erkeğe “Nasılsın?” diye sorarken ___ deriz.",a:A("كَيْفَ حَالُكَ؟")},
{t:"“Ağrı” anlamına gelen kelime ___ dir.",a:A("أَلَمٌ")}
],extra:[A("هَذَا"),A("أَنَا سَعِيدٌ."),A("كَيْفَ حَالُكِ؟"),A("أَرَى")]},
sira:[
{title:"Baştan aşağı doğru sırala: baş → göz → ağız → el → ayak",i:[`${A("رَأْسٌ")} · baş`,`${A("عَيْنٌ")} · göz`,`${A("فَمٌ")} · ağız`,`${A("يَدٌ")} · el`,`${A("رِجْلٌ")} · ayak`]},
{title:"Doktor muayenesi konuşmasını doğru sıraya koy.",i:[`${A("مَاذَا بِكَ؟")} · Neyin var?`,`${A("عِنْدِي أَلَمٌ فِي رَأْسِي.")} · Başım ağrıyor.`,`${A("سَلَامَتُكَ.")} · Geçmiş olsun.`]},
{title:"“Gözümle görürüm.” cümlesini kur. (Arapça kelimeleri sağdan sola doğru sırala.)",i:[A("أَرَى"),A("بِعَيْنِي")]},
{title:"Hâl hatır konuşmasını sırala.",i:[`${A("كَيْفَ حَالُكَ؟")} · Nasılsın?`,`${A("أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.")} · İyiyim, Allah'a hamdolsun.`,`${A("وَأَنْتَ؟")} · Ya sen?`]}
],
det:[
{title:"Revirde",story:"Teneffüste top oynarken düşen Mert, okul hemşiresine gidiyor. Hemşire ona nesinin ağrıdığını soruyor.",clues:["Mert koşarken düştü.","Elini değil, bacağını tutuyor.","Ağrıyan yer ayağı."],q:"Mert hemşireye hangi cümleyi söyler?",o:[A("عِنْدِي أَلَمٌ فِي يَدِي."),A("عِنْدِي أَلَمٌ فِي رِجْلِي."),A("عِنْدِي أَلَمٌ فِي رَأْسِي."),A("عِنْدِي أَلَمٌ فِي أُذُنِي.")],a:1,ex:`Ayak/bacak ${A("رِجْلٌ")}, “ayağım” ${A("رِجْلِي")}.`},
{title:"Gizemli Kutu",story:"Fen dersinde öğretmen, içi görünmeyen bir kutuya elini sokup içindeki nesneyi tahmin etmesini istiyor.",clues:["Kutunun içini göremiyor.","Ses ya da koku yok.","Nesneyi eliyle yokluyor."],q:"Öğrenci hangi duyusunu kullanıyor?",o:[A("أَرَى بِعَيْنِي."),A("أَسْمَعُ بِأُذُنِي."),A("أَلْمِسُ بِيَدِي."),A("أَشُمُّ بِأَنْفِي.")],a:2,ex:`Eliyle dokunuyor: ${A("أَلْمِسُ بِيَدِي.")}`},
{title:"Kaybolan Kedi",story:"Büşra'nın kedisi sabahtan beri ortada yok. Arkadaşı ona Arapça nasıl olduğunu soruyor.",clues:["Büşra bir kız.","Kedisini merak ediyor ve gözleri doldu.","Hiç de mutlu değil."],q:"Büşra hangi cümleyle cevap verir?",o:[A("أَنَا سَعِيدَةٌ."),A("أَنَا حَزِينٌ."),A("أَنَا حَزِينَةٌ."),A("أَنَا جَائِعَةٌ.")],a:2,ex:`Kız ve üzgün: ${A("أَنَا حَزِينَةٌ.")}`}
],
klasik:[
{q:"Beş duyu organını Arapça yaz ve her biriyle ilgili birer cümle kur. Türkçelerini ekle.",s:`${A("أَرَى بِعَيْنِي.")} Gözümle görürüm. ${A("أَسْمَعُ بِأُذُنِي.")} Kulağımla işitirim. ${A("أَشُمُّ بِأَنْفِي.")} Burnumla koklarım. ${A("أَذُوقُ بِلِسَانِي.")} Dilimle tadarım. ${A("أَلْمِسُ بِيَدِي.")} Elimle dokunurum.`,p:[{t:"Organlar",k:["göz","kulak","burun","dil","el","deri"]},{t:"Duyu fiilleri",k:["görürüm","işitirim","koklarım","tadarım","dokunurum"]}]},
{q:`Neden ${A("هَذَا عَيْنِي.")} değil de ${A("هَذِهِ عَيْنِي.")} deriz? Açıkla ve bir örnek daha ver.`,s:`${A("عَيْنٌ")} (göz) sonu ${A("ـَةٌ")} ile bitmese de dişil bir kelimedir. Dişil kelimelerle ${A("هَذِهِ")} kullanılır. Başka örnek: ${A("هَذِهِ يَدِي.")} (Bu benim elim.)`,p:[{t:"Göz dişil kelime",k:["dişil","kadın"]},{t:"Örnek",k:["el","kulak","ayak"]}]},
{q:"Bugün nasıl hissettiğini Arapça iki cümleyle anlat. Biri kendin, biri bir arkadaşın için olsun (هُوَ / هِيَ).",s:`${A("أَنَا سَعِيدٌ.")} (Ben mutluyum.) ${A("هِيَ مُتْعَبَةٌ.")} (O yorgun.)`,p:[{t:"Kendi duygusu",k:["ben","mutlu","üzgün","yorgun","aç","hasta","kızgın"]},{t:"Arkadaşının duygusu",k:["o ","arkadaş"]}]},
{q:"Doktor ile hasta arasında geçen kısa bir konuşma yaz (en az üç cümle). Türkçesini de ekle.",s:`${A("مَاذَا بِكَ؟")} (Neyin var?) — ${A("عِنْدِي أَلَمٌ فِي بَطْنِي.")} (Karnım ağrıyor.) — ${A("سَلَامَتُكَ.")} (Geçmiş olsun.)`,p:[{t:"Soru",k:["neyin var","ne oldu"]},{t:"Ağrıyan yer",k:["ağrıyor","ağrı"]},{t:"Geçmiş olsun",k:["geçmiş olsun"]}]}
]
}
});
})();
