// ขนาดของฉากทั้งหมด หน่วยเป็นเมตร แก้ตรงนี้ที่เดียว แล้วรัน node build.mjs
// แกน x ไปทางขวา แกน y ขึ้นบน แกน z เข้าหาคนดู
export const GEAR = {
  R: 1.8, r: 1.5,             // รัศมีนอก รัศมีใน ของแถบเฟือง
  leg: 0.3,                   // ความสูงขาตรงใต้แถบโค้ง
  depth: 0.1,                 // ความหนา
  segments: 8, ribs: 5,       // จำนวนท่อนโค้ง และซี่กลางต่อท่อน
  teeth: [12, 38, 64, 90, 116, 142, 168],
  toothBase: 0.36, toothTop: 0.32, toothH: 0.2,
  letterCap: 0.2, letterFrom: 148, letterTo: 32,
};
export const BRACE = { reach: 0.62, inner: { x: 1.515, h: 1.05 }, outer: { x: 1.725, h: 0.8 }, ply: 0.008 };
export const BOX = { size: 0.25, gap: 0.022, wordGap: 0.075, z: 0.32, letterCap: 0.15, topPitch: 0.335 };
export const HEROES = [
  { tag: 'pink', name: 'สีชมพู', x: -2.95, z: 0.3, ry: 0.1, stand: 0.8 },
  { tag: 'red', name: 'สีแดง', x: -2.36, z: 0.22, ry: 0.04, stand: 0.8 },
  { tag: 'yellow', name: 'สีเหลือง', x: -1.8, z: 0.42, ry: -0.04, stand: 0.8 },
  { tag: 'green', name: 'สีเขียว', x: -2.66, z: 0.84, ry: 0.1, stand: 0.6 },
  { tag: 'blue', name: 'สีน้ำเงิน', x: -2.02, z: 0.84, ry: -0.02, stand: 0.6 },
];
export const TABLE = { x: 2.42, z: 0.62, w: 1.35, d: 0.6, h: 0.75 };
export const BOOTH = { x: 2.1, z: 0.6, w: 0.5, d: 0.36, h: 0.7, signW: 0.6, signH: 0.205, frameW: 0.4, frameH: 0.36, bar: 0.045 };
export const PERSON = 1.7;
