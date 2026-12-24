(function () {
  // Cổng xác nhận 18+
  var gate = document.getElementById('agegate');
  // Nhớ lâu dài (1 năm) trên trình duyệt này: localStorage + cookie dự phòng, nên mở tab mới hay đổi trang đều không hỏi lại
  var ageOk = function () { try { if (localStorage.getItem('qv-18') === '1') return true; } catch (e) {} return /(?:^|; )qv18=1/.test(document.cookie); };
  var ageSave = function () { try { localStorage.setItem('qv-18', '1'); } catch (e) {} document.cookie = 'qv18=1; max-age=31536000; path=/; SameSite=Lax'; };
  try {
    if (gate && !ageOk()) {
      gate.hidden = false; document.body.classList.add('lock');
      document.getElementById('ag-yes').focus();
      document.getElementById('ag-yes').addEventListener('click', function () {
        ageSave(); gate.hidden = true; document.body.classList.remove('lock');
      });
    }
  } catch (e) { if (gate) gate.hidden = true; }

  // Menu di động
  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  if (burger) burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  });

  // Tabs dòng rượu
  document.querySelectorAll('[role=tablist]').forEach(function (list) {
    var tabs = [].slice.call(list.querySelectorAll('[role=tab]'));
    function select(t) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
      t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length]);
        if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length]);
      });
    });
  });

  // Thư viện ảnh sản phẩm
  var main = document.getElementById('pd-main');
  if (main) document.querySelectorAll('.pd__thumbs button').forEach(function (b) {
    b.addEventListener('click', function () {
      main.src = b.dataset.src;
      document.querySelectorAll('.pd__thumbs button').forEach(function (x) { x.removeAttribute('aria-current'); });
      b.setAttribute('aria-current', 'true');
    });
  });

  // Sản phẩm vừa xem (hộp quà)
  var box = document.querySelector('[data-viewed]');
  if (box) try {
    var cur = JSON.parse(box.getAttribute('data-viewed'));
    var list = JSON.parse(localStorage.getItem('qv-viewed') || '[]').filter(function (x) { return x.slug !== cur.slug; });
    var wrapEl = document.getElementById('viewed'), ul = wrapEl && wrapEl.querySelector('ul');
    if (ul && list.length) {
      list.slice(0, 4).forEach(function (x) {
        var li = document.createElement('li'), a = document.createElement('a'), im = document.createElement('img'), t = document.createElement('span'), pr = document.createElement('b');
        a.href = '/san-pham/' + encodeURIComponent(x.slug); im.src = x.img; im.alt = ''; im.width = 56; im.height = 56; im.loading = 'lazy';
        t.textContent = x.name; pr.textContent = x.price ? x.price.toLocaleString('vi-VN') + ' ₫' : 'Liên hệ';
        a.appendChild(im); var d = document.createElement('div'); d.appendChild(t); d.appendChild(pr); a.appendChild(d); li.appendChild(a); ul.appendChild(li);
      });
      wrapEl.hidden = false;
    }
    list.unshift(cur);
    localStorage.setItem('qv-viewed', JSON.stringify(list.slice(0, 8)));
  } catch (e) {}

  // Thanh header đổ bóng khi cuộn
  var hdr = document.getElementById('hdr');
  addEventListener('scroll', function () { hdr.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
})();

/* Banner poster tự chạy: 5 giây một poster */
(function () {
  var root = document.getElementById('slider');
  if (!root) return;
  var slides = [].slice.call(root.querySelectorAll('.sl'));
  var dotsBox = root.querySelector('.slider__dots');
  var cur = 0, timer = null, paused = false;
  slides.forEach(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', 'Poster ' + (i + 1));
    b.addEventListener('click', function () { go(i); restart(); });
    dotsBox.appendChild(b);
  });
  var dots = [].slice.call(dotsBox.children);
  function go(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('is-on', k === cur); s.setAttribute('aria-hidden', k === cur ? 'false' : 'true'); });
    dots.forEach(function (d, k) { d.setAttribute('aria-selected', k === cur ? 'true' : 'false'); });
  }
  function start() { if (timer || matchMedia('(prefers-reduced-motion: reduce)').matches) return; timer = setInterval(function () { if (!paused) go(cur + 1); }, 5000); }
  function restart() { clearInterval(timer); timer = null; start(); }
  root.querySelector('.slider__nav--prev').addEventListener('click', function () { go(cur - 1); restart(); });
  root.querySelector('.slider__nav--next').addEventListener('click', function () { go(cur + 1); restart(); });
  root.addEventListener('mouseenter', function () { paused = true; });
  root.addEventListener('mouseleave', function () { paused = false; });
  document.addEventListener('visibilitychange', function () { paused = document.hidden; });
  /* Vuốt trái/phải trên điện thoại để chuyển poster */
  var sx = 0, sy = 0, tracking = false;
  root.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; tracking = true; paused = true; }, { passive: true });
  root.addEventListener('touchmove', function (e) {
    if (!tracking) return; var t = e.touches[0];
    if (Math.abs(t.clientX - sx) > Math.abs(t.clientY - sy) && Math.abs(t.clientX - sx) > 10 && e.cancelable) e.preventDefault();
  }, { passive: false });
  function endTouch(e) {
    if (!tracking) return; tracking = false;
    var t = (e.changedTouches && e.changedTouches[0]) || null;
    if (t) { var dx = t.clientX - sx, dy = t.clientY - sy; if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy) * 1.2) { go(cur + (dx < 0 ? 1 : -1)); } }
    paused = false; restart();
  }
  root.addEventListener('touchend', endTouch, { passive: true });
  root.addEventListener('touchcancel', function () { tracking = false; paused = false; }, { passive: true });
  go(0); start();
})();

/* Bộ lọc giá và dung tích (lọc ngay trên trang, không tải lại) */
(function () {
  var scope = document.querySelector('[data-filter-scope]');
  var box = scope && scope.querySelector('[data-filters]');
  if (!box) return;
  var cards = [].slice.call(scope.querySelectorAll('.card'));
  var PR = [['Hiển thị tất cả', 0, Infinity], ['Dưới 300.000đ', 0, 3e5], ['300.000đ - 600.000đ', 3e5, 6e5], ['600.000đ - 1.000.000đ', 6e5, 1e6], ['1.000.000đ - 2.000.000đ', 1e6, 2e6], ['2.000.000đ - 3.000.000đ', 2e6, 3e6], ['3.000.000đ - 5.000.000đ', 3e6, 5e6], ['5.000.000đ - 10.000.000đ', 5e6, 1e7], ['Trên 10.000.000đ', 1e7, Infinity]];
  var price = 0, vol = '';
  var q = function (n) { return box.querySelector('[data-fl="' + n + '"]'); };
  var volCount = {};
  cards.forEach(function (c) { var v = c.getAttribute('data-vol'); if (v) volCount[v] = (volCount[v] || 0) + 1; });
  var vols = Object.keys(volCount).sort(function (a, b) { return (parseFloat(a) || 0) - (parseFloat(b) || 0); });
  function label(v) { var n = parseFloat(v); return n >= 1000 && /ml$/.test(v) ? v + ' (' + String(n / 1000).replace('.', ',') + 'L)' : v; }
  function radio(name, val, text, n, checked) { return '<li><label><input type="radio" name="' + name + '" value="' + val + '"' + (checked ? ' checked' : '') + '><span>' + text + '</span>' + (n != null ? '<em>(' + n + ')</em>' : '') + '</label></li>'; }
  q('price').innerHTML = PR.map(function (r, i) { return radio('fl-price', i, r[0], null, i === 0); }).join('');
  q('vol').innerHTML = radio('fl-vol', '', 'Tất cả', null, true) + vols.map(function (v) { return radio('fl-vol', v, label(v), volCount[v], false); }).join('');
  if (!vols.length) q('vol').closest('details').hidden = true;
  if (matchMedia('(max-width:860px)').matches) box.querySelectorAll('details').forEach(function (d) { d.removeAttribute('open'); });
  function apply() {
    var r = PR[price], shown = 0;
    cards.forEach(function (c) {
      var p = +c.getAttribute('data-price'), ok = (price === 0 || (p > 0 && p >= r[1] && p < r[2])) && (!vol || c.getAttribute('data-vol') === vol);
      c.hidden = !ok; if (ok) shown++;
    });
    [].forEach.call(scope.querySelectorAll('.grid'), function (g) {
      var any = !!g.querySelector('.card:not([hidden])'); g.hidden = !any;
      var h = g.previousElementSibling; if (h && /allp__h|wine-tier/.test(h.className)) h.hidden = !any;
    });
    [].forEach.call(scope.querySelectorAll('.wine-group'), function (g) { g.hidden = !g.querySelector('.card:not([hidden])'); });
    var on = price !== 0 || vol !== '';
    q('count').innerHTML = on ? 'Tìm thấy <b>' + shown + '</b> sản phẩm' : '';
    q('reset').hidden = !on;
    var e = scope.querySelector('[data-fl="empty"]'); if (e) e.hidden = shown > 0;
  }
  box.addEventListener('change', function (e) {
    if (e.target.name === 'fl-price') price = +e.target.value;
    if (e.target.name === 'fl-vol') vol = e.target.value;
    apply();
  });
  q('reset').addEventListener('click', function () {
    price = 0; vol = '';
    box.querySelectorAll('input').forEach(function (i) { i.checked = (i.name === 'fl-price' && i.value === '0') || (i.name === 'fl-vol' && i.value === ''); });
    apply();
  });
})();

/* Phóng to ảnh sản phẩm theo con trỏ chuột (chỉ máy có chuột) */
(function () {
  var img = document.getElementById('pd-main');
  if (!img || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var box = img.parentElement, Z = 2.6;
  box.classList.add('zoomable');
  function move(e) {
    var r = box.getBoundingClientRect();
    var x = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100));
    var y = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100));
    img.style.transformOrigin = x + '% ' + y + '%';
  }
  box.addEventListener('mouseenter', function (e) { move(e); box.classList.add('is-zoom'); img.style.transform = 'scale(' + Z + ')'; });
  box.addEventListener('mousemove', move);
  box.addEventListener('mouseleave', function () { box.classList.remove('is-zoom'); img.style.transform = ''; });
})();

/* Mô tả sản phẩm: thu gọn, bấm Xem thêm / Thu gọn */
(function () {
  var body = document.getElementById('pdx-body'), btn = document.getElementById('pdx-toggle');
  if (!body || !btn) return;
  if (body.scrollHeight < 300) return;
  body.classList.add('is-collapsed'); btn.hidden = false;
  btn.addEventListener('click', function () {
    var open = body.classList.toggle('is-collapsed') === false;
    btn.textContent = open ? 'Thu gọn' : 'Xem thêm';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) body.closest('section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();

/* Đo lượt bấm liên hệ (chỉ chạy khi đã nạp Google Analytics) */
document.addEventListener('click', function (e) {
  if (typeof window.gtag !== 'function') return;
  var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
  var h = a.getAttribute('href') || '', m = h.indexOf('tel:') === 0 ? 'goi_dien' : /zalo\.me/.test(h) ? 'zalo' : /m\.me|messenger/.test(h) ? 'messenger' : /maps\.app\.goo\.gl|google\.[a-z.]+\/maps/.test(h) ? 'google_maps' : /facebook\.com/.test(h) ? 'facebook' : '';
  if (m) window.gtag('event', 'lien_he', { phuong_thuc: m, vi_tri: location.pathname });
});
