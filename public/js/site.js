// thiradesk.com: the language, the menu on phones, FAQ accordions, and the contact form.
// The form posts to the Thiradesk app (app.thiradesk.com/api/lead), which keeps the message,
// emails it to info@thiradesk.com and alerts the team. Without JavaScript the same form still
// works: the app answers with a redirect to /thanks/ (/el/thanks/) or back to the form with ?error=...
(function () {
  'use strict';
  var opened = Date.now();

  // ---------- language ----------
  // English at /, Greek at /el/. The server sends Greek browsers to the Greek page (.htaccess);
  // this does the same if it didn't. Choosing with the switch (?lang=en|el) is remembered in the
  // td_lang cookie for a year, and from then on nobody is redirected.
  var LANG = document.documentElement.lang === 'el' ? 'el' : 'en';
  var query = new URLSearchParams(location.search);
  var chosen = query.get('lang');
  if (chosen === 'el' || chosen === 'en') {
    document.cookie = 'td_lang=' + chosen + '; path=/; max-age=31536000; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    query.delete('lang');
    var rest = query.toString();
    history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
  } else if (LANG === 'en' && !/(^|;\s*)td_lang=/.test(document.cookie)) {
    var first = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    var greek = document.querySelector('link[rel="alternate"][hreflang="el"]');
    if (first.indexOf('el') === 0 && greek) {
      location.replace(new URL(greek.href).pathname + location.search + location.hash);
      return;
    }
  }

  // ---------- header ----------
  var top = document.querySelector('.top');
  if (top) {
    var onScroll = function () { top.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (menuBtn && nav) {
    var setMenu = function (open) {
      menuBtn.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    };
    menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  // ---------- footer year ----------
  // The build writes the year it was built; this keeps it current between deploys.
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  // ---------- FAQ: one open at a time ----------
  // Current browsers do this from <details name="...">; this covers the ones that don't.
  if (!('name' in HTMLDetailsElement.prototype)) {
    document.querySelectorAll('details[name]').forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        document.querySelectorAll('details[name="' + d.getAttribute('name') + '"]').forEach(function (other) {
          if (other !== d) other.open = false;
        });
      });
    });
  }

  // ---------- the one-minute film (home page) ----------
  // Phones get the vertical cut and its poster. The film has no sound, so it plays muted while at
  // least half of it is on screen and pauses when it leaves, unless the visitor paused it or prefers
  // less motion. Umami counts a start and a full watch, once each per visit.
  document.querySelectorAll('video[data-film]').forEach(function (video) {
    var tall = window.matchMedia('(max-width: 760px)').matches;
    if (tall && video.dataset.tallPoster) video.poster = video.dataset.tallPoster;
    var track = function (name) {
      if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, { lang: video.dataset.lang, cut: tall ? 'vertical' : 'wide' });
    };
    var started = false, finished = false, inView = false, userPaused = false;
    video.addEventListener('play', function () {
      userPaused = false;
      if (!started) { started = true; track('Film started'); }
    });
    video.addEventListener('pause', function () { if (inView && !document.hidden) userPaused = true; });
    video.addEventListener('timeupdate', function () {
      if (!finished && video.duration && video.currentTime > video.duration - 2) { finished = true; track('Film watched'); }
    });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        inView = e.isIntersecting;
        if (inView && !userPaused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
        else if (!inView && !video.paused) video.pause();
      });
    }, { threshold: 0.5 }).observe(video);
  });

  // ---------- contact form ----------
  var form = document.getElementById('demo-form');
  if (!form) return;
  var errorBox = document.getElementById('form-error');
  var done = document.getElementById('form-done');
  var doneText = document.getElementById('form-done-text');
  var button = form.querySelector('button[type="submit"]');

  var TEXT = {
    en: {
      name: 'Add your name.',
      email: 'Check your email address: we need it to reply.',
      business: 'Add the name of your business.',
      too_many: 'Too many messages from this connection. Try again in a few minutes, or email info@thiradesk.com.',
      network: 'We couldn’t send it. Check your connection and try again, or email info@thiradesk.com.',
      preview: 'This is a preview. On thiradesk.com this form sends your message to the Thiradesk team.',
      sending: 'Sending…', send: 'Send',
      doneDemo: function (n, e) { return 'Thanks, ' + n + '. We have your demo request and will reply to ' + e + ' to arrange it.'; },
      done: function (n, e) { return 'Thanks, ' + n + '. We have your message and will reply to ' + e + '.'; },
    },
    el: {
      name: 'Συμπληρώστε το όνομά σας.',
      email: 'Ελέγξτε το email σας: το χρειαζόμαστε για να απαντήσουμε.',
      business: 'Συμπληρώστε το όνομα της επιχείρησής σας.',
      too_many: 'Πάρα πολλά μηνύματα από αυτή τη σύνδεση. Δοκιμάστε ξανά σε λίγα λεπτά ή γράψτε στο info@thiradesk.com.',
      network: 'Δεν μπορέσαμε να το στείλουμε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά, ή γράψτε στο info@thiradesk.com.',
      preview: 'Αυτή είναι προεπισκόπηση. Στο thiradesk.com η φόρμα στέλνει το μήνυμά σας στην ομάδα του Thiradesk.',
      sending: 'Αποστολή…', send: 'Αποστολή',
      doneDemo: function (n, e) { return 'Ευχαριστούμε, ' + n + '. Λάβαμε το αίτημά σας για demo και θα σας γράψουμε στο ' + e + ' για να το κανονίσουμε.'; },
      done: function (n, e) { return 'Ευχαριστούμε, ' + n + '. Λάβαμε το μήνυμά σας και θα σας απαντήσουμε στο ' + e + '.'; },
    },
  }[LANG];
  var MESSAGES = TEXT;

  // A small puzzle from the app (its /api/lead/challenge): find n so that SHA-256(salt + n) is the
  // given hash. Solved in the background while the visitor types, so a script posting the form
  // straight to the app has to do the same work each time. If it can't be fetched or solved, the
  // message is still sent; the app keeps it aside for the team to check instead of losing it.
  var endpoint = form.getAttribute('data-endpoint');
  function hex(buf) {
    var b = new Uint8Array(buf), out = '';
    for (var i = 0; i < b.length; i++) out += (b[i] < 16 ? '0' : '') + b[i].toString(16);
    return out;
  }
  function solve(c) {
    if (!window.crypto || !crypto.subtle || !window.TextEncoder) return Promise.resolve(null);
    var enc = new TextEncoder(), BATCH = 400;
    function from(start) {
      if (start > c.max) return Promise.resolve(null);
      var jobs = [];
      for (var n = start; n < start + BATCH && n <= c.max; n++) {
        jobs.push((function (k) { return crypto.subtle.digest('SHA-256', enc.encode(c.salt + k)).then(function (d) { return hex(d) === c.hash ? k : -1; }); }(n)));
      }
      return Promise.all(jobs).then(function (found) {
        for (var i = 0; i < found.length; i++) if (found[i] >= 0) return found[i];
        return from(start + BATCH);
      });
    }
    return from(0);
  }
  function puzzle() {
    return fetch(endpoint + '/challenge', { headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json(); })
      .then(function (c) {
        return solve(c).then(function (n) {
          return n === null ? null : { pow_salt: c.salt, pow_hash: c.hash, pow_sig: c.sig, pow_n: String(n), expires: Number(c.salt.split('.')[1]) || 0 };
        });
      })
      .catch(function () { return null; });
  }
  var solved = form.hasAttribute('data-preview') ? Promise.resolve(null) : puzzle();
  // The answer, fetched again if the page was left open past the puzzle's hour; never waits long.
  function answerFor() {
    var wait = new Promise(function (resolve) { setTimeout(function () { resolve(null); }, 10000); });
    return Promise.race([solved.then(function (p) { return p && p.expires > Date.now() + 60000 ? p : (solved = puzzle()); }), wait]);
  }
  var FIELD_FOR = { name: 'name', email: 'email', business: 'business' };

  function showError(code) {
    errorBox.textContent = MESSAGES[code] || MESSAGES.network;
    errorBox.hidden = false;
    form.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
    var field = FIELD_FOR[code] && form.elements[FIELD_FOR[code]];
    if (field) { field.setAttribute('aria-invalid', 'true'); field.focus(); }
    else errorBox.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  // The button that brought the visitor here picks the topic and plan (/contact/?topic=demo&plan=pro).
  var params = query;
  var pick = function (name, value) {
    var el = form.elements[name];
    if (el && value && Array.prototype.some.call(el.options, function (o) { return o.value === value; })) el.value = value;
  };
  pick('topic', params.get('topic'));
  pick('plan', params.get('plan'));
  if (params.get('plan') === 'hotel' || params.get('plan') === 'larger') pick('kind', 'hotel');
  if (params.get('error')) showError(params.get('error'));

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.hasAttribute('data-preview')) {
      errorBox.textContent = TEXT.preview;
      errorBox.hidden = false;
      return;
    }
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = typeof v === 'string' ? v.trim() : v; });
    data.t = String(Date.now() - opened);
    data.page = location.pathname;
    if (!data.name) return showError('name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email || '')) return showError('email');
    if (!data.business) return showError('business');

    errorBox.hidden = true;
    button.disabled = true;
    button.textContent = TEXT.sending;
    answerFor().then(function (p) {
      if (p) ['pow_salt', 'pow_hash', 'pow_sig', 'pow_n'].forEach(function (k) { data[k] = p[k]; });
      return fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
    }).then(function (res) {
      return res.json().catch(function () { return { ok: false, error: 'network' }; });
    }).then(function (res) {
      if (!res.ok) throw new Error(res.error || 'network');
      form.hidden = true;
      if (window.umami) window.umami.track('Contact sent', { topic: data.topic || 'demo', plan: data.plan || 'none' });
      var firstName = data.name.split(' ')[0];
      doneText.textContent = (data.topic === 'demo' ? TEXT.doneDemo : TEXT.done)(firstName, data.email);
      done.hidden = false;
      done.focus();
    }).catch(function (err) {
      button.disabled = false;
      button.textContent = TEXT.send;
      showError(err && err.message);
    });
  });
})();
