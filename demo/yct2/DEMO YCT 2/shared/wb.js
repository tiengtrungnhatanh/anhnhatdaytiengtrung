
window.IC=window.IC||(function(){function S(v,b){return '<svg class="ic" viewBox="0 0 64 64" width="1em" height="1em" style="vertical-align:-.15em">'+b+'</svg>'}
var st='stroke="#fff" stroke-width="2.5" stroke-dasharray="4 3"';
return{
target:S(0,'<circle cx="30" cy="34" r="24" fill="#e8553f"/><circle cx="30" cy="34" r="17" fill="#fff6e8"/><circle cx="30" cy="34" r="10" fill="#e8553f"/><circle cx="30" cy="34" r="4" fill="#fff6e8"/><path d="M30 34L54 10" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><path d="M54 10l-1-8 6 3 3 6z" fill="#3aa6a0"/>'),
bulb:S(0,'<path d="M32 4C20 4 12 13 12 24c0 8 5 12 8 17 1 2 1 4 1 6h22c0-2 0-4 1-6 3-5 8-9 8-17C52 13 44 4 32 4z" fill="#ffd54a" stroke="#e0a21a" stroke-width="3"/><rect x="22" y="50" width="20" height="6" rx="3" fill="#b9a88a"/><rect x="25" y="57" width="14" height="5" rx="2.5" fill="#8a7a5a"/><path d="M24 22c1-5 5-8 9-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'),
spk:S(0,'<path d="M8 24h12l16-14v44L20 40H8z" fill="#ff8a6b" stroke="#d9573a" stroke-width="3" stroke-linejoin="round"/><path d="M44 22c5 6 5 14 0 20M50 14c9 10 9 26 0 36" stroke="#d9573a" stroke-width="4" fill="none" stroke-linecap="round"/>'),
bowl:S(0,'<circle cx="32" cy="32" r="27" fill="#3b3b4a"/><circle cx="24" cy="22" r="3.2" fill="#15151c"/><circle cx="34" cy="17" r="3.2" fill="#15151c"/><circle cx="35" cy="28" r="3.2" fill="#15151c"/><path d="M14 16c4-6 10-9 16-9" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/>'),
eraser:S(0,'<g transform="rotate(-25 32 32)"><rect x="6" y="20" width="52" height="26" rx="6" fill="#ffd0dc" stroke="#e58aa5" stroke-width="3"/><rect x="6" y="20" width="22" height="26" rx="6" fill="#5aa8e8" stroke="#3a80c0" stroke-width="3"/></g>'),
ok:S(0,'<circle cx="32" cy="32" r="28" fill="#4cba72"/><path d="M18 33l10 10 19-21" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
no:S(0,'<circle cx="32" cy="32" r="28" fill="#ef6a5a"/><path d="M21 21l22 22M43 21L21 43" stroke="#fff" stroke-width="7" stroke-linecap="round"/>')}})();
/* Sách bài tập YCT 2: các dạng bài mô phỏng Activity Book (chọn từ, tìm và tô, xếp câu, nối chấm, vòng quay, ...) + thứ tự nét chữ */
window.strokeBox=function(z){
  var wrap=document.createElement('div');wrap.className='nopyin wbstroke';
  var chars=String(z).replace(/[^一-鿿]/g,'').split('');
  function draw(){
    var row=wrap.querySelector('.wbrow');if(row)row.remove();row=document.createElement('div');row.className='wbrow';
    chars.forEach(function(c){
      var a=(window.STROKES||{})[c],side=Math.min(380,1200/chars.length),v=document.createElement('div');v.className='wbwrite';
      if(!a){v.innerHTML='<div class="wbnone" style="width:'+side+'px;height:'+side+'px"><span style="font-size:'+Math.round(side*.6)+'px">'+c+'</span></div>';row.appendChild(v);return}
      v.innerHTML='<svg width="'+side+'" height="'+side+'" viewBox="0 0 1024 1024"><path d="M0 0L1024 1024 M0 1024L1024 0 M512 0V1024 M0 512H1024" stroke="#d7c9b4" stroke-width="4" stroke-dasharray="16 12" fill="none"/><g transform="translate(0 900) scale(1 -1)">'+a.map(function(s,i){return '<path d="'+s+'" style="animation-delay:'+(.5*i)+'s"/>'}).join('')+'</g></svg><div class="wbpy">'+((window.PINYIN||{})[c]||'')+'</div>';
      row.appendChild(v)});
    wrap.insertBefore(row,wrap.firstChild)}
  draw();
  var b=document.createElement('button');b.className='btn pri';b.innerHTML='<span>Xem lại</span>';b.onclick=draw;b.style.marginTop='14px';wrap.appendChild(b);
  return wrap};

window.WB=function(Y){
'use strict';
var el=Y.el,add=Y.add,btn=Y.btn,vis=Y.vis,good=Y.good,bad=Y.bad,tone=Y.tone,confetti=Y.confetti,tri=Y.tri,popup=Y.popup,R=Y.R,A=Y.answer;
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
var css=document.createElement('style');css.textContent=
'.wbrow{display:flex;gap:20px;justify-content:center;flex-wrap:wrap}.wbwrite{text-align:center}.wbwrite svg,.wbnone{background:#fffaf2;border:4px solid #e9cfa6;border-radius:22px;display:flex;align-items:center;justify-content:center}.wbwrite g path{fill:#e6d4c4;animation:wbink .5s both}@keyframes wbink{0%{fill:#e6d4c4;opacity:.25}100%{fill:#3d2f4a;opacity:1}}.wbpy{font-size:30px;color:#c4573f;margin-top:6px}.wbnone span{font-family:Kai,serif}'+
'.wbpaper{display:flex;flex-direction:column;align-items:center;gap:22px;width:1500px}.wbbank{display:flex;gap:16px;flex-wrap:wrap;justify-content:center}.wbchip{border:4px solid #ffd8a8;background:#fff;border-radius:26px;padding:8px 26px;font-size:44px;font-weight:800;color:#4a3b56;cursor:pointer;box-shadow:0 6px 0 #f1c58b;min-width:90px}.wbchip.sel{background:#ffe8b8;transform:translateY(-4px);border-color:#ff9d3f}.wbchip.used{opacity:.45}'+
'.wblist{display:grid;gap:14px;width:100%}.wbq{display:flex;align-items:center;gap:20px;background:#fff;border-radius:28px;padding:6px 28px;box-shadow:0 6px 0 rgba(0,0,0,.08);font-size:40px;min-height:80px}.wbq .no{background:#ff8a5c;color:#fff;border-radius:50%;width:54px;height:54px;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;flex:none}.wbq .vis{width:90px;height:90px;flex:none}.wbq .zh{font-size:40px}'+
'.wbslot{display:inline-block;min-width:96px;height:68px;border-bottom:6px dashed #ff9d3f;margin:0 8px;text-align:center;font-size:44px;font-weight:800;cursor:pointer;vertical-align:middle;line-height:68px;border-radius:12px}.wbslot.ok{border-bottom-color:#34b36b;color:#1f8f50;background:#e9f9ef}.wbslot.shake{animation:wbshake .4s}@keyframes wbshake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}'+
'.wbgrid{display:grid;gap:14px;justify-content:center}.wbcell{border:4px solid #ffe0b8;background:#fff;border-radius:26px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:72px;font-weight:800;color:#4a3b56;cursor:pointer;box-shadow:0 6px 0 rgba(0,0,0,.08);min-height:120px;font-family:Kai,serif}.wbcell .vis{width:130px;height:130px}.wbcell .lab{font-size:34px;font-family:inherit}.wbcell.right{background:#d5f5e0;border-color:#34b36b}.wbcell.wrong{animation:wbshake .4s;background:#ffe3e0}.wbcell.right::after{content:"✔";position:absolute;color:#1f8f50;font-size:34px;margin:-70px 0 0 90px}.wbcell{position:relative}'+
'.wbhub{width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,#ffe29a,#ffb86b);display:flex;align-items:center;justify-content:center;font-size:130px;font-weight:900;color:#fff;text-shadow:0 4px 0 #d9822b;font-family:Kai,serif}'+
'.wbtok{display:flex;gap:16px;flex-wrap:wrap;justify-content:center}.wbline{display:flex;gap:10px;align-items:center;font-size:56px;min-height:100px;background:#fff;border-radius:28px;padding:10px 30px;box-shadow:0 6px 0 rgba(0,0,0,.08)}.wbline .gap{min-width:120px;height:76px;border-bottom:6px dashed #ff9d3f;text-align:center;line-height:76px;cursor:pointer}.wbline .gap.f{border-bottom-style:solid;border-bottom-color:#34b36b}'+
'.wbdots{background:#fff;border-radius:34px;box-shadow:0 6px 0 rgba(0,0,0,.08)}.wbdot{cursor:pointer}.wbwheelbox{position:relative;width:640px;height:640px}.wbwheel{width:620px;height:620px;border-radius:50%;border:12px solid #fff;box-shadow:0 10px 30px rgba(0,0,0,.18);position:absolute;left:10px;top:10px;transition:transform 3.4s cubic-bezier(.1,.7,.1,1)}.wbwheel span{position:absolute;left:50%;top:50%;transform-origin:0 0;font-size:34px;font-weight:800;color:#4a3b56;width:190px;text-align:right;line-height:1}.wbpin{position:absolute;left:50%;top:-6px;width:0;height:0;border-left:30px solid transparent;border-right:30px solid transparent;border-top:70px solid #e8453c;transform:translateX(-50%);z-index:3;filter:drop-shadow(0 4px 2px rgba(0,0,0,.25))}'+
'.wbface{display:flex;flex-direction:column;align-items:center;gap:8px;background:#fff;border-radius:28px;padding:14px 18px;width:330px;box-shadow:0 6px 0 rgba(0,0,0,.08);cursor:pointer}.wbface .vis{width:150px;height:150px}.wbface.no{background:#fff0ee}.wbface.yes{background:#e8f9ee}.wbface .mark{font-size:60px}.wbface .sent{font-size:38px;min-height:52px}'+
'.wbhint{font-size:34px;color:#7a6a58;background:#fff7e8;border-radius:22px;padding:6px 26px}';
document.head.appendChild(css);
var CND='零一二三四五六七八九十';
function cn(n){return n<=10?CND[n]:n<20?'十'+(n%10?CND[n%10]:''):CND[(n/10)|0]+'十'+(n%10?CND[n%10]:'')}
function readT(s){var p=s.split(':'),h=+p[0],m=+p[1];return (h===2?'两':cn(h))+'点'+(m===0?'':m===30?'半':(m<10?'零':'')+cn(m)+'分')}
A.clock=function(root,d){popup('<div class="big">Đáp án</div>'+d.times.map(function(t){return '<div class="zh" style="font-size:56px">'+t+' → '+readT(t)+'</div>'}).join(''))};
function bigtri(e,o){var z=e.querySelector('.zh'),p=e.querySelector('.py'),v=e.querySelector('.vi');if(z)z.style.fontSize='58px';if(p)p.style.fontSize='30px';if(v)v.style.fontSize='30px'}
function hint(root,t){}
function done(root){good();confetti(36)}
function splitBlanks(s){return String(s).split(/_{2,}/)}

/* ---- bank: kho từ dùng chung, bấm từ rồi bấm chỗ trống ---- */
R.bank=function(root,d){
  var sel=null,slots=[],left=0,page=el('div','wbpaper');hint(page,d.hint);
  var bank=el('div','wbbank'),chips=[];
  d.bank.forEach(function(t,j){var c=el('button','wbchip',t);c.onclick=function(){chips.forEach(function(o){o.classList.remove('sel')});c.classList.add('sel');sel=j;tone(520,0,.08)};chips.push(c);bank.appendChild(c)});
  var list=el('div','wblist');if(d.cols)list.style.gridTemplateColumns='repeat('+d.cols+',1fr)';
  d.qs.forEach(function(q,i){var row=el('div','wbq');row.appendChild(el('div','no',i+1));if(q.img){var v=vis(q.img);row.appendChild(v)}
    var parts=splitBlanks(q.zh),ans=[].concat(q.a);
    parts.forEach(function(p,k){if(p){var s=el('span','zh',p);row.appendChild(s)}
      if(k<parts.length-1){var sl=el('span','wbslot','　');sl.dataset.a=ans[k];left++;slots.push(sl);
        sl.onclick=function(){if(sl.classList.contains('ok'))return;if(sel==null){tone(300,0,.1);return}
          if(d.bank[sel]===d.bank[ans[k]]||sel===ans[k]){sl.textContent=d.bank[ans[k]];sl.classList.add('ok');tone(740,0,.15);if(!--left)done(root)}
          else{sl.classList.remove('shake');void sl.offsetWidth;sl.classList.add('shake');bad()}};row.appendChild(sl)}});
    list.appendChild(row)});
  add(page,bank,list);add(root,page);root._slots=slots;
  return {}};
A.bank=function(root,d){(root._slots||[]).forEach(function(s){if(!s.classList.contains('ok')){s.textContent=d.bank[+s.dataset.a];s.classList.add('ok')}})};

/* ---- multi: tìm và chọn tất cả ô đúng ---- */
R.multi=function(root,d){
  var page=el('div','wbpaper');hint(page,d.hint);
  var total=d.cells.filter(function(c){return c.ok}).length,found=0;
  var cnt=el('div','wbhint','Tìm được 0 / '+total);
  if(d.center){var row=el('div','wbtok');row.style.alignItems='center';row.style.gap='40px';row.appendChild(el('div','wbhub',d.center));page.appendChild(row);}
  var g=el('div','wbgrid');var cols=d.cols||4;g.style.gridTemplateColumns='repeat('+cols+','+(d.w||240)+'px)';
  var cells=[];
  d.cells.forEach(function(c){var b=el('button','wbcell');if(c.img)b.appendChild(vis(c.img));
    if(c.zh){var t=el('span',c.img?'lab':'',c.zh);if(c.size)t.style.fontSize=c.size+'px';b.appendChild(t)}
    if(c.py){b.appendChild(el('span','lab py',c.py))}
    b.onclick=function(){if(b.classList.contains('right'))return;if(c.ok){b.classList.add('right');tone(700,0,.12);found++;cnt.textContent='Tìm được '+found+' / '+total;if(found===total)done(root)}
      else{b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');bad()}};
    b._ok=c.ok;cells.push(b);g.appendChild(b)});
  add(page,g,cnt);add(root,page);root._cells=cells;
  return {}};
A.multi=function(root){(root._cells||[]).forEach(function(b){if(b._ok)b.classList.add('right')})};

/* ---- order: xếp từ thành câu / xếp thứ tự ---- */
R.order=function(root,d){
  var k=0,n=d.tasks.length;
  function draw(){root.innerHTML='';var t=d.tasks[k],page=el('div','wbpaper');
    if(n>1){var dt=el('div','dots');d.tasks.forEach(function(_,j){var b=el('button','dot'+(j===k?' on':''),j+1);b.onclick=function(){k=j;draw()};dt.appendChild(b)});add(page,dt)}
    hint(page,t.hint||d.hint);
    var line=el('div','wbline'),gaps=[],tokens=t.tokens,pos=0;
    if(t.pre)line.appendChild(el('span','zh',t.pre));
    tokens.forEach(function(_,i){var g=el('span','gap');g.onclick=function(){if(g.classList.contains('f')){unplace(i)}};gaps.push(g);line.appendChild(g)});
    if(t.post)line.appendChild(el('span','zh',t.post));
    var bank=el('div','wbtok'),btns=[];var order=shuf(tokens.map(function(_,i){return i}));var filled=[];
    function unplace(i){var j=filled.indexOf(i);if(j<0)return;filled.splice(j,1);redraw()}
    function redraw(){gaps.forEach(function(g,i){var f=filled[i];g.textContent=f!=null?tokens[f]:'';g.classList.toggle('f',f!=null)});btns.forEach(function(b,i){b.classList.toggle('used',filled.indexOf(i)>=0)})}
    order.forEach(function(i){var b=el('button','wbchip',tokens[i]);b.onclick=function(){if(filled.indexOf(i)>=0||filled.length>=tokens.length)return;filled.push(i);redraw();tone(520,0,.08);
        if(filled.length===tokens.length){var ok=filled.every(function(f,j){return tokens[f]===tokens[j]});if(ok){good();confetti(30);root._solved=true}else{bad();setTimeout(function(){filled=[];redraw()},700)}}};btns.push(b);bank.appendChild(b)});
    var bb=[];order.forEach(function(i,j){bb[i]=btns[j]});btns=bb;
    add(page,line,bank);if(t.vi)page.appendChild(el('div','wbhint',t.vi));add(root,page);
    root._fill=function(){filled=tokens.map(function(_,i){return i});redraw()}}
  draw();
  return {next:function(){if(k<n-1){k++;draw();return true}return false}}};
A.order=function(root){if(root._fill)root._fill()};

/* ---- dots: nối các chấm theo thứ tự để hiện câu ---- */
R.dots=function(root,d){
  var page=el('div','wbpaper'),n=d.tokens.length,W=1100,H=520,svgNS='http://www.w3.org/2000/svg';
  hint(page,d.hint);
  var svg=document.createElementNS(svgNS,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('class','wbdots');
  var P=[];for(var i=0;i<n;i++){var t=-Math.PI+2*Math.PI*i/n,x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);P.push([W/2+x*27,235-y*14])}
  var next=0,lines=[];
  P.forEach(function(p,i){var g=document.createElementNS(svgNS,'g');g.setAttribute('class','wbdot');
    g.innerHTML='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="30" fill="#fff" stroke="#ff9d3f" stroke-width="6"/><text x="'+p[0]+'" y="'+(p[1]+11)+'" text-anchor="middle" font-size="30" font-weight="800" fill="#4a3b56">'+d.tokens[i]+'</text><text x="'+p[0]+'" y="'+(p[1]-40)+'" text-anchor="middle" font-size="26" font-weight="900" fill="#e8453c">'+(i+1)+'</text>';
    g.onclick=function(){if(i!==next){bad();return}tone(500+i*40,0,.12);g.querySelector('circle').setAttribute('fill','#ffe3a6');
      if(i>0){var l=document.createElementNS(svgNS,'line');l.setAttribute('x1',P[i-1][0]);l.setAttribute('y1',P[i-1][1]);l.setAttribute('x2',p[0]);l.setAttribute('y2',p[1]);l.setAttribute('stroke','#e8453c');l.setAttribute('stroke-width','7');l.setAttribute('stroke-linecap','round');svg.insertBefore(l,svg.firstChild);lines.push(l)}
      next++;if(next===n){var l2=document.createElementNS(svgNS,'line');l2.setAttribute('x1',p[0]);l2.setAttribute('y1',p[1]);l2.setAttribute('x2',P[0][0]);l2.setAttribute('y2',P[0][1]);l2.setAttribute('stroke','#e8453c');l2.setAttribute('stroke-width','7');svg.insertBefore(l2,svg.firstChild);reveal()}};
    svg.appendChild(g)});
  var out=el('div','');out.style.minHeight='170px';
  function reveal(){out.innerHTML=tri({zh:d.zh,py:d.py,vi:d.vi});bigtri(out);done(root)}
  root._reveal=function(){if(next<n){next=n;reveal()}};
  add(page,svg,out);add(root,page);return {}};
A.dots=function(root){root._reveal&&root._reveal()};

/* ---- spin: vòng quay ---- */
R.spin=function(root,d){
  var page=el('div','wbpaper');hint(page,d.hint);var n=d.cells.length,box=el('div','wbwheelbox'),wheel=el('div','wbwheel'),cols=['#ffd6d0','#ffe9b8','#d5f3dd','#d4e8ff','#e8dcff','#ffdff0'];
  var stops=[];for(var i=0;i<n;i++)stops.push(cols[i%cols.length]+' '+(100*i/n)+'% '+(100*(i+1)/n)+'%');
  wheel.style.background='conic-gradient('+stops.join(',')+')';
  d.cells.forEach(function(c,i){var s=el('span','',c.zh||c);var a=360*(i+.5)/n-90;s.style.transform='rotate('+a+'deg) translate(0,-17px)';s.style.left='50%';s.style.top='50%';s.style.transform='rotate('+a+'deg) translate(70px,-14px)';wheel.appendChild(s)});
  add(box,wheel,el('div','wbpin'));var res=el('div','');res.style.minHeight='130px';
  var rot=0,busy=false;
  var go=btn('Quay!','wheel',function(){if(busy)return;busy=true;res.innerHTML='';var idx=Math.random()*n|0;rot+=360*4+(360-(360*(idx+.5)/n))-(rot%360);wheel.style.transform='rotate('+rot+'deg)';tone(400,0,.3);
    setTimeout(function(){busy=false;var c=d.cells[idx];var z=(c.zh||c);res.innerHTML=tri({zh:z,py:c.py||'',vi:c.vi||''});bigtri(res);good()},3500)},'pri');
  var row=el('div','row');row.style.gap='60px';add(row,box);var side=el('div','wbpaper');side.style.width='520px';if(d.pattern)side.appendChild(el('div','wbhint',d.pattern));add(side,go,res);add(row,side);add(page,row);add(root,page);return {}};
A.spin=function(root,d){popup('<div class="big">Gợi ý mẫu câu</div>'+(d.pattern?'<div class="zh" style="font-size:54px">'+d.pattern+'</div>':''))};

/* ---- faces: đã làm / chưa làm ---- */
R.faces=function(root,d){
  var page=el('div','wbpaper');hint(page,d.hint);var g=el('div','wbtok');g.style.gap='22px';var cs=[];
  d.items.forEach(function(it){var on=null,c=el('button','wbface');c.appendChild(vis(it.img));c.appendChild(el('div','zh','<span style="font-size:34px">'+it.zh+'</span>'));var m=el('div','mark','◻'),s=el('div','sent','　');c.appendChild(m);c.appendChild(s);
    c.onclick=function(){on=on===null?true:!on;c.classList.toggle('yes',!!on);c.classList.toggle('no',!on);m.innerHTML=on?IC.ok:IC.no;var w=it.zh;s.textContent=on?d.yes.replace('{w}',w):d.no.replace('{w}',w);tone(on?700:360,0,.12)};
    c._set=function(v){on=!v;c.click()};c._d=it;cs.push(c);g.appendChild(c)});
  add(page,g);add(root,page);root._faces=cs;return {}};
A.faces=function(root,d){var cs=root._faces||[];cs.forEach(function(c,i){c._set(c._d.done!==false)})};
};
