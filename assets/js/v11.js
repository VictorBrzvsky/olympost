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
      var c = q('[name=contact]'), br = q('[name=brand]'), hp = q('[name=website]'), msg = q('.msg'), err = q('.err'), btn = q('button');
      var pc = parseContact(c.value);
      c.setAttribute('aria-invalid', String(!pc)); err.hidden = !!pc;
      if (!pc) { c.focus(); return; }
      if (hp && hp.value) return;
      btn.disabled = true; msg.textContent = '';
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contact: pc, brand: br ? br.value.trim().slice(0, 200) : '', source: 'site-' + form.dataset.lead, lang: M.lang }) })
        .then(function (x) { if (!x.ok) throw 0; })
        .then(function () {
          btn.disabled = false; form.reset(); msg.textContent = M.ok.replace('{c}', pc);
          if (window.gtag) gtag('event', 'generate_lead', { form_id: form.dataset.lead });
        })
        .catch(function () { btn.disabled = false; msg.textContent = M.fail; });
    });
  });
  // videos: load and play only when visible
  var vids = document.querySelectorAll('video[data-src]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else if (v.src) v.pause();
      });
    }, { rootMargin: '100px' });
    vids.forEach(function (v) { io.observe(v); });
  } else vids.forEach(function (v) { v.src = v.dataset.src; });
  // hide mobile bar when the form is on screen
  var bar = document.querySelector('.mbar'), fs = document.querySelectorAll('form[data-lead]'), vis = new Set();
  if (bar && 'IntersectionObserver' in window) { var o = new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); }); bar.classList.toggle('off', vis.size > 0); }); fs.forEach(function (x) { o.observe(x); }); }
})();
