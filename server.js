const path = require('path');
const fs = require('fs');
const express = require('express');
const compression = require('compression');
const site = require('./data/site');
const products = require('./data/products');
const { bottleSvg } = require('./lib/bottle');
const seo = require('./lib/seo');
const policies = require('./data/policies');
products.forEach(p => { if (!p.tags || !p.tags.length) p.tags = seo.tagsFor(p); p.seoText = seo.seoText(p); });
const brands = seo.buildBrands(products);
const brandBySlug = slug => brands.find(b => b.slug === slug);
const brandOf = p => brands.find(b => b.name === p.sub && b.items.includes(p));

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(compression());
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d' }));

const beerNav = (() => { const m = {}; products.filter(p => p.cat === 'bia-nhap-khau').forEach(p => { const k = p.origin || 'Quốc gia khác'; (m[k] = m[k] || new Set()).add(p.sub); }); return Object.keys(m).sort((a, b) => (a === 'Quốc gia khác') - (b === 'Quốc gia khác') || a.localeCompare(b, 'vi')).map(c => ({ country: c, brands: [...m[c]].sort((a, b) => a.localeCompare(b, 'vi')) })); })();
app.locals.beerNav = beerNav;
app.locals.policyList = policies.map(p => ({ slug: p.slug, title: p.title }));
const ASSET_V = Date.now().toString(36);
const fmtPrice = p => (p ? p.toLocaleString('vi-VN') + ' ₫' : 'Liên hệ');
const fmtVnd = n => n.toLocaleString('vi-VN') + 'đ';
const catBySlug = slug => site.categories.find(c => c.slug === slug);
const byCat = slug => products.filter(p => p.cat === slug);
// Ảnh thật: public/images/products/<slug>.webp, <slug>-2.webp, <slug>-3.webp ... (tối đa 6). Không có thì dùng ảnh SVG minh hoạ.
const imgsFor = p => {
  if (!p) return ['/images/logo.webp'];
  const out = [];
  const key = p.stt ? 'bia-' + String(p.stt).padStart(2, '0') : p.slug; // bia: ảnh đặt tên theo STT, ví dụ bia-07.webp
  for (let i = 1; i <= 6; i++) {
    const name = key + (i === 1 ? '' : '-' + i) + '.webp';
    try {
      const mtime = Math.floor(fs.statSync(path.join(__dirname, 'public', 'images', 'products', name)).mtimeMs);
      out.push(`/images/products/${name}?v=${mtime}`);
    } catch (e) { if (i > 1) break; }
  }
  if (!out.length && p.stt) return ['/images/placeholder-bia.svg'];
  return out.length ? out : [`/anh/${p.slug}.svg?v=${ASSET_V}`];
};
const imgFor = p => imgsFor(p)[0];
// Ảnh thẻ sản phẩm: bản đã cắt sát chai (public/images/products/card/<key>.webp); không có thì dùng ảnh gốc.
const cardImgFor = p => {
  if (p) {
    const key = p.stt ? 'bia-' + String(p.stt).padStart(2, '0') : p.slug;
    try {
      const mtime = Math.floor(fs.statSync(path.join(__dirname, 'public', 'images', 'products', 'card', key + '.webp')).mtimeMs);
      return `/images/products/card/${key}.webp?v=${mtime}`;
    } catch (e) {}
  }
  return imgFor(p);
};
const articles = require('./data/articles');
// Ảnh chụp thật tại cửa hàng: public/images/products/real/<slug>-1.webp, -2.webp ...
const realImgsFor = p => {
  const out = [];
  for (let i = 1; i <= 8; i++) {
    const name = p.slug + '-' + i + '.webp';
    try { const m = Math.floor(fs.statSync(path.join(__dirname, 'public', 'images', 'products', 'real', name)).mtimeMs); out.push('/images/products/real/' + name + '?v=' + m); } catch (e) { break; }
  }
  return out;
};
const fmtCard = n => n ? n.toLocaleString('en-US') + 'đ' : 'Liên hệ';

// Giao diện theo mùa (giờ Việt Nam): Giáng sinh đến hết 25/12/2026, sau đó Tết đến hết 28/02/2027.
const SEASONS = [['tet', '2026-12-26', '2027-02-28']];
const seasonOf = req => {
  const q = req.query && req.query.season;
  if (q === 'off') return { id: '', force: true };
  if (q === 'xmas' || q === 'tet') return { id: q, force: true };
  const d = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
  const s = SEASONS.find(([, a, b]) => d >= a && d <= b);
  return { id: s ? s[0] : '', force: false };
};
app.use((req, res, next) => {
  const se = seasonOf(req);
  res.locals.season = se.id; res.locals.seasonForce = se.force;
  res.locals = Object.assign(res.locals, {
    site, fmtPrice, fmtVnd, imgFor, imgsFor, cardImgFor, fmtCard, products, assetV: ASSET_V, path: req.path,
    title: `${site.name} | ${site.tagline}`,
    description: 'Rượu Quang Vân: showroom rượu ngoại nhập khẩu. Whisky, cognac, vodka, vang và champagne, tư vấn tận tình.',
    canonical: site.siteUrl + req.path,
    ogImage: site.siteUrl + '/images/logo.webp', robots: '', schema: [], brandOf, loaiFor: seo.loaiFor, flavorFor: seo.flavorFor
  });
  next();
});

app.get('/healthz', (req, res) => res.type('text/plain').send('ok'));

// Ảnh chai SVG
app.get('/anh/:slug.svg', (req, res) => {
  const p = products.find(x => x.slug === req.params.slug);
  if (!p) return res.status(404).end();
  res.type('image/svg+xml').set('Cache-Control', 'public, max-age=604800').send(bottleSvg(p));
});

app.get('/', (req, res) => {
  const tabs = ['Chivas', 'Macallan', 'Hibiki'].map(sub => ({ sub, items: products.filter(p => p.sub === sub).slice(0, 5) }));
  const pick = slug => products.find(x => x.slug === slug) || products.find(x => x.featured);
  res.render('home', {
    title: 'Rượu Quang Vân | Rượu ngoại, bia nhập khẩu, whisky, vang tại Nam Định',
    description: 'Showroom Rượu Quang Vân, 59 Quang Trung, Nam Định: whisky, cognac, vodka, rượu mơ Nhật, rượu vang, bia nhập khẩu (bia Tiệp, bia Đức, Steiger...). Giá lẻ, giá thùng, tư vấn tận tình.',
    schema: [seo.storeLd(), seo.websiteLd()],
    brandList: brands.filter(b => b.items.length).sort((a, b) => b.items.length - a.items.length),
    hero: ['macallan-12-nam-double-cask', 'macallan-15-nam-double-cask', 'macallan-18-nam-double-cask'].map(pick),
    featured: products.filter(p => p.featured).slice(0, 8),
    tabs,
    allGroups: site.categories.map(c => ({ slug: c.slug, name: c.name, items: byCat(c.slug) })).filter(g => g.items.length),
    tiles: [
      ['Chivas', 'whisky', 'Chivas Regal'], ['Macallan', 'whisky', 'Macallan'], ['Hibiki', 'whisky-nhat', 'Hibiki'],
      ['Hennessy', 'brandy', 'Hennessy'], ['Johnnie Walker', 'whisky', 'Johnnie Walker'], ['Pháp', 'vang-champagne', 'Vang Pháp']
    ].map(([sub, cat, label], i) => ({ key: ['chivas','macallan','hibiki','hennessy','jw','champagne'][i], sub, cat, label, p: products.find(x => x.sub === sub) })),
    cats: site.categories.map(c => { const l = byCat(c.slug), real = x => !imgFor(x).startsWith('/anh/'); return { ...c, p: l.find(x => x.featured && real(x)) || l.find(real) || l.find(x => x.featured) || l[0], count: l.length }; })
  });
});

const HUBS = { whisky: ['Whisky', 'Whisky Scotland, Mỹ và Nhật Bản nhập khẩu chính hãng.'], 'ruou-nhat': ['Rượu Nhật', 'Rượu mơ Nhật Choya, Hakutsuru và sake Sanran nhập khẩu từ Nhật Bản.'] };
Object.keys(HUBS).forEach(hs => app.get('/' + hs, (req, res) => {
  const hubCats = site.categories.filter(c => c.groupSlug === hs).sort((a, b) => (a.slug === 'whisky-my') - (b.slug === 'whisky-my'));
  const cur = hubCats.find(c => c.slug === req.query.cat) || null;
  const sub = cur && cur.subs.includes(req.query.sub) ? req.query.sub : null;
  const sort = ['asc', 'desc'].includes(req.query.sort) ? req.query.sort : '';
  const all = hubCats.flatMap(c => byCat(c.slug));
  let items = all.filter(p => (!cur || p.cat === cur.slug) && (!sub || p.sub === sub));
  items = [...items].sort((a, b) => (!a.price - !b.price) || (sort === 'desc' ? -1 : 1) * ((a.price || 0) - (b.price || 0)));
  const index = hubCats.map(c => { const l = byCat(c.slug); return { slug: c.slug, name: c.name, count: l.length, subs: c.subs.map(n => ({ name: n, count: l.filter(p => p.sub === n).length })).filter(x => x.count) }; }).filter(g => g.count);
  res.render('hub-list', { hubSlug: hs, hubName: HUBS[hs][0], hubDesc: HUBS[hs][1], cur, sub, sort, items, index, total: all.length, title: `${sub || (cur ? cur.name : HUBS[hs][0])} nhập khẩu chính hãng | ${site.name}`, description: HUBS[hs][1], schema: [seo.crumbs([['Trang chủ', '/'], [HUBS[hs][0], '/' + hs]])] });
}));

app.get('/danh-muc/:slug', (req, res, next) => {
  const cat = catBySlug(req.params.slug);
  if (!cat) return next();
  const sub = cat.subs.includes(req.query.sub) ? req.query.sub : null;
  const sort = ['asc', 'desc'].includes(req.query.sort) ? req.query.sort : '';
  const xx = cat.slug === 'bia-nhap-khau' && beerNav.some(b => b.country === req.query.xx) ? req.query.xx : '';
  let items = byCat(cat.slug).filter(p => (!sub || p.sub === sub) && (!xx || (p.origin || 'Quốc gia khác') === xx));
  items = [...items].sort((a, b) => (!a.price - !b.price) || (sort === 'desc' ? -1 : 1) * ((a.price || 0) - (b.price || 0)));
  const wine = cat.slug === 'vang-champagne', side = !!cat.side;
  const groups = (wine || side) && items.length ? [{ name: '', id: 'tat-ca', tiers: [{ label: '', items }], count: items.length }] : null;
  const all = byCat(cat.slug);
  const index = cat.subs.map(n => ({ name: n, count: all.filter(p => p.sub === n).length })).filter(g => g.count);
  const cs = seo.CAT_SEO[cat.slug] || [`${cat.name} nhập khẩu`, cat.desc];
  const bk = sub && brands.find(b => b.name === sub && b.cat === cat.slug);
  res.render('category', { cat, wine, sub, sort, xx, items, groups, index, total: all.length, title: sub ? (bk ? bk.title : `${sub === 'trắng' ? 'Vang trắng' : sub} - ${cat.name} nhập khẩu | ${site.name}`) : `${cs[0]} | ${site.name}`, description: sub && bk ? bk.description : cs[1], schema: [seo.crumbs([['Trang chủ', '/'], [cat.name, '/danh-muc/' + cat.slug]])] });
});

const guides = require('./data/guides');
guides.forEach(g => app.get('/' + g.slug, (req, res) => {
  const brandLinks = (g.brands || []).map(n => brands.find(b => b.name === n)).filter(Boolean);
  res.render('guide', { g, brandLinks, title: g.title, description: g.description, schema: [seo.storeLd(), seo.faqLd(g.faq), seo.crumbs([['Trang chủ', '/'], ['Rượu ngoại Nam Định', '/ruou-ngoai-nam-dinh'], [g.h1, '/' + g.slug]])] });
}));
app.get('/ruou-ngoai-nam-dinh', (req, res) => {
  const faq = [
    ['Mua rượu ngoại ở đâu tại Nam Định?', `${site.name} (${site.gbpName} trên Google Maps) có showroom tại ${site.address}, mở cửa ${site.hours}. Gọi ${site.phone} để được tư vấn.`],
    ['Shop có bán bia nhập khẩu, rượu vang, whisky không?', 'Có. Showroom có whisky Scotland, Mỹ, Nhật, cognac, vodka, rượu mơ Nhật, sake, rượu vang, champagne và bia nhập khẩu (bia Tiệp, bia Đức, bia Bỉ...), bán lẻ và theo thùng.'],
    ['Khách ở tỉnh khác có thể đến mua không?', 'Có. Showroom ở trung tâm thành phố Nam Định, đường Quang Trung, thuận tiện cho khách từ Ninh Bình, Hà Nam, Thái Bình và các tỉnh lân cận. Nên gọi trước để giữ hàng.'],
    ['Làm sao biết rượu là hàng chính hãng?', 'Rượu Quang Vân nhập hàng chính hãng và tư vấn cách phân biệt rượu thật. Khách có thể xem trực tiếp tại showroom.']
  ];
  const picks = brands.filter(b => ['Macallan', 'Chivas', 'Hennessy', 'Beluga', 'Paulaner', 'Steiger', 'Choya', 'Budweiser Budvar', 'Johnnie Walker', 'Absolut'].includes(b.name));
  res.render('local', { faq, picks, title: 'Mua rượu ngoại, bia nhập khẩu tại Nam Định | Rượu Quang Vân', description: 'Rượu Quang Vân: địa chỉ mua rượu ngoại uy tín tại Nam Định (59 Quang Trung). Whisky, cognac, vodka, vang, rượu mơ Nhật, bia nhập khẩu. Giá lẻ, giá thùng, tư vấn tận tình.', schema: [seo.storeLd(), seo.faqLd(faq), seo.crumbs([['Trang chủ', '/'], ['Rượu ngoại Nam Định', '/ruou-ngoai-nam-dinh']])] });
});

app.get('/thuong-hieu/:slug', (req, res, next) => {
  const b = brandBySlug(req.params.slug);
  if (!b) return next();
  const others = brands.filter(x => x.cat === b.cat && x.slug !== b.slug).slice(0, 12);
  res.render('brand', { b, others, cat: catBySlug(b.cat), title: b.title, description: b.description, schema: [seo.crumbs([['Trang chủ', '/'], [catBySlug(b.cat).name, '/danh-muc/' + b.cat], [b.label, '/thuong-hieu/' + b.slug]])] });
});

// Đường dẫn cũ của sản phẩm đã đổi tên: chuyển vĩnh viễn (301) sang trang mới để không mất link
const OLD_SLUGS = { 'russian-standard-original': 'russian-standard-gold' };
app.get('/san-pham/:slug', (req, res, next) => {
  if (OLD_SLUGS[req.params.slug]) return res.redirect(301, '/san-pham/' + OLD_SLUGS[req.params.slug]);
  next();
});
app.get('/san-pham/:slug', (req, res, next) => {
  const p = products.find(x => x.slug === req.params.slug);
  if (!p) return next();
  // Sản phẩm tương tự: ưu tiên cùng thương hiệu, sau đó cùng loại (whisky gồm cả Nhật, Mỹ), mỗi nhóm xếp theo giá gần nhất
  const famOf = c => (/^whisky/.test(c) ? 'whisky' : c);
  const dist = x => (p.price && x.price ? Math.abs(x.price - p.price) : Number.MAX_SAFE_INTEGER);
  const sameFam = products.filter(x => x.id !== p.id && famOf(x.cat) === famOf(p.cat));
  const byPrice = (a, b) => dist(a) - dist(b);
  const sameBrand = sameFam.filter(x => x.sub === p.sub).sort(byPrice);
  const others = sameFam.filter(x => x.sub !== p.sub).sort(byPrice);
  const related = sameBrand.concat(others).slice(0, 5);
  const ps = seo.productSeo(p), pc = catBySlug(p.cat), pb = brandOf(p);
  res.render('product', { p, related, article: articles[p.slug] || null, realImgs: realImgsFor(p), galleryImgs: imgsFor(p).slice(1), cat: pc, brand: pb, title: ps.title, description: ps.description, ogImage: seo.abs(imgFor(p).split('?')[0]), schema: [seo.productLd(p, imgFor(p).split('?')[0], pc), seo.crumbs([['Trang chủ', '/'], [pc.name, '/danh-muc/' + pc.slug], ...(pb ? [[pb.label, '/thuong-hieu/' + pb.slug]] : []), [p.name, '/san-pham/' + p.slug]])] });
});

app.get('/tim-kiem', (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 60);
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const items = q ? products.filter(p => norm(p.name + ' ' + p.sub + ' ' + (p.tags || []).join(' ')).includes(norm(q))) : [];
  res.render('search', { q, items, robots: 'noindex,follow', title: `Tìm kiếm: ${q} | ${site.name}` });
});

app.get('/tin-tuc', (req, res) => res.render('news', { title: `Tin tức | ${site.name}` }));
app.get('/tin-tuc/:slug', (req, res, next) => {
  const a = site.news.find(n => n.slug === req.params.slug);
  if (!a) return next();
  res.render('article', { a, title: `${a.title} | ${site.name}`, description: a.excerpt });
});

app.get('/ve-cua-hang', (req, res) => res.render('about', { title: `Về cửa hàng chúng tôi | ${site.name}`, description: 'Rượu Quang Vân: cửa hàng rượu ngoại tại Nam Định từ năm 2001, hơn 70 mẫu whisky, hơn 70 mẫu vang, bia nhập khẩu và lẵng quà cao cấp.', schema: [seo.crumbs([['Trang chủ', '/'], ['Về cửa hàng chúng tôi', '/ve-cua-hang']])] }));
app.get('/chinh-sach', (req, res) => res.redirect(301, '/chinh-sach/' + policies[0].slug));
// Link ngắn nội bộ tới trang thống kê bán hàng (Google Apps Script). Không đưa vào menu, sitemap hay robots; chặn Google lập chỉ mục.
app.get('/thongke', (req, res) => {
  res.set('X-Robots-Tag', 'noindex, nofollow');
  res.redirect(302, 'https://script.google.com/macros/s/AKfycbwkG3I38FhdgRlUzPW9IglxUZTRTJcZQBt_9pbJLIsxBzfPQZ0VznGMiuCAjRImIakl/exec');
});
app.get('/chinh-sach/:slug', (req, res, next) => {
  const a = policies.find(p => p.slug === req.params.slug);
  if (!a) return next();
  res.render('policy', { a, list: policies, title: `${a.title} | ${site.name}`, description: `${a.title} tại ${site.name}, Nam Định.`, schema: [seo.crumbs([['Trang chủ', '/'], ['Chính sách mua hàng', '/chinh-sach'], [a.title, '/chinh-sach/' + a.slug]])] });
});
app.get('/lien-he', (req, res) => res.render('contact', { title: `Liên hệ | ${site.name}`, sent: req.query.sent === '1', error: req.query.error === '1' }));
const hits = new Map();
app.post('/lien-he', (req, res) => {
  const ip = req.ip, now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 3600e3);
  if (req.body.website || recent.length >= 5) return res.redirect('/lien-he?sent=1'); // honeypot / giới hạn tần suất
  const clean = s => String(s || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 500);
  const entry = { at: new Date().toISOString(), name: clean(req.body.name), phone: clean(req.body.phone), message: clean(req.body.message) };
  if (!entry.name || !/^[0-9+\s.-]{8,16}$/.test(entry.phone)) return res.redirect('/lien-he?error=1');
  recent.push(now); hits.set(ip, recent);
  try {
    fs.mkdirSync(path.join(__dirname, 'storage'), { recursive: true });
    fs.appendFileSync(path.join(__dirname, 'storage', 'contacts.jsonl'), JSON.stringify(entry) + '\n');
  } catch (e) { console.error('Không ghi được liên hệ:', e.message); }
  res.redirect('/lien-he?sent=1');
});

require('./lib/chatbot').mount(app, express);
app.get('/robots.txt', (req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /tim-kiem\nSitemap: ${site.siteUrl}/sitemap.xml\n`));
app.get('/sitemap.xml', (req, res) => {
  const urls = ['/', '/whisky', '/ruou-nhat', '/ruou-ngoai-nam-dinh', ...guides.map(g => '/' + g.slug), '/lien-he', '/ve-cua-hang', ...policies.map(p => '/chinh-sach/' + p.slug), '/tin-tuc',
    ...site.categories.map(c => '/danh-muc/' + c.slug),
    ...brands.map(b => '/thuong-hieu/' + b.slug),
    ...products.map(p => '/san-pham/' + p.slug),
    ...site.news.map(n => '/tin-tuc/' + n.slug)];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${site.siteUrl}${u}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join('')}</urlset>`);
});

app.use((req, res) => res.status(404).render('404', { title: `Không tìm thấy trang | ${site.name}` }));
process.on('uncaughtException', e => console.error('uncaughtException:', e));
process.on('unhandledRejection', e => console.error('unhandledRejection:', e));
app.use((err, req, res, next) => { console.error(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`, err); res.status(500).send('Đã có lỗi xảy ra. Vui lòng thử lại sau.'); });

app.listen(PORT, () => console.log(`${site.name} đang chạy tại http://localhost:${PORT}`));
