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
  'sake': ['Rượu Sake Nhật Bản Sanran nhập khẩu chính hãng', 'Sake Nhật Bản Sanran Daiginjo, Sanran Junmai Daiginjo Yumesasara nhập khẩu tại Rượu Quang Vân, Nam Định.'],
  'brandy': ['Cognac Hennessy VS, VSOP, XO, Rémy Martin, Martell chính hãng', 'Mua cognac, brandy nhập khẩu chính hãng: Hennessy VS, VSOP, XO, Rémy Martin, Martell. Tư vấn tại Rượu Quang Vân, Nam Định.'],
  'vodka': ['Rượu vodka nhập khẩu: Beluga, Smirnoff, Absolut, Danzka, Russian Standard', 'Rượu vodka nhập khẩu chính hãng: Beluga, Smirnoff, Absolut, Danzka, Russian Standard, Belenkaya, Akvadiv. Xem mô tả, thể tích, nồng độ tại Rượu Quang Vân.'],
  'ruou-mo-nhat': ['Rượu mơ Nhật Choya, Hakutsuru nhập khẩu', 'Rượu mơ Nhật umeshu Choya Single Year, Extra Years, Gold Edition, Hakutsuru nhập khẩu tại Rượu Quang Vân, Nam Định.'],
  'bia-nhap-khau': ['Bia nhập khẩu: bia Tiệp, bia Đức, bia Bỉ, Steiger, Paulaner, giá lẻ và giá thùng', 'Bia nhập khẩu chai, lon: Budweiser Budvar (bia Tiệp), Pilsner Urquell, Paulaner, Steiger, Chimay, Heineken, Corona. Giá lẻ và giá thùng 24 lon tại Rượu Quang Vân.'],
  'ruou-pha-che': ['Rượu pha chế: gin, rum, tequila, rượu mùi Baileys, Kahlúa, Jägermeister', 'Rượu pha chế nhập khẩu: Bombay Sapphire, Gordon\'s, Bacardí, Jose Cuervo, Baileys, Kahlúa, Cointreau, Jägermeister tại Rượu Quang Vân, Nam Định.'],
  'vang-champagne': ['Rượu vang nhập khẩu Ý, Pháp, Chile, Úc và Champagne chính hãng', 'Rượu vang đỏ, vang trắng, vang ngọt và Champagne nhập khẩu từ Ý, Pháp, Chile, Úc. Ghi chú vị rõ ràng, tư vấn tại Rượu Quang Vân, Nam Định.'],
  'qua-tang': ['Hộp quà rượu sang trọng biếu Tết, đối tác', 'Hộp quà rượu ngoại biếu Tết, lễ, đối tác: whisky, cognac, vang. Tư vấn chọn quà tại Rượu Quang Vân, Nam Định.']
};

const SINGLE = ['Macallan', 'The Glenlivet', 'Glenfiddich', 'Balvenie', 'Mortlach', 'Singleton'];

// Hương vị hiển thị khi rê chuột vào ảnh chai (thay cho phân loại)
const FLAVOR = [
  [/Macallan Oscuro/i, 'Nho khô, cam sô-cô-la, gỗ sồi sherry, hậu ngọt đầm'],
  [/Macallan.*(Amber Meadow)/i, 'Mật ong, vani, táo chín, hạnh nhân'],
  [/Macallan.*(Arabica)/i, 'Cà phê rang, sô-cô-la đen, caramel'],
  [/Macallan.*Night on Earth/i, 'Trái cây khô, gừng, quế, gỗ sồi'],
  [/Macallan.*(Classic Cut|Rare Cask)/i, 'Sô-cô-la đen, trái cây sấy, gia vị, gỗ sồi'],
  [/Macallan.*Estate/i, 'Cam quýt, mật ong, sô-cô-la, gỗ sồi'],
  [/Macallan.*(15|18)/i, 'Táo nướng, gừng, caramel, gỗ sồi, hậu dài'],
  [/Macallan/i, 'Vani, trái cây khô, gừng, gỗ sồi sherry'],
  [/Chivas.*(32|38)/i, 'Mật ong, hoa khô, trái cây chín, hậu dài'],
  [/Chivas.*25/i, 'Sô-cô-la đen, trái cây khô, gỗ sồi, mật ong'],
  [/Chivas.*21/i, 'Mật ong, hạnh nhân, trái cây khô, mượt'],
  [/Chivas.*(Blue)/i, 'Táo, mật ong, hạt dẻ, sô-cô-la'],
  [/Chivas.*18/i, 'Sô-cô-la, mật ong, trái cây chín, hoa thạch thảo'],
  [/Chivas.*Extra/i, 'Trái cây khô, vani, hạt dẻ, sherry'],
  [/Chivas/i, 'Mật ong, táo, vani, kem, ngọt mượt'],
  [/Johnnie Walker.*Blue/i, 'Mật ong, hoa hồng, khói nhẹ, sô-cô-la'],
  [/Johnnie Walker.*Platinum/i, 'Mật ong, hạnh nhân, vani, khói nhẹ'],
  [/Johnnie Walker.*XR/i, 'Vani, kẹo bơ cứng, mật ong, gỗ sồi'],
  [/Johnnie Walker.*Gold/i, 'Mật ong, kem, trái cây, hạnh nhân'],
  [/Johnnie Walker.*Green/i, 'Trái cây nhiệt đới, gỗ sồi, khói nhẹ, tiêu'],
  [/Johnnie Walker.*(Double Black)/i, 'Khói đậm, trái cây khô, gia vị, vani'],
  [/Johnnie Walker.*(Ruby)/i, 'Quả mọng đỏ, vani, khói nhẹ'],
  [/Johnnie Walker.*Black/i, 'Khói nhẹ, vani, trái cây khô, mật ong'],
  [/Johnnie Walker.*Red/i, 'Gia vị, táo, cam quýt, vị cay mạnh'],
  [/Ballantine'?s.*(17|21)/i, 'Mật ong, gỗ sồi, trái cây, vani'],
  [/Ballantine/i, 'Táo xanh, vani, hoa, mật ong'],
  [/Glenlivet.*(21)/i, 'Cam quýt, mật ong, trái cây khô, gỗ sồi'],
  [/Glenlivet.*(15)/i, 'Hạnh nhân, mật ong, gia vị, gỗ sồi Pháp'],
  [/Glenlivet.*Triple/i, 'Táo, lê, vani, hương hoa'],
  [/Glenlivet/i, 'Lê, trái cây tươi, vani, hoa nhài'],
  [/Singleton.*15/i, 'Táo nướng, mật ong, hạt dẻ, caramel'],
  [/Singleton/i, 'Trái cây chín, mật ong, vani, gỗ nhẹ'],
  [/Balvenie/i, 'Mật ong, vani, quả hạch, gỗ sồi'],
  [/Mortlach/i, 'Thịt hun khói, gia vị, trái cây khô, đậm đà'],
  [/Glenfiddich.*XX/i, 'Trái cây mùa hè, kẹo bông, gỗ sồi'],
  [/Glenfiddich.*IPA/i, 'Hoa bia, cam quýt, lê, thơm tươi'],
  [/Glenfiddich.*(18|21)/i, 'Táo nướng, gỗ sồi, gừng, quế, hậu dài'],
  [/Glenfiddich.*15/i, 'Mật ong, vani, trái cây khô, hạt dẻ'],
  [/Glenfiddich/i, 'Lê tươi, táo, vani, gỗ sồi nhẹ'],
  [/Passport/i, 'Ngọt nhẹ, mật ong, vani, dễ uống'],
  [/Hibiki/i, 'Mật ong, hoa anh đào, cam, gỗ đàn hương'],
  [/Yamazaki/i, 'Quả mọng đỏ, vani, quế, dừa, gỗ đàn hương'],
  [/Chapel Hill/i, 'Chanh, ổi xanh, cỏ tươi, chua nhẹ'],
  [/Tavernello/i, 'Lê, táo xanh, hoa trắng, nhẹ nhàng'],
  [/KIMI/i, 'Chanh dây, ổi, bưởi, tươi sáng'],
  [/Biscardo/i, 'Táo, đào, hoa trắng, tròn vị'],
  [/C[ôo]te Mas/i, 'Chanh, bưởi, hoa trắng, tươi mát'],
  [/Feudo Arancio|Tinchit/i, 'Cam quýt, đào, hoa trắng, khoáng nhẹ'],
  [/Banrock.*Moscato/i, 'Vải, đào, hoa cam, ngọt nhẹ'],
  [/Banrock.*Shiraz/i, 'Mận chín, quả mọng đen, vani, tannin mềm'],
  [/Black Nikka Clear/i, 'Vani, caramel, ngọt nhẹ, dễ uống'],
  [/Black Nikka/i, 'Vani, trái cây khô, caramel, gỗ nhẹ'],
  [/Nikka/i, 'Trái cây chín, vani, mật ong, khói nhẹ'],
  [/Suntory/i, 'Mạch nha, vani, trái cây, êm dịu'],
  [/Hennessy XO/i, 'Gỗ sồi, gia vị, trái cây khô, hạnh nhân'],
  [/Hennessy VSOP/i, 'Vani, hoa, gỗ sồi, trái cây chín'],
  [/Hennessy/i, 'Trái cây tươi, hoa, gỗ sồi nhẹ'],
  [/Jim Beam/i, 'Vani, caramel, ngô, gỗ sồi cháy'],
  [/Jack Daniel/i, 'Vani, caramel, gỗ sồi, khói than'],
  [/Beluga/i, 'Mượt, bánh mì nướng, sữa, hậu ngọt'],
  [/Absolut/i, 'Thanh, sạch, hương trái cây nhẹ'],
  [/Smirnoff|Russian Standard|Danzka|Alligator|X5|Ice Kube|Akvadiv|Belenkaya/i, 'Êm, sạch, hậu nhẹ, dễ pha'],
  [/Bacard/i, 'Vani, hạnh nhân, trái cây nhiệt đới nhẹ'],
  [/Kahl/i, 'Cà phê, vani, caramel, ngọt đậm'],
  [/Gordon|Bombay/i, 'Hoa bách xù, chanh, gia vị, thơm mát'],
  [/Baileys/i, 'Kem, sô-cô-la, vani, ngọt mượt'],
  [/Cuervo/i, 'Agave, cam quýt, tiêu, vani'],
  [/J[äa]germeister/i, 'Thảo mộc, cam thảo, gia vị, ngọt đắng'],
  [/Cointreau/i, 'Vỏ cam ngọt và đắng, hoa, thơm'],
  [/Choya.*(Shiso)/i, 'Mơ chua ngọt, lá tía tô thơm'],
  [/Choya.*(Green Tea|Uji)/i, 'Mơ ngọt, trà xanh thanh mát'],
  [/Choya.*(Honey)/i, 'Mơ ngọt, mật ong, êm dịu'],
  [/Choya.*(Yowanai)/i, 'Mơ chua ngọt, không cồn, dễ uống'],
  [/Choya|Hakutsuru|Kikkoman/i, 'Mơ chín chua ngọt, thơm, dễ uống'],
  [/Sanran|Dassai/i, 'Hoa quả, lê, gạo thơm, thanh tao'],
];
const flavorFor = p => {
  if (p.flavor) return p.flavor;
  const hit = FLAVOR.find(([re]) => re.test(p.name));
  if (hit) return hit[1];
  if (p.cat === 'bia-nhap-khau') {
    if (/đen|Dunkel/i.test(p.name)) return 'Mạch nha rang, cà phê, caramel';
    if (/Weiss|Hefe/i.test(p.name)) return 'Chuối, đinh hương, lúa mì, béo nhẹ';
    if (/Strong|Premium Strong/i.test(p.name)) return 'Mạch nha đậm, vị mạnh, hậu ngọt';
    if (/Chimay|Kristoffel/i.test(p.name)) return 'Mạch nha, trái cây, gia vị, ấm';
    return 'Mạch nha, hoa bia, tươi mát, dễ uống';
  }
  if (p.cat === 'vang-champagne') {
    if (/Champagne|Prosecco|Moscato|sủi/i.test(p.name + ' ' + p.sub)) return 'Bọt mịn, táo xanh, hoa trắng, tươi mát';
    if (/trắng/i.test(p.colour)) return 'Trái cây tươi, hoa trắng, chua nhẹ';
    if (/ngọt/i.test(p.colour)) return 'Trái cây chín, mật ong, ngọt dịu';
    return 'Trái cây đỏ chín, vani, tannin mềm';
  }
  return '';
};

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
module.exports = { faqLd, loaiFor, flavorFor, slugify, vnd, KIND, CAT_SEO, tagsFor, seoText, productSeo, buildBrands, crumbs, storeLd, websiteLd, productLd, abs };
