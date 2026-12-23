#!/usr/bin/env python3
"""2. Yazılı Hazırlık konu anlatımı PDF üreticisi · Hazırlayan: Mehmet Karadeniz, 2026-2027

Kullanım: python3 araclar/y2_pdf.py mat  ->  pdf/y2-mat.pdf
Uygulamadaki konu anlatımının aynısını (dersler/y2/<ders>.js) A4 ders notu olarak basar; etkileşimli parçalar şekil olur.
Sayfa sayısını tema dosyasındaki pdfSayfa alanına yazar. Gereksinim: google-chrome, playwright, pypdf.
"""
import re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

KOK = Path(__file__).resolve().parent.parent
YAZAR = "Mehmet Karadeniz, 2026-2027"
F = (KOK / "araclar/fontlar").as_uri()
CSS = "".join(f'@font-face{{font-family:Lexend;font-weight:{w};src:url({F}/lexend-latin-{w}-normal.woff2);unicode-range:U+0000-00FF,U+2000-206F,U+2190-22FF}}'
              f'@font-face{{font-family:Lexend;font-weight:{w};src:url({F}/lexend-latin-ext-{w}-normal.woff2);unicode-range:U+0100-024F}}' for w in (400, 600, 700)) + """
:root{--paper:#fff;--grid:#e6ecf5;--surface:#fff;--surface2:#f2f5fa;--ink:#1b2a4a;--muted:#5a6a86;--line:#cfd9e8;--acc:#c8661a;--acc-soft:#fbe9d8;--amber:#c8661a;--amber-soft:#fbe9d8;--teal:#0f7f69;--force:#d1433a;--disp:#2563c9;--ok:#1d8a4b;--ok-soft:#dcf3e5;--bad:#c23a3a;--bad-soft:#fdecec;--know:#6a4fc4;--know-soft:#f0ecfc;--mono:Lexend;--display:Lexend}
*{box-sizing:border-box;-webkit-print-color-adjust:exact}
body{margin:0;font:400 11.5pt/1.55 Lexend,sans-serif;color:var(--ink)}
.kapak{border-bottom:3px solid var(--acc);padding-bottom:3mm;margin-bottom:5mm}.kapak h1{font-size:21pt;line-height:1.2;margin:0}.kapak p{margin:1mm 0 0;color:var(--muted);font-size:10.5pt}
.konu+.konu{border-top:3px solid var(--acc);margin-top:9mm;padding-top:6mm}.eyebrow,h2{break-after:avoid}.yalniz-app{display:none}ol{break-inside:avoid}
.eyebrow{color:var(--acc);font-weight:700;font-size:10.5pt}
h2{font-size:18pt;line-height:1.2;margin:0 0 3mm}h3{font-size:13.5pt;margin:5mm 0 1.5mm;color:var(--acc);break-after:avoid}
p{margin:0 0 2.4mm;orphans:3;widows:3}ul,ol{margin:0 0 3mm;padding-left:6mm}li{margin-bottom:1.2mm}
b{font-weight:600}.rule{border-left:4px solid var(--acc);background:var(--surface2);padding:3mm 4mm;font-weight:600;font-size:12.5pt;margin:3mm 0;break-inside:avoid}
.box{border:1px solid var(--line);border-radius:3mm;padding:3mm 4mm;margin:3mm 0;break-inside:avoid;background:var(--surface2)}.box p,.box ul{margin-bottom:0}
.box .bt{font-weight:700;display:block;margin-bottom:1mm}.box.myth{background:var(--bad-soft);border-color:#efb5b5}.box.myth .bt{color:var(--bad)}.box.know{background:var(--know-soft);border-color:#c9bdf0}.box.know .bt{color:var(--know)}
table{border-collapse:collapse;width:calc(100% - 2px);margin:2mm 0 4mm;font-size:10.8pt;break-inside:avoid}th,td{border:1px solid var(--line);padding:1.8mm 2.5mm;text-align:left}th{background:var(--surface2);font-weight:600}
.widget{margin:3mm auto 4mm;max-width:125mm;break-inside:avoid;border:1px solid var(--line);border-radius:3mm;padding:3mm}
.wh,.ctrls,.seg,.readout,.row,.wb>p,.btn{display:none!important}.widget svg{display:block;width:100%;height:auto;max-height:62mm}.say{font-size:10.2pt;color:var(--muted);text-align:center;margin-top:2mm}
.divgrid{display:none}
"""
# PDF'te anlamlı şekil vermeyen parçalar (tablo zaten metinde var)
GIZLI = {"bolun", "kalbur", "kesirBolme"}


def uret(ders):
    js = [KOK / "js/core.js"]
    cekirdek = js[0].read_text(encoding="utf-8")
    yardim = "\n".join(re.search(r, cekirdek, re.S).group(0) for r in [
        r"const \$=.*?;\n", r"const shuffle=.*?;\n", r"const NS=.*?;", r"function arrowPath.*?\n}\n", r"function gridBg.*?return g}"])
    parca = "\n".join((KOK / f"dersler/{d}/parcalar.js").read_text(encoding="utf-8") for d in ("mat", "y2"))
    tema = KOK / f"dersler/y2/{ders}.js"
    cikti = KOK / f"pdf/y2-{ders}.pdf"
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = b.new_page()
        gecici = KOK / "pdf/_y2.html"
        gecici.write_text(f"<!doctype html><html lang=tr><head><meta charset=utf-8><title>6. Sınıf 2. Yazılı Hazırlık</title><style>{CSS}</style></head><body><div id=k></div>"
                          f"<script>{yardim}\nconst W={{}},RM=true;let anims=[];const stopAnims=()=>{{}};let TT;const tema=(d,t)=>TT=t;</script><script>{parca}</script><script>{tema.read_text(encoding='utf-8')}</script></body></html>", encoding="utf-8")
        hata = []; pg.on("pageerror", lambda e: hata.append(str(e)))
        pg.goto(gecici.as_uri())
        ad = pg.evaluate("""gizli=>{const k=document.querySelector('#k');
          k.innerHTML=`<div class="kapak"><h1>${TT.ad} · 2. Yazılıya Hazırlık</h1><p>6. sınıf konu anlatımı · ${TT.no}</p></div>`+TT.konu.map(s=>`<section class="konu">${s.html.replaceAll('<!--PAGE-->','')}</section>`).join('');
          document.querySelectorAll('[data-w]').forEach(e=>{if(gizli.includes(e.dataset.w)){e.closest('.widget').remove();return}
            const o=document.createElement('div');W[e.dataset.w](e);
            const h=e.querySelector('#aF');if(h){h.click();e.querySelector('.say').remove()}
            const c=e.querySelector('#cP button:last-child');if(c)c.click();
            e.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'))});
          return TT.ad}""", list(GIZLI))
        if hata: sys.exit("Sayfa hatası: " + "; ".join(hata))
        pg.evaluate("document.fonts.ready")
        ham = pg.pdf(format="A4", print_background=True, display_header_footer=True, header_template="<span></span>",
                     footer_template=f'<div style="width:100%;font:8pt Arial;color:#5a6a86;padding:0 16mm;display:flex;justify-content:space-between"><span>{YAZAR}</span><span>Ders Rotası 6 · Sayfa <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
                     margin={"top": "14mm", "bottom": "16mm", "left": "16mm", "right": "16mm"})
        b.close(); gecici.unlink()
    cikti.write_bytes(ham)
    r = PdfReader(str(cikti)); w = PdfWriter()
    for s in r.pages: w.add_page(s)
    w.add_metadata({"/Title": f"{ad} 6 · 2. Yazılı Hazırlık · Konu Anlatımı", "/Author": YAZAR, "/Creator": "Ders Rotası 6"})
    with open(cikti, "wb") as f: w.write(f)
    t = tema.read_text(encoding="utf-8"); tema.write_text(re.sub(r"pdfSayfa:\d+", f"pdfSayfa:{len(r.pages)}", t), encoding="utf-8")
    print(f"{cikti.relative_to(KOK)}: {len(r.pages)} sayfa")


for d in sys.argv[1:] or ["mat"]: uret(d)
