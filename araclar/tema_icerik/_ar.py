"""Arapça kara tahta notları için ortak yardımcılar · Mehmet Karadeniz, 2026-2027"""
from hap_pdf import FONT
from ar_okunus import okunus

EK_CSS = """
@font-face{font-family:"NA";font-weight:400;src:url("%(f)s/noto-naskh-arabic-arabic-400-normal.woff2")}
@font-face{font-family:"NA";font-weight:700;src:url("%(f)s/noto-naskh-arabic-arabic-700-normal.woff2")}
.ab{font-family:NA,"DejaVu Sans",serif;direction:rtl;unicode-bidi:isolate;font-size:1.42em;line-height:1.35;color:#f7d95e;font-weight:700}
.ar-pron{font-size:.86em;color:#cfd8cf}
td .ab,li .ab,p .ab{white-space:nowrap}
.kart li{font-size:calc(10.2pt * var(--o,1));line-height:1.25}
.kart p{font-size:calc(10.2pt * var(--o,1));line-height:1.3;margin:.6mm 0}
table{font-size:calc(10pt * var(--o,1))}
td:first-child{color:#f5f2e7;white-space:normal}
td.tr{color:#9be39b;white-space:normal}
.kural{font-family:KL,PH,sans-serif;font-weight:700;font-size:calc(11pt * var(--o,1));text-align:center;color:#f5f2e7;line-height:1.35}
.kural .ab{font-size:1.25em}
.sert{display:flex;flex-direction:column;justify-content:center}
.sert>div{font-size:calc(10.4pt * var(--o,1));line-height:1.35}
""" % {"f": FONT.as_uri()}


def ar(s):
    return f'<span class="ab">{s}</span> <span class="ar-pron">({okunus(s)})</span>'


def kural(metin):
    return f'<div class="kural">{metin}</div>'
