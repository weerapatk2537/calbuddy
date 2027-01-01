/* Reads workout numbers from a watch or fitness-app picture inside the browser.
   The picture is never uploaded: Tesseract.js does the reading on this device. */
const CDN = "https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.esm.min.js";
let worker, status = () => {};

async function getWorker(opts = {}) {
  if (worker) return worker;
  const T = (await import(opts.lib || CDN)).default;
  worker = await T.createWorker(["eng", "tha"], 1, { logger: (m) => status(m), ...opts.worker });
  await worker.setParameters({ tessedit_pageseg_mode: "11", preserve_interword_spaces: "1" });
  return worker;
}

/* Dark text on white, whatever the app's colours: coloured digits on black keep full contrast. */
function prepare(img) {
  const w0 = img.naturalWidth, h0 = img.naturalHeight, s = Math.min(3, Math.max(1100, Math.min(1500, w0)) / w0, 3600 / h0);
  const c = document.createElement("canvas"); c.width = Math.round(w0 * s); c.height = Math.round(h0 * s);
  const x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high"; x.drawImage(img, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data, n = p.length / 4, g = new Uint8Array(n);
  let sum = 0; for (let i = 0; i < n; i += 7) sum += (p[i * 4] + p[i * 4 + 1] + p[i * 4 + 2]) / 3;
  const dark = sum / Math.ceil(n / 7) < 128, hist = new Uint32Array(256);
  for (let i = 0, j = 0; i < n; i++, j += 4) { const v = dark ? 255 - Math.max(p[j], p[j + 1], p[j + 2]) : Math.min(p[j], p[j + 1], p[j + 2]); g[i] = v; hist[v]++; }
  const cut = (q) => { let a = 0; for (let v = 0; v < 256; v++) { a += hist[v]; if (a >= n * q) return v; } return 255; };
  const lo = cut(.004), hi = Math.max(lo + 40, cut(.5));
  for (let i = 0, j = 0; i < n; i++, j += 4) p[j] = p[j + 1] = p[j + 2] = Math.max(0, Math.min(255, (g[i] - lo) * 255 / (hi - lo)));
  x.putImageData(d, 0, 0); return c;
}

/* Words that sit close together on a row become one piece of text. */
export function pieces(words, H) {
  const ws = words.filter((w) => w.text.trim() && w.confidence > 25 && w.bbox.y0 > H * .045).map((w) => ({ t: w.text.trim(), ...w.bbox })).sort((a, b) => a.x0 - b.x0);
  const out = [];
  for (const w of ws) {
    const h = w.y1 - w.y0, cy = (w.y0 + w.y1) / 2;
    const o = out.filter((p) => Math.abs((p.y0 + p.y1) / 2 - cy) < Math.max(h, p.y1 - p.y0) * .45 && w.x0 - p.x1 < Math.max(h, p.y1 - p.y0) * .9 && w.x0 - p.x1 > -h).sort((a, b) => b.x1 - a.x1)[0];
    if (o) { o.t += " " + w.t; o.x1 = Math.max(o.x1, w.x1); o.y0 = Math.min(o.y0, w.y0); o.y1 = Math.max(o.y1, w.y1); } else out.push({ t: w.t, x0: w.x0, x1: w.x1, y0: w.y0, y1: w.y1 });
  }
  return out.sort((a, b) => a.y0 - b.y0);
}

const TH = (s) => s.normalize("NFC").replace(/\u0e4d\u0e32/g, "ำ").replace(/(?<=[\u0e00-\u0e7f])\s+(?=[\u0e00-\u0e7f])/g, "").replace(/เเ/g, "แ");
const LABEL = [
  ["skip", /pace|cadence|power|zone|recovery|training|strain|effort|elev|ascent|speed|stride|resting|goal|เพซ|ความเร็ว|รอบขา|โซน|พัก|ความสูง|ฟื้นตัว|เป้าหมาย/i],
  ["max", /(max|maximum|peak|highest)[^a-z]*(heart|hr|bpm)|(heart\s*rate|\bhr)\W*(max|peak)|หัวใจ.*สูงสุด|สูงสุด.*หัวใจ|ชีพจร.*สูงสุด/i],
  ["hr", /(avg|average|ave|mean)[^a-z]*(heart|hr|bpm)|(heart\s*rate|\bhr)\W*(avg|average)|หัวใจ.*เฉ?ล[ีิ]?่?ย|เฉลี่ย.*หัวใจ|ชีพจร.*เฉลี่ย/i],
  ["act", /active\s*(cal|energy|kcal)|(แคล|พลังงาน).*(เคลื่อนไหว|แอ[็ค]*ทีฟ|กิจกรรม|ขณะ)/i],
  ["tot", /calor|\bkcal\b|energy|แคล[อล]|พลังงาน/i],
  ["km", /distance|ระยะทาง/i],
  ["min", /duration|(workout|moving|elapsed|total|active)\s*time|^time$|ระยะเวลา|^เวลา/i],
];
const num = (s) => parseFloat(s.replace(/,(?=\d{3}\b)/g, "").replace(",", "."));
/* Reads one piece as a value of the wanted kind, or null. */
export function value(t, kind) {
  const s = t.replace(/(?<=\d)[oO]|[oO](?=\d)/g, "0").replace(/(?<=\d)[lI|]|[lI|](?=\d)/g, "1").replace(/(\d)\s*([:.])\s*(\d)/g, "$1$2$3");
  if (kind === "min") {
    let m = s.match(/(\d{1,2}):(\d{2}):(\d{2})/); if (m) return +m[1] * 60 + +m[2] + m[3] / 60;
    m = s.match(/(\d{1,2})\s*(?:h|hr|hrs|ชม\.?|ชั่วโมง)\s*(?:(\d{1,2})\s*(?:m|min|น\.?|นาที))?/i); if (m) return +m[1] * 60 + +(m[2] || 0);
    m = s.match(/(\d{1,3})\s*(?:min|mins|minutes|นาที)/i); if (m) return +m[1];
    if (/am|pm|\/|['’′"]/i.test(s)) return null;
    m = s.match(/(?<!\d)(\d{1,3}):(\d{2})(?!\d)/); return m ? +m[1] + m[2] / 60 : null;
  }
  if (/\d:\d|\d['’′]\d/.test(s)) return null;
  const u = (r) => r.test(s);
  if (kind === "km") { const m = s.match(/(\d+(?:[.,]\d+)?)\s*(km|กม|mi\b|miles?|ไมล์|m\b|เมตร)?/i); if (!m || u(/bpm|cal|แคล|%|\/\s*k?m|ครั้ง/i)) return null; const v = num(m[1]), k = (m[2] || "").toLowerCase(); const r = /^mi|ไมล์/.test(k) ? v * 1.60934 : /^(m|เมตร)$/.test(k) ? v / 1000 : v; return r > .05 && r < 400 && (k || /[.,]/.test(m[1])) ? r : null; }
  const m = s.match(/(?<![\d.,])(\d{1,3}(?:,\d{3})+|\d{1,4})(?![\d.,]*\d)/); if (!m) return null; const v = num(m[1]);
  if (kind === "hr" || kind === "max") return v >= 40 && v <= 230 && !u(/km|กม|cal|แคล|%|min|นาที|spm|\bw\b|เมตร/i) ? v : null;
  return v >= 5 && v <= 6000 && !u(/km|กม|bpm|ครั้ง|%|spm|min|นาที|เมตร/i) ? v : null;
}
const TYPES = [["hiit", /hiit|high.?intensity|interval|อินเทอร์วัล|ความเข้มข้นสูง/i], ["ellip", /elliptical|วงรี/i], ["row", /\brow(ing|er)?\b|กรรเชียง|พายเรือ/i], ["stairs", /stair|บันได/i], ["hike", /hik(e|ing)|trail walk|เดินป่า|ปีนเขา/i], ["bike", /cycl|bik(e|ing)|spin|\bride\b|จักรยาน/i], ["swim", /swim|ว่ายน/i], ["yoga", /yoga|โยคะ/i], ["pilates", /pilates|พิลาทิส/i], ["gym", /strength|weight.?lift|functional|resistance|เวท|ฝึกความแข็งแรง|ความแข็งแกร่ง/i], ["dance", /danc|aerobic|zumba|เต้น|แอโรบิก/i], ["badm", /badminton|แบดมินตัน/i], ["football", /soccer|football|ฟุตบอล/i], ["basket", /basketball|บาสเก/i], ["tennis", /tennis|pickleball|padel|เทนนิส|พิกเคิล/i], ["muay", /box(ing)?|muay|martial|มวย|ศิลปะการต่อสู้/i], ["golf", /golf|กอล์ฟ/i], ["run", /\brun(ning)?\b|treadmill|jog|วิ่ง/i], ["walk", /walk|เดิน(?!ป่า)/i]];
const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12, "มค": 1, "กพ": 2, "มีค": 3, "เมย": 4, "พค": 5, "มิย": 6, "กค": 7, "สค": 8, "กย": 9, "ตค": 10, "พย": 11, "ธค": 12, "มกรา": 1, "กุมภา": 2, "มีนา": 3, "เมษา": 4, "พฤษภา": 5, "มิถุนา": 6, "กรกฎา": 7, "สิงหา": 8, "กันยา": 9, "ตุลา": 10, "พฤศจิกา": 11, "ธันวา": 12 };
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export function dateOf(text, now = new Date()) {
  const fix = (d, m, y) => { if (!(d >= 1 && d <= 31 && m >= 1 && m <= 12)) return null; if (y > 2400) y -= 543; if (y && y < 100) y += y > 60 ? 1957 : 2000; if (!y) { y = now.getFullYear(); if (new Date(y, m - 1, d) > now) y--; } const x = new Date(y, m - 1, d); return x <= now && x.getMonth() === m - 1 && now - x < 6e11 ? iso(x) : null; };
  let m = text.match(/\b(\d{4})-(\d{2})-(\d{2})\b/); if (m) return fix(+m[3], +m[2], +m[1]);
  m = text.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?!\d|:)(?:st|nd|rd|th)?(?:,?\s+(\d{4}))?/i); if (m) { const r = fix(+m[2], MON[m[1].toLowerCase()], +(m[3] || 0)); if (r) return r; }
  m = text.match(/(?<!\d)(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?(?:,?\s+(\d{4}))?/i); if (m) { const r = fix(+m[1], MON[m[2].toLowerCase()], +(m[3] || 0)); if (r) return r; }
  m = text.match(/(?<!\d)(\d{1,2})\s*(มกรา|กุมภา|มีนา|เมษา|พฤษภา|มิถุนา|กรกฎา|สิงหา|กันยา|ตุลา|พฤศจิกา|ธันวา|ม[.\s]*ค|ก[.\s]*พ|มี[.\s]*ค|เม[.\s]*ย|พ[.\s]*ค|มิ[.\s]*ย|ก[.\s]*ค|ส[.\s]*ค|ก[.\s]*ย|ต[.\s]*ค|พ[.\s]*ย|ธ[.\s]*ค)[ก-๙.]*(?:\s*(\d{4}|\d{2})(?![\d:.]))?/); if (m) { const r = fix(+m[1], MON[m[2].replace(/[.\s]/g, "")], +(m[3] || 0)); if (r) return r; }
  if (/yesterday|เมื่อวาน/i.test(text)) return iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
  if (/today\s*(at|,|·)|วันนี้\s*(เวลา|,|·|\d)/i.test(text)) return iso(now);
  return null;
}

/* Pairs each name with its number. Apps put the number below, above or beside the name; the page shows which. */
export function parse(ps, now) {
  const P = ps.map((p) => ({ ...p, t: TH(p.t), h: p.y1 - p.y0, cx: (p.x0 + p.x1) / 2, cy: (p.y0 + p.y1) / 2 }));
  const labels = []; for (const p of P) for (const [k, r] of LABEL) if (r.test(p.t)) { if (k !== "skip") labels.push([k, p]); p.named = true; break; }
  const K = (k) => (k === "act" || k === "tot" ? "kcal" : k), got = {}, used = new Set();
  const own = (k, p) => { const rest = p.t.replace(/^.*?(?=\d)/, ""); return rest ? value(rest, K(k)) : null; };
  for (const [k, p] of labels) { const v = own(k, p); if (v != null && got[k] == null) got[k] = v; }
  const near = (dir, k, l) => P.filter((p) => !p.named && !used.has(p)).map((p) => {
    const v = value(p.t, K(k)); if (v == null) return null; const u = Math.max(l.h, 12);
    if (dir === "right") { const dx = p.x0 - l.x1; return dx > -u && Math.abs(p.cy - l.cy) < Math.max(p.h, l.h) * .8 ? [dx / 12 + 1, p, v] : null; }
    const dy = dir === "below" ? p.y0 - l.y1 : l.y0 - p.y1, dx = Math.min(Math.abs(p.x0 - l.x0), Math.abs(p.cx - l.cx), Math.abs(p.x1 - l.x1));
    return dy > -u * .6 && dy < u * 4 && dx < Math.max(u * 2.2, (l.x1 - l.x0) * .35) ? [dy + dx, p, v] : null;
  }).filter(Boolean).sort((a, b) => a[0] - b[0])[0];
  const open = () => labels.filter(([k]) => got[k] == null);
  const dirs = ["right", "below", "above"].map((d) => { const f = open().map(([k, l]) => near(d, k, l)).filter(Boolean); return [d, f.length, f.reduce((a, x) => a + x[0], 0)]; }).sort((a, b) => b[1] - a[1] || a[2] - b[2]);
  for (const [d] of dirs) for (const [k, l] of open()) { const f = near(d, k, l); if (f) { got[k] = f[2]; used.add(f[1]); } }
  /* No name found: fall back on units that can mean only one thing. */
  const all = P.map((p) => p.t).join("\n"), free = P.filter((p) => !p.named && !used.has(p));
  const bpm = free.filter((p) => /bpm|ครั้ง\/?นาที/i.test(p.t)).map((p) => value(p.t, "hr")).filter(Boolean);
  if (got.hr == null && bpm.length === 1 && got.max !== bpm[0]) got.hr = bpm[0];
  if (got.act == null && got.tot == null) { const f = free.find((p) => /\d\s*(k?cal|แคล|กิโลแคล)/i.test(p.t)); if (f) got.tot = value(f.t, "kcal"); }
  if (got.km == null) { const f = free.find((p) => /\d\s*(km|กม)(?!\s*\/)/i.test(p.t) && !/\/\s*(km|กม)/i.test(p.t)); if (f) got.km = value(f.t, "km"); }
  if (got.min == null) { const f = free.filter((p) => /\d{1,2}:\d{2}:\d{2}/.test(p.t)); if (f.length) got.min = value(f[0].t, "min"); }
  if (got.hr && got.max && got.hr > got.max) [got.hr, got.max] = [got.max, got.hr];
  const ty = P.filter((p) => !/\d{2}:\d{2}:/.test(p.t)).map((p) => TYPES.find((t) => t[1].test(p.t) && !LABEL.some(([k, r]) => k !== "skip" && r.test(p.t)))).find(Boolean);
  let time = ""; const tm = all.match(/(?<![\d:])(\d{1,2})[:.](\d{2})\s*(am|pm)/i) || all.match(/(?<![\d:])(\d{1,2})[:.](\d{2})\s*(?:น\.)?\s*[-–—]\s*\d{1,2}[:.]\d{2}(?![:\d])/);
  if (tm && +tm[2] < 60) { let h = +tm[1]; if (/pm/i.test(tm[3] || "") && h < 12) h += 12; if (/am/i.test(tm[3] || "") && h === 12) h = 0; if (h < 24) time = String(h).padStart(2, "0") + ":" + tm[2]; }
  const r1 = (v, n = 0) => (v == null ? null : +v.toFixed(n));
  return { type: ty?.[0] || null, day: dateOf(all, now), time, min: r1(got.min), kcal: r1(got.act ?? got.tot), total: got.act == null && got.tot != null, hr: r1(got.hr), max: r1(got.max), km: r1(got.km, 2) };
}

/* Several pictures of one workout (summary, then heart rate) fill each other's gaps. */
export function merge(rs) {
  const out = [], F = ["day", "time", "type", "min", "kcal", "hr", "max", "km"];
  for (const r of rs) {
    if (!["min", "kcal", "hr", "max", "km"].some((k) => r[k] != null)) continue;
    const o = out.find((a) => F.every((k) => a[k] == null || a[k] === "" || r[k] == null || r[k] === "" || a[k] === r[k] || (k === "min" && Math.abs(a[k] - r[k]) <= 1)));
    if (o) { for (const k of F) if (o[k] == null || o[k] === "") { o[k] = r[k]; if (k === "kcal") o.total = r.total; } } else out.push({ ...r });
  }
  return out;
}

export async function readWatch(files, { onStatus = () => {}, signal, opts } = {}) {
  const stop = () => { if (signal?.aborted) throw { code: "cancelled" }; };
  status = (m) => { if (/loading|initializ/.test(m.status)) onStatus("load", m.progress); else if (/recogniz/.test(m.status)) onStatus("read", m.progress); };
  const w = await getWorker(opts), rs = [];
  for (let i = 0; i < files.length; i++) {
    stop(); const u = URL.createObjectURL(files[i]);
    try {
      const img = new Image(); img.src = u; try { await img.decode(); } catch { throw { code: "image_rejected" }; }
      const c = prepare(img), r = await w.recognize(c, {}, { blocks: true, text: false }); stop();
      const words = (r.data.blocks || []).flatMap((b) => b.paragraphs.flatMap((p) => p.lines.flatMap((l) => l.words)));
      const ps = pieces(words, c.height); if (opts?.debug) opts.debug(ps); rs.push(parse(ps));
    } finally { URL.revokeObjectURL(u); }
  }
  return merge(rs);
}
