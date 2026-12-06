"""Ders Rotası 6 · sahne dosyasından MP4 video üretir.
Kullanım: python3 araclar/video/uret.py <ad> [<ad> ...]  →  video/<ad>.mp4 + video/<ad>.jpg (kapak)
Sahneler: araclar/video/sahneler/<ad>.js (motor.html içindeki sahne()/meta() yardımcılarıyla).
Her sahne: animasyon kareleri Playwright ile çekilir, kalan süre son kare dondurularak eklenir (tpad).
Gereksinim: playwright, google-chrome, ffmpeg. Videoya isim/yıl yazılmaz."""
import sys, os, subprocess, pathlib, math, tempfile
from playwright.sync_api import sync_playwright

KOK = pathlib.Path(__file__).resolve().parents[2]
MOTOR = KOK / "araclar/video/motor.html"
CIKIS = KOK / "video"
FPS = 30
ENC = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p", "-r", str(FPS)]


def uret(ad):
    CIKIS.mkdir(exist_ok=True)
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
            out = tmp / f"s{i:02d}.part.mp4"
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
                                   "-vf", f"tpad=stop_mode=clone:stop_duration={d['hold']:.2f}", *ENC, str(out)], stdin=subprocess.PIPE)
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
    gecici.rename(CIKIS / f"{ad}.mp4")
    sure = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(CIKIS / f"{ad}.mp4")],
                                capture_output=True, text=True).stdout)
    print(f"-> video/{ad}.mp4 · {sure:.0f} sn · {os.path.getsize(CIKIS / f'{ad}.mp4') / 1e6:.1f} MB")


if __name__ == "__main__":
    for a in sys.argv[1:]:
        uret(a)
