#!/usr/bin/env python3
"""Ders Rotası 6 · EXPRESS notlarının ortak tasarımı (CSS, kutular, çizimler) · Hazırlayan: Mehmet Karadeniz, 2026-2027

Doğrudan çalıştırılmaz; PDF üretimi: python3 araclar/express_ders.py <ders|hepsi>
Gereksinim: google-chrome ve pypdf. El yazısı yazı tipi araclar/fontlar altında (SIL OFL).
"""
import subprocess, tempfile
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
FONT = KOK / "araclar" / "fontlar"
YAZAR = "Mehmet Karadeniz, 2026-2027"
CHROME = next((c for c in ("google-chrome", "chromium", "chromium-browser")
               if subprocess.run(["which", c], capture_output=True).returncode == 0), None)

CSS = """
@font-face{font-family:"KL";font-weight:700;src:url("%(f)s/kalam-latin-700-normal.woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2000-206F}
@font-face{font-family:"KL";font-weight:700;src:url("%(f)s/kalam-latin-ext-700-normal.woff2");unicode-range:U+0100-02AF,U+1E00-1E9F}
@page{size:A4;margin:11mm 11mm 13mm;@bottom-left{content:"Mehmet Karadeniz, 2026-2027 · Ders Rotası 6";font-family:'Fira Sans';font-size:7.4pt;color:#7b8798}@bottom-right{content:"⚡ FEN EXPRESS · Sayfa " counter(page) " / " counter(pages);font-family:'Fira Sans';font-size:7.4pt;color:#e4572e}}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:"Fira Sans","DejaVu Sans",sans-serif;font-size:calc(9.9pt * var(--o,1));line-height:1.36;color:#1f2a3a}
b{font-weight:600;color:#0f1b2d}
.ayak{position:fixed;bottom:-8mm;left:0;right:0;display:flex;justify-content:space-between;font-size:7.4pt;color:#7b8798;border-top:1px solid #dfe4ec;padding-top:1.2mm}
.ayak i{font-style:normal;color:#e4572e;font-weight:600}
h1,h2,h3{font-family:"Archivo Black","Fira Sans",sans-serif;font-weight:400;line-height:1.1}
/* kapak */
.kapak{border-radius:14px;padding:6mm 7mm 5mm;color:#fff;position:relative;overflow:hidden;
 background:linear-gradient(120deg,#e4572e 0%%,#f08a24 55%%,#f6c445 100%%);margin-bottom:4mm}
.kapak h1{font-size:30pt;letter-spacing:.02em}
.kapak h1 span{color:#1f2a3a}
.kapak p{font-size:10.4pt;max-width:128mm;margin-top:1.5mm;color:#fff}
.kapak .sim{position:absolute;right:6mm;top:4mm;width:34mm;height:34mm}
.kapak .yaz{font-size:7.6pt;margin-top:2mm;opacity:.95}
/* bölüm başlığı */
.bolum{display:flex;align-items:center;gap:3mm;margin:4.5mm 0 2.4mm;padding:2.2mm 3mm;border-radius:10px;background:var(--bz);break-after:avoid}
.bolum .kod{font-family:"Fira Sans";font-weight:700;font-size:8pt;background:var(--bc);color:#fff;border-radius:6px;padding:.8mm 2.2mm;white-space:nowrap}
.bolum h2{font-size:14.5pt;color:#0f1b2d;flex:1}
.bolum .sn{font-size:7.8pt;font-weight:600;color:var(--bc);white-space:nowrap}
.mavi{--bc:#2f6fd6;--bz:#e6efff}.mor{--bc:#7a4bd1;--bz:#efe8ff}.yesil{--bc:#1f8a5a;--bz:#e3f5ec}.turuncu{--bc:#e4572e;--bz:#ffece4}.pembe{--bc:#c2417a;--bz:#fde8f1}
h3{font-size:10.6pt;margin:2.6mm 0 1.2mm;color:#0f1b2d;break-after:avoid}
p{margin:.8mm 0}
ul.m{list-style:none;margin:.8mm 0}
ul.m li{position:relative;padding-left:4.2mm;margin:.9mm 0}
ul.m li::before{content:"";position:absolute;left:.6mm;top:.5em;width:1.8mm;height:1.8mm;border-radius:50%%;background:var(--bc,#2f6fd6)}
.iki{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin:1.6mm 0}
.uc{display:grid;grid-template-columns:1fr 1fr 1fr;gap:2.6mm;margin:1.6mm 0}
.dort{display:grid;grid-template-columns:repeat(4,1fr);gap:2.4mm;margin:1.6mm 0}
.k{border:1.3px solid #d5dce7;border-radius:10px;padding:2.4mm 3mm;break-inside:avoid;background:#fff}
ul.m li{break-inside:avoid}
.k h4{font-size:9.6pt;margin-bottom:.8mm;color:var(--bc,#2f6fd6);font-weight:700}
/* kutular */
.vurucu,.tuzak,.ornek,.dene,.formul{border-radius:10px;padding:2.4mm 3.2mm 2.4mm 11mm;margin:1.8mm 0;position:relative;break-inside:avoid}
.vurucu::before,.tuzak::before,.ornek::before,.dene::before{position:absolute;left:3mm;top:2.1mm;font-size:12pt;line-height:1}
.vurucu{background:#fff6d1;border:1.4px solid #f2c230}
.vurucu::before{content:"⚡"}
.tuzak{background:#ffe9e6;border:1.4px solid #f08a7d}
.tuzak::before{content:"⚠"; color:#d33b2c}
.ornek{background:#eaf7ef;border:1.4px solid #8fd1ac}
.ornek::before{content:"✎";color:#1f8a5a}
.dene{background:#eef3fb;border:1.4px dashed #8aa6d6}
.dene::before{content:"?";font-family:"Archivo Black";color:#2f6fd6}
.et{font-family:KL,"Fira Sans",sans-serif;font-weight:700;font-size:9.6pt;display:block;margin-bottom:.3mm}
.vurucu .et{color:#a46a00}.tuzak .et{color:#c0392b}.ornek .et{color:#1f6e48}.dene .et{color:#2f5fb0}
.hand{font-family:KL,"Fira Sans",sans-serif;font-weight:700}
.ezber{font-family:KL,"Fira Sans",sans-serif;font-weight:700;font-size:11pt;text-align:center;color:#c2417a;background:#fff;border:1.6px dashed #c2417a;border-radius:10px;padding:1.8mm 3mm;margin:2mm 0;break-inside:avoid}
/* tablo */
table{width:100%%;border-collapse:separate;border-spacing:0;font-size:calc(9.2pt * var(--o,1));margin:1.6mm 0;border:1.3px solid #d5dce7;border-radius:10px;overflow:hidden;break-inside:auto}
tr{break-inside:avoid}thead{display:table-header-group}
th{background:var(--bz,#e6efff);color:#0f1b2d;font-weight:700;text-align:left;padding:1.3mm 2mm;font-size:8.8pt}
td{padding:1.2mm 2mm;border-top:1px solid #e6eaf1;vertical-align:top}
tr:nth-child(even) td{background:#fafbfd}
td.c,th.c{text-align:center}
.e{color:#1f8a5a;font-weight:700}.h{color:#c0392b;font-weight:700}
.sv{display:block;margin:1.2mm auto;break-inside:avoid}
.harita td{padding:1mm 2mm}
.bar{display:inline-block;height:3mm;border-radius:2mm;background:linear-gradient(90deg,#e4572e,#f6c445);vertical-align:middle;margin-right:1.5mm}
.yeni{break-before:page}
.etiketler{display:flex;flex-wrap:wrap;gap:1.4mm;margin:1.2mm 0}
.etiketler span{border:1.2px solid var(--bc);color:var(--bc);border-radius:20px;padding:.2mm 2.4mm;font-size:8.6pt;font-weight:600;background:#fff}
.sorular{counter-reset:s}
.soru{break-inside:avoid;margin:2mm 0;padding-left:7mm;position:relative}
.soru::before{counter-increment:s;content:counter(s);position:absolute;left:0;top:0;width:5mm;height:5mm;border-radius:50%%;background:#e4572e;color:#fff;font-weight:700;font-size:8pt;text-align:center;line-height:5mm}
.sec{display:grid;grid-template-columns:1fr 1fr;gap:.3mm 4mm;margin-top:.6mm}
.sec.tek{grid-template-columns:1fr}
.cevap{columns:2;column-gap:6mm;font-size:8.9pt}
.cevap p{break-inside:avoid;margin:.9mm 0}
"""

def bolum(renk, kod, baslik, sn=""):
    return f'<div class="bolum {renk}"><span class="kod">{kod}</span><h2>{baslik}</h2><span class="sn">{sn}</span></div>'

def kutu(tur, etiket, metin):
    return f'<div class="{tur}"><span class="et">{etiket}</span>{metin}</div>'

def ul(*m):
    return '<ul class="m">' + "".join(f"<li>{x}</li>" for x in m) + "</ul>"

def tablo(bas, satirlar, cls=""):
    return (f'<table class="{cls}"><thead><tr>' + "".join(f"<th>{b}</th>" for b in bas) + "</tr></thead>"
            + "".join("<tr>" + "".join(f"<td>{c}</td>" for c in s) + "</tr>" for s in satirlar) + "</table>")

# ------------------------------------------------------------------ ÇİZİMLER
SIMSEK = ('<svg class="sim" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="rgba(255,255,255,.18)"/>'
          '<path d="M34 6 14 34h13l-4 20 22-30H32z" fill="#fff" stroke="#1f2a3a" stroke-width="2.4" stroke-linejoin="round"/></svg>')

def gezegen_svg():
    g = [("Merkür", 5, "#9a8f86"), ("Venüs", 8, "#e3b26b"), ("Dünya", 8.5, "#3f86d8"), ("Mars", 6.5, "#d0603c"),
         ("Jüpiter", 22, "#d9a873"), ("Satürn", 18, "#e8cf8f"), ("Uranüs", 13, "#8fd3df"), ("Neptün", 12.5, "#4f6fe0")]
    x, s, kx = 70, "", []
    for i, (ad, r, c) in enumerate(g):
        if i == 4:
            kx.append(x - 6)
            s += "".join(f'<circle cx="{x + 3 + (k * 7) % 26}" cy="{46 + ((k * 13) % 30) - 15}" r="1.4" fill="#8a8178"/>' for k in range(16))
            s += f'<text x="{x + 16}" y="22" font-size="7.4" text-anchor="middle" fill="#6b7280">asteroit</text><text x="{x + 16}" y="80" font-size="7.4" text-anchor="middle" fill="#6b7280">kuşağı</text>'
            x += 40
        cx = x + max(r, 17)
        if ad == "Satürn":
            s += f'<ellipse cx="{cx}" cy="46" rx="{r + 9}" ry="4.5" fill="none" stroke="#b9975b" stroke-width="2.2"/>'
        s += f'<circle cx="{cx}" cy="46" r="{r}" fill="{c}"/>'
        s += f'<text x="{cx}" y="80" font-size="8.6" text-anchor="middle" font-weight="700" fill="#1f2a3a">{ad}</text>'
        s += f'<text x="{cx}" y="20" font-size="7.4" text-anchor="middle" fill="#6b7280">{i + 1}</text>'
        x = cx + max(r, 17) + 8
    return (f'<svg class="sv" width="100%" viewBox="0 0 {x} 104"><defs><radialGradient id="gg"><stop offset=".55" stop-color="#ffd23f"/><stop offset="1" stop-color="#f08a24"/></radialGradient></defs>'
            f'<circle cx="0" cy="46" r="56" fill="url(#gg)"/><text x="6" y="50" font-size="10" font-weight="700" fill="#7a3d00">GÜNEŞ</text>'
            f'<rect x="64" y="8" width="{kx[0] - 64}" height="80" rx="8" fill="none" stroke="#1f8a5a" stroke-dasharray="4 3"/>'
            f'<text x="{(64 + kx[0]) / 2}" y="100" font-size="7.6" text-anchor="middle" fill="#1f8a5a" font-weight="700">KARASAL (iç) · kayalık, küçük</text>'
            f'<rect x="{kx[0] + 42}" y="8" width="{x - kx[0] - 46}" height="80" rx="8" fill="none" stroke="#2f6fd6" stroke-dasharray="4 3"/>'
            f'<text x="{(kx[0] + 42 + x - 4) / 2}" y="100" font-size="7.6" text-anchor="middle" fill="#2f6fd6" font-weight="700">GAZSAL (dış) · dev, halkalı, çok uydulu</text>'
            f'{s}</svg>')

def tutulma_svg():
    def satir(y, orta, son, baslik, renk):
        return (f'<text x="6" y="{y - 22}" font-size="10" font-weight="700" fill="{renk}">{baslik}</text>'
                f'<circle cx="40" cy="{y}" r="20" fill="#ffd23f"/><text x="40" y="{y + 34}" font-size="8" text-anchor="middle">Güneş</text>'
                f'<path d="M58 {y - 9} L{(150 if orta == "Ay" else 160)} {y - (4 if orta == "Ay" else 9)} L{(150 if orta == "Ay" else 160)} {y + (4 if orta == "Ay" else 9)} L58 {y + 9}z" fill="#fff3b0" opacity=".8"/>'
                + (f'<circle cx="150" cy="{y}" r="5" fill="#9aa0a6"/><text x="150" y="{y + 20}" font-size="8" text-anchor="middle">Ay (ortada)</text>'
                   f'<path d="M155 {y - 4} L232 {y - 1.5} L232 {y + 1.5} L155 {y + 4}z" fill="#2b2f3a" opacity=".75"/>'
                   f'<circle cx="240" cy="{y}" r="11" fill="#3f86d8"/><text x="240" y="{y + 26}" font-size="8" text-anchor="middle">Dünya</text>'
                   if orta == "Ay" else
                   f'<circle cx="160" cy="{y}" r="11" fill="#3f86d8"/><text x="160" y="{y + 26}" font-size="8" text-anchor="middle">Dünya (ortada)</text>'
                   f'<path d="M171 {y - 10} L240 {y - 7} L240 {y + 7} L171 {y + 10}z" fill="#2b2f3a" opacity=".75"/>'
                   f'<circle cx="240" cy="{y}" r="5" fill="#b5523b"/><text x="240" y="{y + 20}" font-size="8" text-anchor="middle">Ay (kızarır)</text>')
                + f'<text x="262" y="{y - 4}" font-size="8.4" fill="#1f2a3a">{son[0]}</text><text x="262" y="{y + 8}" font-size="8.4" fill="#1f2a3a">{son[1]}</text>')
    return ('<svg class="sv" width="100%" viewBox="0 0 400 168">'
            + satir(46, "Ay", ("Ay'ın gölgesi Dünya'ya düşer", "Gündüz · Yeni ay"), "GÜNEŞ TUTULMASI: Güneş – Ay – Dünya", "#e4572e")
            + satir(130, "Dünya", ("Dünya'nın gölgesi Ay'a düşer", "Gece · Dolunay"), "AY TUTULMASI: Güneş – Dünya – Ay", "#2f6fd6")
            + '</svg>')


def ok(x, y, uz, yon, renk, yazi):
    x2 = x + uz * yon
    uc = f'M{x2} {y - 5} {x2 + 9 * yon} {y} {x2} {y + 5}z'
    return (f'<line x1="{x}" y1="{y}" x2="{x2}" y2="{y}" stroke="{renk}" stroke-width="3.4"/><path d="{uc}" fill="{renk}"/>'
            f'<text x="{x + uz * yon / 2}" y="{y - 7}" font-size="8.4" text-anchor="middle" fill="{renk}" font-weight="700">{yazi}</text>')

def bileske_svg():
    s = '<svg class="sv" width="100%" viewBox="0 0 420 92">'
    # aynı yön
    s += '<text x="66" y="12" font-size="8.6" text-anchor="middle" font-weight="700">Aynı yön → topla</text>'
    s += '<rect x="8" y="36" width="18" height="18" fill="#e6efff" stroke="#2f6fd6"/>' + ok(26, 38, 40, 1, "#2f6fd6", "20 N") + ok(26, 54, 60, 1, "#7a4bd1", "30 N")
    s += '<text x="66" y="84" font-size="8.6" text-anchor="middle" fill="#1f8a5a" font-weight="700">R = 50 N, sağa</text>'
    # zıt yön
    s += '<text x="210" y="12" font-size="8.6" text-anchor="middle" font-weight="700">Zıt yön → büyükten küçüğü çıkar</text>'
    s += '<rect x="201" y="38" width="18" height="18" fill="#e6efff" stroke="#2f6fd6"/>' + ok(201, 47, 70, -1, "#c2417a", "40 N") + ok(219, 47, 44, 1, "#2f6fd6", "25 N")
    s += '<text x="210" y="84" font-size="8.6" text-anchor="middle" fill="#1f8a5a" font-weight="700">R = 15 N, sola (büyüğün yönü)</text>'
    # eşit zıt
    s += '<text x="352" y="12" font-size="8.6" text-anchor="middle" font-weight="700">Eşit ve zıt → sıfır</text>'
    s += '<rect x="343" y="38" width="18" height="18" fill="#e6efff" stroke="#2f6fd6"/>' + ok(343, 47, 44, -1, "#c2417a", "30 N") + ok(361, 47, 44, 1, "#2f6fd6", "30 N")
    s += '<text x="352" y="84" font-size="8.6" text-anchor="middle" fill="#1f8a5a" font-weight="700">R = 0 → dengelenmiş</text>'
    return s + '</svg>'

def eseysiz_svg():
    def kare(x, baslik, ic, alt):
        return (f'<g transform="translate({x} 0)"><rect x="2" y="2" width="96" height="104" rx="10" fill="#fff" stroke="#e4b9cf" stroke-width="1.4"/>'
                f'<text x="50" y="16" font-size="9" text-anchor="middle" font-weight="700" fill="#c2417a">{baslik}</text>{ic}'
                f'<text x="50" y="99" font-size="7.4" text-anchor="middle" fill="#4b5565">{alt}</text></g>')
    bol = ('<ellipse cx="30" cy="52" rx="16" ry="13" fill="#bfe3d0" stroke="#1f8a5a"/><circle cx="30" cy="52" r="4" fill="#1f8a5a"/>'
           '<path d="M50 52h8" stroke="#555" stroke-width="1.6"/><path d="M56 48l4 4-4 4" fill="none" stroke="#555" stroke-width="1.6"/>'
           '<circle cx="74" cy="40" r="9" fill="#bfe3d0" stroke="#1f8a5a"/><circle cx="74" cy="40" r="2.6" fill="#1f8a5a"/>'
           '<circle cx="74" cy="66" r="9" fill="#bfe3d0" stroke="#1f8a5a"/><circle cx="74" cy="66" r="2.6" fill="#1f8a5a"/>'
           '<text x="50" y="87" font-size="7.4" text-anchor="middle" fill="#1f2a3a">1 → 2 → 4 → 8</text>')
    tom = ('<ellipse cx="42" cy="54" rx="20" ry="16" fill="#fde7b0" stroke="#c98a00"/><circle cx="66" cy="44" r="8" fill="#fde7b0" stroke="#c98a00"/>'
           '<circle cx="76" cy="30" r="4.5" fill="#fde7b0" stroke="#c98a00"/><text x="70" y="70" font-size="7" fill="#7a5200">tomurcuk</text>')
    vej = ('<ellipse cx="50" cy="60" rx="26" ry="17" fill="#d9b382" stroke="#8a5a2b"/>'
           '<circle cx="38" cy="56" r="2" fill="#8a5a2b"/><circle cx="58" cy="64" r="2" fill="#8a5a2b"/><circle cx="62" cy="52" r="2" fill="#8a5a2b"/>'
           '<path d="M38 54q-4-16 4-24M62 50q4-14 12-18" fill="none" stroke="#1f8a5a" stroke-width="2.4"/>'
           '<path d="M42 30q8-6 10 2q-8 4-10-2zM74 32q8-4 8 4q-8 2-8-4z" fill="#3fb36b"/><text x="50" y="87" font-size="7.4" text-anchor="middle" fill="#1f2a3a">patatesin gözleri</text>')
    reg = ('<g transform="translate(30 54)"><path d="M0-22 6-7 22-7 9 3 14 19 0 9-14 19-9 3-22-7-6-7z" fill="#f4a261" stroke="#b5532b"/></g>'
           '<g transform="translate(76 50)"><path d="M0-6 6-2 4 4-4 4-6-2z" fill="#f4a261" stroke="#b5532b"/><path d="M0-6 2-22-2-22z" fill="#f4a261" stroke="#b5532b"/></g>'
           '<path d="M56 52h8" stroke="#555" stroke-width="1.6"/><text x="50" y="87" font-size="7.4" text-anchor="middle" fill="#1f2a3a">kopan kol → yeni birey</text>')
    return ('<svg class="sv" width="100%" viewBox="0 0 412 108">'
            + kare(0, "Bölünme", bol, "amip, bakteri, öglena") + kare(104, "Tomurcuklanma", tom, "bira mayası, hidra")
            + kare(208, "Vejetatif üreme", vej, "patates, çilek, söğüt") + kare(312, "Rejenerasyon", reg, "deniz yıldızı, planarya")
            + '</svg>')

def cicek_svg():
    L = lambda x1, y1, x2, y2, t, a="start": (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#6b7280" stroke-width=".8"/>'
                                              f'<text x="{x2 + (3 if a == "start" else -3)}" y="{y2 + 3}" font-size="8.2" text-anchor="{a}" fill="#1f2a3a">{t}</text>')
    return ('<svg class="sv" style="width:172mm" viewBox="-70 0 500 190">'
            '<path d="M180 188v-58" stroke="#1f8a5a" stroke-width="5"/>'
            '<path d="M150 128q30 18 60 0" fill="#7ac68f" stroke="#1f8a5a"/>'               # çanak
            '<path d="M152 122q-48-30-34-78q30 20 46 66z" fill="#f7b6cf" stroke="#c2417a"/>'  # taç sol
            '<path d="M208 122q48-30 34-78q-30 20-46 66z" fill="#f7b6cf" stroke="#c2417a"/>'  # taç sağ
            '<ellipse cx="180" cy="114" rx="14" ry="12" fill="#ffe08a" stroke="#c98a00"/>'      # yumurtalık
            '<circle cx="176" cy="114" r="2.6" fill="#fff" stroke="#c98a00"/><circle cx="184" cy="116" r="2.6" fill="#fff" stroke="#c98a00"/>'
            '<path d="M180 102V46" stroke="#e0a800" stroke-width="4"/><ellipse cx="180" cy="42" rx="9" ry="5" fill="#f5c400" stroke="#c98a00"/>'  # dişicik borusu, tepecik
            '<path d="M166 112q-10-30-20-54M194 112q10-30 20-54" stroke="#6b4bd1" stroke-width="2" fill="none"/>'  # sapçık
            '<ellipse cx="145" cy="54" rx="6" ry="9" fill="#a98be8" stroke="#6b4bd1"/><ellipse cx="215" cy="54" rx="6" ry="9" fill="#a98be8" stroke="#6b4bd1"/>'
            '<g fill="#f5c400"><circle cx="160" cy="36" r="1.8"/><circle cx="168" cy="30" r="1.6"/><circle cx="172" cy="38" r="1.6"/></g>'
            + L(180, 40, 240, 16, "TEPECİK (çiçek tozu buraya konar)")
            + L(181, 76, 262, 76, "DİŞİCİK BORUSU")
            + L(192, 116, 262, 116, "YUMURTALIK → meyve olur")
            + L(182, 116, 262, 136, "yumurta hücresi → tohum olur")
            + L(144, 50, 104, 18, "BAŞÇIK (çiçek tozu üretir)", "end")
            + L(156, 86, 96, 74, "SAPÇIK", "end")
            + L(130, 96, 96, 104, "TAÇ YAPRAK (böcekleri çeker)", "end")
            + L(160, 130, 96, 140, "ÇANAK YAPRAK (tomurcuğu korur)", "end")
            + '<text x="96" y="168" font-size="8.4" text-anchor="end" fill="#6b4bd1" font-weight="700">ERKEK ORGAN = başçık + sapçık</text>'
            + '<text x="262" y="164" font-size="8.4" fill="#b08600" font-weight="700">DİŞİ ORGAN = tepecik +</text>'
            + '<text x="262" y="176" font-size="8.4" fill="#b08600" font-weight="700">dişicik borusu + yumurtalık</text>'
            '</svg>')

def bosluklar(pdf):
    """Her sayfanın altındaki boş alanın oranı (0-1)."""
    from PIL import Image
    with tempfile.TemporaryDirectory() as t:
        subprocess.run(["pdftoppm", "-r", "24", "-png", str(pdf), f"{t}/b"], check=True)
        out = []
        for f in sorted(Path(t).glob("b-*.png")):
            im = Image.open(f).convert("L"); w, h = im.size; px = im.load(); son = 0; alt = int(h * .94)
            for y in range(alt):
                if any(px[x, y] < 235 for x in range(0, w, 2)): son = y
            out.append((alt - son) / h)
        return out
