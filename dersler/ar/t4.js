/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
(()=>{
const A=arA;
tema("ar",{
id:"t4",no:"4. Tema · Bu Hafta Hava Nasıl?",ad:"Bu Hafta Hava Nasıl?",ozet:"Hava durumu, zaman kelimeleri, kıyafetler ve renkler; havaya göre kıyafet seçme",
pdf:"pdf/ar-tema4.pdf",pdfAd:"Arapca6_Tema4_Hava_Nasil.pdf",pdfSayfa:3,
ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="17" cy="16" r="9" fill="var(--amber)"/><path d="M14 38a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1 0 13z" fill="var(--teal)" opacity=".9"/><path d="M18 42l-2 4M26 42l-2 4M34 42l-2 4" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/></svg>',
konu:[
{id:"a4s1",nav:"Hava nasıl?",html:`
<div class="eyebrow">Bölüm 1 · Hava durumu</div>
<h2>${A("كَيْفَ الْجَوُّ الْيَوْمَ؟")} Bugün hava nasıl?</h2>
<p>Hava Arapçada ${A("الْجَوُّ")} demektir. Havayı sormak için ${A("كَيْفَ الْجَوُّ؟")} (Hava nasıl?) deriz. Cevapta ${A("الْجَوُّ")} kelimesinden sonra havanın durumu gelir.</p>
<div class="cards4">
 <div class="mini"><h4>☀️ ${A("مُشْمِسٌ")}</h4><p>güneşli</p></div>
 <div class="mini"><h4>☁️ ${A("غَائِمٌ")}</h4><p>bulutlu</p></div>
 <div class="mini"><h4>🌧️ ${A("مُمْطِرٌ")}</h4><p>yağmurlu</p></div>
 <div class="mini"><h4>❄️ ${A("مُثْلِجٌ")}</h4><p>karlı</p></div>
 <div class="mini"><h4>🔥 ${A("حَارٌّ")}</h4><p>sıcak</p></div>
 <div class="mini"><h4>🥶 ${A("بَارِدٌ")}</h4><p>soğuk</p></div>
 <div class="mini"><h4>🌤️ ${A("مُعْتَدِلٌ")}</h4><p>ılık, ılıman</p></div>
</div>
<div class="rule">${A("كَيْفَ الْجَوُّ؟")} → ${A("الْجَوُّ مُشْمِسٌ.")} (Hava güneşli.)</div>
<!--PAGE--><h2>Hava durumu cümleleri</h2>
<div class="tbl sm"><table>
<tr><th>Arapça</th><th>Türkçe</th></tr>
<tr><td>${A("الْجَوُّ حَارٌّ وَمُشْمِسٌ.")}</td><td>Hava sıcak ve güneşli.</td></tr>
<tr><td>${A("الْجَوُّ بَارِدٌ وَمُثْلِجٌ.")}</td><td>Hava soğuk ve karlı.</td></tr>
<tr><td>${A("الْجَوُّ غَائِمٌ وَمُمْطِرٌ.")}</td><td>Hava bulutlu ve yağmurlu.</td></tr>
<tr><td>${A("الْجَوُّ مُعْتَدِلٌ فِي الرَّبِيعِ.")}</td><td>İlkbaharda hava ılıktır.</td></tr>
</table></div>
<div class="box know"><span class="bt">Biliyor musun?</span><p>Hava durumu kelimelerinin çoğu ${A("مُـ")} ile başlar: ${A("مُشْمِسٌ")} (güneşli), ${A("مُمْطِرٌ")} (yağmurlu), ${A("مُثْلِجٌ")} (karlı). Bu kelimeler ${A("شَمْسٌ")} (güneş), ${A("مَطَرٌ")} (yağmur) ve ${A("ثَلْجٌ")} (kar) kelimelerinden türemiştir.</p></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Sabah pencereden baktın, kar yağıyor. Ailene ${A("الْجَوُّ بَارِدٌ وَمُثْلِجٌ الْيَوْمَ!")} (Bugün hava soğuk ve karlı!) diyebilirsin.</p></div>`},
{id:"a4s2",nav:"Bugün, yarın, gece, gündüz",html:`
<div class="eyebrow">Bölüm 2 · Zaman kelimeleri</div>
<h2>Bugün mü, yarın mı?</h2>
<p>Hava durumunu anlatırken zamanı da söyleriz. Bu kelimeler cümlenin başında ya da sonunda gelebilir.</p>
<div class="tbl sm"><table>
<tr><th>Arapça</th><th>Türkçe</th><th>Örnek</th></tr>
<tr><td>${A("الْيَوْمَ")}</td><td>bugün</td><td>${A("الْجَوُّ مُشْمِسٌ الْيَوْمَ.")} Bugün hava güneşli.</td></tr>
<tr><td>${A("غَدًا")}</td><td>yarın</td><td>${A("غَدًا الْجَوُّ مُمْطِرٌ.")} Yarın hava yağmurlu.</td></tr>
<tr><td>${A("نَهَارًا")}</td><td>gündüz</td><td>${A("الْجَوُّ حَارٌّ نَهَارًا.")} Gündüz hava sıcak.</td></tr>
<tr><td>${A("لَيْلًا")}</td><td>gece, geceleyin</td><td>${A("الْجَوُّ بَارِدٌ لَيْلًا.")} Gece hava soğuk.</td></tr>
</table></div>
<div class="cards4">
 <div class="mini"><h4>${A("النَّهَارُ")}</h4><p>gündüz (isim olarak)</p></div>
 <div class="mini"><h4>${A("اللَّيْلُ")}</h4><p>gece (isim olarak)</p></div>
 <div class="mini"><h4>${A("الْأُسْبُوعُ")}</h4><p>hafta</p></div>
 <div class="mini"><h4>${A("هَذَا الْأُسْبُوعَ")}</h4><p>bu hafta</p></div>
</div>
<div class="widget"><div class="wh">Etkileşimli · Haftalık hava durumu</div><div class="wb" data-w="arHava"></div></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“${A("الْيَوْمَ")} yalnızca ‘gün’ demektir.”</b> ${A("يَوْمٌ")} gün demektir ama ${A("الْيَوْمَ")} şeklinde kullanıldığında “bugün” anlamına gelir: ${A("الْجَوُّ حَارٌّ الْيَوْمَ.")} (Bugün hava sıcak.)</p></div>`},
{id:"a4s3",nav:"Kıyafetlerim",html:`
<div class="eyebrow">Bölüm 3 · Kıyafetler ve eşyalar</div>
<h2>Ne giyiyorum?</h2>
<p>Havaya göre kıyafet seçeriz. Giydiğimizi söylemek için ${A("أَلْبَسُ")} (giyerim), yanımıza aldığımızı söylemek için ${A("آخُذُ")} (alırım) deriz.</p>
<div class="cards4">
 <div class="mini"><h4>👕 ${A("قَمِيصٌ")}</h4><p>gömlek</p></div>
 <div class="mini"><h4>👖 ${A("بِنْطَالٌ")}</h4><p>pantolon</p></div>
 <div class="mini"><h4>👗 ${A("تَنُّورَةٌ")}</h4><p>etek</p></div>
 <div class="mini"><h4>🧥 ${A("مِعْطَفٌ")}</h4><p>palto, mont</p></div>
 <div class="mini"><h4>🧦 ${A("جَوْرَبٌ")}</h4><p>çorap</p></div>
 <div class="mini"><h4>👟 ${A("حِذَاءٌ")}</h4><p>ayakkabı</p></div>
 <div class="mini"><h4>🧢 ${A("قُبَّعَةٌ")}</h4><p>şapka, bere</p></div>
 <div class="mini"><h4>🧣 ${A("وِشَاحٌ")}</h4><p>şal, atkı</p></div>
 <div class="mini"><h4>☂️ ${A("مِظَلَّةٌ")}</h4><p>şemsiye</p></div>
</div>
<!--PAGE--><h2>Havaya göre giyiniyorum</h2>
<div class="tbl sm"><table>
<tr><th>Hava</th><th>Ne yaparım?</th></tr>
<tr><td>${A("الْجَوُّ بَارِدٌ.")} Hava soğuk.</td><td>${A("أَلْبَسُ الْمِعْطَفَ وَالْوِشَاحَ.")} Paltoyu ve atkıyı giyerim.</td></tr>
<tr><td>${A("الْجَوُّ مُمْطِرٌ.")} Hava yağmurlu.</td><td>${A("آخُذُ الْمِظَلَّةَ.")} Şemsiyeyi alırım.</td></tr>
<tr><td>${A("الْجَوُّ حَارٌّ.")} Hava sıcak.</td><td>${A("أَلْبَسُ الْقُبَّعَةَ.")} Şapkayı giyerim.</td></tr>
<tr><td>${A("الْجَوُّ مُثْلِجٌ.")} Hava karlı.</td><td>${A("أَلْبَسُ الْقُبَّعَةَ وَالْجَوْرَبَ.")} Bereyi ve çorabı giyerim.</td></tr>
</table></div>
<div class="widget"><div class="wh">Etkileşimli · Havaya göre giyin</div><div class="wb" data-w="arGiyin"></div></div>
<div class="box know"><span class="bt">Dikkat</span><p>${A("أَلْبَسُ")} ve ${A("آخُذُ")} fiillerinden sonra gelen kelimenin sonu üstün (a) alır: ${A("الْمِعْطَفُ")} → ${A("أَلْبَسُ الْمِعْطَفَ")}, ${A("الْمِظَلَّةُ")} → ${A("آخُذُ الْمِظَلَّةَ")}.</p></div>`},
{id:"a4s4",nav:"Renkler",html:`
<div class="eyebrow">Bölüm 4 · Renkler</div>
<h2>${A("مَا لَوْنُهُ؟")} Rengi ne?</h2>
<p>Renk Arapçada ${A("لَوْنٌ")} demektir. Renk kelimeleri, anlattıkları eşyaya uyar: eril eşyada eril biçim, dişil eşyada dişil biçim kullanılır.</p>
<div class="tbl sm"><table>
<tr><th>Renk</th><th>Eril</th><th>Dişil</th></tr>
<tr><td>🔴 kırmızı</td><td>${A("أَحْمَرُ")}</td><td>${A("حَمْرَاءُ")}</td></tr>
<tr><td>🔵 mavi</td><td>${A("أَزْرَقُ")}</td><td>${A("زَرْقَاءُ")}</td></tr>
<tr><td>🟢 yeşil</td><td>${A("أَخْضَرُ")}</td><td>${A("خَضْرَاءُ")}</td></tr>
<tr><td>🟡 sarı</td><td>${A("أَصْفَرُ")}</td><td>${A("صَفْرَاءُ")}</td></tr>
<tr><td>⚪ beyaz</td><td>${A("أَبْيَضُ")}</td><td>${A("بَيْضَاءُ")}</td></tr>
<tr><td>⚫ siyah</td><td>${A("أَسْوَدُ")}</td><td>${A("سَوْدَاءُ")}</td></tr>
<tr><td>🟠 turuncu</td><td>${A("بُرْتُقَالِيٌّ")}</td><td>${A("بُرْتُقَالِيَّةٌ")}</td></tr>
<tr><td>🟤 kahverengi</td><td>${A("بُنِّيٌّ")}</td><td>${A("بُنِّيَّةٌ")}</td></tr>
</table></div>
<div class="box know"><span class="bt">Kalıp</span><p>Temel renklerin eril biçimi ${A("أَفْعَلُ")} kalıbında (başında ${A("أَ")}), dişil biçimi ${A("فَعْلَاءُ")} kalıbında (sonunda ${A("ـَاءُ")}) gelir: ${A("أَحْمَرُ")} → ${A("حَمْرَاءُ")}.</p></div>
<div class="widget"><div class="wh">Etkileşimli · Renkli dolap</div><div class="wb" data-w="arRenk"></div></div>
<!--PAGE--><h2>Hangi rengi seversin?</h2>
<p>Rengi sormak ve sevdiğimiz rengi söylemek için şu kalıpları kullanırız:</p>
<div class="tbl sm"><table>
<tr><th>Arapça</th><th>Türkçe</th></tr>
<tr><td>${A("مَا لَوْنُ الْقَمِيصِ؟")}</td><td>Gömleğin rengi ne?</td></tr>
<tr><td>${A("لَوْنُهُ أَبْيَضُ.")}</td><td>Rengi beyaz.</td></tr>
<tr><td>${A("أَيُّ لَوْنٍ تُحِبُّ؟")}</td><td>Hangi rengi seversin?</td></tr>
<tr><td>${A("أُحِبُّ اللَّوْنَ الْأَزْرَقَ.")}</td><td>Mavi rengi severim.</td></tr>
<tr><td>${A("عِنْدِي مِعْطَفٌ أَسْوَدُ.")}</td><td>Siyah bir paltom var.</td></tr>
<tr><td>${A("عِنْدِي قُبَّعَةٌ حَمْرَاءُ.")}</td><td>Kırmızı bir şapkam var.</td></tr>
</table></div>
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Renk kelimesi her eşyada aynı kalır.”</b> Hayır! ${A("قَمِيصٌ أَحْمَرُ")} (kırmızı gömlek) ama ${A("تَنُّورَةٌ حَمْرَاءُ")} (kırmızı etek). ${A("تَنُّورَةٌ")} dişil olduğu için renk de dişil olur.</p></div>
<div class="box life"><span class="bt">Günlük hayattan</span><p>Türkçedeki “ahmer” (kızıl), “esved” (siyah) ve “ebyaz” (beyaz) kelimelerini eski metinlerde görebilirsin. Hepsi Arapçadaki ${A("أَحْمَرُ")}, ${A("أَسْوَدُ")} ve ${A("أَبْيَضُ")} kelimelerinden gelir.</p></div>`},
{id:"a4s5",nav:"Hızlı tekrar",html:`
<div class="eyebrow">Bölüm 5 · Özet</div>
<h2>Bu temada öğrendiklerimiz</h2>
<div class="chain">
 <div class="st"><b>Hava</b><span>${A("حَارٌّ")} ${A("بَارِدٌ")} ${A("مُشْمِسٌ")} ${A("مُمْطِرٌ")} ${A("مُثْلِجٌ")}</span></div><span class="ar">→</span>
 <div class="st"><b>Zaman</b><span>${A("الْيَوْمَ")} ${A("غَدًا")} ${A("نَهَارًا")} ${A("لَيْلًا")}</span></div><span class="ar">→</span>
 <div class="st"><b>Kıyafet</b><span>${A("أَلْبَسُ الْمِعْطَفَ.")} ${A("آخُذُ الْمِظَلَّةَ.")}</span></div><span class="ar">→</span>
 <div class="st"><b>Renk</b><span>${A("أَحْمَرُ")} / ${A("حَمْرَاءُ")}</span></div>
</div>
<div class="tbl sm"><table>
<tr><th>Kalıp</th><th>Örnek</th></tr>
<tr><td>Hava nasıl?</td><td>${A("كَيْفَ الْجَوُّ الْيَوْمَ؟")} ${A("الْجَوُّ بَارِدٌ.")}</td></tr>
<tr><td>Giyerim / alırım</td><td>${A("أَلْبَسُ الْوِشَاحَ.")} ${A("آخُذُ الْمِظَلَّةَ.")}</td></tr>
<tr><td>Rengi ne?</td><td>${A("مَا لَوْنُهُ؟")} ${A("لَوْنُهُ أَخْضَرُ.")}</td></tr>
<tr><td>Hangi rengi seversin?</td><td>${A("أُحِبُّ اللَّوْنَ الْأَحْمَرَ.")}</td></tr>
</table></div>
<div class="box teach"><span class="bt">Kendini dene</span><p>Bu haftanın hava durumunu iki cümleyle anlat ve ne giyeceğini söyle. Örnek: ${A("الْيَوْمَ الْجَوُّ مُمْطِرٌ. آخُذُ الْمِظَلَّةَ.")} (Bugün hava yağmurlu. Şemsiyeyi alırım.)</p></div>`}
],
/* ---------- PEKİŞTİRME İSTASYONU ---------- */
q:{
visual:[
{word:"مُشْمِسٌ",a:0,o:[{pic:"☀️",alt:"güneşli"},{pic:"🌧️",alt:"yağmurlu"},{pic:"❄️",alt:"karlı"}],ex:"مُشْمِسٌ güneşli demektir."},
{word:"مُمْطِرٌ",a:1,o:[{pic:"☀️",alt:"güneşli"},{pic:"🌧️",alt:"yağmurlu"},{pic:"☁️",alt:"bulutlu"}],ex:"مُمْطِرٌ yağmurlu demektir."},
{word:"مُثْلِجٌ",a:2,o:[{pic:"🔥",alt:"sıcak"},{pic:"☁️",alt:"bulutlu"},{pic:"❄️",alt:"karlı"}],ex:"مُثْلِجٌ karlı demektir."},
{word:"مِعْطَفٌ",a:0,o:[{pic:"🧥",alt:"palto"},{pic:"👕",alt:"gömlek"},{pic:"🧦",alt:"çorap"}],ex:"مِعْطَفٌ palto, mont demektir."},
{word:"مِظَلَّةٌ",a:2,o:[{pic:"🧢",alt:"şapka"},{pic:"👟",alt:"ayakkabı"},{pic:"☂️",alt:"şemsiye"}],ex:"مِظَلَّةٌ şemsiye demektir."},
{word:"حِذَاءٌ",a:1,o:[{pic:"🧣",alt:"atkı"},{pic:"👟",alt:"ayakkabı"},{pic:"👖",alt:"pantolon"}],ex:"حِذَاءٌ ayakkabı demektir."},
{word:"أَخْضَرُ",a:2,o:[{pic:"🔴",alt:"kırmızı"},{pic:"🔵",alt:"mavi"},{pic:"🟢",alt:"yeşil"}],ex:"أَخْضَرُ yeşil demektir."},
{word:"أَصْفَرُ",a:0,o:[{pic:"🟡",alt:"sarı"},{pic:"⚫",alt:"siyah"},{pic:"⚪",alt:"beyaz"}],ex:"أَصْفَرُ sarı demektir."},
{word:"تَنُّورَةٌ",a:1,o:[{pic:"👖",alt:"pantolon"},{pic:"👗",alt:"etek"},{pic:"🧥",alt:"palto"}],ex:"تَنُّورَةٌ etek demektir."}
],
dy:[
{q:`${A("بَارِدٌ")} kelimesi “soğuk” demektir.`,a:0,ex:`Doğru. Sıcak ${A("حَارٌّ")} olur.`},
{q:`${A("مُمْطِرٌ")} kelimesi “karlı” demektir.`,a:1,ex:`Yanlış. ${A("مُمْطِرٌ")} yağmurlu demektir. Karlı ${A("مُثْلِجٌ")} olur.`},
{q:`${A("غَدًا")} kelimesi “yarın” demektir.`,a:0,ex:`Doğru. Bugün ${A("الْيَوْمَ")} olur.`},
{q:`Hava yağmurluyken ${A("آخُذُ الْمِظَلَّةَ.")} deriz.`,a:0,ex:`Doğru. ${A("آخُذُ")} alırım, ${A("الْمِظَلَّةَ")} şemsiyeyi.`},
{q:`${A("لَيْلًا")} kelimesi “gündüz” demektir.`,a:1,ex:`Yanlış. ${A("لَيْلًا")} geceleyin demektir. Gündüz ${A("نَهَارًا")} olur.`},
{q:`“Kırmızı etek” ${A("تَنُّورَةٌ أَحْمَرُ")} şeklinde söylenir.`,a:1,ex:`Yanlış. ${A("تَنُّورَةٌ")} dişildir: ${A("تَنُّورَةٌ حَمْرَاءُ")}.`},
{q:`${A("أَبْيَضُ")} kelimesinin dişil biçimi ${A("بَيْضَاءُ")} dir.`,a:0,ex:`Doğru. ${A("أَفْعَلُ")} → ${A("فَعْلَاءُ")}: ${A("أَبْيَضُ")} → ${A("بَيْضَاءُ")}.`},
{q:`${A("أَلْبَسُ")} fiili “alırım” demektir.`,a:1,ex:`Yanlış. ${A("أَلْبَسُ")} giyerim, ${A("آخُذُ")} alırım demektir.`},
{q:`${A("كَيْفَ الْجَوُّ؟")} sorusu “Hava nasıl?” demektir.`,a:0,ex:`Doğru. ${A("كَيْفَ")} nasıl, ${A("الْجَوُّ")} hava.`},
{q:`${A("لَوْنٌ")} kelimesi “renk” demektir.`,a:0,ex:`Doğru. ${A("مَا لَوْنُهُ؟")} Rengi ne?`}
],
test:[
{q:"Hava güneşli ve sıcak. Hangi cümle bu durumu anlatır?",o:[A("الْجَوُّ بَارِدٌ وَمُثْلِجٌ."),A("الْجَوُّ حَارٌّ وَمُشْمِسٌ."),A("الْجَوُّ غَائِمٌ وَمُمْطِرٌ."),A("الْجَوُّ مُعْتَدِلٌ.")],a:1,ex:`${A("حَارٌّ")} sıcak, ${A("مُشْمِسٌ")} güneşli.`},
{q:"Kar yağarken dışarı çıkan Ali hangisini söyler?",o:[A("أَلْبَسُ الْقُبَّعَةَ وَالْوِشَاحَ."),A("آخُذُ النَّظَّارَةَ."),A("أَلْبَسُ الْقَمِيصَ فَقَطْ."),A("الْجَوُّ حَارٌّ.")],a:0,ex:`Soğuk ve karlı havada bere ve atkı giyeriz: ${A("أَلْبَسُ الْقُبَّعَةَ وَالْوِشَاحَ.")}`},
{q:`${A("غَدًا الْجَوُّ مُمْطِرٌ.")} cümlesinin anlamı nedir?`,o:["Bugün hava yağmurlu.","Yarın hava yağmurlu.","Yarın hava karlı.","Gece hava yağmurlu."],a:1,ex:`${A("غَدًا")} yarın, ${A("مُمْطِرٌ")} yağmurlu.`},
{q:"Hangisi bir kıyafet değildir?",o:[A("قَمِيصٌ"),A("بِنْطَالٌ"),A("مِعْطَفٌ"),A("مُثْلِجٌ")],a:3,ex:`${A("مُثْلِجٌ")} karlı demektir; hava durumu kelimesidir.`},
{q:"“Mavi rengi severim.” cümlesinin Arapçası hangisidir?",o:[A("أُحِبُّ اللَّوْنَ الْأَحْمَرَ."),A("أُحِبُّ اللَّوْنَ الْأَزْرَقَ."),A("أُحِبُّ اللَّوْنَ الْأَخْضَرَ."),A("لَوْنُهُ أَزْرَقُ.")],a:1,ex:`${A("أَزْرَقُ")} mavi demektir.`},
{q:`Boşluğa hangisi gelir? ${A("عِنْدِي قُبَّعَةٌ")} ___ (sarı)`,o:[A("أَصْفَرُ"),A("صَفْرَاءُ"),A("أَحْمَرُ"),A("خَضْرَاءُ")],a:1,ex:`${A("قُبَّعَةٌ")} dişil olduğu için dişil biçim ${A("صَفْرَاءُ")} gelir.`},
{q:`${A("مَا لَوْنُ الْمِعْطَفِ؟")} sorusuna hangisi cevap olur?`,o:[A("الْجَوُّ بَارِدٌ."),A("لَوْنُهُ أَسْوَدُ."),A("أَلْبَسُ الْمِعْطَفَ."),A("غَدًا.")],a:1,ex:`Renk sorusuna renkle cevap verilir: ${A("لَوْنُهُ أَسْوَدُ.")} (Rengi siyah.)`},
{q:"Gündüz hava sıcak ama gece soğuk oluyor. Hangi cümle geceyi anlatır?",o:[A("الْجَوُّ بَارِدٌ لَيْلًا."),A("الْجَوُّ حَارٌّ نَهَارًا."),A("الْجَوُّ حَارٌّ لَيْلًا."),A("الْجَوُّ بَارِدٌ نَهَارًا.")],a:0,ex:`${A("لَيْلًا")} geceleyin, ${A("بَارِدٌ")} soğuk.`},
{q:`${A("الْأُسْبُوعُ")} kelimesinin anlamı nedir?`,o:["gün","ay","hafta","yıl"],a:2,ex:`${A("الْأُسْبُوعُ")} hafta demektir. Bu hafta: ${A("هَذَا الْأُسْبُوعَ")}.`},
{q:"Hangisi eril-dişil renk çifti olarak doğru verilmiştir?",o:[`${A("أَسْوَدُ")} → ${A("سَوْدَاءُ")}`,`${A("أَحْمَرُ")} → ${A("أَحْمَرَةٌ")}`,`${A("أَزْرَقُ")} → ${A("زَرْقَةٌ")}`,`${A("أَبْيَضُ")} → ${A("أَبْيَضَةٌ")}`],a:0,ex:`Temel renklerde dişil ${A("فَعْلَاءُ")} kalıbındadır: ${A("سَوْدَاءُ")}.`},
{q:"Yağmur yağıyor. Zeynep evden çıkarken yanına ne alır?",o:[A("آخُذُ الْمِظَلَّةَ."),A("أَلْبَسُ الْقُبَّعَةَ."),A("آخُذُ الْكُرَةَ."),A("أَلْبَسُ الْجَوْرَبَ.")],a:0,ex:`Yağmurda şemsiye alınır: ${A("آخُذُ الْمِظَلَّةَ.")}`},
{q:`${A("الْجَوُّ مُعْتَدِلٌ.")} cümlesinin anlamı nedir?`,o:["Hava çok sıcak.","Hava ılık.","Hava fırtınalı.","Hava karlı."],a:1,ex:`${A("مُعْتَدِلٌ")} ılık, ılıman demektir.`}
],
match:[
{title:"Hava durumu",p:[[A("حَارٌّ"),"sıcak"],[A("بَارِدٌ"),"soğuk"],[A("مُشْمِسٌ"),"güneşli"],[A("مُمْطِرٌ"),"yağmurlu"],[A("مُثْلِجٌ"),"karlı"],[A("غَائِمٌ"),"bulutlu"]]},
{title:"Kıyafetler",p:[[A("قَمِيصٌ"),"gömlek"],[A("بِنْطَالٌ"),"pantolon"],[A("مِعْطَفٌ"),"palto"],[A("جَوْرَبٌ"),"çorap"],[A("حِذَاءٌ"),"ayakkabı"],[A("مِظَلَّةٌ"),"şemsiye"]]},
{title:"Renkler",p:[[A("أَحْمَرُ"),"kırmızı"],[A("أَزْرَقُ"),"mavi"],[A("أَخْضَرُ"),"yeşil"],[A("أَصْفَرُ"),"sarı"],[A("أَبْيَضُ"),"beyaz"],[A("أَسْوَدُ"),"siyah"]]}
],
fill:{items:[
{t:"“Hava nasıl?” sorusu ___ şeklindedir.",a:A("كَيْفَ الْجَوُّ؟")},
{t:"“Yarın” anlamına gelen kelime ___ dir.",a:A("غَدًا")},
{t:"“Giyerim” anlamına gelen fiil ___ dir.",a:A("أَلْبَسُ")},
{t:"“Şemsiye” anlamına gelen kelime ___ dir.",a:A("مِظَلَّةٌ")},
{t:"“Kırmızı” renginin dişil biçimi ___ dir.",a:A("حَمْرَاءُ")},
{t:"“Güneşli” anlamına gelen kelime ___ dir.",a:A("مُشْمِسٌ")},
{t:"“Renk” anlamına gelen kelime ___ dir.",a:A("لَوْنٌ")}
],extra:[A("آخُذُ"),A("أَحْمَرُ"),A("الْيَوْمَ"),A("مُمْطِرٌ")]},
sira:[
{title:"Hava durumu konuşmasını doğru sıraya koy.",i:[`${A("كَيْفَ الْجَوُّ الْيَوْمَ؟")} · Bugün hava nasıl?`,`${A("الْجَوُّ مُمْطِرٌ.")} · Hava yağmurlu.`,`${A("آخُذُ الْمِظَلَّةَ.")} · Şemsiyeyi alırım.`]},
{title:"Giyinme sırası: önce çorap, sonra ayakkabı, en son palto.",i:[`${A("أَلْبَسُ الْجَوْرَبَ.")} · Çorabı giyerim.`,`${A("أَلْبَسُ الْحِذَاءَ.")} · Ayakkabıyı giyerim.`,`${A("أَلْبَسُ الْمِعْطَفَ.")} · Paltoyu giyerim.`]},
{title:"“Hava soğuk.” cümlesini kur. (Arapça kelimeleri sağdan sola doğru sırala.)",i:[A("الْجَوُّ"),A("بَارِدٌ")]},
{title:"Renk konuşmasını sırala.",i:[`${A("أَيُّ لَوْنٍ تُحِبُّ؟")} · Hangi rengi seversin?`,`${A("أُحِبُّ اللَّوْنَ الْأَخْضَرَ.")} · Yeşil rengi severim.`,`${A("عِنْدِي قَمِيصٌ أَخْضَرُ.")} · Yeşil bir gömleğim var.`]}
],
det:[
{title:"Okul Gezisi",story:"Sınıf yarın müzeye gidecek. Öğretmen hava durumuna bakıp öğrencilere Arapça bir uyarı yazıyor.",clues:["Hava durumu yarın için yağmur gösteriyor.","Öğrencilerin ıslanmaması gerekiyor.","Yanlarına bir eşya almaları lazım."],q:"Öğretmen hangi cümleyi yazar?",o:[A("غَدًا الْجَوُّ مُمْطِرٌ، خُذُوا الْمِظَلَّةَ."),A("الْيَوْمَ الْجَوُّ حَارٌّ."),A("غَدًا الْجَوُّ مُشْمِسٌ."),A("الْجَوُّ بَارِدٌ لَيْلًا.")],a:0,ex:`${A("غَدًا")} yarın, ${A("مُمْطِرٌ")} yağmurlu, ${A("خُذُوا الْمِظَلَّةَ")} şemsiye alın.`},
{title:"Kayıp Şapka",story:"Elif'in şapkası kayboldu. Kayıp eşya bürosuna Arapça bir not bırakıyor.",clues:["Kaybolan eşya bir şapka.","Şapka dişil bir kelime.","Şapkanın rengi kırmızı."],q:"Elif nota ne yazar?",o:[A("عِنْدِي قُبَّعَةٌ أَحْمَرُ."),A("قُبَّعَتِي حَمْرَاءُ."),A("قَمِيصِي أَحْمَرُ."),A("قُبَّعَتِي زَرْقَاءُ.")],a:1,ex:`${A("قُبَّعَةٌ")} dişil: rengi de dişil ${A("حَمْرَاءُ")}. “Şapkam kırmızı.”`},
{title:"Kayak Tatili",story:"Ömer ailesiyle kayak merkezine gidiyor. Bavulunu hazırlarken kardeşi ne giyeceğini soruyor.",clues:["Dağda hava çok soğuk.","Her yer karla kaplı.","Ömer sıcak tutan kıyafetler seçiyor."],q:"Ömer hangi cümleyi söyler?",o:[A("أَلْبَسُ الْقَمِيصَ فَقَطْ."),A("آخُذُ الْمِظَلَّةَ."),A("أَلْبَسُ الْمِعْطَفَ وَالْوِشَاحَ."),A("الْجَوُّ حَارٌّ.")],a:2,ex:`Soğuk ve karlı havada palto ve atkı giyilir.`}
],
klasik:[
{q:"Bugünün hava durumunu Arapça bir cümleyle yaz ve havaya göre ne giyeceğini söyle. Türkçesini de ekle.",s:`${A("الْيَوْمَ الْجَوُّ بَارِدٌ.")} (Bugün hava soğuk.) ${A("أَلْبَسُ الْمِعْطَفَ.")} (Paltoyu giyerim.)`,p:[{t:"Hava durumu",k:["soğuk","sıcak","yağmurlu","karlı","güneşli","bulutlu","ılık"]},{t:"Kıyafet",k:["giyerim","alırım","palto","şemsiye","şapka","atkı","çorap"]}]},
{q:`${A("قَمِيصٌ أَحْمَرُ")} ama ${A("تَنُّورَةٌ حَمْرَاءُ")} deriz. Bunun nedenini açıkla.`,s:`Renk kelimesi anlattığı eşyaya uyar. ${A("قَمِيصٌ")} eril olduğu için eril biçim ${A("أَحْمَرُ")}, ${A("تَنُّورَةٌ")} dişil olduğu için dişil biçim ${A("حَمْرَاءُ")} kullanılır.`,p:[{t:"Eril-dişil uyumu",k:["eril","dişil","uyar","uyum"]}]},
{q:"Sevdiğin rengi ve o renkte bir eşyanı Arapça iki cümleyle anlat.",s:`${A("أُحِبُّ اللَّوْنَ الْأَزْرَقَ.")} (Mavi rengi severim.) ${A("عِنْدِي حَقِيبَةٌ زَرْقَاءُ.")} (Mavi bir çantam var.)`,p:[{t:"Sevdiği renk",k:["severim"]},{t:"Eşya ve renk",k:["var","gömlek","çanta","şapka","palto","etek"]}]},
{q:"Bir haftalık hava durumunu düşün. Gündüz ve gece hava nasıl? İki cümle yaz.",s:`${A("الْجَوُّ حَارٌّ نَهَارًا.")} (Gündüz hava sıcak.) ${A("الْجَوُّ بَارِدٌ لَيْلًا.")} (Gece hava soğuk.)`,p:[{t:"Gündüz",k:["gündüz"]},{t:"Gece",k:["gece"]}]}
]
}
});
})();
