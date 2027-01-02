/* Owner's tab: app menus, photos, review of the menu bank. Loaded only for the owner; firestore.rules enforce it. */
export default function admin(c) {
  const { $, esc, fmt, nrm, K, num, r1, r2, SRC, bank, toast, picB, pSrc, rank, search, estimate, shrink, pick, tot7, parse } = c;
  const LBL = { kcal: "พลังงาน (kcal)", p: "โปรตีน (ก.)", c: "คาร์บ (ก.)", f: "ไขมัน (ก.)", fiber: "ใยอาหาร (ก.)", sugar: "น้ำตาล (ก.)", na: "โซเดียม (มก.)" };
  const ERR = { daily_cap: "วันนี้ใช้ AI ครบจำนวนแล้ว", rate_limited: "โควตา AI ของเว็บเต็มชั่วคราว" };
  const V = $("admV");
  V.innerHTML = `<div class="pan"><div class="bar"><h2>Admin</h2><small>เห็นเฉพาะบัญชีเจ้าของเว็บ</small></div><div id="aSt"></div></div>
<div class="seg" id="aSeg"><button data-v="menu" aria-pressed="true">เมนูในแอป</button><button data-v="bank" aria-pressed="false">รอตรวจ</button><button data-v="data" aria-pressed="false">ข้อมูล</button></div>
<div class="pan" id="aMenu"><button class="main" id="aNew" style="width:100%">เพิ่มเมนูใหม่</button>
<label for="aQ" style="margin-top:14px">ค้นเมนู ลำดับที่เห็นตรงกับช่องค้นหาของผู้ใช้</label><input id="aQ" type="search" enterkeyhint="search" maxlength="80" autocomplete="off">
<label for="aF" style="margin-top:10px">แสดง</label><select id="aF"></select><p id="aC" role="status"></p><div id="aL"></div><button id="aMore" style="width:100%;margin-top:12px" hidden>แสดงเพิ่ม</button></div>
<div class="pan" id="aBank" hidden><h2>มื้อที่ผู้ใช้ส่งเข้าคลัง</h2><p>ตรวจชื่อกับค่า แล้วกด "เพิ่มเข้าแอป" เมนูจะขึ้นในช่องค้นหาของทุกคน ถ้าชื่อซ้ำกับเมนูที่มาจากผู้ใช้ แอปจะเฉลี่ยค่าให้ รูปของผู้ใช้จะไม่แสดงต่อสาธารณะตามที่แจ้งไว้ในหน้ายินยอม</p><p id="bkM" role="status"></p><div id="bkG"></div></div>
<div class="pan" id="aData" hidden><h2>สำรองข้อมูล</h2><p id="aSz"></p><div style="display:grid;gap:10px;margin-top:12px"><button id="aExp">ดาวน์โหลดเมนูที่แก้ไขไว้ (.json)</button><button id="bkD">ดาวน์โหลดคลังจากผู้ใช้ (.json)</button></div><p id="aDM" role="status"></p></div>`;
  const D = document.createElement("dialog"); D.id = "ae"; D.setAttribute("aria-labelledby", "aeT"); document.body.append(D);

  let ready = false, view = "menu", shown = 30, rows = [], bkR = null, E = null;
  const word = (m) => m.al.join(", ");
  const alcohol = /เบียร์|ไวน์|เหล้า|วิสกี้|โซจู|สาเก|ค็อกเทล|วอดก้า|beer|wine/i;
  /* things worth a second look; none of them proves a value is wrong */
  function checks(m) {
    const t = tot7(m), g = m.g, out = [], mac = 4 * t[1] + 4 * t[2] + 9 * t[3], alt = mac - 2 * t[4];
    if (!(g > 0)) return ["ไม่มีน้ำหนักต่อที่"];
    if (!alcohol.test(m.n) && t[0] > Math.max(mac, alt) * 1.2 + 25) out.push(`แคลสูงกว่าผลรวมโปรตีน คาร์บ ไขมัน (${fmt(mac)} kcal)`);
    if (t[0] < Math.min(mac, alt) * 0.8 - 25) out.push(`แคลต่ำกว่าผลรวมโปรตีน คาร์บ ไขมัน (${fmt(mac)} kcal)`);
    if (t[0] / g > 9.1) out.push("แคลต่อกรัมสูงเกินจริง");
    if (t[1] + t[2] + t[3] > g * 1.02) out.push("สารอาหารรวมหนักกว่าอาหาร");
    if (t[5] > t[2] + 0.6) out.push("น้ำตาลมากกว่าคาร์บ");
    if (t[6] > 5000) out.push("โซเดียมเกิน 5,000 มก. ต่อที่");
    if (g > 1500) out.push("น้ำหนักต่อที่มากผิดปกติ");
    return out;
  }
  const same = () => { const own = new Map(), dup = new Map(); for (const m of c.all()) if (!m.hide) { const k = nrm(m.n); if (own.has(k)) { dup.set(m.key, m.n); dup.set(own.get(k), m.n); } else own.set(k, m.key); } return dup; };
  const F = [["all", "ทุกเมนู", () => true], ["nopic", "ยังไม่มีรูป", (m) => !m.hide && !c.photo(m)], ["odd", "ค่าน่าสงสัย", (m) => !m.hide && m.warn.length], ["dup", "ชื่อซ้ำ", (m, d) => d.has(m.key)], ["ed", "แก้หรือเพิ่มโดยแอดมิน", (m) => m.ed], ["user", "มาจากผู้ใช้", (m) => m.cnt && !m.ed], ["hide", "ซ่อนอยู่", (m) => m.hide]];
  const tag = (m) => [m.hide ? "ซ่อนอยู่" : "", m.ed ? "แอดมินแก้แล้ว" : m.cnt ? `จากผู้ใช้ ${fmt(m.cnt)} ครั้ง` : "", ...m.warn].filter(Boolean).join(", ");

  function draw() {
    if (!ready) return;
    const all = c.all(), d = same(); all.forEach((m) => { m.warn = checks(m); });
    const live = all.filter((m) => !m.hide), pics = live.filter((m) => c.photo(m)).length, odd = live.filter((m) => m.warn.length).length;
    $("aSt").innerHTML = [[fmt(live.length), "เมนูที่ค้นได้"], [fmt(live.length ? 100 * pics / live.length : 0) + "%", "มีรูปแล้ว"], [fmt(odd), "ค่าน่าสงสัย"], [bkR ? fmt(bkR.filter((x) => !x.st).length) : "-", "รอตรวจ"]].map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join("");
    const f = $("aF").value || "all"; $("aF").innerHTML = F.map(([k, n, t]) => `<option value="${k}" ${k === f ? "selected" : ""}>${n} (${fmt(all.filter((m) => t(m, d)).length)})</option>`).join("");
    const raw = $("aQ").value.trim(), q = nrm(raw), ws = raw.split(/\s+/).map(nrm).filter(Boolean), t = F.find((x) => x[0] === f)[2];
    rows = all.filter((m) => t(m, d));
    if (q) rows = rows.map((m) => [m, rank(m.keys, q, ws)]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
    $("aC").textContent = rows.length ? `${fmt(rows.length)} เมนู` : q ? "ไม่พบ ผู้ใช้ที่พิมพ์คำนี้จะไม่เจอเมนูเช่นกัน เพิ่มเป็นเมนูใหม่ หรือใส่เป็นคำค้นของเมนูที่มีอยู่" : "ไม่มีเมนูในกลุ่มนี้";
    $("aL").innerHTML = rows.slice(0, shown).map((m, i) => { const s = tag(m), p = c.photo(m); return `<div class="srw">${p ? picB(p, i, "ap") : '<div class="pic"></div>'}<button class="sr" data-ae="${i}"><span>${esc(m.n)}<small>${esc(m.u)}, ${fmt(m.g)} ก.${s ? `<br><em${m.warn.length ? ' class="w"' : ""}>${esc(s)}</em>` : ""}</small></span><b>${fmt(tot7(m)[0])} kcal</b></button></div>`; }).join("");
    $("aMore").hidden = rows.length <= shown;
    const size = new Blob([JSON.stringify(c.raw())]).size; $("aSz").textContent = `เมนูที่เพิ่มหรือแก้ไว้ ${fmt(Object.keys(c.raw()).length)} รายการ ใช้พื้นที่ ${fmt(size / 1024)} จาก 1,024 KB รูปเก็บแยกไม่นับรวม`;
  }

  /* ---- menu editor ---- */
  function open(m, over = {}) {
    E = { m, key: m?.key || null, n: m?.n || "", al: m ? word(m) : "", u: m?.u || "1 จาน", g: m ? r1(m.g) : 0, ps: m?.ps ? m.ps.map(([n, r, g, v]) => ({ n, r, g, v })) : m ? null : [], t: m ? [...tot7(m)] : K.map(() => 0), ph: m ? c.photo(m) : null, cr: m ? c.photo(m)?.a || "" : "", up: null, rm: false, hide: !!m?.hide, blob: null, ...over };
    form(); if (!D.open) D.showModal(); D.scrollTop = 0;
  }
  const row = (p) => (p.r && c.db().by.get(p.r)) || null;
  const sums = () => { if (E.ps) { E.t = K.map((_, i) => E.ps.reduce((a, p) => a + ((row(p)?.[3 + i] ?? p.v?.[i] ?? 0) * p.g) / 100, 0)); E.g = E.ps.reduce((a, p) => a + p.g, 0); } };
  const src = (p) => { const w = row(p); return w ? `${SRC[w[0]]}: ${w[2]}` : "ค่าประเมินจาก AI"; };
  function form() {
    sums();
    const builtin = E.m?.base, img = E.up?.d || (E.ph && !E.rm ? pSrc(E.ph, true) : "");
    D.innerHTML = `<div class="bar"><h2 id="aeT">${E.m ? "แก้ไขเมนู" : "เพิ่มเมนูใหม่"}</h2><button data-a="x">ปิด</button></div>${E.note ? `<p class="warn">${esc(E.note)}</p>` : ""}
<div id="aeP">${img ? `<img alt="รูปเมนู" referrerpolicy="no-referrer" src="${esc(img)}">` : "<p>ยังไม่มีรูป</p>"}</div>
<div class="two"><label class="main up"><span>อัปโหลดรูป</span><input type="file" id="aeF" accept="image/*"></label><button data-a="free">ค้นรูปฟรี</button></div>${img ? '<button class="txt" data-a="nopic">เอารูปออก</button>' : ""}
${E.up?.d ? `<label>เครดิตรูป (ไม่บังคับ)<input id="aeC" maxlength="80" value="${esc(E.cr)}"></label><p class="hint">ทุกคนจะเห็นรูปนี้ ใช้รูปที่คุณถ่ายเองหรือได้รับอนุญาตแล้ว</p>` : ""}
<label>ชื่อเมนู<input id="aeN" maxlength="80" value="${esc(E.n)}"></label>
<label>คำค้นอื่น คั่นด้วยจุลภาค<textarea id="aeA" rows="2" maxlength="300" placeholder="เช่น ผัดไท, pad thai, ผัดไทยกุ้ง">${esc(E.al)}</textarea></label>
<label>หน่วยต่อที่<input id="aeU" maxlength="40" value="${esc(E.u)}"></label>
<button data-a="ai" style="width:100%;margin-top:14px">ให้ AI แยกส่วนประกอบจาก${E.blob ? "รูปและชื่อ" : "ชื่อเมนู"}</button>
<h3>${E.ps ? "ส่วนประกอบต่อ 1 ที่" : "ค่าต่อ 1 ที่"}</h3>
${E.ps ? `<div id="aeL">${E.ps.map((p, i) => `<div class="aep" data-i="${i}"><div><b>${esc(p.n)}</b><small>${esc(src(p))}</small></div><label>กรัม<input data-g type="number" inputmode="decimal" min="0" value="${r1(p.g)}"></label><button data-del aria-label="ลบ ${esc(p.n)}">ลบ</button></div>`).join("")}</div>
<label>เพิ่มส่วนประกอบ พิมพ์ไทยหรืออังกฤษ<input id="aeS" type="search" maxlength="60" autocomplete="off"></label><div id="aeR"></div><button class="txt" data-a="flat">กรอกค่ารวมเองแทน เช่น จากฉลาก</button>` : `<div class="six"><label>น้ำหนัก (ก.)<input data-t="g" type="number" inputmode="decimal" min="0" value="${r1(E.g)}"></label>${K.map((k, i) => `<label>${LBL[k]}<input data-t="${i}" type="number" inputmode="decimal" min="0" value="${r1(E.t[i])}"></label>`).join("")}</div><button class="txt" data-a="parts">คำนวณจากส่วนประกอบแทน</button>`}
<div id="aeZ"></div><label class="ck" style="margin:14px 0"><input type="checkbox" id="aeH" ${E.hide ? "checked" : ""}><span>ซ่อนจากช่องค้นหาของผู้ใช้</span></label>
<p id="aeM" role="status"></p><div class="acts"><button class="main" data-a="save">บันทึก</button>${E.m && rows.includes(E.m) && rows.indexOf(E.m) < rows.length - 1 ? '<button data-a="next">บันทึกแล้วไปเมนูถัดไป</button>' : ""}</div>${E.m && c.raw()[E.key] ? `<button class="txt" data-a="del">${builtin ? "คืนค่าเดิมของแอป" : "ลบเมนูนี้"}</button>` : ""}`;
    total();
  }
  function total() {
    sums(); const t = E.t, w = checks({ n: E.n, g: E.g, tot: t });
    $("aeZ").innerHTML = `<b>${fmt(t[0])} kcal</b> ต่อ ${fmt(E.g)} ก.<br>โปรตีน ${fmt(t[1], 1)} คาร์บ ${fmt(t[2], 1)} ไขมัน ${fmt(t[3], 1)} ใยอาหาร ${fmt(t[4], 1)} น้ำตาล ${fmt(t[5], 1)} ก. โซเดียม ${fmt(t[6])} มก.${E.g > 0 ? w.map((x) => `<br><em class="w">${esc(x)}</em>`).join("") : ""}`;
  }
  const say = (t) => { const e = $("aeM"); if (e) { e.textContent = t; if (t) e.scrollIntoView({ block: "nearest" }); } };
  let busy = false, ctl = null;
  D.addEventListener("close", () => { if (D.open) return; /* reopened for the next menu */ ctl?.abort(); E = null; D.innerHTML = ""; });
  D.addEventListener("input", (e) => {
    const t = e.target; if (!E) return;
    if (t.id === "aeN") E.n = t.value; else if (t.id === "aeA") E.al = t.value; else if (t.id === "aeU") E.u = t.value; else if (t.id === "aeC") E.cr = t.value; else if (t.id === "aeS") return found();
    else if (t.dataset.g != null) E.ps[+t.closest(".aep").dataset.i].g = num(t.value, 3000);
    else if (t.dataset.t === "g") E.g = num(t.value, 5000); else if (t.dataset.t) E.t[+t.dataset.t] = num(t.value, 30000); else return;
    total();
  });
  D.addEventListener("change", async (e) => {
    if (e.target.id === "aeH") E.hide = e.target.checked;
    if (e.target.id !== "aeF" || !e.target.files[0]) return;
    const me = E, u = URL.createObjectURL(e.target.files[0]);
    try {
      const im = new Image(); im.src = u; await im.decode(); const blob = await shrink(im, 1024, 0.8);
      const s = Math.min(1, 480 / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement("canvas"); cv.width = Math.round(im.naturalWidth * s); cv.height = Math.round(im.naturalHeight * s);
      const x = cv.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(im, 0, 0, cv.width, cv.height); /* redrawn: no location or camera data */
      let d = ""; for (const q of [0.78, 0.65, 0.5, 0.35]) { d = cv.toDataURL("image/jpeg", q); if (d.length < 60000) break; }
      if (E !== me) return; if (!E.up) E.cr = ""; E.blob = blob; E.up = { d }; E.rm = false; form();
    } catch { say("เปิดรูปนี้ไม่ได้ ลองใช้ไฟล์ JPG หรือ PNG"); } finally { URL.revokeObjectURL(u); }
  });
  /* Thai ingredient names already used in the app, then the open tables */
  let names = null, hits = [];
  const near = (a, q) => { const t = [...q].slice(1).map((_, i) => q.slice(i, i + 2)), h = t.filter((x) => a.includes(x)).length / (t.length || 1); return h >= 0.4 ? h * 10 : 0; };
  function found() {
    const raw = $("aeS").value.trim(), q = nrm(raw);
    if (!names) { names = new Map(); for (const m of c.all()) for (const [n, r] of m.ps || []) if (r && !names.has(n)) names.set(n, r); }
    const th = q ? [...names].map(([n, r]) => [n, r, rank([nrm(n)], q, [q]) || near(nrm(n), q)]).filter((x) => x[2] > 0).sort((a, b) => b[2] - a[2]).slice(0, 6).map(([n, r]) => ({ n, r })) : [];
    const en = /[a-z]{3}/i.test(raw) ? search(raw, "").slice(0, 10).map((w) => ({ n: w[2].slice(0, 100), r: w[0] + w[1] })) : [];
    hits = [...th, ...en];
    $("aeR").innerHTML = hits.map((h, i) => `<button class="sr" data-h="${i}"><span>${esc(h.n)}<small>${esc(src(h))}</small></span><b>${fmt(row(h)?.[3])} kcal/100 ก.</b></button>`).join("") || (q ? "<p>ไม่พบ ลองพิมพ์ชื่อภาษาอังกฤษ เช่น pork belly</p>" : "");
  }
  async function ai() {
    if (!E.n.trim() && !E.blob) return say("ใส่ชื่อเมนูหรือรูปก่อน");
    const me = E; ctl?.abort(); ctl = new AbortController(); D.querySelector('[data-a="ai"]').disabled = true; say("AI กำลังแยกส่วนประกอบ…");
    try {
      const r = await estimate({ note: E.n.trim(), images: E.blob ? [E.blob] : [], ctx: "- นี่คือการทำฐานข้อมูลเมนู ให้ items มีรายการเดียวเท่ากับ 1 ที่มาตรฐานที่ขายทั่วไปในไทย\n", signal: ctl.signal });
      if (E !== me) return; if (!r.its[0]) { form(); return say("AI ไม่พบอาหาร ลองแก้ชื่อหรือเปลี่ยนรูป"); }
      if (!r.done) { say("กำลังเทียบกับฐานข้อมูล…"); try { c.refine(r.its, await r.more()); } catch (e) { if (e?.code === "cancelled") throw e; } }
      if (E !== me) return; const it = r.its[0];
      if (!E.n.trim()) E.n = it.name;
      E.ps = it.parts.map((p) => Array.isArray(p.ref) ? { n: p.n, r: p.ref[0] + p.ref[1], g: r1(p.g) } : { n: p.n, r: null, g: r1(p.g), v: p.v.map(r2) });
      form(); say("ตรวจกรัมของแต่ละส่วนก่อนบันทึก" + (r.note ? " จุดที่ไม่แน่ใจ: " + r.note : ""));
    } catch (e) { if (E === me && e?.code !== "cancelled") { form(); say(ERR[e?.code] || "AI ตอบไม่สำเร็จ ลองอีกครั้ง"); } }
  }
  async function save(next) {
    if (busy) return; const n = E.n.trim(), id = nrm(n).slice(0, 80); sums();
    if (!id) return say("ใส่ชื่อเมนูก่อน"); if (!(E.g > 0)) return say("ใส่น้ำหนักหรือส่วนประกอบก่อน");
    const clash = c.all().find((m) => m.key !== E.key && nrm(m.n) === id); if (clash) return say(`มีเมนู "${clash.n}" อยู่แล้ว ค้นชื่อนี้แล้วแก้รายการเดิมแทน`);
    busy = true; say("กำลังบันทึก…"); const me = E, at = rows.indexOf(E.m), nextKey = next ? rows[at + 1]?.key : null;
    try {
      const key = E.key || (c.raw()[id] || c.all().some((m) => m.key === id) ? id + Date.now().toString(36) : id), old = c.raw()[key] || {};
      const v = { n, al: parse(E.al).join(","), u: E.u.trim() || "1 ที่", g: r1(E.g), ed: 1, at: Date.now() }; K.forEach((k, i) => { v[k] = r2(E.t[i]); });
      if (E.ps) v.ps = E.ps.filter((p) => p.g > 0).map((p) => p.r ? { n: p.n, r: p.r, g: r1(p.g) } : { n: p.n, g: r1(p.g), v: p.v.map(r2) });
      if (old.cnt) v.cnt = old.cnt; if (E.hide) v.hide = 1;
      if (E.up?.d) { const pid = old.ph?.m || crypto.randomUUID().slice(0, 18); await bank.savePhoto(pid, E.up.d); v.ph = { m: pid, v: Date.now().toString(36) }; if (E.cr.trim()) v.ph.a = E.cr.trim().slice(0, 80); c.putPic(v.ph, E.up.d); }
      else if (E.up?.ph) v.ph = E.up.ph; else if (E.rm) v.ph = { x: 1 }; else if (old.ph) v.ph = old.ph;
      if (old.ph?.m && v.ph?.m !== old.ph.m) await bank.savePhoto(old.ph.m, "");
      await bank.saveMenu(key, v); c.apply({ ...c.raw(), [key]: v }); if (me.from) await done(me.from);
      names = null; if (E === me) D.close(); draw(); toast("บันทึกแล้ว ผู้ใช้จะเห็นเมื่อเปิดเว็บครั้งถัดไป");
      if (next) { const m = c.all().find((y) => y.key === nextKey); if (m) { if (!rows.includes(m)) rows = [m, ...rows]; open(m); } }
    } catch (e) { console.warn(e); say("บันทึกไม่สำเร็จ ข้อมูลยังอยู่ ลองกดอีกครั้ง"); } finally { busy = false; }
  }
  async function del(b) {
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "กดอีกครั้งเพื่อยืนยัน"; return; }
    if (busy) return; busy = true;
    try { const old = c.raw()[E.key]; if (old?.ph?.m) await bank.savePhoto(old.ph.m, ""); await bank.delMenu(E.key); const r = { ...c.raw() }; delete r[E.key]; c.apply(r); names = null; D.close(); draw(); toast("เรียบร้อยแล้ว"); } catch (e) { console.warn(e); say("ทำรายการไม่สำเร็จ ลองอีกครั้ง"); } finally { busy = false; }
  }
  D.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || !E) return; const a = b.dataset.a;
    if (b.dataset.h != null) { const h = hits[+b.dataset.h]; E.ps.push({ n: h.n, r: h.r, g: 10 }); form(); const q = D.querySelectorAll("[data-g]"); q[q.length - 1]?.focus(); q[q.length - 1]?.select(); return; }
    if (b.dataset.del != null) { E.ps.splice(+b.closest(".aep").dataset.i, 1); return form(); }
    if (a === "x") D.close(); else if (a === "ai") ai(); else if (a === "save") save(); else if (a === "next") save(true); else if (a === "del") del(b);
    else if (a === "nopic") { E.up = null; E.blob = null; E.rm = true; form(); }
    else if (a === "flat") { E.ps = null; form(); } else if (a === "parts") { E.ps = E.m?.ps ? E.m.ps.map(([n, r, g, v]) => ({ n, r, g, v })) : []; form(); }
    else if (a === "free") { const me = E; pick(E.n, (ph) => { if (E !== me) return; E.up = null; E.blob = null; E.ph = ph; E.up = { ph }; E.rm = false; form(); }); }
  });
  D.addEventListener("error", (e) => { if (e.target.tagName === "IMG") e.target.replaceWith("โหลดรูปไม่ได้"); }, true);

  /* ---- menu bank ---- */
  const byName = (n) => { const k = nrm(n); return c.all().find((m) => nrm(m.n) === k); };
  const now = (i) => { const m = byName(i.n); if (!m) return "ยังไม่มีชื่อนี้ในแอป"; const a = tot7(m)[0] / m.g, b = i.kcal / (i.g || 1), d = a ? Math.round(100 * (b - a) / a) : 0; return `ในแอปตอนนี้ ${fmt(m.g)} ก. ${fmt(tot7(m)[0])} kcal เทียบต่อกรัม ${Math.abs(d) < 5 ? "ใกล้เคียงกัน" : `ค่านี้${d > 0 ? "สูง" : "ต่ำ"}กว่า ${Math.abs(d)}%`}`; };
  async function loadBank() { $("bkM").textContent = "กำลังโหลด…"; try { bkR = await bank.list(60); drawBk(); draw(); } catch (e) { console.warn(e); $("bkM").textContent = "เปิดคลังไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่"; } }
  function drawBk() {
    const a = bkR.filter((x) => !x.st); $("bkM").textContent = `รอตรวจ ${fmt(a.length)} จาก ${fmt(bkR.length)} รายการล่าสุด ผู้ใช้แก้ค่าที่ AI ให้ ${fmt(bkR.filter((x) => x.edited).length)} รายการ`;
    const L = (i) => `${i.n} ${fmt(i.g)} ก. ${fmt(i.kcal)} kcal`;
    $("bkG").innerHTML = a.map((x) => `<div class="bke" data-b="${esc(x.id)}"><div>${/^data:image\/jpeg;base64,[\w+/=]+$/.test(x.img) ? `<img alt="รูปอาหารที่ส่งมา" src="${x.img}">` : ""}<div><b>${x.edited ? "ผู้ใช้แก้แล้ว" : "ตรงตามที่ AI ให้"}</b><small>AI: ${esc((x.ai || []).map(L).join(", "))}</small><small>${x.at ? new Date(x.at).toLocaleDateString("th-TH", { day: "numeric", month: "short" }) : ""}</small></div></div>${(x.fin || []).map((i, j) => `<div class="bki"><label>ชื่อเมนู<input data-n="${j}" maxlength="80" value="${esc(i.n)}"></label><button data-add="${j}">เพิ่มเข้าแอป</button><small>${fmt(i.g)} ก. ${fmt(i.kcal)} kcal โปรตีน ${fmt(i.p)} คาร์บ ${fmt(i.c)} ไขมัน ${fmt(i.f)} ก.<br>${esc(now(i))}</small></div>`).join("")}<div style="display:flex;gap:10px;margin-top:10px"><button data-ok>ตรวจเสร็จ</button><button data-rm>ลบรายการนี้</button></div></div>`).join("") || "<p>ไม่มีรายการรอตรวจ</p>";
  }
  const done = async (id) => { await bank.mark(id, 1); const x = bkR?.find((y) => y.id === id); if (x) x.st = 1; if (bkR) drawBk(); };
  $("bkG").onclick = async (e) => {
    const b = e.target.closest("button"), q = e.target.closest("[data-b]"); if (!b || !q) return; const x = bkR.find((y) => y.id === q.dataset.b); b.disabled = true;
    try {
      if (b.dataset.add != null) {
        const i = x.fin[+b.dataset.add], n = q.querySelector(`[data-n="${b.dataset.add}"]`).value.trim(), k = nrm(n).slice(0, 80), have = byName(n); if (!k || !(i.g > 0)) throw 0;
        /* a menu built from ingredients or checked by hand is not averaged away: open it next to this meal instead */
        if (have && (have.base || have.ed)) { b.disabled = false; return open(have, { note: `ผู้ใช้บันทึกเมนูนี้ ${fmt(i.g)} ก. ${fmt(i.kcal)} kcal โปรตีน ${fmt(i.p)} คาร์บ ${fmt(i.c)} ไขมัน ${fmt(i.f)} ก. ค่าที่แก้ด้านล่างคือของเมนูในแอป`, from: x.fin.length === 1 ? x.id : null }); }
        const M = await bank.menus(), o = M[k], w = o?.cnt || 0, v = { ...o, n, cnt: w + 1, g: r1(((o?.g || 0) * w + i.g) / (w + 1)) }; for (const z of K) v[z] = r2(((o?.[z] || 0) * w + i[z]) / (w + 1));
        await bank.saveMenu(k, v); c.apply({ ...M, [k]: v }); names = null; draw(); b.textContent = o ? "เฉลี่ยรวมแล้ว" : "เพิ่มแล้ว"; return;
      }
      if (b.dataset.ok != null) await done(x.id); else { await bank.remove(x.id); bkR = bkR.filter((y) => y !== x); drawBk(); } draw();
    } catch (er) { console.warn(er); b.disabled = false; toast("ทำรายการไม่สำเร็จ ลองอีกครั้ง"); }
  };
  const file = (o, n) => { const l = document.createElement("a"); l.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: "application/json" })); l.download = n; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5000); };
  $("bkD").onclick = async () => { $("aDM").textContent = "กำลังเตรียมไฟล์…"; try { const a = await bank.list(2000); file(a.map(({ by, ...x }) => x), "calbuddy-menu-bank.json"); $("aDM").textContent = `ดาวน์โหลดแล้ว ${fmt(a.length)} รายการ`; } catch { $("aDM").textContent = "ดาวน์โหลดไม่สำเร็จ ลองอีกครั้ง"; } };
  $("aExp").onclick = () => { file(c.raw(), "calbuddy-menus.json"); $("aDM").textContent = "ดาวน์โหลดแล้ว"; };

  $("aSeg").onclick = (e) => { const v = e.target.dataset.v; if (!v) return; view = v; $("aSeg").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v)); $("aMenu").hidden = v !== "menu"; $("aBank").hidden = v !== "bank"; $("aData").hidden = v !== "data"; if (v === "bank") loadBank(); };
  $("aNew").onclick = () => open(null, { n: rows.length ? "" : $("aQ").value.trim() });
  $("aQ").oninput = $("aF").onchange = () => { shown = 30; draw(); }; $("aMore").onclick = () => { shown += 30; draw(); };
  $("aL").onclick = (e) => { const b = e.target.closest("[data-ae],[data-ap]"); if (b) open(rows[+(b.dataset.ae ?? b.dataset.ap)]); };
  $("aL").addEventListener("error", (e) => { if (e.target.tagName === "IMG") { const d = document.createElement("div"); d.className = "pic"; e.target.closest(".pic").replaceWith(d); } }, true);
  let once = null;
  return { show() { if (ready) return draw(); $("aC").textContent = "กำลังโหลดเมนู…"; once ||= c.load().then(() => { ready = true; draw(); return loadBank(); }).catch((e) => { console.warn(e); once = null; $("aC").textContent = "โหลดเมนูไม่ได้ ตรวจอินเทอร์เน็ตแล้วเปิดแท็บนี้ใหม่"; }); } };
}
