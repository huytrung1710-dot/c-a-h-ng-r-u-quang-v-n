// Gộp các phần bài mô tả sản phẩm (part*.js) và gắn vào từng sản phẩm theo tên (map.js).
// Nội dung viết riêng cho Rượu Quang Vân, dựa trên thông tin công khai của nhà sản xuất, không sao chép nguyên văn từ website khác.
const fs = require('fs'), path = require('path');
const families = {};
fs.readdirSync(__dirname).filter(f => /^part\d+\.js$/.test(f)).sort().forEach(f => Object.assign(families, require(path.join(__dirname, f))));
const map = require('./map');
const products = require('../products');
const list = Array.isArray(products) ? products : (products.products || []);
const out = {};
list.forEach(p => { const k = map[p.name]; if (families[p.slug]) out[p.slug] = families[p.slug]; else if (k && families[k]) out[p.slug] = families[k]; });
module.exports = out;
