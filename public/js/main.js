(function () {
  // Cổng xác nhận 18+
  var gate = document.getElementById('agegate');
  try {
    if (gate && localStorage.getItem('qv-18') !== '1') {
      gate.hidden = false; document.body.classList.add('lock');
      document.getElementById('ag-yes').focus();
      document.getElementById('ag-yes').addEventListener('click', function () {
        localStorage.setItem('qv-18', '1'); gate.hidden = true; document.body.classList.remove('lock');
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
