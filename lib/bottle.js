// Tạo ảnh chai rượu dạng SVG (ảnh minh hoạ tạm). Thay bằng ảnh thật trong public/images/products/<slug>.webp
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function shapePath(shape) {
  switch (shape) {
    case 'cognac':    return { body: 'M-34 -70 Q-34 -92 -14 -100 L-14 -150 L14 -150 L14 -100 Q34 -92 34 -70 L38 90 Q38 110 20 112 L-20 112 Q-38 110 -38 90 Z', neck: -150, cork: true };
    case 'vodka':     return { body: 'M-30 -40 Q-30 -70 -12 -84 L-12 -150 L12 -150 L12 -84 Q30 -70 30 -40 L30 100 Q30 112 18 112 L-18 112 Q-30 112 -30 100 Z', neck: -150, cork: false };
    case 'wine':      return { body: 'M-26 -10 Q-26 -50 -9 -70 L-9 -150 L9 -150 L9 -70 Q26 -50 26 -10 L26 100 Q26 112 14 112 L-14 112 Q-26 112 -26 100 Z', neck: -150, cork: false };
    case 'champagne': return { body: 'M-32 10 Q-32 -40 -10 -80 L-10 -150 L10 -150 L10 -80 Q32 -40 32 10 L34 100 Q34 112 20 112 L-20 112 Q-34 112 -34 100 Z', neck: -150, cork: false };
    case 'liqueur':   return { body: 'M-38 -56 Q-38 -76 -16 -84 L-16 -126 L16 -126 L16 -84 Q38 -76 38 -56 L38 98 Q38 112 24 112 L-24 112 Q-38 112 -38 98 Z', neck: -126, cork: false };
    case 'rum':       return { body: 'M-32 -60 Q-32 -80 -12 -90 L-12 -140 L12 -140 L12 -90 Q32 -80 32 -60 L32 100 Q32 112 20 112 L-20 112 Q-32 112 -32 100 Z', neck: -140, cork: false };
    default:          return { body: 'M-34 -62 Q-34 -84 -12 -92 L-12 -140 L12 -140 L12 -92 Q34 -84 34 -62 L34 96 Q34 112 20 112 L-20 112 Q-34 112 -34 96 Z', neck: -140, cork: true };
  }
}

function bottleSvg(p, { small = false } = {}) {
  const sh = shapePath(p.shape === 'gift' ? 'whisky' : p.shape);
  const gift = p.shape === 'gift';
  const id = 'g' + p.id;
  const brand = esc((p.sub || p.name).toUpperCase().slice(0, 16));
  const line2 = esc(p.name.replace(p.sub || '', '').trim().slice(0, 18));
  const capColor = p.shape === 'champagne' ? p.accent : '#2a1d12';
  const bottle = `
  <g transform="translate(${gift ? 118 : 150} 215)">
    <path d="${sh.body}" fill="${p.glass}"/>
    <path d="${sh.body}" fill="url(#liq${id})" opacity=".92" transform="translate(0 6) scale(.9 .62)"/>
    <path d="${sh.body}" fill="url(#shine${id})"/>
    <rect x="-36" y="-18" width="72" height="78" rx="3" fill="${p.label}" opacity=".95"/>
    <rect x="-36" y="-18" width="72" height="5" fill="${p.accent}"/>
    <rect x="-36" y="55" width="72" height="5" fill="${p.accent}"/>
    <text x="0" y="12" text-anchor="middle" font-family="Georgia,serif" font-size="9.5" font-weight="700" fill="#2a1d12" letter-spacing="1">${brand}</text>
    <text x="0" y="28" text-anchor="middle" font-family="Georgia,serif" font-size="6.5" fill="#4a3a2a">${line2}</text>
    <text x="0" y="46" text-anchor="middle" font-family="Georgia,serif" font-size="6" fill="#4a3a2a">${esc(p.volume)} · ${esc(p.abv)}</text>
    <rect x="-13" y="${sh.neck - 12}" width="26" height="${sh.cork ? 22 : 30}" rx="3" fill="${capColor}"/>
  </g>`;
  const box = gift ? '' : `
  <g transform="translate(${gift ? 0 : 0} 0)">
    <rect x="22" y="95" width="108" height="240" rx="3" fill="${p.box}"/>
    <rect x="22" y="95" width="108" height="240" rx="3" fill="url(#boxshade${id})"/>
    <rect x="34" y="110" width="84" height="1.5" fill="${p.accent}" opacity=".8"/>
    <rect x="34" y="318" width="84" height="1.5" fill="${p.accent}" opacity=".8"/>
    <text x="76" y="200" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" fill="${p.accent}" letter-spacing="1.5">${brand.slice(0, 11)}</text>
    <text x="76" y="218" text-anchor="middle" font-family="Georgia,serif" font-size="7" fill="${p.accent}" opacity=".85">${esc(p.volume)}</text>
  </g>`;
  const giftBox = !gift ? '' : `
  <g>
    <rect x="30" y="150" width="240" height="190" rx="4" fill="${p.box}"/>
    <rect x="30" y="150" width="240" height="190" rx="4" fill="url(#boxshade${id})"/>
    <rect x="30" y="150" width="240" height="22" fill="${p.accent}" opacity=".9"/>
    <rect x="30" y="318" width="240" height="22" fill="${p.accent}" opacity=".9"/>
  </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${gift ? '16 70 268 290' : '8 54 190 308'}" role="img" aria-label="${esc(p.name)}"${small ? ' width="150" height="180"' : ''}>
  <defs>
    <linearGradient id="liq${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.liquid}"/><stop offset="1" stop-color="${p.liquid}" stop-opacity=".75"/></linearGradient>
    <linearGradient id="shine${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".25" stop-color="#fff" stop-opacity=".02"/><stop offset=".8" stop-color="#000" stop-opacity=".0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
    <linearGradient id="boxshade${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
    <radialGradient id="sh${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="${gift ? 150 : 150}" cy="342" rx="${gift ? 125 : 100}" ry="9" fill="url(#sh${id})"/>
  ${giftBox}${box}${bottle}
</svg>`;
}
module.exports = { bottleSvg };
