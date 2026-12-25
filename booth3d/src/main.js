import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CSS2DRenderer } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createModel } from './model.js';
import { PARTS, STEPS, SUPPLIES } from './content.js';
import { CUTS } from './cuts.js';
import pink from './assets/hero-pink.webp'; import red from './assets/hero-red.webp'; import yellow from './assets/hero-yellow.webp';
import green from './assets/hero-green.webp'; import blue from './assets/hero-blue.webp';
import front from './assets/front.webp'; import sign from './assets/sign.webp'; import free from './assets/free.webp'; import cloth from './assets/cloth.webp';

const $ = (s) => document.querySelector(s), host = $('#view');
/** กันคำไทยขาดกลางวลี: ขึ้นบรรทัดใหม่ได้เฉพาะตรงเว้นวรรค */
const nw = (s) => s.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
const list = (a) => `<ul>${a.map((x) => `<li>${nw(x)}</li>`).join('')}</ul>`;
const pairs = (a) => `<dl>${a.map(([k, v]) => `<dt>${nw(k)}</dt><dd>${nw(v)}</dd>`).join('')}</dl>`;

const state = { tab: 'parts', part: null, solo: false, step: null, dims: true, person: false, inner: false, explode: 0, view: 'iso' };

async function textures() {
  const src = { 'hero-pink': pink, 'hero-red': red, 'hero-yellow': yellow, 'hero-green': green, 'hero-blue': blue, front, sign, free, cloth }, out = {}, L = new THREE.TextureLoader();
  await Promise.all(Object.entries(src).map(async ([k, u]) => { const t = await L.loadAsync(u); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; out[k] = t; }));
  out.cloth.wrapS = out.cloth.wrapT = THREE.RepeatWrapping;
  return out;
}

async function start() {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch (e) {
    host.innerHTML = `<p class="nogl">${nw('เครื่องหรือเบราว์เซอร์นี้ แสดงภาพ 3 มิติไม่ได้ ลองเปิดลิงก์ด้วย Chrome หรือ Safari')}</p>`; panel(); return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  host.append(renderer.domElement);
  const labels = new CSS2DRenderer(); labels.domElement.className = 'labels'; host.append(labels.domElement);

  const scene = new THREE.Scene(); scene.background = new THREE.Color('#efe9f7'); scene.fog = new THREE.Fog('#efe9f7', 16, 34);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.62;
  const sun = new THREE.DirectionalLight('#fff4e2', 2.3); sun.position.set(-3.5, 6.5, 5.5); sun.target.position.set(0, 0.6, 0); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.012; sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5, near: 1, far: 18 });
  const back = new THREE.DirectionalLight('#efeaff', 1.5); back.position.set(3, 4, -6);
  scene.add(sun, sun.target, back);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#e4dcef', roughness: 0.95 })); floor.receiveShadow = true; scene.add(floor);
  const grid = new THREE.GridHelper(16, 16, '#a996c9', '#cfc3e2'); grid.position.y = 0.0015; scene.add(grid);

  const model = createModel(await textures()); scene.add(model.root);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 80);
  const controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.09, minDistance: 0.5, maxDistance: 22, maxPolarAngle: Math.PI * 0.497, zoomToCursor: true, zoomSpeed: 1.1 });

  let dirty = true, tween = null, moved = false; // moved = ผู้ใช้หมุนกล้องเองแล้ว
  const redraw = (shadow) => { dirty = true; if (shadow) renderer.shadowMap.needsUpdate = true; };
  controls.addEventListener('change', () => redraw());
  controls.addEventListener('start', () => { tween = null; moved = true; if (state.step !== null) model.explode(0); $('#hint').classList.add('off'); mark(null); });

  /* ---------- มุมกล้อง ---------- */
  const VIEW = { front: [0, 0.1, 1], iso: [0.34, 0.3, 1], side: [1, 0.12, 0.02], back: [0, 0.16, -1], backIso: [0.62, 0.42, -1], top: [0, 1, 0.001], topIso: [0.1, 0.95, 0.7], plan: [0.02, 1, 0.3] };
  function bounds() {
    const b = new THREE.Box3();
    model.root.updateMatrixWorld(true);
    if (state.part) { b.setFromObject(model.parts[state.part]); if (model.dimSets[state.part].visible) b.expandByObject(model.dimSets[state.part]); }
    else Object.values(model.parts).forEach((g) => g.children.length && g.visible && b.expandByObject(g));
    if (state.step === 0) b.set(new THREE.Vector3(-3.3, 0, -0.7), new THREE.Vector3(3.2, 0.1, 1));
    if (state.step !== null && state.step > 0) { b.makeEmpty(); model.pieces.forEach((p) => { if (p.o.visible) b.expandByObject(p.o); }); }
    if (state.dims && !state.part && state.step === null) b.expandByPoint(new THREE.Vector3(3.4, 0, 1.2));
    return b;
  }
  function look(name, instant) {
    state.view = name; moved = false; mark(name);
    const b = bounds(), c = b.getCenter(new THREE.Vector3()), dir = new THREE.Vector3(...VIEW[name]).normalize();
    const right = new THREE.Vector3(0, 1, 0).cross(dir).normalize(), up = dir.clone().cross(right);
    const tv = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), th = tv * camera.aspect; side = 1.02 + 62 / host.clientWidth; let d = 0.6;
    for (let i = 0; i < 8; i++) {
      const p = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).sub(c), f = p.dot(dir);
      d = Math.max(d, f + (Math.abs(p.dot(right)) / th) * side, f + (Math.abs(p.dot(up)) / tv) * 1.12);
    }
    const to = c.clone().addScaledVector(dir, d);
    if (instant) { camera.position.copy(to); controls.target.copy(c); controls.update(); redraw(); return; }
    const p0 = camera.position.clone(), t0 = controls.target.clone(), s0 = new THREE.Spherical().setFromVector3(p0.clone().sub(t0)), s1 = new THREE.Spherical().setFromVector3(to.clone().sub(c));
    if (s1.theta - s0.theta > Math.PI) s0.theta += Math.PI * 2; if (s0.theta - s1.theta > Math.PI) s0.theta -= Math.PI * 2;
    animate(650, (k) => {
      controls.target.lerpVectors(t0, c, k);
      camera.position.setFromSpherical(new THREE.Spherical(s0.radius + (s1.radius - s0.radius) * k, s0.phi + (s1.phi - s0.phi) * k, s0.theta + (s1.theta - s0.theta) * k)).add(controls.target);
    }, true);
  }
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function animate(ms, fn, cam) { tween = { t0: performance.now(), ms: still ? 1 : ms, fn, cam }; }
  function zoom(f) { const v = camera.position.clone().sub(controls.target), l = THREE.MathUtils.clamp(v.length() * f, controls.minDistance, controls.maxDistance), p0 = camera.position.clone(), p1 = controls.target.clone().add(v.setLength(l)); animate(220, (k) => camera.position.lerpVectors(p0, p1, k), true); }

  /* ---------- แสดงผลตามสถานะ ---------- */
  function apply() {
    const st = state.step === null ? null : STEPS[state.step], n = state.step === null ? 99 : state.step + 1;
    for (const p of model.pieces) {
      let v = p.step <= n;
      if (state.inner && ['paper', 'lid', 'letter', 'cloth'].includes(p.kind)) v = false;
      p.o.visible = v;
    }
    for (const [k, g] of Object.entries(model.parts)) g.visible = !(state.solo && state.part && state.part !== k && !(state.part === 'brace' && k === 'gear'));
    const down = st && st.pose;
    model.pose.rotation.x = down === 'down' ? Math.PI / 2 : down === 'up' ? -Math.PI / 2 : 0;
    model.pose.position.set(0, down ? 0.053 : 0, down === 'down' ? -1.1 : down === 'up' ? 1.1 : 0);
    model.marks.visible = state.step === 0;
    model.person.visible = state.person || !!(st && st.person);
    const key = state.step !== null ? (state.step === 7 && state.dims ? 'all' : null) : state.dims && state.explode < 0.02 ? state.part || 'all' : null;
    for (const [k, g] of Object.entries(model.dimSets)) g.visible = k === key;
    redraw(true);
  }
  function setExplode(t) { state.explode = t; model.explode(t); $('#explode').value = Math.round(t * 100); apply(); if (!moved) look(state.view, true); }

  /* ---------- แผงควบคุม ---------- */
  const VIEWS = [['iso', 'เฉียง'], ['front', 'หน้า'], ['side', 'ข้าง'], ['back', 'หลัง'], ['top', 'บน']];
  $('#views').innerHTML = VIEWS.map(([k, t]) => `<button data-v="${k}">${t}</button>`).join('');
  $('#views').onclick = (e) => { const v = e.target.dataset.v; if (v) look(v); };
  function mark(v) { document.querySelectorAll('#views button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); }
  const TOG = [['dims', 'บอกขนาด'], ['person', 'คนสูง 1.70 ม.'], ['inner', 'โครงด้านใน']];
  $('#toggles').innerHTML = TOG.map(([k, t]) => `<button data-t="${k}">${t}</button>`).join('');
  const syncTog = () => document.querySelectorAll('#toggles button').forEach((b) => b.setAttribute('aria-pressed', !!state[b.dataset.t]));
  $('#toggles').onclick = (e) => { const k = e.target.dataset.t; if (!k) return; state[k] = !state[k]; syncTog(); apply(); };
  $('#explode').oninput = (e) => { tween = null; if (state.step !== null) leaveSteps(); setExplode(e.target.value / 100); };
  $('#zin').onclick = () => zoom(0.75); $('#zout').onclick = () => zoom(1.33);
  $('#wide').onclick = () => { const f = document.body.classList.toggle('full'); $('#wide').textContent = f ? 'ย่อภาพ' : 'ขยายภาพ'; $('#wide').setAttribute('aria-pressed', f); };

  function pick(id, move = true) {
    if (state.step !== null) leaveSteps();
    state.part = state.part === id ? null : id; state.solo = !!state.part;
    if (state.tab !== 'parts') { state.tab = 'parts'; }
    panel(); apply(); if (move) look(state.part ? PARTS.find((p) => p.id === id).view : 'iso');
    document.querySelector('.part.on')?.scrollIntoView({ block: 'nearest' });
  }
  function leaveSteps() { state.step = null; model.explode(state.explode); if (state.tab === 'steps') { state.tab = 'parts'; panel(); } }
  function goStep(i) {
    const back2 = state.step !== null && i < state.step;
    state.step = i; state.part = null; state.solo = false; state.explode = 0; model.explode(0); $('#explode').value = 0;
    panel(); apply(); look(STEPS[i].view);
    const cam = tween, n = i + 1, has = model.pieces.some((p) => p.step === n) && !back2 && !still;
    if (has) { model.explode(1, n); tween = { ...cam, ms: 1000, fn: (k, raw) => { cam.fn(Math.min(1, k)); model.explode(1 - k, n); renderer.shadowMap.needsUpdate = true; } }; }
  }
  const ui = { pick, goStep, solo() { state.solo = !state.solo; panel(); apply(); } };
  window.addEventListener('ui', (e) => ui[e.detail[0]](e.detail[1]));

  const TABS = [['parts', 'ชิ้นส่วน'], ['steps', 'ประกอบ'], ['cuts', 'แบบตัด'], ['sup', 'ของที่ใช้']];
  $('#tabs').innerHTML = TABS.map(([k, t]) => `<button role="tab" data-k="${k}">${t}</button>`).join('');
  $('#tabs').onclick = (e) => {
    const k = e.target.dataset.k; if (!k) return; const was = state.tab; state.tab = k;
    if (k === 'steps') { goStep(state.step ?? 0); return; }
    if (was === 'steps') { state.step = null; model.explode(state.explode); apply(); look('iso'); }
    panel();
  };
  panel();
  $('#hint').innerHTML = nw('ลากเพื่อหมุน ใช้สองนิ้วหรือล้อเมาส์เพื่อซูม แตะชิ้นส่วนเพื่อดูขนาด'); setTimeout(() => $('#hint').classList.add('off'), 8000);

  /* ---------- แตะเลือกชิ้นส่วน ---------- */
  const ray = new THREE.Raycaster(); let downAt = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { downAt = e.isPrimary ? [e.clientX, e.clientY, performance.now()] : null; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6 || performance.now() - downAt[2] > 450) return;
    const r = renderer.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    const seen = (o) => { while (o) { if (!o.visible) return false; o = o.parent; } return true; };
    const hit = ray.intersectObjects(Object.values(model.parts), true).find((h) => seen(h.object));
    if (!hit) return;
    let o = hit.object; while (o && !o.userData.part) o = o.parent;
    if (o && o.userData.part !== state.part) pick(o.userData.part);
  });
  host.addEventListener('keydown', (e) => { if (e.key === '+' || e.key === '=') zoom(0.8); if (e.key === '-') zoom(1.25); });

  /* ---------- วนวาดเฉพาะเมื่อมีการเปลี่ยน ---------- */
  function resize() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h); labels.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); redraw();
  }
  let first = true;
  new ResizeObserver(() => { resize(); if (first || !moved) { look(state.view, true); first = false; } }).observe(host);
  resize(); syncTog(); apply(); look('iso', true);
  renderer.setAnimationLoop(() => {
    if (tween) {
      const raw = Math.min(1, (performance.now() - tween.t0) / tween.ms), k = raw < 0.5 ? 4 * raw ** 3 : 1 - (-2 * raw + 2) ** 3 / 2;
      tween.fn(k, raw); dirty = true; if (raw >= 1) tween = null;
    }
    controls.update();
    if (dirty) { dirty = false; renderer.render(scene, camera); labels.render(scene, camera); }
  });
  window.__m = { model, state, camera, controls, look, setExplode, goStep, pick, renderer };
}

/* ---------- เนื้อหาในแผงข้าง ---------- */
const send = (...d) => window.dispatchEvent(new CustomEvent('ui', { detail: d }));
function panel() {
  document.querySelectorAll('#tabs button').forEach((b) => b.setAttribute('aria-selected', b.dataset.k === state.tab));
  const el = $('#panel'), keep = state.tab === 'parts' ? el.scrollTop : 0;
  if (state.tab === 'parts') {
    el.innerHTML = `<h2>${nw('ฉากนี้มี 5 ส่วน')}</h2><p class="lead">${nw('ขนาดเป็นข้อเสนอ ถอดจากภาพร่างของห้อง ปรับได้เมื่อรู้พื้นที่จริง')}</p>` + PARTS.map((p) => {
      const on = p.id === state.part;
      return `<div class="part${on ? ' on' : ''}"><button data-p="${p.id}" aria-expanded="${on}">${p.name}<small>${nw(p.sub)}</small></button>${on ? `<div class="body">${pairs(p.size)}${pairs(p.count)}${list(p.note)}<button data-solo aria-pressed="${state.solo}">${state.solo ? 'แสดงทุกส่วน' : 'ดูเฉพาะส่วนนี้'}</button></div>` : ''}</div>`;
    }).join('');
  } else if (state.tab === 'steps') {
    const i = state.step ?? 0, s = STEPS[i];
    el.innerHTML = `<div class="nums">${STEPS.map((_, k) => `<button data-s="${k}" class="${k < i ? 'done' : ''}" aria-pressed="${k === i}" aria-label="ขั้นที่ ${k + 1}">${k + 1}</button>`).join('')}</div><p class="n">ขั้นที่ ${i + 1} จาก ${STEPS.length}</p><h2>${nw(s.t)}</h2>${list(s.d)}<div class="go"><button data-s="${i - 1}" ${i ? '' : 'disabled'}>ก่อนหน้า</button><button class="next" data-s="${i + 1}" ${i < STEPS.length - 1 ? '' : 'disabled'}>ถัดไป</button></div>`;
  } else if (state.tab === 'cuts') {
    el.innerHTML = `<h2>แบบตัด</h2><p class="lead">${nw('ตัวเลขทั้งหมดเป็นเซนติเมตร')}</p>` + CUTS().map((c) => `<article class="cut"><h3>${nw(c.t)}</h3><p class="n">${nw(c.n)}</p>${c.s}${list(c.d)}</article>`).join('');
  } else {
    el.innerHTML = `<h2>ของที่ใช้</h2><p class="lead">${nw('คิดตามขนาดในแบบจำลองนี้')}</p>` + SUPPLIES.map(([t, a]) => `<section class="sup"><h3>${nw(t)}</h3>${a.map(([n, q, d]) => `<div><b>${nw(n)}</b><em>${q}</em>${d ? `<small>${nw(d)}</small>` : ''}</div>`).join('')}</section>`).join('');
  }
  el.scrollTop = keep;
}
$('#panel').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.p) send('pick', b.dataset.p); else if ('solo' in b.dataset) send('solo'); else if (b.dataset.s !== undefined) send('goStep', +b.dataset.s);
});
start();
