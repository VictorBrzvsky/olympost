(function () {
  var KEEP = /^(ref|utm_[a-z]+|gclid|fbclid|ttclid)$/;
  window.__tags = function () {
    var q = {}, s = '';
    try { s = sessionStorage.getItem('olp_q') || ''; } catch (e) {}
    new URLSearchParams(s).forEach(function (v, k) { q[k] = v; });
    new URLSearchParams(location.search).forEach(function (v, k) { if (KEEP.test(k)) q[k] = v.slice(0, 80); });
    var str = new URLSearchParams(q).toString();
    try { if (str) sessionStorage.setItem('olp_q', str); } catch (e) {}
    return q;
  };
  var q = window.__tags(), str = new URLSearchParams(q).toString();
  if (str) document.querySelectorAll('a[data-keep]').forEach(function (a) {
    var u = new URL(a.getAttribute('href'), location.href), h = u.hash; u.hash = '';
    Object.keys(q).forEach(function (k) { u.searchParams.set(k, q[k]); });
    a.href = u.toString() + h;
  });
  document.querySelectorAll('.snd').forEach(function (b) {
    b.addEventListener('click', function () { var v = b.parentNode.querySelector('video'); v.muted = !v.muted; b.setAttribute('aria-pressed', String(!v.muted)); if (!v.muted) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } });
  });
})();
(function () {
  var ENDPOINT = 'https://olympost-leads.victorpsycho7.workers.dev';
  var M = JSON.parse(document.getElementById('lm').textContent);
  function parseContact(raw) {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim())) return raw.trim().toLowerCase();
    var v = raw.trim().replace(/^(https?:\/\/)?(www\.)?((t|telegram|wa)\.me)\//i, '').replace(/[/?#].*$/, '');
    var d = v.replace(/[\s().+-]/g, '');
    if (/^\d{7,15}$/.test(d)) return '+' + d;
    if (/^@?[A-Za-z][A-Za-z0-9_]{3,31}$/.test(v)) return '@' + v.replace(/^@/, '');
    return null;
  }
  document.querySelectorAll('form[data-lead]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = function (s) { return form.querySelector(s); };
      var c = q('[name=contact]'), br = q('[name=brand]'), ph = q('[name=phones]:checked'), tx = q('[name=message]'), hp = q('[name=website]'), msg = q('.msg'), err = q('.err'), btn = q('button[type=submit]');
      var pc = parseContact(c.value);
      c.setAttribute('aria-invalid', String(!pc)); err.hidden = !!pc;
      if (!pc) { c.focus(); return; }
      if (hp && hp.value) return;
      btn.disabled = true; msg.textContent = ''; msg.className = 'msg';
      var tg = window.__tags ? window.__tags() : {}, utm = Object.keys(tg).filter(function (k) { return k !== 'ref'; }).map(function (k) { return k + '=' + tg[k]; }).join(' ');
      var lead = { tag: 'VIEWS', ref: tg.ref || '', utm: utm, contact: pc, brand: br.value.trim().slice(0, 120), message: tx.value.trim().slice(0, 280), phones: ph ? ph.value : '', calc: window.__calc || '', source: 'site-' + form.dataset.lead, lang: M.lang };
      var post = function (b) { return fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }); };
      // the lead relay in Cloudflare may still be the old version: it rejects "site-*" with 400 and accepts only "partner"
      var old = function () {
        return post({ source: 'partner', name: 'VIEWS · клиент с сайта (не партнёр)', contact: pc, ref: lead.ref, lang: M.lang, access: ['VIEWS', utm && 'Метки: ' + utm,
          lead.phones && 'Телефоны: ' + (lead.phones === 'yes' ? 'физические' : 'без физических'), lead.calc && 'Расчёт: ' + lead.calc,
          lead.brand && 'Продукт: ' + lead.brand, lead.message && 'Что нужно: ' + lead.message].filter(Boolean).join(' | ') });
      };
      post(lead).then(function (x) { return x.status === 400 ? old() : x; })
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
        var i = dlg.querySelector('input[name=contact]'); if (i) i.focus();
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
    document.querySelectorAll('.acts, .risk .btn, #start, .ft').forEach(function (x) { o.observe(x); });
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
// v14: format dialogs
(function () {
  // clips change like stories: the hidden video preloads the next clip, then both cross-fade
  var STEP = 3400, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function load(v, f) { f = '/assets/videos/' + f; if (v.dataset.f === f) return; v.dataset.f = f; v.poster = f + '.jpg'; v.preload = 'auto'; v.src = f + '.mp4'; }
  function show(d, n) {
    var w = d.querySelector('.fd-v'), c = w.dataset.show.split(','), vs = w.querySelectorAll('video'), cur = w.querySelector('video.on'), nx = vs[0] === cur ? vs[1] : vs[0];
    n = n % c.length; d._n = n;
    if (n || cur.dataset.f) { load(nx, c[n]); nx.currentTime = 0; play(nx); nx.classList.add('on'); cur.classList.remove('on'); var old = cur; cur = nx; nx = old; } else { load(cur, c[0]); play(cur); }
    w.querySelectorAll('.fd-s i').forEach(function (b, i) { b.className = i < n ? 'done' : i === n ? 'now' : ''; });
    clearTimeout(d._t); clearTimeout(d._p);
    d._p = setTimeout(function () { nx.pause(); load(nx, c[(n + 1) % c.length]); }, 600);
    if (!still) d._t = setTimeout(function () { show(d, n + 1); }, STEP);
  }
  function stop(d) { if (d.open) return; clearTimeout(d._t); clearTimeout(d._p); d.querySelectorAll('video').forEach(function (v) { v.pause(); }); if (location.hash === '#' + d.id) history.replaceState(null, '', location.pathname + location.search); }
  function open(k) {
    var d = document.getElementById('f-' + k);
    if (!d || typeof d.showModal !== 'function' || d.open) return;
    d.showModal(); d.scrollTop = 0; d.querySelector('.fd-t').scrollTop = 0; show(d, 0);
    history.replaceState(null, '', '#f-' + k);
    if (window.gtag) gtag('event', 'open_format', { format: k });
  }
  document.querySelectorAll('[data-fmt]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); open(a.dataset.fmt); }); });
  document.querySelectorAll('dialog.fd').forEach(function (d) {
    d.querySelector('.x').addEventListener('click', function () { d.close(); });
    d.querySelector('.fd-nx').addEventListener('click', function () { show(d, d._n + 1); });
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-open]')) d.close(); });
    d.addEventListener('close', function () { stop(d); });
  });
  var m = location.hash.match(/^#f-(\w+)$/); if (m) open(m[1]);
})();
// v14: price calculator. Volume discount is interpolated between these points: [videos, % off]
(function () {
  var R = document.getElementById('pR'); if (!R) return;
  var M = JSON.parse(document.getElementById('lm').textContent), $ = function (i) { return document.getElementById(i); };
  var U = { base: 4, min: 1000, max: 10000, step: 500, off: [[1000, 0], [2000, 3], [3000, 5], [5000, 9], [7500, 12], [10000, 15]] };
  var S = { base: 50, min: 200, max: 2000, step: 50, off: [[200, 0], [400, 3], [600, 5], [1000, 9], [1500, 12], [2000, 15]] };
  var C = { u: U, p: S, c: S }, PHONES = 1000, f = 'u', phones = 1, touched = false;
  var nf = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, M.lang === 'ru' ? ' ' : ','); };
  function pct(c, n) { for (var i = 1; i < c.off.length; i++) if (n <= c.off[i][0]) { var a = c.off[i - 1], b = c.off[i]; return a[1] + (b[1] - a[1]) * (n - a[0]) / (b[0] - a[0]); } return c.off[c.off.length - 1][1]; }
  function draw() {
    var c = C[f], n = +R.value, p = pct(c, n), one = Math.round(c.base * (100 - p)) / 100, vids = Math.round(n * one), mon = vids + phones * PHONES;
    R.style.setProperty('--f', (n - c.min) / (c.max - c.min) * 100 + '%');
    R.setAttribute('aria-valuetext', nf(n));
    $('pA').textContent = '$' + nf(mon); $('pN').textContent = nf(n); $('pDy').textContent = Math.ceil(n / 30);
    $('pL').textContent = nf(n) + ' ' + M.p[f]; $('pP').textContent = '$' + (one % 1 ? one.toFixed(2) : one); $('pV').textContent = '$' + nf(vids);
    $('pO').hidden = p < .5; $('pO').textContent = M.p.off.replace('{p}', Math.round(p));
    if ($('pG')) $('pG').hidden = f !== 'u';
    $('pPh').hidden = $('pIn').hidden = !phones; $('pNo').hidden = !!phones;
    if (touched) window.__calc = { u: 'AI UGC', p: 'PS2', c: 'мультики' }[f] + ' ' + n + ' шт, ' + (phones ? 'от ' : '') + '$' + mon + '/мес';
  }
  document.getElementById('calc').addEventListener('input', function () { touched = true; }, true);
  R.addEventListener('input', draw);
  document.querySelectorAll('[name=ph]').forEach(function (r) { r.addEventListener('change', function () {
    phones = +r.value; draw();
    document.querySelectorAll('[name=phones][value=' + (phones ? 'yes' : 'no') + ']').forEach(function (x) { x.checked = true; });
  }); });
  document.querySelectorAll('[name=pf]').forEach(function (r) { r.addEventListener('change', function () {
    f = r.value; var c = C[f]; R.min = c.min; R.max = c.max; R.step = c.step; R.value = c.min; $('pMin').textContent = nf(c.min); $('pMax').textContent = nf(c.max); draw();
  }); });
  // browsers restore form state on reload: start from what is checked
  var a = document.querySelector('[name=pf]'); a.checked = document.querySelector('[name=ph]').checked = true; R.value = 1000;
  draw();
})();

// v19: phone layout. Long lists fold, one tap opens; on wide screens they are always open
(function () {
  var mq = matchMedia('(max-width:600px)'), acc = [].slice.call(document.querySelectorAll('details.acc'));
  function set() { acc.forEach(function (d) { d.open = !mq.matches || d === d.parentNode.querySelector('details.acc'); }); }
  set(); (mq.addEventListener ? mq.addEventListener('change', set) : mq.addListener(set));
  acc.forEach(function (d) { var s = d.querySelector('summary'); s.addEventListener('click', function (e) { if (!mq.matches) e.preventDefault(); }); });
  var b = document.querySelector('.tmore'), t = document.querySelector('.tbl');
  if (b) b.addEventListener('click', function () { t.classList.add('all'); b.setAttribute('aria-expanded', 'true'); b.hidden = true; });
})();
