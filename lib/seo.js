// SEO: tiêu đề, mô tả, từ khóa, trang thương hiệu, dữ liệu có cấu trúc (JSON-LD)
const site = require('../data/site');

const slugify = s => String(s).toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const vnd = n => n.toLocaleString('vi-VN') + 'đ';
const nv = p => (p.volume && !p.name.includes(p.volume) ? p.name + ' ' + p.volume : p.name);
const up = s => s.charAt(0).toUpperCase() + s.slice(1);

// Loại hàng dùng trong tiêu đề/từ khóa theo danh mục
const KIND = { 'whisky': 'whisky', 'whisky-my': 'whisky', 'whisky-nhat': 'whisky', brandy: 'cognac', vodka: 'vodka', 'ruou-mo-nhat': 'rượu mơ', sake: 'sake', 'bia-nhap-khau': 'bia', 'ruou-pha-che': 'rượu', 'vang-champagne': 'rượu vang', 'qua-tang': 'hộp quà rượu' };
// Cách người Việt hay gọi tên nước/xuất xứ khi tìm bia
const ALIAS = { 'Séc': ['bia Tiệp', 'bia Séc', 'bia Czech'], 'Đức': ['bia Đức'], 'Bỉ': ['bia Bỉ'], 'Hà Lan': ['bia Hà Lan'], 'Slovakia': ['bia Slovakia'], 'Tây Ban Nha': ['bia Tây Ban Nha'], 'Mexico': ['bia Mexico'], 'Nhật Bản': ['bia Nhật'], 'Pháp': ['bia Pháp'] };

const CAT_SEO = {
  'whisky': ['Whisky Scotland nhập khẩu chính hãng: Macallan, Chivas, Johnnie Walker, Glenfiddich', 'Mua rượu whisky Scotland nhập khẩu chính hãng: Macallan, Chivas, Johnnie Walker, Glenlivet, Glenfiddich, Balvenie, Mortlach. Tư vấn tại Rượu Quang Vân, Nam Định.'],
  'whisky-my': ['Whisky Mỹ: Jack Daniel\'s, Jim Beam nhập khẩu chính hãng', 'Rượu whisky Mỹ, bourbon và Tennessee whiskey: Jack Daniel\'s Old No.7, Jim Beam White Label 1000ml. Giá tốt tại Rượu Quang Vân, Nam Định.'],
  'whisky-nhat': ['Whisky Nhật Bản: Hibiki, Nikka, Suntory nhập khẩu chính hãng', 'Rượu whisky Nhật Bản Hibiki Harmony, Hibiki 17, Black Nikka, Nikka Samurai, Suntory Old nhập khẩu chính hãng tại Rượu Quang Vân, Nam Định.'],
  'sake': ['Rượu Sake Nhật Bản Dassai, Sanran nhập khẩu chính hãng', 'Sake Nhật Bản Dassai 23 Junmai Daiginjo, Sanran Daiginjo, Sanran Junmai Daiginjo Yumesasara nhập khẩu tại Rượu Quang Vân, Nam Định.'],
  'brandy': ['Cognac Hennessy VS, VSOP, XO, Rémy Martin, Martell chính hãng', 'Mua cognac, brandy nhập khẩu chính hãng: Hennessy VS, VSOP, XO, Rémy Martin, Martell. Tư vấn tại Rượu Quang Vân, Nam Định.'],
  'vodka': ['Rượu vodka nhập khẩu: Beluga, Smirnoff, Absolut, Danzka, Russian Standard', 'Rượu vodka nhập khẩu chính hãng: Beluga, Smirnoff, Absolut, Danzka, Russian Standard, Belenkaya, Akvadiv. Xem mô tả, thể tích, nồng độ tại Rượu Quang Vân.'],
  'ruou-mo-nhat': ['Rượu mơ Nhật Choya, Hakutsuru nhập khẩu', 'Rượu mơ Nhật umeshu Choya Single Year, Extra Years, Gold Edition, Hakutsuru nhập khẩu tại Rượu Quang Vân, Nam Định.'],
  'bia-nhap-khau': ['Bia nhập khẩu: bia Tiệp, bia Đức, bia Bỉ, Steiger, Paulaner, giá lẻ và giá thùng', 'Bia nhập khẩu chai, lon: Budweiser Budvar (bia Tiệp), Pilsner Urquell, Paulaner, Steiger, Chimay, Heineken, Corona. Giá lẻ và giá thùng 24 lon tại Rượu Quang Vân.'],
  'ruou-pha-che': ['Rượu pha chế: gin, rum, tequila, rượu mùi Baileys, Kahlúa, Jägermeister', 'Rượu pha chế nhập khẩu: Bombay Sapphire, Gordon\'s, Bacardí, Jose Cuervo, Baileys, Kahlúa, Cointreau, Jägermeister tại Rượu Quang Vân, Nam Định.'],
  'vang-champagne': ['Rượu vang nhập khẩu Ý, Pháp, Chile, Úc và Champagne chính hãng', 'Rượu vang đỏ, vang trắng, vang ngọt và Champagne nhập khẩu từ Ý, Pháp, Chile, Úc. Ghi chú vị rõ ràng, tư vấn tại Rượu Quang Vân, Nam Định.'],
  'qua-tang': ['Hộp quà rượu sang trọng biếu Tết, đối tác', 'Hộp quà rượu ngoại biếu Tết, lễ, đối tác: whisky, cognac, vang. Tư vấn chọn quà tại Rượu Quang Vân, Nam Định.']
};

const SINGLE = ['Macallan', 'The Glenlivet', 'Glenfiddich', 'Balvenie', 'Mortlach', 'Singleton'];
const loaiFor = p => {
  if (p.loai) return p.loai;
  switch (p.cat) {
    case 'whisky': return SINGLE.includes(p.sub) ? 'Single malt Scotch whisky' : 'Blended Scotch whisky';
    case 'whisky-my': return p.sub === 'Jim Beam' ? 'Bourbon whiskey' : 'Tennessee whiskey';
    case 'whisky-nhat': return 'Whisky Nhật Bản';
    case 'brandy': return 'Cognac';
    case 'vodka': return 'Vodka';
    case 'ruou-mo-nhat': return 'Rượu mơ Nhật';
    case 'sake': return 'Sake';
    case 'bia-nhap-khau': return 'Bia ' + p.kind;
    case 'ruou-pha-che': return 'Rượu pha chế';
    case 'vang-champagne': return 'Rượu vang';
    case 'qua-tang': return 'Hộp quà';
    default: return '';
  }
};
const tagsFor = p => {
  const kind = KIND[p.cat] || 'rượu', base = p.name.toLowerCase();
  const t = [(p.cat === 'bia-nhap-khau' ? 'bia ' : kind + ' ') + p.sub.toLowerCase(), base.startsWith(kind) ? base : kind + ' ' + base];
  if (p.volume && !base.includes(p.volume.toLowerCase())) t.push(`${base} ${p.volume}`);
  if (p.cat === 'bia-nhap-khau') { t.push('bia nhập khẩu', 'mua bia thùng', `bia ${p.kind}`); (ALIAS[p.origin] || []).forEach(a => t.push(a)); }
  else t.push(kind + ' nhập khẩu', 'chính hãng');
  if (p.origin) t.push((p.cat === 'bia-nhap-khau' ? 'bia ' : kind + ' ') + p.origin.toLowerCase());
  return [...new Set(t)];
};

const seoText = p => {
  const kind = KIND[p.cat] || 'rượu', vol = p.volume && !p.name.includes(p.volume) ? ' ' + p.volume : '';
  if (p.cat === 'bia-nhap-khau') {
    const alias = p.origin === 'Séc' ? 'bia Tiệp' : '';
    return `${p.name} là bia ${p.kind}${p.name.includes(p.volume) ? '' : ' ' + p.volume}${p.origin ? ' nhập khẩu từ ' + p.origin + (alias ? ' (còn gọi là ' + alias + ')' : '') : ' nhập khẩu'}. Rượu Quang Vân bán lẻ giá ${vnd(p.price)} và bán theo thùng ${p.qty} ${p.kind} giá ${vnd(p.casePrice)}. ${p.note ? p.note + '. ' : ''}Liên hệ showroom 59 Quang Trung, Nam Định để biết tình trạng hàng.`;
  }
  return `${p.name}${vol}${p.origin ? ', xuất xứ ' + p.origin : ''}${p.abv ? ', nồng độ ' + p.abv : ''}. ${up(kind)} nhập khẩu chính hãng tại Rượu Quang Vân, 59 Quang Trung, Nam Định.${p.price ? ' Giá tham khảo ' + vnd(p.price) + '.' : ' Liên hệ để được báo giá.'}`;
};

const productSeo = p => {
  const kind = KIND[p.cat] || 'rượu';
  if (p.cat === 'bia-nhap-khau') {
    const alias = (ALIAS[p.origin] || [])[0] || (p.origin ? 'bia ' + p.origin : 'bia nhập khẩu');
    return {
      title: `${nv(p)} | ${up(alias)} nhập khẩu giá ${vnd(p.price)} | Rượu Quang Vân`,
      description: `Mua bia ${p.name} ${p.kind}${p.name.includes(p.volume) ? '' : ' ' + p.volume} nhập khẩu${p.origin ? ' ' + p.origin : ''}: lẻ ${vnd(p.price)}, thùng ${p.qty} ${p.kind} ${vnd(p.casePrice)}. ${up(alias)} chính hãng tại Rượu Quang Vân, Nam Định.`.slice(0, 200)
    };
  }
  return {
    title: `${nv(p)} chính hãng${p.price ? ' giá ' + vnd(p.price) : ''} | Rượu Quang Vân`,
    description: `Mua ${nv(p)} nhập khẩu chính hãng${p.origin ? ', ' + kind + ' ' + p.origin : ''}${p.abv ? ', ' + p.abv : ''}${p.price ? ', giá ' + vnd(p.price) : ''}. Xem mô tả và tư vấn tại Rượu Quang Vân, 59 Quang Trung, Nam Định.`.slice(0, 200)
  };
};

// Trang thương hiệu: /thuong-hieu/<slug> (không gồm vang, vì vang chia theo nước)
const buildBrands = products => {
  const map = {};
  products.filter(p => p.cat !== 'vang-champagne' && p.cat !== 'qua-tang').forEach(p => {
    const slug = slugify(p.sub);
    (map[slug] = map[slug] || { slug, name: p.sub, items: [] }).items.push(p);
  });
  return Object.values(map).map(b => {
    const cats = {}; b.items.forEach(p => cats[p.cat] = (cats[p.cat] || 0) + 1);
    b.cat = Object.keys(cats).sort((x, y) => cats[y] - cats[x])[0];
    b.kind = KIND[b.cat] || 'rượu';
    b.label = up(b.kind) + ' ' + b.name;
    const prices = b.items.map(p => p.price).filter(Boolean);
    b.from = prices.length ? Math.min(...prices) : 0;
    const origins = [...new Set(b.items.map(p => p.origin).filter(Boolean))];
    b.origin = origins[0] || '';
    const alias = b.cat === 'bia-nhap-khau' && b.origin === 'Séc' ? 'bia Tiệp' : '';
    b.title = `${b.label} nhập khẩu chính hãng, ${b.items.length} sản phẩm | Rượu Quang Vân`;
    b.description = `${b.label}${b.origin ? ' (' + b.origin + ')' : ''} nhập khẩu: ${b.items.slice(0, 4).map(p => p.name).join(', ')}${b.items.length > 4 ? ' và nhiều hơn' : ''}.${b.from ? ' Giá từ ' + vnd(b.from) + '.' : ''}${alias ? ' ' + up(alias) + ' chính hãng.' : ''} Rượu Quang Vân, 59 Quang Trung, Nam Định.`.slice(0, 200);
    b.intro = `Rượu Quang Vân giới thiệu ${b.kind} ${b.name}${b.origin ? ' xuất xứ ' + b.origin : ''}${alias ? ' (' + alias + ')' : ''}, gồm ${b.items.length} sản phẩm nhập khẩu${b.from ? ', giá từ ' + vnd(b.from) : ''}. Bấm vào từng sản phẩm để xem thể tích, nồng độ và mô tả. Có thể đến showroom hoặc gọi để được tư vấn.`;
    return b;
  });
};

const abs = u => (u.startsWith('http') ? u : site.siteUrl + u);
const crumbs = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(url) })) });

const storeLd = () => ({
  '@context': 'https://schema.org', '@type': 'LiquorStore', name: site.name, alternateName: site.gbpName, hasMap: site.gbpUrl, sameAs: [site.gbpUrl], geo: { '@type': 'GeoCoordinates', latitude: site.geo[0], longitude: site.geo[1] }, areaServed: ['Nam Định', 'Ninh Bình', 'Hà Nam', 'Thái Bình'], url: site.siteUrl, image: site.siteUrl + '/images/logo.webp', logo: site.siteUrl + '/images/logo.webp',
  telephone: site.phone, email: site.email, priceRange: '₫₫',
  address: { '@type': 'PostalAddress', streetAddress: '59 Quang Trung', addressLocality: 'Nam Định', addressRegion: 'Ninh Bình', addressCountry: 'VN' },
  openingHours: 'Mo-Su 07:00-21:30', description: 'Showroom rượu ngoại, bia và vang nhập khẩu: whisky, cognac, vodka, rượu mơ Nhật, bia nhập khẩu.'
});
const websiteLd = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.siteUrl, potentialAction: { '@type': 'SearchAction', target: site.siteUrl + '/tim-kiem?q={search_term_string}', 'query-input': 'required name=search_term_string' } });

const productLd = (p, img, cat) => {
  const offers = [];
  if (p.price) offers.push({ '@type': 'Offer', name: p.casePrice ? 'Giá lẻ' : undefined, priceCurrency: 'VND', price: p.price, availability: 'https://schema.org/InStock', url: site.siteUrl + '/san-pham/' + p.slug, itemCondition: 'https://schema.org/NewCondition' });
  if (p.casePrice) offers.push({ '@type': 'Offer', name: `Giá thùng ${p.qty} ${p.kind}`, priceCurrency: 'VND', price: p.casePrice, availability: 'https://schema.org/InStock', url: site.siteUrl + '/san-pham/' + p.slug });
  return { '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.desc || seoText(p), image: abs(img), sku: p.stt ? 'BIA-' + String(p.stt).padStart(2, '0') : p.slug, brand: { '@type': 'Brand', name: p.sub }, category: cat ? cat.name : undefined, countryOfOrigin: p.origin || undefined, offers: offers.length ? (offers.length === 1 ? offers[0] : offers) : undefined };
};

const faqLd = list => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
module.exports = { faqLd, loaiFor, slugify, vnd, KIND, CAT_SEO, tagsFor, seoText, productSeo, buildBrands, crumbs, storeLd, websiteLd, productLd, abs };
