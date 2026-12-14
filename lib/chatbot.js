// Bot Messenger cho Fanpage: chào hỏi + báo giá từ dữ liệu website. Tư vấn do người thật trả lời.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const products = require('../data/products');
const site = require('../data/site');

const norm = s => String(s || '').toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const STOP = new Set(('ruou nam year years old yo the vang whisky gia bao nhieu tien chai la cua cho hoi ban shop anh chi a oi ad e em co khong k ko bn nhe nha ah ak ạ voi minh toi can muon biet xin vui long cua hang mua gium giup ml cl l lit lit 40 700ml 750ml 1000ml 500ml 700 750 1000 va hay hoac tu ve')
  .split(' '));
const ALIAS = [[/\bjohn den\b/g, 'johnnie walker black label'], [/\bjohn do\b/g, 'johnnie walker red label'], [/\bjohn vang\b/g, 'johnnie walker gold label'], [/\bjohn xanh la\b/g, 'johnnie walker green label'], [/\bjohn xanh\b/g, 'johnnie walker blue label'], [/\bjw\b/g, 'johnnie walker'], [/\bjohn\b/g, 'johnnie walker'], [/\bmac\b/g, 'macallan']];
const PRICE_INTENT = /\bgia\b|bao nhieu|\bbn\b|nhieu tien|bang gia|\bprice\b|may tien|bao nhieu tien/;
const GREET = /^(hi|hello|hey|alo|a lo|chao|xin chao|ad oi|admin oi|shop oi|shop|e oi|em oi|anh oi|chi oi|co ai khong|bạn ơi)\b/;

const index = products.map(p => ({ p, tokens: new Set(norm(p.name + ' ' + (p.sub || '')).split(' ').filter(Boolean)) }));
const vnd = n => n.toLocaleString('vi-VN') + 'đ';
const NOTE = 'Lưu ý: giá có thể thay đổi tùy từng thời điểm. Anh/chị liên hệ SĐT/Zalo ' + site.phone + ' để có ưu đãi tốt hơn ạ.';

function queryTokens(text) {
  let q = norm(text);
  ALIAS.forEach(([re, to]) => { q = q.replace(re, to); });
  return q.split(' ').filter(t => t && !STOP.has(t));
}
const VOCAB = new Set(); index.forEach(i => i.tokens.forEach(t => VOCAB.add(t)));
const known = t => VOCAB.has(t) || (t.length > 3 && [...VOCAB].some(x => x.length > 3 && x.startsWith(t)));
function findProducts(text) {
  const qt = queryTokens(text).filter(known);
  if (!qt.length) return { qt, hits: [] };
  const match = list => index.filter(({ tokens }) => list.every(t => tokens.has(t) || [...tokens].some(x => x.length > 3 && t.length > 3 && x.startsWith(t)))).map(h => h.p);
  let hits = match(qt);
  // Không khớp hết: thử bỏ bớt 1 từ (câu hỏi có từ thừa như "vậy", "sao")
  if (!hits.length && qt.length >= 3) for (let i = qt.length - 1; i >= 0 && !hits.length; i--) hits = match(qt.filter((_, j) => j !== i));
  return { qt, hits };
}
function line(p) {
  const price = p.price ? vnd(p.price) : 'Liên hệ';
  const vol = p.volume && !norm(p.name).includes(norm(p.volume)) ? ` (${p.volume})` : '';
  const cs = p.casePrice ? `, giá thùng ${vnd(p.casePrice)}` : '';
  const lim = p.limited ? `\n   ↳ ${p.limited}` : '';
  return `• ${p.name}${vol}: ${price}${cs}${lim}`;
}
function priceReply(text) {
  const { qt, hits } = findProducts(text);
  if (!qt.length) return null;
  if (!hits.length) return null;
  const shown = hits.slice(0, 6);
  const more = hits.length > shown.length ? `\n(Còn ${hits.length - shown.length} chai khác, anh/chị cho em tên cụ thể hơn để em báo đúng chai ạ.)` : '';
  return `Dạ, giá tham khảo tại Rượu Quang Vân:\n${shown.map(line).join('\n')}${more}\n\n${NOTE}\n(Tin nhắn tự động)`;
}
const GREETING = `Dạ, Rượu Quang Vân xin chào anh/chị ạ! 🥃\n\n• Anh/chị cần biết giá chai nào, cứ nhắn tên rượu kèm chữ "giá", ví dụ: "giá Macallan 12", em báo ngay.\n• Cần tư vấn chọn rượu, quà biếu hay đặt trước, anh/chị nhắn nội dung, nhân viên bên em sẽ trả lời trực tiếp ạ.\n\n📍 ${site.address}\n☎️ ${site.phone} (Zalo)\n🌐 ruouquangvan.com\n(Tin nhắn tự động)`;
const NOTFOUND = `Dạ, em chưa tìm thấy chai này trong danh sách. Anh/chị cho em tên đầy đủ hơn hoặc gọi ${site.phone} ạ, nhân viên sẽ phản hồi sớm.\n(Tin nhắn tự động)`;

// Trạng thái nhỏ: đã chào, lúc người thật trả lời, mid đã xử lý
const FILE = path.join(__dirname, '..', 'storage', 'chatbot.json');
let state = { greeted: {}, human: {} };
try { state = Object.assign(state, JSON.parse(fs.readFileSync(FILE, 'utf8'))); } catch (e) { /* chưa có */ }
const seen = new Set();
const save = () => { try { fs.mkdirSync(path.dirname(FILE), { recursive: true }); fs.writeFileSync(FILE, JSON.stringify(state)); } catch (e) { /* bỏ qua */ } };
const HOURS12 = 12 * 3600 * 1000;

// Trả về chuỗi cần gửi, hoặc null nếu để người thật trả lời
function decide(senderId, text, now = Date.now()) {
  if (state.human[senderId] && now - state.human[senderId] < HOURS12) return null; // nhân viên đang trả lời
  const q = norm(text);
  if (!q) return null;
  if (PRICE_INTENT.test(q)) {
    const r = priceReply(text);
    if (r) return r;
    return queryTokens(text).length ? NOTFOUND : null;
  }
  if (GREET.test(q) || q.split(' ').length <= 2) {
    if (state.greeted[senderId] && now - state.greeted[senderId] < HOURS12) return null;
    state.greeted[senderId] = now; save();
    return GREETING;
  }
  return null; // tư vấn: để người thật
}
function markHuman(recipientId, now = Date.now()) { state.human[recipientId] = now; save(); }

async function send(token, recipientId, text) {
  const r = await fetch('https://graph.facebook.com/v21.0/me/messages?access_token=' + encodeURIComponent(token), {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ recipient: { id: recipientId }, messaging_type: 'RESPONSE', message: { text } })
  });
  if (!r.ok) console.error('Messenger send lỗi:', r.status, await r.text());
}
function validSignature(req, secret) {
  const sig = req.get('x-hub-signature-256') || '';
  const want = 'sha256=' + crypto.createHmac('sha256', secret).update(req.rawBody || Buffer.alloc(0)).digest('hex');
  const a = Buffer.from(sig), b = Buffer.from(want);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function mount(app, express) {
  const VERIFY = process.env.FB_VERIFY_TOKEN, TOKEN = process.env.FB_PAGE_TOKEN, SECRET = process.env.FB_APP_SECRET;
  app.get('/messenger/webhook', (req, res) => {
    if (VERIFY && req.query['hub.mode'] === 'subscribe' && req.query['hub.verify_token'] === VERIFY) return res.status(200).send(req.query['hub.challenge']);
    res.sendStatus(403);
  });
  app.post('/messenger/webhook', express.json({ limit: '200kb', verify: (req, res, buf) => { req.rawBody = buf; } }), (req, res) => {
    if (!SECRET || !TOKEN) return res.sendStatus(503);
    if (!validSignature(req, SECRET)) return res.sendStatus(403);
    res.sendStatus(200);
    try {
      (req.body.entry || []).forEach(e => (e.messaging || []).forEach(ev => {
        const m = ev.message; if (!m) return;
        if (m.is_echo) { if (!m.app_id || String(m.app_id) !== String(process.env.FB_APP_ID || '')) markHuman(ev.recipient.id); return; }
        if (!m.text || seen.has(m.mid)) return;
        seen.add(m.mid); if (seen.size > 500) seen.delete(seen.values().next().value);
        const out = decide(ev.sender.id, m.text);
        if (out) send(TOKEN, ev.sender.id, out).catch(err => console.error('send:', err.message));
      }));
    } catch (err) { console.error('webhook:', err.message); }
  });
}
module.exports = { mount, decide, priceReply, findProducts, markHuman, GREETING };
