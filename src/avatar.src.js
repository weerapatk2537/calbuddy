/* CalBuddy's chicken: a procedural 3D body whose shape is one number, s.
   s = -1 slim, 0 fit, 1 round, 2 big, 3+ very big. m = muscle 0..1. Bundled with three.js (MIT). */
import { WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BufferGeometry, BufferAttribute, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, Color, Vector3, CatmullRomCurve3, SphereGeometry, CylinderGeometry, TorusGeometry, CircleGeometry, RingGeometry, ConeGeometry, BoxGeometry, DirectionalLight, HemisphereLight, PMREMGenerator, PCFSoftShadowMap, SRGBColorSpace, ACESFilmicToneMapping, DoubleSide, CanvasTexture, Shape, ExtrudeGeometry } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), gs = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
/* Catmull-Rom through a list of numbers */
const cr = (p, t) => { const n = p.length - 1, x = clamp(t, 0, 1) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i, a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n, i + 2)];
  return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f * f * f); };
/* tables by shape: [slim, fit, round, big, very big] */
const mix = (tb, s) => { const x = clamp(s + 1, 0, 4.4), i = Math.min(3, Math.floor(x)), f = x - i; return tb[i].map((v, k) => lerp(v, tb[i + 1][k], f)); };
const RX = [[0, .15, .25, .29, .29, .31, .30, .25, .21], [0, .17, .28, .315, .385, .495, .50, .37, .25], [0, .27, .50, .60, .61, .565, .49, .36, .26], [0, .34, .62, .77, .80, .73, .58, .39, .28], [0, .40, .78, .98, 1.02, .92, .70, .44, .30]];
const RF = [[0, .12, .21, .25, .26, .28, .26, .22, .2], [0, .14, .24, .275, .32, .405, .41, .31, .22], [0, .22, .46, .58, .57, .49, .42, .32, .24], [0, .32, .65, .85, .87, .73, .54, .36, .26], [0, .37, .82, 1.08, 1.12, .95, .66, .40, .28]];
const RB = [[0, .14, .26, .34, .34, .30, .27, .23, .2], [0, .15, .30, .40, .41, .38, .34, .28, .22], [0, .22, .44, .58, .58, .47, .38, .31, .24], [0, .30, .58, .74, .73, .58, .44, .34, .26], [0, .36, .70, .90, .88, .70, .50, .36, .28]];
const YS = [[.50, .51, .62, .80, 1.0, 1.2, 1.4, 1.58, 1.78], [.46, .47, .58, .77, .98, 1.2, 1.41, 1.58, 1.78], [.40, .41, .54, .75, .97, 1.19, 1.4, 1.58, 1.78], [.34, .35, .49, .71, .95, 1.18, 1.4, 1.58, 1.78], [.28, .29, .44, .68, .93, 1.17, 1.4, 1.58, 1.78]];

/* a closed tube of rings with shared seam vertices, so shading has no visible join */
class Tube extends Mesh {
  constructor(nu, nv, mat, caps = true) {
    const g = new BufferGeometry(), n = (nu + 1) * nv, idx = [];
    g.setAttribute("position", new BufferAttribute(new Float32Array(n * 3), 3));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * nv + j, b = i * nv + (j + 1) % nv, c = a + nv, d = b + nv; idx.push(a, c, b, b, c, d); }
    g.setIndex(idx); super(g, mat); this.nu = nu; this.nv = nv; this.caps = caps; this.castShadow = this.receiveShadow = true; this.frustumCulled = false;
  }
  fill(f) { const p = this.geometry.attributes.position, v = new Vector3(); let k = 0;
    for (let i = 0; i <= this.nu; i++) for (let j = 0; j < this.nv; j++) { f(i / this.nu, j / this.nv * Math.PI * 2, v); p.setXYZ(k++, v.x, v.y, v.z); }
    p.needsUpdate = true; this.geometry.computeVertexNormals();
    if (this.caps) { const N = this.geometry.attributes.normal; for (const i of [0, this.nu]) { let x = 0, y = 0, z = 0; const q = i ? i - 1 : 1; for (let j = 0; j < this.nv; j++) { x += N.getX(q * this.nv + j); y += N.getY(q * this.nv + j); z += N.getZ(q * this.nv + j); } const l = Math.hypot(x, y, z) || 1; for (let j = 0; j < this.nv; j++) N.setXYZ(i * this.nv + j, x / l, y / l, z / l); } }
    return this; }
  /* sweep along points; r(t) radius, or [side, up] radii; ends are rounded */
  sweep(pts, r, up = new Vector3(0, 1, 0), round = [1, 1]) {
    const c = new CatmullRomCurve3(pts.map((p) => new Vector3(...p))), P = new Vector3(), T = new Vector3(), S = new Vector3(), U = new Vector3(), e = .09;
    return this.fill((t, a, v) => { /* end caps: compress the first and last few rings into a half ball */
      const u = t < e ? 0 : t > 1 - e ? 1 : (t - e) / (1 - 2 * e); c.getPoint(u, P); c.getTangent(u, T); S.crossVectors(T, up).normalize(); U.crossVectors(S, T).normalize();
      let q = r(u); if (!Array.isArray(q)) q = [q, q]; let k = 1, o = 0;
      if (t < e) { const w = 1 - t / e; k = Math.sqrt(Math.max(0, 1 - w * w)); o = -w * Math.min(...q) * round[0]; } else if (t > 1 - e) { const w = (t - 1 + e) / e; k = Math.sqrt(Math.max(0, 1 - w * w)); o = w * Math.min(...q) * round[1]; }
      v.copy(P).addScaledVector(T, o).addScaledVector(S, Math.cos(a) * q[0] * k).addScaledVector(U, Math.sin(a) * q[1] * k); }); }
}

export const EMOTES = ["jump", "flex", "dance", "spin", "wave"];
export function createAvatar(canvas, opt = {}) {
  const R = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power", preserveDrawingBuffer: !!opt.keep });
  R.outputColorSpace = SRGBColorSpace; R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = .93; R.shadowMap.enabled = true; R.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene(), pm = new PMREMGenerator(R); scene.environment = pm.fromScene(new RoomEnvironment(), .05).texture; scene.environmentIntensity = .36; pm.dispose();
  const cam = new PerspectiveCamera(26, 1, .1, 40);
  const key = new DirectionalLight(0xfff4e8, 2.35); key.position.set(-2.6, 5.2, 4.6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 9; key.shadow.bias = -.0006; key.shadow.normalBias = .025; Object.assign(key.shadow.camera, { left: -2.2, right: 2.2, top: 3.2, bottom: -1, near: 1, far: 12 });
  const rim = new DirectionalLight(0xff5a5a, 1.5); rim.position.set(3.4, 2.6, -3.6); const rim2 = new DirectionalLight(0xcfe0ff, .7); rim2.position.set(-3.5, 2.4, -3);
  scene.add(key, rim, rim2, new HemisphereLight(0xffffff, 0x3a3a44, .38));

  const white = new MeshPhysicalMaterial({ color: 0xeee9e1, roughness: .56, clearcoat: .12, clearcoatRoughness: .5, sheen: .3, sheenColor: new Color(0xffffff), sheenRoughness: .6 }), whiteD = white.clone(); whiteD.side = DoubleSide;
  const red = new MeshPhysicalMaterial({ color: 0xd8282c, roughness: .38, clearcoat: .35, clearcoatRoughness: .35 }), yel = new MeshPhysicalMaterial({ color: 0xf5a318, roughness: .42, clearcoat: .25, clearcoatRoughness: .4 }), yelD = yel.clone(); yelD.side = DoubleSide;
  const dark = new MeshStandardMaterial({ color: 0x14161c, roughness: .35 }), black = new MeshPhysicalMaterial({ color: 0x0b0c10, roughness: .12, clearcoat: 1 }), eyeW = new MeshPhysicalMaterial({ color: 0xffffff, roughness: .18, clearcoat: .8 }), mouth = new MeshStandardMaterial({ color: 0x3a0a0c, roughness: .8 }), tongue = new MeshStandardMaterial({ color: 0xe0555a, roughness: .5 }), claw = new MeshStandardMaterial({ color: 0xd9c9a2, roughness: .4 }), glint = new MeshBasicMaterial({ color: 0xffffff });
  const gold = new MeshStandardMaterial({ color: 0xf2b632, metalness: .85, roughness: .25 }), steel = new MeshStandardMaterial({ color: 0x50545e, metalness: .7, roughness: .35 }), iron = new MeshStandardMaterial({ color: 0x1b1c20, metalness: .3, roughness: .5 });
  const ball = new SphereGeometry(1, 36, 24);
  const egg = (m, x, y, z, a, b, c, par, rot) => { const e = new Mesh(ball, m); e.position.set(x, y, z); e.scale.set(a, b, c); if (rot) e.rotation.set(...rot); e.castShadow = true; e.receiveShadow = ![dark, black, eyeW, glint].includes(m); par.add(e); return e; };

  const root = new Group(), chick = new Group(), torso = new Group(), head = new Group(); scene.add(root); root.add(chick); chick.add(torso); torso.add(head);
  /* ---- body ---- */
  const body = new Tube(72, 104, white); torso.add(body);
  let st = { s: 0, m: .4, jig: 0, pump: 0, wave: 0, sq: 0 };
  const T = {};
  const radii = (t) => ({ y: cr(T.y, t), x: Math.max(0, cr(T.x, t)), f: Math.max(0, cr(T.f, t)), b: Math.max(0, cr(T.b, t)) });
  const atY = (y) => { let a = 0, b = 1; for (let i = 0; i < 18; i++) { const c = (a + b) / 2; cr(T.y, c) < y ? a = c : b = c; } return radii((a + b) / 2); };
  function shapeBody() {
    const { s, m, jig } = st; T.x = mix(RX, s); T.f = mix(RF, s); T.b = mix(RB, s); T.y = mix(YS, s);
    const lean = gs(s, 0, .75), ms = m * lean;
    body.fill((t, a, v) => { const q = radii(t), cs = Math.cos(a), sn = Math.sin(a), z = sn > 0 ? q.f : q.b, w = gs(q.y, .95, .32);
      let d = 0; if (sn > 0) { const X = cs * q.x; /* chest and stomach lines on a lean body */
        d += ms * (.075 * (gs(X, .165, .125) + gs(X, -.165, .125)) * (q.y < 1.27 ? gs(q.y, 1.27, .075) : gs(q.y, 1.27, .20)) - .030 * gs(X, 0, .026) * gs(q.y, 1.0, .30));
        for (const yy of [.72, .86, 1.0]) d += ms * .046 * (gs(X, .088, .058) + gs(X, -.088, .058)) * gs(q.y, yy, .050); }
      v.set(cs * (q.x + w * Math.max(0, s) * .02 * jig), q.y - w * Math.max(0, s) * .05 * jig * (sn > 0 ? 1 : .5), sn * z + (sn > 0 ? d + w * Math.max(0, s) * .045 * jig * sn : 0)); });
  }
  /* ---- head: a hood with a scalloped feather hem ---- */
  const hood = new Tube(46, 88, whiteD); head.add(hood);
  const HR = [0, .15, .27, .36, .41, .425, .42, .42, .45, .50, .52], HY = [2.50, 2.487, 2.43, 2.33, 2.20, 2.05, 1.90, 1.76, 1.63, 1.52, 1.47];
  const headR = (y) => { for (let i = 0; i < HY.length - 1; i++) if (y <= HY[i] && y >= HY[i + 1]) return lerp(HR[i], HR[i + 1], (HY[i] - y) / (HY[i] - HY[i + 1])); return .4; };
  function shapeHead() { const s = st.s, ch = clamp(s, -1, 3.4);
    hood.fill((t, a, v) => { const inn = t > .92, u = inn ? 1 : t / .92; let r = cr(HR, u), y = cr(HY, u); const hem = u > .72 ? ((u - .72) / .28) ** 2 : 0, sc = Math.abs(Math.sin(a * 6.5 + .8)) ** .7;
      r *= 1 + .045 * ch * gs(y, 1.84, .2) + .03 * ch * hem; y -= hem * (.10 * sc - .02); r += hem * .03 * sc; if (hem > 0) { const q = atY(y + .01), k = Math.sin(a) < 0 ? q.f : q.b, rb = Math.hypot(Math.cos(a) * q.x, Math.sin(a) * k) + .020 + .018 * sc; r = Math.max(r, lerp(r, rb, Math.min(1, hem * 2.2))); } if (inn) { const w = (t - .92) / .08; r -= w * .07; y += w * .04; }
      v.set(Math.cos(a) * r, y, -Math.sin(a) * r * .93); }); }
  /* comb, wattle, beak, eyes, brows */
  for (const [z, y, a, b] of [[.17, 2.60, .125, .215], [-.03, 2.69, .135, .215], [-.235, 2.60, .115, .165], [-.365, 2.45, .085, .105]]) egg(red, 0, y, z, .088, b, a, head, [z < -.1 ? -.45 : z < .1 ? -.12 : .16, 0, 0]);
  egg(red, 0, 2.47, -.08, .082, .13, .33, head);
  const wat = new Group(); wat.position.set(0, 1.69, .40); head.add(wat); egg(red, .072, -.10, .03, .088, .145, .075, wat, [0, 0, .12]); egg(red, -.072, -.10, .03, .088, .145, .075, wat, [0, 0, -.12]);
  const up = new Tube(26, 32, yel), jaw = new Group(), low = new Tube(22, 32, yel); head.add(up, jaw); jaw.add(low); jaw.position.set(0, 1.86, .3);
  up.sweep([[0, 1.955, .30], [0, 2.000, .44], [0, 1.965, .60], [0, 1.845, .715]], (t) => [.245 * (1 - t ** 2.1) + .030, .100 * (1 - t ** 2.4) + .032]);
  low.sweep([[0, -.035, .02], [0, -.110, .16], [0, -.120, .32]], (t) => [.200 * (1 - t ** 2.2) + .050, .040 + .012 * (1 - t)]);
  const mo = egg(mouth, 0, 1.845, .405, .185, .100, .135, head), tg = egg(tongue, 0, -.055, .17, .105, .040, .125, jaw, [.22, 0, 0]); mo.receiveShadow = tg.receiveShadow = false;
  for (const k of [1, -1]) egg(dark, k * .040, 2.083, .545, .013, .008, .018, head, [.35, 0, 0]);
  const eyes = [], brows = [];
  for (const k of [1, -1]) { const g = new Group(); g.position.set(k * .168, 2.165, .335); g.rotation.set(-.12, k * .34, 0); head.add(g);
    egg(dark, 0, .003, -.012, .116, .158, .045, g); egg(eyeW, 0, 0, 0, .108, .149, .052, g); const pu = new Group(); g.add(pu); pu.position.set(-k * .014, -.018, .03); egg(black, 0, 0, 0, .062, .092, .032, pu); egg(glint, .020, .040, .024, .019, .024, .012, pu); egg(glint, -.022, -.036, .024, .009, .011, .008, pu); eyes.push({ g, pu });
    const br = new Tube(14, 12, dark); br.sweep([[-.07, -.012, 0], [0, .022, .012], [.07, -.004, 0]], (t) => .008 + .018 * Math.sin(Math.PI * clamp(t, .05, .95)), new Vector3(0, 0, 1)); br.position.set(k * .18, 2.375, .315); br.rotation.set(-.35, k * .42, k * .14); head.add(br); brows.push(br); }
  /* ---- arms ---- */
  const arms = [1, -1].map(() => { const g = new Group(), t = new Tube(40, 26, white), f = new Group(); torso.add(g); g.add(t, f); const fi = [];
    egg(white, 0, 0, 0, .118, .112, .110, f); for (let i = 0; i < 4; i++) fi.push(egg(white, -.055 + i * .037, .035, .082, .027, .055, .040, f, [.35, 0, 0])); egg(white, -.085, -.01, .070, .032, .060, .036, f, [.2, 0, -.9]);
    f.scale.setScalar(1.28); return { g, t, f }; });
  function shapeArms() { const { s, m, pump, wave } = st, sh = atY(1.30), fat = Math.max(0, s), x0 = sh.x * .84, b = .022 * fat, thin = Math.min(0, s), big = m * lerp(1, .45, clamp(fat / 2, 0, 1)) * (1 + .7 * pump);
    /* flexing arm */
    const X = x0 + .46 + .03 * fat, el = [X, 1.20 + .05 * pump, .02], fist = [lerp(X - .05, X - .17, pump) + wave * .10, lerp(1.80, 1.74, pump) + Math.abs(wave) * .03, lerp(.14, .18, pump)];
    const A = arms[0], pr = (t) => { const bi = gs(t, .27, .15), fo = gs(t, .66, .14); return .122 + b * (1 - t * .4) + thin * .034 + bi * (.018 + .105 * big) + fo * (.008 + .038 * big) - .026 * gs(t, .47, .07) - .024 * gs(t, .97, .14); };
    A.t.sweep([[x0 - .14, 1.28, -.05], [x0 + .12, 1.290, -.02], [lerp(x0, X, .70), 1.215, .005], el, [X + .015, 1.44, .07], fist], pr, new Vector3(0, 0, 1)); A.f.position.set(fist[0] - .01, fist[1] + .100, fist[2]); A.f.rotation.set(-.1, -.5, .12 - wave * .3);
    /* hand on hip */
    const hip = atY(.86), B = arms[1], hx = -(hip.x + .035), ex = -(Math.max(x0 + .30, hip.x + .26)), pl = (t) => .116 + b * (1 - t * .4) + thin * .034 + gs(t, .28, .16) * (.014 + .070 * big) - .018 * gs(t, .52, .08) - .030 * gs(t, .97, .16);
    B.t.sweep([[-x0 + .14, 1.28, -.05], [-x0 - .10, 1.255, -.03], [ex + .03, 1.08, -.05], [ex + .06, .95, .0], [hx - .04, .86, .15]], pl, new Vector3(0, 0, 1)); B.f.position.set(hx - .01, .845, .17); B.f.rotation.set(-1.2, 1.1, 0); }
  /* ---- tail and legs ---- */
  const tail = new Group(); torso.add(tail); const feathers = [[0, .62, .42, .078], [.12, .52, .50, .072], [-.12, .52, .50, .072], [.20, .26, .50, .066], [-.20, .26, .50, .066], [0, .36, .56, .072]].map(([x, h, d, r]) => { const f = new Tube(26, 18, red); f.sweep([[x * .2, 0, .06], [x * .55, h * .55, -d * .42], [x, h * .92, -d * .85], [x * 1.25, h * .66, -d * 1.18]], (t) => [r * (1 - .84 * t ** 2.6) * .62, r * (.75 + .5 * Math.sin(t * 2.6)) * (1 - .80 * t ** 3)], new Vector3(0, 1, 0)); tail.add(f); return f; });
  egg(white, 0, .05, .05, .17, .17, .14, tail);
  const legs = [1, -1].map((k) => { const g = new Group(), th = egg(white, 0, .42, 0, .18, .19, .18, g); chick.add(g); const sk = new Tube(30, 18, yel); sk.sweep([[0, .40, 0], [0, .22, -.008], [0, .075, 0]], (t) => .054 + .006 * Math.sin(t * 34) * (t < .85 ? 1 : 0) + .016 * gs(t, 1, .2)); g.add(sk);
    for (const [a, l, r] of [[.52, .24, .048], [0, .28, .052], [-.52, .24, .048], [Math.PI, .13, .040]]) { const d = [Math.sin(a), Math.cos(a)], t = new Tube(20, 16, yel); t.sweep([[0, .062, 0], [d[0] * l * .5, .070, d[1] * l * .5], [d[0] * l, .046, d[1] * l]], (u) => r * (1 - .22 * u) + .004 * Math.sin(u * 22)); g.add(t);
      const c = new Mesh(new ConeGeometry(.026, .085, 14), claw); c.position.set(d[0] * (l + .055), .038, d[1] * (l + .055)); c.rotation.set(Math.PI / 2 + .25, 0, 0); const h = new Group(); h.rotation.y = a; c.position.set(0, .036, l + .055); h.add(c); c.castShadow = true; g.add(h); }
    g.rotation.y = k * .30; return { g, th, k }; });
  /* ---- accessories ---- */
  const acc = {}; const add = (k, g, p) => { g.visible = false; p.add(g); acc[k] = g; return g; };
  { const g = add("band", new Group(), head), b = new Mesh(new TorusGeometry(.325, .042, 16, 64), red); b.scale.set(1, .96, 1.45); b.rotation.x = Math.PI / 2 - .10; b.position.y = 2.395; g.add(b); const w = new Mesh(new TorusGeometry(.333, .016, 12, 64), eyeW); w.scale.set(1.04, 1, 1); w.rotation.x = Math.PI / 2 - .10; w.position.y = 2.395; g.add(w); for (const k of [1, -1]) egg(red, k * .05, 2.33, -.37, .035, .11, .018, g, [.3, 0, k * .35]); }
  { const g = add("medal", new Group(), torso); g.userData.fit = () => { const q = atY(1.16); g.position.set(0, 1.16, q.f + .035 + .03 * Math.max(0, st.m * gs(st.s, 0, .75))); }; const d = new Mesh(new CylinderGeometry(.105, .105, .03, 40), gold); d.rotation.x = Math.PI / 2; g.add(d); const ri = new Mesh(new TorusGeometry(.088, .012, 10, 40), gold); ri.position.z = .016; g.add(ri);
    const sp = new Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .024 : .058; sp[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } const star = new Mesh(new ExtrudeGeometry(sp, { depth: .010, bevelSize: .004, bevelThickness: .004, bevelSegments: 2 }), red); star.position.z = .016; g.add(star); for (const k of [1, -1]) { const b = new Mesh(new BoxGeometry(.045, .34, .012), red); b.position.set(k * .075, .22, -.03); b.rotation.set(-.12, 0, -k * .42); g.add(b); } }
  { const g = add("shades", new Group(), head); for (const k of [1, -1]) { const l = egg(black, k * .168, 2.165, .395, .150, .120, .035, g, [-.10, k * .30, 0]); const a = new Mesh(new CylinderGeometry(.014, .014, .38, 10), black); a.position.set(k * .362, 2.20, .20); a.rotation.set(Math.PI / 2, 0, k * .24); g.add(a); egg(glint, k * .168 - .05, 2.215, .432, .030, .010, .004, g, [0, k * .3, .5]); } const b = new Mesh(new CylinderGeometry(.014, .014, .1, 10), black); b.rotation.z = Math.PI / 2; b.position.set(0, 2.20, .43); g.add(b); }
  { const g = add("dumb", new Group(), arms[0].f); const b = new Mesh(new CylinderGeometry(.026, .026, .50, 16), steel); b.rotation.z = Math.PI / 2; g.add(b); for (const k of [1, -1]) for (const [x, r] of [[.17, .125], [.225, .10]]) { const w = new Mesh(new CylinderGeometry(r, r, .05, 32), k ? iron : red); w.rotation.z = Math.PI / 2; w.position.x = k * x; w.castShadow = true; g.add(w); } g.position.set(0, .03, .07); }
  { const g = add("crown", new Group(), head); g.position.set(0, 2.88, -.02); g.rotation.x = -.05; const r = new Mesh(new CylinderGeometry(.17, .15, .09, 40, 1, true), gold.clone()); r.material.side = DoubleSide; g.add(r); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, c = new Mesh(new ConeGeometry(.055, .14, 16), gold); c.position.set(Math.sin(a) * .155, .10, Math.cos(a) * .155); g.add(c); egg(i % 2 ? red : eyeW, Math.sin(a) * .16, .185, Math.cos(a) * .16, .022, .022, .022, g); } }
  { const g = add("cape", new Group(), torso), c = new Tube(30, 40, Object.assign(red.clone(), { side: DoubleSide }), false); c.visible = true; g.add(c); g.userData.fit = () => c.fill((t, a, v) => { const u = a / (Math.PI * 2), w = lerp(-1, 1, u < .5 ? u * 2 : 2 - u * 2), y = lerp(1.47, .30, t), q = atY(Math.max(.9, y)), an = -Math.PI / 2 + w * lerp(1.25, 1.02, t), r = 1 + .05 + t * .22 + .035 * Math.sin(w * 9 + 1) * t; v.set(Math.cos(an) * q.x * r, y, Math.sin(an) * q.b * r - t * .12 - (u < .5 ? 0 : .012)); }); }
  /* ---- the dial from the logo as a platform ---- */
  const base = new Group(); scene.add(base); const plat = new Mesh(new CylinderGeometry(1.42, 1.50, .10, 96), new MeshStandardMaterial({ color: 0x2a2a2e, roughness: .55, metalness: .25 })); plat.position.y = -.055; plat.receiveShadow = true; base.add(plat);
  const lip = new Mesh(new TorusGeometry(1.42, .022, 12, 120), new MeshStandardMaterial({ color: 0x6b6b72, roughness: .3, metalness: .7 })); lip.rotation.x = Math.PI / 2; lip.position.y = -.006; base.add(lip);
  const tOff = new MeshStandardMaterial({ color: 0x5c5c63, roughness: .5 }), tOn = new MeshStandardMaterial({ color: 0xff3a3f, emissive: 0xff2328, emissiveIntensity: 1.1, roughness: .4 }), ticks = [];
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, L = i % 5 ? .07 : .13, t = new Mesh(new BoxGeometry(i % 5 ? .016 : .030, .012, L), tOff); t.position.set(Math.sin(a) * (1.33 - L / 2), .002, Math.cos(a) * (1.33 - L / 2)); t.rotation.y = a; base.add(t); ticks.push(t); }
  /* ---- confetti ---- */
  const conf = []; for (let i = 0; i < 46; i++) { const c = new Mesh(new BoxGeometry(.05, .008, .03), new MeshStandardMaterial({ color: [0xdc2328, 0xf5f5f6, 0xf0c36a, 0x8d8d94][i % 4], roughness: .5 })); c.visible = false; scene.add(c); conf.push({ c, v: new Vector3(), r: new Vector3(), t: 0 }); }

  function fit() { const { s } = st; shapeBody(); shapeHead(); shapeArms(); const fat = Math.max(0, s), q = atY(.98);
    tail.position.set(0, 1.02 + .02 * fat, -q.b * .86); tail.scale.setScalar(1 + .05 * fat);
    for (const l of legs) { l.g.position.x = l.k * (.215 + .075 * fat + Math.min(0, s) * .03); const w = .172 + .030 * fat + Math.min(0, s) * .038 + .03 * st.m * gs(s, 0, .8); l.th.scale.set(w, .215, w * 1.02); l.th.position.set(0, .47 - .035 * fat, -.02 - .03 * fat); }
    head.position.z = .02 + .02 * fat;
    for (const k in acc) if (acc[k].visible) acc[k].userData.fit?.(); }

  /* ---- state, springs and moves ---- */
  let want = { s: 0, m: .4 }, yaw = opt.yaw ?? -.35, vy = 0, drag = null, now = 0, last = 0, raf = 0, on = false, dirty = true, move = null, blink = 2, jv = 0, lookX = 0, still = false, dist = 0, slow = 0, cap = opt.dpr || 2, first = true;
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; const d = Math.min(cap, devicePixelRatio || 1); R.setPixelRatio(d); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); dist = 0; dirty = true; };
  const ease = (x) => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
  function party() { for (const p of conf) { p.c.visible = true; p.t = 1.6 + Math.random() * .9; p.c.position.set((Math.random() - .5) * .5, 2.5, (Math.random() - .5) * .5); p.v.set((Math.random() - .5) * 3, 2 + Math.random() * 2.2, (Math.random() - .5) * 3); p.r.set(Math.random() * 9, Math.random() * 9, Math.random() * 9); } }
  function play(k) { if (still) return; move = { k, t: 0, d: { jump: .95, flex: 1.9, dance: 2.6, spin: 1.2, wave: 1.9, grow: 1.5 }[k] || 1 }; wake(); }
  function step(dt) {
    now += dt; const calm = still ? 0 : 1; let ch = dirty;
    if (Math.abs(want.s - st.s) > .002 || Math.abs(want.m - st.m) > .004) { const k = 1 - Math.exp(-dt * 3.2); st.s = lerp(st.s, want.s, k); st.m = lerp(st.m, want.m, k); ch = true; if (still || Math.abs(want.s - st.s) <= .002) { st.s = want.s; st.m = want.m; } }
    let y = 0, sq = 0, rz = 0, rx = 0, sy = 0, pump = .12 + .12 * Math.sin(now * 1.7) * calm, wave = 0, mouthO = .10 + .03 * Math.sin(now * 2) * calm, hop = 0;
    if (move) { move.t += dt; const p = clamp(move.t / move.d, 0, 1), e = Math.sin(p * Math.PI);
      if (move.k === "jump") { const u = clamp((p - .2) / .55, 0, 1); hop = .55 * 4 * u * (1 - u); sq = p < .2 ? -.10 * Math.sin(p / .2 * Math.PI) : p > .75 ? -.12 * Math.sin((p - .75) / .25 * Math.PI) : .05; mouthO = .3; if (p > .74 && !move.l) { move.l = 1; jv += 9; } }
      if (move.k === "flex") { pump = e * (.75 + .25 * Math.sin(move.t * 11)); rz = -.05 * e; mouthO = .05; }
      if (move.k === "dance") { const b = move.t * 8.5; rz = .10 * Math.sin(b) * e; hop = .09 * Math.abs(Math.sin(b)) * e; sy = .35 * Math.sin(b / 2) * e; pump = .5 + .5 * Math.sin(b); jv += Math.cos(b) * dt * 26 * e; mouthO = .24; }
      if (move.k === "spin") { sy = ease(p) * Math.PI * 2; hop = .12 * e; }
      if (move.k === "wave") { wave = Math.sin(move.t * 9) * e; pump = 0; rz = .04 * e; mouthO = .26; }
      if (move.k === "grow") { sq = .05 * Math.sin(move.t * 16) * (1 - p); jv += Math.sin(move.t * 20) * dt * 22 * (1 - p); }
      if (p >= 1) move = null; }
    y = hop; const jel = clamp(st.s, 0, 3.4); jv += (-st.jig * 170 - jv * 7) * dt; st.jig = clamp(st.jig + jv * dt, -1.6, 1.6); if (Math.abs(jv) + Math.abs(st.jig) > .01 && jel > .05) ch = true;
    st.pump = pump; st.wave = wave; if (calm || ch) { if (ch) fit(); else shapeArms(); }
    const br = Math.sin(now * 2.1) * calm; torso.scale.set(1 + .004 * br - sq * .4, 1 + .007 * br + sq, 1 + .010 * br - sq * .4); chick.position.y = y; chick.rotation.set(rx, sy, rz); torso.rotation.z = .012 * Math.sin(now * 1.05) * calm; head.rotation.set(.02 * Math.sin(now * 1.3) * calm, 0, .025 * Math.sin(now * .9) * calm); tail.rotation.set(.05 * Math.sin(now * 2.4) * calm, .10 * Math.sin(now * 1.9) * calm, 0); jaw.rotation.x = mouthO; wat.rotation.x = st.jig * .08 + .04 * Math.sin(now * 2.2) * calm;
    blink -= dt; if (blink < -.14) blink = 2 + Math.random() * 3.5; const bl = blink < 0 && calm ? .1 : 1; lookX = lerp(lookX, clamp(Math.sin(yaw) * -.03, -.024, .024), .1); for (const e of eyes) { e.g.scale.y = bl; e.pu.position.x = (e === eyes[0] ? -.014 : .014) + lookX; }
    if (!drag) { vy *= Math.exp(-dt * 2.3); yaw += vy * dt; } root.rotation.y = yaw; base.rotation.y = yaw;
    for (const p of conf) if (p.c.visible) { p.t -= dt; p.v.y -= 5.5 * dt; p.v.multiplyScalar(1 - dt * .9); p.c.position.addScaledVector(p.v, dt); p.c.rotation.set(p.r.x * now, p.r.y * now, p.r.z); if (p.t < 0 || p.c.position.y < 0) p.c.visible = false; }
    /* keep the whole chicken and the dial in view */
    const half = Math.tan(cam.fov * Math.PI / 360), need = Math.max(1.84 / half, (1.60 + .03 * jel) / (half * cam.aspect)) * (opt.zoom || 1); dist = dist ? lerp(dist, need, 1 - Math.exp(-dt * 4)) : need; cam.position.set(0, 1.34 + dist * .11, dist); cam.lookAt(0, 1.34, 0);
    R.render(scene, cam); dirty = false; if (first) { first = false; opt.onReady?.(); } }
  const busy = () => move || drag || Math.abs(vy) > .02 || Math.abs(want.s - st.s) > .002 || conf.some((p) => p.c.visible);
  function loop(t) { raf = 0; if (!on) return; const gap = t - last; if (gap < (busy() ? 14 : 31)) { raf = requestAnimationFrame(loop); return; } last = t; /* a slow phone gets a lighter picture */ if (cap > 1.25 && busy()) { slow = gap > 42 && gap < 400 ? slow + 1 : Math.max(0, slow - 2); if (slow > 24) { cap = 1.25; key.shadow.mapSize.set(512, 512); key.shadow.map?.dispose(); key.shadow.map = null; size(); } } step(Math.min(.05, gap / 1000)); if (!still || busy()) raf = requestAnimationFrame(loop); }
  function wake() { if (on && !raf) { raf = requestAnimationFrame(loop); } }
  /* ---- turning by finger, mouse or keys ---- */
  canvas.style.touchAction = "pan-y"; canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, yaw, t: performance.now(), m: 0, px: e.clientX, pt: performance.now() }; vy = 0; canvas.setPointerCapture(e.pointerId); wake(); });
  canvas.addEventListener("pointermove", (e) => { if (!drag) return; const d = e.clientX - drag.x, n = performance.now(); drag.m = Math.max(drag.m, Math.hypot(d, e.clientY - drag.y)); yaw = drag.yaw + d * .011; const k = (e.clientX - drag.px) * .011 / Math.max(.008, (n - drag.pt) / 1000); vy = lerp(vy, clamp(k, -14, 14), .5); drag.px = e.clientX; drag.pt = n; wake(); });
  const end = (e) => { if (!drag) return; const tap = e.type === "pointerup" && drag.m < 8 && performance.now() - drag.t < 450; if (performance.now() - drag.pt > 90 || still) vy = 0; drag = null; if (tap) opt.onTap?.(); wake(); };
  canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); yaw += e.key === "ArrowLeft" ? -.3 : .3; dirty = true; wake(); } if (e.key === "Enter" || e.key === " ") { e.preventDefault(); opt.onTap?.(); } });
  const ro = new ResizeObserver(() => { size(); wake(); }); ro.observe(canvas); size();
  return {
    play, party, show(v) { on = v; last = performance.now(); if (v) { dirty = true; wake(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    set(o) { if (o.s != null) want.s = clamp(o.s, -1, 3.4); if (o.m != null) want.m = clamp(o.m, 0, 1); if (o.now) { st.s = want.s; st.m = want.m; } if (o.still != null) still = o.still; if (o.acc) { for (const k in acc) acc[k].visible = o.acc.includes(k); wake(); } if (o.part != null) ticks.forEach((t, i) => { t.material = i < Math.round(o.part * 60) ? tOn : tOff; }); dirty = true; wake(); },
    frame(o = {}) { if (o.yaw != null) yaw = o.yaw; if (o.move) move = { k: o.move, t: o.t, d: { jump: .95, flex: 1.9, dance: 2.6, spin: 1.2, wave: 1.9 }[o.move] }; dirty = true; step(.0001); return st.s; },
    dispose() { on = false; ro.disconnect(); R.dispose(); } };
}
