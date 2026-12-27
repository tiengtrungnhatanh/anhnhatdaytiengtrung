/* Phần Luyện tập: tư liệu bổ sung (chữ đơn, từ, thành ngữ, đoạn văn 幸福) và các dạng bài */
const XG = 'Luyện tập';
const L_ = str => str.trim().split('\n').map(l => l.trim().split('|'));

/* [chữ, pinyin, nghĩa, khoá âm] — khoá không có trong A.X thì tìm file a/them/<chữ>.mp3 */
const item = ([zh, py, vi, key]) => {
  const k = key || zh.replace(/[，。]/g, '');
  return { zh, py, vi, has: !!A.X[k], file: A.X[k] || `them/${k}.mp3` };
};
const S1 = L_(`去|qù|đi|qu4
许|xǔ|cho phép|xu3
具|jù|đồ dùng|ju4
月|yuè|trăng, tháng|yue4
裙|qún|váy|qun2
全|quán|toàn bộ|quan2
家|jiā|nhà|jia1
写|xiě|viết|xie3
叫|jiào|gọi, tên là|jiao4
钱|qián|tiền|qian2
想|xiǎng|muốn, nhớ|xiang3
今|jīn|nay|jin1
青|qīng|xanh|qing1
酒|jiǔ|rượu|jiu3
用|yòng|dùng|yong4
熊|xióng|con gấu|xiong2
姐|jiě|chị|jie3
眼|yǎn|mắt|yan3`).map(item);
const S2 = L_(`好|hǎo|tốt|hao3
不|bù|không|bu4
女|nǚ|nữ|nv3
那|nà|kia|na4
个|gè|cái|ge4
每|měi|mỗi|mei3
买|mǎi|mua|mai3
弟|dì|em trai|di4
老|lǎo|già|lao3
本|běn|quyển|ben3
帮|bāng|giúp|bang1
胖|pàng|béo|pang4
爸|bà|bố|ba4
课|kè|tiết học|ke4
看|kàn|nhìn, xem|kan4
读|dú|đọc|du2
奶|nǎi|sữa|nai3
工|gōng|công việc|gong1
龙|lóng|con rồng|long2
兔|tù|con thỏ|tu4
考|kǎo|thi|kao3`).map(item);
const W1 = L_(`眼睛|yǎn jing|mắt
家具|jiā jù|đồ nội thất
月亮|yuè liang|mặt trăng
全部|quán bù|toàn bộ
金钱|jīn qián|tiền bạc
喝酒|hē jiǔ|uống rượu
熊猫|xióng māo|gấu trúc
想念|xiǎng niàn|nhớ nhung
用力|yòng lì|dùng sức`).map(item);
const W2 = L_(`门口|mén kǒu|cửa ra vào
美丽|měi lì|xinh đẹp
很棒|hěn bàng|rất giỏi
不同|bù tóng|khác nhau
能力|néng lì|năng lực
米饭|mǐ fàn|cơm
大雨|dà yǔ|mưa to
大鱼|dà yú|cá lớn
抬头|tái tóu|ngẩng đầu
很难|hěn nán|rất khó
南方|nán fāng|miền nam
白马|bái mǎ|ngựa trắng`).map(item);
const W3 = L_(`很浪费|hěn làng fèi|rất lãng phí
汉语难吗|hàn yǔ nán ma|tiếng Hán khó không
看黑板|kàn hēi bǎn|nhìn bảng đen
喝咖啡|hē kā fēi|uống cà phê
很丰富|hěn fēng fù|rất phong phú
大公寓|dà gōng yù|căn hộ lớn`).map(item);
const ID = L_(`一心一意|yì xīn yí yì|một lòng một dạ
全心全意|quán xīn quán yì|toàn tâm toàn ý
十全十美|shí quán shí měi|mười phân vẹn mười
心想事成|xīn xiǎng shì chéng|muốn gì được nấy
万事如意|wàn shì rú yì|vạn sự như ý
开门见山|kāi mén jiàn shān|nói thẳng vào việc
天长地久|tiān cháng dì jiǔ|lâu dài mãi mãi
口是心非|kǒu shì xīn fēi|miệng nói lòng nghĩ khác
说到做到|shuō dào zuò dào|nói được làm được
岁岁平安|suì suì píng ān|năm năm bình an
步步高升|bù bù gāo shēng|thăng tiến từng bước
白头到老|bái tóu dào lǎo|bên nhau đến bạc đầu`).map(item);

const SINGLES = [...S1, ...S2];
const WORDS_X = [...W1, ...W2, ...W3];
const pyc = s => colorPy(s.replace(/,/g, ' ,')).replace(/> <span class="t0">,<\/span>/g, '>,');

function toast(text) {
  let t = $('#toast'); if (!t) { t = el('div'); t.id = 'toast'; $('#stage').append(t); }
  t.textContent = text; t.classList.add('on'); clearTimeout(t._k); t._k = setTimeout(() => t.classList.remove('on'), 3500);
}
async function say(it, node) {
  const p = play(it.file, node), my = token;
  if (await p === false && my === token) { if (node) node.classList.remove('playing'); toast(`Chưa có file nghe. Đặt file vào: a/${it.file}`); }
}
const stopBtn = () => { const b = el('button', 'btn w', I('stop') + ' Dừng'); b.onclick = stopAudio; return b; };

/* lưới đọc */
function readGrid(items, cols, w, h, cls = '') {
  return s => {
    const g = el('div', 'xg ' + cls); g.style.gridTemplateColumns = `repeat(${cols},${w}px)`; g.style.gridAutoRows = h + 'px';
    for (const it of items) {
      const b = el('button', it.has ? '' : 'noau', `<span class="py">${it.py.split(', ').map((p, i, a) => pyc(p + (i < a.length - 1 ? ',' : ''))).join('<br>')}</span><span class="zh">${it.zh}</span><span class="vi">${it.vi}</span>`);
      b.onclick = () => say(it, b); g.append(b);
    }
    s.append(g);
    const r = el('div', 'row'), all = el('button', 'btn', I('play') + ' Đọc lần lượt'), hp = el('button', 'btn w', 'Ẩn / hiện pinyin'), hv = el('button', 'btn w', 'Ẩn / hiện nghĩa');
    all.onclick = () => playSeq($$('button', g).map((b, i) => [items[i], b]).filter(x => x[0].has).map(x => [x[0].file, x[1]]));
    hp.onclick = () => g.classList.toggle('nopy'); hv.onclick = () => g.classList.toggle('novi');
    if (items.some(x => x.has)) r.append(all, stopBtn());
    r.append(hp); if (items.some(x => x.vi)) r.append(hv); s.append(r);
    if (items.some(x => !x.has)) s.append(el('div', 'hint', 'Thẻ viền chấm: chưa có file nghe, học sinh tự đọc.'));
  };
}

/* ghi âm rồi nghe lại */
let rec = null, mic = null;
const stopMic = () => { if (rec && rec.state === 'recording') rec.stop(); if (mic) mic.getTracks().forEach(t => t.stop()); mic = null; };
function recorder() {
  const r = el('div', 'row recbar'), a = el('button', 'btn c', 'Ghi âm giọng đọc'), b = el('button', 'btn w', I('play') + ' Nghe lại giọng mình'), m = el('span', 'hint');
  let url = null; const me = new Audio(); b.disabled = true;
  a.onclick = async () => {
    if (rec && rec.state === 'recording') { rec.stop(); return; }
    try { mic = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { m.textContent = 'Không mở được micro: hãy cho phép trình duyệt dùng micro (nên dùng Chrome).'; return; }
    stopAudio(); const parts = []; rec = new MediaRecorder(mic);
    rec.ondataavailable = e => parts.push(e.data);
    rec.onstop = () => { url = URL.createObjectURL(new Blob(parts, { type: rec.mimeType })); b.disabled = false; a.textContent = 'Ghi âm lại'; m.textContent = 'Đã ghi xong.'; mic && mic.getTracks().forEach(t => t.stop()); mic = null; };
    rec.start(); a.textContent = 'Dừng ghi'; m.textContent = 'Đang ghi…';
  };
  b.onclick = () => { if (url) { stopAudio(); me.src = url; me.play(); } };
  r.append(a, b, m); return r;
}

/* ---------- trang ---------- */
const XPAGES = [];
const xpage = (title, desc, color, render, sub = desc) => { XPAGES.push({ title, desc, color }); page(XG, title, render, sub, XG); };

page(XG, 'Luyện tập tổng hợp', s => s.append(el('div', 'sec', `${secArt('lt')}<div><h2>Luyện tập tổng hợp</h2><div class="py">${colorPy('liàn xí')}</div><div class="zh">练习</div><ul>${['Chữ đơn', 'Từ và cụm từ', 'Thành ngữ', 'Truyện', '8 dạng bài'].map(x => `<li>${x}</li>`).join('')}</ul></div>`)));
page(XG, 'Góc luyện tập', s => {
  const h = el('div', 'xhub');
  for (const x of XPAGES) {
    const b = el('button', '', `<b>${x.title}</b><span>${x.desc}</span>`); b.style.background = x.color;
    b.onclick = () => go(PAGES.findIndex(p => x.group ? p.group === x.group : p.group === XG && p.title === x.title)); h.append(b);
  }
  s.append(h);
}, 'Bấm vào bài muốn luyện', XG);

const C = ['#ffddd3', '#D3F2E7', '#ffe2d8', '#FFE5CC', '#ffe3d1', '#FFF0BF', '#E3F4D4'];
xpage('Chữ đơn: j q x và ü', '18 chữ, bấm để nghe', C[0], readGrid(S1, 6, 220, 164, 'big'));
xpage('Chữ đơn: ôn thanh mẫu', '21 chữ, bấm để nghe', C[1], readGrid(S2, 7, 196, 164, 'big'));
xpage('Từ hai âm tiết (1)', '9 từ', C[2], readGrid(W1, 3, 370, 170));
xpage('Từ hai âm tiết (2)', '12 từ', C[3], readGrid(W2, 4, 320, 170));
xpage('Cụm ba, bốn âm tiết', 'Đọc liền hơi', C[4], readGrid(W3, 3, 420, 210));
xpage('Thành ngữ (1)', 'Đọc và ghi âm', C[5], s => { readGrid(ID.slice(0, 6), 3, 440, 170)(s); s.append(recorder()); }, 'Đọc theo phiên âm, ghi âm rồi nghe lại');
xpage('Thành ngữ (2)', 'Đọc và ghi âm', C[6], s => { readGrid(ID.slice(6), 3, 440, 170)(s); s.append(recorder()); }, 'Đọc theo phiên âm, ghi âm rồi nghe lại');

/* khung chấm: dòng điểm + nút câu tiếp */
function frame(g) {
  const st = stats(), msg = el('div', 'msg'), next = el('button', 'btn', 'Câu tiếp ' + I('next'));
  const body = el('div', 'xbody'); g.append(st, body, msg);
  return { st, msg, next, body };
}
const plain = s => s.normalize('NFD').replace(/[̀́̄̌]/g, '').normalize('NFC');
const withAudio = list => list.filter(x => x.has);

/* 1. nghe chọn chữ */
const xgame = (title, desc, color, sub, render) => xpage(title, desc, color, s => { const g = el('div', 'game'); s.append(g); render(g); }, sub);
xgame('Nghe và chọn phiên âm', 'Nghe 1 âm, chọn trong 4', C[2], 'Bấm loa rồi chọn phiên âm vừa nghe', g => {
  let last;
  quiz(g, () => {
    let a; do a = rnd(SINGLES); while (a === last); last = a;
    const near = SINGLES.filter(x => x !== a && plain(x.py) !== plain(a.py));
    const same = near.filter(x => x.py[0] === a.py[0]);
    const others = shuffle([...shuffle(same).slice(0, 2), ...shuffle(near.filter(x => !same.includes(x))).slice(0, 3)]).slice(0, 3);
    const options = shuffle([a, ...others]).map(x => ({ label: `<span class="py">${x.py}</span><span class="zh">${x.zh}</span>`, file: x.file, x }));
    return { options, answer: options.find(o => o.x === a) };
  }, stats());
});

/* 2. chọn phiên âm đúng */
const SWAP = [[/^zh/, 'z'], [/^z(?!h)/, 'zh'], [/^ch/, 'c'], [/^c(?!h)/, 'ch'], [/^sh/, 's'], [/^s(?!h)/, 'sh'], [/^j/, 'q'], [/^q/, 'x'], [/^x/, 'j'], [/^b/, 'p'], [/^p/, 'b'], [/^d/, 't'], [/^t/, 'd'], [/^g/, 'k'], [/^k/, 'g'], [/^n/, 'l'], [/^l/, 'n'], [/ng$/, 'n'], [/n$/, 'ng']];
function wrongPy(py) {
  const out = new Set(); let guard = 0;
  while (out.size < 3 && guard++ < 200) {
    const p = py.split(' '), i = Math.floor(Math.random() * p.length), t = toneOf(p[i]);
    if (t && Math.random() < .55) p[i] = mark(plain(p[i]), rnd([1, 2, 3, 4].filter(x => x !== t)));
    else { const sw = rnd(SWAP.filter(([re]) => re.test(plain(p[i])))); if (!sw) continue; const base = plain(p[i]).replace(sw[0], sw[1]); p[i] = t ? mark(base, t) : base; }
    if (p.join(' ') !== py) out.add(p.join(' '));
  }
  return [...out];
}
xgame('Chọn phiên âm đúng', 'Nhìn chữ, nghe, chọn pinyin', C[3], 'Chọn phiên âm đúng của từ', g => {
  const f = frame(g); let deck = [], q, done, tries;
  const top = el('button', 'xtop card'), box = el('div', 'choices xc');
  f.body.append(top, box);
  function ask() {
    if (!deck.length) deck = shuffle(withAudio(WORDS_X));
    q = deck.pop(); done = false; tries = 0; f.msg.textContent = 'Bấm vào chữ để nghe lại';
    top.innerHTML = `<span class="zh">${q.zh}</span> ${I('speaker', 40)}`; box.innerHTML = '';
    shuffle([q.py, ...wrongPy(q.py)]).forEach(o => {
      const b = el('button', '', colorPy(o));
      b.onclick = () => {
        if (done) return; const good = o === q.py; b.classList.add(good ? 'ok' : 'no');
        if (!tries++) f.st.add(good); else sfx(good ? 'ok' : 'no');
        if (good) { done = true; f.msg.textContent = `Chính xác! ${q.vi}`; say(q); }
      };
      box.append(b);
    });
  }
  top.onclick = () => say(q); f.next.onclick = () => { ask(); say(q); }; g.append(f.next); ask();
});

/* 3. nghe và đánh thanh điệu cho từ */
xgame('Nghe đánh thanh điệu', 'Chọn thanh cho từng âm', C[4], 'Nghe từ rồi chọn thanh cho từng âm tiết · 0 là thanh nhẹ', g => {
  const f = frame(g); let deck = [], q, pick, done;
  const ear = el('button', 'ear sm', I('speaker', 48)), cols = el('div', 'tpick'), chk = el('button', 'btn c', I('check') + ' Kiểm tra');
  f.body.append(ear, cols);
  function ask() {
    if (!deck.length) deck = shuffle(withAudio(WORDS_X));
    q = deck.pop(); done = false; const p = q.py.split(' '); pick = p.map(() => null); cols.innerHTML = ''; f.msg.textContent = '';
    p.forEach((sy, i) => {
      const c = el('div', 'card', `<b>${plain(sy)}</b><span class="zh">${q.zh[i]}</span><div></div>`);
      [1, 2, 3, 4, 0].forEach(t => {
        const b = el('button', '', t ? `${t} ${' ˉˊˇˋ'[t]}` : '0');
        b.onclick = () => { if (done) return; pick[i] = t; $$('button', c).forEach(x => x.classList.toggle('sel', x === b)); };
        $('div', c).append(b);
      });
      cols.append(c);
    });
  }
  chk.onclick = () => {
    if (done) return;
    if (pick.includes(null)) { f.msg.textContent = 'Chọn đủ thanh cho từng âm nhé.'; return; }
    done = true; const good = q.py.split(' ').every((sy, i) => toneOf(sy) === pick[i]); f.st.add(good);
    f.msg.innerHTML = `${good ? 'Chính xác!' : 'Đáp án:'} ${colorPy(q.py)}${q.vi ? ' · ' + q.vi : ''}`;
  };
  ear.onclick = () => say(q, ear); f.next.onclick = () => { ask(); say(q, ear); };
  const r = el('div', 'row'); r.append(chk, f.next); g.append(r); ask();
});

/* 4. điền thanh mẫu còn thiếu */
const splitPy = py => { const m = py.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(.*)$/); return [m[1] || '', m[2]]; };
xgame('Điền thanh mẫu', 'Nghe, điền âm đầu còn thiếu', C[5], 'Nghe rồi chọn âm đầu cho chỗ ______', g => {
  const f = frame(g); let deck = [], q, done, tries;
  const top = el('button', 'xtop card'), box = el('div', 'choices xc');
  f.body.append(top, box);
  const GR = [['j', 'q', 'x', 'y'], ['b', 'p', 'd', 't'], ['g', 'k', 'h', 'j'], ['n', 'l', 'm', 'r']];
  function ask() {
    if (!deck.length) deck = shuffle(SINGLES);
    q = deck.pop(); const [ini_, rest] = splitPy(q.py); done = false; tries = 0; f.msg.textContent = q.vi;
    top.innerHTML = `<span class="py">______${rest}</span> ${I('speaker', 40)}`; box.innerHTML = '';
    const grp = (GR.find(x => x.includes(ini_)) || ['b', 'd', 'g', 'n']).filter(x => x !== ini_);
    shuffle([ini_, ...shuffle(grp).slice(0, 3)]).forEach(o => {
      const b = el('button', '', o);
      b.onclick = () => {
        if (done) return; const good = o === ini_; b.classList.add(good ? 'ok' : 'no');
        if (!tries++) f.st.add(good); else sfx(good ? 'ok' : 'no');
        if (good) { done = true; top.innerHTML = `<span class="py">${colorPy(q.py)}</span> ${I('speaker', 40)}`; say(q); }
      };
      box.append(b);
    });
  }
  top.onclick = () => say(q); f.next.onclick = () => { ask(); say(q); }; g.append(f.next); ask();
});

/* 5. nghe và bấm theo thứ tự */
xgame('Nghe và xếp thứ tự', 'Nghe 4 từ, bấm đúng thứ tự', C[6], 'Nghe cả 4 từ rồi bấm theo đúng thứ tự đã nghe', g => {
  const f = frame(g); let seq, pos, miss;
  const ear = el('button', 'ear sm', I('speaker', 48)), box = el('div', 'choices xc');
  f.body.append(ear, box);
  const pool = () => withAudio([...WORDS_X, ...SINGLES]);
  const hear = () => playSeq(seq.map(x => [x.file, ear]));
  function ask() {
    seq = shuffle(pool()).slice(0, 4); pos = 0; miss = false; box.innerHTML = ''; f.msg.textContent = 'Bấm loa để nghe';
    shuffle(seq).forEach(x => {
      const b = el('button', '', `<span class="py">${colorPy(x.py)}</span><span class="zh">${x.zh}</span>`);
      b.onclick = () => {
        if (b.classList.contains('ok') || pos >= 4) return;
        if (x === seq[pos]) { b.classList.remove('no'); b.classList.add('ok'); b.dataset.n = ++pos; sfx('ok'); if (pos === 4) { f.st.add(!miss); f.msg.textContent = miss ? 'Xong rồi, thử câu tiếp nhé.' : 'Đúng cả 4 ngay lần đầu!'; } }
        else { miss = true; b.classList.add('no'); sfx('no'); later(() => b.classList.remove('no'), 600); }
      };
      box.append(b);
    });
  }
  ear.onclick = () => { hear(); f.msg.textContent = 'Bấm các ô theo thứ tự nghe được'; }; f.next.onclick = () => { ask(); hear(); }; g.append(f.next); ask();
});

/* 6. nối chữ với pinyin */
xgame('Nối chữ và phiên âm', 'Ghép 6 cặp', C[0], 'Bấm một chữ Hán rồi bấm phiên âm của nó', g => {
  const start = () => {
    g.innerHTML = '';
    const six = shuffle([...WORDS_X, ...SINGLES]).slice(0, 6); let sel = null, ok = 0, wrong = 0;
    const msg = el('div', 'msg'), box = el('div', 'match'), top = el('div', 'mrow'), bot = el('div', 'mrow');
    six.forEach(x => { const b = el('button', 'zh', x.zh); b.onclick = () => { if (b.classList.contains('ok')) { say(x); return; } sel = { x, b }; $$('button', top).forEach(y => y.classList.toggle('sel', y === b)); say(x); }; top.append(b); });
    shuffle(six).forEach(x => {
      const b = el('button', '', colorPy(x.py));
      b.onclick = () => {
        if (b.classList.contains('ok')) return;
        if (!sel) { msg.textContent = 'Chọn chữ Hán ở hàng trên trước.'; return; }
        if (sel.x === x) { sel.b.className = 'zh ok'; b.className = 'ok'; sel.b.dataset.n = b.dataset.n = ++ok; sel = null; sfx('ok'); msg.textContent = x.vi; if (ok === 6) later(() => win(g, `Nối đủ 6 cặp · sai ${wrong} lần`).onclick = start, 900); }
        else { wrong++; b.classList.add('no'); sfx('no'); later(() => b.classList.remove('no'), 600); }
      };
      bot.append(b);
    });
    box.append(top, bot); g.append(box, msg);
  };
  start();
});

/* 7. phân loại cặp thanh điệu (dùng được cả từ chưa có tiếng) */
xgame('Nghe: thanh mấy + mấy?', 'Nhận cặp thanh điệu', C[1], 'Nghe từ rồi chọn đúng cặp thanh điệu', g => {
  const f = frame(g), two = withAudio(WORDS_X).filter(x => x.py.split(' ').length === 2); let deck = [], q, done, tries;
  const top = el('button', 'xtop card'), box = el('div', 'choices xc');
  f.body.append(top, box);
  const lab = p => p.map(t => t ? 'thanh ' + t : 'nhẹ').join(' + ');
  function ask() {
    if (!deck.length) deck = shuffle(two);
    q = deck.pop(); done = false; tries = 0; box.innerHTML = ''; f.msg.textContent = 'Bấm vào ô trên để nghe';
    top.innerHTML = `<span class="py">${plain(q.py)}</span> ${I('speaker', 40)}`;
    const ans = q.py.split(' ').map(toneOf), set = new Set([lab(ans)]);
    while (set.size < 4) set.add(lab([rnd([1, 2, 3, 4]), rnd([1, 2, 3, 4])]));
    shuffle([...set]).forEach(o => {
      const b = el('button', '', o);
      b.onclick = () => {
        if (done) return; const good = o === lab(ans); b.classList.add(good ? 'ok' : 'no');
        if (!tries++) f.st.add(good); else sfx(good ? 'ok' : 'no');
        if (good) { done = true; top.innerHTML = `<span class="py">${colorPy(q.py)}</span> <span class="zh sm">${q.zh}</span>`; f.msg.textContent = q.vi; say(q); }
      };
      box.append(b);
    });
  }
  top.onclick = () => say(q); f.next.onclick = () => { ask(); say(q); }; g.append(f.next); ask();
});

/* 8. chuỗi thanh điệu */
xgame('Chuỗi thanh điệu', 'Nghe 3 âm, bấm 3 thanh', C[2], 'Nghe liền 3 âm rồi bấm lần lượt 3 thanh điệu', g => {
  const f = frame(g); let seq, got;
  const ear = el('button', 'ear sm', I('speaker', 48)), slots = el('div', 'slots'), box = el('div', 'choices'), clr = el('button', 'btn w', 'Chọn lại');
  f.body.append(ear, slots, box);
  const hear = () => playSeq(seq.map(x => [x.file, ear]));
  const draw = show => slots.innerHTML = [0, 1, 2].map(i => `<span class="${got[i] ? 't' + got[i] : ''}">${show ? mark(seq[i].sy, seq[i].t) : got[i] ? 'thanh ' + got[i] : '______'}</span>`).join('');
  function ask() { seq = [0, 1, 2].map(() => { const sy = rnd(TONES), t = rnd([1, 2, 3, 4]); return { sy, t, file: A.T[sy + t] }; }); got = []; draw(); f.msg.textContent = 'Bấm loa để nghe'; }
  [1, 2, 3, 4].forEach(t => {
    const b = el('button', '', `${toneSvg(t)}<small class="t${t}">thanh ${t}</small>`);
    b.onclick = () => {
      if (got.length >= 3) return; got.push(t); draw(); sfx('tick');
      if (got.length === 3) { const good = seq.every((x, i) => x.t === got[i]); f.st.add(good); draw(true); f.msg.textContent = good ? 'Chính xác cả 3!' : 'Đáp án: ' + seq.map(x => 'thanh ' + x.t).join(' · '); }
    };
    box.append(b);
  });
  clr.onclick = () => { if (got.length < 3) { got = []; draw(); } };
  ear.onclick = () => { hear(); f.msg.textContent = ''; }; f.next.onclick = () => { ask(); hear(); };
  const r = el('div', 'row'); r.append(clr, f.next); g.append(r); ask();
});

/* ---------- truyện 元旦节的故事 (16 trang: bìa + 15 trang) ---------- */
const PU = '，。、；？！：“”‘’';
const rubyL = line => {
  const [zh, py] = line.split('|'), p = py.split(' '); let i = 0;
  return [...zh].map(c => PU.includes(c) ? `<i class="pu"><b></b><span class="zh">${c}</span></i>` : (() => { const y = p[i++]; return `<i><b class="t${toneOf(y)}">${y}</b><span class="zh">${c}</span></i>`; })()).join('');
};
const STORY = [
  ['p02', ['冬天的一个早晨，小熊团团醒来，|dōng tiān de yí gè zǎo chén xiǎo xióng tuán tuán xǐng lái', '发现窗外的树上挂着|fā xiàn chuāng wài de shù shang guà zhe', '一串红红的小灯笼。|yí chuàn hóng hóng de xiǎo dēng long'], 'Một buổi sáng mùa đông, gấu con Đoàn Đoàn thức dậy, thấy trên cây ngoài cửa sổ treo một chùm đèn lồng đỏ nhỏ.'],
  ['p03', ['团团跑去问奶奶：|tuán tuán pǎo qù wèn nǎi nai', '“奶奶，树上为什么挂灯笼呀？”|nǎi nai shù shang wèi shén me guà dēng long ya'], 'Đoàn Đoàn chạy đi hỏi bà: “Bà ơi, sao trên cây lại treo đèn lồng ạ?”'],
  ['p04', ['奶奶笑着说：“因为明天是元旦，|nǎi nai xiào zhe shuō yīn wèi míng tiān shì yuán dàn', '是新一年的第一天。”|shì xīn yì nián de dì yī tiān'], 'Bà cười nói: “Vì ngày mai là Nguyên Đán, là ngày đầu tiên của năm mới.”'],
  ['p05', ['团团挠挠头：|tuán tuán náo náo tóu', '“元旦？元旦是什么呀？”|yuán dàn yuán dàn shì shén me ya'], 'Đoàn Đoàn gãi đầu: “Nguyên Đán? Nguyên Đán là gì ạ?”'],
  ['p06', ['奶奶说：“元旦的‘元’是开始，|nǎi nai shuō yuán dàn de yuán shì kāi shǐ', '‘旦’是早晨。元旦，|dàn shì zǎo chén yuán dàn', '就是新年的第一个早晨。”|jiù shì xīn nián de dì yī gè zǎo chén'], 'Bà nói: “‘Nguyên’ trong Nguyên Đán là bắt đầu, ‘Đán’ là buổi sáng. Nguyên Đán chính là buổi sáng đầu tiên của năm mới.”'],
  ['p07', ['团团高兴地跳起来：|tuán tuán gāo xìng de tiào qǐ lái', '“那我要好好迎接|nà wǒ yào hǎo hǎo yíng jiē', '新年的第一个早晨！”|xīn nián de dì yī gè zǎo chén'], 'Đoàn Đoàn vui sướng nhảy lên: “Vậy cháu phải đón buổi sáng đầu tiên của năm mới thật tốt!”'],
  ['p08', ['团团和奶奶一起打扫屋子，|tuán tuán hé nǎi nai yì qǐ dǎ sǎo wū zi', '把桌子擦得亮亮的，|bǎ zhuō zi cā de liàng liàng de', '把被子叠得整整齐齐。|bǎ bèi zi dié de zhěng zhěng qí qí'], 'Đoàn Đoàn cùng bà dọn dẹp nhà cửa, lau bàn sáng bóng, gấp chăn ngay ngắn gọn gàng.'],
  ['p09', ['团团又画了一张小卡片，|tuán tuán yòu huà le yì zhāng xiǎo kǎ piàn', '上面画着太阳和笑脸，|shàng mian huà zhe tài yáng hé xiào liǎn', '送给隔壁的小兔白白。|sòng gěi gé bì de xiǎo tù bái bái'], 'Đoàn Đoàn lại vẽ một tấm thiệp nhỏ, trên thiệp vẽ mặt trời và khuôn mặt cười, tặng cho bạn thỏ Bạch Bạch nhà bên.'],
  ['p10', ['白白开心地说：“谢谢你，团团！|bái bái kāi xīn de shuō xiè xie nǐ tuán tuán', '我也要送你一张。”|wǒ yě yào sòng nǐ yì zhāng'], 'Bạch Bạch vui vẻ nói: “Cảm ơn cậu, Đoàn Đoàn! Mình cũng muốn tặng cậu một tấm.”'],
  ['p11', ['晚上，团团一家围坐在一起，|wǎn shang tuán tuán yì jiā wéi zuò zài yì qǐ', '吃了一顿热乎乎的晚饭。|chī le yí dùn rè hū hū de wǎn fàn', '有南瓜汤，还有香香的玉米饼。|yǒu nán guā tāng hái yǒu xiāng xiāng de yù mǐ bǐng'], 'Buổi tối, cả nhà Đoàn Đoàn quây quần bên nhau, ăn một bữa tối nóng hổi. Có canh bí đỏ, còn có bánh ngô thơm phức.'],
  ['p12', ['奶奶说：“元旦这一天，|nǎi nai shuō yuán dàn zhè yì tiān', '我们可以放下不开心的事，|wǒ men kě yǐ fàng xià bù kāi xīn de shì', '许一个新年的愿望。”|xǔ yí gè xīn nián de yuàn wàng'], 'Bà nói: “Ngày Nguyên Đán, chúng ta có thể gác lại chuyện không vui, và ước một điều ước cho năm mới.”'],
  ['p13', ['团团闭上眼睛，小声许愿：|tuán tuán bì shang yǎn jing xiǎo shēng xǔ yuàn', '“我希望新的一年，奶奶身体健康，|wǒ xī wàng xīn de yì nián nǎi nai shēn tǐ jiàn kāng', '我和白白每天都开心。”|wǒ hé bái bái měi tiān dōu kāi xīn'], 'Đoàn Đoàn nhắm mắt, nhỏ giọng ước: “Con mong năm mới bà luôn khoẻ mạnh, con và Bạch Bạch ngày nào cũng vui.”'],
  ['p14', ['第二天一早，太阳升起来了。|dì èr tiān yì zǎo tài yáng shēng qǐ lái le', '团团跑到门口，大声说：“新年好！”|tuán tuán pǎo dào mén kǒu dà shēng shuō xīn nián hǎo'], 'Sáng sớm hôm sau, mặt trời mọc rồi. Đoàn Đoàn chạy ra cửa, hô to: “Chúc mừng năm mới!”'],
  ['p15', ['白白也跑来了，两个好朋友|bái bái yě pǎo lái le liǎng gè hǎo péng you', '一起看红灯笼，一起分享小卡片。|yì qǐ kàn hóng dēng long yì qǐ fēn xiǎng xiǎo kǎ piàn'], 'Bạch Bạch cũng chạy đến, hai người bạn thân cùng ngắm đèn lồng đỏ, cùng chia sẻ thiệp nhỏ.'],
  ['p16', ['团团笑着说：|tuán tuán xiào zhe shuō', '“元旦是新年的第一个早晨。|yuán dàn shì xīn nián de dì yī gè zǎo chén', '我要开开心心地，迎接新的一天。”|wǒ yào kāi kāi xīn xīn de yíng jiē xīn de yì tiān'], 'Đoàn Đoàn cười nói: “Nguyên Đán là buổi sáng đầu tiên của năm mới. Mình sẽ vui vẻ đón một ngày mới.”']
];
const ST_G = 'Truyện';
const stFile = k => A.X['st_' + k];
function storyCover() {
  return s => {
    const w = el('div', 'story'), pic = el('div', 'spic'), card = el('div', 'stxt card cov');
    pic.innerHTML = '<img src="img/gpt/story_s00.webp" alt="" draggable="false">';
    card.innerHTML = `<div class="stt"><div class="py">${colorPy('yuán dàn jié de gù shi')}</div><div class="zh">元旦节的故事</div><div class="vi">Câu chuyện ngày Nguyên Đán</div></div><div class="cred">Nội dung truyện: 晓悠绘本馆 · tranh minh hoạ vẽ lại cho bài giảng</div>`;
    const r = el('div', 'row'), b = el('button', 'btn c', I('play') + ' Nghe tên truyện'); b.onclick = () => play(stFile('p01'), card);
    r.append(b, stopBtn()); card.append(r);
    w.append(pic, card); s.append(w, playerBar(A.X.st_full, 'Nghe cả truyện'));
  };
}
function storyPage(i) {
  return s => {
    const [k, lines, vi] = STORY[i], w = el('div', 'story'), pic = el('div', 'spic'), card = el('div', 'stxt card');
    pic.innerHTML = `<img src="img/gpt/story_s${String(i + 1).padStart(2, '0')}.webp" alt="" draggable="false">`;
    const body = el('div', 'sent', lines.map(l => `<p>${rubyL(l)}</p>`).join('')), tr = el('div', 'vi-line story-vi', vi);
    body.onclick = () => play(stFile(k), body);
    card.append(body, tr);
    const r = el('div', 'row'), hear = el('button', 'btn c', I('play') + ' Nghe trang này'), echo = el('button', 'btn', 'Đọc đuổi'), hp = el('button', 'btn w', 'Ẩn / hiện pinyin'), hv = el('button', 'btn w', 'Ẩn / hiện dịch');
    hear.onclick = () => play(stFile(k), body);
    let run = 0;
    echo.onclick = async () => {
      const my = ++run, t0 = Date.now(), tk0 = token;
      const ok = play(stFile(k), body), tk = token;
      if (!await ok || tk !== token || my !== run) return;
      body.classList.add('turn');
      await new Promise(res => later(res, Date.now() - t0 + 900));
      body.classList.remove('turn');
    };
    const st = stopBtn(); st.onclick = () => { run++; stopAudio(); body.classList.remove('turn'); };
    hp.onclick = () => card.classList.toggle('nopy'); hv.onclick = () => tr.classList.toggle('hid');
    cleanup = () => run++;
    r.append(hear, echo, st, hp, hv); card.append(r);
    w.append(pic, card); s.append(w, playerBar(A.X.st_full, 'Nghe cả truyện'));
  };
}
page(ST_G, 'Nguyên Đán · bìa truyện', storyCover(), 'Câu chuyện ngày Nguyên Đán', ST_G);
STORY.forEach((x, i) => page(ST_G, `Nguyên Đán · trang ${i + 1}`, storyPage(i), 'Bấm vào chữ để nghe · “Đọc đuổi” rồi đọc lại theo bạn', ST_G));
XPAGES.splice(XPAGES.findIndex(x => x.title === 'Thành ngữ (2)') + 1, 0, { title: 'Truyện 元旦节的故事', desc: '16 trang, nghe và đọc đuổi', color: C[4], group: ST_G });
