(function () {
  var ENDPOINT = 'https://olympost-leads.victorpsycho7.workers.dev';
  var M = JSON.parse(document.getElementById('lm').textContent);
  function parseContact(raw) {
    var v = raw.trim().replace(/^(https?:\/\/)?(www\.)?(t|telegram)\.me\//i, '').replace(/[/?#].*$/, '');
    var d = v.replace(/[\s().+-]/g, '');
    if (/^\d{7,15}$/.test(d)) return '+' + d;
    if (/^@?[A-Za-z][A-Za-z0-9_]{3,31}$/.test(v)) return '@' + v.replace(/^@/, '');
    return null;
  }
  document.querySelectorAll('form[data-lead]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = function (s) { return form.querySelector(s); };
      var c = q('[name=contact]'), br = q('[name=brand]'), hp = q('[name=website]'), msg = q('.msg'), err = q('.err'), btn = q('button[type=submit]');
      var pc = parseContact(c.value);
      c.setAttribute('aria-invalid', String(!pc)); err.hidden = !!pc;
      if (!pc) { c.focus(); return; }
      if (hp && hp.value) return;
      btn.disabled = true; msg.textContent = ''; msg.className = 'msg';
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contact: pc, brand: br ? br.value.trim().slice(0, 200) : '', source: 'site-' + form.dataset.lead, lang: M.lang }) })
        .then(function (x) { if (!x.ok) throw 0; })
        .then(function () {
          btn.disabled = false; form.reset(); msg.textContent = M.ok.replace('{c}', pc); msg.className = 'msg ok';
          if (window.gtag) gtag('event', 'generate_lead', { form_id: form.dataset.lead });
        })
        .catch(function () { btn.disabled = false; msg.textContent = M.fail; msg.className = 'msg bad'; });
    });
  });
  // focused form: every "Get 3 free videos" link opens the dialog; without <dialog> support it scrolls to the final form
  var dlg = document.getElementById('dlg');
  if (dlg && typeof dlg.showModal === 'function') {
    document.querySelectorAll('a[data-open]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault(); dlg.showModal();
        var i = dlg.querySelector('input[name=brand]'); if (i) i.focus();
        if (window.gtag) gtag('event', 'open_form');
      });
    });
    dlg.querySelector('.x').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }
  // videos: load and play only when visible
  var vids = document.querySelectorAll('video[data-src]');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!still) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
        else if (v.src) v.pause();
      });
    }, { rootMargin: '100px' });
    vids.forEach(function (v) { io.observe(v); });
  } else vids.forEach(function (v) { v.src = v.dataset.src; });
  // mobile bar: hidden while the hero button or the final form is on screen
  var bar = document.querySelector('.mbar'), vis = new Set();
  if (bar && 'IntersectionObserver' in window) {
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); }); bar.classList.toggle('off', vis.size > 0); });
    document.querySelectorAll('.acts, #start').forEach(function (x) { o.observe(x); });
  }
})();
// v13: hero phones swap clips one phone at a time
(function () {
  var ph = [].slice.call(document.querySelectorAll('.ph[data-clips]'));
  if (!ph.length || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var st = ph.map(function (p) { return { v: p.querySelector('video'), c: p.dataset.clips.split(','), i: 0 }; });
  var k = 0, on = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { on = e[0].isIntersecting; }).observe(ph[0].parentNode);
  setInterval(function () {
    if (!on || document.hidden) return;
    var s = st[k]; k = (k + 1) % st.length;
    s.i = (s.i + 1) % s.c.length;
    var f = '/assets/videos/' + s.c[s.i];
    s.v.classList.add('sw');
    setTimeout(function () {
      s.v.poster = f + '.jpg'; s.v.src = f + '.mp4';
      var p = s.v.play(); if (p && p.catch) p.catch(function () {});
      s.v.classList.remove('sw');
    }, 350);
  }, 2600);
})();
