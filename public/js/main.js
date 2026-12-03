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

  // Thanh header đổ bóng khi cuộn
  var hdr = document.getElementById('hdr');
  addEventListener('scroll', function () { hdr.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
})();
