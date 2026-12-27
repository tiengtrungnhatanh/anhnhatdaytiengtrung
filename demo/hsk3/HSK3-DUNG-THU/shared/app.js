const TM_ = (c) => window.TM ? TM(c) : c;
/* HSK 3 · 3.0 — bộ máy bài giảng tương tác */
(function () {
"use strict";
const L = window.LESSON, S = L.slides, LS = window.LESSONS || [];
const MOB = (window.THONGTIN && window.THONGTIN.mo) || 0, OPENL = (n) => !MOB || n <= MOB, LOCKMSG = "Bản dùng thử chỉ mở Bài 1. Liên hệ giáo viên để mở khoá các bài còn lại.";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ICON = {
  spk: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  mute: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.8 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z" fill="currentColor"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
  fs: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  pen: '<svg viewBox="0 0 24 24"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14 7l3 3"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M7 4h4v16H7zM13 4h4v16h-4z" fill="currentColor"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M4 12l5 5 11-11"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  redo: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg>',
  shuffle: '<svg viewBox="0 0 24 24"><path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>',
  back5: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 1 3 6.2M4 5v5h5"/></svg>'
};
const h = (tag, a, ...kids) => {
  const e = document.createElement(tag);
  if (a) for (const k in a) {
    const v = a[k];
    if (k === "class") e.className = v; else if (k === "html") e.innerHTML = v;
    else if (k === "style" && typeof v === "object") Object.assign(e.style, v);
    else if (k.startsWith("on")) e[k] = v; else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
};
const CJK = /[㐀-鿿]/;
const zhOf = (rb) => (rb || []).map(w => w[0]).join("");
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PAL = ["c1", "c2", "c3", "c4", "c5", "c6"], DK = ["d1", "d2", "d3", "d4", "d5", "d6"];
const DKC = ["#e8567a", "#2e9e7f", "#7a5cb8", "#d4891c", "#3f8fd0", "#e07a3a"].map(c => window.TM ? TM(c) : c);
const SEC = [
  { n: "Khởi động", zh: "热身", c: TM_("#f06a54"), c2: TM_("#e9884a"), w: [TM_("#ffe9d6"), TM_("#ffe3ea"), TM_("#fff4d2")] },
  { n: "Từ mới", zh: "生词", c: TM_("#2e9e8f"), c2: TM_("#3bb36a"), w: [TM_("#dcf3ec"), TM_("#fff0d6"), TM_("#e8f4ff")] },
  { n: "Bài khoá", zh: "课文", c: TM_("#7a5cb8"), c2: TM_("#4a82d8"), w: [TM_("#e0eeff"), TM_("#fff0d6"), TM_("#efe6ff")] },
  { n: "Ngữ pháp", zh: "语法", c: TM_("#d4891c"), c2: TM_("#e8663a"), w: [TM_("#fff0cf"), TM_("#ffe3d6"), TM_("#e4f6e8")] },
  { n: "Vận dụng", zh: "运用", c: TM_("#c2577a"), c2: TM_("#e07a3a"), w: [TM_("#ffe3ec"), TM_("#ffebcb"), TM_("#e4f6e8")] },
  { n: "Ôn tập", zh: "复习", c: TM_("#3f8fd0"), c2: TM_("#2e9e8f"), w: [TM_("#dcefff"), TM_("#e4f6ee"), TM_("#fff4d2")] }
];
const NSEC = SEC.length;

/* ---------- trạng thái ---------- */
const KEY = "hsk3m-" + L.no;
let save = {}; try { save = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
save.stars = save.stars || 0; save.py = save.py !== false;
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };
let cur = 0, curAudio = null, curPlayers = [];
let VOL = .85; try { const v = parseFloat(localStorage.getItem("hsk3m-vol")); if (!isNaN(v)) VOL = Math.min(1, Math.max(0, v)); } catch (e) {}

/* ---------- âm thanh: chỉ dùng file gốc, không tự tạo giọng ---------- */
let AC; const tone = (f, d, t = "sine", v = .15, at = 0) => {
  if (VOL <= 0) return; try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(); o.type = t; o.frequency.value = f;
    const t0 = AC.currentTime + at; g.gain.setValueAtTime(v * VOL, t0); g.gain.exponentialRampToValueAtTime(.0008, t0 + d);
    o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + d + .02);
  } catch (e) {}
};
const sfx = (k) => ({
  ok: () => { tone(660, .12, "triangle"); tone(880, .18, "triangle", .15, .1); },
  no: () => { tone(200, .22, "sawtooth", .08); },
  pop: () => tone(520, .08, "triangle", .1),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .22, "triangle", .15, i * .11))
}[k] || (() => {}))();
function stopAudio() { if (curAudio) { curAudio.pause(); curAudio = null; } $$(".spk.on").forEach(b => b.classList.remove("on")); $$(".bub.playing,.hear.playing").forEach(b => b.classList.remove("playing")); }
function pausePlayers() { curPlayers.forEach(a => a.pause()); }
function setVol(v) { VOL = Math.min(1, Math.max(0, v)); try { localStorage.setItem("hsk3m-vol", VOL); } catch (e) {} if (curAudio) curAudio.volume = VOL; curPlayers.forEach(a => a.volume = VOL); const b = $("#volBtn"); if (b) { b.innerHTML = VOL <= 0 ? ICON.mute : ICON.spk; } const n = $("#volN"); if (n) n.textContent = Math.round(VOL * 100); const r = $("#volR"); if (r) r.value = Math.round(VOL * 100); }
const keyOf = (text) => String(text).replace(/[A-ZＡ-Ｚ]：/g, "").replace(/[…⋯_＿]+/g, "，").replace(/\s+/g, "");
const audioOf = (text) => (L.audio || {})[keyOf(text)] || null;
function playFile(src, el, onend) {
  stopAudio(); pausePlayers(); if (!src) return false;
  const a = new Audio(src); a.volume = VOL; curAudio = a; if (el) el.classList.add("playing");
  const done = () => { if (el) el.classList.remove("playing"); if (curAudio === a) curAudio = null; onend && onend(); };
  a.onended = done; a.onerror = () => { done(); notify("Không mở được file âm thanh. Hãy giải nén cả thư mục ra máy (không mở thẳng trong file zip) và đợi iCloud tải xong thư mục."); }; a.play().catch((e) => { done(); if (e && e.name === "NotAllowedError") notify("Trình duyệt chặn tự phát — bấm vào câu để nghe."); }); return true;
}
function notify(t) { let n = $("#toast"); if (!n) { n = h("div", { id: "toast" }); $("#stage").append(n); } n.textContent = t; n.classList.add("on"); clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove("on"), 4200); }
/* bấm vào phần tử để nghe — chỉ khi có file gốc; không hiện biểu tượng loa */
function hear(el, text) {
  const f = audioOf(text); if (!f) return el;
  el.classList.add("hear"); el.addEventListener("click", (e) => { if (e.target.closest(".veil,.blank,button")) return; playFile(f, el); }); return el;
}
const spkBtn = (src, cls = "") => { const b = h("button", { class: "spk " + cls, html: ICON.spk, title: "Nghe", "aria-label": "Nghe" }); b.onclick = (e) => { e.stopPropagation(); if (b.classList.contains("on")) return stopAudio(); playFile(src, null, () => b.classList.remove("on")); b.classList.add("on"); }; return b; };

/* ---------- hiệu ứng ---------- */
const fx = $("#fx");
function confetti(n = 70) {
  const cols = [TM_("#f06a54"), TM_("#ffd45c"), TM_("#2e9e8f"), TM_("#7a5cb8"), TM_("#e8567a"), TM_("#4a9bd8")];
  for (let i = 0; i < n; i++) { const e = h("i"); e.style.left = Math.random() * 1600 + "px"; e.style.background = cols[i % 6]; e.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; e.style.animationDelay = Math.random() * .4 + "s"; fx.append(e); setTimeout(() => e.remove(), 3800); }
}
function addStar(el, n = 1) {
  save.stars += n; persist(); $("#starN").textContent = save.stars; const s = $("#stars"); s.classList.remove("pop"); void s.offsetWidth; s.classList.add("pop");
  if (el) { const r = el.getBoundingClientRect(), sc = stageScale(); const p = h("div", { class: "plus" }, "+" + n + " ★"); p.style.left = (r.left / sc + r.width / sc / 2 - 40) + "px"; p.style.top = (r.top / sc - 10) + "px"; fx.append(p); setTimeout(() => p.remove(), 1000); }
}
let toastT; function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("show"), 1800); }
function stageScale() { return parseFloat($("#stage").dataset.sc || 1); }

/* ---------- chữ Hán + pinyin ---------- */
const PYV = "aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ";
const PYRE = new RegExp("(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[" + PYV + "]+(?:ng|n(?![" + PYV + "])|r(?![" + PYV + "]))?", "gi");
function splitPy(p, n) {
  const parts = (p || "").trim().split(/[\s\-']+/).filter(Boolean);
  if (parts.length === n) return parts;
  const out = []; for (const w of parts) { const m = w.match(PYRE); if (m && m.join("") === w) out.push(...m); else return null; }
  return out.length === n ? out : null;
}
function W(z, p) {
  const cs = [...z];
  if (cs.length > 1) { const sp = splitPy(p, cs.length); if (sp) return [h("span", { class: "wd" }, cs.map((c, i) => h("span", { class: "w" + (i ? " c" : "") }, h("span", { class: "py" }, sp[i]), h("span", { class: "hz" }, c))))]; }
  return [h("span", { class: "w" }, h("span", { class: "py" }, p || " "), h("span", { class: "hz" }, z))];
}
function RB(rb, o = {}) {
  const e = h("span", { class: "rb" + (o.keep ? " keep" : "") });
  for (const [z, p] of rb || []) {
    if (CJK.test(z)) e.append(...W(z, p));
    else glue(e, z);
  }
  return e;
}
function glue(e, z) {
  const last = e.lastChild;
  if (last && /^[。，、！？．,.!?；：）”’…]+$/.test(z)) {
    let g = last;
    if (!last.classList.contains("wg")) { g = h("span", { class: "wg" }); e.replaceChild(g, last); g.append(last); }
    g.append(h("span", { class: "pu" }, z)); return;
  }
  if (/[A-Za-zÀ-ỹ]{2,}/.test(z)) { e.append(h("span", { class: "vt" }, z)); return; }
  e.append(h("span", { class: "pu" }, z));
}
const viOf = (rb) => (L.vi || {})[zhOf(rb).replace(/^[A-Z]：/, "").replace(/^\(\d\)/, "").replace(/^[问答]：/, "")] || "";

/* dòng có chỗ trống */
function GapLine(line, o = {}) {
  const wrap = h("span", { class: "rb gl" }); const blanks = [];
  const rb = line.ruby || [], gaps = (line.gaps || []).slice().sort((a, b) => a.at - b.at);
  let gi = 0;
  const putBlank = (g) => {
    const w = zhOf(g.ans).length;
    const b = h("span", { class: "blank", style: { minWidth: Math.max(2, w * 1.05) + "em" }, tabindex: 0 }); b.dataset.ans = zhOf(g.ans);
    b.append(RB(g.ans, { keep: true })); b.onclick = (e) => { e.stopPropagation(); if (o.onBlank) o.onBlank(b, line); else open(b); };
    blanks.push(b); wrap.append(b);
  };
  const open = (b) => { if (!b.classList.contains("open")) { b.classList.add("open"); sfx("pop"); } };
  for (let i = 0; i <= rb.length; i++) {
    while (gi < gaps.length && gaps[gi].at === i) putBlank(gaps[gi++]);
    if (i < rb.length) { const [z, p] = rb[i]; if (CJK.test(z)) wrap.append(...W(z, p)); else glue(wrap, z); }
  }
  wrap.blanks = blanks; wrap.revealAll = () => blanks.forEach(open); wrap.reset = () => blanks.forEach(b => b.classList.remove("open", "good", "bad"));
  wrap.full = () => { let s = ""; let g = 0; for (let i = 0; i <= rb.length; i++) { while (g < gaps.length && gaps[g].at === i) s += zhOf(gaps[g++].ans); if (i < rb.length) s += rb[i][0]; } return s; };
  return wrap;
}

/* ---------- khung trang ---------- */
const secOf = (s) => SEC[Math.min(NSEC - 1, Math.max(0, s.sec | 0))];
function head(s, zh, vi, glyph, sub, extra) {
  return h("div", { class: "hd" }, h("span", { class: "tag" }, h("b", null, glyph), secOf(s).n), h("h2", null, h("span", { class: "zh" }, zh), h("span", { class: "vi" }, vi || "")), extra);
}
const hdZh = (s) => zhOf(s.head).replace(/^[^：]*：/, "");
const hdTitle = (s) => zhOf(s.head);
const hdFull = (s) => { const p = hdTitle(s).split("："); return p[0] + (p[1] ? "：" + p.slice(1).join("：") : ""); };
function bar(...b) { return h("div", { class: "bar" }, b); }
function btn(label, fn, cls = "", icon) { const b = h("button", { class: "btn " + cls, html: (icon ? ICON[icon] : "") }); b.append(label); b.onclick = (e) => { e.stopPropagation(); fn(b, e); }; return b; }
const img = (src, cls = "", st) => { if (!src) return null; const e = h("div", { class: "pic " + cls, style: st }, h("img", { src, alt: "", draggable: "false" })); e.style.setProperty("--u", "url('" + new URL(src, document.baseURI).href + "')"); return e; };
const imgBox = (src, cls) => { const e = h("div", { class: cls }, h("img", { src, alt: "" })); e.style.setProperty("--u", "url('" + new URL(src, document.baseURI).href + "')"); return e; };
/* avatar sticker cho nhân vật */
const AVC = ["#e8567a", "#2e9e7f", "#7a5cb8", "#d4891c", "#3f8fd0", "#e07a3a"].map(c => window.TM ? TM(c) : c);
function Avatar(name, ci) {
  let hs = 7; for (const ch of name) hs = (hs * 31 + ch.codePointAt(0)) >>> 0;
  const skin = ["#ffdcc0", "#f6c9a1", "#eab88c"][hs % 3];
  let hair = ["#3b2a22", "#5a3a28", "#27272f", "#7a4a2a"][(hs >> 2) % 4], style = (hs >> 4) % 4, glasses = (hs >> 7) % 3 === 0, mus = false;
  if (/爷/.test(name)) { hair = "#cfcfd6"; style = 0; glasses = true; mus = true; }
  else if (/奶/.test(name)) { hair = "#cfcfd6"; style = 2; glasses = true; }
  else if (/妈/.test(name)) { style = 2; glasses = false; }
  else if (/爸/.test(name)) { style = 0; mus = true; }
  else if (/老师/.test(name)) { glasses = true; }
  const bg = AVC[ci % 6], cloth = ["#fff4cf", "#d8f3e8", "#e8e0fb", "#ffe1e8", "#d9ecff", "#ffe4d0"][(ci + 2) % 6];
  const back = style === 1 ? `<path d="M15 34c0-14 7-21 17-21s17 7 17 21v17H15z" fill="${hair}"/>` : style === 3 ? `<path d="M17 30c0-12 6-17 15-17s15 5 15 17" fill="${hair}"/><path d="M46 24c9 3 8 16 3 24-2-8-3-14-3-24z" fill="${hair}"/>` : style === 2 ? `<circle cx="32" cy="12" r="7" fill="${hair}"/>` : "";
  const front = `<path d="M17 32c-1-12 6-19 15-19s16 7 15 19c-4-6-9-9-15-9s-11 3-15 9z" fill="${hair}"/>`;
  const gl = glasses ? `<g fill="none" stroke="#5b4348" stroke-width="1.6"><circle cx="25.5" cy="36" r="4.6"/><circle cx="38.5" cy="36" r="4.6"/><path d="M30 36h4"/></g>` : "";
  const mu = mus ? `<path d="M26 44q6-3 12 0q-6 3-12 0z" fill="${hair}"/>` : "";
  const svg = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="30" fill="${bg}"/><path d="M8 62c2-12 12-16 24-16s22 4 24 16z" fill="${cloth}"/>${back}<rect x="28" y="42" width="8" height="8" fill="${skin}"/><circle cx="32" cy="35" r="15" fill="${skin}"/>${front}<circle cx="25.5" cy="36" r="2" fill="#3a2a2a"/><circle cx="38.5" cy="36" r="2" fill="#3a2a2a"/><circle cx="22" cy="41" r="2.6" fill="#ff9aa6" opacity=".6"/><circle cx="42" cy="41" r="2.6" fill="#ff9aa6" opacity=".6"/>${gl}${mu}<path d="M28 43q4 4 8 0" fill="none" stroke="#a04a4a" stroke-width="1.8" stroke-linecap="round"/><circle cx="32" cy="32" r="30" fill="none" stroke="#fff" stroke-width="3"/></svg>`;
  return h("span", { class: "avs", html: svg });
}
/* mặt nạ che đáp án */
const veil = (node, onopen) => { const v = h("div", { class: "veil hide" }, node); v.onclick = (e) => { e.stopPropagation(); if (v.classList.contains("hide")) { v.classList.remove("hide"); sfx("ok"); onopen && onopen(); } }; return v; };
const PH = (rb) => zhOf(rb).replace(/[…\s]/g, "") === "";   // chỉ là "……"

/* ---------- các loại trang ---------- */
const R = {};
let R_root = document;

R.cover = (s) => {
  const p = h("div", { class: "cover" });
  const big = h("div", { class: "big" }, h("div", { class: "no" }, h("div", { style: { fontSize: "40px" } }, RB(s.noRuby, { keep: true }))), h("h1", { class: "zhfont" }, RB(s.title, { keep: true })), h("div", { class: "pyl" }, s.pinyin), h("div", { class: "vil" }, s.vi),
    btn("Bắt đầu học", () => go(cur + 1), "go", "play"));
  p.append(big, h("div", { class: "art" }, s.art ? h("img", { src: s.art, alt: "" }) : null));
  big.querySelector("h1").style.fontSize = Math.min(84, Math.floor(740 / ([...zhOf(s.title)].length * 1.1))) + "px"; big.querySelector("h1 .rb").style.fontSize = "1em";
  return p;
};
R.toc = (s) => {
  const items = [["01", "课程导入", "Khởi động", "Mục tiêu · khởi động"], ["02", "生词学习", "Từ mới", "Từ mới · hình ảnh · ví dụ"], ["03", "课文精读", "Bài khoá", "Nghe · đọc · kể lại"], ["04", "语法解析", "Ngữ pháp", "Ba điểm ngữ pháp"], ["05", "综合运用", "Vận dụng", "Luyện tập · hoạt động"], ["06", "复习巩固", "Ôn tập", "5 bài tập, trò chơi"]];
  const tint = [TM_("#ffe1e8"), TM_("#d8f3e8"), TM_("#e8e0fb"), TM_("#fff0c2"), TM_("#d9ecff"), TM_("#dff2ee")];
  const g = h("div", { class: "toc" });
  items.forEach((it, i) => {
    const idx = S.findIndex(x => x.type === "section" && x.k === i);
    const imSrc = s.imgs && s.imgs[i] ? s.imgs[i] : (() => { const e = S.find(x => x.type === "end"); return i === 5 && e && e.art ? e.art : null; })();
    const im = imSrc ? imgBox(imSrc, "im") : h("div", { class: "im" }, (() => { const e = S.find(x => x.type === "end"); return e && e.art ? h("img", { src: e.art, alt: "" }) : h("div", { class: "bigzh", style: { color: SEC[i].c } }, "复习"); })());
    const b = h("button", { class: "it", style: { background: `linear-gradient(180deg,#fff,${tint[i]})` } },
      h("span", { class: "n", style: { color: SEC[i].c } }, it[0]), im, h("b", { style: { color: SEC[i].c } }, it[1]), h("small", null, it[2]), h("span", null, it[3]));
    b.onclick = () => go(idx >= 0 ? idx : cur + 1); g.append(b);
  });
  return h("div", null, head(s, "课程导览", " Nội dung bài học", "课", "Bấm vào từng phần để đi tới đó"), g);
};
R.section = (s) => {
  const c = SEC[s.k] || SEC[0];
  const e = h("div", { class: "section", style: { "--sec": c.c, "--sec2": c.c2 } }, h("div", { class: "bg" }),
    h("div", { class: "num" }, s.no), s.img ? h("div", { class: "simg" }, h("img", { src: s.img })) : null, h("div", { class: "in" + (s.img ? "" : " mid") }, h("h1", null, s.zh), h("h3", null, s.vi), btn("Vào học", () => go(cur + 1), "go", "play")));
  [[60, 90, 70], [1340, 80, 46], [120, 480, 54], [1300, 470, 80]].forEach(([x, y, r], i) => e.append(h("span", { class: "deco d" + i, style: { left: x + "px", top: y + "px", width: r + "px", height: r + "px" } })));
  return e;
};
R.goals = (s) => {
  const list = h("div", { class: "gl" });
  s.goals.forEach((g, i) => { const row = h("div", { class: "g " + PAL[i] }, h("span", { class: "n " + DK[i] }, i + 1), h("div", null, h("div", { class: "t zhfont" }, RB(g.zh)), h("span", { class: "vi" }, g.vi))); list.append(row); });
  return h("div", null, head(s, "本课学习目标", " Mục tiêu bài học", "标", "Sau bài học, em có thể…"), h("div", { class: "goals" }, img(s.img, ""), list));
};
R["warm-match"] = (s) => {
  if (!s.bank.length && !s.items.some(it => it.ans)) {
    const grid = h("div", { class: "grid disc", style: { gridTemplateColumns: "repeat(" + (s.items.length <= 4 ? s.items.length : 3) + ",1fr)" } }, s.items.map((it, i) => h("div", { class: "tile " + PAL[i % 6] }, h("span", { class: "L" }, String(i + 1)), imgBox(it.img, "im"))));
    return h("div", null, head(s, hdZh(s), " " + s.sub, "热", "Làm việc theo cặp: nhìn tranh và nói"), h("div", { class: "wm" }, grid));
  }
  let sel = null, got = 0; const tot = s.items.length; const chips = [];
  const bank = h("div", { class: "bank" });
  const stat = h("span", { class: "cnt" }, "0/" + tot);
  s.bank.forEach((w, i) => { const c = h("button", { class: "chipw " + PAL[i % 6] }, RB(w)); c.dataset.z = zhOf(w); c.querySelector(".rb").style.fontSize = "1em"; c.onclick = () => { if (c.classList.contains("used")) return; chips.forEach(x => x.classList.remove("sel")); sel = c; c.classList.add("sel"); sfx("pop"); playFile(audioOf(c.dataset.z)); }; chips.push(c); bank.append(c); });
  const grid = h("div", { class: "grid", style: { gridTemplateColumns: "repeat(" + (tot <= 4 ? tot : tot === 6 ? 6 : 3) + ",1fr)" } }); const tiles = [];
  s.items.forEach((it, i) => {
    const slot = h("div", { class: "slot" }, "？");
    const t = h("div", { class: "tile" }, h("span", { class: "L" }, it.letter), imgBox(it.img, "im"), slot); t.dataset.z = zhOf(it.ans);
    t.onclick = () => {
      if (t.classList.contains("good")) return;
      if (!sel) { toast("Chọn một từ ở phía trên trước nhé"); return; }
      if (sel.dataset.z === t.dataset.z) { slot.innerHTML = ""; slot.append(RB(it.ans, { keep: true })); slot.firstChild.style.fontSize = "1em"; t.classList.add("good"); sel.classList.add("used"); sel.classList.remove("sel"); sel = null; got++; stat.textContent = got + "/" + tot; sfx("ok"); addStar(t); playFile(audioOf(t.dataset.z)); if (got === tot) { confetti(); sfx("win"); } }
      else { t.classList.remove("bad"); void t.offsetWidth; t.classList.add("bad"); sfx("no"); }
    };
    tiles.push(t); grid.append(t);
  });
  const rev = btn("Hiện đáp án", () => { tiles.forEach(t => { if (!t.classList.contains("good")) { const it = s.items[tiles.indexOf(t)]; const sl = t.querySelector(".slot"); sl.innerHTML = ""; sl.append(RB(it.ans, { keep: true })); sl.firstChild.style.fontSize = "1em"; t.classList.add("good"); } }); chips.forEach(c => c.classList.add("used")); }, "alt", "eye");
  const rs = btn("Làm lại", () => go(cur, true), "alt", "redo");
  return h("div", null, head(s, hdZh(s), " Nhìn tranh, chọn từ rồi đọc to", "热", null, h("div", { style: { marginLeft: "auto" }, class: "bar" }, stat, rev, rs)), h("div", { class: "wm" }, bank, grid));
};
R["warm-label"] = (s) => {
  let sel = null, got = 0; const tot = s.marks.length; const chips = []; const spots = [];
  const bank = h("div", { class: "bank" }); const stat = h("span", { class: "cnt" }, "0/" + tot);
  s.bank.forEach((w, i) => { const c = h("button", { class: "chipw " + PAL[i % 6] }, RB(w)); c.dataset.z = zhOf(w); c.querySelector(".rb").style.fontSize = "1em"; c.onclick = () => { if (c.classList.contains("used")) return; chips.forEach(x => x.classList.remove("sel")); sel = c; c.classList.add("sel"); sfx("pop"); playFile(audioOf(c.dataset.z)); }; chips.push(c); bank.append(c); });
  const pic = h("div", { class: "lbpic", style: { aspectRatio: String(s.ratio) } }, h("img", { src: s.img, alt: "" }));
  s.marks.forEach((m, i) => {
    const sp = h("button", { class: "lbspot", style: { left: (m.x * 100) + "%", top: (m.y * 100) + "%" } }, "？"); sp.dataset.z = zhOf(m.ans);
    sp.onclick = () => {
      if (sp.classList.contains("good")) return;
      if (!sel) { toast("Chọn một từ ở phía trên trước nhé"); return; }
      if (sel.dataset.z === sp.dataset.z) { sp.innerHTML = ""; sp.append(RB(m.ans, { keep: true })); sp.firstChild.style.fontSize = "1em"; sp.classList.add("good"); sel.classList.add("used"); sel.classList.remove("sel"); sel = null; got++; stat.textContent = got + "/" + tot; sfx("ok"); if (got === tot) { confetti(); addStar(1); } }
      else { sp.classList.remove("bad"); void sp.offsetWidth; sp.classList.add("bad"); sfx("no"); }
    };
    spots.push(sp); pic.append(sp);
  });
  const rev = btn("Hiện đáp án", () => { spots.forEach((sp, i) => { if (!sp.classList.contains("good")) { sp.innerHTML = ""; sp.append(RB(s.marks[i].ans, { keep: true })); sp.firstChild.style.fontSize = "1em"; sp.classList.add("good"); } }); chips.forEach(c => c.classList.add("used")); }, "alt", "eye");
  const rs = btn("Làm lại", () => go(cur, true), "alt", "redo");
  return h("div", null, head(s, hdZh(s), " " + s.sub, "热", null, h("div", { style: { marginLeft: "auto" }, class: "bar" }, stat, rev, rs)), h("div", { class: "wm" }, bank, h("div", { class: "lbwrap" }, pic)));
};
R["warm-survey"] = (s) => {
  const rows = h("div", { class: "sv" });
  if (!s.rows.length && s.items && s.items.length) {
    const g = h("div", { class: "dirs" });
    s.items.forEach((it, i) => { const a = it.ans ? veil(RB(it.ans), null) : h("span"); g.append(h("div", { class: "dc " + PAL[i % 6] }, h("span", { class: "n", style: { color: DKC[i % 6] } }, it.n), img(it.img, ""), a)); });
    return h("div", null, head(s, hdZh(s), " " + s.sub, "热", "Bấm vào khung mờ để xem đáp án"), g);
  }
  if (s.rows.length && s.rows[0].cue) {
    s.rows.forEach((r, i) => {
      const ans = r.ans ? veil(RB(r.ans), null) : h("span");
      rows.append(h("div", { class: "row2 " + PAL[i * 2 % 6] }, h("div", { class: "cue2 zhfont" }, RB(r.cue)),
        h("div", { class: "opt zhfont" }, RB(r.a)), h("span", { class: "or" }, "或"), h("div", { class: "opt zhfont" }, RB(r.b)), h("div", { class: "ans2" }, h("small", null, "Mẫu"), ans)));
    });
    return h("div", null, head(s, hdZh(s), " " + s.sub, "热", "Bấm vào khung mờ để xem câu trả lời mẫu"), rows);
  }
  s.rows.forEach((r, i) => {
    const ans = veil(h("span", { class: "zhfont" }, RB(r.a)), null); ans.classList.add("a");
    ans.firstChild.firstChild.style.fontSize = "1em";
    rows.append(h("div", { class: "row " + PAL[i * 2 % 6] }, img(r.img, ""), h("div", { class: "q zhfont" }, RB(r.q)), ans));
  });
  return h("div", null, head(s, hdZh(s), " " + s.sub, "热", "Bấm vào khung mờ để xem câu trả lời mẫu"), rows);
};
/* câu Trung kèm nghĩa: mờ → bấm để hiện; chế độ luyện dịch thì ngược lại */
function TL(zhEl, ruby) {
  const vi = viOf(ruby); const d = h("div", { class: "tl" }, h("div", { class: "zhx" }, zhEl), vi ? h("div", { class: "vtr" }, vi) : null);
  if (vi) d.onclick = (e) => { e.stopPropagation(); d.classList.toggle(d.closest(".luyen") ? "zon" : "von"); sfx("pop"); };
  return d;
}
function tlTools(root) {
  const reset = () => $$(".tl", root).forEach(x => x.classList.remove("von", "zon"));
  const a = btn("Hiện nghĩa", () => { const on = !root.classList.contains("vi-all"); reset(); root.classList.remove("luyen"); b.classList.remove("on"); root.classList.toggle("vi-all", on); a.classList.toggle("on", on); }, "alt", "eye");
  const b = btn("Luyện dịch Việt → Trung", () => { const on = !root.classList.contains("luyen"); reset(); root.classList.remove("vi-all"); a.classList.remove("on"); root.classList.toggle("luyen", on); b.classList.toggle("on", on); }, "alt");
  return h("div", { class: "tltools" }, a, b);
}
R.word = (s) => {
  const ci = (s.idx - 1) % 6; const n = [...s.zh].length;
  const hz = h("div", { class: "hz1 l" + Math.min(n, 4) }, s.zh);
  const main = h("div", { class: "main " + PAL[ci], style: { "--sec": DKC[ci] } },
    h("span", { class: "cnt" }, "Từ mới " + s.idx + "/" + s.total),
    h("div", { class: "py1", style: { color: DKC[ci] } }, s.py), hz, s.pos ? h("div", { class: "pos" }, s.pos) : null, h("div", { class: "mean" }, s.mean),
    h("div", { class: "gifs" }, (s.gifs || []).map(g => h("img", { src: g, alt: "nét bút", title: "Nét bút" }))));
  hear(main, s.zh); if (audioOf(s.zh)) main.append(h("div", { class: "hearhint" }, "Bấm vào thẻ để nghe"));
  const rel = h("div", { class: "rel" }, s.rel.map((r, i) => { const d = h("div", { class: "r " + PAL[(ci + i + 1) % 6] }, RB(r.ruby), h("small", null, r.vi)); d.querySelector(".rb").style.color = DKC[(ci + i + 1) % 6]; return d; }));
  const mid = h("div", { class: "mid" }, img(s.img, ""), (s.rel && s.rel.length) ? h("div", null, h("div", { class: "lbl", style: { color: DKC[ci], marginBottom: "8px" } }, "Từ vựng liên quan"), rel) : null);
  const cmx = Math.max(0, ...s.coll.map(c => zhOf(c).length));
  const coll = h("div", { class: "coll" + (cmx > 18 ? " vl" : cmx > 11 ? " lg" : "") }, s.coll.map((c, i) => h("div", { class: "it" }, TL(RB(c), c))));
  const right = h("div", { class: "right" }, h("div", { class: "lbl", style: { color: DKC[ci] } }, (s.rel && s.rel.length) ? "Cụm từ thường gặp" : "Câu ví dụ · 例句"), coll);
  const root = h("div", { class: "word", style: { "--sec": DKC[ci] } }, main, mid, right); right.insertBefore(tlTools(root), coll);
  return root;
};
R.example = (s) => {
  const ci = (s.idx - 1) % 6; const sec = { "--sec": DKC[ci] };
  const left = h("div", { class: "left" }, img(s.img, ""), h("div", { class: "wd" }, h("div", { class: "zh", style: { color: DKC[ci] } }, s.zh), h("div", null, h("small", null, "Từ mới " + s.idx + "/" + s.total), h("span", { class: "ptxt" }, (L.wordPy || {})[s.zh] || ""))));
  const ss = h("div", { class: "ss" });
  s.sents.forEach((r, i) => {
    const row = h("div", { class: "s " + PAL[(ci + i) % 6] }, h("span", { class: "n", style: { color: DKC[(ci + i) % 6] } }, i + 1), h("div", { style: { flex: 1 } }, TL(RB(r), r)));
    ss.append(row);
  });
  const ans = veil(RB(s.a));
  const qa = h("div", { class: "qa" }, h("div", { class: "card c4" }, h("div", { class: "lbl", style: { color: TM_("#b86f10") } }, "Tình huống"), h("div", { class: "sit" }, s.situation)),
    h("div", { class: "card white" }, h("div", { class: "lbl", style: { color: DKC[ci] } }, "Hỏi – đáp"), h("div", { class: "qline" }, RB(s.q)), ans));
  const mx = Math.max(...s.sents.map(r => zhOf(r).length), zhOf(s.q).length);
  const wrap = h("div", { class: "ex" + (mx > 20 ? " vlong" : mx > 12 ? " long" : ""), style: sec }, left, h("div", { class: "right" }, ss, qa));
  return h("div", { style: sec }, head(s, "例句：" + s.zh, " Câu ví dụ", "例", null, tlTools(wrap)), wrap);
};
R.culture = (s) => {
  const its = h("div", { class: "its" }); s.items.forEach((r, i) => its.append(h("div", { class: "card " + PAL[i % 6] }, RB(r))));
  return h("div", null, head(s, hdZh(s), " " + s.sub, "文", "Văn hoá"), h("div", { class: "cu" }, img(s.img, ""), its));
};
/* trình phát: tua, tạm dừng, tốc độ */
function Player(src, sec) {
  const a = new Audio(src); a.volume = VOL;
  const btnP = h("button", { class: "spk", html: ICON.play, "aria-label": "Phát / tạm dừng", title: "Phát / tạm dừng" });
  const seek = h("input", { type: "range", class: "seek", min: 0, max: 1000, value: 0, "aria-label": "Tua" }); const tm = h("span", { class: "tm" }, "0:00 / 0:00");
  const fmt = (t) => { t = Math.max(0, t | 0); return (t / 60 | 0) + ":" + String(t % 60).padStart(2, "0"); };
  btnP.onclick = () => { if (a.paused) { stopAudio(); curPlayers.forEach(x => x !== a && x.pause()); a.play(); } else a.pause(); };
  a.onplay = () => { btnP.innerHTML = ICON.pause; btnP.classList.add("on"); }; a.onpause = () => { btnP.innerHTML = ICON.play; btnP.classList.remove("on"); };
  a.onended = () => { btnP.innerHTML = ICON.play; btnP.classList.remove("on"); };
  a.ontimeupdate = () => { if (a.duration && !seek.dragging) seek.value = a.currentTime / a.duration * 1000; tm.textContent = fmt(a.currentTime) + " / " + fmt(a.duration || 0); };
  a.onloadedmetadata = a.ontimeupdate;
  seek.onpointerdown = () => seek.dragging = true; seek.onpointerup = () => seek.dragging = false;
  seek.oninput = () => { if (a.duration) a.currentTime = seek.value / 1000 * a.duration; };
  const back = h("button", { class: "rate ic", html: ICON.back5 + "5s", title: "Lùi 5 giây" }); back.onclick = () => a.currentTime = Math.max(0, a.currentTime - 5);
  const p = h("div", { class: "player", style: { "--sec": sec } }, btnP, back, seek, tm);
  p.audio = a; curPlayers.push(a); return p;
}
R.listen = (s) => {
  const sec = secOf(s).c; const qs = h("div", { class: "qs" }); let done = 0; const tot = s.qs.length;
  s.qs.forEach((q, i) => {
    const box = h("div", { class: "q " + PAL[i * 2 % 6] }); box.append(h("div", { class: "qt zhfont" }, h("span", { class: "qn " + DK[i * 2 % 6] }, i + 1), RB(q.q)));
    const holder = h("div", { class: q.tf ? "tf" : "" }); let answered = false;
    q.opts.forEach(o => {
      const b = h("button", { class: "opt zhfont" }, h("span", { class: "k" }, o.k.length === 1 && /[A-D]/.test(o.k) ? o.k : "✓"), o.ruby.length ? RB(o.ruby) : (o.k.length > 1 || !/[A-D]/.test(o.k) ? o.k : ""));
      if (q.tf) { b.firstChild.remove(); b.textContent = o.k; b.prepend(h("span", { style: { marginRight: "10px" } }, o.k === "对" ? "✓" : "✗")); }
      b.onclick = (e) => { e.stopPropagation(); if (answered) return; if (o.k === q.ans) { answered = true; b.classList.add("good"); sfx("ok"); addStar(b); done++; if (box.querySelector(".why")) box.querySelector(".why").classList.add("show"); if (done === tot) confetti(40); } else { b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad"); sfx("no"); } };
      holder.append(b);
    });
    box.append(holder); if (q.why) box.append(h("div", { class: "why" }, h("b", null, "Giải thích: "), RB(q.why)));
    qs.append(box);
  });
  const qas = h("div", { class: "qas" });
  (s.qa || []).forEach((q, i) => {
    const a = q.a ? veil(RB(q.a)) : null;
    qas.append(h("div", { class: "card " + PAL[(i * 2 + 3) % 6] }, h("div", { class: "lbl", style: { color: DKC[(i * 2 + 3) % 6] } }, "Trả lời câu hỏi " + (i + 1)), h("div", { class: "qline" }, RB(q.q.map((w, j) => j === 0 ? [w[0].replace(/^\(\d\)/, ""), w[1]] : w))), a));
  });
  const player = s.audio ? Player(s.audio, sec) : null;
  return h("div", null, head(s, hdFull(s), " " + s.sub, "听", null), h("div", { class: "ls" }, player, qs, qas));
};
/* bài khoá: hội thoại / đoạn văn — gọn trong một trang */
R.read = (s) => {
  const sec = secOf(s).c; const names = []; (s.lines || []).forEach(l => { const n = zhOf(l.who); if (!names.includes(n)) names.push(n); });
  const col = (n) => AVC[names.indexOf(n) % 6];
  const chat = h("div", { class: "chat" + (s.paras && s.paras.length ? " para" : "") });
  (s.lines || []).forEach((l, i) => {
    const n = zhOf(l.who); const ci = names.indexOf(n); const side = ci % 2 ? "r" : "";
    const vi = viOf(l.ruby); const key = zhOf(l.ruby); const f = audioOf(key);
    const bd = h("div", { class: "bd " + PAL[ci % 6] }, h("div", { class: "txt" }, RB(l.ruby)), vi ? h("div", { class: "tr" }, vi) : null);
    const b = h("div", { class: "bub " + side }, h("div", { class: "av" }, (s.avatars && s.avatars[n]) ? h("span", { class: "avs" }, h("img", { src: s.avatars[n], alt: n })) : Avatar(n, ci), h("small", null, n)), bd); b.dataset.who = n;
    bd.onclick = () => { if (b.classList.contains("mute")) { b.classList.add("peek"); sfx("pop"); return; } if (f) { stopAudio(); playFile(f, b); } };
    if (f) { bd.classList.add("hear"); b.addEventListener("click", (e) => { if (!e.target.closest(".bd")) bd.click(); }); } chat.append(b);
  });
  (s.paras || []).forEach((r, i) => { const vi = viOf(r); const f = audioOf(zhOf(r)); const bd = h("div", { class: "bd " + PAL[i % 6] + (f ? " hear" : ""), style: { maxWidth: "100%" } }, h("div", { class: "txt" }, RB(r)), vi ? h("div", { class: "tr" }, vi) : null); const bb = h("div", { class: "bub" }, bd); bd.onclick = () => { if (f) { stopAudio(); playFile(f, bb); } }; chat.append(bb); });
  const roles = names.length > 1 ? names.map((n, k) => { const b = btn(n, () => { const on = !b.classList.contains("on"); b.classList.toggle("on", on); $$(".bub", chat).filter(x => x.dataset.who === n).forEach(x => { x.classList.toggle("mute", on); x.classList.remove("peek"); }); }, "alt role"); b.style.setProperty("--rc", AVC[k % 6]); return b; }) : [];
  const tools = h("div", { class: "rtools" },
    btn("Nghĩa", (b) => { const on = !chat.classList.contains("vi-all"); chat.classList.toggle("vi-all", on); b.classList.toggle("on", on); }, "alt", "eye"),
    roles.length ? h("span", { class: "lbl rl" }, "Đóng vai · 扮演角色 — bấm tên vai để che lời:") : null, ...roles);
  const player = s.audio ? Player(s.audio, sec) : null;
  const col2 = h("div", { class: "rcol" }, player, tools, chat);
  const rd = h("div", { class: "rd" + (s.img ? "" : " noimg") }, s.img ? h("div", { class: "side" }, img(s.img, "")) : null, col2);
  return h("div", null, head(s, hdFull(s), "", "读", null), rd);
};
R.retell = (s) => {
  const lines = s.lines.map(l => GapLine(l, {})); const total = lines.reduce((a, l) => a + l.blanks.length, 0); const cnt = h("span", { class: "cnt" }, "Đã mở 0/" + total);
  const upd = () => { cnt.textContent = "Đã mở " + lines.reduce((a, l) => a + l.blanks.filter(b => b.classList.contains("open")).length, 0) + "/" + total; if (total && lines.every(l => l.blanks.every(b => b.classList.contains("open")))) { confetti(40); sfx("win"); } };
  lines.forEach(l => l.blanks.forEach(b => { const o = b.onclick; b.onclick = (e) => { o(e); upd(); }; }));
  const para = h("div", { class: "para" }, lines.map(l => h("span", { class: "sen" }, l, " ")));
  const bank = s.bank && s.bank.length ? h("div", { class: "kbank" }, h("span", { class: "lbl" }, "Từ cần dùng · 提示词"), s.bank.map((w, i) => h("span", { class: "kc " + PAL[i % 6] }, RB(w)))) : null;
  const meta = h("div", { class: "meta" }, btn("Hiện tất cả", () => { lines.forEach(l => l.revealAll()); upd(); sfx("ok"); }, "", "eye"), btn("Làm lại", () => { lines.forEach(l => l.reset()); upd(); }, "alt", "redo"), cnt);
  const body = h("div", { class: "body" }, bank, para, meta);
  const nch = s.lines.reduce((a, l) => a + (l.ruby || []).reduce((b, t) => b + [...t[0]].length, 0) + (l.gaps || []).reduce((b, g) => b + zhOf(g.ans).length * 1.6, 0), 0);
  para.style.fontSize = (nch <= 70 ? 46 : nch <= 100 ? 42 : nch <= 140 ? 38 : nch <= 180 ? 34 : 30) + "px";
  const rootEl = h("div", { "data-fit": "skip" }, head(s, hdFull(s), " " + (s.sub || "Kể lại bài khoá"), "说", null), h("div", { class: "rt" }, img(s.img, ""), body));
  return rootEl;
};
R.rewrite = (s) => {
  const g = h("div", { class: "rw" }); const veils = [];
  s.items.forEach((it, i) => {
    const pre = it.base.length && /^[。！？]$/.test(it.base[it.base.length - 1][0]) ? it.base.slice(0, -1) : it.base;
    const end = it.base.length && /^[。！？]$/.test(it.base[it.base.length - 1][0]) ? [it.base[it.base.length - 1]] : [];
    const v = veil(RB(it.ans)); veils.push(v);
    g.append(h("div", { class: "rc " + PAL[i % 6], style: { "--sec": DKC[i % 6] } }, h("span", { class: "n", style: { color: DKC[i % 6] } }, it.n), img(it.img, ""),
      h("div", { class: "ro" }, h("span", { class: "lab" }, "原句"), RB(it.orig)), h("div", { class: "rarr" }, "↓ 用“多”改写"),
      h("div", { class: "rn zhfont" }, RB(pre), v, RB(end))));
  });
  const tot = btn("Hiện tất cả đáp án", () => veils.forEach(v => v.classList.remove("hide")), "alt", "eye");
  return h("div", null, head(s, hdFull(s), " " + s.sub, "练", null, tot), g);
};
R.tip = (s) => {
  const wrap = h("div", { class: "tipw" });
  wrap.append(h("div", { class: "tipr" }, h("span", { class: "bulb" }, "💡"), h("div", { class: "rule" }, TL(RB(s.zh), s.zh))));
  const g = h("div", { class: "tipg" });
  s.ex.forEach((e, i) => g.append(h("div", { class: "tipe " + PAL[(i * 2 + 1) % 6] }, h("span", { class: "n", style: { color: DKC[(i * 2 + 1) % 6] } }, i + 1), h("div", { class: "z" }, RB(e.zh)), h("div", { class: "v" }, e.vi))));
  wrap.append(g);
  return h("div", null, head(s, hdFull(s), " " + s.sub, "语", null), wrap);
};
R.grammar = (s) => {
  if (s.left && s.left.length) {
    const f = h("div", { class: "formula" });
    s.formula.forEach((c, i) => { const z = zhOf(c); if (z === "+") { f.append(h("span", { class: "plus" }, "+")); return; } f.append(h("div", { class: "fc " + PAL[(i >> 1) % 6], style: { color: DKC[(i >> 1) % 6] } }, RB(c))); });
    const left = h("div", { class: "gl2" }, h("div", { class: "lbl" }, "例句"), s.left.map((r, i) => h("div", { class: "e " + PAL[(i * 2 + 1) % 6] }, h("span", { class: "n", style: { color: DKC[(i * 2 + 1) % 6] } }, i + 1), img(r.img, ""), h("div", { class: "zhfont" }, TL(RB(r.ruby), r.ruby)))));
    const right = h("div", { class: "gr2" }, h("div", { class: "lbl" }, RB(s.rtitle)), s.right.map((r, i) => h("div", { class: "q " + PAL[(i * 2) % 6] }, h("span", { class: "n", style: { color: DKC[(i * 2) % 6] } }, r.n), h("div", { class: "zhfont" }, RB(r.q), h("div", { class: "arr" }, "→"), veil(RB(r.a))))));
    const g2 = h("div", { class: "gm2" }, f, h("div", { class: "cols" }, left, right));
    return h("div", null, head(s, hdFull(s), " " + s.sub, "语", null, tlTools(g2)), g2);
  }
  const f = h("div", { class: "formula" });
  s.formula.forEach((c, i) => { const z = zhOf(c); if (z === "+" || (c.length === 1 && c[0][0] === "+")) { f.append(h("span", { class: "plus" }, "+")); return; } if (z === "？" || z === "?") { f.append(h("span", { class: "fc " + PAL[i % 6], style: { color: DKC[i % 6] } }, "？")); return; } const hasZh = CJK.test(z); f.append(h("div", { class: "fc " + PAL[(i >> 1) % 6], style: { color: DKC[(i >> 1) % 6] } }, hasZh ? RB(c) : z, (s.formulaVi && s.formulaVi[i]) ? h("small", null, s.formulaVi[i]) : null)); });
  const ex = h("div", { class: "exs" }); s.ex.forEach((r, i) => { const e = h("div", { class: "e " + PAL[(i * 2 + 1) % 6] }, h("span", { class: "n", style: { color: DKC[(i * 2 + 1) % 6] } }, i + 1), h("div", { style: { flex: 1 } }, TL(RB(r), r))); ex.append(e); });
  if (s.rows && s.rows.length) {
    const tb = h("div", { class: "gtab" });
    s.rows.forEach((r, i) => { const e = h("div", { class: "gr " + PAL[(i * 2 + 1) % 6], style: { "--sec": DKC[(i * 2 + 1) % 6] } }, h("b", { class: "lab" }, r.label), h("div", { class: "fm zhfont" }, RB(r.f)), h("div", { class: "eg zhfont" }, TL(RB(r.e), r.e))); tb.append(e); });
    const w2 = h("div", { class: "gm tab" }, h("div", { class: "ftop" }, f, s.desc ? h("div", { class: "desc" }, s.desc) : null), tb);
    return h("div", null, head(s, hdFull(s), " " + s.sub, "语", null, tlTools(w2)), w2);
  }
  const wrap = h("div", { class: "gm" }, h("div", null, f, h("div", { class: "desc" }, s.desc), ex), img(s.img, ""));
  return h("div", null, head(s, hdFull(s), " " + s.sub, "语", null, tlTools(wrap)), wrap);
};
const roleOf = (it, j) => { const l = it.lines[j]; if (l.who) return l.who; return it.lines.length > 1 && !it.lines.some(x => x.who) ? "AB"[j % 2] : null; };
const rbadge = (w) => w ? h("b", { class: "wb " + (w === "B" ? "rb2" : "ra") }, w) : null;
const noArrow = (l) => { if (l.ruby && l.ruby.length && /^\s*→\s*$/.test(l.ruby[0][0]) && !(l.gaps || []).length) return l; const r = (l.ruby || []).slice(); if (r.length && /^\s*→\s*$/.test(r[0][0])) { r.shift(); return Object.assign({}, l, { ruby: r, gaps: (l.gaps || []).map(g => Object.assign({}, g, { at: Math.max(0, g.at - 1) })) }); } return l; };
R.practice = (s) => {
  const rows = h("div", { class: "pr" }); const all = []; let GMX = 0;
  s.items.forEach((it, i) => {
    const rl = it.lines.map((l, j) => roleOf(it, j));
    const gl = it.lines.map((l, j) => GapLine(rl[j] ? noArrow(l) : l, {})); gl.forEach(g => all.push(g));
    const dl = h("div", { class: "dl" }, it.lines.map((l, j) => h("div", { class: "ln" }, rbadge(rl[j]), gl[j])));
    const act = h("div", { class: "act" }, btn("Đáp án", () => { gl.forEach(g => g.revealAll()); sfx("ok"); }, "", "eye"));
    GMX = Math.max(GMX, ...gl.map(g => g.full().length)); rows.append(h("div", { class: "it " + PAL[i * 2 % 6] + (it.img ? "" : " noimg"), style: { "--sec": DKC[i * 2 % 6] } }, h("span", { class: "n", style: { color: DKC[i * 2 % 6] } }, it.n), img(it.img, ""), dl, act));
  });
  rows.classList.add(GMX > 22 ? "xl" : GMX > 15 ? "lg" : "sm");
  const tot = btn("Hiện tất cả đáp án", () => all.forEach(g => g.revealAll()), "alt", "eye");
  return h("div", null, head(s, hdTitle(s).split("：").slice(-1)[0], " " + s.sub, "练", null, tot), rows);
};
R.fill = (s) => {
  let sel = null; const chips = []; const bank = h("div", { class: "bank" }, h("span", { class: "lbl", style: { margin: "0 6px" } }, "Ngân hàng từ"));
  s.bank.forEach((w, i) => { const c = h("button", { class: "chipw " + PAL[i % 6] }, RB(w)); c.dataset.z = zhOf(w); c.querySelector(".rb").style.fontSize = "1em"; c.onclick = () => { if (c.classList.contains("used")) return; chips.forEach(x => x.classList.remove("sel")); sel = c; c.classList.add("sel"); sfx("pop"); }; chips.push(c); bank.append(c); });
  const rows = h("div", { class: "rows" + (s.rows.some(r => r.lines.length > 1) ? " two2" : "") }); const all = [];
  s.rows.forEach((r, i) => {
    const gls = r.lines.map(l => GapLine(l, { onBlank: (b) => {
      if (b.classList.contains("good") || b.classList.contains("open")) return;
      if (!sel) { toast("Chọn một từ ở ngân hàng từ trước nhé"); b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad"); return; }
      if (sel.dataset.z === b.dataset.ans) { b.classList.add("open", "good"); sel.classList.add("used"); sel.classList.remove("sel"); sel = null; sfx("ok"); addStar(b); }
      else { b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad"); sfx("no"); }
    } })); gls.forEach(g => all.push(g));
    rows.append(h("div", { class: "row " + (r.lines.length > 1 ? "two " : "") + PAL[i % 6] }, h("span", { class: "n", style: { color: DKC[i % 6] } }, r.n), h("div", { class: "ls2" }, gls.map((g, j) => h("div", { class: "ln2" }, rbadge(roleOf(r, j)), g)))));
  });
  const rev = btn("Hiện đáp án", () => { all.forEach(g => g.revealAll()); chips.forEach(c => c.classList.add("used")); }, "alt", "eye");
  const rs = btn("Làm lại", () => go(cur, true), "alt", "redo");
  return h("div", null, head(s, hdTitle(s).split("：").slice(-1)[0], " Chọn từ thích hợp điền vào chỗ trống", "练", null, h("div", { class: "bar", style: { marginLeft: "auto" } }, rev, rs)), h("div", { class: "fl" }, bank, rows));
};
R.picsay = (s) => {
  const g = h("div", { class: "ps2 n" + s.items.length }); const all = [];
  s.items.forEach((it, i) => {
    const rl = it.lines.map((l, j) => roleOf(it, j));
    const gls = it.lines.map((l, j) => GapLine(rl[j] ? noArrow(l) : l, {})); gls.forEach(x => all.push(x));
    const col = h("div", { class: "dlg" }, gls.map((x, j) => h("div", { class: "dl2 " + (rl[j] === "B" ? "b" : "a") }, rbadge(rl[j]), h("span", { class: "bb" }, x))));
    g.append(h("div", { class: "sc2 " + PAL[i % 6] }, img(it.img, ""), col, h("div", { class: "act" }, btn("Đáp án", () => { gls.forEach(x => x.revealAll()); sfx("ok"); }, "", "eye"))));
  });
  return h("div", null, head(s, hdTitle(s).split("：").slice(-1)[0], " Nhìn tranh, hoàn thành câu", "看", null, btn("Hiện tất cả", () => all.forEach(x => x.revealAll()), "alt", "eye")), g);
};
R.pair = (s) => {
  const rows = h("div", { class: "rows" });
  s.rows.forEach((r, i) => {
    const isA = r.who === "A";
    const real = r.ans && !PH(r.ans);
    const tail = real ? veil(RB(r.ans)) : (r.ans ? h("span", { class: "dots" }, "……") : null);
    rows.append(h("div", { class: "r " + (isA ? "A" : "B") }, h("b", null, r.who), h("div", { class: "cue" }, RB(r.cue), tail)));
  });
  return h("div", null, head(s, hdTitle(s).split("：").slice(-1)[0], " Làm việc theo cặp", "说", "Hai bạn đóng vai A và B, nói tiếp phần “……”"), h("div", { class: "pa" }, h("div", null, h("div", { class: "task" }, s.task), rows), img(s.img, "")));
};
R.summary = (s) => {
  if (s.lessons && s.lessons.length) {
    const ls = h("div", { class: "sl" }, s.lessons.map((l, i) => h("div", { class: "lr " + PAL[i * 2 % 6], style: { "--sec": DKC[i * 2 % 6] } }, h("b", { class: "lt zhfont" }, RB(l.lesson)), h("div", { class: "lw zhfont" }, RB(l.words)))));
    const bx = h("div", { class: "sb" }, s.boxes.map((x, i) => { const ta = h("div", { class: "ta", contenteditable: "true" }); return h("div", { class: "bx " + PAL[(i * 2 + 1) % 6] }, h("div", { class: "zhfont" }, RB(x.zh)), h("small", null, x.vi), ta); }));
    return h("div", { class: "sm2" }, head(s, hdTitle(s).split("：").slice(-1)[0], " " + s.sub, "结"), ls, bx);
  }
  const rows = h("div", { style: { display: "flex", flexDirection: "column", gap: "14px", flex: 1 } });
  const mk = () => { const c = h("div", { class: "chk", html: ICON.check }); c.onclick = () => { c.classList.toggle("on"); if (c.classList.contains("on")) { sfx("ok"); addStar(c); } }; return c; };
  s.rows.forEach((r, i) => rows.append(h("div", { class: "row " + PAL[i * 2 % 6] }, h("span", { class: "n", style: { color: DKC[i * 2 % 6] } }, i + 1), h("div", null, h("div", { class: "t" }, RB(r.zh)), h("small", null, r.vi)), h("div", null, RB(r.ex)), mk(), mk())));
  return h("div", { class: "sm" }, head(s, hdTitle(s).split("：").slice(-1)[0], " Đánh dấu ô em đã hiểu và dùng được", "结"), h("div", { class: "head" }, h("span"), h("span", null, "Điểm ngữ pháp"), h("span", null, "Ví dụ"), h("span", null, "Hiểu"), h("span", null, "Dùng được")), rows, h("div", { class: "note" }, s.task.join(" · ")));
};
R.end = (s) => {
  const nums = h("div", { class: "nums" }, (s.nums || []).map((n, i) => h("div", { class: "c " + PAL[i * 2] }, h("b", { style: { color: DKC[i * 2] } }, n[0]), h("small", null, n[1] + " · " + n[2]))), h("div", { class: "c c4" }, h("b", { style: { color: TM_("#d4891c") } }, h("span", { id: "endStars" }, save.stars), "★"), h("small", null, "sao em đã thu thập")));
  const nx = L.no < LS.length ? btn(OPENL(L.no + 1) ? "Bài " + (L.no + 1) : "🔒 Bài " + (L.no + 1), () => { if (!OPENL(L.no + 1)) { toast(LOCKMSG); return; } location.href = "../bai" + String(L.no + 1).padStart(2, "0") + "/index.html"; }, "", "next") : null;
  return h("div", { class: "end" }, h("div", { class: "tx" }, h("h1", null, s.texts[0]), h("h2", null, s.texts[1]), nums, h("div", { class: "slogan" }, s.texts[s.texts.length - 2] || ""), h("div", { class: "bar", style: { marginTop: "22px" } }, btn("Về trang chủ", () => location.href = "../index.html", "", "map"), btn("Làm lại từ đầu", () => go(0), "alt", "redo"), nx)), h("div", { class: "art" }, s.art ? h("img", { src: s.art }) : null));
};
R.textimg = (s) => h("div", { class: "pic", style: { width: "1340px", height: "686px", margin: "0 auto" } }, h("img", { src: s.img }));

/* khởi động: hỏi đáp theo cặp (gợi ý trả lời bị che) */
R["warm-pair"] = (s) => {
  const rows = h("div", { class: "wp" });
  s.rows.forEach((r, i) => {
    const chips = h("div", { class: "hints" }, r.hints.map((x, j) => veil(h("span", { class: "hc zhfont " + PAL[(i * 2 + j + 1) % 6] }, RB(x)))));
    rows.append(h("div", { class: "q " + PAL[i * 2 % 6], style: { "--sec": DKC[i * 2 % 6] } }, h("span", { class: "n", style: { color: DKC[i * 2 % 6] } }, i + 1), h("div", { class: "qb" }, h("div", { class: "zhfont" }, TL(RB(r.q), r.q)), h("div", { class: "lbl", style: { color: DKC[i * 2 % 6] } }, "Gợi ý trả lời"), chips)));
  });
  const wrap = h("div", { class: "wpw" }, rows, img(s.img, ""));
  return h("div", null, head(s, hdZh(s), " " + s.sub, "热", null, tlTools(wrap)), wrap);
};
/* phân tích định ngữ nhiều lớp */
R.gparse = (s) => {
  const g = h("div", { class: "gp" });
  s.rows.forEach((r, i) => {
    const parts = h("div", { class: "pt" }, r.parts.map((p, j) => h("div", { class: "p", style: { "--pc": "#" + p.c } }, h("div", { class: "zhfont" }, RB(p.zh)), h("small", null, p.lab))));
    g.append(h("div", { class: "row " + PAL[i * 2 % 6] }, h("span", { class: "n", style: { color: DKC[i * 2 % 6] } }, i + 1), h("div", { class: "pw" }, parts, h("div", { class: "pv" }, r.vi))));
  });
  return h("div", null, head(s, hdFull(s), " " + s.sub, "析", "Mỗi khối màu là một lớp định ngữ"), g);
};
/* hoạt động theo cặp: hai tình huống */
R.activity = (s) => {
  const cols = h("div", { class: "ac" });
  s.scenes.forEach((c, i) => {
    cols.append(h("div", { class: "sc " + PAL[i * 2 % 6], style: { "--sec": DKC[i * 2 % 6] } }, h("div", { class: "sh" }, c.h), h("div", { class: "st zhfont" }, RB(c.title)),
      h("div", { class: "sz" }, c.zh), h("div", { class: "sv2" }, c.vi), h("div", { class: "lbl", style: { color: DKC[i * 2 % 6] } }, "Gợi ý lời thoại"),
      h("div", { class: "hints" }, c.hints.map((x, j) => h("span", { class: "hc zhfont c" + (((i + j) % 6) + 1) }, RB(x))))));
  });
  return h("div", null, head(s, hdZh(s), " " + s.sub, "演", "Hai bạn đóng vai A và B, nói theo tình huống"), h("div", { class: "acw" }, cols, img(s.img, "")));
};
R.unknown = (s) => h("div", { class: "card white" }, JSON.stringify(s.texts));

/* ===== 5 bài tập ôn tập cuối bài ===== */
const xhead = (s, zh, vi, glyph, extra) => head(s, zh, " " + vi, glyph, null, extra);
const resultBox = (score, tot, again) => {
  const pct = tot ? score / tot : 1; confetti(pct >= .6 ? 60 : 0); sfx(pct >= .6 ? "win" : "ok");
  return h("div", { class: "res" }, h("div", { class: "big zhfont" }, pct >= .8 ? "太棒了！" : pct >= .5 ? "不错！" : "加油！"), h("div", { class: "st" }, `${score}/${tot}`), btn("Làm lại", again, "", "redo"));
};

/* 1. sắp xếp câu */
R["x-order"] = (s) => {
  const items = s.items; let i = 0, score = 0;
  const box = h("div", { class: "xo" }); const cnt = h("span", { class: "cnt" });
  const wrap = h("div", null, xhead(s, "练习一：排列句子", "Sắp xếp từ thành câu", "排", cnt), box);
  const show = () => {
    box.innerHTML = ""; if (i >= items.length) { box.append(resultBox(score, items.length, () => { i = 0; score = 0; show(); })); cnt.textContent = ""; return; }
    cnt.textContent = (i + 1) + "/" + items.length;
    const it = items[i]; const tiles = it.tok.map((t, k) => ({ t, p: it.py[k] || "", k }));
    const prompt = h("div", { class: "vq" }, h("small", null, "Sắp xếp thành câu có nghĩa:"), "“" + it.vi + "”");
    const slot = h("div", { class: "slot" }); const bank = h("div", { class: "bank" }); const fb = h("div", { class: "fb" }); const acts = h("div", { class: "bar" });
    let placed = [], locked = false;
    const draw = () => {
      slot.innerHTML = ""; bank.innerHTML = ""; slot.className = "slot";
      placed.forEach(o => slot.append(h("span", { class: "tile" }, RB([[o.t, o.p]]))));
      if (!placed.length) slot.append(h("span", { class: "ph" }, "Bấm các từ bên dưới theo đúng thứ tự"));
      shuffled.forEach(o => { const b = h("button", { class: "tile" + (placed.includes(o) ? " used" : "") }, RB([[o.t, o.p]])); b.onclick = () => { if (locked || placed.includes(o)) return; placed.push(o); sfx("pop"); draw(); if (placed.length === tiles.length) check(); }; bank.append(b); });
    };
    const shuffled = shuffle(tiles);
    const check = () => {
      locked = true; const good = placed.every((o, k) => o.t === it.tok[k]);
      if (good) { score++; sfx("ok"); addStar(slot); slot.classList.add("ok"); slot.innerHTML = ""; slot.append(RB(it.tok.map((t, k) => [t, it.py[k] || ""]).concat(it.end ? [[it.end, ""]] : []))); fb.className = "fb ok"; fb.textContent = "对了！Đúng rồi!"; acts.innerHTML = ""; acts.append(btn(i + 1 >= items.length ? "Xem kết quả" : "Câu tiếp", () => { i++; show(); }, "", "next")); }
      else { sfx("no"); slot.classList.add("no"); fb.className = "fb no"; fb.textContent = "Chưa đúng thứ tự, thử lại nhé"; setTimeout(() => { placed = []; locked = false; fb.textContent = ""; draw(); }, 1000); }
    };
    acts.append(btn("Làm lại câu", () => { if (!locked) { placed = []; draw(); } }, "alt", "redo"), btn("Hiện đáp án", () => { if (locked) return; locked = true; placed = tiles.slice().sort((a, b) => a.k - b.k); draw(); slot.classList.add("ok"); fb.className = "fb"; fb.textContent = ""; acts.innerHTML = ""; acts.append(btn(i + 1 >= items.length ? "Xem kết quả" : "Câu tiếp", () => { i++; show(); }, "", "next")); }, "alt", "eye"));
    box.append(prompt, slot, bank, fb, acts); draw();
  };
  show(); return wrap;
};

/* 2. rút thăm từ vựng */
R["x-draw"] = (s) => {
  const items = s.items; let left = shuffle(items.map((_, k) => k)), used = 0;
  const cnt = h("span", { class: "cnt" });
  const stage = h("div", { class: "xd" }); const wrap = h("div", null, xhead(s, "练习二：抽签说话", "Rút thăm từ vựng", "抽", cnt), stage);
  const render = (it) => {
    const w = it.w; const card = h("div", { class: "dcard" });
    card.append(h("div", { class: "wd" }, h("div", { class: "py" }, w.py), h("div", { class: "hz" }, w.zh), h("div", { class: "mn" }, w.mean)));
    const task = h("div", { class: "dtask" });
    if (it.kind === "sent") task.append(h("div", { class: "tt" }, h("b", { class: "zhfont" }, "用这个词造句"), h("small", null, "Dùng từ vừa rút để đặt một câu")));
    else if (it.kind === "sit") task.append(h("div", { class: "tt" }, h("b", { class: "zhfont" }, "根据情景说话"), h("small", null, "Nói theo tình huống:")), h("div", { class: "sit" }, it.sit));
    else task.append(h("div", { class: "tt" }, h("b", { class: "zhfont" }, "回答问题"), h("small", null, "Trả lời câu hỏi:")), h("div", { class: "qline" }, RB(it.q)));
    const ans = veil(h("div", null, RB(it.sample), it.sv ? h("div", { class: "tr" }, it.sv) : null));
    task.append(h("div", { class: "lbl" }, "Đáp án gợi ý"), ans);
    return [card, task];
  };
  const upd = () => { cnt.textContent = "Đã rút " + used + "/" + items.length; };
  const show = (it) => {
    stage.innerHTML = "";
    const left_ = h("div", { class: "deck" }, h("div", { class: "back" }, h("span", { class: "zhfont" }, "抽")), btn(left.length ? "Rút thăm · 抽一张" : "Rút lại từ đầu", draw, "", left.length ? "shuffle" : "redo"));
    const right = h("div", { class: "drawn" });
    if (it) right.append(...render(it)); else right.append(h("div", { class: "empty" }, h("b", { class: "zhfont" }, "抽一张，说一说"), h("small", null, "Bấm “Rút thăm” để bốc một từ, rồi nói câu theo yêu cầu.")));
    stage.append(left_, right); upd();
  };
  const draw = () => { if (!left.length) { left = shuffle(items.map((_, k) => k)); used = 0; show(null); return; } const k = left.pop(); used++; sfx("pop"); show(items[k]); const d = $(".drawn", stage); d.classList.add("flip"); };
  show(null); return wrap;
};

/* 3. dịch 10 câu Việt -> Trung */
R["x-trans"] = (s) => {
  const rows = h("div", { class: "xt" }); const vs = [];
  s.items.forEach((it, i) => { const v = veil(RB(it.ruby)); vs.push(v); rows.append(h("div", { class: "r " + PAL[i % 6] }, h("span", { class: "n", style: { color: DKC[i % 6] } }, i + 1), h("div", { class: "cell" }, h("div", { class: "vt" }, it.vi), v))); });
  const all = btn("Hiện tất cả", () => vs.forEach(v => v.classList.remove("hide")), "alt", "eye");
  const rs = btn("Che lại", () => vs.forEach(v => v.classList.add("hide")), "alt", "redo");
  return h("div", null, xhead(s, "练习三：翻译句子", "Dịch 10 câu từ tiếng Việt sang tiếng Trung", "译", h("div", { class: "bar", style: { marginLeft: "auto" } }, all, rs)), h("div", { class: "xtw" }, rows));
};

/* 4. nối cột */
R["x-match"] = (s) => {
  const rounds = s.rounds; let r = 0;
  const wrap = h("div", null); const body = h("div", { class: "xm" });
  const cnt = h("span", { class: "cnt" });
  wrap.append(xhead(s, "练习四：词义连线", "Nối cột: từ – nghĩa", "连", cnt), body);
  const build = () => {
    body.innerHTML = ""; const ws = rounds[r]; let a = null, ok = 0;
    cnt.textContent = rounds.length > 1 ? "Lượt " + (r + 1) + "/" + rounds.length : "";
    const c1 = h("div", { class: "col" }), c2 = h("div", { class: "col" });
    const mk = (o, side) => { const b = h("button", { class: "m " + side }, side === "l" ? RB([[o.zh, o.py]]) : h("span", { class: "mn" }, o.mean)); b.onclick = () => {
      if (b.classList.contains("done")) return;
      if (a && a.side === side) { a.b.classList.remove("sel"); a = null; }
      if (!a) { a = { b, o, side }; b.classList.add("sel"); sfx("pop"); return; }
      const f = a; a = null; f.b.classList.remove("sel");
      if (f.o.zh === o.zh) { f.b.classList.add("done"); b.classList.add("done"); sfx("ok"); addStar(b); playFile(audioOf(o.zh)); if (++ok === ws.length) { if (r + 1 < rounds.length) { body.append(btn("Lượt tiếp", () => { r++; build(); }, "", "next")); } else { body.append(resultBox(ws.length, ws.length, () => { r = 0; build(); })); } } }
      else { sfx("no"); [f.b, b].forEach(x => { x.classList.add("bad"); setTimeout(() => x.classList.remove("bad"), 400); }); }
    }; return b; };
    ws.forEach(o => c1.append(mk(o, "l"))); shuffle(ws).forEach(o => c2.append(mk(o, "r")));
    body.append(h("div", { class: "cols" }, c1, c2));
  };
  build(); return wrap;
};

/* 5. chọn ABCD */
R["x-abcd"] = (s) => {
  const items = s.items; let i = 0, score = 0; const LET = "ABCD";
  const box = h("div", { class: "xa" }); const cnt = h("span", { class: "cnt" });
  const wrap = h("div", null, xhead(s, "练习五：选择答案", "Chọn đáp án đúng A B C D", "选", cnt), box);
  const show = () => {
    box.innerHTML = ""; if (i >= items.length) { cnt.textContent = ""; box.append(resultBox(score, items.length, () => { i = 0; score = 0; show(); })); return; }
    cnt.textContent = (i + 1) + "/" + items.length;
    const q = items[i]; let done = false;
    const stem = h("div", { class: "stem" }, q.kind === "mean" ? h("div", null, h("small", null, "Từ này có nghĩa là gì?"), h("div", { class: "big zhfont" }, RB(q.stem))) : h("div", null, h("small", null, "Chọn từ điền vào chỗ trống:"), h("div", { class: "big zhfont" }, RB(q.stem))));
    const opts = h("div", { class: "opts" }); const fb = h("div", { class: "fb" }); const acts = h("div", { class: "bar" });
    q.opts.forEach((o, k) => {
      const b = h("button", { class: "op" }, h("i", null, LET[k]), q.kind === "mean" ? h("span", { class: "mn" }, o[0]) : RB([[o[0], o[1]]]));
      b.onclick = () => { if (done) return; done = true; const good = k === q.ans; if (good) { score++; addStar(b); } sfx(good ? "ok" : "no"); $$(".op", opts).forEach((x, j) => x.classList.add(j === q.ans ? "ok" : j === k ? "no" : "dim")); fb.className = "fb " + (good ? "ok" : "no"); fb.textContent = good ? "对了！Đúng rồi!" : "Chưa đúng — đáp án là " + LET[q.ans]; acts.append(btn(i + 1 >= items.length ? "Xem kết quả" : "Câu tiếp", () => { i++; show(); }, "", "next")); };
      opts.append(b);
    });
    box.append(stem, opts, fb, acts);
  };
  show(); return wrap;
};


/* ====== Bản làm lại vòng 2 ====== */
/* ====== Bài tập SBT dạng trò chơi (vòng 3) ====== */
const MASC = (m) => "../shared/mascot/" + m + ".webp";
function wGame(n) {
  const img = h("img", { class: "mimg", src: MASC("think"), alt: "" }); const bub = h("span", { class: "mbub" }, "Cố lên nào!");
  const trail = h("div", { class: "trail" }, Array.from({ length: n }, () => h("i", { class: "td" }))); const combo = h("span", { class: "combo" });
  let streak = 0, tm = null;
  const mood = (m, t) => { img.src = MASC(m); bub.textContent = t; img.classList.remove("hop"); void img.offsetWidth; img.classList.add("hop"); clearTimeout(tm); tm = setTimeout(() => { img.src = MASC("think"); bub.textContent = "Cố lên nào!"; }, 2200); };
  const say = ["Giỏi quá!", "Chuẩn rồi!", "Tuyệt vời!", "对了！"];
  return {
    el: h("div", { class: "wmas" }, trail, combo, h("div", { class: "mwrap" }, bub, img)),
    set(k, done) { $$(".td", trail).forEach((d, j) => { d.className = "td" + (j < done ? " on" : "") + (j === k ? " now" : ""); }); },
    good(first) { streak = first ? streak + 1 : 0; combo.textContent = streak >= 2 ? "Combo ×" + streak : ""; mood(streak >= 3 ? "cap" : "cheer", say[(Math.random() * say.length) | 0]); if (streak === 3 || streak === 5) confetti(40); },
    bad() { streak = 0; combo.textContent = ""; mood("sad", "Thử lại nhé!"); },
    win() { mood("cap", "Xuất sắc!"); }
  };
}
/* sách bài tập: chọn đáp án — nghe bấm play mới phát */
const GENW = (w) => /^(Đáp án đúng:|Nghe kỹ|Đáp án: [A-F] — )/.test(w || "");
R.wbq = (s) => {
  const items = s.items; let i = 0, score = 0; const box = h("div", { class: "xa wq fx" }); const cnt = h("span", { class: "cnt" }); const G = wGame(items.length);
  const wrap = h("div", null, xhead(s, s.zh, s.vi, s.glyph || "练", h("div", { class: "hx" }, cnt, G.el)), box);
  const show = () => {
    box.innerHTML = ""; stopAudio(); pausePlayers(); G.set(i, i);
    if (i >= items.length) { cnt.textContent = ""; G.set(-1, items.length); G.win(); box.append(resultBox(score, items.length, () => { i = 0; score = 0; show(); })); return; }
    cnt.textContent = "Câu " + (i + 1) + " / " + items.length; const q = items[i]; let done = false, missed = false; box.classList.toggle("hm", !!(q.script && q.script.length)); box.classList.toggle("hw", !(q.script && q.script.length) && !!(q.why && !GENW(q.why)));
    const top = h("div", { class: "wtop" });
    if (q.audio) top.append(h("div", { class: "wau" }, h("span", { class: "tag" }, "Nghe"), Player(q.audio, DKC[2])));
    if (q.passage) top.append(h("div", { class: "pass zhfont" }, RB(q.passage)));
    if (q.stem) top.append(h("div", { class: "stem" }, h("div", { class: "big zhfont" }, RB(q.hint ? q.stem.map(t => /（\u3000）/.test(t[0]) ? ["（" + q.hint + "）", ""] : t) : q.stem))));
    const list = q.pic || q.opts; const opts = h("div", { class: "opts n" + list.length + (q.pic ? " pic" : "") });
    if (!q.pic && list.every(o => o.r.map(t => t[0]).join("").length <= 3)) opts.classList.add("short");
    const fb = h("div", { class: "fb" }); const more = h("div", { class: "more" }); const acts = h("div", { class: "bar" });
    if (false) { const DK = /听力/.test(s.zh) ? ["listen", "talk", "welcome"] : /阅读/.test(s.zh) ? ["read", "books", "family"] : /书写/.test(s.zh) ? ["write", "teacher", "trophy"] : ["books", "trophy", "talk"]; more.append(h("img", { class: "mdeco", src: "../shared/deco/" + DK[i % 3] + ".webp", alt: "" })); }
    list.forEach((o) => {
      const b = h("button", { class: "op" + (q.pic ? " pc" : "") }, h("i", null, o.k), q.pic ? h("img", { class: "opimg", src: "img/" + o.img, alt: "" }) : h("span", { class: "zhfont" }, RB(o.r)));
      b.onclick = () => {
        if (done) return; const good = o.k === q.ans;
        if (!good) { missed = true; b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); sfx("no"); G.bad(); fb.className = "fb no"; fb.textContent = "Chưa đúng, thử lại nhé!"; return; }
        done = true; if (!missed) score++; addStar(b); sfx("ok"); G.good(!missed);
        $$(".op", opts).forEach(x => { if (x !== b) x.classList.add("dim"); }); b.classList.add("ok"); G.set(i, i + 1);
        more.innerHTML = "";
        fb.className = "fb ok"; fb.textContent = "对了！Đúng rồi!";
        if (q.why && !GENW(q.why)) more.append(h("div", { class: "why show" }, q.why));
        if (q.script && q.script.length) more.append(h("div", { class: "scr" }, h("b", null, "Lời thoại 听力原文", s.auto ? h("em", { class: "autonote" }, " · chép tự động, tham khảo") : null), q.script.map(l => h("div", { class: "sl" }, h("div", { class: "zhfont" }, RB(l.z)), h("small", null, l.vi)))));
        acts.append(btn(i + 1 >= items.length ? "Xem kết quả" : "Câu tiếp", () => { i++; show(); }, "", "next"));
      };
      opts.append(b);
    });
    box.append(top, opts, fb, more, acts);
  };
  show(); return wrap;
};
/* đọc: nối câu hỏi với câu trả lời */
R.wbmatch = (s) => {
  const items = s.items; const n = items.length; let sel = -1, got = 0, score = 0; const missed = {}; const G = wGame(n);
  const L = h("div", { class: "mcol", style: { "--n": n } }), Rr = h("div", { class: "mcol", style: { "--n": items[0].opts.length } }); const fb = h("div", { class: "fb" });
  const box = h("div", { class: "xa wq wm" }, h("div", { class: "mhint" }, "Bấm một câu hỏi bên trái, rồi bấm câu trả lời phù hợp bên phải"), h("div", { class: "mgrid" }, L, Rr), fb);
  const wrap = h("div", null, xhead(s, s.zh, s.vi, s.glyph || "读", h("div", { class: "hx" }, h("span", { class: "cnt" }), G.el)), box); G.set(-1, 0);
  const lq = items.map((q, k) => { const b = h("button", { class: "mq" }, h("i", null, String(k + 1)), h("span", { class: "zhfont" }, RB(q.stem))); b.onclick = () => { if (b.classList.contains("m")) return; sel = k; lq.forEach(x => x.classList.remove("sel")); b.classList.add("sel"); fb.textContent = ""; }; L.append(b); return b; });
  const ra = items[0].opts.map(o => { const b = h("button", { class: "ma" }, h("i", null, o.k), h("span", { class: "zhfont" }, RB(o.r)));
    b.onclick = () => {
      if (b.classList.contains("m")) return; if (sel < 0) { fb.className = "fb no"; fb.textContent = "Chọn một câu hỏi bên trái trước nhé."; return; }
      if (o.k === items[sel].ans) { const c = "c" + (sel % 6 + 1); lq[sel].classList.remove("sel"); lq[sel].classList.add("m", c); b.classList.add("m", c); sfx("ok"); addStar(b); G.good(!missed[sel]); if (!missed[sel]) score++; got++; G.set(-1, got); fb.className = "fb ok"; fb.textContent = GENW(items[sel].why) ? "对了！Đúng rồi!" : (items[sel].why || ""); sel = -1; if (got === n) { G.win(); confetti(); sfx("win"); fb.textContent = "Hoàn thành! " + score + "/" + n + " câu nối đúng ngay lần đầu."; } }
      else { missed[sel] = true; b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); sfx("no"); G.bad(); fb.className = "fb no"; fb.textContent = "Chưa khớp, thử câu khác nhé!"; }
    }; Rr.append(b); return b; });
  return wrap;
};
/* đọc: điền từ vào chỗ trống (kho từ dùng chung) */
R.wbfill = (s) => {
  const items = s.items; const n = items.length; let cur = 0, got = 0, score = 0; const missed = {}; const G = wGame(n); const fb = h("div", { class: "fb" });
  const rows = h("div", { class: "frows" }), bank = h("div", { class: "fbank" }); const blanks = [];
  const box = h("div", { class: "xa wq wf" }, rows, h("div", { class: "fcap" }, "Kho từ — bấm từ phù hợp để điền vào ô cam đang nhấp nháy"), bank, fb);
  const wrap = h("div", null, xhead(s, s.zh, s.vi, s.glyph || "读", h("div", { class: "hx" }, h("span", { class: "cnt" }), G.el)), box); G.set(0, 0);
  const next = () => { const k = items.findIndex((_, j) => !blanks[j].done); cur = k; blanks.forEach((b, j) => b.el.classList.toggle("now", j === k)); G.set(k, got); };
  items.forEach((q, k) => {
    const gap = h("button", { class: "wblank" }, "？"); const o = { el: gap, done: false }; blanks[k] = o;
    gap.onclick = () => { if (!o.done) { cur = k; blanks.forEach((b, j) => b.el.classList.toggle("now", j === k)); } };
    const line = h("span", { class: "wfl zhfont" });
    let seg = []; const flush = () => { if (seg.length) { line.append(RB(seg)); seg = []; } };
    q.stem.forEach(t => { const w = t[0]; if (w.includes("（　）")) { const p = w.split("（　）"); if (p[0]) seg.push([p[0], ""]); flush(); line.append(gap); if (p[1]) seg.push([p[1], ""]); } else seg.push(t); }); flush();
    rows.append(h("div", { class: "frow" }, h("b", null, String(k + 1)), line));
  });
  items[0].opts.forEach(o => {
    const c = h("button", { class: "fchip" }, h("span", { class: "zhfont" }, RB(o.r)));
    c.onclick = () => {
      if (c.classList.contains("used") || cur < 0) return; const q = items[cur];
      if (o.k === q.ans) { const g = blanks[cur]; g.done = true; g.el.classList.add("filled"); g.el.classList.remove("now"); g.el.innerHTML = ""; g.el.append(RB(o.r)); c.classList.add("used"); sfx("ok"); addStar(g.el); G.good(!missed[cur]); if (!missed[cur]) score++; got++; fb.className = "fb ok"; fb.textContent = GENW(q.why) ? "对了！Đúng rồi!" : (q.why || ""); if (got === n) { G.set(-1, n); G.win(); confetti(); sfx("win"); fb.textContent = "Hoàn thành! " + score + "/" + n + " ô điền đúng ngay lần đầu."; blanks.forEach(b => b.el.classList.remove("now")); } else next(); }
      else { missed[cur] = true; c.classList.remove("no"); void c.offsetWidth; c.classList.add("no"); sfx("no"); G.bad(); fb.className = "fb no"; fb.textContent = "Từ này chưa hợp, thử từ khác nhé!"; }
    }; bank.append(c);
  });
  next(); return wrap;
};
/* đặt câu theo tranh */
R.wbord = (s) => {
  const items = s.items; let i = 0, score = 0; const box = h("div", { class: "xa wq wo" }); const cnt = h("span", { class: "cnt" }); const G = wGame(items.length);
  const wrap = h("div", null, xhead(s, s.zh, s.vi, s.glyph || "写", h("div", { class: "hx" }, cnt, G.el)), box);
  const show = () => {
    box.innerHTML = ""; G.set(i, i); if (i >= items.length) { cnt.textContent = ""; G.win(); box.append(resultBox(score, items.length, () => { i = 0; score = 0; show(); })); return; }
    cnt.textContent = "Câu " + (i + 1) + " / " + items.length; const q = items[i]; let done = false; const got = [];
    const pic = h("div", { class: "wpic" }, h("img", { class: "wimg", src: "img/" + q.img, alt: "" }), h("div", { class: "wd" }, h("small", null, "Dùng từ"), h("b", { class: "zhfont" }, q.w)));
    const line = h("div", { class: "line zhfont" }); const bank = h("div", { class: "bank2" }); const fb = h("div", { class: "fb" }); const acts = h("div", { class: "bar" });
    const order = q.tok.map((t, k) => k).sort((a, b) => ((a * 7 + 3) % 5) - ((b * 7 + 3) % 5) || a - b);
    const draw = () => { line.innerHTML = ""; got.forEach((k, j) => { const c = h("button", { class: "tk c" + (k % 6 + 1) }, RB([[q.tok[k], q.py[k]]])); c.onclick = () => { if (done) return; got.splice(j, 1); draw(); }; line.append(c); }); if (!got.length) line.append(h("span", { class: "ph" }, "Bấm các thẻ bên dưới để ghép thành câu…")); $$(".tk", bank).forEach(x => x.classList.toggle("used", got.includes(+x.dataset.k))); };
    order.forEach(k => { const c = h("button", { class: "tk c" + (k % 6 + 1) }, RB([[q.tok[k], q.py[k]]])); c.dataset.k = k; c.onclick = () => { if (done || got.includes(k)) return; sfx("pop"); got.push(k); draw(); }; bank.append(c); });
    const chk = btn("Kiểm tra", () => {
      if (got.length < q.tok.length) { fb.className = "fb no"; fb.textContent = "Hãy dùng hết các thẻ."; return; }
      const ok = got.every((k, j) => k === j); done = true; $$(".tk", bank).forEach(x => x.classList.add("used"));
      if (ok) { score++; addStar(chk); sfx("ok"); G.good(true); } else { sfx("no"); G.bad(); }
      fb.className = "fb " + (ok ? "ok" : "no"); fb.innerHTML = ""; fb.append(ok ? "对了！Đúng rồi!" : "Câu khác với gợi ý — đặt câu khác vẫn có thể đúng. ", h("div", { class: "zhfont sug" }, RB(q.tok.map((t, k) => [t, q.py[k]]))));
      acts.append(btn(i + 1 >= items.length ? "Xem kết quả" : "Câu tiếp", () => { i++; show(); }, "", "next")); chk.remove();
    }, "alt", "check");
    box.append(h("div", { class: "wrow" }, pic, h("div", { class: "wcol" }, line, bank, fb)), h("div", { class: "bar" }, chk, acts));
    draw();
  };
  show(); return wrap;
};
/* dịch 10 câu: thử thách từng câu */
R["x-trans"] = (s) => {
  const items = s.items; let i = 0, ok = 0; let timer = null; const box = h("div", { class: "xtc" }); const cnt = h("span", { class: "cnt" });
  const wrap = h("div", null, xhead(s, "练习三：翻译挑战", "Dịch 10 câu từ tiếng Việt sang tiếng Trung — nghĩ xong mới xem đáp án", "译", cnt), box);
  const show = () => {
    clearInterval(timer); box.innerHTML = "";
    const ball = h("div", { class: "balls" }, items.map((_, k) => h("span", { class: "bl c" + (k % 6 + 1) + (k < i ? " done" : k === i ? " now" : "") + (res[k] === 0 ? " miss" : "") }, k < i ? (res[k] ? "🎈" : "💨") : String(k + 1))));
    if (i >= items.length) { cnt.textContent = ""; box.append(ball, resultBox(ok, items.length, () => { i = 0; ok = 0; res.length = 0; show(); })); return; }
    cnt.textContent = "Câu " + (i + 1) + " / " + items.length; const it = items[i];
    const bar = h("div", { class: "tbar" }, h("i")); const ans = veil(h("div", { class: "zhfont" }, RB(it.ruby)));
    const judge = h("div", { class: "judge" }); const reveal = btn("Xem đáp án", () => { ans.classList.remove("hide"); sfx("ok"); clearInterval(timer); reveal.remove(); judge.append(btn("Mình dịch đúng ✓", () => grade(1), "", "check"), btn("Chưa đúng ✗", () => grade(0), "alt")); }, "", "eye");
    const grade = (g) => { res[i] = g; if (g) { ok++; addStar(judge); } i++; show(); };
    box.append(ball, h("div", { class: "qcard " + PAL[i % 6] }, h("div", { class: "qn", style: { background: DKC[i % 6] } }, i + 1), h("div", { class: "qv" }, it.vi), bar, ans, h("div", { class: "bar" }, reveal, judge)));
    let t = 0; const T = 25; timer = setInterval(() => { t += .1; const f = bar.firstChild; if (f) f.style.width = Math.max(0, 100 - t / T * 100) + "%"; if (t >= T) clearInterval(timer); }, 100);
  };
  const res = []; show(); wrap.addEventListener("remove", () => clearInterval(timer)); return wrap;
};
/* hoạt động theo cặp: nhập vai */
R.activity2 = (s) => {
  let tm = null; const used = new Set();
  const desc = h("div", { class: "a2d" }, h("div", { class: "z zhfont" }, TL(RB(s.desc), s.desc)), h("div", { class: "v" }, s.dvi));
  const list = h("div", { class: "a2l" }); const marks = [];
  s.items.forEach((it, i) => { const r = h("button", { class: "a2i " + PAL[(i * 2 + 1) % 6] }, h("span", { class: "n", style: { background: DKC[(i * 2 + 1) % 6] } }, i + 1), h("div", { class: "t" }, h("div", { class: "z zhfont" }, RB(it.zh)), h("div", { class: "v" }, it.vi)), h("span", { class: "ck" }, "✓")); r.onclick = () => { r.classList.toggle("done"); sfx("pop"); if (list.querySelectorAll(".done").length === s.items.length) { confetti(40); sfx("win"); addStar(r, 2); } }; list.append(r); });
  const ring = h("div", { class: "ring", style: { "--c": "var(--sec)" } }, h("b", null, "120"), h("small", null, "giây"));
  const go = btn("Bắt đầu 120 giây", () => { go.disabled = true; let t = 120; ring.classList.add("run"); clearInterval(tm); tm = setInterval(() => { t--; ring.firstChild.textContent = t; if (t <= 0) { clearInterval(tm); sfx("win"); ring.classList.remove("run"); go.disabled = false; ring.firstChild.textContent = "120"; } }, 1000); }, "", "play");
  const L2 = s.imgs && s.imgs.length ? s.imgs : (s.img && !/image2\./.test(s.img) ? [s.img] : []);
  const left = L2.length ? h("div", { class: "a2p" }, L2.map(u => h("div", { class: "pi" }, h("img", { src: u, alt: "" })))) : null;
  const main = h("div", { class: "a2m" }, left, h("div", { class: "a2r" }, list, h("div", { class: "bar rpb" }, ring, go)));
  return h("div", null, head(s, hdFull(s), " " + s.sub, "动", null), h("div", { class: "a2" }, desc, main));
};
R.activity = (s) => {
  let sc = 0, swap = false, tm = null; const body = h("div", { class: "rp" }); const tabs = h("div", { class: "tabs2" });
  const done = new Set();
  const draw = () => {
    clearInterval(tm); body.innerHTML = ""; tabs.innerHTML = "";
    s.scenes.forEach((c, k) => { const t = h("button", { class: "tab " + PAL[k * 2 % 6] + (k === sc ? " on" : "") }, (done.has(k) ? "★ " : "") + "Tình huống " + (k + 1)); t.onclick = () => { sc = k; draw(); }; tabs.append(t); });
    const c = s.scenes[sc]; const col = DKC[sc * 2 % 6];
    const role = (who, em, nm, tip) => h("div", { class: "role " + who }, h("div", { class: "av" }, em), h("b", null, "Vai " + who), h("small", null, nm), h("span", { class: "tip" }, tip));
    const A = swap ? ["🐰", "Thỏ"] : ["🐻", "Gấu"], B = swap ? ["🐻", "Gấu"] : ["🐰", "Thỏ"];
    const roles = h("div", { class: "roles" }, role("A", A[0], A[1], "Người mở lời"), h("button", { class: "swap", title: "Đổi vai" , onclick: () => { swap = !swap; sfx("pop"); draw(); } }, "⇄ Đổi vai"), role("B", B[0], B[1], "Người đáp lời"));
    const used = new Set(); const chips = h("div", { class: "hints big" }, c.hints.map((x, j) => { const e = h("button", { class: "hc zhfont c" + (((sc + j) % 6) + 1) }, RB(x)); e.onclick = () => { e.classList.toggle("used"); sfx("pop"); }; return e; }));
    const ring = h("div", { class: "ring", style: { "--c": col } }, h("b", null, "60"), h("small", null, "giây"));
    const go = btn("Bắt đầu 60 giây", () => { go.disabled = true; let t = 60; ring.classList.add("run"); tm = setInterval(() => { t--; ring.firstChild.textContent = t; if (t <= 0) { clearInterval(tm); sfx("win"); ring.classList.remove("run"); go.disabled = false; ring.firstChild.textContent = "60"; } }, 1000); }, "alt", "play");
    const fin = btn("Hoàn thành ★", () => { if (!done.has(sc)) { done.add(sc); addStar(fin, 2); confetti(40); sfx("win"); } if (sc < s.scenes.length - 1) { sc++; } draw(); }, "", "check");
    body.append(h("div", { class: "scene " + PAL[sc * 2 % 6], style: { "--sec": col } }, h("div", { class: "sh" }, c.h), h("div", { class: "st zhfont" }, RB(c.title)), h("div", { class: "sz" }, c.zh), h("div", { class: "sv2" }, c.vi)), roles,
      h("div", { class: "lbl", style: { color: col } }, "Gợi ý — bấm vào câu nào đã dùng để tick"), chips, h("div", { class: "bar rpb" }, ring, go, fin));
  };
  draw();
  return h("div", null, head(s, hdZh(s), " " + s.sub, "演", "Hai bạn đóng vai A và B, nói theo tình huống"), h("div", { class: "acw2" }, h("div", { class: "left" }, img(s.img, ""), tabs), body));
};

/* ---------- điều hướng ---------- */
function titleOf(s) {
  switch (s.type) {
    case "cover": return "Mở bài"; case "toc": return "Mục lục"; case "section": return s.zh + " · " + s.vi;
    case "goals": return "Mục tiêu bài học"; case "word": return "Từ mới " + s.idx + " · " + s.zh; case "example": return "Ví dụ · " + s.zh;
    case "end": return "Kết thúc"; case "activity2": return "Hoạt động trên lớp"; case "tip": return "Mẹo nhỏ · 小语助力";
    case "x-order": return "Ôn tập 1 · Sắp xếp câu"; case "x-draw": return "Ôn tập 2 · Rút thăm từ vựng"; case "x-trans": return "Ôn tập 3 · Dịch 10 câu";
    case "wbq": case "wbord": case "wbmatch": case "wbfill": return "Sách bài tập · " + s.zh.replace(/^[^：]*：/, ""); case "x-match": return "Ôn tập 4 · Nối cột"; case "x-abcd": return "Ôn tập 5 · Chọn A B C D";
    default: return (s.head ? hdTitle(s).replace("：", " · ") : s.type);
  }
}
function setTheme(s) {
  const c = secOf(s); const st = $("#stage").style;
  st.setProperty("--sec", c.c); st.setProperty("--sec2", c.c2); st.setProperty("--w1", c.w[0]); st.setProperty("--w2", c.w[1]); st.setProperty("--w3", c.w[2]);
  if (s.type === "word" || s.type === "example") { const k = (s.idx - 1) % 6; const tint = [TM_("#ffe1e8"), TM_("#d8f3e8"), TM_("#e8e0fb"), TM_("#fff0c2"), TM_("#d9ecff"), TM_("#ffe4d0")][k]; st.setProperty("--w1", tint); }
}
function go(i, quiet) {
  i = Math.max(0, Math.min(S.length - 1, i)); const back = i < cur; stopAudio(); pausePlayers(); curPlayers = [];
  cur = i; const s = S[i]; setTheme(s);
  const sl = $("#slide"); sl.innerHTML = ""; const pg = h("div", { class: "pg" + (back ? " back" : "") }); R_root = document;
  try { pg.append((R[s.type] || R.unknown)(s)); } catch (e) { pg.append(h("pre", null, "Lỗi hiển thị: " + e + "\n" + e.stack)); console.error(e); }
  sl.append(pg); fitHeads(pg); fitChats(pg); fitRb(pg); balanceRb(pg); autoFit(pg); if (!quiet) sfx("pop");
  $("#count").textContent = (i + 1) + " / " + S.length; $("#prevBtn").disabled = i === 0; $("#nextBtn").disabled = i === S.length - 1;
  history.replaceState(null, "", "#" + (i + 1)); route(); tocMark();
  if (s.type === "word" && !quiet && audioOf(s.zh)) setTimeout(() => { if (cur === i) playFile(audioOf(s.zh), $(".word .main")); }, 350);
  if (s.type === "end" && !quiet) { confetti(120); sfx("win"); }
}
function fitHeads(pg) {
  const run = () => $$(".hd h2", pg).forEach(h2 => { const vi = h2.querySelector(".vi"); if (!vi) return; h2.style.whiteSpace = "nowrap"; h2.style.lineHeight = ""; let f = 34; vi.style.fontSize = f + "px";
    while (h2.scrollWidth > h2.clientWidth + 1 && f > 20) { f--; vi.style.fontSize = f + "px"; }
    if (h2.scrollWidth > h2.clientWidth + 1) { h2.style.whiteSpace = "normal"; h2.style.lineHeight = "1.12"; vi.style.fontSize = "22px"; h2.querySelector(".zh").style.fontSize = "28px"; } });
  run(); setTimeout(run, 150);
}
function fitRb(pg) {
  const run = () => $$(".rb", pg).forEach(e => {
    if (!e.closest(".word .coll,.grammar .ex,.pr .ln,.sv .row,.xt .cell") || e.closest(".wq,.blank,.veil.hide,.hints")) return; const p = e.parentElement; if (!p) return;
    e.style.flexWrap = "nowrap"; e.style.maxWidth = "100%"; e.style.fontSize = ""; const f0 = parseFloat(getComputedStyle(e).fontSize); let f = f0;
    let guard = 40; while (guard-- > 0 && f > f0 * .6 && e.scrollWidth > e.clientWidth + 1) { f -= 1; e.style.fontSize = f + "px"; }
    if (e.scrollWidth > e.clientWidth + 1) { e.style.flexWrap = ""; e.style.fontSize = ""; }
  });
  run(); setTimeout(run, 250); if (document.fonts) document.fonts.ready.then(run);
}
function balanceRb(pg) {
  const nl = (e) => { const t = new Set(); for (const c of e.children) { if (c.offsetHeight) t.add(Math.round(c.offsetTop / 6)); } return t.size; };
  const run = () => $$(".rb", pg).forEach(e => {
    if (e.closest(".blank,.gl,.hints,.kbank,.veil.hide,.chat,.tltools") || e.classList.contains("gl")) return;
    e.style.maxWidth = ""; const W0 = e.clientWidth; if (!W0) return; const n = nl(e); if (n < 2) return;
    let lo = W0 * .35, hi = W0; for (let k = 0; k < 9; k++) { const m = (lo + hi) / 2; e.style.maxWidth = m + "px"; if (nl(e) === n) hi = m; else lo = m; }
    e.style.maxWidth = Math.ceil(hi + 2) + "px";
  });
  const runP = () => $$(".rt .para", pg).forEach(p => {
    const leaves = () => [...p.querySelectorAll(".gl > *")].filter(c => c.offsetHeight);
    const cnt = () => new Set(leaves().map(c => Math.round(c.offsetTop / 8))).size;
    p.style.maxWidth = ""; const W0 = p.clientWidth; if (!W0) return; const n = cnt(); if (n < 2) return;
    let lo = W0 * .86, hi = W0; for (let k = 0; k < 9; k++) { const m = (lo + hi) / 2; p.style.maxWidth = m + "px"; if (cnt() === n) hi = m; else lo = m; }
    p.style.maxWidth = Math.ceil(hi + 2) + "px";
  });
  run(); runP(); setTimeout(() => { run(); runP(); }, 120); setTimeout(() => { run(); runP(); }, 400); if (document.fonts) document.fonts.ready.then(() => { run(); runP(); });
}
function fitChats(pg) {
  const run = () => $$(".chat", pg).forEach(c => { c.classList.toggle("dense", c.children.length > 6); let f = c.classList.contains("para") ? 46 : 30; c.style.setProperty("--cf", f + "px"); while (f > 14 && c.scrollHeight > c.clientHeight + 2) { f -= 1; c.style.setProperty("--cf", f + "px"); } });
  run(); setTimeout(run, 120); setTimeout(run, 600);
}
function autoFit(pg) {
  const root = pg.firstElementChild; if (!root || root.tagName === "PRE") return;
  const run = () => {
    if (root.dataset.fit) return;
    const sc = pg.getBoundingClientRect().height / (pg.offsetHeight || 1); const top = pg.getBoundingClientRect().top; let mx = 0;
    root.querySelectorAll("*").forEach(e => { if (e.closest(".veil,.fx,.chat")) return; const r = e.getBoundingClientRect(); if (r.height > 0 && r.bottom > mx) mx = r.bottom; });
    const need = (mx - top) / sc, have = pg.offsetHeight;
    if (need > have + 6) { const z = Math.max(.6, have / need); root.dataset.fit = z; root.style.transformOrigin = "0 0"; root.style.transform = "scale(" + z + ")"; root.style.width = (100 / z) + "%"; root.style.height = (100 / z) + "%"; }
  };
  setTimeout(run, 40); setTimeout(run, 500);
}
function route() {
  const s = S[cur]; const c = Math.min(NSEC - 1, Math.max(0, s.sec | 0)); $$("#route .st").forEach((b, i) => { b.classList.toggle("cur", i === c); b.classList.toggle("done", i < c); });
  $("#route .fill").style.width = `calc((100% - 120px) * ${c / (NSEC - 1)})`;
}
function buildChrome() {
  $("#badge").textContent = L.no; $("#lname").innerHTML = `<b>${L.titleZh}</b><small>Bài ${L.no} · ${L.titleVi}</small>`;
  const rt = $("#route"); rt.innerHTML = '<div class="line"></div><div class="fill"></div>';
  SEC.forEach((c, i) => { const b = h("button", { class: "st", title: c.n }, h("i"), c.n); b.onclick = () => { const k = S.findIndex(x => x.type === "section" && x.k === i); go(k >= 0 ? k : 0); }; rt.append(b); });
  $("#mapBtn").innerHTML = ICON.map + LS.length + " bài"; $("#mapBtn").onclick = () => togglePanel("mapp");
  $("#stars").innerHTML = ICON.star + '<b id="starN">' + save.stars + "</b>";
  $("#prevBtn").innerHTML = ICON.prev; $("#nextBtn").innerHTML = ICON.next; $("#fsBtn").innerHTML = ICON.fs;
  $("#prevBtn").onclick = () => go(cur - 1); $("#nextBtn").onclick = () => go(cur + 1);
  $("#fsBtn").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); };
  /* âm lượng — áp dụng cho toàn bộ âm thanh của bài giảng */
  const vb = $("#volBtn"), vp = $("#volp"), vr = $("#volR");
  setVol(VOL);
  vb.onclick = (e) => { e.stopPropagation(); vp.hidden = !vp.hidden; };
  vr.oninput = () => { setVol(vr.value / 100); tone(660, .08); };
  vp.onclick = (e) => e.stopPropagation();
  document.addEventListener("click", () => { vp.hidden = true; });
  $("#tocBtn").innerHTML = ICON.list + "Mục lục"; $("#tocBtn").onclick = () => togglePanel("tocp");
  $("#pyBtn").onclick = () => { save.py = !save.py; persist(); applyPy(); };
  $("#penBtn").innerHTML = ICON.pen; $("#penBtn").onclick = () => { const b = $("#board"); b.hidden = !b.hidden; $("#penBtn").classList.toggle("on", !b.hidden); if (!b.hidden) sizeBoard(); };
  $("#allBtn").onclick = () => location.href = "../index.html";
  $("#allBtn").innerHTML = ICON.map + "Trang chủ";
  applyPy();
}
function applyPy() { $("#stage").classList.toggle("nopy", !save.py); $("#pyBtn").classList.toggle("on", save.py); $("#pyBtn").title = save.py ? "Đang hiện pinyin (bấm để ẩn)" : "Đang ẩn pinyin (bấm để hiện)"; }
function togglePanel(id) { const p = $("#" + id); const open = p.hidden; $$(".panel").forEach(x => x.hidden = true); p.hidden = !open; }
function buildToc() {
  const l = $("#tocl"); l.innerHTML = ""; let lastSec = -1;
  S.forEach((s, i) => { const c = Math.min(NSEC - 1, s.sec | 0); if (c !== lastSec) { lastSec = c; l.append(h("div", { class: "sec", style: { color: SEC[c].c } }, h("i", { style: { background: SEC[c].c } }), SEC[c].zh + " · " + SEC[c].n)); }
    if (s.type === "section") return; const b = h("button", null, h("i", null, i + 1), h("span", { class: "k" }, titleOf(s))); b.dataset.i = i; b.onclick = () => { go(i); $("#tocp").hidden = true; }; l.append(b); });
}
function tocMark() { $$("#tocl button").forEach(b => b.classList.toggle("cur", +b.dataset.i === cur)); }
function buildMap() {
  const g = $("#mapg"); g.innerHTML = "";
  LS.forEach(x => { const lk = !OPENL(x.no); const a = h("a", { href: lk ? "#" : "../bai" + String(x.no).padStart(2, "0") + "/index.html", class: (x.no === L.no ? "cur" : "") + (lk ? " lock" : ""), onclick: lk ? (e) => { e.preventDefault(); toast(LOCKMSG); } : null }, h("span", { class: "no" }, x.no), h("img", { src: "../assets/tram" + String(x.no).padStart(2, "0") + ".png", alt: "" }), h("div", { class: "lb" }, h("b", null, x.zh), h("small", null, x.vi))); g.append(a); });
}
/* bảng viết */
function sizeBoard() { const c = $("#bcv"); const r = c.getBoundingClientRect(); const sc = stageScale(); if (c.width !== Math.round(r.width / sc) || c.height !== Math.round(r.height / sc)) { const old = c.toDataURL(); c.width = Math.round(r.width / sc); c.height = Math.round(r.height / sc); const im = new Image(); im.onload = () => c.getContext("2d").drawImage(im, 0, 0); im.src = old; } }
function initBoard() {
  const c = $("#bcv"), ctx = c.getContext("2d"); let col = "#3a2326", w = 6, draw = false, lx = 0, ly = 0, eraser = false;
  const pos = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; };
  c.onpointerdown = (e) => { draw = true; [lx, ly] = pos(e); c.setPointerCapture(e.pointerId); };
  c.onpointermove = (e) => { if (!draw) return; const [x, y] = pos(e); ctx.strokeStyle = eraser ? "#fffef9" : col; ctx.lineWidth = eraser ? 28 : w; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x, y); ctx.stroke(); lx = x; ly = y; };
  c.onpointerup = c.onpointercancel = () => draw = false;
  const dots = $("#bdots"); ["#3a2326", "#e0503b", "#2e9e7f", "#3f8fd0", "#7a5cb8"].forEach((k, i) => { const d = h("span", { class: "dot" + (i === 0 ? " on" : ""), style: { background: k } }); d.onclick = () => { col = k; eraser = false; $$(".dot", dots).forEach(x => x.classList.remove("on")); d.classList.add("on"); }; dots.append(d); });
  $("#bEr").onclick = () => { eraser = !eraser; $("#bEr").classList.toggle("on", eraser); }; $("#bClr").onclick = () => ctx.clearRect(0, 0, c.width, c.height);
  $("#bClose").onclick = () => { $("#board").hidden = true; $("#penBtn").classList.remove("on"); };
  /* đánh máy trên bảng */
  const wrap = h("div", { class: "bwrap" }); c.parentNode.insertBefore(wrap, c); wrap.append(c);
  const ta = h("textarea", { class: "btext", spellcheck: "false", placeholder: "Gõ chữ vào đây…" }); wrap.append(ta);
  let typing = false, fs = 38; ta.style.color = col;
  const bPen = h("button", { class: "btn alt on" }, "✏️ Bút"), bType = h("button", { class: "btn alt" }, "⌨️ Đánh máy");
  const bS = h("button", { class: "btn alt", title: "Chữ nhỏ hơn" }, "A−"), bL = h("button", { class: "btn alt", title: "Chữ to hơn" }, "A+");
  const mode = (t) => { typing = t; wrap.classList.toggle("typing", t); bType.classList.toggle("on", t); bPen.classList.toggle("on", !t); bS.hidden = bL.hidden = !t; if (t) { eraser = false; $("#bEr").classList.remove("on"); ta.focus(); } else ta.blur(); };
  const size = (d) => { fs = Math.max(26, Math.min(48, fs + d)); ta.style.fontSize = fs + "px"; ta.focus(); };
  bPen.onclick = () => mode(false); bType.onclick = () => mode(true); bS.onclick = () => size(-4); bL.onclick = () => size(4);
  [bPen, bType, bS, bL].forEach(b => $("#bEr").parentNode.insertBefore(b, $("#bEr"))); bS.hidden = bL.hidden = true;
  ta.onscroll = () => { clearTimeout(ta._t); ta._t = setTimeout(() => { ta.scrollTop = Math.round(ta.scrollTop / 60) * 60; }, 80); };
  ta.onkeydown = (e) => { if (e.key === "Escape") { $("#board").hidden = true; $("#penBtn").classList.remove("on"); ta.blur(); } };
  $$(".dot", dots).forEach(d => { const f = d.onclick; d.onclick = () => { f(); ta.style.color = col; if (typing) ta.focus(); }; });
  $("#bEr").addEventListener("click", () => mode(false));
  $("#bClr").addEventListener("click", () => { ta.value = ""; if (typing) ta.focus(); });
}
/* co giãn khung 1600×900 */
function fit() { const st = $("#stage"); const sc = Math.min(innerWidth / 1600, innerHeight / 900); st.dataset.sc = sc; st.style.transform = `scale(${sc})`; st.style.left = (innerWidth - 1600 * sc) / 2 + "px"; st.style.top = (innerHeight - 900 * sc) / 2 + "px"; }
addEventListener("resize", fit); fit();
document.addEventListener("keydown", (e) => {
  if (e.target.matches("input,textarea")) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(cur + 1); }
  else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(cur - 1); }
  else if (e.key === "Home") go(0); else if (e.key === "End") go(S.length - 1);
  else if (e.key === "Escape") { $$(".panel").forEach(x => x.hidden = true); $("#board").hidden = true; $("#penBtn").classList.remove("on"); }
});
buildChrome(); buildToc(); buildMap(); initBoard();
const from = parseInt(location.hash.slice(1), 10); go(isNaN(from) ? 0 : from - 1, true);
window.__go = go;
})();


/* v11: ô nội dung quá to (đoạn văn dài, đáp án, lời thoại) tự co lại cho vừa khung, kể cả sau khi bấm đáp án */
(function () {
  var slide = document.getElementById("slide"); if (!slide) return; var pend = 0, busy = false;
  function over(c, sb) {
    var m = 0, cs = c.children, i; for (i = 0; i < cs.length; i++) { if (!cs[i].children.length && !(cs[i].classList.contains("fb") && cs[i].textContent.trim())) continue; var r = cs[i].getBoundingClientRect(); if (r.height) m = Math.max(m, r.bottom); }
    if (m > sb + 1) return true;
    var all = c.querySelectorAll(".op:not(.pc),.frow,.mq,.ma,.stem,.pass,.why,.scr,.wfl,.fchip,.sug,.line"); for (i = 0; i < all.length; i++) { var e = all[i]; if (e.clientHeight > 4 && e.scrollHeight > e.clientHeight + 3 && getComputedStyle(e).overflowY !== "auto") return true; }
    return false;
  }
  function fit() {
    if (busy) return; busy = true;
    var sb = slide.getBoundingClientRect().bottom, list = slide.querySelectorAll(".wq:not(.fx):not(.wm)");
    for (var k = 0; k < list.length; k++) { var c = list[k], z = 1; c.style.setProperty("--wz", 1); while (z > 0.42 && over(c, sb)) { z -= 0.04; c.style.setProperty("--wz", z.toFixed(2)); } }
    busy = false;
  }
  function sched() { cancelAnimationFrame(pend); pend = requestAnimationFrame(fit); setTimeout(fit, 300); }
  new MutationObserver(sched).observe(slide, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  window.addEventListener("load", sched); if (document.fonts) document.fonts.ready.then(sched);
})();

/* v12: dòng chữ mờ góc trái dưới */
(function () { var f = document.getElementById("floor"); if (!f || f.querySelector(".wmk")) return; var d = document.createElement("div"); d.className = "wmk"; d.textContent = "TikTok: Anh Nhật dạy tiếng Trung"; f.appendChild(d); })();
