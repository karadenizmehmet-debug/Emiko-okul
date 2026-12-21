#!/usr/bin/env python3
"""Ders Rotası 6 · Deneme Sınavı üretici: uygulama teması + EXPRESS PDF · Hazırlayan: Mehmet Karadeniz, 2026-2027

Kullanım:  python3 araclar/express_ders.py <ders>        ->  dersler/deneme/<ders>.js ve pdf/<ders>-express.pdf
           python3 araclar/express_ders.py hepsi
           python3 araclar/express_ders.py --js hepsi    ->  yalnızca uygulama dosyaları
Dersler: fen, tr, mat, sos, ing, din. Tek kaynak: araclar/express_icerik/<ders>.py (HARITA, BOLUMLER, SORULAR, Q).
Tasarım (CSS, kutular, çizimler): araclar/express_pdf.py.
Gereksinim: google-chrome, pypdf, pdftoppm, Pillow.
"""
import importlib, json, re, subprocess, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import express_pdf as F  # noqa: E402
from express_pdf import KOK, FONT, YAZAR, CHROME, SIMSEK, bolum, kutu, ul, tablo, bosluklar  # noqa: E402,F401

DERSLER = ["fen", "tr", "mat", "sos", "ing", "din"]
PDF_AD = {"fen": "Fen6", "tr": "Turkce6", "mat": "Mat6", "sos": "SosyalBilgiler6", "ing": "Ingilizce6", "din": "DinKulturu6"}

EK_CSS = """
.metin{background:#fffdf6;border:1.3px solid #e9dfc3;border-radius:10px;padding:2.2mm 3.2mm;margin:1.4mm 0;break-inside:avoid;font-size:calc(9.4pt * var(--o,1))}
.metin .bas{font-weight:700;color:#7a5200;display:block;margin-bottom:.4mm}
.soru .metin{margin:.8mm 0 1mm}
table{break-inside:avoid}
.en{font-style:italic;color:#2f5fb0}
.kesir{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1;margin:0 .6mm;font-size:.92em}
.kesir span:first-child{border-bottom:1px solid currentColor;padding:0 .6mm}
.ar{font-family:"Noto Naskh Arabic","DejaVu Sans",serif;font-size:12pt;direction:rtl}
"""


def kesir(p, q):
    return f'<span class="kesir"><span>{p}</span><span>{q}</span></span>'


def baslik(M):
    return f"{M.AD} 6 · EXPRESS · Deneme Sınavına Hazırlık Hap Notu"


def css(ad):
    c = F.CSS.replace("⚡ FEN EXPRESS", f"⚡ {ad} EXPRESS")
    return (c + EK_CSS.replace("%", "%%")) % {"f": FONT.as_uri()}


def kapak(M):
    enb = max(n for _, _, n in M.HARITA)
    satir = [[k, t, f"{n} soru", f'<span class="bar" style="width:{round(36 * n / enb)}mm"></span>'] for k, t, n in M.HARITA]
    return (f'<div class="kapak">{SIMSEK}<h1>{M.KAPAK_AD} <span>EXPRESS</span></h1>'
            f'<p><b style="color:#fff">Deneme sınavı için hap not.</b> {M.KAPAK_P} Sonda {len(M.SORULAR)} soruluk mini deneme ve cevap anahtarı.</p>'
            f'<div class="yaz">6. Sınıf {M.AD} · Ders Rotası 6 · {YAZAR}</div></div>'
            '<div class="mavi"><h3>Soru haritası: Denemede hangi konudan kaç soru var?</h3>' + tablo(["Kazanım kodu", "Kazanım", "Denemede", ""], satir, "harita") + '</div>'
            + kutu("vurucu", "Nasıl çalışmalısın?", M.NASIL))


def blok_pdf(b):
    tur, *a = b
    if tur == "ez": return f'<div class="ezber">{a[0]}</div>'
    if tur == "tb": return tablo(*a)
    if tur == "ul": return ul(*a[0])
    if tur == "svg": return getattr(F, a[0])()
    return kutu({"tz": "tuzak", "vr": "vurucu"}[tur], a[0], ul(*a[1]))


def govde(M):
    return "".join(bolum(b["renk"], "HAP NOT", b["baslik"], f"Denemede {b['sn']} soru") + f'<div class="{b["renk"]}">'
                   + "".join(map(blok_pdf, b["blok"])) + "</div>" for b in M.BOLUMLER)


# ------------------------------------------------------------------ UYGULAMA (dersler/deneme/<ders>.js)
def duz(x):
    """PDF işaretlemesini uygulamanınkine çevirir: kesir -> a/b, metin kutusu -> box life."""
    x = re.sub(r'<span class="kesir"><span>(.*?)</span><span>(.*?)</span></span>', r"\1/\2", x)
    x = re.sub(r'<div class="metin"([^>]*)>(.*?)</div>', r'<div class="box life"\1><p>\2</p></div>', x, flags=re.S)
    return re.sub(r'<span class="bas">(.*?)</span>', r"<b>\1</b><br>", x)


def blok_js(b):
    tur, *a = b
    if tur == "ez": return f'<div class="rule">{a[0]}</div>'
    if tur == "tb": return f'<div class="tbl sm">{tablo(*a).replace(chr(32) + "class=" + chr(34) * 2, "").replace("</thead>", "</thead><tbody>").replace("</table>", "</tbody></table>")}</div>'
    if tur == "ul": return "<ul>" + "".join(f"<li>{x}</li>" for x in a[0]) + "</ul>"
    if tur == "svg": return f'<div style="background:#fff;border-radius:12px;padding:10px;overflow-x:auto">{getattr(F, a[0])().replace("width:172mm", "width:100%").replace("<text ", "<text style=\"font-family:Arial,sans-serif\" ")}</div>'
    return f'<div class="box {"myth" if tur == "tz" else "know"}"><span class="bt">{a[0]}</span>' + "".join(f"<p>{x}</p>" for x in a[1]) + "</div>"


def js_yaz(kod, M):
    yol = KOK / "dersler" / "deneme" / f"{kod}.js"
    ic = re.search(r"^ic:'.*',$", yol.read_text(encoding="utf-8"), re.M).group(0)
    j = lambda v: json.dumps(v, ensure_ascii=False)  # noqa: E731
    n = len(M.SORULAR); ek = getattr(M, "APP_METIN", {})
    konu = [{"id": b["id"], "nav": b["nav"], "html": duz(f'<div class="eyebrow">Denemede {b["sn"]} soru</div><h2>{b["baslik"]}</h2>' + "".join(map(blok_js, b["blok"])))} for b in M.BOLUMLER]
    test = [{"q": duz(ek.get(i, "") + q), "o": [duz(x) for x in o], "a": a, "ex": duz(ex)} for i, (q, o, a, ex) in enumerate(M.SORULAR)]
    ex = {"pdf": f"pdf/{kod}-express.pdf", "ad": f"{PDF_AD[kod]}_Express_Deneme_Hazirlik.pdf", "baslik": f"{M.AD} Express · deneme hap notu",
          "acik": f"Yalnızca denemedeki kazanımlar: A4 hap not, ipuçları, tuzaklar; sonda {n} soruluk mini deneme ve cevap anahtarı.", "kaz": [t for _, t, _ in M.HARITA]}
    s = (f"/* Ders Rotası 6 · Deneme Sınavı · {M.AD} · Hazırlayan: Mehmet Karadeniz, 2026-2027 */\n"
         f"/* Otomatik üretilir: araclar/express_icerik/{kod}.py dosyasını düzenle, sonra: python3 araclar/express_ders.py {kod} */\n"
         f'tema("deneme",{{\nid:{j(kod)},no:{j(f"Deneme · {n} soru")},ad:{j(M.AD)},ozet:{j(M.OZET)},\nexpress:{j(ex)},\n{ic}\nkonu:[\n'
         + ",\n".join(map(j, konu)) + "\n],\nq:{\n"
         + ",\n".join(f"{a}:{j(v)}" for a, v in [("det", M.Q["det"]), ("dy", M.Q["dy"]), ("test", test), ("match", M.Q["match"]), ("fill", M.Q["fill"]), ("sira", M.Q["sira"]), ("klasik", M.Q["klasik"])])
         + "\n}\n});\n")
    yol.write_text(s, encoding="utf-8"); print(f"  {yol.relative_to(KOK)}: {n} soru")


def deneme(M):
    n = len(M.SORULAR)
    s = (bolum("turuncu", "MİNİ DENEME", f"{n} soruda kendini ölç", f"Süre: {M.SURE} dakika")
         + '<div class="turuncu"><p>Soru sırası denemedeki kazanım sırasıyla aynıdır. Önce çöz, sonra cevap anahtarına bak. Yanlış yaptığın sorunun bölümüne geri dön.</p><div class="sorular">')
    for q, o, _, _ in M.SORULAR:
        tek = " tek" if max(len(re.sub(r"<[^>]+>", "", x)) for x in o) > 34 else ""
        s += f'<div class="soru"><b>{q}</b><div class="sec{tek}">' + "".join(f"<span>{'ABCD'[i]}) {x}</span>" for i, x in enumerate(o)) + "</div></div>"
    s += "</div>"
    DY = getattr(M, "DY", [])
    if DY:
        s += (f'<h3>{M.DY_BASLIK}</h3>'
              + tablo(["#", "İfade", "D / Y"], [[str(i + 1), q, "☐ D &nbsp; ☐ Y"] for i, (q, _) in enumerate(DY)]))
    s += "</div>"
    s += '<h3>Cevap anahtarı</h3><div class="cevap">' + "".join(
        f"<p><b>{i + 1}-{'ABCD'[c]}</b> · {a}</p>" for i, (_, _, c, a) in enumerate(M.SORULAR)) + "</div>"
    if DY:
        s += '<p><b>Hızlı tur (D/Y):</b> ' + " · ".join(f"{i + 1}-{c}" for i, (_, c) in enumerate(DY)) + "</p>"
    if getattr(M, "DENE_CEVAP", None):
        s += '<h3>Kendini dene cevapları</h3><div class="cevap">' + "".join(f"<p>{x}</p>" for x in M.DENE_CEVAP) + "</div>"
    s += kutu("vurucu", "Sınav sabahı son 5 hatırlatma", ul(*M.SON5))
    return s


def yaz(M, cikti, o=1.0):
    doc = (f'<!doctype html><html lang="{getattr(M, "DIL", "tr")}" style="--o:{o}"><head><meta charset="utf-8"><meta name="author" content="{YAZAR}"><title>{baslik(M)}</title>'
           f'<style>{css(M.KAPAK_AD)}</style></head><body>{kapak(M)}{govde(M)}{deneme(M)}</body></html>')
    with tempfile.TemporaryDirectory() as tmp:
        h = Path(tmp) / "express.html"; h.write_text(doc, encoding="utf-8")
        subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--allow-file-access-from-files", "--no-pdf-header-footer",
                        f"--print-to-pdf={cikti}", h.as_uri()], check=True, capture_output=True)


def en_iyi_olcek(M, ham):
    en = None
    for o in [0.96, 0.98, 1.0, 1.02, 1.04, 1.06, 1.08]:
        yaz(M, ham, o); b = bosluklar(ham)
        puan = max(b[:-1]) * 3 + b[-1] if len(b) > 1 else b[0]
        print(f"  ölçek {o}: {len(b)} sayfa, en büyük ara boşluk %{round(100 * max(b[:-1] or [0]))}, son sayfa %{round(100 * b[-1])}")
        if en is None or puan < en[0]: en = (puan, o)
    return en[1]


def uret(kod, yalniz_js=False):
    M = importlib.import_module(f"express_icerik.{kod}")
    js_yaz(kod, M)
    if yalniz_js: return
    cikti = KOK / "pdf" / f"{kod}-express.pdf"; ham = cikti.with_suffix(".tmp.pdf")
    print(f"[{kod}] {baslik(M)}")
    o = en_iyi_olcek(M, ham); print(f"  seçilen ölçek: {o}")
    yaz(M, ham, o)
    from pypdf import PdfReader, PdfWriter
    r = PdfReader(str(ham)); w = PdfWriter()
    for sf in r.pages: w.add_page(sf)
    w.add_metadata({"/Title": baslik(M), "/Author": YAZAR, "/Subject": f"Ders Rotası 6 · {M.AD} Express ders notu (deneme hazırlık)",
                    "/Creator": "Ders Rotası 6", "/Keywords": f"© {YAZAR}. Tüm hakları saklıdır."})
    with open(cikti, "wb") as f: w.write(f)
    ham.unlink(); print(f"  {cikti.relative_to(KOK)}: {len(r.pages)} sayfa")
    return len(r.pages)


if __name__ == "__main__":
    a = sys.argv[1:]; yalniz_js = "--js" in a; a = [x for x in a if x != "--js"]
    if not a: sys.exit(__doc__)
    if not CHROME and not yalniz_js: sys.exit("google-chrome bulunamadı")
    for k in (DERSLER if a[0] == "hepsi" else a):
        uret(k, yalniz_js)
