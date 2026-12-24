"""The main page does what a buyer and a recruiter need, and its own tricks work."""
import json
from urllib.parse import parse_qs, urlparse
import pytest
from conftest import WORKER, scroll_through


@pytest.mark.parametrize("path,name", [("/", "Aleksandr Shulgin"), ("/ru/", "Александр Шульгин")])
@pytest.mark.parametrize("width", [390, 1440])
def test_first_screen(open_page, path, name, width):
    pg = open_page(path, width=width, height=844 if width == 390 else 900).page
    assert name in pg.locator("header.top").inner_text()
    for cta in ("hero-send", "hero-tg"):
        box = pg.locator(f'[data-cta="{cta}"]').bounding_box()
        assert box["y"] + box["height"] <= pg.viewport_size["height"], f"{cta} is below the first screen"
    href = pg.locator('[data-cta="hero-tg"]').get_attribute("href")
    assert href.startswith("https://t.me/Aleksandr_NFA") and parse_qs(urlparse(href).query).get("text", [""])[0].strip()


def test_two_readings(open_page):
    pg = open_page("/ru/").page
    desc = pg.locator("#work-qwerty-switcher .cell-desc")
    assert "ghbdtn" in desc.inner_text()
    pg.locator('[data-cta="view-eng"]').first.click()
    assert "CGEventTap" in desc.inner_text() and "ghbdtn" not in desc.inner_text()
    pg.reload(wait_until="networkidle")
    assert "CGEventTap" in desc.inner_text(), "the chosen reading is not remembered"


def test_layout_fix_and_undo(open_page):
    pg = open_page("/ru/").page
    task = pg.locator("#task")
    task.click()
    pg.keyboard.type("ghbdtn, ", delay=15)
    assert task.input_value() == "привет, "
    pg.locator("#task-note button").click()
    assert task.input_value() == "ghbdtn, "
    pg.keyboard.type("нужен сайт на React ", delay=15)
    assert task.input_value().endswith("нужен сайт на React "), "a correct word was changed"


def test_order_from_the_first_screen(open_page):
    """The request goes to a stub: nothing reaches the live Worker."""
    pg = open_page("/ru/").page
    sent = []

    def answer(route):
        sent.append(json.loads(route.request.post_data or "{}"))
        route.fulfill(status=200, headers={"access-control-allow-origin": "*"}, content_type="application/json",
                      body=json.dumps({"ok": True, "id": "T-1", "due": "2027-01-01T10:00:00Z"}))
    pg.route(WORKER, answer)
    pg.locator('[data-cta="hero-send"]').click()
    assert not sent and pg.locator(".composer-msg").inner_text().strip(), "an empty task must be explained, not sent"
    pg.locator("#task").fill("Нужен бот для записи клиентов")
    pg.locator("#reply").fill("@test_user")
    pg.locator('[data-cta="hero-send"]').click()
    pg.locator(".composer-msg.ok", has_text="T-1").wait_for(timeout=5000)
    assert len(sent) == 1 and sent[0]["task"] == "Нужен бот для записи клиентов" and sent[0]["contact"] == "@test_user"


def test_hold_to_flood(open_page):
    pg = open_page("/ru/").page
    btn = pg.locator('[data-cta="flood-hold"]')
    btn.scroll_into_view_if_needed()
    btn.hover()
    pg.mouse.down()
    assert pg.locator("#flood").get_attribute("data-sink") == "true"
    pg.mouse.up()
    assert pg.locator("#flood").get_attribute("data-sink") == "false"


def test_works_come_first(open_page):
    pg = open_page("/").page
    ids = pg.evaluate("() => [...document.querySelectorAll('main > section[id]')].map(s => s.id)")
    assert ids[:2] == ["intro", "works"] and ids[-1] == "contact", ids


def test_retired_work_folded_and_opens(open_page):
    pg = open_page("/").page
    crime = pg.locator("#work-crime")
    assert crime.count() == 1
    assert not crime.is_visible(), "retired work should be folded by default"
    pg.locator('[data-cta="works-more-closed"]').click()
    assert crime.is_visible()


@pytest.mark.parametrize("anchor", ["work-crime", "site-kratno", "math-E1084", "sub-S1", "websites", "quotes", "releases"])
def test_deep_links(open_page, anchor):
    pg = open_page("/").page
    if not pg.locator(f"#{anchor}").count():
        pytest.fail(f"#{anchor} is gone: links from other sites break")
    target = pg.url.split("#")[0] + f"#{anchor}"
    pg.goto("about:blank")  # a fresh visit from another site, not a jump inside the open page
    pg.goto(target, wait_until="networkidle")
    pg.wait_for_timeout(1500)
    top = pg.evaluate("id => { const e = document.getElementById(id); const b = e.getBoundingClientRect(); return e.getClientRects().length ? b.top : null; }", anchor)
    assert top is not None and -10 < top < 700, f"#{anchor} is not on the screen (top={top})"


def test_language_switch(open_page):
    pg = open_page("/").page
    pg.locator('[data-cta="lang-ru"]').first.click()
    pg.wait_for_url("**/ru/**", timeout=10000)
    assert pg.evaluate("document.documentElement.lang") == "ru"
    assert "Делаю" in pg.locator("#intro h1").inner_text()


def test_mobile_menu(open_page):
    pg = open_page("/", width=390).page
    burger = pg.locator('button[aria-controls="site-sheet"]')
    burger.click()
    sheet = pg.locator("#site-sheet")
    sheet.wait_for(state="visible")
    assert sheet.locator("a").count() >= 4
    pg.keyboard.press("Escape")
    sheet.wait_for(state="detached")


def test_nav_works(open_page):
    pg = open_page("/").page
    pg.locator('[data-cta="nav-works"]').first.click()
    pg.wait_for_timeout(1200)
    assert -50 < pg.evaluate("document.getElementById('works').getBoundingClientRect().top") < 300


def test_quotes_are_real_and_linked(open_page):
    pg = open_page("/ru/").page
    scroll_through(pg)
    for cell, words, site in (("site-mechta-tut", "Сто из десяти", "me4tut.ru"), ("site-horsesfarm", "сайт прям крутой", "horsesfarm.ru")):
        c = pg.locator(f"#{cell}")
        assert words in c.inner_text()
        assert any(site in h for h in c.locator("a").evaluate_all("as => as.map(a => a.href)"))


def test_lcp_mobile(open_page):
    """Largest Contentful Paint on a phone-size screen, no throttling: a smoke number, not a lab score."""
    pg = open_page("/ru/", width=390).page
    lcp = pg.evaluate("""() => new Promise(res => { let v = 0;
        new PerformanceObserver(l => { for (const e of l.getEntries()) v = e.startTime; }).observe({type: 'largest-contentful-paint', buffered: true});
        setTimeout(() => res(v), 1500); })""")
    assert 0 < lcp < 2500, f"LCP {lcp:.0f} ms"


def test_headline_is_clean_without_animation(open_page):
    """Page capturers and savers strip animations: the wrong-layout copy of the headline must stay hidden then."""
    pg = open_page("/").page
    pg.add_style_tag(content="*, *::before, *::after { animation: none !important; }")
    assert set(pg.evaluate("[...document.querySelectorAll('.hw')].map(e => getComputedStyle(e, '::after').opacity)")) == {"0"}


def test_home_prices_match_the_order_page(open_page):
    pg = open_page("/hire/?lang=en").page
    cards = pg.locator(".pkg").evaluate_all("es => es.map(e => e.textContent)")
    home = open_page("/").page.locator(".composer-promise").inner_text()
    for name, price in (("Landing Page", "$79"), ("Telegram Bot", "$119")):
        assert price in home
        assert any(name in c and f"from {price}" in c for c in cards), f"{name} is no longer {price} on /hire/"


@pytest.mark.parametrize("width", [390, 1440])
def test_the_coral_key_turns_the_day_off_and_on(open_page, width):
    pg = open_page("/ru/", width=width).page
    key = pg.locator(".scene-key")
    assert key.inner_text() == "Выключить день"
    sky = lambda: pg.evaluate("getComputedStyle(document.querySelector('h1')).color")
    day = sky()
    key.click()
    pg.wait_for_timeout(1800)
    assert key.get_attribute("aria-pressed") == "true" and key.inner_text() == "Включить день"
    assert sky() != day, "the headline must stay readable on the night sky"
    assert pg.evaluate("[...document.querySelectorAll('.scene-night img')].every(i => i.naturalWidth > 0)")
    key.click()
    assert key.get_attribute("aria-pressed") == "false"


def test_typed_letters_fall_as_keycaps(open_page):
    pg = open_page("/ru/", width=1440).page
    pg.wait_for_timeout(3500)
    caps = lambda: pg.evaluate("[...document.querySelectorAll('.falls .fall:not([data-hello])')].map(e => e.textContent).join('')")
    assert pg.evaluate("[...document.querySelectorAll('.falls .fall')].map(e => e.textContent).join('')") == "ПРИВЕТ"
    pg.locator("textarea").first.press_sequentially("бот", delay=40)
    pg.wait_for_timeout(700)
    assert caps() == "БОТ", caps()
    pg.locator("textarea").first.press_sequentially("а" * 60)
    assert pg.locator(".falls .fall").count() <= 26


@pytest.mark.parametrize("width", [390, 1440])
def test_night_shift_ends_inside_the_house(open_page, width):
    pg = open_page("/ru/", width=width).page
    pg.evaluate("window.scrollTo({top: document.querySelector('#night').offsetTop, behavior: 'instant'})")
    pg.wait_for_timeout(1500)
    pg.evaluate("window.scrollBy({top: document.querySelector('#night').offsetHeight - innerHeight, behavior: 'instant'})")
    pg.wait_for_timeout(1500)
    box = pg.locator("#night h2").bounding_box()
    assert box and box["y"] >= 0 and box["y"] + box["height"] <= 900, box
    names = pg.locator("#night li").all_inner_texts()
    assert len(names) == 7, names
    lit = pg.evaluate("""() => { const c = document.querySelector('#night canvas'), x = c.getContext('2d');
        const d = x.getImageData(c.width * 0.2, c.height * 0.2, c.width * 0.6, c.height * 0.6).data; let s = 0;
        for (let i = 0; i < d.length; i += 400) s += d[i]; return s / (d.length / 400); }""")
    assert lit > 25, f"the room is not drawn: {lit}"


def test_night_shift_without_motion_is_one_still_screen(open_page):
    pg = open_page("/ru/", reduced=True).page
    assert pg.evaluate("document.querySelector('#night').offsetHeight / innerHeight") <= 1.3
    assert pg.locator("#night h2").is_visible()
    assert pg.evaluate("[...document.querySelectorAll('video')].every(v => v.paused)")


@pytest.mark.parametrize("path", ["/", "/ru/"])
@pytest.mark.parametrize("width", [320, 360, 390, 430, 540, 820, 1024, 1440])
def test_the_key_label_never_covers_text_or_form(open_page, path, width):
    pg = open_page(path, width=width, height=900, wait="load").page
    label, facts, form = (pg.locator(s).bounding_box() for s in (".scene-key span", ".hero-facts", ".composer"))
    hit = lambda a, b: a["x"] < b["x"] + b["width"] and b["x"] < a["x"] + a["width"] and a["y"] < b["y"] + b["height"] and b["y"] < a["y"] + a["height"]
    assert not hit(label, facts) and not hit(label, form), (label, facts, form)
    assert label["x"] >= 0 and label["x"] + label["width"] <= width
