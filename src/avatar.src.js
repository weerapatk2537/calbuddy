/* CalBuddy's Pomeranian: a procedural 3D dog with shell fur and six looks.
   form 0 very thin, 1 thin, 2 fit, 3 balanced, 4 chubby, 5 very big; fat 0..1 = place inside that form. Bundled with three.js (MIT). */
import { WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BufferGeometry, InstancedBufferGeometry, BufferAttribute, InstancedBufferAttribute, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, Color, Vector3, CatmullRomCurve3, TubeGeometry, SphereGeometry, CylinderGeometry, TorusGeometry, ConeGeometry, BoxGeometry, DirectionalLight, HemisphereLight, PMREMGenerator, PCFSoftShadowMap, SRGBColorSpace, ACESFilmicToneMapping, DoubleSide, Shape, ExtrudeGeometry, LatheGeometry, Vector2 } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), sst = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, hyp = Math.hypot;
/* ---- soft solids: ["e", x,y,z, a,b,c, k] ellipsoid, ["c", x,y,z,r, x,y,z,r, k] tapered capsule; k = how softly it melts into the rest ---- */
const ell = (x, y, z, a, b, c) => { const k0 = hyp(x / a, y / b, z / c), k1 = hyp(x / a / a, y / b / b, z / c / c); return k1 < 1e-6 ? -Math.min(a, b, c) : k0 * (k0 - 1) / k1; };
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const solid = (prims, K = .12) => { const P = prims.map((p) => p[0] === "e" ? { e: 1, p: p.slice(1, 7), k: p[7] ?? K } : { p: p.slice(1, 9), k: p[9] ?? K });
  return (x, y, z) => { let d = 9; for (const q of P) { const p = q.p; let v; if (q.e) v = ell(x - p[0], y - p[1], z - p[2], p[3], p[4], p[5]); else { const dx = p[4] - p[0], dy = p[5] - p[1], dz = p[6] - p[2], t = clamp(((x - p[0]) * dx + (y - p[1]) * dy + (z - p[2]) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1); v = hyp(x - p[0] - dx * t, y - p[1] - dy * t, z - p[2] - dz * t) - lerp(p[3], p[7], t); } d = d > 8 ? v : smin(d, v, q.k); } return d; }; };
/* surface nets: turns a solid into a smooth mesh. iso lets clothes reuse the body a little further out */
function sample(f, b, h) { const n = [0, 1, 2].map((i) => Math.ceil((b[i + 3] - b[i]) / h) + 1), v = new Float32Array(n[0] * n[1] * n[2]); let k = 0; for (let z = 0; z < n[2]; z++) for (let y = 0; y < n[1]; y++) for (let x = 0; x < n[0]; x++) v[k++] = f(b[0] + x * h, b[1] + y * h, b[2] + z * h); return { f, b, h, n, v }; }
function surf(S, iso, paint) { const { f, b, h, n, v } = S, [nx, ny, nz] = n, id = new Int32Array(v.length).fill(-1), pos = [], idx = [], at = (x, y, z) => x + nx * (y + ny * z), C = [];
  for (let i = 0; i < 8; i++) C.push([i & 1, i >> 1 & 1, i >> 2 & 1]); const E = []; for (let i = 0; i < 8; i++) for (const a of [1, 2, 4]) if (!(i & a)) E.push([i, i | a]);
  const g = new Float32Array(8);
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) { let m = 0; for (let i = 0; i < 8; i++) { g[i] = v[at(x + C[i][0], y + C[i][1], z + C[i][2])] - iso; if (g[i] < 0) m |= 1 << i; } if (!m || m === 255) continue;
    let X = 0, Y = 0, Z = 0, c = 0; for (const [a, e] of E) if ((g[a] < 0) !== (g[e] < 0)) { const t = g[a] / (g[a] - g[e]); X += lerp(C[a][0], C[e][0], t); Y += lerp(C[a][1], C[e][1], t); Z += lerp(C[a][2], C[e][2], t); c++; }
    id[at(x, y, z)] = pos.length / 3; pos.push(b[0] + (x + X / c) * h, b[1] + (y + Y / c) * h, b[2] + (z + Z / c) * h); }
  const quad = (a, b, c, d, fl) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; fl ? idx.push(a, c, b, a, d, c) : idx.push(a, b, c, a, c, d); };
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const q = v[at(x, y, z)] < iso;
    if (q !== v[at(x + 1, y, z)] < iso) quad(id[at(x, y - 1, z - 1)], id[at(x, y, z - 1)], id[at(x, y, z)], id[at(x, y - 1, z)], !q);
    if (q !== v[at(x, y + 1, z)] < iso) quad(id[at(x - 1, y, z - 1)], id[at(x - 1, y, z)], id[at(x, y, z)], id[at(x, y, z - 1)], !q);
    if (q !== v[at(x, y, z + 1)] < iso) quad(id[at(x - 1, y - 1, z)], id[at(x, y - 1, z)], id[at(x, y, z)], id[at(x - 1, y, z)], !q); }
  const N = pos.length / 3, nor = new Float32Array(N * 3), len = new Float32Array(N), col = new Float32Array(N * 3), e = h * .6;
  for (let i = 0; i < N; i++) { const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]; let a = f(x + e, y, z) - f(x - e, y, z), c = f(x, y + e, z) - f(x, y - e, z), d = f(x, y, z + e) - f(x, y, z - e); const l = hyp(a, c, d) || 1; a /= l; c /= l; d /= l; nor.set([a, c, d], i * 3);
    const p = paint(x, y, z, a, c, d); len[i] = p[0]; col.set(p[1] || [1, 1, 1], i * 3); if (p[2]) { pos[i * 3] += a * p[2]; pos[i * 3 + 1] += c * p[2]; pos[i * 3 + 2] += d * p[2]; } }
  const G = new BufferGeometry(); G.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); G.setAttribute("normal", new BufferAttribute(nor, 3)); G.setAttribute("aLen", new BufferAttribute(len, 1)); G.setAttribute("color", new BufferAttribute(col, 3)); G.setIndex(idx); return G; }

const PINK = [1, .56, .55], DARK = [.20, .03, .04], PAW = `float paw(vec2 q){float d=length((q-vec2(0.,-.30))/vec2(.50,.40))-1.;d=min(d,length((q-vec2(-.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(.60,.10))/vec2(.19,.27))-1.);d=min(d,length((q-vec2(-.23,.50))/vec2(.20,.29))-1.);d=min(d,length((q-vec2(.23,.50))/vec2(.20,.29))-1.);return d;}`;

export function createAvatar(canvas, opt = {}) {
  const R = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power", preserveDrawingBuffer: !!opt.keep });
  R.outputColorSpace = SRGBColorSpace; R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = .92; R.shadowMap.enabled = true; R.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene(), pm = new PMREMGenerator(R); scene.environment = pm.fromScene(new RoomEnvironment(), .05).texture; scene.environmentIntensity = .5; pm.dispose();
  const cam = new PerspectiveCamera(26, 1, .1, 40);
  const key = new DirectionalLight(0xfff1e4, 2.3); key.position.set(-2.2, 5.2, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 7; key.shadow.bias = -.001; key.shadow.normalBias = .04; Object.assign(key.shadow.camera, { left: -2, right: 2, top: 3, bottom: -1.4, near: 1, far: 12 });
  const rim = new DirectionalLight(0xff4a4a, 1.7); rim.position.set(3.4, 2.2, -3.4); const rim2 = new DirectionalLight(0xffd0d0, .8); rim2.position.set(-3.5, 2.4, -3);
  scene.add(key, rim, rim2, new HemisphereLight(0xffffff, 0x5a3a3c, .55));
  const ph = (color, roughness = .5, o = {}) => new MeshPhysicalMaterial({ color, roughness, ...o });
  const M = { red: ph(0xa80c12, .6), gloss: ph(0xb40d14, .3, { clearcoat: .6 }), black: ph(0x08080a, .16, { clearcoat: 1 }), nose: ph(0x0d0b0c, .34, { clearcoat: .6 }), eye: ph(0x120806, .08, { clearcoat: 1 }), iris: ph(0x4a2412, .25), tongue: ph(0xe2505c, .42, { clearcoat: .4 }), pad: ph(0xf08f92, .6), white: ph(0xf7f5f2, .35, { clearcoat: .4 }), glint: new MeshBasicMaterial({ color: 0xffffff }), line: new MeshStandardMaterial({ color: 0x2a1512, roughness: .6 }),
    gold: new MeshStandardMaterial({ color: 0xf2b632, metalness: .85, roughness: .25 }), steel: new MeshStandardMaterial({ color: 0x9aa0aa, metalness: .8, roughness: .3 }), mat: ph(0x2c2d33, .85), leaf: ph(0x3f9a24, .55), leaf2: ph(0x67b933, .55), carrot: ph(0xee6a1c, .5), fry: ph(0xf4b52c, .5), bun: ph(0xd9852f, .42, { clearcoat: .3 }), crisp: ph(0xb9601b, .5, { clearcoat: .35 }), meat: ph(0x5a2a16, .7), cheese: ph(0xffc62e, .4), tom: ph(0xc92218, .4), wood: ph(0xa8622e, .6), box: ph(0xe2cba6, .75), cream: ph(0xfff0e6, .45), cake: ph(0xa51d22, .6), tea: ph(0xc98a55, .25, { clearcoat: .6 }), pearl: ph(0x23120c, .25), clear: ph(0xffffff, .1, { transparent: true, opacity: .25, depthWrite: false }), spark: new MeshBasicMaterial({ color: 0xffd60a }), heart: new MeshStandardMaterial({ color: 0xc00810, emissive: 0xa0060c, emissiveIntensity: .35, roughness: .35 }), dash: new MeshBasicMaterial({ color: 0xffb020 }), speed: new MeshBasicMaterial({ color: 0xe8e8ee }) };
  const ball = new SphereGeometry(1, 28, 20), keep = new Set([ball]);
  const egg = (m, x, y, z, a, b, c, par, rot) => { const e = new Mesh(ball, m); e.position.set(x, y, z); e.scale.set(a, b, c); if (rot) e.rotation.set(...rot); e.castShadow = true; e.receiveShadow = !m.isMeshBasicMaterial; par.add(e); return e; };
  const cyl = (m, x, y, z, r1, r2, h, par, rot, n = 32) => { const e = new Mesh(new CylinderGeometry(r1, r2, h, n), m); e.position.set(x, y, z); if (rot) e.rotation.set(...rot); e.castShadow = e.receiveShadow = true; par.add(e); return e; };
  const box = (m, x, y, z, a, b, c, par, rot) => { const e = new Mesh(new BoxGeometry(a, b, c), m); e.position.set(x, y, z); if (rot) e.rotation.set(...rot); e.castShadow = e.receiveShadow = true; par.add(e); return e; };
  const tube = (m, pts, r, par) => { const e = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts.map((p) => new Vector3(...p))), 20, r, 10), m); e.castShadow = true; par.add(e); return e; };
  const pawMark = (m, x, y, z, s, par, rot) => { const g = new Group(); for (const [a, b, c, d] of [[0, -.30, .50, .40], [-.60, .10, .19, .27], [.60, .10, .19, .27], [-.23, .50, .20, .29], [.23, .50, .20, .29]]) egg(m, a * s, b * s, 0, c * s, d * s, .05 * s, g); g.position.set(x, y, z); if (rot) g.rotation.set(...rot); par.add(g); return g; };

  /* ---- fur: a soft skin plus thin shells; each strand lives in a cell of 3D noise, so there are no seams ---- */
  const FURV = `attribute float aLen;attribute float aShell;varying float vH;varying vec3 vB;varying float vL;uniform vec3 uComb;uniform float uT;`, HASH = `float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
  const uT = { value: 0 };
  const furMat = (shells, comb, dens) => { const m = new MeshStandardMaterial({ color: 0xfffaf5, roughness: .86, vertexColors: true }); const uComb = { value: new Vector3(...comb) };
    m.onBeforeCompile = (s) => { s.uniforms.uComb = uComb; s.uniforms.uT = uT; s.vertexShader = (shells ? FURV : FURV.replace("attribute float aShell;", "")) + HASH + "\n" + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
        vB=position;vL=aLen;${shells ? "vH=aShell;float cl=.62+.55*ns(position*9.);vec3 cb=uComb+.35*(vec3(ns(position*6.+3.),ns(position*6.+9.),ns(position*6.+15.))-.5)*2.;transformed+=(normal*vH+cb*vH*vH+vec3(.05,0.,.02)*sin(uT*1.6+position.y*4.)*vH*vH)*aLen*cl;" : "vH=0.;transformed-=normal*.004;"}`);
      s.fragmentShader = `varying float vH;varying vec3 vB;varying float vL;` + HASH + "\n" + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
        float fl=smoothstep(.0,.07,vL);${shells ? `vec3 q=vB*${dens.toFixed(1)};vec3 c=floor(q);float r=hs(c),r2=hs(c+7.3);vec3 o=vec3(.32)+.36*vec3(r,r2,hs(c+3.1));float d=length(fract(q)-o),tip=.45+.55*r2;float rad=.74*(1.-pow(vH/tip,2.2));if(vH>tip||d>rad)discard;` : ""}
        vec3 root=mix(vec3(1.),vec3(.97,.87,.84),fl);diffuseColor.rgb*=mix(root,vec3(1.04),pow(vH,.5));`); };
    m.customProgramCacheKey = () => "fur" + (shells ? 1 : 0) + dens; return m; };
  const fq = { n: 16 }, shellsAll = [];
  function fur(geo, n, comb, par, dens = 30) { const g = new Group(), skin = new Mesh(geo, furMat(0, comb, dens)); skin.castShadow = skin.receiveShadow = true; g.add(skin);
    if (n) { const I = new InstancedBufferGeometry(), L = geo.attributes.aLen.array, ix = geo.index.array, out = []; for (const k of ["position", "normal", "aLen", "color"]) I.setAttribute(k, geo.attributes[k]); for (let i = 0; i < ix.length; i += 3) if (L[ix[i]] + L[ix[i + 1]] + L[ix[i + 2]] > .02) out.push(ix[i], ix[i + 1], ix[i + 2]); I.setIndex(out); const sh = new InstancedBufferAttribute(new Float32Array(n), 1); I.setAttribute("aShell", sh); const m = new Mesh(I, furMat(1, comb, dens)); m.receiveShadow = true; m.frustumCulled = false; g.add(m);
      const q = { n, lod(k) { const c = Math.max(4, Math.round(n * k)); for (let i = 0; i < c; i++) sh.array[i] = (i + 1) / c; sh.needsUpdate = true; I.instanceCount = c; } }; q.lod(fq.k || 1); shellsAll.push(q); }
    par.add(g); return g; }
  /* ---- clothes: the body surface pushed out a little; color.x carries the distance to the nearest edge ---- */
  const cloth = (geo, base, trim, tw, marks, par) => { const m = new MeshPhysicalMaterial({ color: 0xffffff, roughness: .7, sheen: .2, sheenRoughness: .5, sheenColor: new Color(0x55555c), side: DoubleSide });
    m.onBeforeCompile = (s) => { s.vertexShader = `attribute float aLen;varying float vE;varying vec3 vB;varying vec3 vO;\n` + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvE=aLen;vB=position;vO=normal;"); const c = (x) => { const k = new Color(x); return `vec3(${k.r.toFixed(4)},${k.g.toFixed(4)},${k.b.toFixed(4)})`; };
      s.fragmentShader = `varying float vE;varying vec3 vB;varying vec3 vO;${PAW}\n` + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
        if(vE<0.)discard;vec3 bc=${c(base)};${marks.map(({ c: p, r, u, s: z }) => `{vec3 w=vB-vec3(${p.map((x) => x.toFixed(3))});vec3 R=vec3(${r.map((x) => x.toFixed(3))}),U=vec3(${u.map((x) => x.toFixed(3))});float d=paw(vec2(dot(w,R),dot(w,U))/${z.toFixed(3)});if(dot(vO,cross(R,U))>.1)bc=mix(vec3(.9),bc,smoothstep(-.06,.06,d));}`).join("")}diffuseColor.rgb=mix(${c(trim)},bc,smoothstep(${(tw - .006).toFixed(4)},${(tw + .006).toFixed(4)},vE));`); };
    m.customProgramCacheKey = () => "cl" + base + trim + tw + JSON.stringify(marks); const e = new Mesh(geo, m); e.castShadow = e.receiveShadow = true; par.add(e); return e; };

  /* ---- head, shared by all forms; puff = cheek size ---- */
  const bandY = (x, z) => .268 + .10 * z - .06 * Math.abs(x);
  function makeHead(G, puff, happy, shades, ruff) {
    const P = 1 + .16 * puff, base = solid([["e", 0, .05, -.02, .46, .43, .43], ["e", .17, -.13, .03, .34 * P, .31, .33, .2], ["e", -.17, -.13, .03, .34 * P, .31, .33, .2], ["e", 0, -.40, -.02, .36 * ruff, .32 * ruff, .34 * ruff, .25], ["e", 0, -.055, .37, .175, .125, .19, .12], ["e", .075, -.095, .505, .10, .08, .09, .05], ["e", -.075, -.095, .505, .10, .08, .09, .05], ["e", 0, -.285, .39, .125, .055, .15, .07]], .15);
    const ears = solid([["c", .275, .34, -.06, .170, .340, .545, -.07, .070], ["c", -.275, .34, -.06, .170, -.340, .545, -.07, .070]], .01), earF = (x, y, z) => ears(x, y, z < -.07 ? z : -.07 + (z + .07) * 1.5);
    const mth = (x, y, z) => { const q = y - Math.abs(x) * .42 + .005; return ell(x, q + .205, z - .50, .165, .082, .19); };
    const f = (x, y, z) => { let d = smin(base(x, y, z), earF(x, y, z), .07); const m = -mth(x, y, z), h = Math.max(.03 - Math.abs(d - m), 0) / .03; return Math.max(d, m) + h * h * .0075; };
    const S = sample(f, [-.84, -.84, -.62, .84, .80, .72], .034);
    const geo = surf(S, 0, (x, y, z, a, b, c) => { const ax = Math.abs(x), m = mth(x, y, z), ear = earF(x, y, z) < .02 && y > .36; if (m < .016 && z > .28 && m > -.05) return [0, DARK];
      if (ear) { const mid = ax - lerp(.275, .355, (y - .34) / .27), pk = c > .45 && Math.abs(mid) < .100 * (1 - (y - .34) / .32) && y > .36; return [pk ? .012 : .060, pk ? PINK : null]; }
      const face = sst(.20, .44, z) * sst(.42, .22, ax) * sst(-.36, -.18, y), muz = sst(.36, .48, z) * sst(-.42, -.3, y); let L = lerp(.165, .050, face); L = lerp(L, .016, muz); L *= lerp(1, .45, sst(.12, .32, y)); if (y < -.28) L = lerp(.165, .20, sst(-.28, -.6, y)) * (muz > .5 ? .1 : 1); const bd = Math.abs(y - bandY(x, z)); if (bd < .100) L = 0; const sh = sst(.30, .05, hyp(ax - .175, (y - .06) * 1.1, z > .1 ? 0 : 1)); return [L * lerp(1, .55, sh)]; });
    const hair = fur(geo, 20, [0, -.62, -.10], G, 28);
    /* headband */
    const bg = surf(S, .012, (x, y, z) => { const w = .084, d = Math.abs(y - bandY(x, z)), e = w - d; return [earF(x, y, z) < .0 && y > .33 ? -.1 : e, null, .012 + .040 * Math.sqrt(Math.max(0, 1 - (d / w) ** 2))]; }); cloth(bg, 0x9c060c, 0x8a050a, .006, [], G);
    /* nose, tongue, eyes */
    egg(M.nose, 0, .012, .600, .078, .055, .052, G, [-.2, 0, 0]); egg(M.glint, -.022, .045, .640, .016, .007, .005, G); tube(M.line, [[0, -.03, .598], [0, -.075, .600], [0, -.10, .590]], .006, G);
    const jaw = new Group(); jaw.position.set(0, -.225, .38); G.add(jaw); egg(M.tongue, 0, .006, .08, .082, .026, .13, jaw, [.12, 0, 0]); egg(M.tongue, 0, -.035, .180, .070, .070, .022, jaw, [-.25, 0, 0]);
    for (const k of [1, -1]) { const c = new Mesh(new ConeGeometry(.013, .045, 8), M.white); c.position.set(k * .085, -.145, .565); c.rotation.x = Math.PI; G.add(c); }
    const eyes = [];
    for (const k of [1, -1]) { const g = new Group(); g.position.set(k * .182, .078, .385); g.rotation.set(-.12, k * .38, 0); G.add(g);
      if (happy) { const a = []; for (let i = 0; i <= 8; i++) { const t = i / 8 * 2 - 1; a.push([t * .085, .038 * (1 - t * t), .045 - .02 * t * t]); } tube(M.line, a, .0135, g); }
      else if (!shades) { egg(M.line, 0, .004, .0, .092, .104, .034, g); egg(M.eye, 0, 0, .008, .082, .094, .040, g); egg(M.iris, 0, -.036, .018, .052, .042, .032, g); egg(M.glint, .024, .036, .042, .024, .027, .008, g); egg(M.glint, -.028, -.034, .042, .011, .012, .006, g); eyes.push(g); }
      tube(M.line, [[-.03, 0, 0], [0, .012, .006], [.03, .004, 0]], .0055, G).position.set(k * .17, .182 + (happy ? -.01 : 0), .425); }
    return { eyes, jaw, hair, S }; }
  const mkShades = (G, m, fr) => { const g = new Group(); G.add(g); for (const k of [1, -1]) { const sh = new Shape(), w = .125, h = .082; sh.moveTo(-w, h * .8); sh.quadraticCurveTo(-w, h, -w + .03, h); sh.lineTo(w - .03, h); sh.quadraticCurveTo(w, h, w, h * .7); sh.quadraticCurveTo(w * .95, -h, w * .25, -h); sh.lineTo(-w * .35, -h); sh.quadraticCurveTo(-w * .95, -h * .9, -w, h * .8); const l = new Mesh(new ExtrudeGeometry(sh, { depth: .02, bevelSize: .010, bevelThickness: .010, bevelSegments: 3, curveSegments: 14 }), m); l.position.set(k * .165, .085, .475); l.scale.x = k; if (k < 0) l.material = m; l.rotation.set(-.05, k * .30, 0); l.castShadow = true; g.add(l); tube(fr, [[k * .275, .135, .46], [k * .42, .15, .25], [k * .50, .14, .0]], .013, g); box(M.glint, k * .165 - .035, .118, .516, .055, .010, .002, g, [0, k * .3, .5]); } tube(fr, [[-.06, .13, .512], [0, .145, .535], [.06, .13, .512]], .012, g); return g; };

  /* ---- limbs: joints are relative to the pivot ---- */
  const limb = (par, piv, pts, paw, o = {}) => { const g = new Group(); g.position.set(...piv); par.add(g); const pr = []; for (let i = 0; i < pts.length - 1; i++) pr.push(["c", ...pts[i], ...pts[i + 1], .08]); const [x, y, z, a, b, c] = paw; pr.push(["e", ...paw, .09]); const d = o.toe || [0, 0, 1], sx = o.side || [1, 0, 0]; for (const k of [-1, 0, 1]) pr.push(["e", x + d[0] * c * .62 + sx[0] * k * a * .52, y + d[1] * c * .62 - b * (o.sit ? -.1 : .18) + sx[1] * k * a * .52, z + d[2] * c * .62 + sx[2] * k * a * .52, a * .36, a * .38, a * .42, .025]); if (o.more) pr.push(...o.more);
    const f = solid(pr, .08), B = [9, 9, 9, -9, -9, -9]; for (const p of pr) { const add = (q, r) => { for (let i = 0; i < 3; i++) { B[i] = Math.min(B[i], q[i] - r - .08); B[i + 3] = Math.max(B[i + 3], q[i] + r + .08); } }; if (p[0] === "e") add(p.slice(1, 4), Math.max(p[4], p[5], p[6])); else { add(p.slice(1, 4), p[4]); add(p.slice(5, 8), p[8]); } }
    const S = sample(f, B, o.h || .030); fur(surf(S, 0, (X, Y, Z) => { const t = hyp(X - x, Y - y, Z - z); return [lerp(.022, o.len || .06, sst(a, a + .35, t))]; }), 8, [0, -.5, 0], g, 34); return g; };
  const pads = (g, x, y, z, s, rot) => { const q = new Group(); q.position.set(x, y, z); q.rotation.set(...rot); g.add(q); egg(M.pad, 0, -.05 * s, 0, .095 * s, .075 * s, .03 * s, q); for (const [a, b] of [[-.10, .055], [-.036, .105], [.036, .105], [.10, .055]]) egg(M.pad, a * s, b * s, 0, .030 * s, .037 * s, .022 * s, q); return q; };
  const tailM = (par, pos, r, L) => { const g = new Group(); g.position.set(...pos); par.add(g); const f = solid([["c", 0, 0, 0, .10, 0, r * .8, -r * .55, r * .6], ["e", 0, r * 1.05, -r * .35, r * .62, r * .66, r * .62]], .15), S = sample(f, [-r, -.2, -r * 1.5, r, r * 1.95, r * .6], .05); fur(surf(S, 0, (x, y) => [L * sst(-.05, r * .6, y) + .03]), 18, [0, .05, -.15], g, 24); return g; };

  /* ---- the six looks ---- */
  const root = new Group(), dog = new Group(), fx = new Group(); scene.add(root, fx); root.add(dog);
  let L = null; const acc = { bow: 0, medal: 0, glasses: 0, phones: 0, cape: 0, crown: 0 }; let accG = [];
  const YAW = [.62, .68, .42, .72, .30, .22];
  function clear(o) { o.traverse((m) => { if (m.geometry && !keep.has(m.geometry)) m.geometry.dispose(); if (m.material?.customProgramCacheKey && /fur|cl/.test(m.material.customProgramCacheKey())) m.material.dispose(); }); o.clear(); }
  function build(form, fat, mus) {
    clear(dog); clear(fx); for (const c of [...root.children]) if (c !== dog) { clear(c); root.remove(c); } shellsAll.length = 0; accG = [];
    const body = new Group(), props = new Group(), headG = new Group(); dog.add(body); root.add(props); const l = { form, body, props, headG, limbs: [], fat }; L = l; body.add(headG);
    const sit = form >= 4, B = []; let box6, vest, marks = [], hem, lenF;
    if (!sit) {
      const fit = form === 2, pl = form === 3, w = [.86, .98, 1.14, 1.06][form] + [.08, .07, .05, .10][form] * fat, Y = [.92, .94, .96, .56][form], lr = [.082, .102, .145, .125][form], hx = [.20, .225, .37, .29][form], tilt = [.05, .07, .20, .06][form];
      const cy = Y + tilt, ry = Y - tilt * .4, zf = .36, zb = pl ? -.62 : -.50;
      B.push(["e", 0, cy, zf - .05, .32 * w * (fit ? 1.22 : 1), .36 * w * (fit ? 1.1 : 1), .36], ["e", 0, (cy + ry) / 2 - .02 * fat, -.10, .285 * w, (.28 + .05 * fat) * w, .48, .2], ["e", 0, ry, zb + .02, .28 * w, .29 * w, .32, .2]);
      if (fit) { for (const k of [1, -1]) { B.push(["e", k * .145, cy + .02, zf + .27, .155, .125, .09, .05]); for (const [y, z, r] of [[-.175, .245, .070], [-.285, .185, .066], [-.385, .11, .060]]) B.push(["e", k * .072, cy + y, zf + z, r, .052, .055, .022]); } }
      const hp = [0, [1.78, 1.82, 1.98, 1.34][form], [.60, .64, .50, .66][form]]; B.push(["c", 0, cy + .12, zf + .02, .27 * w, 0, hp[1] - .42, hp[2] - .12, .27 * w, .2]);
      headG.position.set(...hp); l.head = makeHead(headG, form === 3 ? .35 + .3 * fat : form * .18 + .1 * fat, false, fit, form === 0 ? .92 : fit ? .86 : 1); headG.scale.setScalar([1, 1.05, 1.08, 1.05][form]); 
      if (fit) l.shades = mkShades(headG, M.black, M.black);
      box6 = [-.70, Y - .56, -1.08, .70, hp[1] - .22, .92]; hem = pl ? -.46 : -.40;
      const sy = cy - .10;
      vest = (x, y, z) => { const ax = Math.abs(x), arm = hyp(y - sy + .02, (z - zf) * 1.08) - (fit ? .17 : .165 + .03 * w), nk = hyp(x, (y - (cy + .42)) * .92, (z - (zf + .22)) * .95) - (fit ? .36 : .40), v = z > zf && !fit ? hyp(ax, (y - cy - .10) * .72) - .15 : 1; let e = Math.min(z - hem + .12 * (y - Y), ax > .10 ? arm : 1, nk, v); if (fit && z > .05) e = Math.min(e, ax - .215 - .12 * sst(cy - .1, cy + .3, y)); return Math.min(e, hp[1] - .42 - y + (z < .2 ? .1 : 0)); };
      const ab = (x, y, z) => { if (!fit || z < .15) return null; const ax = Math.abs(x); if (ax > .30 || y > cy + .16) return null; let g = Math.exp(-((ax / .020) ** 2)) * sst(cy + .14, cy + .02, y); for (const q of [-.115, -.232, -.337, -.44]) g = Math.max(g, Math.exp(-(((y - cy - q - .25 * ax * (q > -.2 ? 1 : .2)) / .020) ** 2)) * sst(.19, .12, ax)); g *= .42; return [1 - g * .7, 1 - g, 1 - g]; }; l.ab = ab; lenF = (x, y, z) => fit && z > zf + .02 && Math.abs(x) < .28 && y < cy + .08 ? .012 : z < hem ? .075 : .06;
      marks = fit ? [] : [{ c: [.10, cy - .26, zf + .30], r: [1, 0, 0], u: [0, .88, .47], s: .066 }]; marks.push({ c: [0, Y + .3, -.20], r: [-1, 0, 0], u: [0, 0, 1], s: .085 });
      const top = [0, 0, 0, lr * 1.55], fy = pl ? sy : sy - .02;
      for (const k of [1, -1]) { const px = k * hx, run = form === 1, wide = pl ? k * .10 : fit ? k * .05 : 0;
        const pts = [[0, 0, 0, lr * 1.5], [wide * .5, -fy * .48, pl ? -.03 : -.04, lr * (fit ? 1.28 : 1.06)], [wide, -fy + .15, 0, lr * .98]]; const g = limb(body, [px, fy, zf - .02], pts, [wide, -fy + .092, .045, lr * 1.32, .088, lr * 1.55], { len: fit ? .03 : .035, more: fit ? [["e", k * .05, -.16, -.01, .17, .17, .16, .1]] : null }); g.userData = { k, front: 1, ph: run ? (k > 0 ? 0 : Math.PI) : 0 }; l.limbs.push(g); }
      for (const k of [1, -1]) { const px = k * hx * .98; const pts = pl ? [[0, 0, 0, lr * 1.65], [k * .04, -.14, -.28, lr * 1.2], [k * .05, -ry + .17, -.56, lr * .9]] : [[0, 0, .02, lr * 1.9], [0, -ry * .44, .06, lr * 1.35], [0, -ry * .62, -.13, lr * .92], [0, -ry + .15, -.10, lr * .88]], pz = pl ? -.55 : -.06;
        const g = limb(body, [px, ry - .04, zb], pts, [pl ? k * .05 : 0, -ry + .13, pz, lr * 1.25, .085, lr * 1.5], { len: .045 }); g.userData = { k, ph: form === 1 ? (k > 0 ? Math.PI : 0) : 0 }; l.limbs.push(g); }
      l.tail = tailM(body, [0, ry + .22 * w, zb - .22], pl ? .40 : .44 + .03 * form, pl ? .24 : .27);
      if (pl) { const mt = box(M.mat, 0, .022, -.12, 1.28, .045, 2.25, props); mt.castShadow = false; body.position.y = .045; const d = new Group(); d.position.set(.60, .245, .78); d.rotation.set(0, -.35, 0); props.add(d); for (const s of [1, -1]) { cyl(M.gloss, 0, 0, s * .15, .20, .20, .11, d, [Math.PI / 2, 0, 0], 8); cyl(M.gloss, 0, 0, s * .21, .15, .18, .03, d, [s * Math.PI / 2, 0, 0], 8); pawMark(M.white, 0, -.005, s * .228, .095, d, [0, s < 0 ? Math.PI : 0, 0]); } cyl(M.steel, 0, 0, 0, .05, .05, .24, d, [Math.PI / 2, 0, 0]); }
      l.neck = [0, cy + .16, zf + .40]; l.back = Y;
    } else {
      const big = form === 5, g = big ? 1.20 + .22 * fat : .90 + .14 * fat, bx = .66 * g, by = big ? .74 + .03 * fat : .66, bz = .60 * g;
      B.push(["e", 0, by - .02, 0, bx, by, bz], ["e", 0, 1.22, .0, .46 * (big ? 1.34 + .1 * fat : 1.05), .42, .42 * (big ? 1.2 : 1), .25]); const hp = [0, big ? 2.04 : 1.94, .10];
      headG.position.set(...hp); l.head = makeHead(headG, big ? 1.5 + .5 * fat : .8 + .4 * fat, true, false, big ? 1.16 : 1.05); headG.scale.setScalar(big ? 1.08 : 1.02); headG.rotation.set(-.08, .05, .05);
      box6 = [-bx - .12, -.06, -bz - .1, bx + .12, 1.72, bz + .14]; const sx = (big ? .56 : .42) + .04 * fat, sy = 1.28;
      hem = big ? .86 : .40; vest = (x, y, z) => { const ax = Math.abs(x), arm = hyp(y - sy + .02, z - .06) - .20, nk = hyp(x * .9, y - 1.84, z - .16) - .44; return Math.min(y - hem - .10 * (x / bx) ** 2 + (big ? .06 * z : 0), ax > .25 ? arm : 1, nk); };
      lenF = () => .06; marks = [{ c: [big ? .0 : .22, big ? 1.13 : .72, bz], r: [1, 0, 0], u: [0, .97, big ? -.24 : .1], s: big ? .125 : .10 }, { c: [0, 1.02, -bz], r: [-1, 0, 0], u: [0, 1, 0], s: .12 }];
      const ar = big ? .165 : .135, hz = bz * (big ? .86 : .80);
      /* arms hold the food */
      for (const k of [1, -1]) { const hand = big ? [k * .02, .10, hz + .10] : k > 0 ? [.04, .06, hz + .02] : [.20, -.36, hz + .08], el = [k * .20, big ? -.22 : -.28, hz * .45]; const G = limb(body, [k * sx, sy, .04], [[0, 0, 0, ar * 1.25], [...el, ar * 1.05], [hand[0], hand[1] - .03, hand[2] - .06, ar * .86]], [...hand, ar * .98, ar * .92, ar * .95], { len: .06, toe: [k * -.25, .25, .9], sit: 1 }); G.userData = { k, arm: 1 }; l.limbs.push(G); const h = new Group(); h.position.set(...hand); G.add(h); G.userData.hand = h; }
      for (const k of [1, -1]) { const fx0 = bx * .58, px = k * (big ? .22 : .20), fz = bz * .62 + (big ? .30 : .34); const G = limb(body, [k * fx0, .26, bz * .35], [[0, .02, 0, big ? .25 : .215], [px * .7, .0, fz * .55, big ? .20 : .175], [px, .0, fz, .13]], [px, .05, fz + .02, .175, .205, .115], { len: .05, toe: [0, .86, .3], sit: 1 }); G.userData = { k, foot: 1 }; l.limbs.push(G); pads(G, px, .045, fz + .125, 1.25, [-.10, k * .12, 0]); }
      l.tail = tailM(body, [0, .32, -bz * .82], .42, .25); l.tail.rotation.x = -.5;
      const H = l.limbs[0].userData.hand, H2 = l.limbs[1].userData.hand;
      if (!big) { /* fork with broccoli, and a bowl of salad */
        const f = new Group(); f.rotation.set(.10, 0, .38); f.position.set(0, .02, .10); H.add(f); cyl(M.steel, 0, .10, 0, .013, .016, .44, f); box(M.steel, 0, .34, 0, .085, .035, .014, f); for (let i = 0; i < 4; i++) box(M.steel, -.033 + i * .022, .395, 0, .010, .09, .012, f); cyl(M.leaf2, 0, .44, 0, .028, .035, .12, f); for (const [a, b, c, r] of [[0, .54, 0, .075], [.07, .50, .01, .06], [-.07, .50, 0, .06], [0, .50, .06, .06], [.03, .56, -.03, .05]]) egg(M.leaf, a, b, c, r, r * .85, r, f);
        const bw = new Group(); bw.position.set(.18, .07, .20); H2.add(bw); l.bowl = bw; const bo = new Mesh(new LatheGeometry([[0, -.13], [.11, -.13], [.13, -.11], [.23, -.02], [.285, .11], [.27, .115], [.20, .0], [0, -.05]].map((p) => new Vector2(...p)), 48), M.white.clone()); bo.material.side = DoubleSide; bo.castShadow = bo.receiveShadow = true; bw.add(bo); for (let i = 0; i < 22; i++) { const a = i * 2.4, r = .235 * Math.sqrt(i / 22); egg([M.leaf, M.leaf2, M.carrot, M.leaf, M.tom, M.leaf2, M.carrot][i % 7], Math.cos(a) * r, .115 + .05 * (1 - i / 22), Math.sin(a) * r, .060, .038, .050, bw, [a, a * 2, 0]); }
      } else {
        const d = new Group(); d.position.set(-.02, .06, .10); d.rotation.set(.1, 0, .30); H2.add(d); cyl(M.cream, 0, -.05, 0, .030, .030, .26, d); for (const k of [1, -1]) egg(M.cream, k * .025, -.18, 0, .036, .036, .036, d); egg(M.crisp, 0, .22, 0, .150, .185, .135, d); egg(M.crisp, .01, .08, 0, .085, .12, .080, d); for (let i = 0; i < 16; i++) { const a = i * 2.4, y = -.8 + 1.6 * i / 15, r = Math.sqrt(1 - y * y); egg(i % 3 ? M.crisp : M.bun, Math.cos(a) * r * .137, .22 + y * .165, Math.sin(a) * r * .123, .038, .034, .034, d); }
        const b = new Group(); b.position.set(.0, .10, .13); b.rotation.set(.25, 0, -.06); b.scale.setScalar(1.1); H.add(b); egg(M.bun, 0, .075, 0, .165, .10, .165, b); cyl(M.leaf2, 0, .050, 0, .178, .172, .024, b, null, 9); cyl(M.cheese, 0, .025, 0, .168, .168, .018, b, null, 4); cyl(M.tom, 0, .004, 0, .158, .158, .020, b); cyl(M.meat, 0, -.030, 0, .165, .165, .045, b); cyl(M.bun, 0, -.080, 0, .160, .140, .055, b); for (let i = 0; i < 14; i++) { const a = i * 2.4, r = .115 * Math.sqrt(i / 14); egg(M.cream, Math.cos(a) * r, .075 + .1 * Math.sqrt(1 - (r / .165) ** 2), Math.sin(a) * r, .010, .005, .007, b); }
        /* the spread around it: fries, pizza, cake, bubble tea */
        const F = new Group(); F.position.set(-1.02, 0, .78); F.rotation.y = -.25; props.add(F); const cp = cyl(M.gloss, 0, .20, 0, .215, .165, .40, F); pawMark(M.white, 0, .20, .205, .095, F, [.12, 0, 0]); const c2 = new Mesh(new TorusGeometry(.213, .012, 8, 40), M.white); c2.rotation.x = Math.PI / 2; c2.position.y = .40; F.add(c2); for (let i = 0; i < 19; i++) { const a = i * 2.4, r = .165 * Math.sqrt(i / 19); box(M.fry, Math.cos(a) * r, .45 + .07 * ((i * 7 % 5) / 5), Math.sin(a) * r, .046, .32, .046, F, [Math.sin(a) * r * .9, a, -Math.cos(a) * r * .9]); }
        const Z = new Group(); Z.position.set(-.40, 0, 1.28); Z.rotation.y = .08; props.add(Z); box(M.box, 0, .035, 0, .60, .07, .36, Z); const pz = new Mesh(new CylinderGeometry(.25, .25, .035, 40), M.bun); pz.scale.z = .60; pz.position.y = .088; Z.add(pz); const pc = new Mesh(new CylinderGeometry(.215, .215, .02, 40), M.cheese); pc.scale.z = .58; pc.position.y = .108; Z.add(pc); for (const [x, z] of [[0, 0], [.12, .03], [-.12, .02], [.05, -.07], [-.06, .075], [-.05, -.065]]) egg(M.tom, x, .118, z, .034, .008, .026, Z);
        const K = new Group(); K.position.set(.42, 0, 1.24); props.add(K); cyl(M.wood, 0, .025, 0, .24, .24, .045, K); cyl(M.cake, 0, .125, 0, .165, .165, .15, K); cyl(M.cream, 0, .125, 0, .169, .169, .028, K); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; egg(M.cream, Math.cos(a) * .13, .205, Math.sin(a) * .13, .042, .034, .042, K); } egg(M.cream, 0, .215, 0, .09, .05, .09, K); const sb = new Mesh(new ConeGeometry(.052, .10, 16), M.gloss); sb.position.y = .28; sb.rotation.x = Math.PI; K.add(sb); egg(M.leaf, 0, .335, 0, .035, .010, .035, K);
        const T = new Group(); T.position.set(1.04, 0, .80); props.add(T); cyl(M.tea, 0, .22, 0, .165, .125, .40, T); cyl(M.clear, 0, .26, 0, .185, .132, .50, T).castShadow = false; for (let i = 0; i < 16; i++) { const a = i * 2.4; egg(M.pearl, Math.cos(a) * (.128 + .0015 * i), .05 + .012 * i, Math.sin(a) * (.128 + .0015 * i), .028, .028, .028, T); } const ring = new Mesh(new TorusGeometry(.185, .014, 8, 40), M.white); ring.rotation.x = Math.PI / 2; ring.position.y = .51; T.add(ring); cyl(M.cream, 0, .44, 0, .172, .166, .06, T); cyl(M.gloss, .05, .52, 0, .020, .020, .46, T, [0, 0, -.16]);
      }
      l.neck = [0, 1.44, .46 + (big ? .12 : 0)]; l.back = 1;
    }
    /* body skin and vest share one sampling */
    const S = sample(solid(B, .16), box6, .040); l.S = S; l.box = box6;
    fur(surf(S, 0, (x, y, z) => [vest(x, y, z) > -.03 ? 0 : lenF(x, y, z), l.ab?.(x, y, z)]), 9, [0, -.45, -.25], body, 32);
    cloth(surf(S, .016, (x, y, z) => { const e = vest(x, y, z); return [e, null, .014 * sst(.055, .03, e)]; }), 0x0c0c0f, 0xa8080e, .040, marks, body);
    l.vest = vest;
    /* little extras around the dog, always facing the viewer */
    const star = (x, y, s) => { const sh = new Shape(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? .30 : 1; sh[i ? "quadraticCurveTo" : "moveTo"](...(i ? [Math.sin(a - Math.PI / 8) * .30, Math.cos(a - Math.PI / 8) * .30, Math.sin(a) * r, Math.cos(a) * r] : [0, 1])); } sh.quadraticCurveTo(-.115, .277, 0, 1); const m = new Mesh(new ExtrudeGeometry(sh, { depth: .1, bevelEnabled: false }), M.spark); m.position.set(x, y, .2); m.scale.setScalar(s); m.userData.s = s; fx.add(m); };
    const heart = (x, y, s) => { const h = new Shape(); h.moveTo(0, -.9); h.bezierCurveTo(-1.5, .1, -.9, 1.1, 0, .45); h.bezierCurveTo(.9, 1.1, 1.5, .1, 0, -.9); const m = new Mesh(new ExtrudeGeometry(h, { depth: .25, bevelSize: .12, bevelThickness: .12, bevelSegments: 4, curveSegments: 16 }), M.heart); m.position.set(x, y, .2); m.scale.setScalar(s); m.rotation.z = -.2; m.userData.s = s; fx.add(m); };
    const dash = (m, x, y, a, w) => { const b = new Mesh(new BoxGeometry(w, .035, .02), m); b.position.set(x, y, .2); b.rotation.z = a; b.userData.s = 1; fx.add(b); };
    if (form === 2) { star(1.22, 1.84, .18); star(1.44, 1.56, .11); } if (form === 5) { heart(1.30, 1.90, .125); heart(1.50, 1.64, .08); } if (form === 0) { dash(M.dash, 1.14, 1.96, 1.2, .16); dash(M.dash, 1.29, 1.82, .62, .17); dash(M.dash, 1.32, 1.64, .05, .14); } if (form === 4) { dash(M.dash, 1.12, 1.98, 1.2, .16); dash(M.dash, 1.27, 1.84, .62, .17); dash(M.dash, 1.30, 1.66, .05, .14); } if (form === 1) for (const [x, y, w] of [[-1.22, .95, .26], [-1.34, .80, .32], [-1.20, .64, .22]]) dash(M.speed, x, y, -.08, w);
    wearAll(); }

  /* ---- level rewards, fitted to whichever form is on ---- */
  function wearAll() { for (const g of accG) { clear(g); g.removeFromParent(); } accG = []; if (!L) return; const H = L.headG, B = L.body, G = (p) => { const g = new Group(); p.add(g); accG.push(g); return g; }, [nx, ny, nz] = L.neck;
    if (L.shades) L.shades.visible = !acc.glasses;
    if (acc.bow) { const g = G(H); g.position.set(0, -.50, .47); g.rotation.x = .25; for (const k of [1, -1]) { const c = new Mesh(new ConeGeometry(.115, .20, 20), M.gloss); c.scale.z = .5; c.position.x = k * .10; c.rotation.z = k * Math.PI / 2; c.castShadow = true; g.add(c); } egg(M.gloss, 0, 0, .02, .045, .050, .045, g); }
    if (acc.medal) { const g = G(B); g.position.set(nx, ny - .17, nz + (L.form === 2 ? .04 : L.form >= 4 ? .10 : -.02)); cyl(M.gold, 0, 0, 0, .105, .105, .03, g, [Math.PI / 2, 0, 0]); pawMark(M.gloss, 0, 0, .018, .06, g); for (const k of [1, -1]) box(M.gloss, k * .07, .17, -.03, .045, .26, .012, g, [-.2, 0, -k * .42]); }
    if (acc.glasses) { const g = G(H); for (const k of [1, -1]) { const r = new Mesh(new TorusGeometry(.115, .014, 12, 40), M.gold); r.position.set(k * .175, .075, .475); r.rotation.y = k * .3; g.add(r); tube(M.gold, [[k * .29, .09, .44], [k * .43, .12, .24], [k * .50, .12, 0]], .012, g); } tube(M.gold, [[-.065, .095, .505], [0, .115, .53], [.065, .095, .505]], .012, g); }
    if (acc.phones) { const g = G(H), a = []; for (let i = 0; i <= 12; i++) { const t = i / 12 * Math.PI; a.push([Math.cos(t) * .60, .06 + Math.sin(t) * .56, .02]); } tube(M.black, a, .030, g); for (const k of [1, -1]) { cyl(M.gloss, k * .62, .02, .02, .17, .17, .11, g, [0, 0, Math.PI / 2]); cyl(M.black, k * .55, .02, .02, .18, .18, .07, g, [0, 0, Math.PI / 2]); pawMark(M.white, k * .68, .02, .02, .085, g, [0, k * Math.PI / 2, 0]); } }
    if (acc.cape) { const g = G(B), sit = L.form >= 4, V = L.vest, big = sit ? .07 : .06; const geo = surf(L.S, big, (x, y, z) => [sit ? Math.min(-.02 - z, 1.44 - y, y - .12) : Math.min(y - L.back + .10 + .10 * Math.sin(z * 9) * .3, .30 - z, z + .92), null, sit ? .10 * sst(1.3, .2, y) : .05 * sst(.2, -.8, z)]); cloth(geo, 0x8f070d, 0xe09a20, .035, sit ? [] : [{ c: [0, L.back + .4, -.25], r: [-1, 0, 0], u: [0, 0, 1], s: .15 }], g); }
    if (acc.crown) { const g = G(H); g.position.set(0, .50, -.03); g.scale.setScalar(.92); const r = cyl(M.gold, 0, 0, 0, .19, .165, .10, g); r.material = M.gold; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, c = new Mesh(new ConeGeometry(.058, .15, 16), M.gold); c.position.set(Math.sin(a) * .165, .11, Math.cos(a) * .165); c.castShadow = true; g.add(c); egg(i % 2 ? M.gloss : M.white, Math.sin(a) * .17, .20, Math.cos(a) * .17, .024, .024, .024, g); } } }

  /* ---- stage: the dial from before, now with a red neon ring ---- */
  const base = new Group(); scene.add(base); const plat = new Mesh(new CylinderGeometry(1.50, 1.56, .10, 96), new MeshStandardMaterial({ color: 0x1b1a1e, roughness: .5, metalness: .3 })); plat.position.y = -.055; plat.receiveShadow = true; base.add(plat);
  const neon = new Mesh(new TorusGeometry(1.50, .020, 12, 140), new MeshStandardMaterial({ color: 0x900006, emissive: 0xff0810, emissiveIntensity: 1.0 })); neon.rotation.x = Math.PI / 2; neon.position.y = -.004; base.add(neon);
  const tOff = new MeshStandardMaterial({ color: 0x4a484e, roughness: .5 }), tOn = new MeshStandardMaterial({ color: 0x900006, emissive: 0xff0810, emissiveIntensity: .9, roughness: .4 }), ticks = [];
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, q = i % 5 ? .06 : .11, t = new Mesh(new BoxGeometry(i % 5 ? .014 : .028, .010, q), tOff); t.position.set(Math.sin(a) * (1.43 - q / 2), .001, Math.cos(a) * (1.43 - q / 2)); t.rotation.y = a; base.add(t); ticks.push(t); }
  const conf = []; for (let i = 0; i < 46; i++) { const c = new Mesh(new BoxGeometry(.05, .008, .03), new MeshStandardMaterial({ color: [0xdc2328, 0xf5f5f6, 0xf0c36a, 0x8d8d94][i % 4], roughness: .5 })); c.visible = false; scene.add(c); conf.push({ c, v: new Vector3(), r: new Vector3(), t: 0 }); }

  /* ---- state and moves ---- */
  const want = { form: 3, fat: .5, m: .4 }; let cur = null, yaw = opt.yaw ?? null, vy = 0, drag = null, now = 0, last = 0, raf = 0, on = false, move = null, blink = 2, still = false, dist = 0, slow = 0, cap = opt.dpr || 2, first = true, turned = false;
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; const d = Math.min(cap, devicePixelRatio || 1); R.setPixelRatio(d); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); dist = 0; };
  const ease = (x) => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2, DUR = { jump: .95, flex: 1.9, dance: 2.6, spin: 1.2, wave: 1.9, grow: 1.5, morph: 1.3, eat: 2.6 };
  function party(n = conf.length) { for (const p of conf.slice(0, n)) { p.c.visible = true; p.t = 1.6 + Math.random() * .9; p.c.position.set((Math.random() - .5) * .5, 2.3, (Math.random() - .5) * .5); p.v.set((Math.random() - .5) * 3, 2 + Math.random() * 2.2, (Math.random() - .5) * 3); p.r.set(Math.random() * 9, Math.random() * 9, Math.random() * 9); } }
  function play(k) { if (still || move?.k === "morph") return; if (k === "flex" && L?.form >= 4) k = "eat"; move = { k, t: 0, d: DUR[k] || 1 }; wake(); }
  const apply = () => { const ch = cur?.form !== want.form; cur = { form: want.form, fat: want.fat }; build(cur.form, cur.fat, want.m); if (ch && !turned) yaw = opt.yaw ?? YAW[cur.form]; if (!still || ch) dist = dist || 0; };
  const stale = () => !cur || cur.form !== want.form || Math.abs(cur.fat - want.fat) > .02;
  function step(dt) {
    now += dt; uT.value = still ? 0 : now; const calm = still ? 0 : 1; if (!cur) apply();
    if (stale() && !move) { if (still) apply(); else move = { k: "morph", t: 0, d: DUR.morph }; }
    let hop = 0, sq = 0, rz = 0, rx = 0, sy = 0, wave = 0, mo = .03 + .03 * Math.sin(now * (L.form === 1 ? 9 : 3.4)) * calm, wag = 1, eat = L.form >= 4 ? Math.max(0, Math.sin(now * .55)) ** 6 * calm : 0, scl = 1, pump = 0;
    if (move) { move.t += dt; const p = clamp(move.t / move.d, 0, 1), e = Math.sin(p * Math.PI);
      if (move.k === "jump") { const u = clamp((p - .2) / .55, 0, 1); hop = .42 * 4 * u * (1 - u); sq = p < .2 ? -.10 * Math.sin(p / .2 * Math.PI) : p > .75 ? -.12 * Math.sin((p - .75) / .25 * Math.PI) : .04; rx = -.12 * Math.sin(u * Math.PI * 2); mo = .2; wag = 3; }
      if (move.k === "flex") { pump = e; sq = .03 * Math.sin(move.t * 11) * e; }
      if (move.k === "dance") { const b = move.t * 8.5; rz = .09 * Math.sin(b) * e; hop = .09 * Math.abs(Math.sin(b)) * e; sy = .4 * Math.sin(b / 2) * e; mo = .15; wag = 3; }
      if (move.k === "spin") { sy = ease(p) * Math.PI * 2; hop = .12 * e; }
      if (move.k === "wave") { wave = e; mo = .14; wag = 2.5; }
      if (move.k === "eat") eat = Math.max(eat, sst(0, .2, p) * sst(1, .8, p));
      if (move.k === "grow") sq = .05 * Math.sin(move.t * 16) * (1 - p);
      if (move.k === "morph") { sy = ease(p) * Math.PI * 4; scl = 1 - .30 * Math.exp(-(((p - .5) / .16) ** 2)); hop = .25 * e; if (p >= .5 && !move.l) { move.l = 1; apply(); party(22); } }
      if (p >= 1) move = null; }
    const f = L.form, br = Math.sin(now * 2.1) * calm, b = L.body; dog.position.y = hop; dog.rotation.set(rx, sy, rz); dog.scale.setScalar(scl); L.props.scale.setScalar(scl < .99 ? Math.max(.01, 2 * scl - 1) : 1);
    b.scale.set(1 + .006 * br - sq * .4, 1 + .008 * br + sq, 1 + .008 * br - sq * .4);
    let hr = [0, 0, 0];
    if (f === 1) { const t = now * 8.5 * calm + .9; b.position.y = .07 + .05 * Math.abs(Math.sin(t)); b.rotation.x = .025 * Math.sin(t * 2); for (const g of L.limbs) g.rotation.x = .62 * Math.sin(t + g.userData.ph) * (g.userData.front ? 1 : -1) * (g.userData.front ? 1 : .85); hr = [.03 * Math.sin(t * 2), 0, 0]; }
    if (f === 3) { const d = calm * .5 * (1 - Math.cos(now * 1.9)); b.position.y = .045 - .15 * d; b.rotation.x = -.02 * d; for (const g of L.limbs) { g.position.y0 ??= g.position.y; g.scale.y = 1 - .15 * d / (g.userData.front ? .68 : .63); } hr = [-.07 * d, 0, 0]; }
    if (f === 0) hr = [.02 * br, .16 * Math.sin(now * .7) * calm, .05 * Math.sin(now * 1.1) * calm]; if (f === 2) { b.scale.x += .035 * pump + .01 * br; b.scale.z += .03 * pump; hr = [-.05 * pump, .06 * Math.sin(now * .8) * calm, 0]; }
    if (f >= 4) { hr = [-.05 + .05 * eat, .03 * Math.sin(now) * calm, .05 * Math.sin(now * 1.7) * calm]; const [a, c] = L.limbs; a.rotation.set(-.55 * eat - .25 * wave, -.35 * eat * (f === 5 ? 1 : .9), .25 * wave * Math.sin(now * 9)); if (f === 5) c.rotation.x = -.06 * Math.sin(now * 1.7) * calm; if (eat > .5) mo = .10 * Math.abs(Math.sin(now * 12)); L.limbs[2].rotation.x = .05 * Math.sin(now * 2.3) * calm; L.limbs[3].rotation.x = .05 * Math.sin(now * 2.3 + 1.5) * calm; }
    else if (wave && f !== 3) { const g = L.limbs[0]; g.rotation.x = -1.25 * wave + (f === 1 ? 0 : 0); g.rotation.z = .25 * Math.sin(now * 10) * wave; } else if (f !== 1) { L.limbs[0].rotation.x = 0; L.limbs[0].rotation.z = 0; }
    L.headG.rotation.set(hr[0] + (f >= 4 ? -.06 : 0), hr[1] + [-.28, -.24, -.16, -.34, -.04, -.02][f], hr[2] + (f < 4 ? .05 : .02)); L.head.jaw.rotation.x = mo;
    L.tail.rotation.z = .16 * Math.sin(now * 5 * (wag > 1 ? 2 : 1)) * calm * Math.min(2, wag); L.tail.rotation.y = .12 * Math.sin(now * 3.1) * calm;
    blink -= dt; if (blink < -.13) blink = 2 + Math.random() * 3.5; for (const e of L.head.eyes) e.scale.y = blink < 0 && calm ? .1 : 1;
    fx.children.forEach((m, i) => { const s = m.userData.s; m.scale.setScalar(s * (1 + .14 * Math.sin(now * 3.2 + i * 1.7) * calm)); if (f === 1) { m.visible = Math.abs(Math.sin(yaw)) > .25; m.position.x = -Math.sign(Math.sin(yaw) || 1) * (1.26 + .10 * ((now * 2.2 + i * .33) % 1)); } }); fx.visible = scl > .97;
    if (!drag) { vy *= Math.exp(-dt * 2.3); yaw += vy * dt; } root.rotation.y = yaw; base.rotation.y = yaw;
    for (const p of conf) if (p.c.visible) { p.t -= dt; p.v.y -= 5.5 * dt; p.v.multiplyScalar(1 - dt * .9); p.c.position.addScaledVector(p.v, dt); p.c.rotation.set(p.r.x * now, p.r.y * now, p.r.z); if (p.t < 0 || p.c.position.y < 0) p.c.visible = false; }
    const half = Math.tan(cam.fov * Math.PI / 360), need = Math.max(1.72 / half, 1.60 / (half * cam.aspect)) * (opt.zoom || 1); dist = dist ? lerp(dist, need, 1 - Math.exp(-dt * 4)) : need; cam.position.set(0, 1.20 + dist * .13, dist); cam.lookAt(0, 1.20, 0);
    R.render(scene, cam); if (first) { first = false; opt.onReady?.(); } }
  const busy = () => move || drag || Math.abs(vy) > .02 || stale() || conf.some((p) => p.c.visible);
  function loop(t) { raf = 0; if (!on) return; const gap = t - last; if (gap < (busy() ? 14 : 31)) { raf = requestAnimationFrame(loop); return; } last = t;
    /* a slow phone gets a lighter picture: first fewer fur layers, then fewer pixels */
    slow = gap > 42 && gap < 400 ? slow + 1 : Math.max(0, slow - 2); if (slow > 20) { slow = 0; if (!fq.k) { fq.k = .6; for (const s of shellsAll) s.lod(.6); } else if (cap > 1.25) { cap = 1.25; key.shadow.mapSize.set(512, 512); key.shadow.map?.dispose(); key.shadow.map = null; size(); } }
    step(Math.min(move ? .14 : .05, gap / 1000)); if (!still || busy()) raf = requestAnimationFrame(loop); }
  function wake() { if (on && !raf) raf = requestAnimationFrame(loop); }
  canvas.style.touchAction = "pan-y"; canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, yaw, t: performance.now(), m: 0, px: e.clientX, pt: performance.now() }; vy = 0; canvas.setPointerCapture(e.pointerId); wake(); });
  canvas.addEventListener("pointermove", (e) => { if (!drag) return; const d = e.clientX - drag.x, n = performance.now(); drag.m = Math.max(drag.m, hyp(d, e.clientY - drag.y)); if (drag.m > 8) turned = true; yaw = drag.yaw + d * .011; const k = (e.clientX - drag.px) * .011 / Math.max(.008, (n - drag.pt) / 1000); vy = lerp(vy, clamp(k, -14, 14), .5); drag.px = e.clientX; drag.pt = n; wake(); });
  const end = (e) => { if (!drag) return; const tap = e.type === "pointerup" && drag.m < 8 && performance.now() - drag.t < 450; if (performance.now() - drag.pt > 90 || still) vy = 0; drag = null; if (tap) opt.onTap?.(); wake(); };
  canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); turned = true; yaw += e.key === "ArrowLeft" ? -.3 : .3; wake(); } if (e.key === "Enter" || e.key === " ") { e.preventDefault(); opt.onTap?.(); } });
  const ro = new ResizeObserver(() => { size(); wake(); }); ro.observe(canvas); size();
  return {
    play, party, show(v) { on = v; last = performance.now(); if (v) wake(); else if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    set(o) { if (o.form != null) want.form = clamp(Math.round(o.form), 0, 5); if (o.fat != null) want.fat = clamp(o.fat, 0, 1); if (o.m != null) want.m = o.m; if (o.still != null) still = o.still; if (o.now) { move = null; apply(); } if (o.acc) { let d = false; for (const k in acc) { const v = o.acc.includes(k) ? 1 : 0; if (acc[k] !== v) { acc[k] = v; d = true; } } if (d) wearAll(); } if (o.part != null) ticks.forEach((t, i) => { t.material = i < Math.round(o.part * 60) ? tOn : tOff; }); wake(); },
    info: () => ({ ...R.info.render }), frame(o = {}) { if (o.yaw != null) yaw = o.yaw; if (o.t != null) now = o.t; if (o.move) move = { k: o.move, t: o.at, d: DUR[o.move] }; step(.0001); return cur.form; },
    dispose() { on = false; ro.disconnect(); R.dispose(); } };
}
