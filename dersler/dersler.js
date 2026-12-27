/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/* =====================================================================
   DERS LİSTESİ
   - Yeni tema eklemek: dersler/<ders>/<tema>.js dosyasını oluştur,
     sonra o dersin "temalar" listesine tema kimliğini ekle.
   - Yeni ders eklemek: aşağıdaki "Yakında" kaydının temalar listesini
     doldur; dersin etkileşimli parçaları varsa parcalar:true yap.
   - Her güncellemede SURUM'u değiştir (tarayıcı önbelleğini temizler).
   ===================================================================== */
const SURUM = "2026-12-27-v1.41.1";
const VERSIYON = "v1.41.1";   // görünen sürüm: düzeltme +0.0.1, yeni tema/ders +0.1

/* Yaklaşan yazılılar: "Bugün" görünümündeki geri sayım ve günlük plan buradan okur (d, t: çalışılacak tema) */
const SINAVLAR = [
 {ad:"Matematik",tarih:"2027-01-04",d:"y2",t:"mat"},
 {ad:"Fen Bilimleri",kisa:"Fen",tarih:"2027-01-07",d:"y2",t:"fen"}
];

const DERSLER = [
{id:"y2",ad:"2. Yazılı Hazırlık",kisa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l5 5L9 20H4v-5z"/></svg>',grup:"sinav",kart:"Matematik 4 Ocak, Fen 7 Ocak",renk:"var(--know)",detAd:"Soru Dedektifi",acik:"Yazılı için gereken önemli bilgiler: düzenli konu anlatımı, örnekler ve etkileşimli parçalar. Matematik 4 Ocak, Fen Bilimleri 7 Ocak 2027.",
 parcalar:true, temalar:["mat","fen"]},
{id:"deneme",ad:"Deneme Sınavı",kisa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3 5 14h6l-1 7 8-11h-6z"/></svg>',grup:"sinav",kart:"Altı dersten hap konu ve mini deneme",renk:"var(--d-den)",detAd:"Deneme Dedektifi",acik:"Deneme sınavı kazanımları: Fen, Türkçe, Matematik, Sosyal, İngilizce, Din. Hap konu anlatımı, mini deneme ve istasyonlar; her derste Express PDF.",
 parcalar:false, temalar:["fen","tr","mat","sos","ing","din"]},
{id:"fen",ad:"Fen Bilimleri",kisa:"Fen",renk:"var(--amber)",acik:"Güneş sistemi, tutulmalar, kuvvet ve hareket, canlılarda üreme, sinir ve iç salgı sistemi, ışığın yansıması ve renkler, maddenin ayırt edici özellikleri, elektriğin iletimi ve direnç, sürdürülebilir yaşam.",
 parcalar:true, temalar:["t1","t2","t3","t4","t5","t6","t7"],
 hap:{pdf:"pdf/fen-hap.pdf",ad:"Fen6_Hap_Notlar_ve_Ipuclari.pdf"},
 express:{pdf:"pdf/fen-express.pdf",ad:"Fen6_Express_Deneme_Hazirlik.pdf",baslik:"Fen Express · deneme hap notu",
  acik:"Yalnızca denemedeki kazanımlar: 6 sayfa A4 hap not, ipuçları, tuzaklar; sonda 15 soruluk mini deneme ve cevap anahtarı.",
  kaz:["Denetleyici ve Düzenleyici Sistemler","Bitki ve Hayvanlarda Üreme, Büyüme ve Gelişme","Güneş Sistemi","Güneş ve Ay Tutulmaları","Bileşke Kuvvet","Sabit Süratli ve Sabit Hızlı Hareket"]}},
{id:"tr",ad:"Türkçe",kisa:"Tr",renk:"var(--d-tr)",detAd:"Dil Dedektifi",acik:"Bağlamdan anlam, yüzey anlam, söz varlığı, görsel okuma, derin anlam, karşılaştırma, şiirin biçimi, düşünceyi geliştirme yolları, iletişim ve metin yapıları, hikâye unsurları ve söz sanatları, eleştiri ve büyük harfler.",
 parcalar:true, temalar:["t1","t2","t3","t4","t5"],
 hap:{pdf:"pdf/tr-hap.pdf",ad:"Turkce6_Hap_Notlar_ve_Ipuclari.pdf"}},
{id:"mat",ad:"Matematik",kisa:"∑",renk:"var(--d-mat)",detAd:"Matematik Dedektifi",acik:"Çarpan ve katlar, bölünebilme, asal sayılar, EKOK-OBEB, istatistiksel araştırma, ondalık gösterim, kesir-yüzde problemleri, uzunluk, cebirsel ifadeler ve örüntüler, açılar ve dörtgenler, alan ve çember, deneysel olasılık.",
 parcalar:true, temalar:["t1","t4","t5","t6","t7","t3","t2"],
 hap:{pdf:"pdf/mat-hap.pdf",ad:"Mat6_Hap_Notlar_ve_Ipuclari.pdf"}},
{id:"sos",ad:"Sosyal Bilgiler",kisa:"SB",renk:"var(--d-sos)",detAd:"Sosyal Dedektif",acik:"Gruplar ve roller, millî değerler, konum, doğal-beşerî çevre, Türk dünyası, ilk Türk devletleri, Anadolu'nun Türk yurdu oluşu, demokrasi ve dijital vatandaşlık, ekonomi, fikrî mülkiyet.",
 parcalar:true, temalar:["t1","t2","t3","t4","t5","t6"],
 hap:{pdf:"pdf/sos-hap.pdf",ad:"SosyalBilgiler6_Hap_Notlar_ve_Ipuclari.pdf"}},
{id:"ing",ad:"İngilizce",kisa:"En",renk:"var(--d-ing)",detAd:"English Dedektifi",acik:"School Life, Classroom Life, Personal Life: görevler, rutinler, sayılar, vücut ve kişilik; Family Life, Neighbourhood & City, World & Culture, Nature, Universe & Future; present simple ve continuous, was/were, simple past, must/have to, going to/will, question tags.",
 parcalar:true, temalar:["t1","t2","t3","t4","t5","t6","t7","t8"],
 hap:{pdf:"pdf/ing-hap.pdf",ad:"Ingilizce6_Hap_Notlar_ve_Ipuclari.pdf"}},
{id:"din",ad:"Din Kültürü ve Ahlak Bilgisi",kisa:"DK",renk:"var(--d-din)",detAd:"İnanç Dedektifi",acik:"Vahiy, ilahi kitaplar, Felak suresi, Ramazan ve oruç, iftar duası, doğruluk, merhamet, adap, vatan sevgisi, Kunut duaları, peygamberlik öncesi Hz. Muhammed, Fil suresi, kültürümüzdeki dinî motifler.",
 parcalar:true, temalar:["t1","t2","t3","t4","t5"],
 hap:{pdf:"pdf/din-hap.pdf",ad:"DinKulturu6_Hap_Notlar_ve_Ipuclari.pdf"}},
{id:"ar",ad:"Arapça",kisa:"ع",renk:"var(--d-ar)",detAd:"Kelime Dedektifi",acik:"Akrabalar ve meslekler, okul ve yer-yön, vücut ve duygular, hava durumu, kıyafetler ve renkler.",
 parcalar:true, temalar:["t1","t2","t3","t4"],
 hap:{pdf:"pdf/ar-hap.pdf",ad:"Arapca6_Hap_Notlar_ve_Ipuclari.pdf"}},
{id:"ph",ad:"Peygamberimizin Hayatı",kisa:"PH",renk:"var(--d-ph)",detAd:"Siyer Dedektifi",acik:"Gençlik yılları, Hilfülfudul, Kâbe hakemliği, Hira ve ilk vahiy, Peygamberimizin çevresindeki gençler, Allah'a bağlılık, namaz ve şükür.",
 parcalar:true, temalar:["t1","t2","t3"],
 hap:{pdf:"pdf/ph-hap.pdf",ad:"PeygamberimizinHayati6_Hap_Notlar_ve_Ipuclari.pdf"}}
];
