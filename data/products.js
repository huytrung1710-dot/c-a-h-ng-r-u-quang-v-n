// Dữ liệu MẪU. Thay giá, ảnh và mô tả bằng thông tin thật của showroom.
// shape: whisky | cognac | vodka | wine | champagne | liqueur | rum | gift
// price: số (VNĐ) hoặc null để hiện "Liên hệ"
const P = (cat, sub, name, price, shape, o = {}) => ({
  cat, sub, name, price, shape,
  volume: o.volume || '700ml', abv: o.abv || '40%', origin: o.origin || 'Scotland',
  glass: o.glass || '#3a2412', liquid: o.liquid || '#c98a2b', box: o.box || '#6b1d2f',
  accent: o.accent || '#d8b36a', label: o.label || '#f3ead6',
  featured: !!o.featured, desc: o.desc || ''
});

const list = [
  // Whisky - Macallan
  P('whisky', 'Macallan', 'Macallan 12 Năm Double Cask', 2450000, 'whisky', { box: '#8d2332', liquid: '#c47a1c', origin: 'Scotland', featured: true, desc: 'Ủ trong thùng sồi Tây Ban Nha và sồi Mỹ, cho hương vani, gừng và trái cây khô.' }),
  P('whisky', 'Macallan', 'Macallan 12 Colour Collection', 2250000, 'whisky', { box: '#e8dca8', liquid: '#d99a2b', label: '#fff', accent: '#8a6b2a' }),
  P('whisky', 'Macallan', 'Macallan 15 Năm Double Cask', 4300000, 'whisky', { box: '#8d2332', liquid: '#b86a15' }),
  P('whisky', 'Macallan', 'Macallan Lumina', 3700000, 'whisky', { box: '#2f5a3a', liquid: '#c88a22' }),
  P('whisky', 'Macallan', 'Macallan Concept No 2', 8100000, 'whisky', { box: '#2b2a55', liquid: '#b8741b', accent: '#9aa3ff' }),
  P('whisky', 'Macallan', 'Macallan 18 Năm Double Cask', 18900000, 'whisky', { box: '#1c1416', liquid: '#8f4a10', featured: true }),
  // Chivas
  P('whisky', 'Chivas', 'Chivas Regal 12 Năm', 780000, 'whisky', { glass: '#2c2417', liquid: '#c98a2b', box: '#5b3a12', featured: true, desc: 'Blended Scotch mượt mà, hương mật ong và táo chín.' }),
  P('whisky', 'Chivas', 'Chivas Regal 18 Năm', 1850000, 'whisky', { liquid: '#a96a1a', box: '#1b2340', accent: '#c9a45c' }),
  P('whisky', 'Chivas', 'Chivas Regal 25 Năm', 6200000, 'whisky', { liquid: '#8f5413', box: '#16120f' }),
  P('whisky', 'Chivas', 'Chivas Extra 13 Năm Oloroso', 1150000, 'whisky', { liquid: '#a8561a', box: '#5a1424' }),
  // Hibiki
  P('whisky', 'Hibiki', 'Hibiki Harmony', 4200000, 'whisky', { origin: 'Nhật Bản', glass: '#b9c9a8', liquid: '#cf9a3a', box: '#171717', accent: '#c9a45c', featured: true, desc: 'Blended Nhật Bản với 24 mặt cắt trên chai, tượng trưng cho 24 tiết khí.' }),
  P('whisky', 'Hibiki', 'Hibiki 17 Năm', 24500000, 'whisky', { origin: 'Nhật Bản', glass: '#b9c9a8', liquid: '#9a5d1c', box: '#2a1a12' }),
  P('whisky', 'Hibiki', 'Hibiki 21 Năm', 39000000, 'whisky', { origin: 'Nhật Bản', glass: '#b9c9a8', liquid: '#7a3f12', box: '#0f0f12' }),
  // Johnnie Walker
  P('whisky', 'Johnnie Walker', 'Johnnie Walker Black Label', 650000, 'whisky', { glass: '#14100c', liquid: '#9a5a14', box: '#1a1a1a', label: '#222', accent: '#c9a45c' }),
  P('whisky', 'Johnnie Walker', 'Johnnie Walker Blue Label', 4500000, 'whisky', { glass: '#1c2a52', liquid: '#b88a2c', box: '#16224a', featured: true }),
  P('whisky', 'Johnnie Walker', 'Johnnie Walker Gold Label Reserve', 1650000, 'whisky', { liquid: '#d7a63a', box: '#7b5a14' }),
  // Ballantine's
  P('whisky', 'Ballantine\'s', 'Ballantine\'s 17 Năm', 1750000, 'whisky', { liquid: '#b97a22', box: '#1d2a44' }),
  P('whisky', 'Ballantine\'s', 'Ballantine\'s 21 Năm', 4100000, 'whisky', { liquid: '#a2661a', box: '#2a1a33' }),
  // Brandy
  P('brandy', 'Hennessy', 'Hennessy VSOP', 1650000, 'cognac', { origin: 'Pháp', liquid: '#a8561a', box: '#6b3a12', featured: true, desc: 'Cognac cân bằng, hương hoa quả khô, gỗ sồi và vani.' }),
  P('brandy', 'Hennessy', 'Hennessy XO', 4300000, 'cognac', { origin: 'Pháp', liquid: '#8f4510', box: '#1c1210', featured: true }),
  P('brandy', 'Hennessy', 'Hennessy Paradis', 19800000, 'cognac', { origin: 'Pháp', liquid: '#7a3a10', box: '#2a1a0e', accent: '#e0c27a' }),
  P('brandy', 'Rémy Martin', 'Rémy Martin VSOP', 1450000, 'cognac', { origin: 'Pháp', liquid: '#b0601a', box: '#7a1f1f' }),
  P('brandy', 'Rémy Martin', 'Rémy Martin XO', 3900000, 'cognac', { origin: 'Pháp', liquid: '#94501a', box: '#2a2a2f' }),
  P('brandy', 'Martell', 'Martell VSOP', 1500000, 'cognac', { origin: 'Pháp', liquid: '#a9581a', box: '#163a5a' }),
  P('brandy', 'Martell', 'Martell Cordon Bleu', 3300000, 'cognac', { origin: 'Pháp', liquid: '#8c4a14', box: '#13274a' }),
  // Vodka
  P('vodka', 'Absolut', 'Absolut Vodka Original', 420000, 'vodka', { origin: 'Thụy Điển', glass: '#dfeaf2', liquid: '#eef4f8', box: '#2a5a9a', accent: '#2a5a9a' }),
  P('vodka', 'Grey Goose', 'Grey Goose Original', 1100000, 'vodka', { origin: 'Pháp', glass: '#cfdbe6', liquid: '#e8f0f6', box: '#1d3b6b', featured: true }),
  P('vodka', 'Belvedere', 'Belvedere Pure', 1250000, 'vodka', { origin: 'Ba Lan', glass: '#d7e2ea', liquid: '#eef4f8', box: '#1a1a1a' }),
  // Pha chế
  P('ruou-pha-che', 'Jägermeister', 'Jägermeister', 520000, 'liqueur', { origin: 'Đức', abv: '35%', glass: '#1d4a2a', liquid: '#2a1a0a', box: '#e07a14', accent: '#e07a14' }),
  P('ruou-pha-che', 'Bacardi', 'Bacardi Carta Blanca', 380000, 'rum', { origin: 'Puerto Rico', glass: '#d7e2ea', liquid: '#f0f4f6', box: '#7a1a1a', abv: '37.5%' }),
  P('ruou-pha-che', 'Campari', 'Campari Bitter', 480000, 'liqueur', { origin: 'Ý', abv: '25%', glass: '#a8141f', liquid: '#b3101c', box: '#8a0f1a', accent: '#f1e4c8' }),
  // Vang/Champagne
  P('vang-champagne', 'Moët & Chandon', 'Moët & Chandon Impérial Brut', 1550000, 'champagne', { origin: 'Pháp', abv: '12%', glass: '#233a24', liquid: '#e8d9a0', box: '#2a2a2a', featured: true, desc: 'Champagne rực rỡ, hương táo xanh và lê, hợp tiệc chúc mừng.' }),
  P('vang-champagne', 'Veuve Clicquot', 'Veuve Clicquot Brut Yellow Label', 1750000, 'champagne', { origin: 'Pháp', abv: '12%', glass: '#2a3a1c', liquid: '#e8d28a', box: '#e0a014', accent: '#e0a014' }),
  P('vang-champagne', 'Penfolds', 'Penfolds Bin 389 Cabernet Shiraz', 2400000, 'wine', { origin: 'Úc', abv: '14.5%', volume: '750ml', glass: '#1a1014', liquid: '#4a0f1f', box: '#5a1a2a', featured: true }),
  P('vang-champagne', 'Penfolds', 'Penfolds Grange', 14500000, 'wine', { origin: 'Úc', abv: '14.5%', volume: '750ml', glass: '#14090c', liquid: '#3a0a18', box: '#1a1a1a' }),
  // Quà tặng
  P('qua-tang', 'Hộp quà', 'Hộp quà Chivas 18 Năm + 2 ly', 2350000, 'gift', { box: '#1b2340', liquid: '#a96a1a' }),
  P('qua-tang', 'Hộp quà', 'Hộp quà Hennessy VSOP', 1950000, 'gift', { box: '#6b3a12', liquid: '#a8561a' }),
  P('qua-tang', 'Hộp quà', 'Hộp quà Macallan 12 Năm', 3100000, 'gift', { box: '#8d2332', liquid: '#c47a1c', featured: true })
];

const slugify = s => s.toLowerCase()
  .replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

module.exports = list.map((p, i) => ({ id: i + 1, slug: slugify(p.name), ...p }));
module.exports.slugify = slugify;
