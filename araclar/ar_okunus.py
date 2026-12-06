"""Arapça otomatik okunuş (dersler/ar/parcalar.js içindeki arOto ile birebir aynı kural) · Mehmet Karadeniz, 2026-2027
İstisnalar parcalar.js içindeki AR_SOZ ve words sözlüklerinden okunur (tek kaynak)."""
import re
from pathlib import Path

H = {"َ": "a", "ِ": "i", "ُ": "u", "ً": "an", "ٍ": "in", "ٌ": "un"}
C = {"ب": "b", "ت": "t", "ث": "s", "ج": "c", "ح": "h", "خ": "h", "د": "d", "ذ": "z", "ر": "r", "ز": "z", "س": "s", "ش": "ş",
     "ص": "s", "ض": "d", "ط": "t", "ظ": "z", "ع": "'", "غ": "ğ", "ف": "f", "ق": "k", "ك": "k", "ل": "l", "م": "m", "ن": "n",
     "ه": "h", "و": "v", "ي": "y", "ء": "'", "أ": "'", "إ": "'", "ؤ": "'", "ئ": "'", "ة": "t", "ى": "", "ا": "", "ٱ": ""}
KALIN = "صضطظقغخحع"
GUNES = "تثدذرزسشصضطظلن"
SHADDA, SUKUN = "ّ", "ْ"


def ar_oto(w):
    U = []
    for ch in w.replace("ـ", ""):
        if (ch in H or ch in (SHADDA, SUKUN)) and U: U[-1]["m"] += ch
        else: U.append({"c": ch, "m": ""})

    def sesli(u, n=None):
        r = u["m"].replace(SHADDA, "").replace(SUKUN, "")
        if not r: return ""
        v, k = H[r[0]], u["c"] in KALIN or (n is not None and n["c"] in "صضطظقغخ")
        return {"a": "a" if k else "e", "u": "u" if k else "ü", "an": "an" if k else "en", "un": "un" if k else "ün"}.get(v, v)

    def taki(j):
        n = U[j + 1] if j + 1 < len(U) else None
        if n and SHADDA in n["m"] and n["c"] in C and n["c"] in GUNES:
            n["m"] = n["m"].replace(SHADDA, "", 1); return "'" + C[n["c"]] + "-"
        return "'l-"

    out, i, prev = "", 0, ""
    if len(U) > 3 and U[0]["c"] in "بفكول" and U[0]["m"] and U[1]["c"] == "ا" and not U[1]["m"] and U[2]["c"] == "ل":
        out = C[U[0]["c"]] + sesli(U[0]); t = taki(2); out += "'l-" if t.startswith("'l") else t; i = 3
    elif len(U) > 2 and U[0]["c"] in ("ا", "ٱ") and not U[0]["m"] and U[1]["c"] == "ل":
        t = taki(1); out = "el-" if t.startswith("'l") else "e" + t[1:]; i = 2
    while i < len(U):
        u = U[i]; m = u["m"]; bas = out == "" or out.endswith("-"); i += 1
        if not m and u["c"] in ("ا", "ى"):
            if prev == "a": out = re.sub(r"[ae]$", "â", out); prev = "â"
            continue
        if not m and u["c"] == "ي" and prev == "i": out = re.sub(r"i$", "î", out); prev = "î"; continue
        if not m and u["c"] == "و" and prev == "u": out = re.sub(r"[uü]$", "û", out); prev = "û"; continue
        if u["c"] == "ة" and not m: continue
        if u["c"] == "آ": out += ("" if bas else "'") + "â"; prev = "â"; continue
        c = C.get(u["c"])
        if c is None: continue
        if c == "'" and bas: c = ""
        if SHADDA in m: c += c
        v = sesli(u, U[i] if i < len(U) else None); out += c + v
        prev = "a" if v in ("a", "e") else "u" if v in ("u", "ü") else "i" if v == "i" else ""
    return out


def _sozluk():
    js = (Path(__file__).resolve().parent.parent / "dersler" / "ar" / "parcalar.js").read_text(encoding="utf-8")
    soz = {}
    for blok in re.findall(r"(?:const AR_SOZ=|const words = )\{(.*?)\}", js, re.S):
        soz.update(re.findall(r'"([\u0600-\u06FF]+)":"([^"]+)"', blok))
    return soz

SOZ = _sozluk()


def okunus(s):
    temiz = re.sub(r"\s+", " ", re.sub(r"[.؟،؛:!?]", " ", str(s))).strip()
    return " ".join(SOZ.get(w) or ar_oto(w) for w in temiz.split(" ") if w)
