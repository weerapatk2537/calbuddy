/* Firebase side of the site: sign-in, one private data area per person, and AI calls.
   The page asks for three things through claude.use(): db, user and sample. */
import { firebaseConfig, recaptchaEnterpriseKey, contactEmail, aiModels, aiPerDay, coachPerDay } from "./config.js?v=3";
const V = "https://www.gstatic.com/firebasejs/13.5.1/";
const CONSENT = 3; // 2: adds the Coach AI summary, 3: adds the optional menu bank
const $ = (i) => document.getElementById(i);
const say = (t) => { $("gMsg").textContent = t; };
const show = (id) => { for (const x of ["gIn", "gOk"]) $(x).hidden = x !== id; };
const ready = firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId && recaptchaEnterpriseKey && contactEmail;

/* Google's unpaid Gemini tier may not serve people in the EEA, UK or Switzerland. */
const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
const blockedRegion = (/^Europe\//.test(tz) && !/(Moscow|Istanbul|Minsk|Kyiv|Kiev|Belgrade|Sarajevo|Skopje|Tirane|Podgorica|Chisinau|Samara|Volgograd|Saratov|Kirov|Astrakhan|Ulyanovsk|Kaliningrad|Simferopol)$/.test(tz))
  || /^(Atlantic\/(Reykjavik|Canary|Madeira|Azores)|Asia\/Nicosia|Africa\/Ceuta|Arctic\/Longyearbyen|GB|Eire)$/.test(tz);

async function main() {
  if (!ready) { $("gIn").hidden = true; say("เว็บนี้ยังตั้งค่าไม่เสร็จ เจ้าของเว็บต้องใส่ค่าใน config.js ให้ครบ"); return; }
  const [A, U, F, C] = await Promise.all(["app", "auth", "firestore", "app-check"].map((m) => import(`${V}firebase-${m}.js`)));
  if (["localhost", "127.0.0.1"].includes(location.hostname)) self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
  const app = A.initializeApp(firebaseConfig);
  const check = C.initializeAppCheck(app, { provider: new C.ReCaptchaEnterpriseProvider(recaptchaEnterpriseKey), isTokenAutoRefreshEnabled: true });
  const auth = U.getAuth(app);
  auth.languageCode = "th";
  const fs = F.initializeFirestore(app, { ignoreUndefinedProperties: true });

  /* ---- sign-in ---- */
  const AUTH = {
    "auth/popup-blocked": "เบราว์เซอร์บล็อกหน้าต่าง Google อนุญาตป๊อปอัปแล้วลองใหม่", "auth/too-many-requests": "ลองหลายครั้งเกินไป รอสักครู่แล้วลองใหม่",
    "auth/network-request-failed": "เชื่อมต่ออินเทอร์เน็ตไม่ได้ ลองอีกครั้ง", "auth/unauthorized-domain": "โดเมนนี้ยังไม่ได้รับอนุญาตใน Firebase Authentication",
    "auth/user-mismatch": "เลือกบัญชี Google เดิมที่ใช้อยู่", "auth/popup-closed-by-user": "ยังไม่ได้ยืนยันกับ Google",
  };
  const fail = (e) => say(["auth/popup-closed-by-user", "auth/cancelled-popup-request"].includes(e?.code) ? "" : AUTH[e?.code] || "ทำรายการไม่สำเร็จ ลองอีกครั้ง");
  const run = (b, f) => async (e) => { e?.preventDefault(); say(""); b.disabled = true; try { await f(); } catch (x) { fail(x); } finally { b.disabled = false; } };
  const google = () => { const g = new U.GoogleAuthProvider(); g.setCustomParameters({ prompt: "select_account" }); return g; };
  $("gGoogle").onclick = run($("gGoogle"), () => U.signInWithPopup(auth, google()));
  const out = async () => { try { localStorage.removeItem("ob-seen"); } catch {} await U.signOut(auth); };
  $("gNo").onclick = out;

  let current = null;
  U.onAuthStateChanged(auth, async (user) => {
    /* A different person, or nobody: reload so nothing of the last person stays in the page. */
    if (current && user?.uid !== current) { location.reload(); return; }
    if (!user) { document.body.classList.add("locked"); show("gIn"); say(""); return; }
    current = user.uid;
    say("กำลังเปิดข้อมูลของคุณ…"); show("");
    try {
      const me = await F.getDoc(F.doc(fs, "users", user.uid));
      if (!(me.exists() && me.data().consentVersion >= CONSENT)) {
        say(me.exists() ? "มีการปรับปรุงข้อความยินยอม โปรดตรวจอีกครั้ง" : ""); show("gOk");
        await new Promise((ok) => { $("gOkF").onsubmit = run($("gYes"), async () => {
          if (!$("c18").checked || !$("cData").checked) return say("ต้องยืนยันสองข้อแรกก่อนใช้งาน");
          await F.setDoc(F.doc(fs, "users", user.uid, "main", "share"), { on: $("cBank").checked, at: Date.now() });
          await F.setDoc(F.doc(fs, "users", user.uid), { consentAt: F.serverTimestamp(), consentVersion: CONSENT }); ok();
        }); });
      }
      open(user);
    } catch (e) { current = null; show("gIn"); say("เปิดข้อมูลไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วโหลดหน้านี้ใหม่"); console.error(e); }
  });

  /* ---- the private data area ---- */
  const sub = (uid, path) => { /* data/users/<uid> -> users/<uid>/main, data/users/<uid>/lists/x -> users/<uid>/x */
    const p = path.split("/"); if (p[2] !== uid) throw new Error("wrong user"); return F.collection(fs, "users", uid, p[4] || "main"); };
  const wrapDoc = (d) => ({ id: d.id, exists: d.exists(), data: () => d.data(), metadata: d.metadata });
  const wrapRef = (r) => ({ id: r.id, set: (v) => F.setDoc(r, v), delete: () => F.deleteDoc(r), onSnapshot: (n, e) => F.onSnapshot(r, (d) => n(wrapDoc(d)), e) });
  const wrapQ = (col, c = []) => ({
    where: (a, o, v) => wrapQ(col, [...c, F.where(a, o, v)]), orderBy: (a, d) => wrapQ(col, [...c, F.orderBy(a, d)]), limit: (n) => wrapQ(col, [...c, F.limit(n)]),
    onSnapshot: (n, e) => F.onSnapshot(F.query(col, ...c), { includeMetadataChanges: true }, (s) => n({ docs: s.docs.map(wrapDoc), metadata: s.metadata }), e),
    doc: (id) => wrapRef(id ? F.doc(col, id) : F.doc(col)),
  });

  /* ---- AI: only the food photo and the note are sent, never the profile or health logs ---- */
  let M, ai;
  /* A fixed answer shape keeps the reply valid JSON. */
  const shape = (first) => {
    const { Schema: S } = M;
    if (!first) return S.array({ items: S.integer() });
    const part = S.object({ properties: { n: S.string(), en: S.string(), ja: S.string(), g: S.number(), v: S.array({ items: S.number() }), label: S.boolean() }, optionalProperties: ["ja", "label"] });
    return S.object({ properties: { items: S.array({ items: S.object({ properties: { name: S.string(), parts: S.array({ items: part }) } }) }), note: S.string(), q: S.string(), wiki: S.integer(), img: S.string() }, optionalProperties: ["q", "wiki", "img"] });
  };
  const b64 = (b) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(",")[1]); r.onerror = no; r.readAsDataURL(b); });
  const err = (code) => ({ code, message: code });
  const loadAI = async () => { if (!ai) { M ||= await import(`${V}firebase-ai.js`); ai ||= M.getAI(app, { backend: new M.GoogleAIBackend() }); } };
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  /* Today's count is read once and then kept here, so a photo does not wait for the database. */
  let used = null;
  const usage = () => { const day = today(); if (used?.day !== day) { const u = used = { day, ref: F.doc(fs, "users", current, "usage", day), n: 0 }; u.ok = F.getDoc(u.ref).then((s) => { u.n = s.data()?.n || 0; return u; }); u.ok.catch(() => { if (used === u) used = null; }); } return used.ok; };
  const warm = () => { if (!blockedRegion) Promise.allSettled([loadAI(), usage(), C.getToken?.(check)]); };
  /* One answer from one model, taken whole: the SDK's stream reader fails on some Thai replies ("Failed to parse stream").
     With no answer after 7 s the same question is asked once more and the first answer wins. */
  const ask = (model, parts, first, o, ms) => new Promise((ok, no) => {
    const acs = []; let live = 0, over = false;
    const stop = () => { over = true; clearTimeout(t1); clearTimeout(t2); o.signal?.removeEventListener("abort", quit); acs.forEach((a) => a.abort()); };
    const quit = () => { stop(); no(err("cancelled")); };
    const go = async () => {
      const ac = new AbortController(); acs.push(ac); live++;
      try {
        const gen = M.getGenerativeModel(ai, { model, generationConfig: { responseMimeType: "application/json", responseSchema: shape(first) } });
        const text = (await gen.generateContent(parts, { signal: ac.signal })).response.text();
        let v; try { v = JSON.parse(text); } catch { throw err("invalid_json"); }
        if (!over) { stop(); ok(v); }
      } catch (e) { live--; if (!over && !live) { stop(); no(e); } }
    };
    const t1 = first ? setTimeout(go, 7000) : 0, t2 = setTimeout(() => { stop(); no(err("slow")); }, ms);
    if (o.signal?.aborted) return quit();
    o.signal?.addEventListener("abort", quit); go();
  });
  async function json(prompt, o = {}) {
    if (blockedRegion) throw err("region");
    const first = !prompt.startsWith("จับคู่");
    const [u, , ...imgs] = await Promise.all([first ? usage() : null, loadAI(), ...(o.images || []).map(b64)]);
    if (o.signal?.aborted) throw err("cancelled");
    if (first) { if (u.n >= (auth.currentUser?.email === contactEmail ? Math.max(40, aiPerDay) : aiPerDay)) throw err("daily_cap"); u.n++; F.setDoc(u.ref, { n: F.increment(1) }, { merge: true }).catch((e) => console.warn("usage", e)); }
    const parts = [{ text: prompt }, ...imgs.map((data) => ({ inlineData: { mimeType: "image/jpeg", data } }))];
    let last;
    /* Each model has its own free quota, so the next one takes over when one is full or fails. */
    for (const [i, model] of aiModels.flatMap((m) => first ? [m, m] : [m]).entries()) {
      if (first && i % 2 && !(last?.again)) continue; /* a second try of the same model only helps after a garbled or failed answer */
      try { return await ask(model, parts, first, o, first ? 22000 : 12000); } catch (e) {
        if (o.signal?.aborted || e?.code === "cancelled") throw err("cancelled");
        console.warn(model, e);
        const m = String(e?.message);
        last = e?.code === "invalid_json" ? e : err(/429|quota|RESOURCE_EXHAUSTED/i.test(m) ? "rate_limited" : /app.?check|401|403/i.test(m) ? "not_granted" : "upstream_error");
        last.again = last.code !== "rate_limited" && e?.code !== "slow";
        if (last.code === "not_granted") break;
      }
    }
    throw last;
  }

  async function chat(messages, system, o = {}) {
    if (blockedRegion) throw err("region");
    const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, use = F.doc(fs, "users", current, "usage", day);
    const u = await F.getDoc(use); if ((u.data()?.c || 0) >= coachPerDay) throw err("chat_cap");
    await F.setDoc(use, { c: F.increment(1) }, { merge: true });
    await loadAI();
    const contents = messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] }));
    while (contents.length && contents[0].role !== "user") contents.shift();
    let last;
    for (const model of aiModels) {
      try {
        const gen = M.getGenerativeModel(ai, { model, systemInstruction: system, generationConfig: { maxOutputTokens: 2048 } });
        let text = "";
        try {
          const r = await gen.generateContentStream({ contents }, { signal: o.signal });
          r.response.catch(() => {});
          for await (const c of r.stream) { if (o.signal?.aborted) throw err("cancelled"); text += c.text(); o.onText?.(text); }
        } catch (e) {
          if (!/parse/i.test(String(e?.code) + e?.message) || o.signal?.aborted) throw e;
          text = (await gen.generateContent({ contents }, { signal: o.signal })).response.text(); o.onText?.(text);
        }
        if (!text.trim()) throw err("upstream_error");
        return text;
      } catch (e) {
        if (o.signal?.aborted) throw err("cancelled");
        console.warn(model, e);
        const m = String(e?.message);
        last = err(/429|quota|RESOURCE_EXHAUSTED/i.test(m) ? "rate_limited" : /app.?check|401|403/i.test(m) ? "not_granted" : "upstream_error");
        if (last.code === "not_granted") break;
      }
    }
    throw last;
  }

  /* ---- menu bank: opt-in copies of photo meals, reviewed by the site owner ---- */
  function menuBank(user) {
    const bank = F.collection(fs, "bank"), ref = (id) => F.doc(bank, `${user.uid}_${id}`), menus = F.doc(fs, "menus", "all");
    const mine = async () => (await F.getDocs(F.query(bank, F.where("by", "==", user.uid)))).docs;
    return {
      admin: !!user.email && user.email === contactEmail,
      put: (id, v) => F.setDoc(ref(id), { ...v, by: user.uid, at: F.serverTimestamp() }),
      del: (id) => F.deleteDoc(ref(id)), mine,
      clear: async () => { const ds = await mine(); for (let i = 0; i < ds.length; i += 400) { const b = F.writeBatch(fs); ds.slice(i, i + 400).forEach((d) => b.delete(d.ref)); await b.commit(); } return ds.length; },
      menus: async () => (await F.getDoc(menus)).data()?.m || {},
      /* owner only, enforced by firestore.rules */
      list: async (n) => (await F.getDocs(F.query(bank, F.orderBy("at", "desc"), F.limit(n)))).docs.map((d) => ({ id: d.id, ...d.data(), at: d.data().at?.toMillis?.() || 0 })),
      mark: (id, st) => F.setDoc(F.doc(bank, id), { st }, { merge: true }), remove: (id) => F.deleteDoc(F.doc(bank, id)),
      saveMenu: (key, v) => F.setDoc(menus, { m: { [key]: v } }, { mergeFields: [new F.FieldPath("m", key)] }),
      delMenu: (key) => F.setDoc(menus, { m: { [key]: F.deleteField() } }, { mergeFields: [new F.FieldPath("m", key)] }),
      photo: async (id) => (await F.getDoc(F.doc(fs, "menus", `ph-${id}`))).data()?.d || "",
      savePhoto: (id, d) => F.setDoc(F.doc(fs, "menus", `ph-${id}`), { d, at: F.serverTimestamp() }),
    };
  }

  function open(user) {
    const bank = menuBank(user), sample = { json, chat, warm, limits: async () => ({ images: { maxCount: 4 } }) };
    window.__cloud({ db: { collection: (p) => wrapQ(sub(user.uid, p)) }, user: { id: async () => user.uid }, sample, bank });
    document.body.classList.remove("locked"); say("");
    $("acWho").textContent = user.email || user.displayName || "บัญชีของคุณ";
    $("acB").onclick = () => { $("acM").textContent = ""; $("acDel").textContent = "ลบบัญชีและข้อมูลทั้งหมด"; armed = false; $("ac").showModal(); };
    $("acX").onclick = () => $("ac").close();
    $("acOut").onclick = out;
    const kinds = ["main", "weights", "workouts", "usage"], all = async (k) => (await F.getDocs(F.collection(fs, "users", user.uid, k))).docs;
    $("acEx").onclick = async () => {
      $("acM").textContent = "กำลังเตรียมไฟล์…";
      try {
        const dump = {}; for (const k of kinds) dump[k] = (await all(k)).map((d) => ({ id: d.id, ...d.data() })); dump.bank = (await bank.mine().catch(() => [])).map((d) => ({ id: d.id, ...d.data() }));
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(dump, null, 1)], { type: "application/json" })); a.download = "calbuddy-data.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
        $("acM").textContent = "ดาวน์โหลดแล้ว";
      } catch { $("acM").textContent = "ดาวน์โหลดไม่สำเร็จ ลองอีกครั้ง"; }
    };
    let armed = false;
    $("acDel").onclick = async () => {
      if (!armed) { armed = true; $("acDel").textContent = "ยืนยันลบถาวร"; $("acM").textContent = "ข้อมูลทั้งหมดจะถูกลบและกู้คืนไม่ได้ กดอีกครั้งเพื่อยืนยัน"; return; }
      $("acDel").disabled = true;
      try {
        /* Confirm it is really them before anything is removed. */
        await U.reauthenticateWithPopup(user, google());
        $("acM").textContent = "กำลังลบ…";
        for (const k of kinds) { const ds = await all(k); for (let i = 0; i < ds.length; i += 400) { const b = F.writeBatch(fs); ds.slice(i, i + 400).forEach((d) => b.delete(d.ref)); await b.commit(); } }
        await bank.clear();
        await F.deleteDoc(F.doc(fs, "users", user.uid));
        try { localStorage.removeItem("ob-seen"); } catch {}
        await U.deleteUser(user);
      } catch (e) { $("acM").textContent = AUTH[e?.code] || "ลบไม่สำเร็จ ลองอีกครั้ง"; } finally { $("acDel").disabled = false; }
    };
  }
}
main().catch((e) => { console.error(e); say("โหลดระบบสมาชิกไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วโหลดหน้านี้ใหม่"); });
