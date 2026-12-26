/* The two inline scripts every one-language page carries (language = address).
   Used by static-lang.mjs and service-pages.mjs, so the rule lives in one place.

   hop(): one jump to the other language's address, before the page is drawn.
   - an old ?lang=ru|en link always wins
   - from the BARE address only (the one people pass around): the stored choice (localStorage.lang,
     shared with the home page), or else the browser's language
   - a reader who came from another page of this site keeps the language of that page;
     from the other version of this very page he has just switched, so he stays
   - never for robots: Googlebot renders pages with an English browser, so a hop would hide the
     Russian page from Google. __langHop keeps the counter from logging the page being left. */
export const BOTS = "bot|crawl|spider|slurp|lighthouse|inspectiontool|renderresources";

export function hop({ ru, en, bare, lang }) {
  return `<script>
(function(){try{
  var A={ru:"${ru}",en:"${en}"},me="${lang}",q=new URLSearchParams(location.search),want=q.get("lang"),r=null;
  q.delete("lang");
  if(!A[want]){
    if(me!=="${bare}"||navigator.webdriver||/${BOTS}/i.test(navigator.userAgent))return;
    try{r=new URL(document.referrer)}catch(e){}
    if(r&&r.origin===location.origin&&r.pathname===A[me==="ru"?"en":"ru"])return;
    if(r&&r.origin===location.origin)want=/\\/en(\\/|$)/.test(r.pathname)?"en":me;
    else want=localStorage.getItem("lang")||((navigator.language||"").toLowerCase().indexOf("ru")===0?"ru":"en");
  }
  if(want===me||!A[want])return;
  var s=q.toString();window.__langHop=1;
  location.replace(A[want]+(s?"?"+s:"")+location.hash);
}catch(e){}})();
</script>`;
}

/* RU/EN are links: a plain click keeps the query and the hash and remembers the choice */
export const SWITCH = `<script>
(function () {
  document.querySelectorAll(".brand-bar__lang a[lang]").forEach(function (a) {
    a.addEventListener("click", function (ev) {
      if (ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      try { localStorage.setItem("lang", a.lang); } catch (e) { /* private mode: not remembered */ }
      var q = new URLSearchParams(location.search), s;
      q.delete("lang");
      s = q.toString();
      ev.preventDefault();
      location.assign(a.getAttribute("href") + (s ? "?" + s : "") + location.hash);
    });
  });
})();
</script>`;

/* the visit counter of the static pages; ?nohit=1 is read by the server */
export const COUNTER = `<script>
(function(){try{if(window.__langHop)return;
  var E='https://backend-test.45-82-95-142.nip.io:8443/hit';
  var l=(localStorage.getItem('lang')||navigator.language||'').slice(0,5);
  var r='';try{r=document.referrer?new URL(document.referrer).host:''}catch(e){}
  var q=location.search.replace(/^\\?/,'');
  var base='p='+encodeURIComponent(location.pathname)+'&l='+encodeURIComponent(l)+'&r='+encodeURIComponent(r)+'&q='+encodeURIComponent(q);
  navigator.sendBeacon(E+'?'+base);
  var md=0;addEventListener('scroll',function(){var h=document.documentElement.scrollHeight-innerHeight;var d=h>0?Math.round(scrollY/h*100):100;if(d>md)md=d;},{passive:true});
  addEventListener('pagehide',function(){navigator.sendBeacon(E+'?e=depth&d='+md+'&'+base);});
  document.addEventListener('click',function(ev){var el=ev.target&&ev.target.closest?ev.target.closest('[data-cta]'):null;if(el){navigator.sendBeacon(E+'?e=cta&d='+encodeURIComponent(el.getAttribute('data-cta'))+'&'+base);}});
}catch(e){}})();
</script>`;

export const langLinks = ({ ru, en, lang }) =>
  lang === "ru"
    ? `<a href="${ru}" aria-current="page">RU</a><a href="${en}" lang="en" hreflang="en" data-cta="lang-en">EN</a>`
    : `<a href="${ru}" lang="ru" hreflang="ru" data-cta="lang-ru">RU</a><a href="${en}" aria-current="page">EN</a>`;

/* a short word does not hang at the end of a Russian line */
export const glue = (s) => { for (let i = 0; i < 2; i++) s = s.replace(/(^|[\s(«])([А-Яа-яёЁ]{1,2}) (?=\S)/g, "$1$2\u00a0"); return s; };
