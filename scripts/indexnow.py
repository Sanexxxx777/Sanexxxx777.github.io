"""Tell Bing, Yandex and the others in IndexNow which pages have changed. Run by hand after a deploy:
  python3 scripts/indexnow.py            all pages of the map with the newest lastmod
  python3 scripts/indexnow.py --dry-run  only show the list
The key is not a secret: it must lie on the site as /<key>.txt and proves that the site is ours."""
import json
import pathlib
import re
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent / "public"
HOST = "shulgin.is-a.dev"
key = next(f.stem for f in ROOT.glob("*.txt") if re.fullmatch(r"[0-9a-f]{32}", f.stem))
urls = re.findall(r"<loc>([^<]+)</loc>\s*<lastmod>([^<]+)", (ROOT / "sitemap.xml").read_text())
last = max(d for _, d in urls)
urls = [u for u, d in urls if d == last]
print(last, len(urls), *urls, sep="\n")
if "--dry-run" not in sys.argv:
    live = urllib.request.urlopen(f"https://{HOST}/{key}.txt", timeout=20).read().decode().strip()
    assert live == key, "the key file is not on the live site yet"
    body = json.dumps({"host": HOST, "key": key, "keyLocation": f"https://{HOST}/{key}.txt", "urlList": urls}).encode()
    for api in ("https://api.indexnow.org/indexnow", "https://yandex.com/indexnow"):
        req = urllib.request.Request(api, body, {"Content-Type": "application/json; charset=utf-8"})
        print(api, urllib.request.urlopen(req, timeout=30).status)
