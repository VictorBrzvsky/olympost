(function () {
  var ENDPOINT = 'https://olympost-leads.victorpsycho7.workers.dev';
  var TAG = 'SOFTWARE $10,000', MODEL = { sd: '$0.03', hw: '$0.02–0.03', om: '$0.009', mu: '$0.009' };
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var off = []; // listeners and observers of the current page, dropped when the test page switches language
  if (!still) document.documentElement.classList.add('js');

  // partner and ad tags survive moves between the software page and /views/, and go into the lead
  var KEEP = /^(ref|utm_[a-z]+|gclid|fbclid|ttclid)$/;
  function tags() {
    var q = {}, s = '';
    try { s = sessionStorage.getItem('olp_q') || ''; } catch (e) {}
    new URLSearchParams(s).forEach(function (v, k) { q[k] = v; });
    new URLSearchParams(location.search).forEach(function (v, k) { if (KEEP.test(k)) q[k] = v.slice(0, 80); });
    var str = new URLSearchParams(q).toString();
    try { if (str) sessionStorage.setItem('olp_q', str); } catch (e) {}
    return { q: q, str: str };
  }
  function contact(raw) {
    var v = raw.trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return v.toLowerCase();
    v = v.replace(/^(https?:\/\/)?(www\.)?((t|telegram|wa)\.me)\//i, '').replace(/[/?#].*$/, '');
    var d = v.replace(/[\s().+-]/g, '');
    if (/^\d{7,15}$/.test(d)) return '+' + d;
    if (/^@?[A-Za-z][A-Za-z0-9_]{3,31}$/.test(v)) return '@' + v.replace(/^@/, '');
    return null;
  }

  function init() {
    off.forEach(function (f) { f(); }); off = [];
    var $ = function (s, r) { return (r || document).querySelector(s); };
    var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
    var on = function (t, e, f, o) { t.addEventListener(e, f, o); off.push(function () { t.removeEventListener(e, f, o); }); };
    var watch = function (els, f, o) { var x = new IntersectionObserver(f, o); els.forEach(function (e) { if (e) x.observe(e); }); off.push(function () { x.disconnect(); }); };
    var M = JSON.parse($('#lm').textContent), ru = M.lang === 'ru';
    var nf = function (n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ru ? '\u00a0' : ','); };
    var dec = function (s) { return ru ? s.replace('.', ',') : s; };
    var narrow = matchMedia('(max-width:900px)');
    var t = tags();

    if (t.str) $$('a[data-keep]').forEach(function (a) {
      var u = new URL(a.getAttribute('href'), location.href), h = u.hash; u.hash = '';
      new URLSearchParams(t.str).forEach(function (v, k) { u.searchParams.set(k, v); });
      a.href = u.toString() + h;
    });

    var start = function (v) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); };

    // ---- first screen: a fan of clips, the middle one plays ----
    var fan = $('.fan'), ft = $$('.tile', fan), cur = 0, half = Math.floor(ft.length / 2), say = $('.say'), sb = $('.snd'), fanIn = false, auto = 0;
    var cv = $('video', ft[0]);
    $$('.tile video').forEach(function (v) { on(v, 'playing', function () { v.classList.add('on'); }); });
    var hush = function () {
      if (sb.getAttribute('aria-pressed') !== 'true') return;
      sb.setAttribute('aria-pressed', 'false'); cv.muted = true; cv.src = cv.dataset.src; if (fanIn && cur === 0) start(cv);
    };
    var fanPlay = function () {
      ft.forEach(function (b, i) {
        var v = $('video', b), d = Math.abs(((i - cur + ft.length + half) % ft.length) - half), go = fanIn && !still && d <= (narrow.matches ? 0 : 1);
        if (go) start(v); else { v.pause(); if (d > 1) v.classList.remove('on'); }
      });
    };
    var turn = function (i) {
      cur = (i + ft.length) % ft.length; if (cur) hush();
      ft.forEach(function (b, n) {
        var d = ((n - cur + ft.length + half) % ft.length) - half;
        b.style.setProperty('--d', d); b.style.setProperty('--k', Math.abs(d));
        b.classList.toggle('c', !d); b.classList.toggle('far', Math.abs(d) > 2);
      });
      fan.classList.toggle('first', !cur); say.textContent = ft[cur].dataset.say; fanPlay();
    };
    var next = function () { clearTimeout(auto); if (!still) auto = setTimeout(function () { if (fanIn && !document.hidden && sb.getAttribute('aria-pressed') !== 'true' && !$('dialog[open]')) turn(cur + 1); next(); }, cur ? 4200 : 9000); };
    off.push(function () { clearTimeout(auto); });
    on(sb, 'click', function () {
      if (sb.getAttribute('aria-pressed') === 'true') { hush(); next(); return; }
      cv.src = cv.dataset.full; cv.muted = false; start(cv); sb.setAttribute('aria-pressed', 'true');
    });
    watch([fan], function (es) { fanIn = es[es.length - 1].isIntersecting; if (!fanIn) hush(); fanPlay(); }, { threshold: .15 });
    requestAnimationFrame(function () { setTimeout(function () { fan.classList.remove('shut'); }, 120); });
    next();
    // swipe on phones, a tap on a side clip brings it to the middle
    var x0 = null, moved = false;
    on(fan, 'touchstart', function (e) { x0 = e.touches[0].clientX; moved = false; }, { passive: true });
    on(fan, 'touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 36) { moved = true; turn(cur + (dx < 0 ? 1 : -1)); next(); setTimeout(function () { moved = false; }, 400); } });

    // ---- wall: two rows drift, only the live clips on screen play ----
    var rows = $$('.mq .tile');
    watch(rows.filter(function (b) { return b.hasAttribute('data-live'); }), function (es) { if (still) return; es.forEach(function (e) { var v = $('video', e.target); if (e.isIntersecting) start(v); else v.pause(); }); }, { threshold: .6 });

    // ---- clip viewer ----
    var view = $('#view'), vv = view && $('video', view), at = 0, set = [];
    var showClip = function (i) {
      at = (i + set.length) % set.length; var b = set[at], src = $('video', b), full = src.dataset.full;
      vv.poster = $('img', b).src; vv.src = full || src.dataset.src; vv.controls = !!full; vv.muted = !full; $('figcaption', view).textContent = b.getAttribute('aria-label');
      var p = vv.play(); if (p && p.catch) p.catch(function () {});
    };
    if (view && view.showModal) {
      var open = function (list, b) { hush(); set = list; view.showModal(); showClip(Math.max(0, set.indexOf(b))); };
      ft.forEach(function (b, i) { on(b, 'click', function () { if (moved) return; if (i === cur) open(ft, b); else turn(i); next(); }); });
      var main = rows.filter(function (b) { return !b.hasAttribute('aria-hidden'); });
      rows.forEach(function (b) { on(b, 'click', function () { var s = $('img', b).src; open(main, main.filter(function (m) { return $('img', m).src === s; })[0]); }); });
      on($('.pv', view), 'click', function () { showClip(at - 1); });
      on($('.nx', view), 'click', function () { showClip(at + 1); });
      on($('.x', view), 'click', function () { view.close(); });
      on(view, 'click', function (e) { if (e.target === view) view.close(); });
      on(view, 'keydown', function (e) { if (e.key === 'ArrowLeft') showClip(at - 1); if (e.key === 'ArrowRight') showClip(at + 1); });
      on(view, 'close', function () { vv.pause(); vv.removeAttribute('src'); vv.load(); });
    }

    // ---- demo: script line and price follow the clip ----
    var dv = $('.demo video');
    if (dv) {
      var rate = 'sd', mb = $('.meter b'), shots = $$('.shots button'), pp = $('.pp'), byHand = false;
      var paint = function () {
        var c = dv.currentTime || 0, d = dv.duration || 15;
        mb.classList.toggle('lg', rate === 'hw'); mb.textContent = MODEL[rate].replace(/\./g, ru ? ',' : '.');
        shots.forEach(function (b, i) { var n = shots[i + 1]; b.classList.toggle('on', c >= +b.dataset.t && c < (n ? +n.dataset.t : d + 1)); });
      };
      var loop = function () { paint(); if (!dv.paused) lr = requestAnimationFrame(loop); }, lr = 0;
      on(dv, 'play', function () { pp.classList.remove('paused'); cancelAnimationFrame(lr); loop(); });
      on(dv, 'pause', function () { pp.classList.add('paused'); paint(); });
      on(dv, 'seeked', paint);
      on(pp, 'click', function () { if (dv.paused) { byHand = false; start(dv); } else { byHand = true; dv.pause(); } });
      shots.forEach(function (b) { on(b, 'click', function () { if (!dv.src) dv.src = dv.dataset.src; dv.currentTime = +b.dataset.t + .02; start(dv); }); });
      $$('.mods button').forEach(function (b) { on(b, 'click', function () {
        rate = b.dataset.m; $$('.mods button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); paint();
      }); });
      if (!still) watch([dv], function (es) { if (es[0].isIntersecting) { if (!byHand) start(dv); } else dv.pause(); }, { threshold: .3 });
      paint();
    }

    // ---- dialog with the form ----
    var dlg = $('#dlg');
    $$('[data-open]').forEach(function (b) {
      on(b, 'click', function () {
        if (dlg && dlg.showModal) { dlg.showModal(); var i = $('input[name=contact]', dlg); if (i) i.focus(); }
        else location.hash = 'live';
        if (window.gtag) gtag('event', 'open_form', { form_id: 'soft' });
      });
    });
    if (dlg) {
      on($('.x', dlg), 'click', function () { dlg.close(); });
      on(dlg, 'click', function (e) { if (e.target === dlg) dlg.close(); });
    }
    var mn = $('.mn'); if (mn) on(document, 'click', function (e) { if (mn.open && !mn.contains(e.target)) mn.open = false; });

    // ---- forms ----
    $$('form.lead').forEach(function (form) {
      on(form, 'submit', function (e) {
        e.preventDefault();
        var q = function (s) { return form.querySelector(s); };
        var c = q('[name=contact]'), err = q('.err'), msg = q('.msg'), btn = q('button[type=submit]');
        var pc = contact(c.value);
        c.setAttribute('aria-invalid', String(!pc)); err.hidden = !!pc;
        if (!pc) { c.focus(); return; }
        if (q('[name=website]').value) return;
        var tg = tags(), utm = Object.keys(tg.q).filter(function (k) { return k !== 'ref'; }).map(function (k) { return k + '=' + tg.q[k]; }).join(' ');
        var lead = { source: 'site-soft', tag: TAG, contact: pc, link: q('[name=link]').value.trim().slice(0, 200), ref: tg.q.ref || '', utm: utm, lang: M.lang };
        btn.disabled = true; msg.textContent = '';
        var done = function () {
          btn.disabled = false; form.reset(); msg.textContent = M.ok.replace('{c}', pc);
          if (window.gtag) gtag('event', 'generate_lead', { form_id: 'soft' });
        };
        if (window.__TEST) { window.__lead = lead; setTimeout(done, 300); return; } // test page: nothing is sent
        var post = function (b) { return fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }); };
        // the relay in Cloudflare may still be the old one: it answers 400 to "site-*" and takes only "partner" with a phone or Telegram
        var old = function () {
          return post({ source: 'partner', name: TAG + ' · клиент с сайта', contact: pc, ref: lead.ref, lang: M.lang,
            access: [TAG, lead.link && 'Ссылка: ' + lead.link, utm && 'Метки: ' + utm].filter(Boolean).join(' | ') });
        };
        post(lead).then(function (x) { return x.status === 400 ? old() : x; })
          .then(function (x) { if (!x.ok) throw 0; }).then(done)
          .catch(function () { btn.disabled = false; msg.innerHTML = M.fail + '<a href="https://t.me/lowerhop" target="_blank" rel="noopener">@lowerhop</a>'; });
      });
    });

    // ---- calculator: the visitor's volume and price against the software ----
    var rn = $('#rn'), rp = $('#rp');
    if (rn) {
      var put = function (id, v) { $('#' + id).textContent = v; };
      var many = function (n, w) { var a = n % 10, b = n % 100; return n + ' ' + (!ru ? w[n === 1 ? 0 : 1] : a === 1 && b !== 11 ? w[0] : a > 1 && a < 5 && (b < 12 || b > 14) ? w[1] : w[2]); };
      var fill = function (r) { r.style.setProperty('--f', (+r.value / +r.max * 100) + '%'); };
      var run = function () {
        var n = M.vids[+rn.value], p = M.pay[+rp.value], was = n * p, will = n * M.gen, keep = Math.round(was) - Math.round(will), days = Math.ceil(M.price / keep * 30);
        var num = nf(n).slice(1), time = days <= 90 ? many(days, ru ? ['день', 'дня', 'дней'] : ['day', 'days']) : many(Math.ceil(days / 30), ru ? ['месяц', 'месяца', 'месяцев'] : ['month', 'months']);
        put('rv', num); put('rq', '$' + p); rn.setAttribute('aria-valuetext', num); rp.setAttribute('aria-valuetext', '$' + p);
        put('ru', num + ' × $' + p);
        put('tu', nf(was)); put('ts', nf(will)); put('vn', nf(keep)); put('vx', M.back.replace('{t}', time));
        $('#bs').style.width = (will / was * 100).toFixed(1) + '%'; fill(rn); fill(rp);
        $$('.pile img').forEach(function (x, i) { x.classList.toggle('no', i > +rn.value); });
      };
      on(rn, 'input', run); on(rp, 'input', run); run();
    }
  }
  window.__init = init;
  if (!window.__TEST) init();
})();
