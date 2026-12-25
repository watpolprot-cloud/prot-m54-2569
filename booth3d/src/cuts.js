// แบบตัด วาดเป็น SVG จากขนาดใน dims.js หน่วยเป็นเซนติเมตร
import { GEAR, BRACE, BOX, BOOTH } from './dims.js';
import shapes from './assets/shapes.json';
const cm = (v) => +(v * 100).toFixed(1);
const f1 = (v) => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1));

function svg(w, h, body, vb = '') { return `<svg viewBox="${vb || `0 0 ${w} ${h}`}" role="img">${body}</svg>`; }
const txt = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
function dimH(x0, x1, y, s, side = 1) { return `<path class="d" d="M${x0} ${y - 5}v10M${x1} ${y - 5}v10M${x0} ${y}H${x1}"/>${txt((x0 + x1) / 2, y + (side > 0 ? 19 : -8), s)}`; }
function dimV(y0, y1, x, s, side = 1) { return `<path class="d" d="M${x - 5} ${y0}h10M${x - 5} ${y1}h10M${x} ${y0}V${y1}"/>${txt(x + side * 8, (y0 + y1) / 2 + 5, s, side > 0 ? 'start' : 'end')}`; }

function arcPiece() {
  const th = Math.PI / GEAR.segments / 2, R = cm(GEAR.R), r = cm(GEAR.r), k = 2.9, cx = 160, cy = 34 + R * k;
  const P = (q, a) => `${(cx + q * k * Math.sin(a)).toFixed(1)} ${(cy - q * k * Math.cos(a)).toFixed(1)}`;
  const hw = R * Math.sin(th) * k, iw = r * Math.sin(th) * k, yb = cy - r * k * Math.cos(th), H = R - r * Math.cos(th);
  return svg(320, 190, `<path class="red" d="M${P(R, -th)}A${R * k} ${R * k} 0 0 1 ${P(R, th)}L${P(r, th)}A${r * k} ${r * k} 0 0 0 ${P(r, -th)}Z"/>`
    + dimH(cx - hw, cx + hw, 22, f1(2 * R * Math.sin(th)), -1) + dimH(cx - iw, cx + iw, yb + 14, f1(2 * r * Math.sin(th))) + dimV(34, yb, cx + hw + 12, f1(H)).replace(/<text[^>]*>/, `<text x="${cx + hw + 14}" y="${yb + 16}" text-anchor="middle">`)
    + txt(cx, (34 + yb) / 2 + 2, `แถบกว้าง ${f1(R - r)}`));
}
function tooth() {
  const b = cm(GEAR.toothBase), t = cm(GEAR.toothTop), h = cm(GEAR.toothH), k = 4.2, cx = 160, y0 = 34, y1 = y0 + h * k;
  return svg(320, 152, `<path class="red" d="M${cx - (t / 2) * k} ${y0}H${cx + (t / 2) * k}L${cx + (b / 2) * k} ${y1}H${cx - (b / 2) * k}Z"/>` + dimH(cx - (t / 2) * k, cx + (t / 2) * k, 22, f1(t), -1) + dimH(cx - (b / 2) * k, cx + (b / 2) * k, y1 + 12, f1(b)) + dimV(y0, y1, cx + (b / 2) * k + 14, f1(h)));
}
function rects(list, k, H, cls) { // list: [w,h,label]
  let x = 0; const gap = 62, W = list.reduce((s, q) => s + q[0] * k, 0) + gap * (list.length - 1); x = (320 - W - 20) / 2;
  return svg(320, H, list.map(([w, h, c]) => { const s = `<rect class="${c || cls}" x="${x}" y="12" width="${w * k}" height="${h * k}"/>` + dimH(x, x + w * k, 12 + h * k + 12, f1(w)) + dimV(12, 12 + h * k, x + w * k + 12, f1(h)); x += w * k + gap; return s; }).join(''));
}
function braces() {
  const k = 1.42, y1 = 12 + cm(BRACE.inner.h) * k, u = cm(BRACE.reach) * k; let x = 42;
  return svg(320, y1 + 40, [BRACE.inner, BRACE.outer].map((b, i) => { const h = cm(b.h) * k, s = `<path class="card" d="M${x} ${y1}V${y1 - h}L${x + u} ${y1 - 3 * k}V${y1}Z"/>` + dimV(y1 - h, y1, x - 12, f1(cm(b.h)), -1) + dimH(x, x + u, y1 + 12, f1(cm(BRACE.reach))) + txt(x + u / 2 + 24, 30, i ? 'ตัวนอก' : 'ตัวใน'); x += u + 74; return s; }).join(''));
}
function sheet() {
  const k = 3.4, S = cm(BOX.size), W = 77 * k, H = 52 * k, x = 22, y = 12; let c = '';
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) c += `<rect class="cut" x="${x + i * S * k}" y="${y + j * S * k}" width="${S * k}" height="${S * k}"/>` + txt(x + (i + 0.5) * S * k, y + (j + 0.5) * S * k + 5, '25 x 25').replace('<text', '<text class="on"');
  return svg(320, H + 44, `<rect class="blue" x="${x}" y="${y}" width="${W}" height="${H}"/>${c}` + dimH(x, x + W, y + H + 12, '77') + dimV(y, y + H, x + W + 10, '52'));
}
function heroes() {
  const k = 0.86; let x = 7; const y1 = 146;
  return svg(320, 172, ['pink', 'red', 'yellow', 'green', 'blue'].map((t) => {
    const s = shapes.heroes[t], w = cm(s.w) * k, cx = x + w / 2, d = s.pts.map(([a, b], i) => `${i ? 'L' : 'M'}${(cx + a * 100 * k).toFixed(1)} ${(y1 - b * 100 * k).toFixed(1)}`).join('') + 'Z';
    x += w + 6.5; return `<path class="card" d="${d}"/>` + txt(cx, y1 + 19, `${Math.round(cm(s.w))} x ${Math.round(cm(s.h))}`).replace('<text', '<text class="s"');
  }).join(''));
}
export const CUTS = () => [
  { t: 'ท่อนโค้ง', n: 'ลัง 16 แผ่น กระดาษแดง 8 แผ่น', s: arcPiece(), d: ['วาดโค้งด้วยเชือกผูกดินสอ จากจุดหมุนเดียวกัน', 'รัศมีนอก 180 ซม. รัศมีใน 150 ซม.', 'ทำแผ่นแรกเป็นแม่แบบ แล้วทาบตัดที่เหลือ'] },
  { t: 'ฟันเฟือง', n: 'ลัง 14 แผ่น กระดาษแดง 7 ชิ้น', s: tooth(), d: ['กระดาษแดง 1 แผ่น ตัดได้ 4 ชิ้น', 'ประกอบให้หนา 10 ซม. เท่าแถบเฟือง'] },
  { t: 'ขาเฟือง และซี่กลาง', n: 'ขา ลัง 4 แผ่น กระดาษแดง 2 ชิ้น', s: rects([[30, 30, 'red'], [29, 9, 'card']], 3.1, 140), d: ['ซี่กลาง 29 x 9 ซม. ใช้ 46 ชิ้น', 'ท่อนโค้งท่อนละ 5 ชิ้น ขาเฟืองข้างละ 3 ชิ้น'] },
  { t: 'แถบขอบเฟือง', n: 'ลังกว้าง 10 ซม. ยาวรวม 14.4 ม.', s: rects([[77, 13, 'red']], 3, 88), d: ['กระดาษแดงกว้าง 13 ซม. พับทับด้านละ 1.5 ซม.', 'ใช้ 20 เส้น ได้จากเศษท่อนโค้ง 8 เส้น และกระดาษใหม่ 3 แผ่น'] },
  { t: 'ขายันสามเหลี่ยม', n: 'แบบละ 2 แผ่น ลังซ้อน 2 ชั้น', s: braces(), d: ['ตัวนอกเตี้ยกว่า เพราะขอบเฟืองโค้งเข้า', 'ติดด้านตั้งฉากเข้ากับหลังเฟือง'] },
  { t: 'แผ่นประกบรอยต่อ', n: 'ลังรวม 9 แผ่น', s: rects([[26, 20, 'card'], [18, 20, 'card']], 4, 134), d: ['26 x 20 ซม. 7 แผ่น ใช้ระหว่างท่อนโค้ง', '18 x 20 ซม. 2 แผ่น ใช้ต่อกับขาเฟือง'] },
  { t: 'กระดาษหุ้มกล่อง', n: 'กระดาษน้ำเงิน 10 แผ่น ได้ 60 ชิ้น', s: sheet(), d: ['แผ่นละ 6 ชิ้น กล่องละ 5 ด้าน', 'ใช้ครบพอดี ลองตัด 1 แผ่นก่อน'] },
  { t: 'แผ่นฮีโร่', n: 'ลัง 5 แผ่น กว้าง x สูง', s: heroes(), d: ['ภาพกว้างรวมขอบขาวข้างละราว 2 ซม.', 'ขาตั้งด้านหลัง ลึก 33 ซม.'] },
  { t: 'ตู้ถ่ายรูป', n: 'ด้านหน้า และด้านข้าง', s: rects([[cm(BOOTH.w), cm(BOOTH.h), 'white'], [cm(BOOTH.d), cm(BOOTH.h), 'white']], 2.2, 206), d: ['ป้ายบนตู้ 60 x 20.5 ซม.', 'กรอบจอ 40 x 36 ซม. แถบกว้าง 4.5 ซม.'] },
];
