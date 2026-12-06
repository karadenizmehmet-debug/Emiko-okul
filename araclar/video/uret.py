"""Ders Rotası 6 · sahne dosyasından MP4 video üretir.
Kullanım: python3 araclar/video/uret.py <ad> [<ad> ...]  →  video/<ad>.mp4 + video/<ad>.jpg (kapak)
Sahneler: araclar/video/sahneler/<ad>.js (motor.html içindeki sahne()/meta() yardımcılarıyla).
Her sahne: animasyon kareleri Playwright ile çekilir, kalan süre son kare dondurularak eklenir (tpad).
Seslendirme varsa (araclar/video/ses/<ad>/: script.json + zamanlar.json + ses.m4a; merakli-baret-ses reposunda üretilir)
her sahnenin süresi kendi anlatımına göre ayarlanır ve ses videoya eklenir.
Gereksinim: playwright, google-chrome, ffmpeg, numpy. Videoya isim/yıl yazılmaz."""
import sys, os, subprocess, pathlib, math, tempfile, json
import numpy as np
from playwright.sync_api import sync_playwright

KOK = pathlib.Path(__file__).resolve().parents[2]
MOTOR = KOK / "araclar/video/motor.html"
CIKIS = KOK / "video"
FPS = 30
SR = 24000
ONCE, SONRA = 0.6, 1.3   # sahne başında sessizlik, anlatım bitince bekleme (sn)
ENC = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p", "-r", str(FPS)]


def ses_yukle(ad):
    d = KOK / "araclar/video/ses" / ad
    if not (d / "zamanlar.json").exists():
        return None
    cum = json.loads((d / "script.json").read_text(encoding="utf-8"))["cumleler"]
    zam = json.loads((d / "zamanlar.json").read_text(encoding="utf-8"))["cumleler"]
    ham = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(d / "ses.m4a"), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    wav = np.frombuffer(ham, dtype=np.float32)
    sahne = {}
    for c, z in zip(cum, zam):
        a = sahne.setdefault(c["sahne"], [z["bas"], z["son"]])
        a[0], a[1] = min(a[0], z["bas"]), max(a[1], z["son"])
    return wav, sahne


def uret(ad):
    CIKIS.mkdir(exist_ok=True)
    ses = ses_yukle(ad)
    iz = []
    tmp = pathlib.Path(tempfile.mkdtemp(prefix=f"v_{ad}_"))
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        pg = b.new_page(viewport={"width": 1280, "height": 720})
        pg.goto(MOTOR.as_uri() + f"?v={ad}")
        pg.wait_for_function("window.HAZIR===true")
        pg.evaluate("document.fonts.ready")
        n = pg.evaluate("S.length")
        parcalar = []
        for i in range(n):
            d = pg.evaluate(f"sure({i})")
            kare = max(1, math.ceil(d["anim"] * FPS))
            if ses:
                bas, son = ses[1][i]
                toplam = max(kare / FPS + 0.8, ONCE + (son - bas) + SONRA)
                bekle = max(0, round(toplam * FPS) - kare)
                d["hold"] = bekle / FPS
                parca = ses[0][int(max(0, bas - 0.03) * SR):int((son + 0.12) * SR)]
                n_top = round((kare + bekle) / FPS * SR)
                dolgu = np.zeros(n_top, dtype=np.float32)
                k = int(ONCE * SR); parca = parca[:n_top - k]
                dolgu[k:k + len(parca)] = parca
                iz.append(dolgu)
            out = tmp / f"s{i:02d}.part.mp4"
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
                                   "-vf", f"tpad=stop_mode=clone:stop={round(d['hold'] * FPS)}", *ENC, str(out)], stdin=subprocess.PIPE)
            for f in range(kare):
                pg.evaluate(f"ciz({i},{f / FPS})")
                ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
            ff.stdin.close()
            if ff.wait() != 0:
                raise SystemExit(f"ffmpeg hata: sahne {i}")
            son = tmp / f"s{i:02d}.mp4"
            out.rename(son)
            parcalar.append(son)
            if i == 0:  # kapak: ilk sahnenin son hâli
                pg.evaluate(f"ciz(0,{d['anim']})")
                pg.screenshot(path=str(CIKIS / f"{ad}.jpg"), type="jpeg", quality=80)
            print(f"  sahne {i + 1}/{n}: {d['anim']:.1f}+{d['hold']:.1f} sn", flush=True)
        b.close()
    liste = tmp / "liste.txt"
    liste.write_text("".join(f"file '{p}'\n" for p in parcalar))
    gecici = CIKIS / f"{ad}.part.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(liste), "-c", "copy",
                    "-movflags", "+faststart", str(gecici)], check=True)
    if ses:
        wavf = tmp / "ses.f32"
        np.concatenate(iz).astype(np.float32).tofile(wavf)
        sesli = CIKIS / f"{ad}.ses.mp4"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(gecici), "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", str(wavf),
                        "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "96k", "-ar", "48000", "-shortest",
                        "-movflags", "+faststart", str(sesli)], check=True)
        gecici.unlink(); gecici = sesli
    gecici.rename(CIKIS / f"{ad}.mp4")
    sure = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(CIKIS / f"{ad}.mp4")],
                                capture_output=True, text=True).stdout)
    print(f"-> video/{ad}.mp4 · {sure:.0f} sn · {os.path.getsize(CIKIS / f'{ad}.mp4') / 1e6:.1f} MB")


if __name__ == "__main__":
    for a in sys.argv[1:]:
        uret(a)
