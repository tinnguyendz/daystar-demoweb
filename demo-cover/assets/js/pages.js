/* JS cho 3 trang mới: Giới thiệu, Tin tức (+ chi tiết), Tuyển dụng.
   Lọc theo chip, chọn sẵn vị trí khi bấm "Ứng tuyển", mục lục bài viết, chép link. */
(function () {
  var $ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var toast = document.getElementById('toast');
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg; toast.hidden = false;
    clearTimeout(say.t); say.t = setTimeout(function () { toast.hidden = true; }, 3000);
  }

  // Lọc theo chip: <div class="chips" data-filter="#list" data-key="cat"> ... item có data-cat
  $('.chips[data-filter]').forEach(function (bar) {
    var list = document.querySelector(bar.dataset.filter);
    var key = bar.dataset.key;
    var empty = document.querySelector(bar.dataset.empty || '#none');
    if (!list) return;
    var items = $('[data-' + key + ']', list);
    // đếm số mục cho mỗi chip
    $('.chip', bar).forEach(function (c) {
      var v = c.dataset.v, n = v ? items.filter(function (it) { return it.dataset[key] === v; }).length : items.length;
      var s = document.createElement('span'); s.textContent = n; c.appendChild(s);
    });
    bar.addEventListener('click', function (e) {
      var c = e.target.closest('.chip');
      if (!c) return;
      $('.chip', bar).forEach(function (x) { x.classList.toggle('is-active', x === c); x.setAttribute('aria-pressed', x === c); });
      var v = c.dataset.v, shown = 0;
      items.forEach(function (it) {
        var ok = !v || it.dataset[key] === v;
        it.hidden = !ok; if (ok) shown++;
        if (!ok && it.open) it.open = false;
      });
      if (empty) empty.hidden = shown > 0;
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  // Tuyển dụng: nút "Ứng tuyển" chọn sẵn vị trí trong form
  var roleSel = document.getElementById('f-role');
  $('[data-apply]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (roleSel) roleSel.value = b.dataset.apply;
    });
  });
  // tên file CV đã chọn
  var cv = document.getElementById('f-cv');
  if (cv) cv.addEventListener('change', function () {
    if (cv.files[0] && cv.files[0].size > 5 * 1024 * 1024) { say('File CV tối đa 5 MB.'); cv.value = ''; }
  });

  // Đăng ký nhận tin
  $('.subscribe form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = f.querySelector('input[type="email"]');
      if (!m.value || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value)) { say('Email chưa đúng định dạng.'); m.focus(); return; }
      f.reset(); say('Đã đăng ký nhận tin (bản demo).');
    });
  });

  // Bài chi tiết: mục lục sáng theo đoạn đang đọc, chép link
  var toc = $('.toc a');
  if (toc.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        toc.forEach(function (a) { a.classList.toggle('is-on', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    toc.forEach(function (a) { var h = document.querySelector(a.getAttribute('href')); if (h) io.observe(h); });
  }
  $('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { say('Đã chép đường dẫn bài viết.'); });
    });
  });
})();
