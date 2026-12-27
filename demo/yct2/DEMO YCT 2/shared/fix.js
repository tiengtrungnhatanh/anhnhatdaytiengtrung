/* YCT2 · bản sửa: ví dụ từ mới, truyện có trình phát, thanh nhiệm vụ, ném tẩy UFO, vòng quay tranh, cây táo... */
window.FIX=function(Y){
'use strict';
var el=Y.el,add=Y.add,btn=Y.btn,vis=Y.vis,good=Y.good,bad=Y.bad,tone=Y.tone,confetti=Y.confetti,tri=Y.tri,popup=Y.popup,closePop=Y.closePop,R=Y.R,A=Y.answer,L=Y.L,play=Y.play,stopAudio=Y.stopAudio;
var IMGP='../shared/img/';
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
var css=document.createElement('style');css.textContent=[
'.vis.askimg:has(img[src*="yc_wcstrip"]),.vis.askimg:has(img[src*="yc_rabbits"]){width:760px!important;height:300px!important}.vis.askimg img[src*="yc_wcstrip"],.vis.askimg img[src*="yc_rabbits"]{width:100%!important;height:100%!important;object-fit:contain!important;border-radius:20px}',
/* lật thẻ: không dùng 3D (bị đảo chữ), đổi mặt trực tiếp */
'.fci{transform:none!important;transform-style:flat!important;transition:none!important}',
'.fc .ff.back{transform:none!important;display:none}.fc.on .ff.front{display:none}.fc.on .ff.back{display:flex;animation:fxflip .45s}.fc:not(.on) .ff.front{animation:fxflip .45s}',
'@keyframes fxflip{from{transform:perspective(600px) rotateY(88deg)}to{transform:none}}',
/* bóng bay: chữ ở giữa thân bóng */
'.bal span{top:3%!important;bottom:auto!important;height:68%!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;line-height:1.05;font-size:46px!important;padding:0 18px 0 26px!important;box-sizing:border-box}',
/* thanh nhiệm vụ + mẹo */
'.taskbar{display:flex;align-items:center;gap:16px;background:#fff8dc;border:4px solid #ffd36b;border-radius:28px;padding:4px 22px;font-size:26px;font-weight:800;color:#5b4630;max-width:1500px;box-shadow:0 4px 0 rgba(0,0,0,.08);line-height:1.25;margin-bottom:4px}',
'.taskbar i{font-style:normal;font-size:36px}.taskbar b{color:#e0603c}',
'.tipc{align-self:flex-end;display:flex;align-items:center;gap:8px;font-size:24px;color:#7a6a58;background:#fffdf3;border:3px dashed #ffd36b;border-radius:20px;padding:4px 16px;max-width:760px;margin:6px 20px 0 0;font-weight:700}.tipc i{font-style:normal;font-size:30px}',
/* ví dụ từ mới */
'.exwrap{display:flex;gap:40px;align-items:center;justify-content:center;width:1500px}',
'.expic{width:470px;height:470px;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:46px;box-shadow:var(--sh);flex:none}.expic .vis{width:400px;height:400px}',
'.exinfo{display:flex;flex-direction:column;gap:18px;width:900px}',
'.exword{display:flex;align-items:center;gap:26px;background:#fff;border-radius:36px;padding:10px 36px;box-shadow:var(--sh);cursor:pointer}.exword .zhb{text-align:center}.exword .zh{font-size:96px;line-height:1.1}.exword .py{font-size:38px}.exword .vi{font-size:32px}',
'.exsent{display:flex;align-items:center;gap:20px;background:#fffdf5;border:4px solid #ffe0a8;border-radius:30px;padding:10px 30px;cursor:pointer;box-shadow:0 6px 0 rgba(0,0,0,.07)}.exsent .zh{font-size:52px}.exsent .py{font-size:28px}.exsent .vi{font-size:26px}.exsent.off{opacity:.12;transform:scale(.97)}.exsent.talking{border-color:#ff9d3f;background:#fff1d8}',
'.exsent .sp{font-size:48px;flex:none}',
'.exhint{font-size:26px;color:#8a7a96;font-weight:700}',
'.mascot{display:none!important}',
'.trcz .tr-studio{display:flex;gap:30px;align-items:stretch;justify-content:center;width:1460px;height:520px;margin:2px auto 0}',
'.tr-left{flex:0 0 600px;background:#fffdf7;border:4px solid #ffe0a8;border-radius:36px;padding:18px 20px;box-shadow:0 8px 22px rgba(90,60,30,.08);display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box}',
'.tr-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;align-content:start}',
'.tr-grid.c4{grid-template-columns:repeat(4,1fr)}',
'.tr-grid.compact{gap:9px}.tr-grid.compact .tr-tile{height:84px;border-radius:18px}.tr-grid.compact .tz{font-size:36px}.tr-grid.compact .tp{font-size:16px}',
'.tr-tile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;height:106px;border-radius:22px;background:#fff;border:3px solid #efe4d6;box-shadow:0 4px 0 #eadcc8;cursor:pointer;padding:6px 4px;transition:transform .15s ease-out,border-color .15s ease-out,background-color .15s ease-out,box-shadow .15s ease-out}',
'.tr-tile:hover{transform:translateY(-2px);border-color:#ffb399}',
'.tr-tile .tz{font-family:Kai,serif;font-size:44px;line-height:1.08;color:#3b2c44;font-weight:700}',
'.tr-tile .tp{font-family:Nunito,sans-serif;font-size:19px;line-height:1.1;color:#d9534f;font-weight:800}',
'.tr-tile.on{background:#fff0e6;border-color:#ff7d6b;box-shadow:0 4px 0 #ff7d6b,0 0 0 4px rgba(255,125,107,.18);transform:scale(1.04);z-index:2}',
'.tr-tile.on .tz{color:#b83222}',
'.tr-tile.done::after{content:"\\2713";position:absolute;right:6px;top:4px;width:24px;height:24px;border-radius:50%;background:#3cb371;color:#fff;font-size:15px;font-weight:900;display:flex;align-items:center;justify-content:center}',
'.tr-nav{display:flex;align-items:center;justify-content:space-between;padding-top:10px;border-top:2px dashed #f0e0c8}',
'.tr-nav .tr-cnt{font-size:24px;font-weight:800;color:#6e5a47}',
'.tr-nav .btn{min-height:46px;padding:4px 20px;font-size:22px}',
'.tr-right{flex:0 0 680px;background:#fff;border:4px solid #ffe0a8;border-radius:36px;padding:14px 26px;box-shadow:0 8px 22px rgba(90,60,30,.08);display:flex;flex-direction:column;align-items:center;justify-content:space-between;box-sizing:border-box}',
'.tr-head{display:flex;align-items:center;justify-content:space-between;width:100%;padding:0 6px}',
'.tr-cur{display:flex;align-items:baseline;gap:16px}',
'.tr-cur .cz{font-family:Kai,serif;font-size:50px;color:#3b2c44;line-height:1}',
'.tr-cur .cp{font-family:Nunito,sans-serif;font-size:38px;color:#e0553d;font-weight:900;line-height:1}',
'.tr-head .btn{min-height:46px;padding:4px 18px;font-size:22px}',
'.tr-canvas-box{position:relative;width:360px;height:360px;border-radius:26px;overflow:hidden;box-shadow:inset 0 0 0 3px #f3c6bc,0 6px 16px rgba(90,60,30,.09);background:#fff;flex:none}',
'.tr-canvas-box canvas{display:block;width:360px;height:360px;touch-action:none;cursor:crosshair}',
'.tr-tools{display:flex;align-items:center;justify-content:center;gap:10px;width:100%}',
'.tr-tools .sw{width:38px;height:38px;border-radius:50%;border:3px solid #e6d8c5;cursor:pointer;transition:transform .14s ease-out,box-shadow .14s ease-out;flex:none}',
'.tr-tools .sw.on{transform:scale(1.16);border-color:#3b2c44;box-shadow:0 0 0 3px rgba(59,44,68,.18)}',
'.tr-tools .btn{min-height:46px;padding:4px 18px;font-size:22px}',
/* truyện */
'.stwrap{display:flex;gap:34px;width:1520px;height:480px;align-items:stretch}',
'.stpic{flex:1.25;border-radius:44px;overflow:hidden;box-shadow:var(--sh);position:relative;background:linear-gradient(135deg,#fff3dc,#dff1ff)}.stpic img.bg{position:absolute;inset:-30px;width:calc(100% + 60px);height:calc(100% + 60px);object-fit:cover;filter:blur(26px) saturate(1.2);opacity:.55}.stpic img.st{position:relative;width:100%;height:100%;object-fit:contain;transition:opacity .2s ease-out}',
'.stpic .sp{display:none!important}',
'.sttext{flex:1;background:#fffdf5;border:5px solid #ffe0a8;border-radius:44px;padding:20px 34px;overflow:hidden;display:flex;flex-direction:column;gap:14px;justify-content:center}',
'.sttext .ttl{font-size:36px;font-weight:900;color:#e0603c}.sttext .ln{cursor:pointer;border-radius:18px;padding:4px 10px}.sttext .ln:hover{background:#fff1d8}.sttext .zh{font-size:56px}.sttext .py{font-size:26px}.sttext .vi{font-size:24px}',
'.stbar{display:flex;align-items:center;gap:12px;background:#fff;border-radius:40px;padding:10px 26px;box-shadow:var(--sh);width:1380px}.stbar .btn{padding:6px 20px;font-size:28px}.stbar input[type=range]{flex:1;height:14px;accent-color:#ff7d6b}.stbar .tm{font-size:26px;font-weight:800;min-width:150px;text-align:center;color:#5b4630}',
'.stdots{display:flex;gap:8px}.stdots .dot{width:46px;height:46px;font-size:24px}',
/* ném tẩy UFO */
'.ufoarea{zoom:.86;position:relative;width:1500px;height:480px;background:linear-gradient(#1c1b4b,#3a3a8f 55%,#6a5acd);border-radius:44px;overflow:hidden;box-shadow:var(--sh)}',
'.ufoarea .stars{position:absolute;inset:0;background-image:radial-gradient(2px 2px at 10% 20%,#fff,transparent),radial-gradient(2px 2px at 40% 12%,#fff,transparent),radial-gradient(3px 3px at 70% 25%,#ffe9a0,transparent),radial-gradient(2px 2px at 90% 10%,#fff,transparent),radial-gradient(2px 2px at 25% 40%,#fff,transparent)}',
'.ufo{position:absolute;top:14px;left:0;width:120px;transition:left .5s ease;z-index:3;filter:drop-shadow(0 8px 6px rgba(0,0,0,.4))}',
'.beam{position:absolute;top:80px;width:200px;height:250px;background:linear-gradient(rgba(255,244,160,.75),rgba(255,244,160,0));clip-path:polygon(30% 0,70% 0,100% 100%,0 100%);opacity:0;transition:left .5s ease,opacity .3s;z-index:2}.beam.on{opacity:1}',
'.ufoarea .pad{position:absolute;bottom:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fffdf5;border-radius:30px;width:230px;height:290px;font-size:40px;line-height:1.75;font-weight:800;text-align:center;transition:transform .5s,box-shadow .3s;z-index:1;padding:6px}',
'.ufoarea .pad .vis{width:170px;height:150px}.ufoarea .pad.up{transform:translateY(-70px) scale(1.06);box-shadow:0 0 40px 12px #fff3a0;z-index:4}',
'.th-bowl{background:linear-gradient(#caa56a,#a67c3d)!important}.th-bowl .stars{display:none}.th-eraser{background:linear-gradient(#c9ecff,#9ad7a0)!important}.th-eraser .stars{display:none}.th-bowl .pad,.th-eraser .pad{border:4px solid #d9b27a}.th-bowl .pad.up{transform:rotate(-6deg) translateY(-24px)}.th-eraser .pad.up{transform:translateY(-40px) scale(1.1)}.th-bowl .ufo,.th-eraser .ufo{width:70px;top:26px}.talkpair{zoom:.8;display:flex;align-items:flex-end;gap:30px;width:1500px;justify-content:center}.talkpair .who{width:150px;height:150px}',
'.bub2{position:relative;background:#fff;border:5px solid #ffd36b;border-radius:34px;padding:10px 30px;font-size:44px;min-width:360px;text-align:center;box-shadow:0 6px 0 rgba(0,0,0,.08)}.bub2 .py{font-size:24px}.bub2 b{display:block;font-size:22px;color:#e0603c}',
'.bub2 .fill{display:inline-block;min-width:150px;border-bottom:5px dashed #ff9d3f;color:#e0603c;font-weight:900}',
/* vòng quay có tranh */
'.wbwheel.pic{background:#fff}.wbwheel.pic .seg{position:absolute;left:50%;top:50%;width:0;height:0}.wbwheel.pic .seg .vis{position:absolute;width:150px;height:150px;left:-75px;top:-285px}',
'.wbwheel.pic .line{position:absolute;left:50%;top:50%;width:2px;height:310px;background:#d9c4a0;transform-origin:0 0}',
'.wbwheelbox{zoom:.82}.spres{display:flex;flex-direction:column;align-items:center;gap:10px;min-height:340px}.spres .vis{width:230px;height:230px}',
/* cây bộ thủ */
'.wbtree{position:relative;width:1060px;height:600px;flex:none;zoom:.8}.wbtree svg{position:absolute;left:0;top:0}',
'.apple{position:absolute;width:112px;height:112px;margin:-56px 0 0 -56px;border:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8a8a,#d62828 70%);box-shadow:0 7px 0 #8d1b1b,inset 0 0 0 5px rgba(255,255,255,.18);color:#fff;font-family:Kai,serif;font-size:60px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .2s}',
'.apple:before{content:"";position:absolute;left:50%;top:-16px;width:26px;height:20px;background:#3a8f3a;border-radius:0 100% 0 100%;transform:translateX(-10%)}.apple:hover{transform:scale(1.1)}',
'.apple.ok{background:radial-gradient(circle at 35% 30%,#fff3a0,#ffc400 70%);box-shadow:0 7px 0 #b88700;color:#5b2a06}.apple.shake{animation:wbshake .4s}',
'.sk-sky .apple{border-radius:55% 55% 48% 48%;background:#fff;color:#2c5282;box-shadow:0 8px 0 #bcd4ea;width:150px;margin-left:-75px}.sk-sky .apple:before{display:none}.sk-balloon .apple{border-radius:50% 50% 46% 46%;width:118px;height:140px;margin-top:-70px}.sk-balloon .apple:before{left:50%;top:auto;bottom:-14px;width:10px;height:22px;background:#999;border-radius:4px}.sk-balloon .apple:nth-child(3n+2){background:radial-gradient(circle at 35% 30%,#a8d8ff,#2f80d8 70%);box-shadow:0 7px 0 #1b4f8d}.sk-balloon .apple:nth-child(3n){background:radial-gradient(circle at 35% 30%,#c9f5a3,#4caf50 70%);box-shadow:0 7px 0 #2c6e2f}.sk-sun .apple{background:radial-gradient(circle at 35% 30%,#fff3a0,#ffb300 70%);box-shadow:0 7px 0 #b36b00,0 0 0 8px #ffd54f55;color:#5b2a06}.sk-sun .apple:before{display:none}.sk-sky .apple.ok,.sk-balloon .apple.ok,.sk-sun .apple.ok{background:radial-gradient(circle at 35% 30%,#d4ffd8,#34b36b 70%);box-shadow:0 7px 0 #1d7a46;color:#fff}.radcard{background:#fff;border:5px solid #ffd36b;border-radius:34px;padding:16px 30px;text-align:center;box-shadow:var(--sh);width:340px}.radcard .big2{font-size:150px;font-family:Kai,serif;line-height:1.1;color:#d62828}.radcard small{display:block;font-size:26px;color:#7a6a58;font-weight:700}',
/* nối cột có tranh + chuyển mượt bài tập chuẩn YCT3 */
'.wbhub{zoom:.72}.taskbar+.match{height:calc(100% - 74px)!important}.mi[style*="row"] .vis{width:90px;height:90px;min-height:0;flex:none}',
'.mi .mimg{width:92px;height:92px;flex:none;margin-right:16px}.mi.hasimg{flex-direction:row!important;gap:6px;padding-left:16px!important}',
'.soundError{position:absolute;left:50%;bottom:110px;transform:translateX(-50%);background:#3b2c22;color:#fff8ee;padding:12px 26px;border-radius:999px;font-size:24px;font-weight:700;box-shadow:0 10px 24px rgba(0,0,0,.22);z-index:90}',
'.opt,.cell,.mi,.dot,.btn{transition:transform .16s ease-out,background-color .16s ease-out,border-color .16s ease-out,box-shadow .16s ease-out}',
'.opt:focus-visible,.cell:focus-visible,.mi:focus-visible,.btn:focus-visible{outline:4px solid var(--coral,#ff7d6b);outline-offset:2px}',
'.opt.right{transform:scale(1.03)}',
/* cố định khung bài tập + ảnh không bị nhảy khi chuyển câu */
'.slide.trcz{justify-content:flex-start!important;padding-top:10px!important}',
'.vis.askimg{flex:none!important;min-height:240px!important;display:flex!important;align-items:center!important;justify-content:center!important}',
/* trò chơi nhảy đập gạch: căn giữa chữ không tràn + hiệu ứng chạy nhảy */
'.jumpworld .brick{display:flex!important;align-items:center!important;justify-content:center!important;padding:10px 18px!important;min-width:240px!important;height:132px!important;line-height:1.15!important;white-space:nowrap!important}',
'.jumpworld .brick .zh{font-size:56px!important;line-height:1.15!important;display:inline-flex!important;align-items:center!important;justify-content:center!important}',
'.jumpworld .brick.l3 .zh{font-size:48px!important}',
'.jumpworld .brick.l4 .zh{font-size:38px!important}',
'.jumpworld .brick ruby rt{font-size:19px!important;line-height:1!important}',
'.jumpworld .hero{height:240px!important;width:auto!important;background:transparent!important;filter:drop-shadow(0 8px 10px rgba(0,0,0,.18))}',
'.jumpworld .hero.run{animation:kidrun .22s ease-in-out infinite}',
'.jumpworld .hero.hop{bottom:270px!important;animation:kidhop .34s cubic-bezier(.25,.9,.35,1.2) forwards}',
'@keyframes kidrun{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-18px) rotate(5deg)}}',
'@keyframes kidhop{0%{transform:scale(1.08,.9)}45%{transform:scale(.94,1.1) translateY(-18px)}100%{transform:scale(1,1)}}',
'@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}'
].join('');document.head.appendChild(css);

/* ---------- đọc câu: âm thật nếu có, nếu không dùng giọng máy ---------- */
function tts(z){}
function sayX(x){stopAudio();if(x.c&&x.t){play(x.t,x.c[0],x.c[1]);return}var k=(x.zh||'').replace(/[^一-鿿]/g,''),a=window.AUDIO&&window.AUDIO[k];if(a)play(a[0],a[1],a[2])}
Y.sayX=sayX;

/* ---------- thanh nhiệm vụ / mẹo cho mọi dạng bài ---------- */
function decorate(root,d){
  if(d&&d.t==='trace')root.classList.add('trcz');
  if(!d||typeof d!=='object'||(!d.task&&!d.tip&&['pick','bank','match','order'].indexOf(d.t)<0))return;
  function put(){
    if(d.task&&!root.querySelector('.taskbar')){var b=el('div','taskbar','<i>'+IC.target+'</i><span>'+d.task+'</span>');root.insertBefore(b,root.firstChild)}
    if(d.tip&&!root.querySelector('.tipc'))root.appendChild(el('div','tipc','<i>'+IC.bulb+'</i><span>'+d.tip+'</span>'))
    if(!(window.LESSON&&LESSON.no===12)&&d.t==='pick'&&!root.querySelector('.mascot')){if(getComputedStyle(root).position==='static')root.style.position='relative';
      var m=el('div','mascot','<img src="../shared/img/'+(window.LESSON&&LESSON.xn?'x'+('0'+LESSON.no).slice(-2)+'_'+((JSON.stringify(d).length%LESSON.xn)+1):'cv'+(window.LESSON&&LESSON.no||1))+'.webp" alt="" onerror="this.onerror=null;this.src=\'../shared/img/cv'+(window.LESSON&&LESSON.no||1)+'.webp\'"><b class="zh">加油！</b>');root.appendChild(m)}}
  var busy=false,tmr;
  function fit(){if(busy)return;busy=true;try{
    if(root.classList.contains('trcz')||root.querySelector('.match')){busy=false;return}
    var kids=[].slice.call(root.children);
    var tot=0;kids.forEach(function(c){tot+=c.offsetHeight+10});
    var av=root.clientHeight-8;
    if(tot>av&&av>200){var z=Math.max(.55,av/tot);kids.forEach(function(c){if(!c.classList.contains('taskbar')&&!c.classList.contains('tipc'))c.style.zoom=z})}
  }catch(e){}busy=false}
  put();fit();
  try{var mo=new MutationObserver(function(){clearTimeout(tmr);tmr=setTimeout(function(){mo.disconnect();put();fit();mo.observe(root,{childList:true})},16)});mo.observe(root,{childList:true})}catch(e){}}
function wrapAll(){Object.keys(R).forEach(function(k){var f=R[k];if(typeof f!=='function'||f.__w)return;var g=function(root,d){var r=f.apply(this,arguments);try{decorate(root,d)}catch(e){}return r};g.__w=1;R[k]=g})}

/* ---------- ví dụ từ mới: tranh của từ + câu có âm thanh ---------- */
R.example=function(root,d){var w=d.w,timers=[];
  var wrap=el('div','exwrap'),pic=el('div','expic');add(pic,vis(w.img));
  var info=el('div','exinfo');
  var wd=el('div','exword','<div class="zhb"><div class="zh">'+w.zh+'</div><div class="py">'+w.py+'</div></div><div class="vi">'+w.vi+'</div>');
  wd.onclick=function(){if(w.c)play(L.track,w.c[0],w.c[1])};add(info,wd);
  var cards=[];
  d.ex.forEach(function(x,i){var c=el('div','exsent off',(x.c?'<span class="sp">'+IC.spk+'</span>':'')+'<div>'+tri(x)+'</div>');
    c.onclick=function(){timers.forEach(clearTimeout);cards.forEach(function(o){o.classList.remove('talking')});c.classList.add('talking');sayX(x)};cards.push(c);info.appendChild(c)});
  if(!d.ex.length)add(info,el('div','exhint','Bấm vào từ để nghe, rồi bé tự đặt một câu với từ này nhé!'));
  add(wrap,pic,info);add(root,wrap);
  var n=0;function step(){var c=cards[n];if(!c)return false;n++;c.classList.remove('off');c.classList.add('pop');cards.forEach(function(o){o.classList.remove('talking')});c.classList.add('talking');sayX(d.ex[n-1]);return true}
  timers.push(setTimeout(step,300));
  return {next:function(){timers.forEach(clearTimeout);return step()},leave:function(){timers.forEach(clearTimeout);stopAudio();try{speechSynthesis.cancel()}catch(e){}}}};

/* ---------- truyện: tranh động + chữ + trình phát ---------- */
R.story=function(root,d){
  var P=d.panels,t0=P[0].c[0],t1=P[P.length-1].c[1],k=-1,au=new Audio('../shared/a/'+d.track+'.mp3'),raf=0,playing=false;
  if(Y.registerMedia)Y.registerMedia(au);
  au.volume=Y.vol();
  var wrap=el('div','stwrap'),pic=el('div','stpic'),txt=el('div','sttext');add(wrap,pic,txt);
  var bar=el('div','stbar');
  var bPrev=btn('', 'left',function(){go(Math.max(0,k-1),true)}),bBack=btn('−5s',null,function(){seek(au.currentTime-5)}),
      bPlay=btn('Phát','play',toggle,'pri'),bFw=btn('+5s',null,function(){seek(au.currentTime+5)}),bNext=btn('','right',function(){go(Math.min(P.length-1,k+1),true)});
  var rng=el('input');rng.type='range';rng.min=0;rng.max=1000;rng.value=0;var tm=el('div','tm','0:00');
  rng.oninput=function(){seek(t0+(t1-t0)*rng.value/1000)};
  add(bar,bPrev,bBack,bPlay,bFw,bNext,rng,tm);
  var dots=el('div','stdots');P.forEach(function(_,j){var b=el('button','dot',j+1);b.onclick=function(){go(j,true)};dots.appendChild(b)});
  var col=el('div','');col.style.cssText='display:flex;flex-direction:column;align-items:center;gap:14px';add(col,wrap,bar,dots);add(root,col);
  function fmt(s){s=Math.max(0,s|0);return (s/60|0)+':'+('0'+s%60).slice(-2)}
  function show(j){if(j===k)return;k=j;var p=P[j];pic.innerHTML='';var bg=el('img','bg');bg.src=IMGP+p.img+'.webp';pic.appendChild(bg);var im=el('img','st');im.src=IMGP+p.img+'.webp';pic.appendChild(im);
    for(var s=0;s<4;s++){var sp=el('img','sp');sp.src=IMGP+(s%2?'star':'heart')+'.webp';sp.style.cssText='left:'+(8+s*24)+'%;top:'+(8+(s%2)*60)+'%;animation-delay:'+(s*.7)+'s';pic.appendChild(sp)}
    var h=(j===0&&d.title?'<div class="ttl">'+(d.title.zh||'')+' · '+(d.title.vi||'')+'</div>':'');
    txt.innerHTML=h+p.b.map(function(x){return '<div class="ln">'+tri(x)+'</div>'}).join('');
    [].forEach.call(txt.querySelectorAll('.ln'),function(e){e.onclick=function(){seek(p.c[0]);if(!playing)toggle()}});txt.style.zoom=1;var zz=1;while(txt.scrollHeight>txt.clientHeight+2&&zz>.45){zz-=.05;txt.style.zoom=zz}
    [].forEach.call(dots.children,function(b,i){b.classList.toggle('on',i===j)});pic.classList.toggle('playing',playing)}
  function which(t){var j=0;for(var i=0;i<P.length;i++)if(t>=P[i].c[0]-0.05)j=i;return j}
  function tick(){raf=requestAnimationFrame(function(){var t=au.currentTime;if(t>=t1){au.pause();playing=false;bPlay.querySelector('span').textContent='Phát lại';pic.classList.remove('playing');rng.value=1000;tm.textContent=fmt(t1-t0)+' / '+fmt(t1-t0);good();return}
    show(which(t));rng.value=Math.max(0,Math.min(1000,1000*(t-t0)/(t1-t0)));tm.textContent=fmt(t-t0)+' / '+fmt(t1-t0);if(playing)tick()})}
  function seek(t){t=Math.max(t0,Math.min(t1-.2,t));au.currentTime=t;show(which(t));rng.value=1000*(t-t0)/(t1-t0);tm.textContent=fmt(t-t0)+' / '+fmt(t1-t0)}
  function go(j,auto){seek(P[j].c[0]);if(auto&&!playing)toggle()}
  function toggle(){if(playing){au.pause();playing=false;bPlay.querySelector('span').textContent='Tiếp tục';pic.classList.remove('playing');cancelAnimationFrame(raf)}
    else{stopAudio(au);if(au.currentTime<t0||au.currentTime>=t1-.3)au.currentTime=t0;au.volume=Y.vol();au.play().catch(function(){});playing=true;bPlay.querySelector('span').textContent='Tạm dừng';pic.classList.add('playing');tick()}}
  var m=el('span');tm.textContent='0:00 / '+fmt(t1-t0);
  au.currentTime=t0;show(0);
  return {next:function(){if(k<P.length-1){go(k+1,true);return true}return false},leave:function(){au.pause();playing=false;cancelAnimationFrame(raf)}}};
A.story=undefined;delete A.story;

/* ---------- ném tẩy: UFO bắt cóc ---------- */
var UFO='<svg viewBox="0 0 200 110"><ellipse cx="100" cy="46" rx="44" ry="38" fill="#a8e6ff" opacity=".9"/><ellipse cx="100" cy="64" rx="92" ry="30" fill="#c9ced8"/><ellipse cx="100" cy="60" rx="92" ry="24" fill="#e6e9f0"/><g fill="#ffd93d"><circle cx="40" cy="64" r="7"/><circle cx="70" cy="72" r="7"/><circle cx="100" cy="75" r="7"/><circle cx="130" cy="72" r="7"/><circle cx="160" cy="64" r="7"/></g><circle cx="100" cy="36" r="13" fill="#7ed957"/><circle cx="95" cy="33" r="3" fill="#222"/><circle cx="106" cy="33" r="3" fill="#222"/></svg>';
R.eraser=function(root,d){
  var pat=d.pat||{pre:'我可以',post:'吗？',py:'Wǒ kěyǐ … ma?',vi:'Mình … được không?',reply:['可以。','不可以。']};
  var area=el('div','ufoarea');area.appendChild(el('div','stars'));
  var ufo=el('div','ufo',UFO),beam=el('div','beam');area.appendChild(beam);area.appendChild(ufo);
  var n=d.cells.length,pw=Math.min(230,(1440/n)-14),pads=[];
  d.cells.forEach(function(t,i){var c=typeof t==='string'?{zh:t}:t;var p=el('div','pad');p.style.width=pw+'px';p.style.left=(30+i*(1440/n)+((1440/n)-pw)/2)+'px';if(c.img)add(p,vis(c.img));p.appendChild(el('div','zh',c.zh));area.appendChild(p);pads.push(p)});
  var say=el('div','talkpair');
  var q=el('div','bub2','<b>Bé A hỏi</b><span class="zh">'+pat.pre+'<span class="fill">　?　</span>'+pat.post+'</span><div class="py">'+pat.py+'</div>');
  var ans=el('div','bub2','<b>Bé B trả lời</b><span class="zh">'+pat.reply.join(' / ')+'</span><div class="py">'+pat.vi+'</div>');
  var a1=el('img','who');a1.src=IMGP+'a18.webp';a1.style.cssText='width:170px;height:170px;object-fit:contain';
  add(say,q,a1,ans);
  var run=false;
  function slot(i){var x=30+i*(1440/n)+(1440/n)/2;return x}
  var go=btn('UFO chọn hình!','target',function(){if(run)return;run=true;pads.forEach(function(p){p.classList.remove('up')});beam.classList.remove('on');
    var seq=[],steps=9+(Math.random()*n|0);var prev=-1;for(var s=0;s<steps;s++){var nxt=Math.random()*n|0;if(n>1&&nxt===prev)nxt=(nxt+1)%n;prev=nxt;seq.push(nxt)}var k=0;
    (function hop(){var i=seq[k];ufo.style.left=(slot(i)-60)+'px';tone(380+i*50,0,.08);if(++k<seq.length)setTimeout(hop,320);else setTimeout(function(){beam.style.left=(slot(i)-100)+'px';beam.classList.add('on');setTimeout(function(){pads[i].classList.add('up');tone(900,0,.25);
      var z=(typeof d.cells[i]==='string'?d.cells[i]:d.cells[i].zh);q.querySelector('.zh').innerHTML=pat.pre+'<span class="fill">'+z+'</span>'+pat.post;confetti(10);try{Y.sayX({zh:pat.pre+z+pat.post})}catch(e){}run=false},600)},420)})()},'pri');
  ufo.style.left='20px';
  add(root,area,say,go);return {leave:function(){try{speechSynthesis.cancel()}catch(e){}}}};
A.eraser=function(){var c=document.querySelector('.pad.up .zh');var z=c?c.textContent:'';popup('<div class="big">Mẫu câu hỏi – trả lời</div><div class="zh" style="font-size:60px">我可以'+z+'吗？</div><div class="zh" style="font-size:50px">可以。/ 不可以。</div>')};


/* ---------- hỏi đáp có trò chơi: UFO / bowling / ném tẩy ---------- */
R.chat=function(root,d){
  var th=d.theme||'ufo',cells=d.cards,n=cells.length;
  var area=el('div','ufoarea th-'+th);area.appendChild(el('div','stars'));
  var ufo=el('div','ufo',th==='ufo'?UFO:'<div style="font-size:64px;line-height:70px;text-align:center">'+(th==='bowl'?IC.bowl:IC.eraser)+'</div>'),beam=el('div','beam');area.appendChild(beam);area.appendChild(ufo);
  var pw=Math.min(300,(1440/n)-18),pads=[];
  cells.forEach(function(c,i){var p=el('div','pad');p.style.width=pw+'px';p.style.left=(30+i*(1440/n)+((1440/n)-pw)/2)+'px';if(c.img)add(p,vis(c.img));var t=el('div','zh',c.zh);t.style.fontSize=(c.zh.length>10?34:c.zh.length>7?40:48)+'px';t.style.fontWeight='900';p.appendChild(t);area.appendChild(p);pads.push(p)});
  var say=el('div','talkpair');
  var q=el('div','bub2','<b>Bé A hỏi</b><span class="zh">…?</span><div class="py">Bấm nút để chọn câu hỏi</div>');
  var ans=el('div','bub2','<b>Bé B trả lời</b><span class="zh">'+(d.reply||'…')+'</span><div class="py">'+(d.replyvi||'Trả lời thật, rồi hỏi lại bạn.')+'</div>');
  var a1=el('img','who');a1.src=IMGP+'a18.webp';a1.style.cssText='width:170px;height:170px;object-fit:contain';add(say,q,a1,ans);
  var run=false;function slot(i){return 30+i*(1440/n)+(1440/n)/2}
  if(th!=='ufo')area.classList.add('flat');
  var go=btn(th==='ufo'?'UFO chọn hình!':th==='bowl'?'Lăn bóng bowling!':'Chọn câu hỏi!','target',function(){if(run)return;run=true;pads.forEach(function(p){p.classList.remove('up')});beam.classList.remove('on');
    var seq=[];var prev=-1;for(var s=0,m=8+(Math.random()*n|0);s<m;s++){var nxt=Math.random()*n|0;if(n>1&&nxt===prev)nxt=(nxt+1)%n;prev=nxt;seq.push(nxt)}var k=0;
    (function hop(){var i=seq[k];ufo.style.left=(slot(i)-(th==='ufo'?60:35))+'px';tone(380+i*50,0,.08);if(++k<seq.length)setTimeout(hop,360);else setTimeout(function(){if(th==='ufo'){beam.style.left=(slot(i)-100)+'px';beam.classList.add('on')}
      setTimeout(function(){pads[i].classList.add('up');tone(900,0,.25);var c=cells[i];q.querySelector('.zh').innerHTML=c.zh;q.querySelector('.py').textContent=c.py||'';confetti(10);try{Y.sayX({zh:c.zh})}catch(e){}run=false},600)},450)})()},'pri');
  ufo.style.left='20px';add(root,area,say,go);return {leave:function(){try{speechSynthesis.cancel()}catch(e){}}}};
A.chat=function(root,d){popup('<div class="big">Gợi ý trả lời</div><div class="zh" style="font-size:54px;max-width:1300px">'+(d.reply||'')+'</div><div class="vi" style="font-size:34px">'+(d.replyvi||'')+'</div>')};

/* ---------- vòng quay có tranh (như sách) ---------- */
R.spin=function(root,d){
  var page=el('div','wbpaper'),n=d.cells.length,box=el('div','wbwheelbox'),wheel=el('div','wbwheel pic');
  var cols=['#fff0e0','#e8f6ff','#f0ffe6','#ffeaf2','#fff9d8'];
  var st=[];for(var i=0;i<n;i++)st.push(cols[i%cols.length]+' '+(100*i/n)+'% '+(100*(i+1)/n)+'%');wheel.style.background='conic-gradient('+st.join(',')+')';
  d.cells.forEach(function(c,i){var a=360*i/n;var ln=el('div','line');ln.style.transform='rotate('+a+'deg)';wheel.appendChild(ln);
    var sg=el('div','seg');sg.style.transform='rotate('+(a+180/n)+'deg)';var v=vis(c.img);sg.appendChild(v);wheel.appendChild(sg)});
  var hub=el('div','');hub.style.cssText='position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;background:#fff;border:6px solid #ffd36b;z-index:2;display:flex;align-items:center;justify-content:center;font-size:44px';hub.textContent='🎯';
  wheel.appendChild(hub);add(box,wheel,el('div','wbpin'));
  var res=el('div','spres'),rot=0,busy=false;
  var go=btn('Quay!','wheel',function(){if(busy)return;busy=true;res.innerHTML='';var idx=Math.random()*n|0;rot+=360*4+(360-(360*(idx+.5)/n))-(rot%360);wheel.style.transform='rotate('+rot+'deg)';tone(400,0,.3);
    setTimeout(function(){busy=false;var c=d.cells[idx];res.innerHTML='';add(res,vis(c.img));res.appendChild(el('div','zh','<span style="font-size:60px">'+(d.q||'这样可以吗？')+'</span>'));
      var r=el('div','row');[['可以',true],['不可以',false]].forEach(function(o){add(r,btn(o[0],null,function(){if(o[1]===c.ok){good();res.appendChild(el('div','vi','Đúng rồi! '+(c.vi||'')));try{Y.sayX({zh:o[0]})}catch(e){}}else{bad()}}))});res.appendChild(r)},3500)},'pri');
  var side=el('div','wbpaper');side.style.width='560px';add(side,go,res);var row=el('div','row');row.style.gap='50px';add(row,box,side);add(page,row);add(root,page);return {}};
A.spin=function(root,d){popup('<div class="big">Gợi ý</div><div class="zh" style="font-size:44px">Tranh nào đúng luật → 可以<br>Tranh nguy hiểm / sai luật → 不可以</div>')};

/* ---------- cây táo: tìm chữ có bộ thủ (như sách bài 1) ---------- */
R.wbtree=function(root,d){
  var page=el('div','wbpaper'),row=el('div','row');row.style.gap='40px';row.style.flexWrap='nowrap';
  var sk=d.skin||'tree',tree=el('div','wbtree sk-'+sk);
  var BG={tree:'<path d="M470 600 C480 480 470 420 450 330 L610 330 C590 420 580 480 590 600Z" fill="#8a5a2b"/><ellipse cx="530" cy="215" rx="520" ry="205" fill="#5fae4e"/><ellipse cx="300" cy="150" rx="210" ry="120" fill="#79c363" opacity=".7"/><ellipse cx="760" cy="260" rx="230" ry="120" fill="#4b9a3d" opacity=".55"/>',
   sky:'<rect x="20" y="10" width="1020" height="560" rx="60" fill="#bfe6ff"/><circle cx="960" cy="90" r="60" fill="#ffd93d"/><ellipse cx="200" cy="520" rx="260" ry="60" fill="#8fd06a"/><ellipse cx="800" cy="530" rx="300" ry="70" fill="#79c363"/>',
   balloon:'<rect x="20" y="10" width="1020" height="580" rx="60" fill="#e9f7d9"/><path d="M0 590 Q300 520 520 580 T1060 560V600H0Z" fill="#b8e08a"/>',
   sun:'<rect x="20" y="10" width="1020" height="580" rx="60" fill="#fff0c2"/><circle cx="530" cy="300" r="270" fill="#ffe08a" opacity=".6"/>'};
  tree.innerHTML='<svg width="1060" height="600" viewBox="0 0 1060 600">'+(BG[sk]||BG.tree)+'</svg>';
  var cols=d.cols||5,items=d.items,n=items.length,rows=Math.ceil(n/cols),found=0,total=items.filter(function(x){return x.ok}).length;
  var cnt=el('div','wbhint','Tìm được 0 / '+total);
  items.forEach(function(x,i){var r=(i/cols)|0,c=i%cols,m=Math.min(cols,n-r*cols),off=(cols-m)*72;var a=el('button','apple',x.zh);a.style.left=(150+c*190+off+(r%2?60:0))+'px';a.style.top=(80+r*135+(c%2?24:0))+'px';
    a.onclick=function(){if(a.classList.contains('ok'))return;if(x.ok){a.classList.add('ok');tone(820,0,.15);try{Y.sayX({zh:x.zh})}catch(e){}cnt.textContent='Tìm được '+(++found)+' / '+total;if(found===total){good();confetti(24)}}else{a.classList.add('shake');bad();setTimeout(function(){a.classList.remove('shake')},420)}};tree.appendChild(a)});
  var rad=el('div','radcard','<div class="big2">'+d.radical+'</div><small>'+(d.radvi||'')+'</small><small style="margin-top:10px">Ví dụ: '+(d.sample||'')+'</small>');
  var side=el('div','');side.style.cssText='display:flex;flex-direction:column;gap:20px;align-items:center';add(side,rad,cnt);add(row,tree,side);add(page,row);add(root,page);return {}};
A.wbtree=function(root,d){[].forEach.call(root.querySelectorAll('.apple'),function(a,i){if(d.items[i].ok)a.classList.add('ok')})};

/* ---------- nối cột: thêm tranh minh hoạ cho mỗi mục ---------- */
(function(){var orig=R.match;if(!orig)return;
 R.match=function(root,d){var r=orig.apply(this,arguments);try{decorMatch(root,d)}catch(e){}return r};
 function decorMatch(root,d){if(!d.lpics)return;var as=root.querySelectorAll('.col');var cols=[as[0],as[1]];
  [d.lpics,d.rpics].forEach(function(pics,ci){if(!pics||!cols[ci])return;[].forEach.call(cols[ci].children,function(b,i){var k=pics[i];if(!k)return;var v=vis(k);v.classList.add('mimg');b.classList.add('hasimg');b.insertBefore(v,b.firstChild)})})}
})();

/* ---------- Bingo (ôn tập bài 12) ---------- */
(function(){
var c2=document.createElement('style');c2.textContent='.bgo{display:flex;gap:46px;align-items:flex-start;justify-content:center}.bgo .pics{display:grid;grid-template-columns:repeat(3,150px);gap:12px}.bgo .pt{position:relative;background:#fff;border-radius:22px;padding:6px;box-shadow:0 5px 0 rgba(0,0,0,.08);cursor:pointer;border:5px solid transparent}.bgo .pt img{width:128px;height:112px;object-fit:contain;display:block;margin:auto}.bgo .pt .n{position:absolute;left:-8px;top:-8px;width:40px;height:40px;border-radius:50%;background:#8cc63f;color:#fff;font:900 24px/40px Nunito,sans-serif;text-align:center}.bgo .pt.sel{border-color:#ff8a3d;transform:scale(1.06)}.bgo .pt.used{opacity:.35}.bgo .board{display:grid;grid-template-columns:repeat(3,150px);gap:0;border:5px solid #4aa8e0;background:#fff;border-radius:6px}.bgo .cell{height:150px;border:3px solid #7cc3ee;display:flex;align-items:center;justify-content:center;font:900 64px Nunito,sans-serif;color:#3a5a8a;cursor:pointer;position:relative}.bgo .cell.ok{background:#d8f4de}.bgo .cell.ok::after{content:"\\2713";position:absolute;right:10px;top:2px;font-size:44px;color:#2da05a}.bgo .side{width:420px;display:flex;flex-direction:column;gap:16px;align-items:center}.bgo .call{background:#fff;border-radius:26px;padding:14px 26px;min-height:150px;width:100%;text-align:center;box-shadow:0 6px 0 rgba(0,0,0,.08)}.bgo .call .zh{font-size:84px;font-weight:800}.bgo .call .py{font-size:30px;color:#e8553f;font-weight:700}';document.head.appendChild(c2);
R.bingo=function(root,d){
 var page=el('div','wbpaper'),row=el('div','bgo'),pics=el('div','pics'),board=el('div','board'),side=el('div','side');
 var N=d.items.length,grid=[],sel=-1,phase=0,called={},cur=-1,hit={};
 for(var i=0;i<9;i++)grid.push(-1);
 var tiles=[],cells=[],call=el('div','call'),msg=el('div','call');msg.style.minHeight='0';msg.style.fontSize='28px';
 call.innerHTML='<div style="font-size:28px;color:#8a6a4a">Bước 1: bấm một tranh, rồi bấm ô trống để đặt số vào bảng.</div>';
 d.items.forEach(function(it,i){var t=el('div','pt');t.appendChild(vis(it.img));t.appendChild(el('div','n',String(i+1)));t.onclick=function(){if(phase!==0||grid.indexOf(i)>=0)return;sel=i;tiles.forEach(function(x){x.classList.remove('sel')});t.classList.add('sel');tone(600,0,.08)};tiles.push(t);pics.appendChild(t)});
 for(var k=0;k<9;k++)(function(k){var c=el('div','cell');c.onclick=function(){
   if(phase===0){if(sel<0||grid[k]>=0)return;grid[k]=sel;c.textContent=sel+1;tiles[sel].classList.remove('sel');tiles[sel].classList.add('used');sel=-1;tone(700,0,.1);if(grid.indexOf(-1)<0)ready()}
   else if(cur>=0&&!c.classList.contains('ok')){if(grid[k]===cur){c.classList.add('ok');hit[k]=1;good();cur=-1;line()}else{bad()}}};cells.push(c);board.appendChild(c)})(k);
 var b1=btn('Xếp số ngẫu nhiên','wheel',function(){var o=shuf([0,1,2,3,4,5,6,7,8]);for(var k=0;k<9;k++){grid[k]=o[k];cells[k].textContent=o[k]+1;cells[k].classList.remove('ok')}tiles.forEach(function(t){t.classList.add('used');t.classList.remove('sel')});phase=0;ready()});
 var b2=btn('Cô đọc một từ','play',function(){nextCall()},'pri');b2.style.display='none';
 var b3=btn('Chơi lại','wheel',function(){root.innerHTML='';R.bingo(root,d)});b3.style.display='none';
 function ready(){phase=1;call.innerHTML='<div style="font-size:28px;color:#8a6a4a">Bước 2: bấm “Cô đọc một từ”, nghe và tìm tranh đúng, bấm vào ô có số của tranh đó. Đủ 3 ô thẳng hàng thì hô <b>Bingo!</b></div>';b2.style.display='';b3.style.display='none'}
 function nextCall(){var rest=[];for(var i=0;i<N;i++)if(!called[i])rest.push(i);if(!rest.length){call.innerHTML='<div style="font-size:30px">Đã đọc hết các từ!</div>';return}
   cur=rest[Math.random()*rest.length|0];called[cur]=1;var it=d.items[cur];call.innerHTML='<div class="zh">'+it.zh+'</div><div class="py">'+it.py+'</div>';try{Y.sayX({zh:it.zh})}catch(e){}}
 function line(){var L3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];for(var i=0;i<L3.length;i++){if(L3[i].every(function(k){return hit[k]})){call.innerHTML='<div class="zh" style="color:#2da05a">Bingo!</div>';confetti(40);b2.style.display='none';b3.style.display='';return}}}
 add(side,call,b1,b2,b3);add(row,pics,board,side);add(page,row);add(root,page);return {}};
})();

/* ---------- thẻ mẫu câu + tô màu theo số lượng ---------- */
(function(){
var c3=document.createElement('style');c3.textContent='.pats{display:grid;grid-template-columns:repeat(2,700px);gap:18px;justify-content:center}.pats.n4{grid-template-columns:repeat(4,350px)}.pats button{display:flex;align-items:center;gap:18px;background:#fff;border:0;border-radius:26px;padding:12px 22px;min-height:150px;box-shadow:0 6px 0 rgba(0,0,0,.08);cursor:pointer;text-align:left;font-family:inherit;color:#4a3a52}.pats.n4 button{flex-direction:column;text-align:center;justify-content:center}.pats .vis,.pats .vis img{width:120px;height:104px;object-fit:contain;flex:none}.pats .tx{flex:1}.pats .zh{font-size:42px;font-weight:700;line-height:1.25}.pats .py{font-size:23px;color:#e8553f;font-weight:700}.pats .an{margin-top:6px;border-top:3px dashed #ffd8a8;padding-top:4px;display:none}.pats button.open .an{display:block}.pats .an .zh{font-size:34px;color:#2b8a57}.cc{display:flex;flex-direction:column;align-items:center;gap:22px}.cc .row5{display:flex;gap:20px}.cc .row5 button{width:190px;height:170px;border-radius:28px;background:#fff;border:5px solid #eee;cursor:pointer;filter:grayscale(1) opacity(.45)}.cc .row5 button img{width:150px;height:135px;object-fit:contain}.cc .row5 button.on{filter:none;border-color:#ff8a3d}.cc .s{font-size:56px;font-weight:700;background:#fff;border-radius:28px;padding:12px 40px;text-align:center}.cc .s small{display:block;font-size:26px;color:#e8553f}';document.head.appendChild(c3);
R.patterns=function(root,d){var page=el('div','wbpaper'),g=el('div','pats'+(d.items.length>6?' n4':''));
 d.items.forEach(function(x){var b=el('button','');if(x.img)b.appendChild(vis(x.img));var t=el('div','tx','<div class="zh">'+x.zh+'</div><div class="py">'+x.py+'</div>'+(x.a?'<div class="an"><div class="zh">'+x.a+'</div><div class="py">'+x.apy+'</div></div>':''));b.appendChild(t);
  b.onclick=function(){var open=b.classList.toggle('open');tone(600,0,.08);try{Y.sayX({zh:(open&&x.a)?x.a:x.zh})}catch(e){}};g.appendChild(b)});
 add(page,g);add(root,page);return {}};
R.colorcount=function(root,d){var k=0;
 function draw(){root.innerHTML='';var q=d.qs[k],page=el('div','wbpaper'),box=el('div','cc'),rows=[];
  var dt=el('div','dots');d.qs.forEach(function(_,j){var b=el('button','dot'+(j===k?' on':''),j+1);b.onclick=function(){k=j;draw()};dt.appendChild(b)});add(page,dt);
  add(box,el('div','s',q.zh));
  q.rows.forEach(function(r){var row=el('div','row5'),bs=[];for(var i=0;i<5;i++){var b=el('button','');b.appendChild(vis(r[0]));(function(b){b.onclick=function(){b.classList.toggle('on');tone(650,0,.08)}})(b);bs.push(b);row.appendChild(b)}rows.push([bs,r[1]]);add(box,row)});
  add(box,btn('Kiểm tra','target',function(){var ok=rows.every(function(r){return r[0].filter(function(b){return b.classList.contains('on')}).length===r[1]});if(ok){good();confetti(20);if(k<d.qs.length-1)setTimeout(function(){k++;draw()},950)}else bad()},'pri'));
  add(page,box);add(root,page)}
 draw();return {}};
})();

/* ---------- tập viết thế hệ mới: 2 cột cố định, không khựng khi đổi chữ ---------- */
R.trace=function(root,d){
  var chars=d.chars||[],k=0,done={},color='#3b2c44',size=12,down=false,advT=0;
  var studio=el('div','tr-studio nopyin');
  var left=el('div','tr-left'),grid=el('div','tr-grid'+(chars.length<=12?' c4':chars.length>15?' compact':''));
  var tiles=[];
  function pyOf(i){var c=chars[i];return (d.pys&&d.pys[i])||(window.PINYIN&&window.PINYIN[c])||''}
  chars.forEach(function(c,j){
    var b=el('button','tr-tile','<span class="tz">'+c+'</span><span class="tp">'+pyOf(j)+'</span>');
    b.onclick=function(){clearTimeout(advT);select(j)};
    tiles.push(b);grid.appendChild(b);
  });
  var nav=el('div','tr-nav'),cnt=el('div','tr-cnt','');
  var bPrev=btn('Trước','left',function(){clearTimeout(advT);if(k>0)select(k-1)});
  var bNext=btn('Sau','right',function(){clearTimeout(advT);if(k<chars.length-1)select(k+1)});
  add(nav,bPrev,cnt,bNext);add(left,grid,nav);

  var right=el('div','tr-right');
  var head=el('div','tr-head'),cur=el('div','tr-cur','<span class="cz"></span><span class="cp"></span>');
  var bStroke=btn('Thứ tự nét','pen',function(){if(window.strokeBox)popup('<div class="big">Thứ tự nét: '+chars[k]+'</div>',window.strokeBox(chars[k]))});
  add(head,cur,bStroke);

  var cbox=el('div','tr-canvas-box'),cv=document.createElement('canvas');
  cv.width=440;cv.height=440;cbox.appendChild(cv);
  var ctx=cv.getContext('2d');
  function paintGuide(){
    var ch=chars[k],w=440,h=440;
    ctx.fillStyle='#ffffff';ctx.fillRect(0,0,w,h);
    ctx.save();
    ctx.strokeStyle='#f2b5a8';ctx.lineWidth=3;ctx.setLineDash([12,10]);
    ctx.strokeRect(10,10,w-20,h-20);
    ctx.beginPath();ctx.moveTo(w/2,10);ctx.lineTo(w/2,h-10);ctx.moveTo(10,h/2);ctx.lineTo(w-10,h/2);ctx.stroke();
    ctx.strokeStyle='#f8dbd4';ctx.lineWidth=2;ctx.setLineDash([8,10]);
    ctx.beginPath();ctx.moveTo(10,10);ctx.lineTo(w-10,h-10);ctx.moveTo(w-10,10);ctx.lineTo(10,h-10);ctx.stroke();
    ctx.restore();
    ctx.fillStyle='#e5d9cc';ctx.font='330px Kai,serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(ch,w/2,h/2+12);
  }
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]}
  function stroke(){ctx.strokeStyle=color;ctx.lineWidth=size;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()}
  cv.onpointerdown=function(e){down=true;cv.setPointerCapture(e.pointerId);var p=pos(e);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]+.1,p[1]);stroke()};
  cv.onpointermove=function(e){if(!down)return;var p=pos(e);ctx.lineTo(p[0],p[1]);stroke()};
  cv.onpointerup=cv.onpointercancel=function(){down=false};

  var tools=el('div','tr-tools');
  ['#3b2c44','#ff5d5d','#ff9f1c','#3cb371','#3d9be9','#a45ee5','#ffffff'].forEach(function(cl,i){
    var s=el('button','sw'+(i?'':' on'));s.style.background=cl;s.title=cl==='#ffffff'?'Tẩy':'Màu nét';
    s.onclick=function(){color=cl;size=cl==='#ffffff'?34:12;[].forEach.call(tools.querySelectorAll('.sw'),function(e){e.classList.remove('on')});s.classList.add('on')};
    tools.appendChild(s);
  });
  add(tools,btn('Xoá nét','redo',paintGuide),btn('Xong rồi!','star',function(){
    if(!done[k]){done[k]=1;tiles[k].classList.add('done');good()}else tone(880,0,.18);
    if(k<chars.length-1){clearTimeout(advT);advT=setTimeout(function(){select(k+1)},600)}
  },'grn'));

  add(right,head,cbox,tools);add(studio,left,right);add(root,studio);

  function select(idx){
    k=idx;
    tiles.forEach(function(t,j){t.classList.toggle('on',j===k)});
    cur.querySelector('.cz').textContent=chars[k];
    cur.querySelector('.cp').textContent=pyOf(k);
    cnt.textContent='Chữ '+(k+1)+' / '+chars.length;
    bPrev.disabled=k===0;bNext.disabled=k===chars.length-1;
    bStroke.style.display=(window.strokeBox&&window.STROKES&&window.STROKES[chars[k]])?'':'none';
    paintGuide();
  }
  select(0);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(paintGuide);
  return {
    next:function(){clearTimeout(advT);if(k<chars.length-1){select(k+1);return true}return false},
    leave:function(){clearTimeout(advT)}
  };
};

/* bấm vào tranh câu hỏi để phóng to */
document.addEventListener('click',function(e){var o=document.getElementById('zoompic');if(o){o.remove();return}var t=e.target;if(!t||t.tagName!=='IMG'||!t.closest('.vis.askimg'))return;var d=document.createElement('div');d.id='zoompic';d.style.cssText='position:fixed;inset:0;z-index:999;background:rgba(40,30,50,.82);display:flex;align-items:center;justify-content:center;cursor:pointer';var i=document.createElement('img');i.src=t.src;i.style.cssText='width:92vw;height:86vh;object-fit:contain';d.appendChild(i);document.body.appendChild(d)},true);

wrapAll();
/* các hàm đăng ký sau FIX (nếu có) cũng được bọc khi mở slide */
setTimeout(wrapAll,0);
};
