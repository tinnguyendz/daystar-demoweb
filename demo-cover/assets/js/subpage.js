/* Logic bộ lọc đơn hàng & trang chi tiết đơn hàng */
(function () {
  const orders = window.DAYSTAR_ORDERS || [];

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderJobCard(o) {
    return (
      '<article class="job" data-id="' + escapeHtml(o.id) + '">' +
        '<span class="job__tag">' + escapeHtml(o.tag) + '</span>' +
        '<h3>' + escapeHtml(o.title) + '</h3>' +
        '<p class="job__meta">' + escapeHtml(o.industry) + (o.japanese ? ' · ' + escapeHtml(o.japanese) : '') + '</p>' +
        '<ul>' +
          '<li><svg class="ic"><use href="#i-pin"/></svg>' + escapeHtml(o.prefecture) + '</li>' +
          (o.qty ? '<li><svg class="ic"><use href="#i-users"/></svg>' + escapeHtml(o.qty) + '</li>' : '') +
        '</ul>' +
        '<p class="job__pay"><b>' + escapeHtml(o.salary) + '</b></p>' +
        '<a href="chi-tiet-don-hang.html?id=' + encodeURIComponent(o.id) + '" class="job__go" aria-label="Xem chi tiết đơn ' + escapeHtml(o.title) + '"><svg class="ic"><use href="#i-arrow"/></svg></a>' +
      '</article>'
    );
  }

  /* 1. BỘ LỌC TRÊN 3 TRANG CHƯƠNG TRÌNH */
  const listEl = document.getElementById('orders-list');
  if (listEl) {
    const program = listEl.getAttribute('data-program');
    const baseList = orders.filter(function (o) { return o.program === program; });
    const qInput = document.getElementById('f-search');
    const indSelect = document.getElementById('f-industry');
    const regSelect = document.getElementById('f-region');
    const extraSelect = document.getElementById('f-extra');
    const resetBtn = document.getElementById('f-reset');
    const countEl = document.getElementById('orders-count');

    function populateSelect(sel, values) {
      if (!sel) return;
      const uniq = Array.from(new Set(values)).filter(Boolean);
      uniq.forEach(function (v) {
        const opt = document.createElement('option');
        opt.value = v;
        opt.textContent = v;
        sel.appendChild(opt);
      });
    }

    populateSelect(indSelect, baseList.map(function (o) { return o.industry; }));
    populateSelect(regSelect, baseList.map(function (o) { return o.region; }));

    function applyFilter() {
      const q = (qInput ? qInput.value : '').trim().toLowerCase();
      const ind = indSelect ? indSelect.value : '';
      const reg = regSelect ? regSelect.value : '';
      const ext = extraSelect ? extraSelect.value : '';

      const filtered = baseList.filter(function (o) {
        if (ind && o.industry !== ind) return false;
        if (reg && o.region !== reg) return false;
        if (ext) {
          const hay = (o.japanese + ' ' + o.target).toLowerCase();
          if (hay.indexOf(ext.toLowerCase()) === -1) return false;
        }
        if (q) {
          const text = (o.title + ' ' + o.industry + ' ' + o.prefecture + ' ' + o.region + ' ' + o.code).toLowerCase();
          if (text.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (countEl) {
        countEl.innerHTML = 'Hiển thị <strong>' + filtered.length + '</strong> / ' + baseList.length + ' đơn hàng';
      }

      if (!filtered.length) {
        listEl.innerHTML =
          '<div class="jobs-empty">' +
            '<p>Không tìm thấy đơn hàng khớp bộ lọc hiện tại.</p>' +
            '<button type="button" class="btn btn--gold btn--sm" id="f-reset-empty">Xem tất cả đơn hàng</button>' +
          '</div>';
        const btnEmpty = document.getElementById('f-reset-empty');
        if (btnEmpty) btnEmpty.addEventListener('click', resetFilters);
        return;
      }

      listEl.innerHTML = filtered.map(renderJobCard).join('');
    }

    function resetFilters() {
      if (qInput) qInput.value = '';
      if (indSelect) indSelect.value = '';
      if (regSelect) regSelect.value = '';
      if (extraSelect) extraSelect.value = '';
      applyFilter();
    }

    [qInput, indSelect, regSelect, extraSelect].forEach(function (el) {
      if (!el) return;
      el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', applyFilter);
    });
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);

    listEl.addEventListener('click', function (e) {
      const card = e.target.closest('.job');
      if (!card || e.target.closest('a')) return;
      const id = card.getAttribute('data-id');
      if (id) window.location.href = 'chi-tiet-don-hang.html?id=' + encodeURIComponent(id);
    });

    applyFilter();
  }

  /* 2. TRANG CHI TIẾT ĐƠN HÀNG */
  const detailRoot = document.getElementById('order-detail');
  if (detailRoot && orders.length) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const order = orders.find(function (o) { return o.id === id; }) || orders[0];

    document.title = order.title + ' – Daystar Group';

    function setText(elId, val) {
      const el = document.getElementById(elId);
      if (el) el.textContent = val;
    }

    const progLink = document.getElementById('d-prog-link');
    if (progLink) {
      progLink.textContent = order.programLabel;
      progLink.href = order.programUrl;
    }
    setText('d-crumb-title', order.title);
    setText('d-code', 'Mã đơn: ' + order.code);
    setText('d-tag', order.tag);
    setText('d-prog-badge', order.programLabel);
    setText('d-title', order.title);
    setText('d-sub', order.subtitle || (order.prefecture + ' (' + order.region + ') · ' + order.industry + ' · Tuyển ' + order.qty));

    const imgEl = document.getElementById('d-img');
    if (imgEl) {
      var base = order.image.split('/').pop().replace('.webp', '');
      if (imgEl.srcset && imgEl.srcset.indexOf(base) === -1) { imgEl.removeAttribute('srcset'); imgEl.removeAttribute('sizes'); }
      imgEl.src = order.image;
      imgEl.alt = order.title;
    }

    setText('d-summary', order.summary);
    setText('d-interview', order.interview);
    setText('d-departure', order.departure);

    function renderList(elId, items) {
      const ul = document.getElementById(elId);
      if (!ul) return;
      ul.innerHTML = items.map(function (t) {
        return '<li><svg class="ic"><use href="#i-check"/></svg><span>' + escapeHtml(t) + '</span></li>';
      }).join('');
    }
    renderList('d-duties', order.duties);
    renderList('d-reqs', order.requirements);
    renderList('d-benefits', order.benefits);

    if (order.salaryLabel) {
      const payLabel = document.querySelector('.summary-card__pay small');
      if (payLabel) payLabel.textContent = order.salaryLabel;
    }
    if (order.hideSchedule) {
      const sched = document.getElementById('d-interview');
      const block = sched && sched.closest('.detail-block');
      if (block) block.hidden = true;
    }
    if (order.specs) {
      const specList = document.querySelector('.summary-card .spec-list');
      if (specList) {
        specList.innerHTML = order.specs.map(function (r) {
          return '<li><span>' + escapeHtml(r[0]) + '</span><b>' + escapeHtml(r[1]) + '</b></li>';
        }).join('');
      }
    }
    setText('s-salary', order.salary);
    setText('s-salary-note', order.salaryNote);
    setText('s-pref', order.prefecture);
    setText('s-qty', order.qty);
    setText('s-age', order.age);
    setText('s-gender', order.gender);
    setText('s-jp', order.japanese);
    setText('s-target', order.target);

    const hiddenOrder = document.getElementById('q-order');
    if (hiddenOrder) hiddenOrder.value = order.code + ' - ' + order.title;

    const relatedEl = document.getElementById('related-orders');
    if (relatedEl) {
      const rel = orders.filter(function (o) {
        return o.program === order.program && o.id !== order.id;
      }).slice(0, 3);
      relatedEl.innerHTML = rel.map(renderJobCard).join('');
      relatedEl.addEventListener('click', function (e) {
        const card = e.target.closest('.job');
        if (!card || e.target.closest('a')) return;
        const rid = card.getAttribute('data-id');
        if (rid) window.location.href = 'chi-tiet-don-hang.html?id=' + encodeURIComponent(rid);
      });
    }

    const qForm = document.getElementById('quick-apply');
    const qOk = document.getElementById('quick-ok');
    if (qForm) {
      qForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = qForm.querySelector('[name="name"]');
        const phone = qForm.querySelector('[name="phone"]');
        let ok = true;
        if (!name.value.trim()) {
          name.closest('.field').classList.add('is-err');
          ok = false;
        } else {
          name.closest('.field').classList.remove('is-err');
        }
        const digits = phone.value.replace(/\D/g, '');
        if (digits.length < 9 || digits.length > 11) {
          phone.closest('.field').classList.add('is-err');
          ok = false;
        } else {
          phone.closest('.field').classList.remove('is-err');
        }
        if (ok && qOk) {
          qOk.hidden = false;
          qForm.reset();
        }
      });
    }
  }

  /* 3. SUBNAV ACTIVE ON SCROLL */
  const subLinks = Array.from(document.querySelectorAll('.subnav__link'));
  if (subLinks.length && 'IntersectionObserver' in window) {
    const map = new Map();
    subLinks.forEach(function (a) {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) map.set(target, a);
    });
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          subLinks.forEach(function (a) { a.classList.remove('is-active'); });
          const active = map.get(entry.target);
          if (active) active.classList.add('is-active');
        }
      });
    }, { rootMargin: '-25% 0px -60% 0px' });
    map.forEach(function (_, sec) { io.observe(sec); });
  }
})();
