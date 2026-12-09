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
    fetch(form.getAttribute('data-endpoint'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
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
