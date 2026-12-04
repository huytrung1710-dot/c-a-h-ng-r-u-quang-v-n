// Kiểm tra nhanh: chạy server thật và gọi mọi trang trong sitemap. Chạy: npm test
const { spawn } = require('child_process');
const path = require('path');
const port = 3900 + Math.floor(Math.random() * 90);
const child = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env: { ...process.env, PORT: port }, stdio: 'inherit' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let ok = true;
  try {
    const base = `http://localhost:${port}`;
    for (let i = 0; ; i++) { try { await fetch(base + '/healthz'); break; } catch (e) { if (i > 40) throw new Error('Server không khởi động được'); await sleep(250); } }
    const sm = await (await fetch(base + '/sitemap.xml')).text();
    const urls = [...sm.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map(m => m[1] || '/');
    urls.push('/tim-kiem?q=macallan', '/healthz', '/robots.txt');
    for (const u of urls) {
      const r = await fetch(base + u);
      if (r.status !== 200) { ok = false; console.error('LỖI', r.status, u); }
    }
    console.log(ok ? `OK: ${urls.length} trang đều trả về 200` : 'CÓ TRANG LỖI');
  } catch (e) { ok = false; console.error(e); }
  child.kill();
  process.exit(ok ? 0 : 1);
})();
