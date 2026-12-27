/* đổi tông màu theo THONGTIN.mau và hiện tên/logo giáo viên */
(function () {
  var T = window.THONGTIN || {};
  var me = document.currentScript.src, ROOT = me.slice(0, me.lastIndexOf("shared/"));
  var BASE = "#f06a54";
  function rgb(h) { h = h.replace("#", ""); if (h.length === 3 || h.length === 4) h = h.replace(/./g, "$&$&"); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function hsl(c) { var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m, h = 0, s = 0;
    if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; } return [h, Math.min(1, s), l]; }
  function toRgb(h, s, l) { var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, p = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return p.map(function (v) { return Math.round((v + m) * 255); }); }
  function lum(c) { var a = c.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; }
  var ok = /^#?[0-9a-f]{6}$/i.test(T.mau || "");
  var dh = 0, ks = 1;
  if (ok) { var a = hsl(rgb(BASE)), b = hsl(rgb(T.mau)); dh = b[0] - a[0]; ks = Math.max(.12, Math.min(1.1, b[1] / a[1])); }
  /* xoay sắc độ nhưng giữ nguyên độ sáng cảm nhận -> chữ luôn đọc được */
  function shift(c) { var p = hsl(c); if (p[1] < .06) return c; var want = lum(c), h = (p[0] + dh + 360) % 360, s = Math.min(1, p[1] * ks), lo = 0, hi = 1, out;
    for (var i = 0; i < 18; i++) { var m = (lo + hi) / 2; out = toRgb(h, s, m); if (lum(out) < want) lo = m; else hi = m; } return out; }
  function hex(c) { return "#" + c.map(function (v) { return ("0" + v.toString(16)).slice(-2); }).join(""); }
  function text(str) {
    if (!ok) return str;
    return String(str).replace(/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi, function (m) {
      var h = m.slice(1); if (h.length < 5) h = h.replace(/./g, "$&$&"); return hex(shift(rgb(h.slice(0, 6)))) + h.slice(6); })
      .replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g, function (m, r, g, b) { return m.slice(0, m.indexOf("(") + 1) + shift([+r, +g, +b]).join(","); });
  }
  window.TM = text;
  /* CSS: tô lại toàn bộ, trừ màu báo đúng/sai */
  function css(src) { return src.split("}").map(function (r) { return /\.(good|bad)\b/.test(r) ? r : text(r); }).join("}"); }
  if (ok) {
    if (window.CSS_GOC) { var st = document.createElement("style"); st.textContent = css(window.CSS_GOC).replace(/url\((["']?)(?=fonts\/)/g, "url($1" + ROOT + "shared/"); document.head.appendChild(st); }
    else Array.prototype.forEach.call(document.querySelectorAll("style"), function (s) { s.textContent = css(s.textContent); });
  }
  function recolor(root) { if (!ok) return; Array.prototype.forEach.call(root.querySelectorAll("[fill],[stroke],[stop-color],[style]"), function (e) {
    ["fill", "stroke", "stop-color", "style"].forEach(function (k) { var v = e.getAttribute(k); if (v && /#|rgb/.test(v)) e.setAttribute(k, text(v)); }); }); }
  /* tên + logo: chữ tự thu nhỏ cho vừa ô, không giới hạn số ký tự */
  function fitText(box, max) { var s = box.firstChild; var f = max; s.style.fontSize = f + "px"; while (f > 6 && (box.scrollHeight > box.clientHeight + 1 || s.offsetWidth > box.clientWidth + 1)) { f -= .5; s.style.fontSize = f + "px"; } }
  function name(box, max) { if (!box || !T.ten) return; box.textContent = ""; var s = document.createElement("span"); s.className = "ttten"; s.style.textWrap = "balance"; s.textContent = T.ten; box.appendChild(s); fitText(box, max); }
  function logo(box) { if (!box || !T.logo) return; box.textContent = ""; var i = document.createElement("img"); i.alt = "logo"; i.src = /^(https?:|data:|file:|\/)/.test(T.logo) ? T.logo : ROOT + T.logo; box.appendChild(i); }
  function brand() { var home = !!document.getElementById("nameSlot"); logo(document.getElementById("logoSlot")); name(document.getElementById(home ? "nameSlot" : "infoSlot"), home ? 30 : 22); }
  window.BRAND = function () { brand(); if (document.fonts) document.fonts.ready.then(brand); };
  window.RECOLOR = recolor;
})();
