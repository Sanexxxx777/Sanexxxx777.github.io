/* Service pages: the loops on the keys and the order form. The request goes where /hire/ and the home page send it
   (Worker order-intake -> the owner's Telegram): limits and answers mirror src/lib/order.ts, change them together. */
(function () {
  var ru = document.documentElement.lang === "ru", still = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData);
  if (!still && window.IntersectionObserver) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (!e.isIntersecting) { v.pause(); return; }
        if (!v.src) v.src = v.dataset.loop;
        v.play().catch(function () {});
      });
    }, { threshold: 0.4 });
    document.querySelectorAll("video[data-loop]").forEach(function (v) {
      v.addEventListener("playing", function () { v.dataset.on = "true"; });
      io.observe(v);
    });
  }

  var form = document.getElementById("order-form");
  if (!form) return;
  var ENDPOINT = "https://order-intake.site-check-worker.workers.dev/order", CONTACT_RE = /^(@[A-Za-z0-9_]{4,32}|[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24})$/;
  var ta = form.elements.task, who = form.elements.contact, hp = form.elements.website, msg = form.querySelector(".msg"), send = form.querySelector("[type=submit]"), tg = form.querySelector("[data-tg]");
  function fresh() { return window.crypto && crypto.randomUUID ? crypto.randomUUID() : "k" + Date.now().toString(36) + Math.random().toString(36).slice(2, 12); }
  var key = fresh();
  function sync() { var t = ta.value.trim().slice(0, 3500); tg.href = "https://t.me/Aleksandr_NFA" + (t ? "?text=" + encodeURIComponent(t.charAt(0) === "@" ? " " + t : t) : ""); }
  function say(r, e, ok) { msg.classList.toggle("ok", !!ok); msg.textContent = ru ? r : e; }
  ta.addEventListener("input", function () { key = fresh(); sync(); });
  who.addEventListener("input", function () { key = fresh(); });
  sync();
  /* every «discuss» button of the page leads into the field, to the end of the prepared words */
  document.querySelectorAll('a[href="#order"]').forEach(function (a) {
    a.addEventListener("click", function () { setTimeout(function () { ta.focus({ preventScroll: true }); ta.setSelectionRange(ta.value.length, ta.value.length); }, 0); });
  });
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (send.disabled) return;
    var task = ta.value.trim(), c = who.value.trim().replace(/^https?:\/\/t\.me\//i, "").replace(/^t\.me\//i, "");
    if (c && c.indexOf("@") === -1) c = "@" + c;
    if (task.length < 10) { say("Опишите задачу хотя бы одной фразой.", "Describe the task in at least one sentence."); ta.focus(); return; }
    if (task.length > 2000) { say("Слишком длинно: до 2000 знаков. Остальное пришлите в Telegram.", "Too long: up to 2000 characters. Send the rest on Telegram."); ta.focus(); return; }
    if (!CONTACT_RE.test(c)) { say("Укажите Telegram в виде @username или почту.", "Enter a Telegram @username or an email."); who.focus(); return; }
    who.value = c; send.disabled = true; say("Отправляю…", "Sending…", true);
    var from = (new URLSearchParams(location.search).get("utm_source") || "").replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 40);
    fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: task, contact: c, lang: ru ? "ru" : "en", key: key, ref: form.dataset.ref + (from ? " · " + from : ""), website: hp.value }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (b) { return { s: r.status, b: b }; }); })
      .then(function (x) {
        send.disabled = false;
        if (x.s === 200 && x.b.id) {
          var when = new Intl.DateTimeFormat(ru ? "ru-RU" : "en-GB", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(x.b.due));
          say("Заявка " + x.b.id + " у меня. Отвечу в " + c + " до " + when + ".", "Request " + x.b.id + " received. I will reply to " + c + " by " + when + ".", true);
          key = fresh(); return;
        }
        if (x.s === 429) return say("Слишком много попыток. Подождите минуту или напишите в Telegram.", "Too many attempts. Wait a minute or write on Telegram.");
        if (x.s === 422) return say("Проверьте текст и контакт: Telegram @username или почта.", "Check the text and the contact: Telegram @username or email.");
        say("Не отправилось. Нажмите «Написать в Telegram»: текст уже там.", "It did not go through. Press “Write on Telegram”: your text is already there.");
      }, function () {
        send.disabled = false;
        say("Нет связи. Нажмите «Написать в Telegram»: текст уже там.", "No connection. Press “Write on Telegram”: your text is already there.");
      });
  });
})();
