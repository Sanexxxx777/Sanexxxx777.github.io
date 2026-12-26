/* the time key: every next version slides over the previous one; once by itself, then it is in the reader's hand */
(function () {
  var box = document.getElementById("time"), r = box.querySelector("input"), run = 0;
  var f = [].slice.call(box.querySelectorAll(".c-frames img")), edge = box.querySelector(".c-frames i"), b = [].slice.call(box.querySelectorAll(".c-dates button"));
  function show(v) {
    r.value = v;
    var k = Math.floor(v), part = v - k, near = Math.round(v);
    f.forEach(function (im, i) { im.style.setProperty("--cut", (i <= k ? 0 : i === k + 1 ? (1 - part) * 100 : 100) + "%"); });
    edge.style.setProperty("--edge", part > 0.01 ? (1 - part) * 100 + "%" : "-10px");
    b.forEach(function (x, i) { x.setAttribute("aria-pressed", String(i === near)); });
    r.setAttribute("aria-valuetext", b[near].textContent.trim().replace(/\s+/g, " "));
  }
  function go(to, ms) {
    var from = +r.value, t0 = 0, id = ++run;
    requestAnimationFrame(function step(t) {
      if (id !== run) return;
      t0 = t0 || t;
      var p = Math.min(1, (t - t0) / ms), at = from + (to - from) * p, k = Math.floor(at), x = at - k;
      /* the long ride stops at every version: the reader has time to look */
      show(p === 1 ? to : ms > 2000 ? k + (x < 0.45 ? 0 : (x - 0.45) / 0.55) : at);
      if (p < 1) requestAnimationFrame(step);
    });
  }
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  r.addEventListener("pointerdown", function () { run++; });
  r.addEventListener("keydown", function () { run++; });
  r.addEventListener("input", function () { run++; show(+r.value); });
  b.forEach(function (x, i) { x.addEventListener("click", function () { if (still) { run++; show(i); } else go(i, 500); }); });
  if (still) { show(4); return; }
  show(0);
  Promise.all(f.map(function (im) { return im.decode ? im.decode().catch(function () {}) : 0; }))
    .then(function () { setTimeout(function () { if (!run) go(4, 7600); }, 700); });
})();
