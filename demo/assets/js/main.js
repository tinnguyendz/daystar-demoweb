/* Daystar – Demo Trang chủ */
(() => {
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header đổi nền khi cuộn */
  const header = document.getElementById('header');
  const topbar = header.querySelector('.topbar');
  const setTopbarH = () => header.style.setProperty('--topbar-h', topbar.offsetHeight + 'px');
  setTopbarH();
  window.addEventListener('resize', setTopbarH);
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Menu mobile */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const setNav = (open) => {
    nav.classList.toggle('is-open', open);
    header.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    burger.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  burger.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });

  /* Toast */
  const toast = document.getElementById('toast');
  let tt;
  const showToast = (msg) => {
    toast.textContent = msg; toast.hidden = false;
    clearTimeout(tt); tt = setTimeout(() => { toast.hidden = true; }, 3200);
  };
  document.querySelectorAll('[data-lang="ja"]').forEach((b) => b.addEventListener('click', () =>
    showToast('日本語版は正式版で公開予定です · Bản tiếng Nhật sẽ có ở bản chính thức')));

  /* Hiện dần khi cuộn + đếm số */
  const countUp = (el) => {
    const end = +el.dataset.count;
    if (reduce) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('is-in');
      el.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });

  /* Tabs đơn hàng (bàn phím: mũi tên trái/phải) */
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      panel.classList.toggle('is-in', on);
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      select(next); next.focus();
    });
  });

  /* Form (demo – không gửi đi đâu) */
  const form = document.getElementById('form');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#f-name');
    const phone = form.querySelector('#f-phone');
    const okName = name.value.trim().length > 1;
    const okPhone = /^0\d{9}$/.test(phone.value.replace(/[\s.]/g, ''));
    name.closest('.field').classList.toggle('is-err', !okName);
    phone.closest('.field').classList.toggle('is-err', !okPhone);
    name.setAttribute('aria-invalid', String(!okName));
    phone.setAttribute('aria-invalid', String(!okPhone));
    if (!okName) { name.focus(); return; }
    if (!okPhone) { phone.focus(); return; }
    document.getElementById('form-ok').hidden = false;
    form.reset();
  });
})();

/* Video YouTube: chỉ tải iframe khi bấm phát */
document.querySelectorAll('.player[data-yt]').forEach((box) => {
  box.querySelector('.player__btn').addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${box.dataset.yt}?autoplay=1&rel=0`;
    f.title = 'Video giới thiệu Daystar Group';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    box.replaceChildren(f);
  });
});

/* Menu con (dropdown): bấm nút mũi tên, Esc hoặc bấm ra ngoài để đóng */
(() => {
  const items = [...document.querySelectorAll('.nav__item.has-sub')];
  const close = (except) => items.forEach((it) => {
    if (it === except) return;
    it.classList.remove('is-open');
    it.querySelector('.nav__toggle').setAttribute('aria-expanded', 'false');
  });
  items.forEach((it) => {
    const btn = it.querySelector('.nav__toggle');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !it.classList.contains('is-open');
      close(it);
      it.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.has-sub')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();


/* Hero: ảnh nền trượt ngang 6 giây/ảnh, tiêu đề đứng yên */
(() => {
  const wrap = document.querySelector('.hero__slides');
  if (!wrap) return;
  const n = wrap.children.length;
  const clone = wrap.children[0].cloneNode(true);
  clone.alt = ''; clone.removeAttribute('fetchpriority');
  wrap.appendChild(clone);
  const dots = [...document.querySelectorAll('.hero__dots button')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = null;
  const go = (k, animate = true) => {
    i = k;
    wrap.style.transition = animate ? '' : 'none';
    wrap.style.transform = `translateX(${-i * 100}%)`;
    dots.forEach((d, j) => d.setAttribute('aria-current', String(j === i % n)));
  };
  wrap.addEventListener('transitionend', (e) => {
    if (e.target !== wrap || i !== n) return;
    go(0, false);
    void wrap.offsetWidth;
    wrap.style.transition = '';
  });
  const next = () => { if (!document.hidden) go(i >= n ? 1 : i + 1); };
  const start = () => { if (reduce) return; clearInterval(timer); timer = setInterval(next, 6000); };
  dots.forEach((d, j) => d.addEventListener('click', () => { go(j); start(); }));
  start();
})();

/* Văn phòng: 2 hàng trôi đều ngược chiều, kéo được bằng chuột/tay, có quán tính */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPEED = reduce ? 0 : 50; // px/giây
  document.querySelectorAll('.marquee').forEach((m) => {
    const track = m.querySelector('.marquee__track');
    const dir = m.classList.contains('marquee--right') ? 1 : -1;
    let half = 0, x = 0, v = 0, hover = false, visible = true;
    let down = false, dragging = false, lastX = 0, lastT = 0, moved = 0, pid = null;
    const measure = () => { half = track.scrollWidth / 2; };
    measure();
    window.addEventListener('resize', measure);
    if (dir === 1) x = -half / 2;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(m);
    let prev = performance.now();
    const frame = (t) => {
      const dt = Math.min((t - prev) / 1000, 0.05); prev = t;
      if (!dragging) {
        if (Math.abs(v) > 8) { x += v * dt; v *= Math.pow(0.05, dt); }
        else { v = 0; if (!hover && visible && !document.hidden) x += dir * SPEED * dt; }
      }
      if (half) { x %= half; if (x > 0) x -= half; }
      track.style.transform = `translate3d(${x}px,0,0)`;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);

    m.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      down = true; dragging = false; moved = 0; v = 0;
      lastX = e.clientX; lastT = performance.now(); pid = e.pointerId;
    });
    m.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - lastX;
      moved += Math.abs(dx);
      if (!dragging && moved > 6) { dragging = true; m.classList.add('is-dragging'); m.setPointerCapture(pid); }
      if (!dragging) return;
      const now = performance.now();
      x += dx;
      v = 0.8 * (dx / Math.max((now - lastT) / 1000, 0.008)) + 0.2 * v;
      lastX = e.clientX; lastT = now;
    });
    const end = () => {
      if (!down) return;
      down = false;
      if (dragging) { if (performance.now() - lastT > 90) v = 0; m.classList.remove('is-dragging'); }
      setTimeout(() => { dragging = false; }, 0);
    };
    m.addEventListener('pointerup', end);
    m.addEventListener('pointercancel', end);
    // kéo xong thì không tính là bấm vào số điện thoại
    m.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    m.addEventListener('mouseenter', () => { hover = true; });
    m.addEventListener('mouseleave', () => { hover = false; });
    m.addEventListener('focusin', () => { hover = true; });
    m.addEventListener('focusout', () => { hover = false; });
  });
})();
