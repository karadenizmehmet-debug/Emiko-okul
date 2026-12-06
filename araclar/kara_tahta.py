#!/usr/bin/env python3
"""Genel kara tahta ders notu PDF üreticisi · Hazırlayan: Mehmet Karadeniz, 2026-2027

Kullanım:  python3 araclar/kara_tahta.py fen_t4 [mat_t3 ...]   ->  pdf/<CIKTI>
İçerik:    araclar/tema_icerik/<ad>.py  (CIKTI, UST, AYAK, BASLIK, KONU, SAYFALAR)
Her sayfa: (başlık, alt başlık, sol not, sağ not, [satırlar]) döndüren bir fonksiyon.
Yardımcılar: kart, TBL, ul, tuzak, sert, satir (bu dosyadan içe aktarılır).
Her sayfa yazı ölçeğini otomatik ayarlar, sayfa dolu görünür. Gereksinim: google-chrome ve pypdf.
"""
import html, importlib, subprocess, sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from hap_pdf import CSS, FONT, YAZAR, CHROME, TEPSI, KOK, kart, sayfa_sayisi

EK_CSS = """
.icerik{flex:1;display:flex;flex-direction:column;gap:3.6mm;justify-content:space-between;min-height:0}
.satir{display:grid;gap:3.2mm;flex:1 1 auto;align-items:stretch}
.satir.k2{grid-template-columns:1fr 1fr}.satir.k12{grid-template-columns:1.25fr 1fr}.satir.k1{grid-template-columns:1fr}.satir.k21{grid-template-columns:1fr 1.25fr}.satir.k3{grid-template-columns:1fr 1fr 1fr}
.kart{display:flex;flex-direction:column;justify-content:space-evenly}
.kart ul{height:auto;flex:1;justify-content:space-evenly}
.kart li{font-size:calc(10.2pt * var(--o,1));line-height:1.25}
.kart p{font-size:calc(10.2pt * var(--o,1));line-height:1.3;margin:.6mm 0}
table{font-size:calc(10pt * var(--o,1))}
td:first-child{color:#f5f2e7;white-space:normal}
td.tr{color:#9be39b;white-space:normal}
.kural{font-family:KL,PH,sans-serif;font-weight:700;font-size:calc(11pt * var(--o,1));text-align:center;color:#f5f2e7;line-height:1.35}
.kural b{color:#f7d95e}
.alt3{font-family:KL,PH,sans-serif;font-weight:700;font-size:15pt;color:#8ed1f2;margin-top:1mm}
.sert{display:flex;flex-direction:column;justify-content:center}
.sert>div{font-size:calc(10.4pt * var(--o,1));line-height:1.35}
b{color:#f7d95e}
"""

def TBL(baslik, satirlar):
    return ("<table>" + ("<tr>" + "".join(f"<th>{b}</th>" for b in baslik) + "</tr>" if baslik else "")
            + "".join("<tr>" + "".join(f"<td{' class=\"tr\"' if (i == len(r) - 1 and len(r) > 1) else ''}>{c}</td>" for i, c in enumerate(r)) + "</tr>" for r in satirlar) + "</table>")

def ul(maddeler):
    return "<ul>" + "".join(f"<li>{x}</li>" for x in maddeler) + "</ul>"

def tuzak(cifter):
    return '<div class="tuzak">' + "".join(f'<p><span class="y">{y}</span><br><span class="d">{d}</span></p>' for y, d in cifter) + "</div>"

def sert(etiket, metin):
    return f'<div class="sert"><span class="e">{etiket}</span><div>{metin}</div></div>'

def satir(tur, *kartlar):
    return f'<div class="satir {tur}">{"".join(kartlar)}</div>'


def uret(ad):
    M = importlib.import_module(f"tema_icerik.{ad}")
    S = M.SAYFALAR

    def sayfa_html(i, o):
        baslik, alt3, not_sol, not_sag, govde = S[i]()
        return (f'<section class="sayfa" style="--o:{o}"><div class="tahta"><div class="baslik">'
                f'<div class="not sol">{not_sol}</div><div class="not sag">{not_sag}</div>'
                f'<h1>{html.escape(baslik)}</h1><div class="alt3">{alt3}</div>'
                f'<span class="alt">{html.escape(M.UST)}</span></div>'
                f'<div class="icerik">{"".join(govde)}</div>'
                f'<div class="ayak"><span>{YAZAR}</span><span>{html.escape(M.AYAK)} · Sayfa {i + 1} / {len(S)}</span></div></div>'
                f'<div class="tepsi">{TEPSI}</div></section>')

    def yaz(govde, baslik, cikti):
        doc = (f'<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="author" content="{YAZAR}"><title>{html.escape(baslik)}</title>'
               f'<style>{CSS % {"f": FONT.as_uri()}}{EK_CSS}{getattr(M, "EK_CSS", "")}</style></head><body>{govde}</body></html>')
        with tempfile.TemporaryDirectory() as tmp:
            h = Path(tmp) / "kt.html"; h.write_text(doc, encoding="utf-8")
            subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--allow-file-access-from-files", "--no-pdf-header-footer",
                            f"--print-to-pdf={cikti}", h.as_uri()], check=True, capture_output=True)

    def sigdir(i):
        alt, ust, iyi = 0.6, 2.4, 0.6
        with tempfile.TemporaryDirectory() as tmp:
            d = Path(tmp) / "d.pdf"
            for _ in range(7):
                orta = round((alt + ust) / 2, 3)
                yaz(sayfa_html(i, orta), "deneme", d)
                if sayfa_sayisi(d) <= 1: iyi, alt = orta, orta
                else: ust = orta
        return iyi

    parcalar = []
    for i in range(len(S)):
        o = sigdir(i); print(f"  {ad} sayfa {i + 1}: yazı ölçeği {o}"); parcalar.append(sayfa_html(i, o))
    cikti = KOK / "pdf" / M.CIKTI; ham = cikti.with_suffix(".tmp.pdf")
    yaz("".join(parcalar), M.BASLIK, ham)
    from pypdf import PdfReader, PdfWriter
    r = PdfReader(str(ham)); w = PdfWriter()
    for sf in r.pages: w.add_page(sf)
    w.add_metadata({"/Title": M.BASLIK, "/Author": YAZAR, "/Subject": f"Ders Rotası 6 · {M.KONU} kara tahta ders notu",
                    "/Creator": "Ders Rotası 6", "/Keywords": f"© {YAZAR}. Tüm hakları saklıdır."})
    with open(cikti, "wb") as f: w.write(f)
    ham.unlink(); print(f"{cikti.relative_to(KOK)}: {len(r.pages)} sayfa")


if __name__ == "__main__":
    if not CHROME: sys.exit("google-chrome bulunamadı")
    for a in sys.argv[1:]: uret(a)
