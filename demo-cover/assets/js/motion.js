/* Chuyển động kiểu Webflow cho trang opt-N/ (GSAP + ScrollTrigger + Lenis).
   Tắt toàn bộ khi người dùng bật giảm chuyển động. Opacity của .reveal vẫn do main.js lo,
   ở đây chỉ thêm chuyển động transform/clip để không đánh nhau. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !window.gsap) return;
  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  gsap.config({ nullTargetWarn: false });
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  document.documentElement.classList.add('has-motion');

  /* 9. Cuộn mượt */
  if (window.Lenis) {
    var lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ST.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -130 });
      });
    });
  }

  /* 1. Hero: tiêu đề hiện từng dòng, ảnh thu nhỏ + parallax */
  var title = document.querySelector('.subhero__title, .detail-hero__title');
  if (title) {
    var tl = gsap.timeline({ delay: .15 });
    tl.from(title, { yPercent: 40, opacity: 0, duration: 1, ease: 'expo.out' })
      .from('.subhero .crumb, .detail-hero .crumb, .detail-hero__meta', { y: 16, opacity: 0, duration: .7, ease: 'power3.out' }, 0)
      .from('.subhero__lead, .detail-hero__sub', { y: 24, opacity: 0, duration: .8, ease: 'power3.out' }, .2)
      .from('.subhero__actions > *', { y: 20, opacity: 0, duration: .7, stagger: .08, ease: 'power3.out' }, .3)
      .from('.subhero__stats', { y: 40, opacity: 0, duration: 1, ease: 'expo.out' }, .4);
  }
  var bg = document.querySelector('.subhero__bg');
  if (bg) {
    gsap.fromTo(bg, { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'expo.out' });
    gsap.to(bg, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.subhero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* 2. Số liệu đếm tăng */
  $('.substat strong').forEach(function (el) {
    var txt = el.textContent, m = txt.match(/\d[\d.]*/);
    if (!m) return;
    var raw = m[0], end = parseFloat(raw.replace(/\./g, ''));
    if (!isFinite(end) || end < 2) return;
    var useDot = raw.indexOf('.') > -1, o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', delay: .6,
      onUpdate: function () {
        var n = Math.round(o.v), s = useDot ? n.toLocaleString('de-DE') : String(n);
        el.textContent = txt.replace(raw, s);
      } });
  });

  /* 3. Vạch vàng dưới chữ nhấn tự vẽ */
  $('main .h2 mark, .cta__title mark').forEach(function (mk) {
    mk.classList.add('mk-draw');
    ST.create({ trigger: mk, start: 'top 85%', once: true, onEnter: function () { mk.classList.add('is-drawn'); } });
  });

  /* 4. Thẻ trồi lần lượt + nghiêng 3D */
  ['.info-grid', '.pillars', '.majors', '.support-grid', '.compare-wrap', '.vmv', '.offices', '.honors', '.post-grid', '.perks', '.figures__grid', '.bento-g', '.mean-list', '.roles'].forEach(function (sel) {
    $(sel).forEach(function (wrap) {
      var kids = wrap.classList.contains('compare-wrap') ? [wrap] : Array.prototype.slice.call(wrap.children);
      gsap.from(kids, { y: 48, duration: 1, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: wrap, start: 'top 85%' } });
    });
  });
  function tilt(card) {
    if (!fine || card.dataset.tilt) return;
    card.dataset.tilt = 1;
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gsap.to(card, { rotateY: x * 6, rotateX: -y * 6, transformPerspective: 900, duration: .4, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', function () { gsap.to(card, { rotateX: 0, rotateY: 0, duration: .6, ease: 'power3.out' }); });
  }
  $('.info-card, .pillar, .major, .job, .honor').forEach(tilt);

  /* 5. Ảnh lộ dần bằng lớp che kéo ngang */
  $('.train-media, .detail-cover, .story__media .ph, .tl-item .ph, .feat-post .ph, .art-cover').forEach(function (m) {
    gsap.fromTo(m, { clipPath: 'inset(0 100% 0 0 round 28px)' }, { clipPath: 'inset(0 0% 0 0 round 28px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: m, start: 'top 80%' } });
    var img = m.querySelector('img');
    if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: m, start: 'top 80%' } });
  });

  /* 6. Quy trình chạy theo thanh cuộn */
  $('.steps').forEach(function (steps) {
    steps.classList.add('steps--scrub');
    var items = $('.step', steps);
    ST.create({
      trigger: steps, start: 'top 75%', end: 'bottom 45%', scrub: true,
      onUpdate: function (s) {
        steps.style.setProperty('--prog', s.progress.toFixed(3));
        items.forEach(function (it, i) { it.classList.toggle('is-lit', s.progress >= (i + .2) / items.length || s.progress > .98); });
      }
    });
  });

  /* 7. Đơn hàng: thẻ mới vào có chuyển động */
  function animCards(list) {
    var cards = $('.job', list);
    cards.forEach(tilt);
    gsap.fromTo(cards, { y: 30, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: .7, stagger: .06, ease: 'expo.out', clearProps: 'transform,opacity' });
  }
  $('#orders-list, #related-list, .jobs-grid').forEach(function (list) {
    var first = true;
    new MutationObserver(function () {
      if (first) {
        first = false;
        ST.create({ trigger: list, start: 'top 85%', once: true, onEnter: function () { animCards(list); } });
      } else animCards(list);
    }).observe(list, { childList: true });
  });

  /* 8. Nút nam châm */
  if (fine) $('.btn--gold, .btn--ghost-light').forEach(function (b) {
    b.addEventListener('mousemove', function (e) {
      var r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: 'power3.out' });
    });
    b.addEventListener('mouseleave', function () { gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }); });
  });

  window.addEventListener('load', function () { ST.refresh(); });
})();
