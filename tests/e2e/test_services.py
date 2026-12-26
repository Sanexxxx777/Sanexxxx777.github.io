"""The service pages (scripts/service-pages.mjs), the story of the site and «language = address» on every bilingual page."""
import json
import re
import pytest
from conftest import BASE, SERVICES, WORKER, url
from test_hire_form import mock

BOTH = [("/hire/", "/hire/en/"), ("/cv/", "/cv/en/"), ("/video/", "/video/en/"), ("/ru/proof/", "/proof/"),
        ("/ru/cases/portfolio/", "/cases/portfolio/")] + [(f"/ru/{s}/", f"/{s}/") for s in SERVICES]
CYR = re.compile("[А-Яа-яЁё]")


@pytest.fixture
def person(browser):
    """A browser that does not say it is driven by a test: only then may a page send the visitor to another address."""
    ctxs = []

    def _open(path, locale, ua=None, referer=None, stored=None):
        ctx = browser.new_context(locale=locale, **({"user_agent": ua} if ua else {}))
        ctxs.append(ctx)
        ctx.add_init_script("Object.defineProperty(navigator, 'webdriver', {get: () => false})")
        if stored:
            ctx.add_init_script(f"localStorage.setItem('lang', '{stored}')")
        pg = ctx.new_page()
        path, _, anchor = path.partition("#")
        pg.goto(url(path) + (f"#{anchor}" if anchor else ""), wait_until="load", referer=referer)
        pg.wait_for_timeout(400)
        return pg.evaluate("location.pathname + location.hash"), pg.evaluate("document.documentElement.lang")

    yield _open
    for c in ctxs:
        c.close()


@pytest.mark.parametrize("bare", ["/hire/", "/cv/", "/video/"])
def test_a_visitor_gets_his_language(person, bare):
    en = bare + "en/"
    assert person(bare, "ru-RU") == (bare, "ru")
    assert person(bare, "en-US") == (en, "en")
    assert person(bare, "en-US", stored="ru") == (bare, "ru"), "the choice he made before wins"
    assert person(en, "ru-RU") == (en, "en"), "an address with a language in it is never changed"
    assert person(bare, "ru-RU", stored="ru") == (bare, "ru")


def test_old_language_links_still_work(person):
    assert person("/hire/?lang=en#brief", "ru-RU") == ("/hire/en/#brief", "en")
    assert person("/cv/en/?lang=ru", "en-US") == ("/cv/", "ru")
    assert person("/proof/?lang=ru", "en-US") == ("/ru/proof/", "ru")


def test_the_switch_really_switches(browser):
    ctx = browser.new_context(locale="en-US")
    ctx.add_init_script("Object.defineProperty(navigator, 'webdriver', {get: () => false})")
    pg = ctx.new_page()
    pg.goto(url("/hire/en/"), wait_until="load")
    for ru, en in BOTH:
        pg.evaluate("localStorage.setItem('lang', 'en')")
        pg.goto(url(en), wait_until="load")
        for lang, to in (("ru", ru), ("en", en), ("ru", ru)):
            pg.locator(f".brand-bar__lang a[lang={lang}]").click()
            pg.wait_for_timeout(500)
            assert pg.evaluate("location.pathname") == to, f"{en}: pressed {lang}"
    ctx.close()


def test_robots_are_never_sent_away(person):
    ua = "Mozilla/5.0 (Linux; Android 6.0.1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
    for bare in ("/hire/", "/cv/", "/video/"):
        assert person(bare, "en-US", ua=ua) == (bare, "ru")
    assert person("/", "ru-RU", ua=ua) == ("/", "en")


@pytest.mark.parametrize("ru,en", BOTH)
def test_two_addresses_two_languages(browser, ru, en):
    ctx = browser.new_context()
    html = {p: ctx.request.get(BASE + p).text() for p in (ru, en)}
    ctx.close()
    for p, lang in ((ru, "ru"), (en, "en")):
        h = html[p]
        assert f'<html lang="{lang}">' in h, p
        assert f'<link rel="canonical" href="https://shulgin.is-a.dev{p}"' in h, f"{p}: canonical"
        for l, to in (("ru", ru), ("en", en)):
            assert f'hreflang="{l}" href="https://shulgin.is-a.dev{to}"' in h, f"{p}: hreflang {l}"
        assert not re.search(r"\sdata-(ru|en)[\s>]", h), f"{p} carries both languages"
        for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
            json.loads(block)
    body = re.sub(r"<script.*?</script>|<style.*?</style>|<!--.*?-->|<[^>]+>", " ", html[en], flags=re.S)
    assert not CYR.search(body), f"{en}: Russian text on the English page"


@pytest.mark.parametrize("slug", SERVICES)
def test_service_page_takes_an_order(open_page, slug):
    pg = open_page(f"/ru/{slug}/", width=390, touch=True).page
    sent = []
    mock(pg, 200, {"id": "A-2612-TEST1", "due": "2026-12-27T09:00:00.000Z"}, sink=sent)
    pg.locator(".s-hero a[href='#order']").click()
    pg.wait_for_function("document.activeElement && document.activeElement.id === 'task'")
    msg = pg.locator("#order-form .msg")
    pg.locator("#order-form [type=submit]").click()
    assert "@username" in msg.inner_text(), "no contact yet"
    assert not sent
    pg.fill("#task", "Нужна помощь с проектом, подробности расскажу")
    pg.fill("#who", "https://t.me/some_client")
    pg.locator("#order-form [type=submit]").click()
    pg.wait_for_function("document.querySelector('#order-form .msg').textContent.includes('A-2612-TEST1')")
    assert "@some_client" in msg.inner_text()
    p = sent[0]
    assert p["contact"] == "@some_client" and p["lang"] == "ru" and p["website"] == "" and p["ref"] == slug and len(p["key"]) >= 8
    pg.unroute(WORKER)
    mock(pg, 502, {"error": "not_delivered"})
    pg.locator("#order-form [type=submit]").click()
    pg.wait_for_function("document.querySelector('#order-form .msg').textContent.includes('Telegram')")
    assert "text=" in pg.locator("#order-form [data-tg]").get_attribute("href"), "the fallback carries the typed text"


@pytest.mark.parametrize("path", ["/", "/ru/"])
def test_a_key_leads_to_its_page(open_page, path):
    pg = open_page(path).page
    for svc, slug in (("site", "websites"), ("leads", "telegram-bots-crm"), ("trading", "trading-software"), ("repair", "ai-code-repair"), ("reports", "ai-agents")):
        pg.goto(url(path) + f"#service-{svc}", wait_until="load")
        pg.reload()
        pg.locator(f"[data-cta='service-page-{svc}']").wait_for()
        assert pg.locator(f"[data-cta='service-page-{svc}']").get_attribute("href") == (f"/ru/{slug}/" if path == "/ru/" else f"/{slug}/")
    pg.locator("[data-cta='service-page-reports']").click()
    pg.wait_for_url("**/ai-agents/")
    assert pg.locator("h1").is_visible()


def test_trading_page_names_no_price_and_no_promise(open_page):
    for path in ("/trading-software/", "/ru/trading-software/"):
        t = open_page(path).page.evaluate("document.querySelector('main').textContent")
        assert not re.search(r"\$\s?\d|\d\s?₽", t), f"{path} names a price"
        assert not re.search(r"Hyperliquid|Kalshi|Polymarket|Binance|Bybit", t, re.I), f"{path} names a venue"


def test_story_slider(open_page):
    pg = open_page("/ru/cases/portfolio/", width=1440).page
    r = pg.locator("#time input")
    pg.wait_for_function("document.querySelector('#time input').value === '4'", timeout=15000)   # the ride by itself
    assert pg.locator("#time button[aria-pressed=true]").inner_text().startswith("25 декабря")
    r.focus()
    pg.keyboard.press("Home")
    assert pg.locator("#time button[aria-pressed=true]").inner_text().startswith("7 мая")
    pg.locator("#time button").nth(2).click()
    pg.wait_for_function("document.querySelector('#time input').value === '2'")
    still = open_page("/ru/cases/portfolio/", width=390, reduced=True).page
    assert still.locator("#time input").input_value() == "4", "no ride without motion"


def test_page_styles_survive_the_language_split(open_page):
    """The split once dropped bare spans, and the promises on the order page ran into one sentence."""
    for path in ("/hire/", "/hire/en/"):
        tops = open_page(path, width=390).page.evaluate("[...document.querySelectorAll('.facts span')].map(e => Math.round(e.getBoundingClientRect().top))")
        assert len(set(tops)) == 3, (path, tops)
    assert open_page("/cv/", width=390).page.locator(".contacts span").count() >= 4


def test_story_shows_its_own_language(open_page):
    for path, sign in (("/cases/portfolio/", True), ("/ru/cases/portfolio/", False)):
        names = open_page(path, width=1440).page.evaluate("[...document.querySelectorAll('.c-frames img')].map(i => i.src.split('/').pop())")
        assert len(names) == 5 and all(("-en" in n) == sign for n in names[1:]), names
