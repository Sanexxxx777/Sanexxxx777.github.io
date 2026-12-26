"""Share images of the service pages and the story of the site: public/og/<slug>-<lang>.jpg, 1200x630.
Run by hand after a change of a headline (needs playwright + chromium and a served build):
  python3 scripts/og.py http://127.0.0.1:4173
Everything is taken from the built page itself: its headline and its key."""
import io, sys, pathlib, concurrent.futures as cf
from PIL import Image
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip("/")
OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "og"
SLUGS = ["trading-software", "telegram-bots-crm", "ai-code-repair", "websites", "ai-agents", "cases/portfolio"]
CSS = """body{width:1200px;height:630px;overflow:hidden;background:#8fc3ea;position:relative}
.o-h{position:absolute;left:64px;font-size:68px;line-height:1.04;letter-spacing:-.034em;font-weight:640;text-wrap:balance}
.o-n{position:absolute;left:64px;top:52px;font-size:28px;font-weight:560;letter-spacing:-.01em}"""


def one(job):
    slug, lang = job
    with sync_playwright() as pw:
        b = pw.chromium.launch(**({"executable_path": sys.argv[2]} if len(sys.argv) > 2 else {}))
        p = b.new_page(viewport={"width": 1200, "height": 630}, reduced_motion="reduce")
        p.goto(f"{BASE}{'/ru' if lang == 'ru' else ''}/{slug}/?nohit=1", wait_until="networkidle")
        p.add_style_tag(content=CSS)
        p.evaluate("""() => {
          const h = document.querySelector('h1').textContent, cap = document.querySelector('.s-cap .cap'), wide = cap && cap.dataset.wide !== undefined;
          const name = document.documentElement.lang === 'ru' ? 'Александр Шульгин' : 'Aleksandr Shulgin';
          document.body.innerHTML = '<p class="o-n"></p><div class="o-h" role="heading"></div>';
          document.querySelector('.o-n').textContent = name;
          const t = document.querySelector('.o-h'); t.textContent = h;
          if (!cap) {
            t.style.cssText = 'top:104px;width:1072px;font-size:62px';
            document.body.insertAdjacentHTML('beforeend', '<div style="position:absolute;left:64px;right:64px;top:270px;height:420px;border-radius:16px;overflow:hidden"><img src="/cases/portfolio/v1.webp" style="position:absolute;width:100%"><img src="/cases/portfolio/v5.webp" style="position:absolute;width:100%;top:-282px;clip-path:inset(0 0 0 50%)"><i style="position:absolute;left:50%;top:0;bottom:0;width:6px;margin-left:-3px;background:#ff5a43"></i></div><img src="/scene/capc.webp" style="position:absolute;left:540px;top:400px;width:120px;height:112px">');
            return;
          }
          cap.style.position = 'absolute'; cap.style.viewTransitionName = 'none';
          if (wide) { t.style.cssText = 'top:104px;width:1072px'; cap.style.cssText += ';width:900px;left:150px;top:282px'; }
          else { t.style.cssText = 'top:150px;width:620px'; cap.style.cssText += ';width:440px;left:712px;top:44px'; }
          document.body.append(cap);
        }""")
        p.wait_for_function("[...document.images].every(i => i.complete && i.naturalWidth)")
        p.wait_for_timeout(250)
        im = Image.open(io.BytesIO(p.screenshot())).convert("RGB")
        b.close()
    f = OUT / f"{slug.replace('cases/', 'case-')}-{lang}.jpg"
    im.save(f, quality=86, optimize=True, progressive=True)
    return f"{f.name} {im.size} {f.stat().st_size // 1024} KB"


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    with cf.ProcessPoolExecutor(4) as x:
        for r in x.map(one, [(s, l) for s in SLUGS for l in ("en", "ru")]):
            print(r)
