import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { GEAR, BRACE, BOX, HEROES, TABLE, BOOTH, PERSON } from './dims.js';
import shapes from './assets/shapes.json';

const rad = THREE.MathUtils.degToRad;
const T = 0.004; // ความหนาลัง 1 ชั้น

/* ---------- เรขาคณิตพื้นฐาน ---------- */
const flat = (g) => (g.index ? g.toNonIndexed() : g);
const merge = (list) => mergeGeometries(list.map(flat));
function boxGeo(w, h, d, x = 0, y = 0, z = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rz) g.rotateZ(rz);
  return g.translate(x, y, z);
}
function plate(pts, depth, z) {
  return new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth, bevelEnabled: false }).translate(0, 0, z);
}
/** กระดาษหุ้ม: มีด้านหน้ากับขอบรอบ ไม่มีด้านหลัง */
function wrapper(pts, z0, z1) {
  const front = flat(new THREE.ShapeGeometry(new THREE.Shape(pts))).translate(0, 0, z1);
  const p = [], n = [], uv = [], N = pts.length;
  const edge = pts.map((a, i) => { const d = pts[(i + 1) % N].clone().sub(a).normalize(); return new THREE.Vector2(d.y, -d.x); });
  const soft = (a, b) => (a.dot(b) > 0.95 ? a.clone().add(b).normalize() : b); // เกลี่ยเงาตรงส่วนโค้ง
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % N], na = soft(edge[(i + N - 1) % N], edge[i]), nb = soft(edge[(i + 1) % N], edge[i]);
    for (const [q, z, m] of [[a, z0, na], [b, z0, nb], [b, z1, nb], [a, z0, na], [b, z1, nb], [a, z1, na]]) {
      p.push(q.x, q.y, z); n.push(m.x, m.y, 0); uv.push(0, 0);
    }
  });
  const side = new THREE.BufferGeometry();
  side.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  side.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  side.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return mergeGeometries([front, side]);
}
function sector(a0, a1, ro, ri, n = 18) {
  const out = [];
  for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; out.push(new THREE.Vector2(ro * Math.cos(a), GEAR.leg + ro * Math.sin(a))); }
  for (let i = n; i >= 0; i--) { const a = a0 + ((a1 - a0) * i) / n; out.push(new THREE.Vector2(ri * Math.cos(a), GEAR.leg + ri * Math.sin(a))); }
  return out;
}
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => new THREE.Vector2(x, y));

/** ตัวอักษรนูนจากเส้นขอบฟอนต์ Prompt Bold สูงเท่ากับ cap อยู่กึ่งกลาง */
function glyph(ch, cap, depth = 0.003) {
  const { w, d } = shapes.glyphs[ch], path = new THREE.ShapePath();
  const X = (v) => (v - w / 2) * cap, Y = (v) => (v - 0.5) * cap;
  for (const [op, ...v] of d) {
    if (op === 'moveTo') path.moveTo(X(v[0]), Y(v[1]));
    else if (op === 'lineTo') path.lineTo(X(v[0]), Y(v[1]));
    else if (op === 'curveTo') path.bezierCurveTo(X(v[0]), Y(v[1]), X(v[2]), Y(v[3]), X(v[4]), Y(v[5]));
    else if (op === 'qCurveTo') {
      for (let i = 0; i < v.length - 2; i += 2) {
        const last = i + 4 >= v.length;
        const ex = last ? v[i + 2] : (v[i] + v[i + 2]) / 2, ey = last ? v[i + 3] : (v[i + 1] + v[i + 3]) / 2;
        path.quadraticCurveTo(X(v[i]), Y(v[i + 1]), X(ex), Y(ey));
      }
    }
  }
  return new THREE.ExtrudeGeometry(path.toShapes(), { depth, bevelEnabled: false, curveSegments: 6 });
}
function cog(n, ro, ri, hole, depth = 0.003) {
  const s = new THREE.Shape(), st = (2 * Math.PI) / n;
  let first = true;
  for (let k = 0; k < n; k++) for (const [q, o] of [[ri, -0.3], [ro, -0.18], [ro, 0.18], [ri, 0.3]]) {
    const a = k * st + o * st, x = q * Math.cos(a), y = q * Math.sin(a);
    first ? s.moveTo(x, y) : s.lineTo(x, y); first = false;
  }
  s.holes.push(new THREE.Path().absarc(0, 0, hole, 0, Math.PI * 2, true));
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 20 });
}

/* ---------- วัสดุ ---------- */
function noise(size, base, spread) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), im = g.createImageData(size, size);
  for (let i = 0; i < im.data.length; i += 4) {
    const v = base + (Math.random() - 0.5) * spread;
    im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); return t;
}
function materials(tex) {
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...o });
  const paper = noise(128, 246, 16), kraft = noise(128, 236, 34);
  kraft.colorSpace = paper.colorSpace = THREE.SRGBColorSpace;
  return {
    red: std('#cf1d1f', { map: paper, side: THREE.DoubleSide, roughness: 0.62 }),
    blue: std('#2a3fd0', { map: paper, side: THREE.DoubleSide, roughness: 0.62 }),
    yellow: std('#ffc21c', { roughness: 0.55, emissive: '#ffb400', emissiveIntensity: 0.16 }),
    card: std('#c79a66', { map: kraft, roughness: 0.9, side: THREE.DoubleSide }),
    splice: std('#a87a48', { map: kraft, roughness: 0.9 }),
    white: std('#f7f5f0'), frame: std('#2a3fd0'), screen: std('#e8ecff', { roughness: 0.25 }),
    wood: std('#a8764a', { roughness: 0.6 }), dark: std('#6f4727', { roughness: 0.6 }),
    balloonR: std('#d8202a', { roughness: 0.28 }), balloonW: std('#fbfbfb', { roughness: 0.28 }),
    water: std('#9fcfe8', { roughness: 0.12, transparent: true, opacity: 0.72 }), cap: std('#2a57c8'),
    person: std('#8d7fb0', { roughness: 0.9, transparent: true, opacity: 0.92 }),
    print: (n) => std('#ffffff', { map: tex[n], roughness: 0.6 }),
  };
}

/* ---------- สร้างฉาก ---------- */
export function createModel(tex) {
  const M = materials(tex), root = new THREE.Group(), pieces = [], parts = {}, dims = new THREE.Group();
  for (const k of ['gear', 'brace', 'boxes', 'heroes', 'booth']) { parts[k] = new THREE.Group(); parts[k].userData.part = k; root.add(parts[k]); }
  const pose = new THREE.Group(); parts.gear.add(pose); // หมุนเฟืองทั้งวงตอนประกอบบนพื้น

  /** ลงทะเบียนชิ้นส่วน: dir = ระยะที่ขยับออกเมื่อแยกชิ้นเต็มที่ */
  function add(parent, geo, mat, { step, dir = [0, 0, 0], kind = '', at = [0, 0, 0], rot } = {}) {
    const o = geo instanceof THREE.Object3D ? geo : new THREE.Mesh(geo, mat);
    o.traverse((c) => { if (c.isMesh) { c.castShadow = c.receiveShadow = true; } });
    o.position.set(...at); if (rot) o.rotation.set(...rot);
    parent.add(o);
    pieces.push({ o, home: o.position.clone(), dir: new THREE.Vector3(...dir), step, kind });
    return o;
  }

  /* เฟืองใหญ่ */
  const { R, r, leg, depth: D } = GEAR, half = D / 2, e = 0.0016, up = 0.28;
  const sweep = Math.PI / GEAR.segments, gap = rad(0.05), mid = (R + r) / 2;
  for (let k = 0; k < GEAR.segments; k++) {
    const a0 = k * sweep + gap, a1 = (k + 1) * sweep - gap, am = (a0 + a1) / 2, c = Math.cos(am) * 0.45, s = Math.sin(am) * 0.45 + up;
    const ribs = [];
    for (let i = 0; i < GEAR.ribs; i++) {
      const a = a0 + rad(0.4) + ((a1 - a0 - rad(0.8)) * i) / (GEAR.ribs - 1);
      ribs.push(boxGeo(R - r - 2 * T, T, D - 2 * T, mid, 0, 0).rotateZ(a).translate(0, leg, 0));
    }
    const strips = [sector(a0, a1, R, R - T), sector(a0, a1, r + T, r)].map((p) => plate(p, D - 2 * T, -half + T));
    add(pose, merge([plate(sector(a0, a1, R, r), T, -half), ...ribs, ...strips]), M.card, { step: 2, dir: [c, s, 0], kind: 'card' });
    add(pose, plate(sector(a0, a1, R, r), T, half - T), M.card, { step: 2, dir: [c, s, 0.16], kind: 'lid' });
    add(pose, wrapper(sector(a0, a1, R + e, r - e), -half, half + e), M.red, { step: 2, dir: [c, s, 0.42], kind: 'paper' });
  }
  for (const s of [-1, 1]) {
    const [x0, x1] = [s * r, s * R].sort((a, b) => a - b), y1 = leg - 0.0015, dir = [s * 0.45, 0, 0], w = x1 - x0;
    add(pose, merge([boxGeo(w, y1, T, s * mid, y1 / 2, -half + T / 2), ...[0.004, y1 / 2, y1 - 0.004].map((y) => boxGeo(w, T, D - 2 * T, s * mid, y, 0)),
      boxGeo(T, y1, D - 2 * T, x0 + T / 2, y1 / 2, 0), boxGeo(T, y1, D - 2 * T, x1 - T / 2, y1 / 2, 0)]), M.card, { step: 2, dir, kind: 'card' });
    add(pose, boxGeo(w, y1, T, s * mid, y1 / 2, half - T / 2), M.card, { step: 2, dir: [dir[0], 0, 0.16], kind: 'lid' });
    add(pose, wrapper(rect(x0 - e, 0, x1 + e, y1), -half, half + e), M.red, { step: 2, dir: [dir[0], 0, 0.42], kind: 'paper' });
    add(pose, boxGeo(0.18, 0.2, 0.006, s * 1.62, leg, -half - 0.003), M.splice, { step: 2, dir: [dir[0], 0.14, -0.2], kind: 'splice' });
  }
  for (let k = 1; k < GEAR.segments; k++) {
    const a = k * sweep, u = [Math.cos(a), Math.sin(a)];
    add(pose, boxGeo(0.26, 0.2, 0.006, mid, 0, 0).rotateZ(a).translate(0, leg, -half - 0.003), M.splice, { step: 2, dir: [u[0] * 0.45, u[1] * 0.45 + up, -0.2], kind: 'splice' });
  }
  for (const deg of GEAR.teeth) {
    const a = rad(deg), u = new THREE.Vector2(Math.cos(a), Math.sin(a)), v = new THREE.Vector2(-u.y, u.x), B = GEAR.toothBase / 2, U = GEAR.toothTop / 2;
    const trap = (g) => [[-0.012, -B - 0.006 - g], [GEAR.toothH + g, -U - g], [GEAR.toothH + g, U + g], [-0.012, B + 0.006 + g]]
      .map(([h, w]) => new THREE.Vector2(u.x * (R + h) + v.x * w, leg + u.y * (R + h) + v.y * w));
    const dir = [u.x * 0.8, u.y * 0.8 + up, 0];
    add(pose, plate(trap(0), D - 0.006, -half + 0.003), M.card, { step: 2, dir, kind: 'card' });
    add(pose, wrapper(trap(e), -half + 0.003, half - 0.001), M.red, { step: 2, dir: [dir[0], dir[1], 0.42], kind: 'paper' });
  }
  const word = 'CONGRATULATIONS', wide = [1, 1.02, 1.06, 1.05, 1, 1.02, 0.95, 1, 0.85, 1.02, 0.9, 0.62, 1.02, 1.05, 0.95], total = wide.reduce((a, b) => a + b);
  let acc = 0;
  [...word].forEach((ch, i) => {
    const a = rad(GEAR.letterFrom + ((GEAR.letterTo - GEAR.letterFrom) * (acc + wide[i] / 2)) / total); acc += wide[i];
    add(pose, i === 1 ? cog(8, 0.105, 0.08, 0.04) : glyph(ch, GEAR.letterCap), M.yellow, {
      step: 3, kind: 'letter', at: [mid * Math.cos(a), leg + mid * Math.sin(a), half + e + 0.0005], rot: [0, 0, a - Math.PI / 2],
      dir: [Math.cos(a) * 0.45, Math.sin(a) * 0.45 + up, 0.75],
    });
  });

  /* ขายันและขวดน้ำถ่วง */
  for (const s of [-1, 1]) {
    for (const b of [BRACE.inner, BRACE.outer]) {
      const tri = [[0, 0], [BRACE.reach, 0], [BRACE.reach, 0.03], [0, b.h]].map(([x, y]) => new THREE.Vector2(x, y));
      add(parts.brace, plate(tri, BRACE.ply, -BRACE.ply / 2).rotateY(Math.PI / 2).translate(s * b.x, 0, -half - 0.001), M.card,
        { step: 4, dir: [s * (b === BRACE.outer ? 0.7 : 0.3), 0, -0.55], kind: 'brace' });
    }
    add(parts.brace, boxGeo(0.198, 0.008, 0.6, s * 1.62, 0.004, -half - 0.31), M.card, { step: 4, dir: [s * 0.5, 0, -0.55], kind: 'brace' });
    for (const dx of [-0.049, 0.049]) for (const z of [0.12, 0.27, 0.42]) {
      add(parts.brace, bottle(M), null, { step: 4, at: [s * 1.62 + dx, 0.008, -half - z], dir: [s * 0.5, 0.35, -0.55], kind: 'bottle' });
    }
  }

  /* กล่อง 2027 GOOD LUCK */
  const S = BOX.size, rowW = 8 * S + 6 * BOX.gap + BOX.wordGap;
  const addBox = (ch, x, y, dir) => {
    const g = add(parts.boxes, new THREE.Group(), null, { step: 5, at: [x, y, BOX.z], dir });
    const n = S - 0.002, h = S / 2;
    add(g, boxGeo(n, n, n), M.card, { step: 5, kind: 'card' });
    for (const [at, rot, d] of [
      [[0, 0, h], [0, 0, 0], [0, 0, 0.1]], [[0, 0, -h], [0, Math.PI, 0], [0, 0, -0.1]],
      [[h, 0, 0], [0, Math.PI / 2, 0], [0.07, 0, 0]], [[-h, 0, 0], [0, -Math.PI / 2, 0], [-0.07, 0, 0]], [[0, h, 0], [-Math.PI / 2, 0, 0], [0, 0.08, 0]],
    ]) add(g, new THREE.PlaneGeometry(S - 0.001, S - 0.001), M.blue, { step: 5, at, rot, dir: d, kind: 'paper' });
    add(g, glyph(ch, BOX.letterCap), M.yellow, { step: 5, at: [0, 0, h + 0.0006], dir: [0, 0, 0.2], kind: 'letter' });
  };
  let bx = -rowW / 2 + S / 2;
  [...'GOODLUCK'].forEach((ch, i) => { addBox(ch, bx, S / 2, [bx * 0.72, 0, 0]); bx += S + (i === 3 ? BOX.wordGap : BOX.gap); });
  [...'2027'].forEach((ch, i) => { const x = (i - 1.5) * BOX.topPitch; addBox(ch, x, S * 1.5, [x * 0.5, 0.22, 0]); });

  /* ฮีโร่ 5 สี */
  for (const H of HEROES) {
    const s = shapes.heroes[H.tag], pts = s.pts.map(([x, y]) => new THREE.Vector2(x, y));
    const g = add(parts.heroes, new THREE.Group(), null, { step: 6, at: [H.x, 0, H.z], rot: [0, H.ry, 0], dir: [(H.x + 2.36) * 0.9 - 0.95, 0, H.z > 0.6 ? 0.45 : 0] });
    add(g, plate(pts, 0.01, -0.01), M.card, { step: 6, kind: 'card' });
    const face = new THREE.ShapeGeometry(new THREE.Shape(pts)), p = face.attributes.position, uv = face.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / s.w + 0.5, p.getY(i) / s.h);
    add(g, face, M.print('hero-' + H.tag), { step: 6, at: [0, 0, 0.0008], dir: [0, 0, 0.2], kind: 'paper' });
    const tri = [[0, 0], [0.33, 0], [0, H.stand]].map(([x, y]) => new THREE.Vector2(x, y));
    add(g, plate(tri, 0.008, -0.004).rotateY(Math.PI / 2).translate(0, 0, -0.0102), M.card, { step: 6, dir: [0, 0, -0.2], kind: 'brace' });
  }

  /* ตู้ถ่ายรูปบนโต๊ะ */
  buildBooth(M, parts.booth, (parent, geo, mat, q) => add(parent, geo, mat, { ...q, dir: [q.dir[0] + 0.75, q.dir[1], q.dir[2]] }));

  /* คนสำหรับเทียบขนาด สูง 1.70 ม. */
  const person = mannequin(M.person); person.position.set(0, 0, 0); root.add(person);

  /* รอยวางบนพื้น (ขั้นที่ 1) */
  const marks = footprints(); root.add(marks);

  const dimSets = buildDims(dims); root.add(dims);
  return { root, pose, parts, pieces, person, marks, dimSets, explode(t, only) {
    for (const p of pieces) if (only === undefined || p.step === only) p.o.position.copy(p.home).addScaledVector(p.dir, t);
  } };
}

function bottle(M) {
  const g = new THREE.Group(), pts = [[0, 0], [0.042, 0], [0.045, 0.02], [0.045, 0.2], [0.04, 0.235], [0.016, 0.285], [0.015, 0.3]].map(([x, y]) => new THREE.Vector2(x, y));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 20), M.water));
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.022, 16).translate(0, 0.309, 0), M.cap));
  return g;
}

function buildBooth(M, parent, add) {
  const t = TABLE, b = BOOTH, o = { step: 7, dir: [0, 0, 0] }, fz = b.z + b.d / 2, H = t.h;
  const legs = [-1, 1].flatMap((i) => [-1, 1].map((j) => boxGeo(0.055, H - 0.03, 0.055, t.x + i * (t.w / 2 - 0.06), (H - 0.03) / 2, t.z + j * (t.d / 2 - 0.06))));
  add(parent, merge([boxGeo(t.w, 0.03, t.d, t.x, H - 0.015, t.z), boxGeo(t.w - 0.08, 0.1, 0.025, t.x, H - 0.075, t.z + t.d / 2 - 0.03), ...legs]), M.wood, o);
  const cx = t.x + 0.1, cz = t.z - 0.62;
  add(parent, merge([boxGeo(0.42, 0.03, 0.4, cx, 0.44, cz), ...[-1, 1].flatMap((s) => [boxGeo(0.04, 0.44, 0.04, cx + s * 0.18, 0.22, cz + 0.17), boxGeo(0.04, 0.92, 0.04, cx + s * 0.18, 0.46, cz - 0.18)]),
    boxGeo(0.36, 0.22, 0.025, cx, 0.8, cz - 0.18), boxGeo(0.36, 0.06, 0.02, cx, 0.56, cz - 0.18)]), M.dark, { ...o, dir: [0, 0, -0.35] });
  add(parent, cloth(), M.print('cloth'), { ...o, dir: [0, 0.1, 0], kind: 'cloth' });
  parent.children.at(-1).material.side = THREE.DoubleSide;

  const y0 = H + 0.005, lift = 0.22;
  add(parent, boxGeo(b.w, b.h, b.d, b.x, y0 + b.h / 2, b.z), M.white, { ...o, dir: [0, lift, 0] });
  add(parent, new THREE.PlaneGeometry(b.w - 0.01, b.h - 0.01).translate(b.x, y0 + b.h / 2, fz + 0.0015), M.print('front'), { ...o, dir: [0, lift, 0.12] });
  const fy = y0 + 0.46, k = b.bar, fw = b.frameW, fh = b.frameH;
  add(parent, boxGeo(fw - 2 * k, fh - 2 * k, 0.004, b.x, fy, fz + 0.004), M.screen, { ...o, dir: [0, lift, 0.12] });
  add(parent, merge([...[-1, 1].map((s) => boxGeo(k, fh, 0.02, b.x + s * (fw / 2 - k / 2), fy, fz + 0.011)), ...[-1, 1].map((s) => boxGeo(fw - 2 * k, k, 0.02, b.x, fy + s * (fh / 2 - k / 2), fz + 0.011))]), M.frame, { ...o, dir: [0, lift, 0.28] });
  const sy = y0 + b.h + b.signH / 2 + 0.01;
  add(parent, boxGeo(b.signW, b.signH, 0.01, b.x, sy, fz - 0.02), M.card, { ...o, dir: [0, lift + 0.25, 0] });
  add(parent, new THREE.PlaneGeometry(b.signW, b.signH).translate(b.x, sy, fz - 0.0145), M.print('sign'), { ...o, dir: [0, lift + 0.25, 0.1] });
  for (const [dx, dy, m, q] of [[-0.3, -0.03, 'R', 0.062], [-0.19, -0.055, 'W', 0.052], [0.1, -0.05, 'R', 0.05], [0.21, -0.055, 'W', 0.055], [0.31, -0.02, 'W', 0.064], [-0.03, -0.06, 'W', 0.045]]) {
    add(parent, new THREE.SphereGeometry(q, 24, 18).scale(1, 1.18, 1), M['balloon' + m], { ...o, at: [b.x + dx, y0 + b.h + dy, fz + q * 0.9], dir: [dx * 0.3, lift + 0.08, 0.34] });
  }
  const free = new THREE.Group();
  free.add(new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.15).translate(0, 0.075, 0.001), M.print('free')), new THREE.Mesh(boxGeo(0.24, 0.15, 0.001, 0, 0.075, 0), M.white), new THREE.Mesh(boxGeo(0.24, 0.002, 0.07, 0, 0.001, -0.035), M.white));
  add(parent, free, null, { ...o, at: [t.x + 0.42, H + 0.006, t.z + 0.12], rot: [-0.2, -0.06, 0], dir: [0, 0.16, 0.05] });
}

/** ผ้าคลุมโต๊ะ ชายด้านหน้าหยักเป็นคลื่นตามภาพร่าง */
function cloth() {
  const t = TABLE, h = t.h, cw = t.w + 0.04, zf = t.z + t.d / 2 + 0.012, drop = 0.2, P = [], U = [], I = [];
  const surf = (f, nu, nv) => {
    const b = P.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const [p, u] = f(i / nu, j / nv); P.push(...p); U.push(...u); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = b + j * (nu + 1) + i; I.push(q, q + 1, q + nu + 2, q, q + nu + 2, q + nu + 1); }
  };
  surf((a, b) => [[t.x - cw / 2 + a * cw, h + 0.004, zf - b * (t.d + 0.024)], [(a * cw) / 0.4, 1 + (b * (t.d + 0.02)) / 0.4]], 60, 4);
  surf((a, b) => {
    const s = b * (drop + 0.035 * Math.sin(a * Math.PI * 9 + 0.6)), w = (0.004 + 0.02 * b) * Math.sin(a * Math.PI * 18 + 0.4 * Math.sin(a * 14));
    return [[t.x - cw / 2 + a * cw, h + 0.003 - s, zf + w + 0.008 * b], [(a * cw) / 0.4, 1 - s / 0.4]];
  }, 160, 10);
  for (const s of [-1, 1]) surf((a, b) => [[t.x + s * (cw / 2 + 0.006 * b + 0.01 * b * Math.sin(a * 22)), h + 0.003 - b * (drop + 0.02 * Math.sin(a * 20)), zf - a * (t.d + 0.02)], [(a * t.d) / 0.4, 1 - (b * drop) / 0.4]], 40, 6);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  return g;
}

function mannequin(m) {
  const g = new THREE.Group(), k = PERSON / 1.7;
  const cap = (r, a, b) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), o = new THREE.Mesh(new THREE.CapsuleGeometry(r, A.distanceTo(B), 6, 16), m);
    o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.add(o);
  };
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 18).scale(0.86, 1.12, 0.95), m); head.position.y = 1.588; g.add(head);
  cap(0.045, [0, 1.4, 0], [0, 1.5, 0]); cap(0.125, [-0.05, 1.02, 0], [-0.07, 1.28, 0]); cap(0.125, [0.05, 1.02, 0], [0.07, 1.28, 0]);
  for (const s of [-1, 1]) { cap(0.075, [s * 0.09, 0.1, 0], [s * 0.09, 0.88, 0]); cap(0.045, [s * 0.225, 1.32, 0], [s * 0.27, 0.78, 0.03]); cap(0.045, [s * 0.09, 0.045, 0], [s * 0.1, 0.045, 0.13]); }
  g.scale.setScalar(k); g.traverse((c) => { if (c.isMesh) c.castShadow = true; }); return g;
}

/* ---------- เส้นบอกขนาด ---------- */
const DIM_COLOR = '#5b2fa3';
function label(text, cls = 'dim') { const el = document.createElement('div'); el.className = cls; el.textContent = text; return new CSS2DObject(el); }
export function dimension(a, b, text, { w = 0.006, at = 0.5 } = {}) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), v = B.clone().sub(A), L = v.length(), g = new THREE.Group();
  const m = new THREE.MeshBasicMaterial({ color: DIM_COLOR }), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize());
  const head = Math.min(w * 11, L * 0.22);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(w, w, L - head * 1.6, 8), m); bar.position.copy(A).addScaledVector(v, 0.5); bar.quaternion.copy(q);
  const c1 = new THREE.Mesh(new THREE.ConeGeometry(w * 3.6, head, 14).translate(0, -head / 2, 0), m); c1.position.copy(B); c1.quaternion.copy(q);
  const c2 = new THREE.Mesh(new THREE.ConeGeometry(w * 3.6, head, 14).rotateX(Math.PI).translate(0, head / 2, 0), m); c2.position.copy(A); c2.quaternion.copy(q);
  const l = label(text); l.position.copy(A).addScaledVector(v, at); g.add(bar, c1, c2, l); return g;
}
function buildDims(host) {
  const sets = {}, set = (k, ...list) => { sets[k] = new THREE.Group(); sets[k].add(...list); sets[k].visible = false; host.add(sets[k]); };
  const { R, r, leg } = GEAR, top = leg + R + GEAR.toothH, f = 0.004;
  const x0 = -3.24, x1 = 3.12, zf = 1.2, zb = -0.68;
  set('all', dimension([x0, f, zf], [x1, f, zf], `กว้างทั้งฉาก ${(x1 - x0).toFixed(1)} ม.`, { w: 0.009 }), dimension([3.4, f, zb], [3.4, f, 0.95], 'ลึก 1.6 ม.', { w: 0.009 }), dimension([2.14, f, -0.1], [2.14, top, -0.1], 'สูง 2.3 ม.', { w: 0.009, at: 0.88 }));
  const ta = rad(20);
  set('gear', dimension([-1.99, f, 0.75], [1.99, f, 0.75], 'กว้างรวมฟันเฟือง 4.0 ม.'), dimension([-r, f, 0.16], [r, f, 0.16], 'ช่องกลาง 3.0 ม.', { at: 0.3 }), dimension([2.14, f, 0], [2.14, top, 0], 'สูง 2.3 ม.', { at: 0.6 }),
    dimension([0, f, 0.02], [0, leg + r, 0.02], 'สูงในช่อง 1.8 ม.', { at: 0.72 }),
    dimension([Math.cos(ta) * r, leg + Math.sin(ta) * r, 0.075], [Math.cos(ta) * R, leg + Math.sin(ta) * R, 0.075], '30 ซม.', { w: 0.004 }),
    dimension([-0.2, top + 0.02, -0.05], [-0.2, top + 0.02, 0.05], 'หนา 10 ซม.', { w: 0.003 }));
  const bi = 1.515, bo = 1.725;
  set('brace', dimension([1.9, f, -0.05], [1.9, f, -0.67], '62 ซม.', { w: 0.004 }), dimension([bi - 0.06, f, -0.08], [bi - 0.06, 1.05, -0.08], 'ตัวใน 105 ซม.', { w: 0.004 }), dimension([bo + 0.06, f, -0.08], [bo + 0.06, 0.8, -0.08], 'ตัวนอก 80 ซม.', { w: 0.004 }), dimension([bi, f, -0.74], [bo, f, -0.74], '21 ซม.', { w: 0.004 }));
  const bw = 8 * BOX.size + 6 * BOX.gap + BOX.wordGap, bz = BOX.z + 0.125;
  set('boxes', dimension([-bw / 2, f, bz + 0.16], [bw / 2, f, bz + 0.16], `กว้าง ${bw.toFixed(1)} ม.`, { w: 0.004 }), dimension([bw / 2 + 0.08, f, bz], [bw / 2 + 0.08, 0.25, bz], '25 ซม.', { w: 0.003 }), dimension([bw / 2 + 0.08, f, bz], [bw / 2 + 0.08, f, bz - 0.25], '25 ซม.', { w: 0.003, at: 1.15 }), dimension([-bw / 2 - 0.1, f, bz], [-bw / 2 - 0.1, 0.5, bz], 'สูง 50 ซม.', { w: 0.004, at: 0.8 }));
  sets.heroes = new THREE.Group(); sets.heroes.visible = false; host.add(sets.heroes);
  sets.heroes.add(dimension([-3.3, f, 0.3], [-3.3, 1.58, 0.3], 'แถวหลัง 158 ซม.', { w: 0.005 }), dimension([-1.56, f, 0.9], [-1.56, 1.25, 0.9], 'แถวหน้า 125 ซม.', { w: 0.005 }), dimension([-3.22, f, 1.1], [-1.52, f, 1.1], 'กว้าง 1.7 ม.', { w: 0.005 }));
  const t = TABLE, b = BOOTH, tz = t.z + t.d / 2 + 0.14, y0 = t.h + 0.005;
  set('booth', dimension([t.x - t.w / 2, f, tz], [t.x + t.w / 2, f, tz], '1.35 ม.', { w: 0.004 }), dimension([t.x + t.w / 2 + 0.12, f, t.z + t.d / 2], [t.x + t.w / 2 + 0.12, f, t.z - t.d / 2], '60 ซม.', { w: 0.004 }), dimension([t.x + t.w / 2 + 0.12, f, t.z + t.d / 2], [t.x + t.w / 2 + 0.12, t.h, t.z + t.d / 2], '75 ซม.', { w: 0.004 }),
    dimension([b.x - b.w / 2, y0 + 0.02, b.z + b.d / 2 + 0.1], [b.x + b.w / 2, y0 + 0.02, b.z + b.d / 2 + 0.1], '50 ซม.', { w: 0.003 }), dimension([b.x + b.w / 2 + 0.05, y0, b.z + b.d / 2], [b.x + b.w / 2 + 0.05, y0 + b.h, b.z + b.d / 2], '70 ซม.', { w: 0.003 }), dimension([b.x + b.w / 2 + 0.05, y0, b.z + b.d / 2], [b.x + b.w / 2 + 0.05, y0, b.z - b.d / 2], '36 ซม.', { w: 0.003 }));
  return sets;
}

/** กรอบตำแหน่งวางแต่ละชิ้นบนพื้น */
function footprints() {
  const g = new THREE.Group(), m = new THREE.LineBasicMaterial({ color: '#5b2fa3' }), fill = new THREE.MeshBasicMaterial({ color: '#d4a83f', transparent: true, opacity: 0.28, depthWrite: false });
  const area = (x, z, w, d, text) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), fill); p.position.set(x, 0.003, z);
    const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([a, b]) => new THREE.Vector3(x + a, 0.005, z + b))), m);
    g.add(p, l); if (text) { const t = label(text, 'dim spot'); t.position.set(x, 0.01, z); g.add(t); }
  };
  for (const s of [-1, 1]) area(s * 1.65, -0.31, 0.34, 0.76, 'ขา');
  area(0, BOX.z, 8 * BOX.size + 6 * BOX.gap + BOX.wordGap, BOX.size, 'กล่อง 12 ใบ');
  area(-2.38, 0.5, 1.72, 0.94, 'ฮีโร่ 5 แผ่น'); area(TABLE.x, TABLE.z, TABLE.w, TABLE.d, 'โต๊ะ');
  g.add(dimension([-1.48, 0.006, -0.55], [1.48, 0.006, -0.55], 'ห่างกัน 3.0 ม.', { w: 0.007 }));
  g.visible = false; return g;
}
