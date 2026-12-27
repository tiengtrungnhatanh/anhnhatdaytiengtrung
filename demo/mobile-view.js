(() => {
  const phone = matchMedia('(max-width: 700px), (any-pointer: coarse) and (max-width: 1400px)');
  const style = document.createElement('style');
  style.textContent = `
    @media (max-width: 700px), (any-pointer: coarse) and (max-width: 1400px) {
      html,body { width:100%!important; height:100%!important; overflow:hidden!important; margin:0!important; -webkit-text-size-adjust:100%; text-size-adjust:100% }
      body { position:fixed!important; inset:0!important; contain:layout paint }
    }
    .phone-tip { display:none!important }
    @media (orientation:portrait) and (max-width:700px), (orientation:portrait) and (any-pointer:coarse) and (max-width:1400px) {
      .phone-tip { display:flex!important; align-items:flex-start; gap:10px; position:fixed; z-index:2147483647; top:calc(12px + env(safe-area-inset-top,0px)); left:50%; transform:translateX(-50%); width:min(430px,94vw); box-sizing:border-box; background:#fffaf3; border:1px solid #dfd5f6; color:#302953; padding:14px 42px 14px 14px; border-radius:18px; box-shadow:0 5px 18px #25154f24; font:500 14px/1.45 system-ui,sans-serif; text-align:left; max-height:30vh; overflow:auto }
      .phone-tip strong { display:block; font:700 15px/1.35 system-ui,sans-serif; margin-bottom:5px }
      .phone-tip button { position:absolute; right:0; top:0; padding:0; margin:0; border:0; width:42px; height:42px; background:transparent; color:#534283; font:24px/1 system-ui,sans-serif }
    }`;
  document.head.append(style);
  function init() {
    const tip = document.createElement('aside');
    tip.className = 'phone-tip';
    tip.innerHTML = '<span aria-hidden="true">📱</span><div><strong>Vui lòng xoay ngang điện thoại để xem bài giảng.</strong>Để trải nghiệm đầy đủ các tính năng tương tác, bạn nên sử dụng máy tính.</div><button type="button" aria-label="Đóng thông báo">×</button>';
    tip.querySelector('button').onclick = () => tip.remove();
    document.body.append(tip);
    if (phone.matches) window.dispatchEvent(new Event('resize'));
  }
  document.addEventListener('DOMContentLoaded', init, {once:true});
})();
