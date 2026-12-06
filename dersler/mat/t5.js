/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
tema("mat",{
id:"t5",no:"2. Tema · 33 ders saati",ad:"İşlemlerle Cebirsel Düşünme ve Değişimler",ozet:"Değişken, terim, katsayı, sabit terim; sözel ifadeyi cebirsel ifadeye çevirme, değer hesaplama, sayı ve şekil örüntülerinin kuralı, algoritmalar",pdf:"pdf/mat-tema5.pdf",pdfAd:"Mat6_Cebirsel_Dusunme.pdf",pdfSayfa:2,ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><text x="3" y="24" font-size="19" font-weight="800" fill="var(--teal)" font-family="JetBrains Mono">3x</text><text x="24" y="24" font-size="16" font-weight="800" fill="var(--ink)" font-family="JetBrains Mono">+5</text><path d="M6 32h36" stroke="var(--amber)" stroke-width="3"/><circle cx="12" cy="41" r="3" fill="var(--amber)"/><circle cx="22" cy="41" r="3" fill="var(--amber)"/><circle cx="32" cy="41" r="3" fill="var(--amber)"/></svg>',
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
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“x'in katsayısı yoktur.”</b> Var! x = 1·x olduğu için katsayısı <b>1</b>'dir. <b>“5m − 2 ifadesinin sabit terimi 2'dir.”</b> Hayır, işaretiyle birlikte <b>−2</b>'dir.</p></div>`},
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
<div class="box life"><span class="bt">Günlük hayattan</span><p>Bir taksi 20 TL açılış ücreti ve her kilometre için 15 TL alıyor. k km için ücret: <b>15k + 20</b>. 6 km için: 15·6 + 20 = <b>110 TL</b>. Burada 15 katsayı, 20 sabit terimdir.</p></div>`},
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
<div class="box myth"><span class="bt">Yanlış bilinen</span><p><b>“Her adımda 3 artıyorsa kural n + 3'tür.”</b> Hayır! Sabit artış miktarı <b>n'nin katsayısı</b> olur: 3n + (düzeltme sayısı).</p></div>`},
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
<div class="box teach"><span class="bt">Tersine çalış</span><p>Makine 2x + 5 kuralıyla 17 verdiyse girdi neydi? Son işlemden geri git: 17 − 5 = 12, 12 ÷ 2 = <b>6</b>.</p></div>`}
],
q:{
det:[
{title:"Kırtasiye hesabı",story:"Elif tanesi 8 TL olan defterlerden d tane ve 15 TL'lik bir kalem kutusu aldı.",clues:["Defterlerin tutarı 8·d","Kalem kutusu sabit 15 TL"],q:"Elif'in ödediği para hangi ifadeyle gösterilir?",o:["8d + 15","15d + 8","8 + d + 15","23d"],a:0,ex:"Değişken kısım 8d, sabit kısım 15."},
{title:"Taksi ücreti",story:"Bir taksi açılışta 20 TL, her kilometre için 15 TL alıyor. Ayşe 4 km yol gitti.",clues:["Ücret = 15k + 20","k = 4"],q:"Ayşe kaç TL ödedi?",o:["80","95","100","140"],a:0,ex:"15·4 + 20 = 80 TL."},
{title:"Kibrit kuleleri",story:"Ege kibritlerle yan yana kareler yapıyor: 1 kare 4, 2 kare 7, 3 kare 10 kibrit.",clues:["Her yeni kare 3 kibrit ekliyor.","İlk kare 4 kibrit."],q:"10 kare için kaç kibrit gerekir?",o:["31","30","34","40"],a:0,ex:"Kural 3n + 1 → 3·10 + 1 = 31."},
{title:"Gizli sayı",story:"Can bir sayı tuttu. Sayıyı 3 ile çarptı, sonra 4 çıkardı ve 20 buldu.",clues:["İfade: 3x − 4","Geriye doğru çöz."],q:"Can'ın tuttuğu sayı kaçtır?",o:["8","6","7","9"],a:0,ex:"20 + 4 = 24, 24 ÷ 3 = 8."}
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
{q:"Algoritma adımlarının sırası değişse de sonuç hep aynı olur.",a:1,ex:"2x + 5 ile 2(x + 5) farklıdır."}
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
{q:"Bir sayı makinesi 2x − 1 kuralıyla çalışıyor ve 13 çıktısı verdi. Girdi kaçtır?",o:["7","6","8","25"],a:0,ex:"13 + 1 = 14, 14 ÷ 2 = 7."}
],
match:[
{title:"Sözel ve cebirsel",p:[["Bir sayının 9 fazlası","x + 9"],["Bir sayının 9 katı","9x"],["Bir sayının 9 eksiği","x − 9"],["Bir sayının dokuzda biri","x/9"],["Bir sayının 2 katının 9 fazlası","2x + 9"]]},
{title:"Örüntü ve kural",p:[["3, 5, 7, 9","2n + 1"],["4, 8, 12, 16","4n"],["5, 9, 13, 17","4n + 1"],["2, 7, 12, 17","5n − 3"],["6, 9, 12, 15","3n + 3"]]}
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
{title:"Algoritma: 3(x + 4) için girdi 2.",i:["Girdi olarak 2'yi al","4 ekle: 6","3 ile çarp: 18","Çıktıyı yaz: 18"]}
],
klasik:[
{q:"“Bir sayının 3 katının 4 eksiği” ile “Bir sayının 4 eksiğinin 3 katı” ifadelerini cebirsel olarak yazınız; x = 10 için değerlerini karşılaştırınız.",s:"3x − 4 ve 3(x − 4). x = 10 için 26 ve 18. İşlem sırası farklı olduğu için sonuçlar farklıdır.",p:[{t:"Birinci ifade",k:["3x − 4","3x-4"]},{t:"İkinci ifade",k:["3(x − 4)","3(x-4)"]},{t:"Değerler",k:["26","18"]}]},
{q:"4, 9, 14, 19, … örüntüsünün kuralını bulup 25. terimini hesaplayınız.",s:"Fark 5 → 5n. 5·1 = 5, 4 için −1 → kural 5n − 1. 25. terim: 5·25 − 1 = 124.",p:[{t:"Fark",k:["5"]},{t:"Kural",k:["5n − 1","5n-1"]},{t:"25. terim",k:["124"]}]},
{q:"Bir otopark ilk saat için 30 TL, sonraki her saat için 10 TL almaktadır. s saat (s ≥ 1) için ücreti cebirsel ifadeyle yazınız ve 5 saat için ücreti bulunuz.",s:"İlk saat 30, kalan (s − 1) saat 10'ar TL: 30 + 10(s − 1) = 10s + 20. 5 saat: 70 TL.",p:[{t:"İfade",k:["10s + 20","10(s − 1)","10(s-1)","10s+20"]},{t:"Hesap",k:["70"]},{t:"Açıklama",k:["ilk saat","sonraki"]}]}
]
}
});
