# Ders Rotası 6 — çalışma rehberi

6. sınıf öğrencileri için etkileşimli konu anlatımı + pekiştirme istasyonu. Türkiye Yüzyılı Maarif Modeli. Saf HTML/CSS/JS, derleme yok, GitHub Pages'ten yayınlanır. Yazar alanı her yerde: **Mehmet Karadeniz, 2026-2027**. Tüm içerik Türkçe.

## Yapı
- `index.html` — kabuk. Dokunmaya gerek yok.
- `css/style.css` — tüm tasarım (açık/koyu tema). Tasarım ilkeleri aşağıda.
- `js/core.js` — motor: ders seçimi, konu sayfalama, 7 istasyon, PDF indirme, yükleyici. Yeni tema eklerken DOKUNMA.
- Akış: Ders seç → **tema listesi (rota çizgisi, `renderTemaListe`)** → tema → Konu / İstasyon / PDF sekmeleri. `state.t=null` tema listesini gösterir.
- Üst çubuk (`ustCiz`): tek geri düğmesi (`geri`) bir üst basamağa döner; uygulama adına dokununca ana sayfa açılır. Sürüm, paylaş ve gece/gündüz her ekranda üst çubuktadır.
- Ana sayfa: "Kaldığın yerden devam et" (`store.son`), Sınava hazırlık (`grup:"sinav"`, kısa yazı `kart`), Dersler.
- Bölüm listesi (`.toc`): geniş ekranda solda; telefonda ve tam ekranda alt çubuğun ortasına dokununca açılır (`tocAc`).

- **Görünümler (v1.41):** üst çubuktaki palet düğmesiyle 6 tasarım seçilir: `sade, yan, defter, harita, blok, bugun`. Seçim `emiko-gorunum` anahtarında, `<html data-g>` üzerinde. `css/style.css` = Sade ve ortak temel; `css/gorunum.css` = yalnız farklar; `js/gorunum.js` = seçim penceresi, yan menü, hat haritası ve Bugün ana sayfası. Ortak bileşene dokununca altı görünümü de açık ve koyu modda dene.
- "Bugün" görünümündeki geri sayım ve günlük plan `dersler/dersler.js` → `SINAVLAR` listesini okur; yeni yazılı tarihi oraya eklenir. Plan günde bir kez ilerlemeden üretilir (`planYap`).

### Tasarım ilkeleri (Sade görünüm, v1.40)
- Vurgu rengi açık dersin rengidir (`--acc`); ekranda ikinci bir vurgu rengi kullanma. `.wb` (etkileşimli parça içi) kendi rengini korur, çünkü çizimlerde renklerin anlamı var.
- Gradyan, büyük harfli etiket, kalın renkli kenar ve süs gölgesi yok. Bir ekranda tek dolu renkli düğme öne çıkar.
- Aynı bilgiyi iki kez yazma: sekme adı ayrıca başlık olmaz, açıklama tek kısa satırdır. Dokunma alanı en az 44 px.
- Her `.widget` başlığına motor otomatik **“Tam ekran”** düğmesi ekler (`fsDugmeleri`); `.widget.fs` sınıfı + Fullscreen API. Parçalarda ek iş gerekmez.
- Konu ve istasyonun kendi **“Tam ekran”** düğmesi sekmelerin yanındadır (`tamAc`, kalıcı kutu `#tamKutu`). Tam ekranda `sigdir()` içeriği kaydırmasız sığdırır: `.sigk` kutu, `.sigi` içerik; sütun (`.sut`) + kök yazı boyu + görsel boyu (`--svgh`) dener; konu sayfası okunaklı sığmazsa kalan içerik sonraki ekrana (`.ekr`) geçer, dikey kaydırma yoktur. CSS `zoom`/`column-count` kullanma (iPad Safari bozuyor). İçerik değişince kendiliğinden yeniden çalışır.
- `js/gorseller.js`: tam ekranda konu sayfasının boş kalan yerine konan SVG çizimler (`GOR` kitaplığı, `GOR_ESLE` başlık → çizim eşlemesi, `*tN` temanın genel çizimleri). **Yeni tema eklerken** `GOR_ESLE` içine o temanın kalıplarını ekle. Bilgin çizimleri temsilîdir; din ve ph sayfalarında insan çizimi kullanılmaz.
- `manifest.webmanifest` + `ikon/`: ana ekrana kurulunca uygulama tam ekran açılır; o zaman Fullscreen API çağrılmaz (`KURULU`), Chrome'un uzun çıkış uyarısı çıkmaz.
- Sekmeler: Konu Anlatımı · Pekiştirme İstasyonu · **PDF Notları**. Temanın tüm indirme düğmeleri (ders notu, hap, örnek yazılı, yazılı PDF, Express) yalnızca PDF Notları sekmesinde çıkar; konu sayfalarında PDF çubuğu yok.
- `dersler/dersler.js` — ders listesi + `SURUM`. Yeni tema eklemenin tek kayıt noktası.
- `dersler/<ders>/parcalar.js` — o derse ait etkileşimli parçalar (`W.ad = el => {...}`).
- `dersler/<ders>/<tema>.js` — tek temanın tüm içeriği: `tema("<ders>", {...})`.
- `pdf/` — kara tahta PDF'leri, örnek yazılılar ve `<ders>-hap.pdf` (hap notlar).
- `hap/<ders>.json` — dersin hap not / ipucu / tuzak içeriği (tüm temalar). `araclar/hap_pdf.py` bu JSON'lardan `pdf/<ders>-hap.pdf` üretir.

## Yeni tema eklemek (token tasarrufu için sadece şunları oku)
1. Benzer bir tema dosyasının ilk ~40 satırına bak (ör. `dersler/fen/t1.js`), tüm motoru okuma.
2. `dersler/<ders>/<tN>.js` dosyasını yaz.
3. `dersler/dersler.js` içinde o dersin `temalar` listesine `"tN"` ekle, `SURUM`'u değiştir.
4. Yeni etkileşimli parça gerekiyorsa `dersler/<ders>/parcalar.js` sonuna `W.yeniParca=el=>{...}` ekle ve konuda `<div class="widget"><div class="wh">Etkileşimli · Başlık</div><div class="wb" data-w="yeniParca"></div></div>` ile çağır. `W` adları tüm derslerde benzersiz olmalı.
5. Kara tahta PDF'ini (ders notu) `pdf/<ders>-temaN.pdf` olarak koy. **Yeni temalarda genel üreticiyi kullan:** içerik `araclar/tema_icerik/<ders>_tN.py` (CIKTI, UST, AYAK, BASLIK, KONU, SAYFALAR; yardımcılar `kart, TBL, ul, tuzak, sert, satir`), üretim `cd araclar && python3 kara_tahta.py <ders>_tN`. Örnek: `tema_icerik/fen_t4.py`. Eski üreticiler: `tr_tema_pdf.py`, `ar_tema_pdf.py`, `ing_tema_pdf.py`.
5b. `q.yazili` varsa yazılıya hazırlık PDF'ini üret: `cd araclar && python3 yazili_pdf.py <ders> tN` → `pdf/<ders>-tN-yazili.pdf` (görseller betikteki `GORSEL` sözlüğünde, soru numarasına göre). Tema dosyasına `yaziliPdf` ekle; indirme düğmesi konu başında ve Yazılıya Hazırlık istasyonunda çıkar.
6. **Hap notları güncelle:** `hap/<ders>.json` içindeki `temalar` listesine yeni temayı ekle (şablon aşağıda), sonra `python3 araclar/hap_pdf.py <ders>` çalıştır. PDF yeniden üretilir; ders ilk kez hap alıyorsa `dersler/dersler.js` içinde o derse `hap:{pdf:"pdf/<ders>-hap.pdf",ad:"...pdf"}` ekle. `SURUM`'u değiştir.

## Tema dosyası şablonu
```js
tema("fen",{
id:"t3", no:"3. Tema · 12 ders saati", ad:"Tema Adı", ozet:"Kısa özet",
pdf:"pdf/fen-tema3.pdf", pdfAd:"Fen6_Tema3_Ad.pdf", pdfSayfa:3,   // PDF yoksa bu üçünü sil
// ornek:{pdf:"pdf/...", ad:"....pdf", sayfa:7, soru:23},          // isteğe bağlı örnek yazılı
// yaziliPdf:{pdf:"pdf/<ders>-tN-yazili.pdf", ad:"....pdf", sayfa:9, soru:30}, // q.yazili için A4 PDF: python3 araclar/yazili_pdf.py <ders> tN
ic:'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">...</svg>',
konu:[
 {id:"t3s1", nav:"İçindekiler adı", html:`
  <div class="eyebrow">Bölüm 1 · Giriş</div><h2>Başlık</h2><p>...</p>
  <div class="box life"><span class="bt">Günlük hayattan</span><p>...</p></div>
  <!--PAGE--><h2>Aynı bölümün 2. sayfası</h2>...`},
],
q:{
 det:[{title:"Vaka adı", story:"...", clues:["...","..."], q:"Soru?", o:["A","B","C","D"], a:0, ex:"Açıklama"}],
 dy:[{q:"İfade.", a:0, ex:"Açıklama"}],            // a: 0 = Doğru, 1 = Yanlış
 test:[{q:"Soru?", o:["A","B","C","D"], a:2, ex:"Açıklama"}],
 match:[{title:"Set adı", p:[["Kavram","Tanım"], ["Kavram","Tanım"]]}],
 fill:{items:[{t:"Cümle ___ devamı.", a:"kelime"}], extra:["çeldirici"]},
 sira:[{title:"Doğru sıraya koy.", i:["1. adım","2. adım","3. adım"]}],   // doğru sırayla yaz
 klasik:[{q:"Açık uçlu soru?", s:"Örnek cevap", p:[{t:"Ölçüt", k:["anahtar","kelime"]}]}]
}
});
```
Kutu sınıfları: `box life` (günlük hayat), `box myth` (yanlış bilinen), `box know` (biliyor musun / bilim tarihi), `box teach` (öğretmen notu / deney). Ayrıca `rule`, `cards4 > mini`, `tbl > table`, `chain`, `hl`.

## Hap notlar şablonu (`hap/<ders>.json` içindeki tema)
Hap not = **en can alıcı, olmazsa olmaz** bilgi. Kısa tut. Bir A4 sayfaya **2 tema** sığar (tek temalı ders tam sayfa olur); betik yazı ölçeğini otomatik ayarlar. Kara tahta tasarımı betikte sabittir.
```json
{"id":"t3","no":"3. Tema","ad":"Tema Adı","ikon":"gunes",
 "hap":["En çok 6-7 kısa madde. **Anahtar kelime** renkli tebeşir olur."],
 "tablo":{"b":"Başlık","h":["","Sütun 1","Sütun 2"],"s":[["a","b","c"]]},
 "zincir":{"b":"Sıra / çizgi","m":["1. adım","2. adım"]},
 "tuzak":[["Yanlış bilinen","Doğrusu"]],
 "ipucu":"Sınav ipucu (tek cümle)", "ezber":"**Böyle hatırla** (tek cümle)"}
```
`tablo` ve `zincir` isteğe bağlıdır (biri ya da ikisi). `ikon`: gunes, kuvvet, carpan, zar, grup, dunya, aile, hira, kalem (yenisi için `araclar/hap_pdf.py` içindeki `IKON` sözlüğüne SVG ekle). İçerik tema dosyasındaki konu anlatımıyla birebir uyumlu olmalı. Çalıştır: `python3 araclar/hap_pdf.py <ders>`. Gereksinim: google-chrome ve pypdf. Yazı tipleri `araclar/fontlar` altında (SIL OFL).

## Deneme Sınavı dersi + Express notları
- `dersler/deneme/<ders>.js` — "Deneme Sınavı" dersinin temaları (fen, tr, mat, sos, ing, din): hap konu anlatımı + 7 istasyon. Test istasyonu = mini deneme soruları.
- Temada `express:{pdf,ad,baslik,acik,kaz}` varsa konu ve istasyon başında "Express notu indir" çıkar (`exOf()` önce temaya, sonra derse bakar).
- **Tek kaynak:** `araclar/express_icerik/<ders>.py` (HARITA = kazanım ve soru sayısı, BOLUMLER = hap not, SORULAR = mini deneme, Q = diğer istasyonlar). `dersler/deneme/<ders>.js` elle düzenlenmez.
- Üretim: `python3 araclar/express_ders.py <ders|hepsi>` → hem `dersler/deneme/<ders>.js` hem `pdf/<ders>-express.pdf` (`--js` yalnızca uygulama dosyası). `express_pdf.py` ortak tasarım ve çizimleri tutar.
- Kapsam (Aralık 2026): Paraf 6. Sınıf İnteraktif Deneme 1 kazanımları, 75 soru; mini deneme soru sırası denemedeki kazanım sırasıyla aynıdır.

## 2. Yazılı Hazırlık bölümü (`y2`)
- Mehmet'in fotoğrafla gönderdiği sorular yalnız **kapsamı belirler**; bölüm düz konu anlatımıdır. Ders başına bir tema: `dersler/y2/<ders>.js`, parçalar `dersler/y2/parcalar.js` (`W.y2...`), PDF aynı metinden: `python3 araclar/y2_pdf.py <ders>` → `pdf/y2-<ders>.pdf` (metin değişince yeniden çalıştır).
- Kural: **gönderilen soruları çözme, soru tipi anlatma, konu-soru tablosu ekleme.** Çocuğun tek başına okuyup anlayacağı düz ders metni yaz. Her konu aynı sırayla: “Bu konuda ne öğreneceksin?”, günlük bir örnek durum, kavram nedir, nasıl yapılır (adım adım), Dikkat, Kısaca. Kopuk madde ve kart yok. Örnekler kitapçıktaki sorulara **benzemesin**: durum, sayı ve görsel farklı olsun.

## Derinlik ölçütü (Aralık 2026)
2. dönem temaları 1. dönem seviyesine çıkarıldı. Yeni tema yazarken alt sınır: her bölümde çözümlü örnek sayfası ve “Kısaca” kutusu, 16 doğru-yanlış, 16 test, 5 dedektif, 3 eşleştirme, 3 sıralama, 5 klasik, en az 3 sayfa kara tahta PDF. Tablolar telefonda (390 px) yatay kaydırma istememeli.

## Test
`python3 -m http.server` ile kökten aç; ders → tema → tüm konu sayfaları → 7 istasyon konsol hatası vermemeli.

## Sürüm numarası
Biçim `vX.Y` / `vX.Y.Z`, uygulamada görünür. Her değişiklikte artır ve aynı commit'e koy:
- **Küçük düzeltme** (hata, yazım, stil): `+0.0.1` → v1.2 → v1.2.1 → v1.2.2
- **Yeni içerik / özellik**: `+0.1`, düzeltme hanesi sıfırlanır → v1.2.2 → v1.3
- Sürüm tek yerde tutulur: `dersler/dersler.js` → `VERSIYON` (ayrıca `SURUM` önbellek anahtarını da değiştir).

## Konu videoları
- Soyut/zor konular için seslendirmeli, yazılı anlatımlı animasyon videoları: `video/<ad>.mp4` + kapak `video/<ad>.jpg`.
- Sahneler `araclar/video/sahneler/<ad>.js` (`meta({etiket,renk,baslik})`, `sahne({anim,yazi,baslik,ciz:t=>svg(...)})`; yardımcılar `araclar/video/motor.html` içinde: p, op, yaz, kutu, ok, kart, svg). Tempo: alt yazı ~1,7 kelime/sn + 3,2 sn pay (`sure()` fonksiyonu).
- Seslendirme: `karadenizmehmet-debug/merakli-baret-ses` reposunda `istekler/ders-<ad>/script.json` (cümle başına `sahne` no, `hiz` 0.92). Actions > "Seslendir (toplu, paralel)" ile üretilir; `script.json`, `zamanlar.json` ve `ses.m4a` buraya `araclar/video/ses/<ad>/` olarak kopyalanır. Ses varsa sahne süresi anlatıma göre ayarlanır.
- Üretim: `python3 araclar/video/uret.py <ad>` (Playwright kareleri + ffmpeg, 1280×720, 30 fps). Videoya isim/yıl yazılmaz.
- Konuya ekleme: ilgili bölümde `</h2>` sonrasına `<div class="vidkutu"><div class="vh">🎬 Video · Başlık <span>2 dk 10 sn</span></div><video controls playsinline preload="none" poster="video/<ad>.jpg" src="video/<ad>.mp4"></video></div>`.

## Arapça okunuş
- Okunuş otomatik üretilir: `dersler/ar/parcalar.js` → `arOto` (JS) ve `araclar/ar_okunus.py` (Python, birebir aynı kural). Hatalı çıkan kelimeyi yalnızca `AR_SOZ` sözlüğüne ekle; iki taraf da oradan okur.
- Arapça tema dosyaları global `arA` / `arBig` kullanır (`const A=arA;`). Kara tahta notu: `tema_icerik/ar_tN.py` içinde `from tema_icerik._ar import EK_CSS, ar, kural`.
