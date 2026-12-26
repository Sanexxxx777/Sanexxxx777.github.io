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
    assert not sent and pg.locator("#intro .composer-msg").inner_text().strip(), "an empty task must be explained, not sent"
    pg.locator("#task").fill("Нужен бот для записи клиентов")
    pg.locator("#reply").fill("@test_user")
    pg.locator('[data-cta="hero-send"]').click()
    pg.locator("#intro .composer-msg.ok", has_text="T-1").wait_for(timeout=5000)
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


def test_services_then_works(open_page):
    pg = open_page("/").page
    ids = pg.evaluate("() => [...document.querySelectorAll('main > section[id]')].map(s => s.id)")
    assert ids[:5] == ["intro", "services", "trading", "day", "works"] and ids[-1] == "contact", ids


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
    pg.wait_for_timeout(2200)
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


PACKAGES = {"site": "Landing Page", "bot": "Telegram Bot", "leads": "Workflow Automation", "reports": "Data Scraping", "posts": "Content Factory", "repair": "Vibe Code Rescue"}


@pytest.mark.parametrize("path,width", [("/", 1440), ("/", 390), ("/ru/", 1440), ("/ru/", 390)])
def test_wrong_layout_words_never_touch(open_page, path, width):
    """For the first second the headline is typed in the other layout; Russian letters are wider and once ran into each other."""
    pg = open_page(path, width=width, height=800).page
    gaps = pg.evaluate("""() => { const h = document.querySelector('.hero h1'), w = [...h.querySelectorAll('.hw')], r = document.createRange();
        return w.slice(0, -1).map((e, i) => { const n = w[i + 1].getBoundingClientRect(), b = e.getBoundingClientRect(); if (Math.abs(n.top - b.top) > 4) return 99;
          const s = document.createElement('span'), c = getComputedStyle(e, '::after'); s.textContent = e.dataset.w;
          s.style.cssText = `position:absolute;white-space:nowrap;font-size:${c.fontSize};font-weight:${c.fontWeight};letter-spacing:${c.letterSpacing}`; h.append(s);
          const x = s.getBoundingClientRect().width; s.remove(); return Math.round(n.left - b.left - x) }) }""")
    assert min(gaps) >= 2, gaps


def test_home_prices_match_the_order_page(open_page):
    pg = open_page("/hire/en/").page
    cards = pg.locator(".pkg").evaluate_all("es => es.map(e => e.textContent)")
    home = open_page("/").page
    for key, name in PACKAGES.items():
        price = home.locator(f"#service-{key} .skey-price b").inner_text()
        assert any(name in c and f"from {price}" in c for c in cards), f"{name} is not {price} on /hire/"
    film = open_page("/ru/").page.locator("#service-film .skey-price b").inner_text().replace("\u00a0", " ")
    assert film in open_page("/video/").page.content(), f"the film price {film} is not on /video/"


@pytest.mark.parametrize("path", ["/", "/ru/"])
@pytest.mark.parametrize("width", [390, 1440])
def test_every_service_key_opens(open_page, path, width):
    pg = open_page(path, width=width, reduced=True).page
    ids = pg.locator(".svc-grid .skey").evaluate_all("es => es.map(e => e.id)")
    assert len(ids) == 9
    for one in ids:
        assert pg.locator(f"#{one} img").evaluate("i => i.decode().then(() => i.naturalWidth)") > 0
        pg.locator(f"#{one}").click()
        assert pg.evaluate("document.activeElement.id") == "svc-title"
        box = pg.locator("#svc-title").bounding_box()
        assert 0 <= box["y"] < pg.viewport_size["height"], (one, box)
        assert pg.locator(".svc-text li").count() == 3 and pg.locator(".svc-price").inner_text().strip()
        assert pg.locator(".svc-row .skey").count() == 8
        pg.keyboard.press("Escape")
        assert pg.evaluate("document.activeElement.id") == one, "the focus must return to the key"


def test_service_with_animation_and_deep_link(open_page):
    pg = open_page("/ru/").page
    target = pg.url.split("#")[0] + "#service-leads"
    pg.goto("about:blank")
    pg.goto(target, wait_until="networkidle")
    pg.wait_for_timeout(1500)
    assert 0 <= pg.locator("#svc-title").bounding_box()["y"] < 600, "a link to one service must land on it"
    assert "заявка" in pg.locator("#svc-title").inner_text()
    pg.locator("#service-bot").click()
    pg.locator("#svc-title", has_text="Бот").wait_for(timeout=3000)
    pg.locator('[data-cta="service-all"]').click()
    pg.locator(".svc-grid").wait_for(timeout=3000)


def test_i_want_this_fills_the_form(open_page):
    pg = open_page("/ru/").page
    pg.locator("#service-bot").click()
    pg.locator('[data-cta="service-want-bot"]').click()
    pg.wait_for_timeout(1200)
    text = pg.locator("#task").input_value()
    assert text.startswith("Нужен бот") and pg.locator("#task-end").input_value() == text, "both forms hold the same order"
    assert pg.evaluate("document.activeElement.tagName") == "TEXTAREA"
    pg.keyboard.type("кофейня")
    pg.locator('[data-cta="service-want-bot"]').click()
    assert pg.locator("#task").input_value().endswith("кофейня"), "the visitor's own words were replaced"


def test_order_from_the_end_of_the_page(open_page):
    pg = open_page("/ru/").page
    sent = []

    def answer(route):
        sent.append(json.loads(route.request.post_data or "{}"))
        route.fulfill(status=200, headers={"access-control-allow-origin": "*"}, content_type="application/json",
                      body=json.dumps({"ok": True, "id": "T-2", "due": "2027-01-01T10:00:00Z"}))
    pg.route(WORKER, answer)
    pg.locator("#task").fill("Нужен сайт для кофейни")
    pg.locator('[data-cta="end-send"]').click()
    assert not sent and "куда" in pg.locator("#contact .composer-msg").inner_text(), "the missing contact must be explained"
    pg.locator("#reply-end").fill("@test_user")
    pg.locator('[data-cta="end-send"]').click()
    pg.locator("#contact .composer-msg.ok", has_text="T-2").wait_for(timeout=5000)
    assert len(sent) == 1 and sent[0]["task"] == "Нужен сайт для кофейни"


def test_phone_order_key(open_page):
    pg = open_page("/ru/", width=390).page
    key = pg.locator('[data-cta="phone-order"]')
    assert not key.is_visible(), "the first screen has its own form"
    go = lambda sel: (pg.evaluate("s => document.querySelector(s).scrollIntoView({behavior: 'instant', block: 'start'})", sel), pg.wait_for_timeout(700))
    go("#flagship-trading")
    assert key.is_visible()
    go("#contact")
    assert not key.is_visible()
    wide = open_page("/ru/", width=1440).page
    wide.evaluate("document.querySelector('#works').scrollIntoView({behavior: 'instant'})")
    assert not wide.locator('[data-cta="phone-order"]').is_visible()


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
    word = lambda: pg.evaluate("[...document.querySelectorAll('.falls .fall')].map(e => e.textContent).join('')")
    # it falls in the wrong layout and corrects itself; on a slow line the first word may be gone before the page counts as loaded
    pg.wait_for_function("() => ['GHBDTN', 'ПРИВЕТ'].includes([...document.querySelectorAll('.falls .fall')].map(e => e.textContent).join(''))", timeout=9000)
    pg.wait_for_function("() => [...document.querySelectorAll('.falls .fall')].map(e => e.textContent).join('') === 'ПРИВЕТ'", timeout=9000)
    pg.wait_for_timeout(1500)
    pg.locator(".falls .fall").first.click()          # the first letter stands next to the ghost and must get its own click
    pg.wait_for_timeout(2200)
    assert word() == "HELLO"
    caps = lambda: pg.evaluate("[...document.querySelectorAll('.falls .fall:not([data-hello])')].map(e => e.textContent).join('')")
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
    assert pg.locator("#night .shift-keys .key").count() == 3
    lit = pg.evaluate("""() => { const c = document.querySelector('#night canvas'), x = c.getContext('2d');
        const d = x.getImageData(c.width * 0.2, c.height * 0.2, c.width * 0.6, c.height * 0.6).data; let s = 0;
        for (let i = 0; i < d.length; i += 400) s += d[i]; return s / (d.length / 400); }""")
    assert lit > 25, f"the room is not drawn: {lit}"


@pytest.mark.parametrize("width,reduced", [(390, False), (1440, False), (390, True), (1440, True)])
def test_the_night_can_be_played(open_page, width, reduced):
    pg = open_page("/ru/", width=width, height=844, reduced=reduced).page
    asked = []
    pg.on("request", lambda q: asked.append(q.url) if q.method == "POST" else None)
    pg.evaluate("window.scrollTo({top: document.querySelector('#night').offsetTop, behavior: 'instant'})")
    pg.wait_for_timeout(1200)
    pg.evaluate("window.scrollBy({top: document.querySelector('#night').offsetHeight - innerHeight, behavior: 'instant'})")
    pg.wait_for_timeout(1200)
    for n, words in ((1, "Записал"), (2, "9"), (3, "не знаю")):
        pg.locator(f'[data-cta="night-ask-{n}"]').click()
        pg.locator("#night .bub.it", has_text=words).wait_for(timeout=4000)
        low = pg.locator("#night .shift-real").bounding_box()
        assert low["y"] + low["height"] <= pg.locator(".shift-stage").evaluate("e => e.getBoundingClientRect().bottom") + 1, f"the talk does not fit after question {n}"
    pg.locator('[data-cta="night-morning"]').click()
    pg.wait_for_timeout(1900)
    assert pg.locator("#night .notice li").count() == 3
    assert reduced or pg.locator(".shift-clock").inner_text() == "08:00"
    assert not [u for u in asked if "order-intake" in u], "the game must not send anything"
    pg.locator('[data-cta="night-want"]').click()
    assert pg.locator("#task-end").input_value().startswith("Хочу, чтобы программа отвечала")


def test_night_shift_without_motion_is_one_still_screen(open_page):
    pg = open_page("/ru/", reduced=True).page
    assert pg.evaluate("document.querySelector('#night').offsetHeight / innerHeight") <= 1.3
    assert pg.locator("#night h2").is_visible()
    assert pg.evaluate("[...document.querySelectorAll('video')].every(v => v.paused)")


@pytest.mark.parametrize("path", ["/", "/ru/"])
@pytest.mark.parametrize("width", [320, 360, 390, 430, 540, 820, 1024, 1440])
def test_the_key_label_never_covers_text_or_form(open_page, path, width):
    pg = open_page(path, width=width, height=900, wait="load").page
    label, facts, form = (pg.locator(s).bounding_box() for s in (".scene-key span", ".hero-facts", "#intro .composer"))
    hit = lambda a, b: a["x"] < b["x"] + b["width"] and b["x"] < a["x"] + a["width"] and a["y"] < b["y"] + b["height"] and b["y"] < a["y"] + a["height"]
    assert not hit(label, facts) and not hit(label, form), (label, facts, form)
    assert label["x"] >= 0 and label["x"] + label["width"] <= width


@pytest.mark.parametrize("width", [390, 1440])
def test_the_wallet_scene_shows_one_copied_trade(open_page, width):
    pg = open_page("/ru/", width=width).page
    at = lambda q: (pg.evaluate("q => { const e = document.querySelector('#trading'), r = e.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * q, behavior: 'instant' }); }", q), pg.wait_for_timeout(1800))
    at(0.02)
    assert pg.locator("#trading").get_attribute("data-live") == "true"
    assert pg.locator(".field-line[data-n='1']").evaluate("e => getComputedStyle(e).opacity") == "1"
    at(0.54)
    assert pg.locator(".field-count b").inner_text() == "949"
    at(1)
    box = pg.locator("#field-h").bounding_box()
    assert box and box["y"] >= 0 and box["y"] + box["height"] <= pg.viewport_size["height"], box
    pg.locator('[data-cta="field-press"]').click()
    pg.wait_for_timeout(400)
    assert pg.locator(".field-watch").get_attribute("data-done") == "false"
    pg.wait_for_timeout(1500)
    assert pg.locator(".field-watch b").inner_text() == "1,00"
    pg.locator('[data-cta="want-trading"]').click()
    pg.wait_for_timeout(900)
    assert any("орг" in v or "сдел" in v for v in pg.locator("textarea").evaluate_all("es => es.map(e => e.value)"))


@pytest.mark.parametrize("width", [390, 1440])
def test_the_wallet_scene_without_motion_is_a_picture(open_page, width):
    pg = open_page("/ru/", width=width, reduced=True).page
    pg.evaluate("document.querySelector('#trading').scrollIntoView({behavior: 'instant'})")
    pg.wait_for_timeout(500)
    assert pg.evaluate("document.querySelector('#trading').offsetHeight") <= 1000
    assert pg.locator(".field-still").evaluate("i => i.decode().then(() => i.naturalWidth)") > 0
    assert pg.locator("#field-h").is_visible() and pg.locator('[data-cta="want-trading"]').is_visible()
    assert pg.locator('[data-cta="field-press"]').count() == 0


def test_sites_are_one_list(open_page):
    pg = open_page("/ru/", width=1440).page
    rows = pg.locator(".sites-list li")
    assert rows.count() == 6
    pg.locator("#sites").scroll_into_view_if_needed()
    for i in range(6):
        rows.nth(i).hover()
        pg.wait_for_timeout(120)
        assert rows.nth(i).get_attribute("data-on") == "true"
    assert all(h.startswith("http") for h in pg.locator(".sites-list a").evaluate_all("es => es.map(e => e.getAttribute('href'))"))


@pytest.mark.parametrize("size", [(390, 664), (360, 640), (375, 667), (390, 844), (1440, 900)])
@pytest.mark.parametrize("path", ["/", "/ru/"])
def test_the_wallet_scene_words_keep_clear_of_the_ghosts(open_page, path, size):
    """An iPhone in Safari shows about 390 x 664: the headline once lay across the two ghosts there."""
    w, h = size
    pg = open_page(path, width=w, height=h).page
    pg.evaluate("() => { const e = document.querySelector('#trading'), r = e.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * 0.95, behavior: 'instant' }) }")
    pg.wait_for_function("document.querySelector('#trading').dataset.step === '3'", timeout=15000)
    pg.wait_for_timeout(1500)
    end, ghosts, watch, names = pg.evaluate("""() => { const b = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom] };
        return [b(document.querySelector('.field-end')), [...document.querySelectorAll('.field-ghost img')].map(b), b(document.querySelector('.field-watch')), [...document.querySelectorAll('.field-ghost span')].map(b)] }""")
    cross = lambda a, b: min(a[2], b[2]) - max(a[0], b[0]) > 1 and min(a[3], b[3]) - max(a[1], b[1]) > 1
    assert end[1] >= 0 and end[3] <= h, end
    assert not [g for g in ghosts if cross(end, g)], (end, ghosts)
    assert not [n for n in names if cross(watch, n)], (watch, names)
    assert pg.evaluate("Math.min(...[...document.querySelectorAll('.field-end :is(p, dd, dt), .shift-real')].map(e => parseFloat(getComputedStyle(e).fontSize)))") >= 16


def _day(pg):
    pg.evaluate("document.querySelector('#day .day-foot').scrollIntoView({behavior: 'instant', block: 'center'})")
    pg.locator(".day-deal").nth(5).click()
    return lambda: [e.inner_text() for e in pg.locator(".day-sum dd").all()]


def test_the_day_is_counted_by_the_rules(open_page):
    """Hand count, a copy is 2 % of the leader's deal. Without rules: ETH 300 at 1.001 and 400 at 1.009 * 1.001, sold at 1.021;
    SOL 360 at 1.008 ends at 0.94; BTC 800 at 1.001 and 600 at 0.94 * 1.001 end at 0.88."""
    pg = open_page("/ru/").page
    total = _day(pg)
    eth = 300 * 1.021 / 1.001 + 400 * 1.021 / (1.009 * 1.001) - 700
    sol = 360 * 0.94 / 1.008 - 360
    btc = 800 * 0.88 / 1.001 + 600 * 0.88 / (0.94 * 1.001) - 1400
    free = f"−${abs(eth + sol + btc):.2f}".replace(".", ",")
    assert total() == ["−$20,00", free], (total(), free)
    pg.locator('[data-cta="day-stop"]').nth(1).click()
    wide = total()
    assert wide[0] != "−$20,00" and wide[1] == free, wide
    pg.locator('[data-cta="day-cap"]').first.click()
    assert total()[0] != wide[0], "the limit on a coin changes nothing"
    pg.locator('[data-cta="day-slip"]').nth(1).click()
    pg.locator(".day-deal").nth(2).click()
    assert "Купила SOL" in pg.locator(".day-card").inner_text()
    pg.locator('[data-cta="day-slip"]').first.click()
    assert "Пропустила SOL" in pg.locator(".day-card").inner_text()


def test_the_day_plays_by_itself_and_yields_to_the_reader(open_page):
    pg = open_page("/").page
    pg.evaluate("document.querySelector('.day-board').scrollIntoView({behavior: 'instant', block: 'center'})")
    pg.wait_for_function("document.querySelectorAll('.day-cap.mine[data-on=true]').length === 2", timeout=9000)
    assert pg.locator('.day-cap[data-on="true"]').count() < 14
    pg.locator('[data-cta="day-stop"]').last.click()
    assert pg.locator('.day-cap[data-on="true"]').count() == 14, "a new rule shows the whole day"
    pg.locator('[data-cta="day-again"]').click()
    pg.wait_for_function("document.querySelectorAll('.day-cap.mine[data-on=true]').length === 1", timeout=4000)


def test_the_day_stands_still_without_motion(open_page):
    pg = open_page("/ru/", reduced=True).page
    pg.evaluate("document.querySelector('.day-board').scrollIntoView({behavior: 'instant', block: 'center'})")
    assert pg.locator('.day-cap[data-on="true"]').count() == 14
    assert "Стоп на день" in pg.locator(".day-card").inner_text()


def test_the_day_carries_its_rules_into_the_form(open_page):
    pg = open_page("/ru/").page
    _day(pg)
    pg.locator('[data-cta="day-cap"]').last.click()
    pg.locator('[data-cta="want-day"]').click()
    text = pg.locator("#task").input_value().replace("\u00a0", " ")
    assert "$1 000" in text and "0,5 %" in text and "$20" in text, text


@pytest.mark.parametrize("path", ["/", "/ru/"])
@pytest.mark.parametrize("width,height", [(390, 664), (360, 640)])
def test_the_day_on_a_phone(open_page, path, width, height):
    pg = open_page(path, width=width, height=height).page
    _day(pg)
    wrong = pg.evaluate("""() => {
      const out = [];
      if (document.documentElement.scrollWidth > innerWidth) out.push('the page is wider than the screen');
      for (const e of document.querySelectorAll('.day-cap b')) { const r = document.createRange(); r.selectNodeContents(e); const w = r.getBoundingClientRect(), c = e.parentElement.getBoundingClientRect(); if (w.width > c.width) out.push(e.textContent + ' does not fit its key'); }
      for (const e of document.querySelectorAll('#day button')) if (e.getBoundingClientRect().height < 44) out.push(e.textContent + ' is too low for a finger');
      return out; }""")
    assert not wrong, wrong
    assert pg.locator(".order-key").get_attribute("data-on") == "false", "the floating button covers the message"


@pytest.mark.parametrize("path,word", [("/", "Get in touch"), ("/ru/", "Связаться")])
def test_trading_software_asks_to_talk_and_names_no_price(open_page, path, word):
    """The owner's call: a price ends the talk, a button starts it."""
    pg = open_page(path).page
    li = pg.locator(".svc-grid li", has=pg.locator("#service-trading"))
    assert "$" not in li.inner_text() and "₽" not in li.inner_text()
    btn = pg.locator('[data-cta="service-talk-trading"]')
    assert btn.inner_text() == word
    btn.click()
    assert len(pg.locator("#task").input_value()) > 10
    pg.locator("#service-trading").click()
    one = pg.locator(".svc-one")
    assert "$" not in one.inner_text() and one.locator('[data-cta="service-want-trading"]').inner_text() == word
