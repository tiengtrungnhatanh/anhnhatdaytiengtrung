/* BẢN DÙNG THỬ: chỉ giữ một số trang tiêu biểu nhất; không mục lục, không bảng viết, không nhảy trang */
(() => {
  const KEEP = [1, 3, 7, 9, 11, 12, 39, 60, 61, 62, 78, 86];            // số trang gốc (bắt đầu từ 1)
  const OK = KEEP.map(n => n - 1).filter(i => i < PAGES.length);
  const css = document.createElement('style');
  css.textContent = '#bMenu,#bBoard,#toc,#boardWrap{display:none!important}';
  document.head.append(css);
  window.buildToc = () => {};
  const orig = window.go;
  window.go = n => {
    n = Math.max(0, Math.min(PAGES.length - 1, +n || 0));
    let t;
    if (OK.includes(n)) t = n;
    else if (n >= cur) t = OK.find(i => i >= n); else t = [...OK].reverse().find(i => i <= n);
    if (t === undefined) t = n >= cur ? OK[OK.length - 1] : OK[0];
    orig(t);
    document.getElementById('num').textContent = `${OK.indexOf(t) + 1} / ${OK.length}`;
    try { history.replaceState(null, '', location.pathname); } catch (e) { }
  };
  const st = document.createElement('div'); st.id = 'demotag'; st.textContent = 'BẢN DÙNG THỬ'; document.getElementById('stage').append(st);
  go(0);
})();
