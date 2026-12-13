/* Olympost v6: language, hero feed, niche tabs, calculator, lead form. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.documentElement, body = document.body;
  window.__o5 = 1;
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lite = reduce || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  if (lite) root.classList.add('lite');

  /* ---------- niche content ---------- */
  var LEGAL = ['18+. We work only where it is legal.', '18+. Работаем только там, где это законно.'];
  var N = {
    ecom: {
      h: ['Your product in hand, in every feed.', 'Ваш товар в руках — в каждой ленте.'],
      p: ['Product-in-hand videos, unboxings and talking demos, posted daily across the network.', 'Товар в руке, распаковки и разговорные демо — каждый день по всей сети.'],
      res: [[['Sales by link', 'Продажи по ссылкам'], ['Each account has its own link, so you see sales per video.', 'У каждого аккаунта своя ссылка: продажи видны по каждому ролику.']],
        [['Promo codes', 'Промокоды'], ['A unique code per account shows which videos sell.', 'Свой промокод на аккаунт показывает, какие ролики продают.']],
        [['Always on', 'Всегда в ленте'], ['Posting never pauses: banned accounts are replaced, formats rotate.', 'Публикации не встают: заблокированные аккаунты заменяем, форматы меняем.']]],
      faq: [[['Can we use the videos in ads?', 'Можно брать ролики в рекламу?'], ['Yes. All videos are yours: ads, your site, marketplaces.', 'Да. Все ролики ваши: реклама, сайт, маркетплейсы.']],
        [['Do you need the product itself?', 'Нужен сам товар?'], ['Photos or a video of the product are enough. We add it to the software on the call.', 'Хватит фото или видео товара. Заносим его в софт на созвоне.']],
        [['Many products at once?', 'Можно сразу много товаров?'], ['Yes. We split the volume across products on the call.', 'Да. Делим объём между товарами на созвоне.']]]
    },
    casino: {
      h: ['Your offer in front of players, every day.', 'Ваш оффер перед игроками каждый день.'],
      p: ['Talking heads, game reactions and storytime hooks that lead to your offer.', 'Говорящие головы, реакции на игру и сторителлинг, которые ведут на ваш оффер.'],
      legal: 0,
      res: [[['Registrations', 'Регистрации'], ['Every account gets its own tracking link, so you see which videos bring sign-ups.', 'У каждого аккаунта своя трекинг-ссылка: видно, какие ролики приводят регистрации.']],
        [['Deposits', 'Депозиты'], ['With your tracker or postback we see deposits per video, not just clicks.', 'С вашим трекером или постбэком видим депозиты по каждому ролику, а не только клики.']],
        [['Always on', 'Всегда в ленте'], ['Posting never pauses: banned accounts are replaced, formats rotate.', 'Публикации не встают: заблокированные аккаунты заменяем, форматы меняем.']]],
      faq: [[['Which geos do you work with?', 'С какими гео работаете?'], ['Any language, any geo you work in. We set it on the call.', 'Любой язык, любое гео, где вы работаете. Фиксируем на созвоне.']],
        [['Can you use our offer and promo code?', 'Можно вставить наш оффер и промокод?'], ['Yes. We put your link, promo code or bonus into the videos and the profiles.', 'Да. Ставим вашу ссылку, промокод или бонус в ролики и профили.']]]
    },
    of: {
      h: ['Your creators, everywhere. Without a single shoot.', 'Ваши креаторы везде. Без единой съёмки.'],
      p: ['Lifestyle, trends and comment replies that send fans to the profile. We count follows and profile clicks.', 'Лайфстайл, тренды и ответы на комменты ведут фанатов на профиль. Считаем подписки и переходы.'],
      legal: 0,
      res: [[['Profile clicks', 'Переходы на профиль'], ['Each account has a tracking link to the profile or link page.', 'У каждого аккаунта трекинг-ссылка на профиль или страницу ссылок.']],
        [['Follows and subs', 'Подписки'], ['We count new follows and subscriptions per account and per format.', 'Считаем новые подписки по каждому аккаунту и формату.']],
        [['Always on', 'Всегда в ленте'], ['Posting never pauses: banned accounts are replaced, formats rotate.', 'Публикации не встают: заблокированные аккаунты заменяем, форматы меняем.']]],
      faq: [[['Does the creator need to be on camera?', 'Креатору нужно сниматься?'], ['No. We build an AI character from photos, or make videos without a face.', 'Нет. Делаем AI-персонажа по фото или ролики без лица.']],
        [['Is the content explicit?', 'Контент откровенный?'], ['No. Videos stay within platform rules and lead to the profile.', 'Нет. Ролики в рамках правил площадок и ведут на профиль.']],
        [['Is the creator\'s consent needed?', 'Нужно согласие креатора?'], ['Yes. We build an AI character only with the creator\'s written OK.', 'Да. AI-персонажа делаем только с письменного согласия креатора.']]]
    }
  };
  var ONAME = { ecom: ['Feed Takeover 30 for e-commerce brands', '«Захват ленты 30» для e-commerce брендов'], casino: ['Feed Takeover 30 for iGaming', '«Захват ленты 30» для iGaming'], of: ['Feed Takeover 30 for creator agencies', '«Захват ленты 30» для креаторов и агентств'] };
  var NNAME = { ecom: ['E-commerce', 'E-commerce'], casino: ['iGaming', 'iGaming'], of: ['Creators', 'Креаторы'] };
  var ZH = {"Your product in hand, in every feed.":"您的产品在手，出现在每个信息流。","Product-in-hand videos, unboxings and talking demos, posted daily across the network.":"手持产品、开箱和口播演示视频，每天在整个网络发布。","Sales by link":"按链接统计销量","Each account has its own link, so you see sales per video.":"每个账号有自己的链接，每条视频的销量都能看到。","Promo codes":"优惠码","A unique code per account shows which videos sell.":"每个账号一个专属优惠码，看出哪些视频在卖货。","Always on":"持续在线","Posting never pauses: banned accounts are replaced, formats rotate.":"发布从不停止：被封账号随时替换，格式不断轮换。","Can we use the videos in ads?":"视频可以用来投广告吗？","Yes. All videos are yours: ads, your site, marketplaces.":"可以。所有视频归您：广告、官网、电商平台都能用。","Do you need the product itself?":"需要寄实物吗？","Photos or a video of the product are enough. We add it to the software on the call.":"产品照片或视频就够了。我们在通话时录入系统。","Many products at once?":"可以同时推多个产品吗？","Yes. We split the volume across products on the call.":"可以。通话时我们把数量分配到各个产品。","Your offer in front of players, every day.":"每天把您的优惠推到玩家面前。","Talking heads, game reactions and storytime hooks that lead to your offer.":"口播、游戏反应和故事钩子，把用户引向您的优惠。","Registrations":"注册","Every account gets its own tracking link, so you see which videos bring sign-ups.":"每个账号都有专属追踪链接，看清哪些视频带来注册。","Deposits":"充值","With your tracker or postback we see deposits per video, not just clicks.":"接入您的追踪器或回传后，我们能看到每条视频的充值，而不只是点击。","Which geos do you work with?":"支持哪些地区？","Any language, any geo you work in. We set it on the call.":"任何语言、您做的任何地区。通话时确定。","Can you use our offer and promo code?":"可以放我们的优惠和优惠码吗？","Yes. We put your link, promo code or bonus into the videos and the profiles.":"可以。我们把您的链接、优惠码或奖励放进视频和主页。","Your creators, everywhere. Without a single shoot.":"您的创作者无处不在，无需一次拍摄。","Lifestyle, trends and comment replies that send fans to the profile. We count follows and profile clicks.":"生活方式、热门趋势和评论回复，把粉丝带到主页。我们统计关注和主页点击。","Profile clicks":"主页点击","Each account has a tracking link to the profile or link page.":"每个账号都有指向主页或链接页的追踪链接。","Follows and subs":"关注和订阅","We count new follows and subscriptions per account and per format.":"按账号和格式统计新增关注和订阅。","Does the creator need to be on camera?":"创作者需要出镜吗？","No. We build an AI character from photos, or make videos without a face.":"不需要。我们根据照片打造 AI 形象，或制作不露脸的视频。","Is the content explicit?":"内容露骨吗？","No. Videos stay within platform rules and lead to the profile.":"不露骨。视频符合平台规则，并引导到主页。","Is the creator's consent needed?":"需要创作者同意吗？","Yes. We build an AI character only with the creator's written OK.":"需要。只有在创作者书面同意后才制作 AI 形象。","Feed Takeover 30 for e-commerce brands":"面向电商品牌的「信息流占领 30」","Feed Takeover 30 for iGaming":"面向 iGaming 的「信息流占领 30」","Feed Takeover 30 for creator agencies":"面向创作者与经纪公司的「信息流占领 30」","E-commerce":"电商","Creators":"创作者","Comment reply":"评论回复","Demo":"演示","Lifestyle":"生活方式","On camera":"出镜","Product in hand":"手持产品","Product talk":"产品口播","Reaction":"反应","Story":"故事","Street talk":"街头采访","Talking head":"口播","Talking":"口播","Trend":"热门趋势","Unboxing":"开箱","Walk and talk":"边走边说","Example":"示例"};
  var M = [];

  /* ---------- language ---------- */
  var ru = JSON.parse($('#i18n-ru').textContent), zh = JSON.parse($('#i18n-zh').textContent), en = { t: {}, p: {}, title: document.title };
  $$('[data-t]').forEach(function (e) { en.t[e.getAttribute('data-t')] = e.innerHTML; });
  $$('[data-tp]').forEach(function (e) { en.p[e.getAttribute('data-tp')] = e.getAttribute('placeholder'); });
  var L = 0;
  function T(pair) { return L === 2 ? (ZH[pair[0]] || pair[0]) : (pair[L] || pair[0]); }
  function tr(a, b, c) { return L === 2 ? c : L ? b : a; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function setLang(l, remember) {
    L = l === 'ru' ? 1 : l === 'zh' ? 2 : 0; root.lang = ['en', 'ru', 'zh'][L];
    var d = [en, ru, zh][L];
    $$('[data-t]').forEach(function (e) { var k = e.getAttribute('data-t'); if (d.t[k] != null && e.innerHTML !== d.t[k]) e.innerHTML = d.t[k]; });
    $$('[data-tp]').forEach(function (e) { var k = e.getAttribute('data-tp'); if (d.p[k] != null) e.setAttribute('placeholder', d.p[k]); });
    document.title = d.title || en.title;
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === ['en', 'ru', 'zh'][L])); });
    if (remember) store.set('o-lang', root.lang);
    renderNiche(false); calc(); labelFeed();
  }

  /* ---------- state ---------- */
  var q = new URLSearchParams(location.search);
  var S = { n: N[q.get('niche')] ? q.get('niche') : 'ecom' };
  function pushUrl() { try { var u = new URL(location.href); u.searchParams.set('niche', S.n); history.replaceState(null, '', u); } catch (e) {} }

  /* ---------- videos: play only what is visible ---------- */
  var vio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); });
  }, { threshold: .35 }) : null;
  function vid(m, cls) {
    var lab = '<span data-l="' + esc(m.en) + '|' + esc(m.ru) + '">' + esc(T([m.en, m.ru])) + '</span>';
    if (lite || !vio) return '<div class="tile ' + (cls || '') + '"><img src="' + m.poster + '" alt="" loading="lazy" decoding="async">' + lab + '</div>';
    return '<div class="tile ' + (cls || '') + '"><video muted loop playsinline preload="none" poster="' + m.poster + '" data-src="' + m.file + '"></video>' + lab + '</div>';
  }
  function watch(scope) { if (vio) $$('video', scope).forEach(function (v) { vio.observe(v); }); }

  /* ---------- hero phone: a feed that swipes ---------- */
  var track = $('#track'), post = $('#post'), uic = $('#uic'), PL = [], cur = 0, timer = 0, heroOn = true;
  var PLAT = [['ig', 'Instagram'], ['tt', 'TikTok'], ['yt', 'YouTube Shorts']];
  function buildPhone() {
    if (!M.length) return;
    var by = {}; M.forEach(function (m) { (by[m.niche] = by[m.niche] || []).push(m); });
    var keys = Object.keys(by); PL = [];
    for (var i = 0; PL.length < M.length; i++) keys.forEach(function (k) { if (by[k][i]) PL.push(by[k][i]); });
    track.innerHTML = PL.concat(PL[0]).map(function (m) { return '<div class="tile"><video muted playsinline preload="none" poster="' + m.poster + '" data-src="' + m.file + '"></video></div>'; }).join('');
    show(0, false);
  }
  function vids() { return $$('video', track); }
  function prep(i) { var v = vids()[i]; if (v && !v.src) v.src = v.dataset.src; return v; }
  function show(i, anim) {
    cur = i;
    if (!anim) track.style.transition = 'none';
    track.style.transform = 'translate3d(0,' + (-i * 100) + '%,0)';
    if (!anim) { void track.offsetHeight; track.style.transition = ''; }
    vids().forEach(function (v, k) { if (k !== i) v.pause(); });
    var v = lite ? null : prep(i); if (!lite) prep(i + 1);
    if (v) { try { v.currentTime = 0; } catch (e) {} var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    var m = PL[i % PL.length]; uic.textContent = T([m.en, m.ru]);
    if (!anim && i === 0 && post.classList.contains('on')) return;
    var pl = PLAT[i % 3];
    post.classList.remove('on');
    setTimeout(function () { post.setAttribute('data-p', pl[0]); $('#pp').textContent = pl[1]; post.classList.add('on'); }, anim ? 450 : 600);
  }
  var thumb = $('#thumb'), tap = $('#tap'), canAnim = !reduce && thumb && thumb.animate;
  var SW = 1500, EASE = 'cubic-bezier(.45,0,.2,1)';
  function swipe() {
    thumb.animate([
      { transform: 'none', offset: 0 },
      { transform: 'translate(-3%,8%) rotate(-32deg)', offset: .22 },
      { transform: 'translate(-5%,-12%) rotate(-38deg)', offset: .56 },
      { transform: 'translate(0,-2%) rotate(-10deg)', offset: .8 },
      { transform: 'none', offset: 1 }
    ], { duration: SW, easing: EASE });
    tap.animate([
      { left: '62.2%', top: '42.2%', opacity: 0, transform: 'scale(.6)', offset: 0 },
      { left: '62.2%', top: '42.2%', opacity: 0, transform: 'scale(.6)', offset: .2 },
      { left: '62.2%', top: '42.2%', opacity: .9, transform: 'scale(1)', offset: .25 },
      { left: '58.3%', top: '34%', opacity: .7, transform: 'scale(1)', offset: .56 },
      { left: '58.3%', top: '34%', opacity: 0, transform: 'scale(1.4)', offset: .66 },
      { left: '58.3%', top: '34%', opacity: 0, transform: 'scale(1.4)', offset: 1 }
    ], { duration: SW, easing: 'linear' });
  }
  function next() {
    if (!heroOn || document.hidden) return;
    var n = cur + 1;
    var go = function () {
      track.style.transition = 'transform ' + (SW * .36 / 1000) + 's cubic-bezier(.3,.6,.2,1)';
      show(n, !reduce);
      if (n === PL.length) setTimeout(function () { show(0, false); }, SW * .4 + 80);
    };
    if (canAnim) { swipe(); setTimeout(go, SW * .22); } else go();
  }
  function startPhone() { clearInterval(timer); if (!reduce) timer = setInterval(next, 4200); }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    heroOn = es[0].isIntersecting; var v = vids()[cur]; if (!v) return; if (heroOn && !lite) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
  }).observe($('#stage'));
  function labelFeed() { if (PL.length) uic.textContent = T([PL[cur % PL.length].en, PL[cur % PL.length].ru]); }

  /* ---------- niche tabs ---------- */
  var nwrap = $('.nwrap'), reel = $('#reel');
  function renderNiche(anim) {
    var n = N[S.n];
    body.setAttribute('data-niche', S.n);
    var ot = $('#ot'); if (ot) ot.textContent = tr("What's in ", 'Что входит в ', '') + T(ONAME[S.n]) + tr('', '', '包含哪些内容');
    $$('[data-n]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.n === S.n)); });
    var paint = function () {
      $('#nh').textContent = T(n.h);
      $('#np').textContent = T(n.p);
      $('#nres').innerHTML = n.res.map(function (r) { return '<li><b>' + esc(T(r[0])) + '</b><span>' + esc(T(r[1])) + '</span></li>'; }).join('');
      var lg = $('#nl'); lg.hidden = !n.legal; lg.textContent = n.legal ? T(LEGAL) : '';
      var list = M.filter(function (m) { return m.niche === S.n; }).slice(0, 5);
      reel.innerHTML = list.map(function (m) { return vid(m); }).join('');
      watch(reel);
      // niche FAQ: replace previous niche questions
      $$('details[data-nq]').forEach(function (d) { d.remove(); });
      var qs = $('#qs');
      n.faq.forEach(function (f) {
        var d = document.createElement('details'); d.setAttribute('data-nq', '');
        d.innerHTML = '<summary>' + esc(T(f[0])) + '<span class="tag">' + esc(T(NNAME[S.n])) + '</span></summary><p>' + esc(T(f[1])) + '</p>';
        qs.appendChild(d);
      });
    };
    if (anim && !reduce) {
      nwrap.classList.add('swap');
      setTimeout(function () { paint(); requestAnimationFrame(function () { requestAnimationFrame(function () { nwrap.classList.remove('swap'); }); }); }, 380);
    } else paint();
  }
  $$('[data-n]').forEach(function (b) {
    b.addEventListener('click', function () { if (S.n === b.dataset.n) return; S.n = b.dataset.n; pushUrl(); renderNiche(true); });
  });
  $('.tabs').addEventListener('keydown', function (e) {
    var tabs = $$('[data-n]'), i = tabs.indexOf(document.activeElement);
    if (i < 0 || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    var t = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; t.focus(); t.click();
  });

  /* ---------- calculator ---------- */
  var cn = $('#cn'), term = 1, shown = 5000, raf = 0;
  function fmt(x) { return L === 1 ? String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : x.toLocaleString('en-US'); }
  function fill() { var k = (cn.value - cn.min) / (cn.max - cn.min) * 100; cn.style.background = 'linear-gradient(90deg,var(--ink) ' + k + '%,var(--bg2) ' + k + '%)'; }
  function calc() {
    var v = +cn.value, p = v * 5, total = term === 3 ? Math.round(p * .9) : p;
    $('#cv').textContent = fmt(v);
    $('#cu').textContent = term === 3 ? tr('/ month, billed every 3 months', '/ месяц, оплата раз в 3 месяца', '/ 月，每 3 个月付一次') : tr('/ month', '/ месяц', '/ 月');
    $('#cday').textContent = tr('≈ ' + Math.round(v / 30) + ' videos a day', '≈ ' + Math.round(v / 30) + ' роликов в день', '≈ 每天 ' + Math.round(v / 30) + ' 条视频');
    var to = total, from = shown; cancelAnimationFrame(raf);
    if (reduce) { shown = to; $('#cp').textContent = '$' + fmt(to); return; }
    var t0 = performance.now();
    (function step(t) {
      var k = Math.min(1, (t - t0) / 500), e = 1 - Math.pow(1 - k, 3);
      shown = Math.round(from + (to - from) * e); $('#cp').textContent = '$' + fmt(shown);
      if (k < 1) raf = requestAnimationFrame(step);
    })(t0);
  }
  cn.addEventListener('input', function () { calc(); fill(); });
  $$('[data-term]').forEach(function (b) { b.addEventListener('click', function () { term = +b.dataset.term; $$('[data-term]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); calc(); }); });

  /* ---------- scroll: header, mobile bar, feed tilt (eased) ---------- */
  var top = $('#top'), mbar = $('#mbar'), hand = $('#hand'), hc = 0, tgt = 0, ticking = false;
  function onScroll() {
    var y = scrollY;
    top.classList.toggle('s', y > 20);
    mbar.classList.toggle('on', y > innerHeight * .8 && y < document.documentElement.scrollHeight - innerHeight * 1.6);
    tgt = Math.min(1, y / (innerHeight * .9));
    if (!ticking && !reduce) { ticking = true; requestAnimationFrame(tilt); }
  }
  function tilt() {
    hc += (tgt - hc) * .09;
    hand.style.setProperty('--hy', (-hc * 70).toFixed(1) + 'px');
    hand.style.setProperty('--hr', (-3 + hc * 6).toFixed(2) + 'deg');
    if (Math.abs(tgt - hc) > .001) requestAnimationFrame(tilt); else ticking = false;
  }
  addEventListener('scroll', onScroll, { passive: true });
  var tiltEl = $('#tilt');
  if (!lite && matchMedia('(hover:hover) and (pointer:fine)').matches) addEventListener('pointermove', function (e) {
    var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    tiltEl.style.transform = 'rotateY(' + (x * 16).toFixed(2) + 'deg) rotateX(' + (-y * 10).toFixed(2) + 'deg) translate3d(' + (x * 12).toFixed(1) + 'px,' + (y * 8).toFixed(1) + 'px,0)';
  }, { passive: true });

  /* ---------- reveal ---------- */
  if ('IntersectionObserver' in window) {
    var rio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(function (el, i) {
      var sib = el.parentElement ? $$(':scope > .rv', el.parentElement).indexOf(el) : 0;
      el.style.transitionDelay = Math.min(sib, 5) * 70 + 'ms';
      rio.observe(el);
    });
  } else $$('.rv').forEach(function (el) { el.classList.add('in'); });

  /* ---------- lead form ---------- */
  var ENDPOINT = 'https://olympost-leads.victorpsycho7.workers.dev';
  function parseContact(raw) {
    var v = raw.trim().replace(/^(https?:\/\/)?(www\.)?(t|telegram)\.me\//i, '').replace(/[/?#].*$/, '');
    var d = v.replace(/[\s().+-]/g, '');
    if (/^\d{7,15}$/.test(d)) return '+' + d;
    if (/^@?[A-Za-z][A-Za-z0-9_]{3,31}$/.test(v)) return '@' + v.replace(/^@/, '');
    return null;
  }
  var form = $('#lead');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var c = $('#fc'), pc = parseContact(c.value), msg = $('#fmsg'), err = $('#fce');
    c.setAttribute('aria-invalid', String(!pc)); err.hidden = !!pc;
    if (!pc) { c.focus(); return; }
    if ($('#fw').value) return;
    var btn = $('button', form); btn.disabled = true; msg.textContent = '';
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contact: pc, brand: $('#fb').value.trim().slice(0, 120), source: 'site', niche: S.n, lang: root.lang }) })
      .then(function (x) { if (!x.ok) throw 0; })
      .then(function () {
        btn.disabled = false; form.reset();
        if (window.gtag) gtag('event', 'generate_lead', { form_id: 'lead', niche: S.n });
        msg.textContent = tr('Thanks! We will message you at ' + pc + ' within 4 hours.', 'Спасибо! Напишем вам на ' + pc + ' в течение 4 часов.', '谢谢！我们会在 4 小时内通过 ' + pc + ' 联系您。');
      })
      .catch(function () { btn.disabled = false; msg.textContent = tr('Could not send. Message us on Telegram @lowerhop.', 'Не отправилось. Напишите нам в Telegram @lowerhop.', '发送失败。请在 Telegram 联系 @lowerhop。'); });
  });

  /* ---------- boot ---------- */
  var LP = { en: '/', zh: '/zh/', ru: '/ru/' }, WEB = /^https?:$/.test(location.protocol);
  $$('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { var l = b.getAttribute('data-lang'); if (WEB && location.pathname !== LP[l]) { location.href = LP[l] + location.hash; return; } setLang(l, true); }); });
  var navLang = (navigator.language || 'en').slice(0, 2).toLowerCase(), lp = q.get('lang');
  if (WEB && (lp === 'zh' || lp === 'ru') && location.pathname === '/') { location.replace(LP[lp] + location.hash); return; }
  var FALLBACK = ['g01', 'g02', 'g03', 'g04', 'g05', 'g06', 'r1', 'r2', 'r3', 'r4', 'g07', 'g08'].map(function (id, i) {
    return { niche: ['ecom', 'casino', 'of'][i % 3], style: 'ugc', file: 'assets/videos/' + id + '.mp4', poster: 'assets/videos/' + id + '.jpg', en: 'Example', ru: 'Пример' };
  });
  function boot(list) {
    M = (Array.isArray(list) && list.length ? list : FALLBACK).filter(function (m) { return m.style !== 'ps2'; });
    buildPhone(); startPhone();
    setLang(/^(ru|en|zh)$/.test(lp || '') ? lp : (root.getAttribute('data-l0') || 'en'), false);
    fill(); onScroll(); if ($("#who")) watch($("#who")); if ($("#formats")) watch($("#formats"));
  }
  fetch('assets/videos/videos.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(boot).catch(function () { boot(FALLBACK); });
})();

/* v8.6 orbit: pinned scroll section, cards circle the fingertip */
(function () {
  var o = document.getElementById('orbit'); if (!o) return;
  var sets = [].slice.call(o.querySelectorAll('.oset')), txt = [].slice.call(o.querySelectorAll('.otx')), dots = [].slice.call(o.querySelectorAll('.orb-dots li'));
  var N = sets.length, cur = 0, vis = false, raf = 0, t0 = performance.now(), prog = 0;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function vids(i, play) {
    [].forEach.call(sets[i].querySelectorAll('video'), function (v) {
      if (play) { if (!v.src && v.dataset.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    });
  }
  function setStep(i) {
    if (i === cur) return;
    vids(cur, false); cur = i;
    sets.forEach(function (s, k) { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
    txt.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    dots.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    vids(i, true);
  }
  function onScroll() {
    var r = o.getBoundingClientRect(), span = r.height - innerHeight;
    prog = Math.min(.9999, Math.max(0, -r.top / (span || 1)));
    vis = r.top < innerHeight && r.bottom > 0;
    o.classList.toggle('past', prog > .02);
    setStep(Math.floor(prog * N));
    if (vis && !raf) raf = requestAnimationFrame(frame);
  }
  function frame(now) {
    raf = 0; if (!vis) return;
    var w = innerWidth, mob = w <= 900;
    var R = mob ? Math.min(w * .36, 180) : Math.min(w * .21, 330);
    var ry = mob ? .26 : .27, base = (still ? 0 : (now - t0) * .00018) + prog * Math.PI * 2.4;
    var items = sets[cur].children, n = items.length;
    for (var k = 0; k < n; k++) {
      var a = base + k * Math.PI * 2 / n, z = Math.sin(a), s = .74 + .26 * (z + 1) / 2;
      items[k].style.transform = 'translate3d(' + (Math.cos(a) * R).toFixed(1) + 'px,' + (z * R * ry).toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')';
      items[k].style.zIndex = Math.round(z * 100) + 100;
      items[k].style.filter = z < -.2 ? 'brightness(' + (1 + z * .35).toFixed(2) + ')' : '';
    }
    if (!still) raf = requestAnimationFrame(frame);
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
  sets.forEach(function (s, k) { s.setAttribute('aria-hidden', k ? 'true' : 'false'); });
  onScroll(); vids(0, true); requestAnimationFrame(frame);
})();
