/* Hiệu ứng mùa lễ hội: tuyết / cánh hoa rơi, pháo giấy, pháo hoa và popup chúc mừng 7 giây. */
(function () {
  var m = document.body.className.match(/season-(\w+)/); if (!m) return;
  var S = m[1], cv = document.getElementById('sea-fx'); if (!cv) return;
  var ctx = cv.getContext('2d'), W, H, dpr;
  /* Đã tắt hiệu ứng rơi (cánh hoa, pháo giấy, pháo hoa) theo yêu cầu: giữ popup chúc mừng và trang trí tĩnh. */
  var reduce = true;
  function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); addEventListener('resize', size);
  var R = Math.random, ambient = [], conf = [], sparks = [], rockets = [];
  var PET = ['#ff9bb8', '#ffc2d4', '#ffd21f', '#ffe27a'];
  var CONF = S === 'xmas' ? ['#e8222a', '#1f9d55', '#ffd45a', '#ffffff', '#5aa9ff'] : ['#e8222a', '#ffd45a', '#ff9bb8', '#ffe27a', '#ffffff'];
  var AMB = W < 700 ? 28 : 60;
  function amb(init) {
    var o = { x: R() * W, y: init ? R() * H : -20, ph: R() * 6.28, vy: .5 + R() * 1.1 };
    if (S === 'xmas') { o.r = 1.4 + R() * 3; o.c = '#fff'; } else { o.r = 4 + R() * 5; o.c = PET[(R() * PET.length) | 0]; o.rot = R() * 6.28; o.vr = (R() - .5) * .06; }
    return o;
  }
  for (var i = 0; i < AMB; i++) ambient.push(amb(true));
  function cannon(side) {
    for (var i = 0; i < (W < 700 ? 50 : 90); i++) {
      var a = (side ? Math.PI - 0.35 : 0.35) + (R() - .5) * .9, sp = 9 + R() * 12;
      conf.push({ x: side ? W + 4 : -4, y: H + 4, vx: Math.cos(a) * sp * (side ? 1 : 1), vy: -Math.sin(a) * sp * 1.15, w: 6 + R() * 7, h: 3 + R() * 5, rot: R() * 6.28, vr: (R() - .5) * .4, c: CONF[(R() * CONF.length) | 0], life: 1 });
    }
  }
  function rocket() {
    rockets.push({ x: W * (.15 + R() * .7), y: H, ty: H * (.15 + R() * .3), vy: -(7 + R() * 3), c: ['#ffd45a', '#ff4d5e', '#ff9bb8', '#fff3c4', '#7dffb0'][(R() * 5) | 0] });
  }
  function boom(x, y, c) {
    for (var i = 0; i < 64; i++) { var a = i / 64 * 6.283 + R() * .1, sp = 2 + R() * 4.2; sparks.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: c }); }
  }
  var last = 0, running = true;
  function frame(t) {
    if (!running) return; requestAnimationFrame(frame);
    var dt = Math.min((t - last) / 16.7 || 1, 3); last = t;
    ctx.clearRect(0, 0, W, H);
    var k;
    for (k = 0; k < ambient.length; k++) {
      var o = ambient[k]; o.y += o.vy * dt; o.ph += .02 * dt; o.x += Math.sin(o.ph) * .6 * dt;
      if (o.y > H + 20) { ambient[k] = amb(false); continue; }
      ctx.fillStyle = o.c; ctx.globalAlpha = S === 'xmas' ? .85 : .9; ctx.beginPath();
      if (S === 'xmas') ctx.arc(o.x, o.y, o.r, 0, 6.283); else { o.rot += o.vr * dt; ctx.ellipse(o.x, o.y, o.r, o.r * .55, o.rot, 0, 6.283); }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (k = conf.length - 1; k >= 0; k--) {
      var c = conf[k]; c.vx *= .985; c.vy += .32 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vr * dt;
      if (c.y > H + 30) { conf.splice(k, 1); continue; }
      ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.fillStyle = c.c; ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * Math.abs(Math.cos(c.rot * 3)) + 1); ctx.restore();
    }
    for (k = rockets.length - 1; k >= 0; k--) {
      var r = rockets[k]; r.y += r.vy * dt; r.vy *= .985;
      ctx.fillStyle = r.c; ctx.fillRect(r.x - 1.5, r.y, 3, 10);
      if (r.y <= r.ty || r.vy > -2) { boom(r.x, r.y, r.c); rockets.splice(k, 1); }
    }
    ctx.globalCompositeOperation = 'lighter';
    for (k = sparks.length - 1; k >= 0; k--) {
      var s = sparks[k]; s.vx *= .985; s.vy = s.vy * .985 + .06 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= .014 * dt;
      if (s.life <= 0) { sparks.splice(k, 1); continue; }
      ctx.globalAlpha = s.life; ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(s.x, s.y, 2.2 * s.life + .4, 0, 6.283); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) running = false; else if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } });
  if (!reduce) requestAnimationFrame(frame);

  /* Popup chúc mừng ~7 giây, mỗi lượt truy cập một lần */
  var pop = document.getElementById('sea-pop'); if (!pop) return;
  var key = 'qv-pop-' + S, force = pop.getAttribute('data-force') === '1', done = false, timers = [];
  try { if (!force && sessionStorage.getItem(key)) return; } catch (e) {}
  function close() {
    if (done) return; done = true; timers.forEach(clearTimeout);
    pop.classList.remove('show'); pop.classList.add('hide'); setTimeout(function () { pop.hidden = true; }, 500);
  }
  function start() {
    try { sessionStorage.setItem(key, '1'); } catch (e) {}
    pop.hidden = false; void pop.offsetWidth; pop.classList.add('show');
    if (!reduce) {
      cannon(0); cannon(1);
      timers.push(setTimeout(function () { cannon(0); cannon(1); }, 900), setTimeout(function () { cannon(0); cannon(1); }, 2200), setTimeout(function () { cannon(0); cannon(1); }, 4000));
      if (S === 'tet') { for (var i = 0; i < 12; i++) timers.push(setTimeout(rocket, 250 + i * 480)); }
      else { for (var j = 0; j < 40; j++) ambient.push(amb(false)); timers.push(setTimeout(function () { ambient.length = AMB; }, 8000)); }
    }
    timers.push(setTimeout(close, 7000));
  }
  pop.querySelector('.sea-pop__x').addEventListener('click', close);
  pop.addEventListener('click', function (e) { if (e.target === pop) close(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  var gate = document.getElementById('agegate'), verified = false;
  try { verified = localStorage.getItem('qv-18') === '1'; } catch (e) {} if (!verified) verified = /(?:^|; )qv18=1/.test(document.cookie);
  if (gate && (!gate.hidden || !verified)) {
    var wait = function () { if (gate.hidden && document.body.className.indexOf('lock') < 0) { setTimeout(start, 500); } else setTimeout(wait, 300); }; wait();
  } else setTimeout(start, 600);
})();
