/* khu thương hiệu: đọc config.js (window.BRAND) và tự co chữ cho vừa khung */
(() => {
  const B = window.BRAND || {}, box = document.getElementById('brand'); if (!box) return;
  const logo = document.getElementById('bLogo'), nm = document.getElementById('bName'), sl = document.getElementById('bSlogan');
  const ph = !!B.placeholder; box.classList.toggle('ph', ph);
  nm.textContent = ph ? 'Tên giáo viên' : (B.name || ''); sl.textContent = ph ? 'Khẩu hiệu' : (B.slogan || '');
  nm.hidden = !nm.textContent; sl.hidden = !sl.textContent;
  if (B.logo) { logo.innerHTML = '<img alt="" draggable="false" src="' + B.logo + '">'; logo.hidden = false; } else logo.hidden = !ph;
  box.hidden = !ph && !B.name && !B.slogan && !B.logo;
  /* chọn cỡ chữ lớn nhất mà tên + khẩu hiệu vẫn nằm vừa khung */
  const fit = () => {
    const room = 66;
    for (let ns = 24; ns >= 13; ns--) for (let ss = 16; ss >= 11; ss--) {
      nm.style.fontSize = ns + 'px'; sl.style.fontSize = ss + 'px';
      const h = (nm.hidden ? 0 : nm.scrollHeight) + (sl.hidden ? 0 : sl.scrollHeight) + (nm.hidden || sl.hidden ? 0 : 3);
      if (h <= room) return;
    }
  };
  if (!box.hidden && !ph) { nm.style.maxHeight = sl.style.maxHeight = 'none'; fit(); }
  /* tiêu đề dài: co lại để không đè lên khu thương hiệu */
  const head = document.getElementById('head');
  const shrink = () => {
    const h1 = head.querySelector('h1'); if (!h1) return; h1.style.fontSize = '';
    const lim = box.hidden ? 1560 : 1110; let s = 38;
    const r = () => (h1.getBoundingClientRect().right - document.getElementById('stage').getBoundingClientRect().left) / (document.getElementById('stage').getBoundingClientRect().width / 1600);
    while (r() > lim && s > 22) { s--; h1.style.fontSize = s + 'px'; }
  };
  new MutationObserver(shrink).observe(head, { childList: true }); shrink();
})();
