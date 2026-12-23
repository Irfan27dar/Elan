"""Élan website media: hero loops (desktop + mobile), service card loops, graded stills -> public/media.
Run: ../uplux-photo-enhance/.venv/bin/python media/build.py [hero|loops|stills|all]"""
import os, sys, glob, subprocess, numpy as np, cv2
from PIL import Image, ImageOps
FF = "/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg"; FP = "/opt/homebrew/opt/ffmpeg-full/bin/ffprobe"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f"{ROOT}/public/media"
EF = "/Users/mac/Documents/Projects/round media/Elan Founder"; R = f"{EF}/Brand/Elan design images (from 2D-3D PDF)/images interior"
HR = f"{ROOT}/../content-planning/elan-tiles/hair-reels/src"; PAST = f"{EF}/Past data"; FPS = 24
def render(n): return glob.glob(f"{R}/{n:02d} *")[0]

def grade(a):
    """Editorial warm grade: bright, low shadow, cream highlights, soft contrast. a float 0..1"""
    a = 0.035 + a * 0.955
    a = a + 0.06 * a * (1 - a) * (a - 0.35)                       # gentle highlight roll, no crushed shadows
    a[..., 0] *= 1.025; a[..., 1] *= 1.005; a[..., 2] *= 0.955
    g = a.mean(-1, keepdims=True); a = g + (a - g) * 0.9
    return a.clip(0, 1)
def g8(img): return (grade(np.asarray(img, np.float32) / 255) * 255).round().astype(np.uint8)

def crop_to(im, ar, cx=.5, cy=.5):
    w, h = im.size
    if w / h > ar: nw = round(h * ar); x = round((w - nw) * cx); return im.crop((x, 0, x + nw, h))
    nh = round(w / ar); y = round((h - nh) * cy); return im.crop((0, y, w, y + nh))
def save(img, name, width):
    if img.width > width: img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    p = f"{OUT}/img/{name}.webp"; img.save(p, "WEBP", quality=84, method=6); return p

# ---------- video ----------
def clip_frames(path, start, dur, W, H, cx=.5, cy=.5, slow=1.5):
    w, h = map(int, subprocess.check_output([FP, "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                                             "-of", "csv=p=0", path]).decode().split(",")[:2])
    raw = subprocess.run([FF, "-v", "error", "-ss", str(start), "-t", str(dur / slow + .3), "-i", path, "-vf",
        f"setpts={slow}*PTS,fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,"
        f"crop={W}:{H}:(iw-{W})*{cx}:(ih-{H})*{cy}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
    f = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3); n = round(dur * FPS)
    return f[:n] if len(f) >= n else np.concatenate([f, np.repeat(f[-1:], n - len(f), 0)])
_rc = {}
def render_frames(n, dur, W, H, z0, z1, cx=.5, cy=.55, dx=0.):
    key = (n, W, H, cx, cy)
    if key not in _rc:
        im = crop_to(Image.open(render(n)).convert("RGB"), W / H, cx, cy); s = min(1, (W * 1.25) / im.width)
        _rc[key] = np.asarray(im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS))
    src = _rc[key]; sh, sw = src.shape[:2]; N = round(dur * FPS); out = np.empty((N, H, W, 3), np.uint8)
    for i in range(N):
        t = i / max(N - 1, 1); z = z0 + (z1 - z0) * t; cw, ch = sw / z, sh / z
        x = min(max((sw - cw) / 2 + dx * sw * (t - .5), 0), sw - cw); y = (sh - ch) / 2
        M = np.float32([[W / cw, 0, -x * W / cw], [0, H / ch, -y * H / ch]])           # subpixel, no stepping
        out[i] = cv2.warpAffine(src, M, (W, H), flags=cv2.INTER_AREA if cw > W else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
    return out
def encode(shots, make, W, H, d, ov, path, crf=23):
    nd, nov = round(d * FPS), round(ov * FPS); step = nd - nov
    enc = subprocess.Popen([FF, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", path], stdin=subprocess.PIPE)
    last = make(shots[-1]); tail = last[step:]; poster = None
    for k, s in enumerate(shots):
        cur = last if k == len(shots) - 1 else make(s)
        for i in range(step):
            f = cur[i].astype(np.float32)
            if i < nov:
                w = i / nov; w = w * w * (3 - 2 * w); f = f * w + tail[i].astype(np.float32) * (1 - w)
            f = (grade(f / 255) * 255).round().astype(np.uint8)
            if poster is None and i == nov: poster = f
            enc.stdin.write(f.tobytes())
        tail = cur[step:]
    enc.stdin.close(); enc.wait()
    Image.fromarray(poster).save(path.replace(".mp4", ".jpg"), quality=82); print(path, flush=True)

HERO = [("r", 4, 1.0, 1.08, .5, .55, 0), ("c", f"{HR}/r_wavybrun.mp4", 1.0, .5, .35), ("r", 11, 1.07, 1.0, .5, .55, .02),
        ("c", f"{HR}/r_silky.mov", .4, .5, .42), ("r", 8, 1.0, 1.07, .5, .55, 0), ("c", f"{PAST}/02/IMG_1920.mov", 2.0, .5, .3),
        ("r", 13, 1.07, 1.0, .5, .55, -.02), ("c", f"{HR}/r_curlbright.mov", 2.0, .5, .5)]
def hero():
    for tag, W, H in (("desktop", 1920, 1080), ("mobile", 1080, 1920)):
        def make(s, W=W, H=H):
            if s[0] == "c": return clip_frames(s[1], s[2], 3.2, W, H, s[3], s[4])
            return render_frames(s[1], 3.2, W, H, s[2], s[3], s[4], s[5], s[6])
        encode(HERO, make, W, H, 3.2, .8, f"{OUT}/video/hero-{tag}.mp4", 24 if tag == "desktop" else 25)
LOOPS = {"hair": ("c", f"{HR}/x_braidcomb.mov", 3.0, .5, .4), "waves": ("c", f"{HR}/r_wavybrun.mp4", .5, .5, .4),
         "makeup": ("c", f"{PAST}/02/IMG_1920.mov", 1.0, .5, .3), "lashes": ("c", f"{PAST}/05/IMG_2735.mov", 1.0, .5, .4),
         "nails": ("r", 8, 1.0, 1.1, .5, .6, 0), "space": ("r", 11, 1.08, 1.0, .5, .55, .03)}
def loops():
    W, H = 720, 1080
    for k, s in LOOPS.items():
        def make(x, W=W, H=H):
            if x[0] == "c": return clip_frames(x[1], x[2], 5.0, W, H, x[3], x[4])
            return render_frames(x[1], 5.0, W, H, x[2], x[3], x[4], x[5], x[6])
        encode([s, s], make, W, H, 5.0, 1.0, f"{OUT}/video/loop-{k}.mp4", 26)

WORKVID = {"smoky": ("c", f"{PAST}/04/IMG_2569.mov", .3, .5, .45), "wing": ("c", f"{PAST}/05/IMG_2736.mov", .5, .5, .45)}
def workvids():
    W, H = 720, 900
    for k, s in WORKVID.items():
        encode([s, s], lambda x: clip_frames(x[1], x[2], 5.0, W, H, x[3], x[4]), W, H, 5.0, 1.0, f"{OUT}/video/work-{k}.mp4", 26)

def story():
    """VIP room loop that stood in beside the founder quote while her photo was off the site (18 Dec).
    Unused: Founder.tsx became a headshot + summary on 21 Dec and shows img/founder.webp again since 23 Dec (Founder Reels 000A4596.JPG, light grade, 1600 wide)."""
    W, H = 1080, 1350; tmp = "/tmp/elan_story.mp4"
    subprocess.run([FF, "-v", "error", "-y", "-i", f"{EF}/salon shot.mp4", "-vf", "crop=1080:1350:0:480,setpts=2.3*PTS,minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1",
                    "-c:v", "libx264", "-crf", "12", "-an", tmp], check=True)
    f = clip_frames(tmp, 0, 9.2, W, H, slow=1); N = 16 * FPS; out = f"{OUT}/video/story-room.mp4"
    enc = subprocess.Popen([FF, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264",
        "-preset", "slow", "-crf", "25", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", out], stdin=subprocess.PIPE)
    for i in range(N):                                                        # glide in, ease, glide back: no seam, no ghosting
        p = (1 - np.cos(2 * np.pi * i / N)) / 2 * (len(f) - 1); k = int(p); w = p - k
        x = f[k] * (1 - w) + f[min(k + 1, len(f) - 1)] * w; x = (grade(x / 255) * 255).round().astype(np.uint8)
        if i == 0: Image.fromarray(x).save(out.replace(".mp4", ".jpg"), quality=82)
        enc.stdin.write(x.tobytes())
    enc.stdin.close(); enc.wait(); os.remove(tmp)

# ---------- stills ----------
SPACE = [(4, "Reception"), (5, "The display wall"), (6, "Hair wash lounge"), (8, "Pedicure lounge"), (9, "The styling floor"),
         (11, "VIP suite"), (12, "VIP vanity"), (13, "Café bar"), (7, "Wash room")]
WORK = [f"{PAST}/01/Facetune_05-01-2024-23-33-59.jpeg", f"{PAST}/03/IMG_2298.jpeg", f"{PAST}/02/IMG_2029.jpeg",
        f"{PAST}/04/IMG_2628.jpeg", f"{PAST}/06/IMG_3216.jpeg", f"{PAST}/08/IMG_3674.jpeg",
        f"{PAST}/05/IMG_2942.jpeg"]
def stills():
    for i, (n, _) in enumerate(SPACE):
        im = Image.open(render(n)).convert("RGB")
        save(Image.fromarray(g8(crop_to(im, 4 / 5, .5, .55))), f"space-{i+1:02d}", 1600)
        save(Image.fromarray(g8(crop_to(im, 16 / 9, .5, .55))), f"space-wide-{i+1:02d}", 2400)
    for i, f in enumerate(WORK):
        im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
        save(Image.fromarray(g8(crop_to(im, 4 / 5, .5, .3))), f"work-{i+1:02d}", 1200)
    for i, f in enumerate(sorted(glob.glob(f"{EF}/New Edits/Dress rental/High-res 2160x2700/*.jpg"))[:6]):
        save(Image.open(f).convert("RGB"), f"look-{i+1:02d}", 1000)
    for i, f in enumerate(sorted(glob.glob(f"{ROOT}/../content-planning/grids/elan/*.jpg"))):
        if i + 1 in (6, 19, 25): continue   # her face
        save(Image.open(f).convert("RGB"), f"ig-{i+1:02d}", 640)
    print("stills done")
if __name__ == "__main__":
    w = sys.argv[1] if len(sys.argv) > 1 else "all"
    if w in ("stills", "all"): stills()
    if w in ("story", "all"): story()
    if w in ("loops", "all"): loops()
    if w in ("hero", "all"): hero()
    if w in ("work", "all"): workvids()
# See-more card background: glitter eye close-up, frame at 1.8 s of Past data/06/IMG_2976.mov, crop 4:5 at cy .75 -> img/work-more.webp
