/* Bộ nhân vật: bé gái + bé trai (vẽ vector theo phong cách ảnh người dùng gửi). Dùng: kid(opts) */
(function (G) {
  const PAL = {
    girl: { hair: '#7a483a', hair2: '#5c352b', hl: '#b5766a', top: '#fbe6c8', stripe: '#fff5e2', pants: '#41b3a4', pantsHl: '#86d8cb', pack: '#f4b72f', pack2: '#d99118', strap: '#217f87', clip: '#ff8a76' },
    boy: { hair: '#5a372c', hair2: '#432922', hl: '#8a5a4c', top: '#fbe6c8', sleeve: '#a99bd9', sleeve2: '#8f80c7', pants: '#5a5ea8', pantsHl: '#8e92d6', pack: '#7fd0a0', pack2: '#52aa7d', strap: '#4fae80' }
  };
  const SKIN = '#fcc7a3', SKIN2 = '#f2a98a', EYE = '#4a2b25', MOUTH = '#b8383a', TONGUE = '#ff8c8c', BLUSH = '#f5946a', SHOE = '#2f3b6e', SOLE = '#f7f0e4';
  const f1 = n => Math.round(n * 10) / 10;
  const ln = (d, w, col, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const ell = (x, y, rx, ry, f, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;

  /* ----- mặt ----- */
  const EYES = {
    open: (x, y) => ell(x, y, 8, 10.5, EYE) + `<circle cx="${x + 2.5}" cy="${y - 3.5}" r="2.6" fill="#fff"/>`,
    wide: (x, y) => ell(x, y, 13, 15, '#fff', `stroke="${EYE}" stroke-width="3"`) + ell(x, y + 1, 7.5, 9.5, EYE) + `<circle cx="${x + 2.5}" cy="${y - 3}" r="2.8" fill="#fff"/>`,
    happy: (x, y) => ln(`M${x - 13} ${y + 5}Q${x} ${y - 13} ${x + 13} ${y + 5}`, 5.5, EYE),
    closed: (x, y) => ln(`M${x - 12} ${y - 2}Q${x} ${y + 10} ${x + 12} ${y - 2}`, 5, EYE),
    sleepy: (x, y) => ln(`M${x - 12} ${y}h24`, 5, EYE),
    side: (x, y) => ell(x, y, 8, 10.5, EYE, `transform="translate(5 1)"`) + `<circle cx="${x + 8}" cy="${y - 3}" r="2.5" fill="#fff"/>`,
    up: (x, y) => ell(x, y - 3, 8, 10.5, EYE) + `<circle cx="${x + 2}" cy="${y - 7}" r="2.5" fill="#fff"/>`,
    star: (x, y) => `<path d="M${x} ${y - 15}l4.5 9.5 10 1.5-7.500 7 2 10-9-5-9 5 2-10-7.500-7 10-1.500z" fill="#ffc83d" stroke="#e59a1b" stroke-width="2" stroke-linejoin="round"/>`,
    cryL: (x, y) => ln(`M${x - 11} ${y - 9}L${x + 7} ${y}L${x - 11} ${y + 9}`, 5, EYE),
    cryR: (x, y) => ln(`M${x + 11} ${y - 9}L${x - 7} ${y}L${x + 11} ${y + 9}`, 5, EYE),
    heart: (x, y) => `<path d="M${x} ${y + 12}C${x - 20} ${y - 2} ${x - 8} ${y - 16} ${x} ${y - 5}C${x + 8} ${y - 16} ${x + 20} ${y - 2} ${x} ${y + 12}z" fill="#ff6b78"/>`
  };
  const BROW = {
    none: () => '', norm: (x, y, s) => ln(`M${x - 12} ${y - 29}Q${x} ${y - 36} ${x + 12} ${y - 29}`, 4, EYE),
    up: (x, y) => ln(`M${x - 12} ${y - 36}Q${x} ${y - 46} ${x + 12} ${y - 36}`, 4, EYE),
    sad: (x, y, s) => ln(s < 0 ? `M${x - 13} ${y - 36}L${x + 11} ${y - 27}` : `M${x + 13} ${y - 36}L${x - 11} ${y - 27}`, 4, EYE),
    angry: (x, y, s) => ln(s < 0 ? `M${x - 13} ${y - 27}L${x + 11} ${y - 38}` : `M${x + 13} ${y - 27}L${x - 11} ${y - 38}`, 4.5, EYE),
    one: (x, y, s) => s < 0 ? ln(`M${x - 12} ${y - 38}Q${x} ${y - 48} ${x + 12} ${y - 34}`, 4, EYE) : ln(`M${x - 12} ${y - 29}Q${x} ${y - 35} ${x + 12} ${y - 29}`, 4, EYE)
  };
  const MOUTHS = {
    smile: `<path d="M163 205Q181 224 199 205" fill="none" stroke="${EYE}" stroke-width="5" stroke-linecap="round"/>`,
    small: `<path d="M171 208Q181 216 191 208" fill="none" stroke="${EYE}" stroke-width="4.5" stroke-linecap="round"/>`,
    grin: `<path d="M157 199Q181 206 205 199Q203 234 181 234Q159 234 157 199Z" fill="${MOUTH}"/><path d="M168 224Q181 215 194 224Q190 233 181 233Q172 233 168 224Z" fill="${TONGUE}"/>`,
    big: `<path d="M148 196Q181 206 214 196Q214 248 181 248Q148 248 148 196Z" fill="${MOUTH}"/><path d="M162 234Q181 220 200 234Q194 246 181 246Q168 246 162 234Z" fill="${TONGUE}"/><path d="M152 198Q181 208 210 198" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    o: `<ellipse cx="181" cy="214" rx="11" ry="14" fill="${MOUTH}"/><ellipse cx="181" cy="220" rx="6" ry="6" fill="${TONGUE}"/>`,
    oo: `<ellipse cx="181" cy="212" rx="7" ry="8" fill="${MOUTH}"/>`,
    flat: `<path d="M167 213h28" stroke="${EYE}" stroke-width="5" stroke-linecap="round"/>`,
    sad: `<path d="M165 224Q181 205 197 224" fill="none" stroke="${EYE}" stroke-width="5" stroke-linecap="round"/>`,
    pout: `<path d="M168 220Q181 208 194 220" fill="none" stroke="${EYE}" stroke-width="5" stroke-linecap="round"/>`,
    tongue: `<path d="M160 203Q181 222 202 203" fill="none" stroke="${EYE}" stroke-width="5" stroke-linecap="round"/><path d="M172 213Q181 235 190 213Z" fill="${TONGUE}" stroke="${MOUTH}" stroke-width="2.5" stroke-linejoin="round"/>`,
    cat: `<path d="M163 207Q172 218 181 207Q190 218 199 207" fill="none" stroke="${EYE}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    wavy: `<path d="M160 214q7-9 14 0t14 0t14 0" fill="none" stroke="${EYE}" stroke-width="4.5" stroke-linecap="round"/>`
  };
  const EXPR = {
    smile: { eyes: 'open', brow: 'norm', mouth: 'smile' },
    grin: { eyes: 'open', brow: 'up', mouth: 'grin' },
    laugh: { eyes: 'happy', brow: 'up', mouth: 'big' },
    cheer: { eyes: 'happy', brow: 'up', mouth: 'grin', x: ['spark'] },
    wow: { eyes: 'wide', brow: 'up', mouth: 'o', x: ['burst'] },
    wink: { eyes: ['open', 'happy'], brow: 'norm', mouth: 'tongue' },
    think: { eyes: 'up', brow: 'one', mouth: 'flat', x: ['dots'] },
    ask: { eyes: 'up', brow: 'one', mouth: 'small', x: ['qmark'] },
    sad: { eyes: 'open', brow: 'sad', mouth: 'sad' },
    cry: { eyes: ['cryL', 'cryR'], brow: 'sad', mouth: 'big', x: ['tears'] },
    angry: { eyes: 'open', brow: 'angry', mouth: 'pout', x: ['vein'] },
    sleepy: { eyes: 'sleepy', brow: 'none', mouth: 'oo', x: ['zzz'] },
    shy: { eyes: 'side', brow: 'sad', mouth: 'small', x: ['sweat'] },
    love: { eyes: 'heart', brow: 'up', mouth: 'smile', x: ['hearts'] },
    star: { eyes: 'star', brow: 'up', mouth: 'grin' },
    sing: { eyes: 'closed', brow: 'up', mouth: 'o', x: ['note'] },
    proud: { eyes: 'happy', brow: 'norm', mouth: 'smile', x: ['burst'] },
    cute: { eyes: 'open', brow: 'norm', mouth: 'cat' },
    oops: { eyes: 'side', brow: 'sad', mouth: 'wavy', x: ['sweat'] },
    listen: { eyes: 'side', brow: 'norm', mouth: 'small' },
    yum: { eyes: 'closed', brow: 'norm', mouth: 'tongue' }
  };
  function extras(list, hx = 0) {
    let s = '';
    for (const k of list || []) {
      if (k === 'sweat') s += `<path d="M278 112q12 18 0 26q-12-8 0-26z" fill="#d8f1ff" stroke="#74c0e8" stroke-width="3" stroke-linejoin="round"/>`;
      if (k === 'burst') s += ln('M296 70l16-14M306 100l22-4M292 44l5-20', 7, '#ffc531');
      if (k === 'spark') s += `<path d="M58 70l7 15 15 7-15 7-7 15-7-15-15-7 15-7z" fill="#ffc83d"/><path d="M304 60l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="#ff9c8a"/>`;
      if (k === 'dots') s += `<circle cx="292" cy="60" r="6" fill="#c9b8b0"/><circle cx="314" cy="40" r="8" fill="#c9b8b0"/><circle cx="342" cy="14" r="11" fill="#e6dbd5"/>`;
      if (k === 'qmark') s += `<text x="300" y="70" font-size="76" font-weight="900" fill="#f2735a" font-family="Nunito,Arial,sans-serif">?</text>`;
      if (k === 'tears') s += `<path d="M116 202q-9 22 0 30q9-8 0-30zM246 202q-9 22 0 30q9-8 0-30z" fill="#bfe6fb" stroke="#6dbbe6" stroke-width="3"/>`;
      if (k === 'vein') s += ln('M262 94l12 8-12 8M274 90l-4 8', 4.5, '#e2432f');
      if (k === 'zzz') s += `<text x="276" y="80" font-size="40" font-weight="900" fill="#8a7fd1" font-family="Nunito,Arial,sans-serif">Z</text><text x="310" y="46" font-size="30" font-weight="900" fill="#b0a7e6" font-family="Nunito,Arial,sans-serif">z</text>`;
      if (k === 'hearts') s += `<path d="M300 70c-14-9-8-24 0-17c8-7 14 8 0 17z" fill="#ff6b78"/><path d="M60 62c-11-7-6-19 0-13c6-6 11 6 0 13z" fill="#ff9aa2"/>`;
      if (k === 'note') s += `<path d="M300 90V40l24-8v46" fill="none" stroke="#f2735a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="292" cy="92" rx="10" ry="8" fill="#f2735a"/><ellipse cx="316" cy="80" rx="10" ry="8" fill="#f2735a"/>`;
    }
    return s;
  }
  function face(who, ex) {
    const E = typeof ex === 'string' ? (EXPR[ex] || EXPR.smile) : ex;
    const eyes = Array.isArray(E.eyes) ? E.eyes : [E.eyes, E.eyes];
    const eL = EYES[eyes[0]](141, 168), eR = EYES[eyes[1]](221, 168);
    const bw = BROW[E.brow || 'norm'];
    const brows = (bw(141, 168, -1) + bw(221, 168, 1));
    const blush = ell(118, 198, 25, 14, BLUSH, 'opacity=".9"') + ell(244, 198, 25, 14, BLUSH, 'opacity=".9"');
    return blush + eL + eR + brows + `<circle cx="181" cy="189" r="2.8" fill="${SKIN2}"/>` + (MOUTHS[E.mouth] || MOUTHS.smile);
  }

  /* ----- đầu ----- */
  const HAIR = { mom: '#4a2f2a', dad: '#3d2c2a', grandma: '#d9d4dc', grandpa: '#d9d4dc', baby: '#7a483a' };
  function head(who, ex, o = {}) {
    const P = PAL[who] || PAL.girl, st = o.style || who;
    const hc = o.hair || (HAIR[st] || P.hair), hc2 = o.hair2 || hc, skin = o.skin || SKIN;
    const earL = `<circle cx="90" cy="172" r="17" fill="${skin}"/><circle cx="92" cy="172" r="8" fill="${SKIN2}" opacity=".55"/>`;
    const earR = `<circle cx="272" cy="172" r="17" fill="${skin}"/><circle cx="270" cy="172" r="8" fill="${SKIN2}" opacity=".55"/>`;
    const faceShape = `<path d="M88 150C88 100 128 82 181 82C234 82 274 100 274 150C274 205 236 242 181 242C126 242 88 205 88 150Z" fill="${skin}"/>`;
    const fringe = `<path d="M84 168C74 88 124 48 184 48C248 48 290 88 278 168C272 130 250 108 222 106C196 128 150 120 120 128C102 134 90 148 84 168Z" fill="${hc}"/>`;
    let back = '', front = '';
    if (st === 'girl') {
      back = `<path d="M70 178C58 96 104 36 181 36C258 36 304 96 292 178C290 214 298 240 286 264C262 276 242 266 238 242L124 242C120 266 100 276 76 264C64 240 72 214 70 178Z" fill="${P.hair2}"/>`;
      front = fringe + ln('M112 76q10-14 18-2t18-6', 5, P.hl) + `<rect x="228" y="96" width="30" height="13" rx="6.500" fill="${P.clip}" transform="rotate(-28 243 102)"/>`;
    } else if (st === 'boy' || st === 'dad') {
      back = `<path d="M82 172C72 98 112 46 181 46C250 46 292 98 280 172C276 150 262 130 250 124L112 124C98 132 86 150 82 172Z" fill="${st === 'dad' ? hc : PAL.boy.hair2}"/>` +
        `<path d="M120 60C106 36 138 24 150 46C150 28 186 22 196 44C206 26 242 34 236 58" fill="${hc}"/>`;
      front = `<path d="M86 160C78 92 120 54 184 54C246 54 286 92 276 160C268 128 250 108 226 104C214 120 190 118 172 106C150 116 124 116 108 124C96 132 90 144 86 160Z" fill="${hc}"/>` + ln('M128 78q12-10 20 0t20-6', 5, PAL.boy.hl);
    } else if (st === 'mom' || st === 'long') {
      back = `<path d="M66 180C54 90 104 34 181 34C258 34 308 90 296 180C300 240 306 290 290 318C262 330 244 300 240 262L122 262C118 300 100 330 72 318C56 290 62 240 66 180Z" fill="${hc}"/>`;
      front = `<path d="M84 168C76 86 128 46 184 46C250 46 292 90 278 168C268 126 244 104 214 104C190 124 146 118 118 130C102 138 90 150 84 168Z" fill="${hc}"/>`;
    } else if (st === 'tails') {
      back = `<ellipse cx="60" cy="150" rx="34" ry="44" fill="${hc}" transform="rotate(14 60 150)"/><ellipse cx="302" cy="150" rx="34" ry="44" fill="${hc}" transform="rotate(-14 302 150)"/>` +
        `<path d="M76 172C66 94 112 38 181 38C250 38 296 94 286 172Z" fill="${hc}"/>`;
      front = fringe + `<circle cx="84" cy="116" r="14" fill="#ff8a76"/><circle cx="278" cy="116" r="14" fill="#ff8a76"/>`;
    } else if (st === 'bun' || st === 'grandma') {
      back = `<circle cx="181" cy="38" r="44" fill="${hc}"/><path d="M76 176C66 94 112 46 181 46C250 46 296 94 286 176C282 150 262 126 240 118L122 118C100 126 80 150 76 176Z" fill="${hc}"/>`;
      front = `<path d="M84 168C78 100 126 62 184 62C246 62 288 100 278 168C268 134 246 116 216 112C190 130 150 124 120 134C102 140 90 150 84 168Z" fill="${hc}"/>`;
    } else if (st === 'baby') {
      back = '';
      front = `<path d="M150 80q10-34 30-28q22-4 30 28" fill="${hc}"/><path d="M168 52q8-26 24-12" fill="none" stroke="${hc}" stroke-width="9" stroke-linecap="round"/>`;
    } else if (st === 'grandpa') {
      back = `<path d="M78 176C70 120 90 100 96 120L96 150zM284 176C292 120 272 100 266 120L266 150z" fill="${hc}"/>`;
      front = `<path d="M96 120C96 90 130 76 181 76C232 76 266 90 266 120C250 100 220 92 181 94C142 92 112 100 96 120Z" fill="${hc}"/>`;
    }
    if (st === 'bear') {
      const fur = '#c98a4d', fur2 = '#b4733a';
      let t = `<circle cx="104" cy="96" r="38" fill="${fur}"/><circle cx="106" cy="100" r="21" fill="#eab091"/><circle cx="258" cy="96" r="38" fill="${fur}"/><circle cx="256" cy="100" r="21" fill="#eab091"/>`;
      t += `<ellipse cx="181" cy="164" rx="104" ry="92" fill="${fur}"/><path d="M160 74q-6-26 14-30M178 72q4-26 26-20" fill="none" stroke="${fur2}" stroke-width="8" stroke-linecap="round"/>`;
      t += `<ellipse cx="181" cy="208" rx="54" ry="40" fill="#f8e3c4"/>` + face(who, ex) + `<ellipse cx="181" cy="188" rx="15" ry="10.500" fill="#6b3a2a"/><ellipse cx="177" cy="185" rx="4" ry="2.500" fill="#a0705c"/>`;
      return t;
    }
    if (st === 'rabbit') {
      const ol = 'stroke="#ead7cf" stroke-width="3"';
      const ear = (x, r, bend) => `<g transform="rotate(${r} ${x} 90)"><ellipse cx="${x}" cy="${bend ? 34 : 20}" rx="28" ry="${bend ? 62 : 76}" fill="#fffaf6" ${ol}/><ellipse cx="${x}" cy="${bend ? 38 : 26}" rx="14" ry="${bend ? 46 : 58}" fill="#ffb9c0"/></g>`;
      let t = ear(130, -8, 0) + ear(232, o.bend ? 38 : 8, o.bend);
      t += `<ellipse cx="181" cy="162" rx="100" ry="86" fill="#fffaf6" ${ol}/>` + face(who, ex) + `<path d="M171 184q10-7 20 0q-4 9-10 9q-6 0-10-9z" fill="#ff8d98"/>`;
      return t;
    }
    let s = back + earL + earR + faceShape + front + face(who, ex);
    if (o.glasses) s += `<circle cx="141" cy="168" r="27" fill="none" stroke="#6b4b55" stroke-width="5"/><circle cx="221" cy="168" r="27" fill="none" stroke="#6b4b55" stroke-width="5"/><path d="M168 166h26" stroke="#6b4b55" stroke-width="5"/>`;
    if (o.mustache) s += `<path d="M150 204q16-10 31 0q15-10 31 0q-6 12-31 6q-25 6-31-6z" fill="${HAIR.dad}"/>`;
    return s;
  }

  /* ----- tay (IK) ----- */
  function hand(T, ang, type, skin = SKIN) {
    const a = ang * 180 / Math.PI, sk2 = skin === SKIN ? SKIN2 : '#00000022';
    let g = '';
    if (type === 'open') g = ell(15, 0, 21, 17, skin) + ell(6, -17, 8, 11, skin, 'transform="rotate(-25 6 -17)"') + ln('M22-6l10-2M22 2l11 0M20 9l9 3', 4, sk2, 'opacity=".6"');
    else if (type === 'point') g = ell(6, 0, 18, 16, skin) + `<rect x="10" y="-26" width="15" height="40" rx="7.500" fill="${skin}" transform="rotate(-90 10 0)"/>` + ell(0, 14, 7, 8, skin, 'transform="rotate(20)"');
    else if (type === 'thumb') g = ell(6, 0, 19, 17, skin) + `<rect x="-6" y="-38" width="14" height="30" rx="7" fill="${skin}" transform="rotate(-20 0 0)"/>` + ln('M-4 -4h20M-2 5h20', 3, sk2, 'opacity=".6"');
    else g = ell(8, 0, 19, 17, skin) + ln('M2-8q4 6 0 14', 3, sk2, 'opacity=".7"');
    return `<g transform="translate(${f1(T[0])} ${f1(T[1])}) rotate(${f1(a)})">${g}</g>`;
  }
  function arm(S, T, bend, A, hnd, L1 = 66, L2 = 60, w = 40) {
    let dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy);
    const max = L1 + L2 - 2; if (d > max) { T = [S[0] + dx * max / d, S[1] + dy * max / d]; dx = T[0] - S[0]; dy = T[1] - S[1]; d = max; }
    const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    const E = [S[0] + dx * a / d - bend * dy * h / d, S[1] + dy * a / d + bend * dx * h / d];
    const ang = Math.atan2(T[1] - E[1], T[0] - E[0]);
    const pth = `M${f1(S[0])} ${f1(S[1])}L${f1(E[0])} ${f1(E[1])}L${f1(T[0])} ${f1(T[1])}`;
    let out = ln(pth, w + 5, A.edge) + ln(pth, w, A.col);
    if (A.cuff) out += ln(pth, w - 14, A.cuff, 'stroke-dasharray="2 14" opacity=".8"');
    return out + hand(T, ang, hnd, A.skin || SKIN);
  }
  const SL = [120, 300], SR = [242, 300];
  const ARMS = {
    down: [[104, 405, -1, 'fist'], [258, 405, 1, 'fist']],
    wave: [null, [320, 170, 1, 'open']],
    waveL: [[40, 170, -1, 'open'], null],
    cheer: [[62, 150, -1, 'open'], [300, 150, 1, 'open']],
    up1: [null, [292, 120, 1, 'point']],
    point: [null, [336, 290, 1, 'point']],
    pointL: [[24, 290, -1, 'point'], null],
    hips: [[88, 372, 1, 'fist'], [274, 372, -1, 'fist']],
    thumb: [null, [286, 250, 1, 'thumb']],
    hold: [[134, 330, 1, 'fist'], [228, 330, -1, 'fist']],
    cheek: [null, [262, 212, -1, 'open']],
    mouth: [null, [210, 226, -1, 'fist']],
    head: [null, [246, 92, 1, 'open']],
    open2: [[40, 330, -1, 'open'], [322, 330, 1, 'open']],
    hello: [[40, 250, -1, 'open'], [322, 250, 1, 'open']],
    present: [[60, 360, -1, 'open'], null],
    presentR: [null, [300, 360, 1, 'open']],
    clasp: [[170, 340, 1, 'fist'], [190, 340, -1, 'fist']],
    ear: [null, [262, 168, -1, 'open']],
    cover: [[140, 200, 1, 'open'], [222, 200, -1, 'open']],
    carry: [[120, 392, -1, 'fist'], [190, 380, -1, 'fist']],
    shrug: [[70, 330, -1, 'open'], [292, 330, 1, 'open']],
    hug: [[196, 330, 1, 'fist'], [164, 330, -1, 'fist']],
    offer: [[150, 330, 1, 'open'], [212, 330, -1, 'open']],
    back: [null, null]
  };
  const FUR = '#d29555', FUR_E = '#b4733a';
  const CFG = {
    girl: { arm: { col: '#fbe6c8', edge: '#e9cfa6', cuff: '#fff5e2' }, pants: '#41b3a4', hl: '#86d8cb', shoe: SHOE, torso: 'sweater', pack: 'girl', straps: 1, top: '#fbe6c8' },
    boy: { arm: { col: '#a99bd9', edge: '#7f72bd', cuff: '#8f80c7' }, pants: '#5a5ea8', hl: '#8e92d6', shoe: SHOE, torso: 'tee', pack: 'boy', straps: 1, top: '#fbe6c8' },
    mom: { arm: { col: '#ff9c86', edge: '#e07a65' }, pants: '#5f6fb4', hl: '#8d9bdc', shoe: '#7b4a3a', torso: 'blouse', top: '#ff9c86', head: 'mom' },
    dad: { arm: { col: '#79a8e6', edge: '#5b88c6' }, pants: '#4d5287', hl: '#7a80b8', shoe: '#4a3b3a', torso: 'blouse', top: '#79a8e6', head: 'dad', hopt: { mustache: 1 } },
    grandma: { arm: { col: '#f2a07e', edge: '#d9805f' }, pants: '#8d6b78', hl: '#b08e9a', shoe: '#7b4a3a', torso: 'blouse', top: '#f2a07e', head: 'grandma', hopt: { glasses: 1 } },
    grandpa: { arm: { col: '#9ac7a5', edge: '#74a581' }, pants: '#6a6f86', hl: '#9498b0', shoe: '#4a3b3a', torso: 'blouse', top: '#9ac7a5', head: 'grandpa', hopt: { glasses: 1 } },
    bear: { arm: { col: '#fbe6c8', edge: '#e9cfa6', skin: FUR }, pants: '#8fba6a', hl: '#b6d994', shoe: FUR, torso: 'bear', top: '#fbe6c8', head: 'bear', fur: 1 },
    bear2: { arm: { col: '#fbe6c8', edge: '#e9cfa6', skin: FUR }, pants: '#f0a0a8', hl: '#f7c3c8', shoe: FUR, torso: 'bear', top: '#fbe6c8', head: 'bear', fur: 1 },
    bear3: { arm: { col: '#fbe6c8', edge: '#e9cfa6', skin: FUR }, pants: '#79a8e6', hl: '#a9c8f0', shoe: FUR, torso: 'bear', top: '#fbe6c8', head: 'bear', fur: 1 },
    rabbit: { arm: { col: '#fffaf6', edge: '#e6d6ce', skin: '#fffaf6' }, pants: '#fffaf6', hl: '#fffaf6', shoe: '#ff9fae', torso: 'dress', top: '#ffb3bb', head: 'rabbit', fur: 2 }
  };
  const cfgOf = who => CFG[who] || CFG.girl;
  function arms(who, pose) {
    const C = cfgOf(who), A = ARMS[pose] || ARMS.down, dflt = ARMS.down;
    if (pose === 'back') return '';
    let s = '';
    [SL, SR].forEach((S, i) => { const a = A[i] || dflt[i]; s += arm(S, [a[0], a[1]], a[2], C.arm, a[3]); });
    return s;
  }
  function legs(who, stance) {
    const C = cfgOf(who), fur = C.fur;
    const leg = (x, rot, dx = 0, dy = 0) => `<g transform="translate(${x + dx} ${430 + dy}) rotate(${rot})"><rect x="-27" y="-8" width="54" height="${fur === 2 ? 78 : 88}" rx="22" fill="${C.pants}" ${fur === 2 ? 'stroke="#ead7cf" stroke-width="3"' : ''}/>${fur ? '' : `<path d="M-12 8q-3 30 2 56" fill="none" stroke="${C.hl}" stroke-width="6" stroke-linecap="round"/>`}<g transform="translate(0 ${fur === 2 ? 68 : 78})">${fur === 1 ? ell(2, 6, 34, 18, FUR) + ell(2, 10, 16, 9, '#eab091') : ell(2, 4, 34, 18, C.shoe) + (fur === 2 ? '' : `<path d="M-30 12h68q0 10-34 10t-34-10z" fill="${SOLE}"/>`)}</g></g>`;
    if (stance === 'step') return leg(146, 7, -6) + leg(214, -14, 12, -2);
    if (stance === 'jump') return leg(136, 22, -6, -14) + leg(224, -22, 6, -14);
    if (stance === 'apart') return leg(140, 6) + leg(220, -6);
    return leg(150, 0) + leg(210, 0);
  }
  function torso(who) {
    const C = cfgOf(who), P = PAL[who] || PAL.girl;
    switch (C.torso) {
      case 'sweater': return `<path d="M112 270C118 248 146 244 181 244C216 244 244 248 250 270L262 446C230 456 132 456 100 446Z" fill="#fbe6c8"/><path d="M138 392q10-4 14 6M224 392q-10-4-14 6" fill="none" stroke="#3ab5a6" stroke-width="7" stroke-linecap="round"/><path d="M100 436C132 450 230 450 262 436" fill="none" stroke="#f1d8b2" stroke-width="5" stroke-linecap="round"/>`;
      case 'tee': return `<path d="M120 268C126 246 150 242 181 242C212 242 236 246 242 268L248 436C220 446 142 446 114 436Z" fill="#fbe6c8"/><path d="M150 244q31 26 62 0" fill="none" stroke="${P.sleeve}" stroke-width="12" stroke-linecap="round"/>`;
      case 'blouse': return `<path d="M112 270C118 248 146 244 181 244C216 244 244 248 250 270L254 446C226 456 136 456 108 446Z" fill="${C.top}"/><path d="M152 246q29 24 58 0" fill="none" stroke="#fff3e6" stroke-width="11" stroke-linecap="round"/>` + (C.top === '#f2a07e' ? `<path d="M181 262V446" stroke="#d9805f" stroke-width="4"/><circle cx="181" cy="300" r="5" fill="#fff3e6"/><circle cx="181" cy="340" r="5" fill="#fff3e6"/><circle cx="181" cy="380" r="5" fill="#fff3e6"/>` : '');
      case 'dress': return `<path d="M116 272C122 250 146 244 181 244C216 244 240 250 246 272L282 478C232 492 130 492 80 478Z" fill="${C.top}"/><path d="M152 246q29 24 58 0" fill="none" stroke="#fffaf6" stroke-width="12" stroke-linecap="round"/><circle cx="181" cy="300" r="7" fill="#ff7f90"/><path d="M90 470C130 484 232 484 272 470" fill="none" stroke="#ff93a2" stroke-width="6" stroke-linecap="round"/>`;
      case 'bear': return `<path d="M120 268C126 246 150 242 181 242C212 242 236 246 242 268L248 436C220 446 142 446 114 436Z" fill="#fbe6c8"/>` +
        `<path d="M132 320h98l8 120C212 452 150 452 124 440z" fill="${C.pants}"/><path d="M138 270l12 52M224 270l-12 52" stroke="${C.pants}" stroke-width="15" stroke-linecap="round"/><circle cx="146" cy="326" r="8" fill="#f0a24a"/><circle cx="216" cy="326" r="8" fill="#f0a24a"/><rect x="160" y="360" width="42" height="34" rx="8" fill="${C.hl}" opacity=".7"/><circle cx="181" cy="377" r="8" fill="#ffd25a"/>`;
    }
    return '';
  }
  function pack(who) {
    const C = cfgOf(who), P = PAL[who];
    if (C.pack === 'girl') return `<g transform="rotate(-6 100 330)"><rect x="42" y="262" width="96" height="156" rx="34" fill="${P.pack}"/><path d="M52 300q40 10 78 0" fill="none" stroke="${P.pack2}" stroke-width="6" stroke-linecap="round"/><rect x="60" y="334" width="58" height="52" rx="14" fill="${P.pack2}" opacity=".5"/></g>`;
    if (C.pack === 'boy') return `<g transform="rotate(-5 100 330)"><rect x="40" y="264" width="98" height="150" rx="32" fill="${P.pack}"/><path d="M54 296q38 12 76 0" fill="none" stroke="${P.pack2}" stroke-width="6" stroke-linecap="round"/><rect x="58" y="330" width="62" height="54" rx="14" fill="none" stroke="${P.pack2}" stroke-width="6"/></g>`;
    return '';
  }
  function straps(who) {
    const C = cfgOf(who), P = PAL[who];
    if (!C.straps) return '';
    return `<path d="M132 258C128 290 128 330 134 372" fill="none" stroke="${P.strap}" stroke-width="15" stroke-linecap="round"/><path d="M232 258C236 290 236 330 230 372" fill="none" stroke="${P.strap}" stroke-width="15" stroke-linecap="round"/><rect x="124" y="362" width="18" height="16" rx="5" fill="#d9f4ee" opacity=".9"/><rect x="222" y="362" width="18" height="16" rx="5" fill="#d9f4ee" opacity=".9"/>`;
  }
  const neck = who => `<rect x="160" y="228" width="42" height="36" rx="12" fill="${cfgOf(who).fur === 1 ? FUR_E : cfgOf(who).fur === 2 ? '#fffaf6' : SKIN2}"/>`;

  /* ----- ghép ----- */
  function body(who, o = {}) {
    const C = cfgOf(who), pose = o.pose || 'down', ex = o.expr || 'smile', stance = o.stance || 'stand';
    const hs = C.head || who;
    let s = pack(who) + legs(who, stance) + neck(who) + torso(who) + straps(who) + arms(who, pose);
    s += head(PAL[who] ? who : 'girl', ex, Object.assign({ style: hs }, C.hopt || {}, o.h || {}));
    const E = typeof ex === 'string' ? EXPR[ex] : ex;
    s += extras(E && E.x);
    if (o.tilt) s = `<g transform="rotate(${o.tilt} 180 260)">${s}</g>`;
    return s;
  }
  G.KIT = { PAL, EXPR, ARMS, CFG, MOUTHS, MOUTH, TONGUE, head, body, face, extras, ln, ell, SKIN, SKIN2, EYE, HAIR };
  const VB = { full: '0 0 360 580', bust: '40 20 290 330', head: '60 20 250 260', half: '0 0 360 470', fullR: '0 -60 360 640', headR: '60 -60 250 320' };
  const wrap = (who, o) => { const flip = o.flip ? 'translate(360 0) scale(-1 1)' : ''; return flip ? `<g transform="${flip}">${body(who, o)}</g>` : body(who, o); };
  G.kidG = (who, o = {}) => `<g transform="translate(${o.x || 0} ${o.y || 0}) scale(${o.s || 1})">${wrap(who, o)}</g>`;
  G.kid = (who, o = {}) => {
    const mode = o.crop || (who === 'rabbit' ? 'fullR' : 'full');
    return `<svg class="kidsvg ${o.cls || ''}" viewBox="${o.vb || VB[mode]}" aria-hidden="true">${wrap(who, o)}</svg>`;
  };
  G.kidVB = VB;
})(typeof window !== 'undefined' ? window : globalThis);

;
/* Đồ vật, cảnh nền và tranh minh hoạ truyện (vẽ vector, cùng phong cách hai bạn nhỏ) */
(function (G) {
  let UID = 0; const uid = () => 'u' + (++UID);
  const R = (x, y, w, h, rx, f, e = '') => typeof rx === 'string' ? R(x, y, w, h, 0, rx, f || '') : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
  const E = (x, y, rx, ry, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
  const C = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const P = (d, f = 'none', e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
  const L = (d, w, c, e = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
  const T = (x, y, t, s, f, e = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-family="WK,KaiTi,STKaiti,serif" font-weight="700" ${e}>${t}</text>`;
  const g = (tr, inner) => `<g transform="${tr}">${inner}</g>`;
  const place = (who, cx, foot, s, o = {}) => KIT_G(who, cx, foot, s, o);
  const KIT_G = (who, cx, foot, s, o) => G.kidG(who, Object.assign({ x: cx - 180 * s, y: foot - 555 * s, s }, o));

  /* ----- đồ vật ----- */
  const cloud = (x, y, k = 1, f = '#fff') => `<g transform="translate(${x} ${y}) scale(${k})" fill="${f}"><circle cx="30" cy="30" r="22"/><circle cx="62" cy="20" r="28"/><circle cx="94" cy="32" r="20"/><rect x="28" y="30" width="68" height="22" rx="11"/></g>`;
  const lantern = (x, y, k = 1, len = 40) => `<g transform="translate(${x} ${y}) scale(${k})">${L(`M0 ${-len}V0`, 3, '#7a4a35')}${R(-11, -4, 22, 9, 3, '#e5a93a')}${E(0, 28, 32, 27, '#e8433b')}${E(0, 28, 15, 27, '#f46d5b')}${R(-11, 50, 22, 8, 3, '#e5a93a')}${L('M0 58v22M-7 58v17M7 58v17', 3, '#e5a93a')}${L('M-24 14h48M-30 30h60M-24 46h48', 2, '#c42f2b', 'opacity=".55"')}</g>`;
  const treeW = (x, y, k = 1, lan = true) => `<g transform="translate(${x} ${y}) scale(${k})">${L('M0 0C-3 -90-12 -160-34 -250M-8 -100C30 -140 90 -160 140 -200M-14 -170C-60 -200-110 -210-150 -250', 24, '#8e5d3d')}${L('M-34 -250C-40 -280-30 -300-20 -312M140 -200C160 -226 180 -236 196 -246M-150 -250C-170 -262-186 -282-190 -300', 14, '#8e5d3d')}${L('M-40 -262q10 6 24 0M20 -150q40-14 100-52M-60 -208q-34-6-84 36', 9, '#fff', 'opacity=".95"')}${lan ? lantern(120, -176, .7, 0) + lantern(-110, -212, .7, 0) + lantern(10, -140, .6, 0) : ''}</g>`;
  const bush = (x, y, k = 1, f = '#9fcf86') => `<g transform="translate(${x} ${y}) scale(${k})">${C(0, 0, 50, f)}${C(-46, 14, 36, f)}${C(48, 16, 38, f)}${C(0, -26, 30, '#b6dc9a')}</g>`;
  const blossomTree = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${L('M0 0C4-60 20-110 60-170M30-100C-20-140-50-170-90-190', 18, '#8e5d3d')}${[[60, -190, 44], [100, -150, 38], [20, -200, 38], [-90, -210, 40], [-50, -170, 34], [110, -210, 30], [-20, -230, 30]].map(([a, b, r]) => C(a, b, r, '#ffb3bf')).join('')}${[[40, -210], [90, -170], [-70, -200], [-30, -240], [120, -230]].map(([a, b]) => C(a, b, 14, '#ffd0d8')).join('')}</g>`;
  const blossomDot = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})">${[0, 72, 144, 216, 288].map(a => E(0, -11, 8, 11, f, `transform="rotate(${a})"`)).join('')}${C(0, 0, 5, '#ffe28a')}</g>`;
  const sun = (x, y, r = 50, rays = true) => `<g transform="translate(${x} ${y})">${rays ? [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => L(`M0 ${-r - 12}V${-r - 30}`, 8, '#ffcf5c', `transform="rotate(${a})"`)).join('') : ''}${C(0, 0, r, '#ffd24f')}${C(0, 0, r - 10, '#ffe27a')}</g>`;
  const sunFace = (x, y, r = 40) => `<g transform="translate(${x} ${y})">${[0, 40, 80, 120, 160, 200, 240, 280, 320].map(a => L(`M0 ${-r - 8}V${-r - 20}`, 6, '#ffbf3f', `transform="rotate(${a})"`)).join('')}${C(0, 0, r, '#ffd84f')}${C(-r * .35, -r * .1, r * .08, '#6a3a2a')}${C(r * .35, -r * .1, r * .08, '#6a3a2a')}${L(`M${-r * .3} ${r * .22}Q0 ${r * .6} ${r * .3} ${r * .22}`, r * .08, '#6a3a2a')}${E(-r * .55, r * .2, r * .17, r * .1, '#ff9a7a', 'opacity=".8"')}${E(r * .55, r * .2, r * .17, r * .1, '#ff9a7a', 'opacity=".8"')}</g>`;
  const card = (x, y, w = 150, rot = 0, drawn = true) => `<g transform="translate(${x} ${y}) rotate(${rot})">${R(-w / 2 - 4, -w * .35 - 4, w + 8, w * .7 + 8, 12, '#fff7ec', 'stroke="#e3c9a8" stroke-width="3"')}${R(-w / 2 + 6, -w * .35 + 6, w - 12, w * .7 - 12, 8, '#fffdf8', 'stroke="#e8554b" stroke-width="3"')}${drawn ? sunFace(0, -4, w * .2) + `<g transform="translate(0 ${w * .26})">${P('M0 0l-18-10q-8 8 0 14zM0 0l18-10q8 8 0 14z', '#e8554b')}${C(0, 0, 5, '#c93c35')}</g>` : ''}</g>`;
  const bowl = (x, y, f, k = 1, steam = true) => `<g transform="translate(${x} ${y}) scale(${k})">${E(0, 0, 44, 12, f)}${P('M-44 0Q-40 40 0 42Q40 40 44 0Z', '#f4efe6')}${P('M-44 0Q-40 40 0 42Q40 40 44 0Z', 'none', 'stroke="#e6dccb" stroke-width="3"')}${R(-18, 40, 36, 6, 3, '#e6dccb')}${steam ? L('M-14 -14q-8-14 0-26q8-12 0-24M10 -14q-8-14 0-26q8-12 0-24', 5, '#fff', 'opacity=".8"') : ''}</g>`;
  const plateCorn = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${E(0, 6, 58, 16, '#f4efe6')}${E(0, 0, 44, 11, '#fff7ec')}${[[-22, -4], [4, -8], [26, -2], [-6, 2]].map(([a, b]) => R(a - 18, b - 11, 36, 20, 9, '#f6c957', 'transform="rotate(-8)"') + L(`M${a - 10} ${b - 2}h20M${a - 10} ${b + 4}h20`, 2, '#e3a93c', 'transform="rotate(-8)"')).join('')}</g>`;
  const sparkle = (x, y, k = 1, f = '#fff') => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-18l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="${f}"/>`;
  const star = (x, y, k = 1, f = '#ffd24f') => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-16l4.5 10 11 1-8.300 7.500 2.500 11-9.700-6-9.700 6 2.500-11-8.300-7.500 11-1z" fill="${f}"/>`;
  const heart = (x, y, k = 1, f = '#ff6b78') => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 14C-24-4-14-22 0-10C14-22 24-4 0 14z" fill="${f}"/>`;
  const bubble = (x, y, w, h, tail = 'l', f = '#fff') => `<g>${R(x, y, w, h, 28, f, 'stroke="#f0d6c8" stroke-width="3"')}${tail === 'l' ? P(`M${x + 40} ${y + h - 2}l-16 30l44-26`, f) : P(`M${x + w - 40} ${y + h - 2}l16 30l-44-26`, f)}</g>`;
  const window_ = (x, y, w, h, inner) => { const id = uid(); return `<g><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath><g clip-path="url(#${id})">${inner}</g>${R(x - 10, y - 10, w + 20, h + 20, 14, 'none', 'stroke="#c58a55" stroke-width="20"')}${R(x + w / 2 - 5, y, 10, h, 0, '#c58a55')}${R(x, y + h / 2 - 5, w, 10, 0, '#c58a55')}</g>`; };
  const curtain = (x, y, h, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)">${P(`M0 0C40 0 70 10 70 20C60 ${h * .4} 70 ${h * .75} 46 ${h}L0 ${h}Z`, '#9fd09a')}${L(`M18 6C26 ${h * .3} 18 ${h * .7} 22 ${h - 6}`, 4, '#85bd80')}${L(`M40 10C48 ${h * .3} 40 ${h * .7} 38 ${h - 6}`, 4, '#85bd80')}${E(52, h * .5, 14, 7, '#ffe08a')}</g>`;
  const bed = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${R(-10, -70, 30, 160, 10, '#c58a55')}${C(5, -78, 16, '#d9a06a')}${R(0, 20, 330, 70, 16, '#fff7ec')}${R(220, -30, 24, 160, 10, '#c58a55')}${C(232, -38, 16, '#d9a06a')}${R(10, 6, 90, 40, 18, '#fffdf8')}${P('M70 30h250q10 0 10 14v46H70z', '#a8d99a')}${[[130, 62], [200, 54], [270, 64]].map(([a, b]) => cloud(a - 22, b - 20, .3, '#e8f6e0')).join('')}${R(0, 84, 340, 12, 6, '#a97444')}</g>`;
  const table = (x, y, w = 360, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${R(0, 0, w, 24, 10, '#e2a867')}${R(20, 24, 20, 120, 6, '#c58a55')}${R(w - 40, 24, 20, 120, 6, '#c58a55')}${R(0, 20, w, 8, 4, '#c58a55', 'opacity=".5"')}</g>`;
  const gate = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${R(-170, -330, 340, 36, 10, '#2e9f94')}${P('M-210-296q60 0 90-30h240q30 30 90 30z', '#35b3a6')}${[-170, -100, -30, 40, 110].map(a => L(`M${a} -300q10 14 24 0`, 6, '#7fd9cc')).join('')}${R(-140, -296, 280, 22, 4, '#e0463c')}${R(-130, -274, 36, 274, 4, '#d93a31')}${R(94, -274, 36, 274, 4, '#d93a31')}${R(-100, -274, 200, 20, 4, '#f06a58')}${R(-94, -252, 188, 160, 0, '#f8dbc0')}${R(-94, -252, 188, 14, 0, '#fff0e0')}${R(-130, -20, 260, 20, 4, '#f3e3d0')}${[-56, 0, 56].map(a => R(a - 22, -224, 44, 44, 8, '#ffe9d0', 'stroke="#e0463c" stroke-width="4"')).join('')}</g>`;
  const taxi = (x, y, k = 1, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -k : k} ${k})">${R(-170, -92, 340, 74, 30, '#ffc928')}${P('M-100 -92Q-90 -150 -30 -150H60Q110 -150 130 -92Z', '#ffd84a')}${P('M-80 -96Q-72 -138 -32 -138H4V-96Z', '#bfe7f7')}${P('M16 -138H58Q92 -138 108 -96H16Z', '#bfe7f7')}${R(-24, -166, 56, 18, 8, '#fff7ec', 'stroke="#e5a93a" stroke-width="3"')}${R(150, -70, 26, 22, 8, '#fff2a8')}${R(-180, -70, 18, 22, 8, '#ff9a8a')}${R(-170, -40, 340, 14, 6, '#e8ad1a', 'opacity=".5"')}${[-100, 100].map(a => C(a, -14, 34, '#4a4358') + C(a, -14, 16, '#cfc8d6')).join('')}${R(-40, -58, 70, 8, 4, '#f2a81d')}</g>`;
  const gingham = (x, y, w, h) => { const id = uid(); const cs = [], rs = []; for (let i = 0; i < w / 40; i++) cs.push(R(x + i * 40, y, 20, h, 0, '#f7b6a8', 'opacity=".55"')); for (let j = 0; j < h / 40; j++) rs.push(R(x, y + j * 40, w, 20, 0, '#f7b6a8', 'opacity=".55"')); return R(x, y, w, h, 0, '#fff6ee') + cs.join('') + rs.join(''); };
  const hills = (y, f1, f2, W = 800) => P(`M0 ${y}Q${W * .2} ${y - 70} ${W * .45} ${y - 20}T${W} ${y - 30}V${y + 260}H0Z`, f1) + P(`M0 ${y + 40}Q${W * .3} ${y - 10} ${W * .6} ${y + 30}T${W} ${y + 10}V${y + 260}H0Z`, f2);
  const snowfall = (n = 22, W = 800, Hh = 400, seed = 3) => { let s = seed, o = ''; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) o += C(rnd() * W, rnd() * Hh, 2 + rnd() * 4, '#fff', 'opacity=".85"'); return o; };
  const roomBg = (wall, floor, fy = 470) => R(0, 0, 800, 640, wall) + R(0, fy, 800, 640 - fy, floor) + R(0, fy - 8, 800, 12, '#fff4e4') + R(0, fy + 4, 800, 6, '#00000010');
  const pic = (inner, bg = '#fdeedd') => `<svg class="story-svg" viewBox="0 0 800 640" aria-hidden="true">${R(0, 0, 800, 640, bg)}${inner}</svg>`;
  const outsideV = `${R(0, 0, 800, 400, '#cfe9f8')}${cloud(40, 40, .8)}${hills(300, '#f4f8fb', '#fff')}${treeW(150, 380, .8)}`;

  /* ----- phụ kiện cầm tay ----- */
  const sparkles = (pts) => pts.map(([a, b, k]) => sparkle(a, b, k)).join('');

  /* ======= 16 cảnh truyện ======= */
  const S = {};
  S.cover = () => pic(`${R(0, 0, 800, 330, '#d6ecfa')}${sun(640, 250, 56, false)}${hills(330, '#eaf4fb', '#fff')}${treeW(640, 450, 1.05)}${R(0, 430, 800, 210, '#f6f9fc')}${P('M0 470Q200 440 420 470T800 450V640H0z', '#fff')}${place('bear', 280, 560, .85, { pose: 'present', expr: 'cheer' })}${card(190, 330, 150, -6)}${bush(60, 500, .7, '#c8e0d2')}${bush(760, 530, .6, '#c8e0d2')}${snowfall(24, 800, 380, 5)}`, '#d6ecfa');
  S.p2 = () => pic(`${roomBg('#fdeedd', '#e7c39a', 500)}${window_(470, 70, 270, 300, R(470, 70, 270, 300, '#bfe3f7') + cloud(480, 90, .5) + treeW(560, 400, .55) + snowfall(10, 800, 380, 2))}${curtain(432, 50, 340, false)}${curtain(790, 50, 340, true)}${place('bear', 190, 560, .78, { pose: 'down', expr: 'wow' })}${bed(30, 430, 1)}${E(150, 600, 120, 16, '#00000012')}`);
  S.p3 = () => pic(`${roomBg('#fff0dd', '#e6c093', 480)}${window_(80, 70, 230, 250, R(80, 70, 230, 250, '#bfe3f7') + treeW(150, 340, .5))}${place('bear', 250, 585, .78, { pose: 'up1', expr: 'ask', stance: 'step' })}${place('grandma', 560, 585, .8, { pose: 'present', expr: 'smile' })}${bubble(430, 70, 260, 110, 'l')}${T(560, 142, '灯笼？', 58, '#e8433b')}`);
  S.p4 = () => pic(`${roomBg('#fff0dd', '#e6c093', 480)}${R(70, 80, 190, 250, 18, '#fffdf8', 'stroke="#e3c9a8" stroke-width="5"')}${R(70, 80, 190, 62, 18, '#ec5a4c')}${T(165, 128, '1月', 40, '#fff')}${T(165, 255, '1', 130, '#e8433b', 'font-family="Nunito,Arial,sans-serif" font-weight="900"')}${T(165, 310, '元旦', 36, '#8d5d3d')}${place('bear', 330, 585, .78, { pose: 'down', expr: 'listen' })}${place('grandma', 600, 585, .8, { pose: 'point', expr: 'smile', flip: true })}${sparkles([[300, 110, .8], [740, 140, .7]])}${lantern(720, 80, .6, 50)}`);
  S.p5 = () => pic(`${roomBg('#fff0dd', '#e6c093', 480)}${place('bear', 330, 590, .86, { pose: 'head', expr: 'ask' })}${bubble(470, 70, 270, 130, 'l')}${T(605, 160, '元旦？', 62, '#e8433b')}${lantern(110, 80, .7, 40)}${lantern(700, 270, .5, 30)}${place('grandma', 640, 600, .6, { pose: 'present', expr: 'smile' })}`);
  S.p6 = () => pic(`${roomBg('#fff0dd', '#e6c093', 500)}${R(100, 40, 190, 210, 18, '#fffdf8', 'stroke="#e3c9a8" stroke-width="5"')}${T(195, 195, '元', 150, '#e8433b')}${R(320, 40, 190, 210, 18, '#fffdf8', 'stroke="#e3c9a8" stroke-width="5"')}${T(415, 195, '旦', 150, '#e8433b')}${sun(660, 130, 40, true)}${R(600, 156, 120, 12, 6, '#e8a96a')}${place('grandma', 230, 620, .62, { pose: 'present', expr: 'smile' })}${place('bear', 570, 620, .62, { pose: 'down', expr: 'listen' })}`);
  S.p7 = () => pic(`${R(0, 0, 800, 380, '#cfe9f8')}${sun(640, 220, 60, true)}${hills(330, '#f4f8fb', '#fff')}${R(0, 420, 800, 220, '#f7f4ee')}${lantern(110, 70, .7, 50)}${lantern(700, 70, .6, 50)}${place('bear', 400, 560, .85, { pose: 'cheer', expr: 'cheer', stance: 'jump' })}${[[200, 170], [260, 90], [560, 100], [610, 250], [150, 300]].map(([a, b], i) => star(a, b, 1.1 - i * .08, ['#ffd24f', '#ff9a8a', '#8fd0e8'][i % 3])).join('')}${E(400, 590, 110, 14, '#00000014')}`, '#cfe9f8');
  S.p8 = () => pic(`${roomBg('#fff0dd', '#e6c093', 470)}${table(70, 400, 330, 1)}${R(90, 390, 290, 14, 6, '#fff7ec')}${sparkles([[160, 380, 1], [250, 360, .8], [330, 385, 1.1], [200, 340, .6]])}${place('bear', 190, 540, .78, { pose: 'hold', expr: 'smile' })}${R(150, 386, 70, 18, 8, '#8fd0e8')}${bed(430, 430, .9)}${R(450, 470, 280, 30, 10, '#bfe6b0', 'opacity=".5"')}${place('grandma', 600, 400, .6, { pose: 'present', expr: 'smile' })}${P('M440 470h290v20H440z', '#a8d99a')}`);
  S.p9 = () => pic(`${roomBg('#fff0dd', '#e6c093', 470)}${place('bear', 330, 540, .88, { pose: 'hold', expr: 'smile' })}${table(120, 430, 420, 1)}${card(330, 395, 190, -4)}${R(450, 385, 12, 60, 6, '#ff8a76', 'transform="rotate(30 456 415)"')}${R(480, 392, 12, 56, 6, '#8fd0e8', 'transform="rotate(10 486 420)"')}${place('rabbit', 650, 560, .6, { pose: 'wave', expr: 'smile' })}${sparkles([[250, 330, .9], [420, 320, .7]])}${lantern(90, 90, .6, 40)}`);
  S.p10 = () => pic(`${R(0, 0, 800, 640, '#f6e7d4')}${R(470, 100, 260, 420, 14, '#e06c5a')}${R(490, 120, 220, 400, 10, '#f2a99a')}${C(690, 330, 12, '#e5a93a')}${lantern(600, 60, .6, 20)}${R(0, 520, 800, 120, '#e6c093')}${place('bear', 190, 585, .8, { pose: 'presentR', expr: 'grin' })}${card(325, 365, 110, 8)}${place('rabbit', 590, 585, .78, { pose: 'hold', expr: 'love' })}${heart(470, 150, 1.3)}${heart(740, 90, 1)}`);
  S.p11 = () => pic(`${roomBg('#ffefd6', '#dfb98c', 440)}${R(330, 70, 140, 120, 14, '#fff7ec', 'stroke="#e3c9a8" stroke-width="4"')}${sunFace(400, 130, 28)}${place('grandma', 160, 500, .62, { pose: 'hold', expr: 'smile' })}${place('bear3', 660, 500, .62, { pose: 'hold', expr: 'grin', flip: true })}${place('bear2', 300, 500, .6, { pose: 'hold', expr: 'smile' })}${place('bear', 520, 500, .6, { pose: 'cheer', expr: 'yum' })}${R(60, 390, 680, 28, 12, '#f7e0c0')}${R(80, 410, 640, 14, 6, '#d9a06a')}${bowl(230, 395, '#f29a38', .8)}${bowl(520, 395, '#f29a38', .8)}${plateCorn(380, 392, .9)}${R(110, 424, 22, 120, 6, '#c58a55')}${R(670, 424, 22, 120, 6, '#c58a55')}`);
  S.p12 = () => pic(`${R(0, 0, 800, 640, '#2c3a6b')}${star(120, 90, 1.4)}${star(260, 160, .9, '#fff3b0')}${star(640, 80, 1.2)}${star(720, 200, .8, '#fff3b0')}${C(560, 150, 54, '#fff3c9')}${C(580, 140, 48, '#2c3a6b')}${R(0, 470, 800, 170, '#e6c093')}${R(0, 460, 800, 14, '#f7e0c0')}${place('grandma', 560, 590, .78, { pose: 'present', expr: 'smile' })}${place('bear', 260, 590, .78, { pose: 'hold', expr: 'listen' })}${bubble(60, 60, 220, 100, 'l')}${T(170, 128, '愿望', 52, '#e8433b')}${lantern(740, 40, .5, 20)}`, '#2c3a6b');
  S.p13 = () => pic(`${R(0, 0, 800, 640, '#2c3a6b')}${star(90, 70, 1.2)}${star(700, 60, 1.4)}${star(740, 300, .8, '#fff3b0')}${star(60, 330, .8, '#fff3b0')}${R(0, 500, 800, 140, '#e6c093')}${place('bear', 400, 600, .86, { pose: 'clasp', expr: 'sleepy' })}${E(400, 90, 300, 60, '#ffffff10')}${heart(220, 160, 1.6)}${heart(590, 160, 1.6, '#ff9aa2')}${star(400, 80, 2)}${sparkles([[300, 70, 1.2, '#fff3b0'], [500, 110, 1, '#fff3b0'], [150, 100, .8, '#fff3b0']])}`, '#2c3a6b');
  S.p14 = () => pic(`${R(0, 0, 800, 440, '#ffe3c6')}${R(0, 200, 800, 240, '#ffd1b0')}${sun(400, 330, 110, true)}${hills(380, '#fbe9dc', '#fffaf4')}${R(0, 470, 800, 170, '#f7f4ee')}${gate(660, 500, .55)}${lantern(120, 60, .8, 50)}${lantern(260, 40, .6, 50)}${place('bear', 330, 590, .9, { pose: 'cheer', expr: 'laugh' })}${bubble(470, 90, 280, 120, 'l')}${T(610, 175, '新年好！', 60, '#e8433b')}`, '#ffe3c6');
  S.p15 = () => pic(`${R(0, 0, 800, 400, '#cfe9f8')}${sun(660, 150, 44, true)}${hills(330, '#f4f8fb', '#fff')}${R(0, 440, 800, 200, '#f7f4ee')}${treeW(400, 470, 1.15)}${place('bear', 250, 600, .84, { pose: 'present', expr: 'grin' })}${place('rabbit', 560, 600, .78, { pose: 'offer', expr: 'love' })}${card(402, 330, 120, 0)}${snowfall(14, 800, 360, 9)}`, '#cfe9f8');
  S.p16 = () => pic(`${R(0, 0, 800, 640, '#ffe3c6')}${C(400, 440, 330, '#ffefd8')}${sun(400, 400, 150, true)}${R(0, 470, 800, 170, '#fff6e8')}${P('M0 480Q200 440 400 480T800 470V640H0z', '#fffaf2')}${place('bear', 400, 600, .9, { pose: 'wave', expr: 'laugh' })}${lantern(100, 80, .8, 50)}${lantern(700, 80, .8, 50)}${sparkles([[140, 250, 1.3], [660, 260, 1.1], [220, 140, .8]])}${heart(600, 160, 1.1)}`, '#ffe3c6');
  G.STORY_ART = S;
  G.PROP = { cloud, lantern, treeW, bush, blossomTree, blossomDot, sun, sunFace, card, bowl, plateCorn, sparkle, star, heart, bubble, window_, curtain, bed, table, gate, taxi, gingham, hills, snowfall, roomBg, place, R, E, C, P, L, T, g, uid };
})(typeof window !== 'undefined' ? window : globalThis);

;
/* Hình vẽ riêng cho bộ phát âm (không dùng emoji): icon, tranh minh hoạ từ, khẩu hình, cảnh nền */
(() => {
const D = '#57363a', PK = '#ff9c86', Y = '#FFD56B', M = '#8ED9C4', B = '#8fcfc6', L = '#ffc3a8', O = '#FFB38A', R = '#FF7E85', G = '#9BD77E', W = '#fff', SK = '#FFD9BC', BR = '#8B5E4A';
const OUT = '#B8614F';
const shade = f => { const m = /^#([0-9a-f]{6})$/i.exec(f || ''); if (!m) return /^#fff(fff)?$/i.test(f || '') ? '#DCCBC3' : OUT; const n = parseInt(m[1], 16); const k = v => Math.round(v * .78).toString(16).padStart(2, '0'); return '#' + k(n >> 16) + k((n >> 8) & 255) + k(n & 255); };
const st = (w = 2.6, c = OUT) => `stroke="${c}" stroke-width="${Math.max(1.5, w * .7)}" stroke-linecap="round" stroke-linejoin="round"`;
const svg = (vb, inner, cls = '') => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
const c = (x, y, r, f, s = true) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s ? st(2, shade(f)) : ''}/>`;
const r = (x, y, w, h, rx, f, s = true) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${s ? st(2, shade(f)) : ''}/>`;
const p = (d, f = 'none', w = 2.6, col) => `<path d="${d}" fill="${f}" ${st(w, col || (f === 'none' ? D : shade(f)))}/>`;
const tx = (x, y, t, s = 20, f = D) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="900" fill="${f}" text-anchor="middle" font-family="Nunito">${t}</text>`;

/* ---------- icon nút bấm (khung 32) ---------- */
const IC = {
  speaker: `<path d="M4 12h6l8-7v22l-8-7H4z" fill="currentColor"/><path d="M22 11q4 5 0 10M25.500 7q7 9 0 18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>`,
  play: `<path d="M9 6l18 10L9 26z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>`,
  pause: `<rect x="8" y="6" width="6" height="20" rx="2" fill="currentColor"/><rect x="18" y="6" width="6" height="20" rx="2" fill="currentColor"/>`,
  stop: `<rect x="8" y="8" width="16" height="16" rx="4" fill="currentColor"/>`,
  back: `<path d="M8 11a10 10 0 1 1-1 10M7 4v8h8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  fwd: `<path d="M24 11a10 10 0 1 0 1 10M25 4v8h-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  prev: `<path d="M20 7l-9 9 9 9" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  next: `<path d="M12 7l9 9-9 9" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  menu: `<path d="M6 9h20M6 16h20M6 23h20" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>`,
  pen: `<path d="M6 26l2-7L21 6l5 5-13 13z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>`,
  full: `<path d="M5 12V5h7M20 5h7v7M27 20v7h-7M12 27H5v-7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  check: `<path d="M6 17l7 7 13-15" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  cross: `<path d="M8 8l16 16M24 8L8 24" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>`,
  star: `<path d="M16 3l4 8.500 9 1-6.500 6.500 1.800 9.500-8.300-4.800-8.300 4.800 1.800-9.500L3 12.500l9-1z" fill="${Y}" ${st(2)}/>`,
  fire: `<path d="M16 3c2 7 10 9 10 17a10 9 0 0 1-20 0c0-4 2-7 4-8 0 3 1 4 3 5-1-6 1-10 3-14z" fill="${O}" ${st(2)}/><path d="M16 28c-6-1-5-7 0-11 5 4 6 10 0 11z" fill="${Y}"/>`,
  thumb: `<path d="M5 15h5v13H5zM10 26V15l6-11q4 0 3 6l-1 4h8q3 1 2 4l-3 8q-1 2-3 2h-8z" fill="${Y}" ${st(2)}/>`,
  flag: `<path d="M7 29V4" ${st(3)}/><path d="M7 5h19l-4 6 4 6H7z" fill="${PK}" ${st()}/>`,
};
window.I = (n, s = 22) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- người ---------- */
function head(x, y, k, o = {}) {
  const sty = o.bald ? 'baby' : o.bun ? 'grandma' : o.long ? 'mom' : o.tails ? 'tails' : o.mustache ? 'dad' : 'boy', s = 13 * k / 88;
  return `<g transform="translate(${x} ${y}) scale(${s}) translate(-181 -162)">${KIT.head('boy', 'smile', { style: sty, hair: o.hair, glasses: o.glasses, mustache: o.mustache })}</g>`;
}
const body = (x, y, k, col) => `<path d="M${x - 17 * k} ${y + 28 * k}Q${x - 16 * k} ${y} ${x} ${y}Q${x + 16 * k} ${y} ${x + 17 * k} ${y + 28 * k}Z" fill="${col}" ${st(2, shade(col))}/>`;
const person = (x, y, k, col, o) => body(x, y + 11 * k, k, col) + head(x, y, k, o);
const heart = (x, y, k, f = R) => `<path d="M${x} ${y + 8 * k}C${x - 16 * k} ${y - 3 * k} ${x - 5 * k} ${y - 11 * k} ${x} ${y - 3 * k}C${x + 5 * k} ${y - 11 * k} ${x + 16 * k} ${y - 3 * k} ${x} ${y + 8 * k}Z" fill="${f}" ${st(2)}/>`;
const bubble = (x, y, w, h, t, f = W, s = 18) => r(x, y, w, h, 10, f) + p(`M${x + 10} ${y + h}l-3 9 13-9`, f) + tx(x + w / 2, y + h / 2 + s * .36, t, s);
const sun = (x, y, k = 1) => [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const t = a * Math.PI / 180; return p(`M${x + 15 * k * Math.cos(t)} ${y + 15 * k * Math.sin(t)}L${x + 21 * k * Math.cos(t)} ${y + 21 * k * Math.sin(t)}`, 'none', 3, '#F2A93B'); }).join('') + c(x, y, 11 * k, Y);
const flower = (x, y, k, f = R) => [0, 72, 144, 216, 288].map(a => { const t = (a - 90) * Math.PI / 180; return c(x + 9 * k * Math.cos(t), y + 9 * k * Math.sin(t), 7.5 * k, f); }).join('') + c(x, y, 6 * k, Y);
const cal = (t, f, mark) => r(10, 14, 60, 56, 10, W) + `<path d="M10 24q0-10 10-10h40q10 0 10 10v6H10z" fill="${f}" ${st()}/>` + p('M24 8v12M56 8v12', 'none', 4) + tx(40, 59, t, mark || 24);
const compass = dir => c(40, 40, 30, W) + tx(40, 22, 'B', 11) + tx(40, 66, 'N', 11) + tx(18, 44, 'T', 11) + tx(62, 44, 'Đ', 11) + p(dir > 0 ? 'M34 33l22 7-22 7z' : 'M46 33l-22 7 22 7z', R);
const house = (f = O) => p('M14 38L40 16l26 22v32H14z', f) + p('M8 42L40 14l32 28', 'none', 4);
const clock = (x, y, k) => c(x, y, 20 * k, W) + p(`M${x} ${y - 12 * k}V${y}l${9 * k} ${5 * k}`, 'none', 3);

/* ---------- tranh cho từng từ (khung 80) ---------- */
const W_ART = {
  slow_baba: () => person(40, 30, 1.5, B, { mustache: 1, hair: '#5B4636' }),
  slow_mama: () => person(40, 30, 1.5, PK, { long: 1 }),
  slow_gege: () => person(40, 28, 1.5, M, { hair: '#3E3A52' }),
  slow_didi: () => person(40, 38, 1.25, Y, {}),
  slow_meimei: () => person(40, 36, 1.25, L, { tails: 1 }),
  slow_nainai: () => person(40, 30, 1.5, O, { bun: 1, glasses: 1, hair: '#ded3d0' }),
  slow_tade: () => person(26, 32, 1.15, M, {}) + r(48, 42, 24, 22, 5, Y) + p('M54 42v-5q6-7 12 0v5'),
  slow_tamen: () => person(18, 36, .9, B, {}) + person(62, 36, .9, M, { long: 1 }) + person(40, 32, 1.05, Y, { tails: 1 }),
  slow_hongde: () => p('M40 24c-12-9-28 0-24 20 3 17 14 28 24 22 10 6 21-5 24-22 4-20-12-29-24-20z', R) + p('M40 24q0-12 10-14', 'none', 3.5) + p('M46 14q10-8 17 0-10 8-17 0z', G),
  slow_baide: () => c(26, 46, 15, W) + c(44, 36, 18, W) + c(58, 48, 14, W) + r(18, 46, 48, 15, 7, W, false) + p('M18 61h46', 'none', 2.6),
  slow_heide: () => p('M18 30l6-18 12 12h8l12-12 6 18q8 38-22 38t-22-38z', '#4F4A66') + c(31, 42, 4, Y, false) + c(49, 42, 4, Y, false) + p('M36 52l4 3 4-3', 'none', 2, W),
  slow_nande: () => person(36, 30, 1.4, B, {}) + c(66, 20, 7, B) + p('M71 15l8-8m-7 0h7v7'),
  slow_taidu: () => person(32, 32, 1.35, M, {}) + `<g transform="translate(46 40)">${IC.thumb}</g>`,
  slow_bufen: () => p('M36 40V12a28 28 0 1 0 28 28z', M) + p('M46 32V4a28 28 0 0 1 28 28z', PK),
  slow_daifu: () => person(40, 30, 1.5, W, { glasses: 1 }) + r(46, 54, 16, 16, 4, W) + p('M54 57v10M49 62h10', 'none', 4, R),
  slow_difang: () => p('M8 62l16-8 18 8 18-8 14 8v8l-14-6-18 8-18-8-16 8z', M) + p('M40 56C26 40 22 34 22 26a18 18 0 0 1 36 0c0 8-4 14-18 30z', R) + c(40, 26, 7, W),
  slow_name: () => c(40, 40, 30, Y) + c(30, 34, 3, D, false) + c(50, 34, 3, D, false) + c(40, 52, 7, W) + p('M22 22l12 3M58 22l-12 3'),
  slow_mangma: () => person(40, 26, 1.1, L, { long: 1 }) + r(10, 56, 60, 8, 3, BR) + r(14, 42, 14, 14, 2, W) + r(54, 38, 14, 18, 2, Y),
  slow_laima: () => person(28, 34, 1.2, Y, {}) + p('M50 38q10-14 18-18M66 34l8-2M60 20l-2-9', 'none', 3.5) + c(64, 24, 7, SK),
  slow_haoma: () => bubble(8, 8, 40, 30, '好?', W, 17) + `<g transform="translate(34 36) scale(1.2)">${IC.thumb}</g>`,
  slow_baole: () => person(40, 26, 1.2, O, {}) + c(40, 60, 15, O) + heart(40, 58, .8, W),
  slow_paole: () => c(48, 16, 9, SK) + p('M46 27L36 46M42 34l16 6M42 34l-18-2M36 46l14 10-4 16M36 46L26 60l-14 2', 'none', 6) + p('M6 24h14M4 36h12', 'none', 3, B),
  slow_leima: () => person(38, 34, 1.4, B, {}) + p('M62 14q-9 14 0 17t0-17z', B) + bubble(48, 36, 26, 22, '?', W, 17),
  slow_leile: () => r(8, 46, 64, 20, 8, L) + r(12, 36, 22, 14, 7, W) + head(26, 36, .85, {}) + tx(52, 32, 'Z', 18) + tx(66, 18, 'Z', 13),
  w_jiqi: () => [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="35" y="6" width="10" height="14" rx="3" fill="${B}" ${st()} transform="rotate(${a} 40 40)"/>`).join('') + c(40, 40, 23, B) + c(40, 40, 9, W),
  w_juqi: () => person(26, 36, 1.15, Y, {}) + p('M52 72V10', 'none', 4) + p('M52 12h24l-6 9 6 9H52z', R),
  w_xiuxi: () => p('M16 34h38v14a19 19 0 0 1-38 0z', M) + p('M54 38h6a8 8 0 0 1 0 16h-6', 'none', 3.5) + p('M10 70h52', 'none', 4) + p('M26 24q-6-7 0-14M40 24q-6-7 0-14'),
  w_xiuli: () => p('M50 10a17 17 0 0 0-6 24L16 60a7 7 0 0 0 10 10l27-28a17 17 0 0 0 20-22l-12 12-10-3-3-10 12-10q-5-2-10 1z', B),
  w_juxing3: () => r(10, 54, 60, 16, 4, O) + person(40, 24, 1.05, PK, { long: 1 }) + flower(14, 20, .6, Y) + flower(66, 20, .6, M) + p('M26 8l3 6M54 8l-3 6', 'none', 3, R),
  w_juxing4: () => r(34, 10, 38, 62, 5, L) + [18, 30, 42, 54].map(y => r(40, y, 9, 7, 2, W) + r(56, y, 9, 7, 2, W)).join('') + person(18, 56, .55, Y, {}),
  w_xuyao: () => p('M40 14v36', 'none', 12, O) + c(40, 64, 7, O),
  w_xiyao: () => `<g transform="rotate(-35 40 40)">${r(14, 28, 52, 24, 12, W)}<path d="M40 28h14a12 12 0 0 1 0 24H40z" fill="${R}" ${st()}/></g>` + c(62, 62, 8, Y),
  w_nuli: () => p('M12 64l18-8q-6-18 4-30l6-12q10-4 12 6l-8 6 2 12q14-8 22 4t-6 22q-22 14-50 0z', SK) + p('M62 14l6-7M68 24l8-3', 'none', 3, R),
  w_lvli: () => r(18, 8, 44, 64, 6, W) + head(40, 24, .6, {}) + p('M27 42h26M27 52h26M27 62h18', 'none', 3, '#bc938a'),
  w_quqian: () => r(14, 10, 52, 40, 8, B) + r(22, 18, 36, 14, 3, W) + p('M24 40h32', 'none', 4) + r(24, 44, 32, 24, 3, G) + c(40, 56, 6, Y),
  w_tiqian: () => clock(36, 44, 1.35) + p('M54 10a28 28 0 0 1 18 22M72 22v11H62', 'none', 4, R),
  w_jintian: () => cal('今', PK) , w_mingtian: () => cal('明', M),
  w_jinnian: () => cal('2026', PK, 18), w_mingnian: () => cal('2027', M, 18),
  w_quanxian: () => c(26, 32, 17, Y) + c(26, 32, 6, W) + p('M38 42l30 28M54 58l8-8M62 66l7-7', 'none', 6),
  w_quanmian: () => c(40, 40, 30, B) + p('M26 20q14 0 12 12t-18 12q4 14 14 14t10 12M52 16q-2 14 12 16', G, 2.4),
  w_xinxian: () => p('M14 62q-4-48 52-50 6 56-52 50z', G) + p('M14 62q18-26 40-38', 'none', 3),
  w_xinnian: () => p('M40 4v10M30 70h20M40 70v8', 'none', 3) + `<ellipse cx="40" cy="42" rx="28" ry="24" fill="${R}" ${st()}/>` + r(28, 12, 24, 8, 3, Y) + r(28, 62, 24, 8, 3, Y) + tx(40, 51, '福', 24, Y),
  w_dongbian: () => compass(1), w_xibian: () => compass(-1),
  w_qianbian: () => house() + person(40, 54, .75, B, {}),
  w_houbian: () => person(58, 28, .8, B, {}) + `<g transform="translate(-8 8)">${house()}</g>`,
  e_erge: () => p('M30 58V16l32-8v42', 'none', 5) + c(22, 58, 10, PK) + c(54, 50, 10, M),
  e_ersun: () => person(24, 28, 1.15, O, { bun: 1, hair: '#ded3d0', glasses: 1 }) + person(56, 42, .95, Y, {}),
  e_ertong: () => person(24, 38, 1.05, Y, {}) + person(56, 38, 1.05, PK, { tails: 1 }),
  e_erqie: () => c(40, 40, 30, L) + p('M40 22v36M22 40h36', 'none', 8, W),
  e_erzi: () => person(40, 32, 1.45, B, {}),
  e_erduo: () => p('M24 36C20 6 64 4 62 34c-1 14-14 16-14 28a11 11 0 0 1-22 4', SK, 3) + p('M34 36q0-14 12-12t4 16q-10 4-8 12', 'none', 3),
  e_erbai: () => r(8, 22, 64, 38, 8, G) + tx(40, 50, '200', 25),
  e_nver: () => person(40, 32, 1.45, PK, { tails: 1 }),
  e_yinger: () => `<path d="M18 40q22-14 44 0l-6 28q-16 10-32 0z" fill="${B}" ${st()}/>` + head(40, 28, 1.3, { bald: 1 }) + c(40, 38, 4.5, Y),
  e_jianer: () => person(40, 30, 1.35, R, {}) + p('M4 40h14M62 40h14M6 30v20M74 30v20', 'none', 6),
  e_honghuar: () => p('M40 42v30', 'none', 4, '#5DA85B') + p('M40 62q14-14 24-6-10 12-24 6z', G) + flower(40, 28, 1.5, R),
  e_minger: () => sun(40, 34, 1.15) + p('M6 62q17-20 34 0t34-4v16H6z', M),
  e_haomar: () => r(22, 6, 36, 68, 9, L) + r(27, 16, 26, 20, 4, W) + [46, 56, 66].map(y => [31, 40, 49].map(x => c(x, y, 2.6, D, false)).join('')).join(''),
  e_menkour: () => r(18, 8, 44, 64, 4, O) + r(25, 15, 30, 22, 4, Y) + c(53, 46, 4, W) + p('M8 72h64', 'none', 4),
  e_miantiaor: () => p('M24 36q0-18 8-26M36 36q0-20 8-28M48 36q4-18 14-24', 'none', 3, '#E9A93B') + p('M10 36h60a30 28 0 0 1-60 0z', PK) + p('M20 38q6-10 12 0t12 0 12 0', Y),
  e_qunar: () => p('M12 18l18-8 20 8 18-8v52l-18 8-20-8-18 8z', M) + p('M30 10v52M50 18v52') + tx(40, 50, '?', 30, R),
  e_huahuar: () => c(36, 40, 30, Y) + c(24, 28, 6, R) + c(44, 22, 6, B) + c(52, 40, 6, G) + c(30, 54, 7, W) + p('M52 66l20-30', 'none', 6, BR),
  e_haowanr: () => c(40, 30, 24, PK) + p('M30 14q-8 12 0 26', 'none', 4, W) + p('M40 54q-8 10 4 14t0 10', 'none', 2.5),
  e_yixiar: () => clock(40, 42, 1.4) + p('M12 18l9-9M68 18l-9-9', 'none', 4),
  e_xiaohair: () => person(40, 36, 1.3, M, {}) + c(64, 18, 11, R) + p('M64 29q-4 10-12 12'),
  e_liaotianr: () => bubble(6, 10, 44, 30, '···', M, 22) + bubble(32, 38, 42, 28, '···', PK, 22),
  e_yihuir: () => p('M22 8h36M22 72h36', 'none', 5) + p('M26 10q0 20 14 30-14 10-14 30h28q0-20-14-30 14-10 14-30z', W) + p('M32 22h16l-8 12zM30 68q10-20 20 0z', Y, 1.5),
  e_yikuair: () => person(24, 34, 1.15, B, {}) + person(56, 34, 1.15, PK, { long: 1 }) + heart(40, 14, .9),
  e_yidianr: () => p('M16 24h48l-6 48H22z', W) + p('M21 60h38l-1.500 10h-35z', B) + p('M62 14l-8 22', 'none', 4, R),
  e_youdianr: () => c(40, 40, 30, Y) + p('M26 32l10 2M54 32l-10 2M28 56q12-6 24 0'),
  s_wubai: () => r(8, 22, 64, 38, 8, PK) + tx(40, 50, '500', 25),
  s_fayu: () => p('M34 70L40 10l6 60M28 48h24M22 70l18-24 18 24', 'none', 4) + bubble(46, 8, 30, 22, 'Fr', Y, 14),
  s_fudao: () => person(24, 28, 1.1, M, { glasses: 1 }) + person(58, 42, .9, Y, {}) + r(34, 58, 30, 14, 3, W),
  s_gaohao: () => `<g transform="translate(12 12) scale(1.8)">${IC.thumb}</g>`,
  s_beihai: () => p('M36 40V24q4-16 8 0v16z', W) + p('M30 22h20L40 8z', Y) + p('M6 48q9-10 17 0t17 0 17 0 17 0v24H6z', B),
  s_keyi: () => c(40, 40, 30, G) + p('M24 42l11 11 21-24', 'none', 8, W),
  s_kouyu: () => person(28, 36, 1.2, PK, { long: 1 }) + bubble(44, 8, 32, 26, 'ni', Y, 15),
  s_laoma: () => p('M22 70l4-30 14-8 4-18 8 8 6-10 2 16 14 20-8 8-14-8-6 22z', O) + c(54, 28, 2.4, D, false) + p('M40 32q-8 10-6 24', 'none', 5, '#ded3d0'),
  s_maimi: () => p('M24 24q-14 26-8 44h48q6-18-8-44z', Y) + p('M26 24l-4-12h36l-4 12z', O) + tx(40, 56, '米', 22),
  s_yufa: () => p('M40 18q-16-10-32-2v50q16-8 32 2 16-10 32-2V16q-16-8-32 2z', W) + p('M40 18v50M16 30h16M16 40h16M48 30h16M48 40h16', 'none', 3, '#bc938a'),
  s_maibi: () => `<g transform="rotate(40 40 40)">${r(32, 8, 16, 48, 3, Y)}${p('M32 56l8 18 8-18z', SK)}${r(32, 4, 16, 10, 3, PK)}</g>`,
};
window.wordArt = k => (window.W_NEW && W_NEW[k]) ? svg('0 0 80 80', W_NEW[k](), 'wart') : W_ART[k] ? svg('0 0 80 80', W_ART[k](), 'wart') : '';

/* ---------- khẩu hình ---------- */
const face = mouth => `<circle cx="60" cy="50" r="46" fill="${SK}" ${st()}/>${c(42, 36, 4, D, false)}${c(78, 36, 4, D, false)}${c(30, 54, 7, PK, false)}${c(90, 54, 7, PK, false)}${mouth}`;
const lips = (rx, ry) => `<ellipse cx="60" cy="68" rx="${rx}" ry="${ry}" fill="#8E3B52" stroke="${R}" stroke-width="6"/>`;
const MOUTH = {
  a: lips(18, 20) + `<ellipse cx="60" cy="78" rx="11" ry="6" fill="${PK}"/>`,
  o: lips(12, 14),
  e: lips(20, 9),
  i: `<path d="M32 64q28 24 56 0z" fill="${W}" stroke="${R}" stroke-width="6" stroke-linejoin="round"/><path d="M36 70h48" stroke="${D}" stroke-width="1.5"/>`,
  u: lips(7, 8) + p('M42 62l-6-4M78 62l6-4', 'none', 2.5),
  'ü': lips(5.500, 5) + p('M44 58q6 10 0 20M76 58q-6 10 0 20', 'none', 2.5),
};
window.mouthArt = k => MOUTH[k] ? svg('0 0 120 100', face(MOUTH[k]), 'mouth') : '';
window.puffArt = () => svg('0 0 80 40', p('M6 12q16-8 28 0t20-4M4 24h40q14 0 8 12M14 34q12 6 22-2', 'none', 4, '#5FB7E8') + c(66, 18, 4, B) + c(70, 32, 3, PK), 'puff');

/* ---------- icon trò chơi (khung 100) ---------- */
const GAME = {
  tai: () => p('M16 58v-8a34 34 0 0 1 68 0v8', 'none', 7) + r(8, 52, 24, 34, 12, PK) + r(68, 52, 24, 34, 12, PK) + heart(50, 52, 1.5),
  thanh: () => p('M38 70V20l42-10v50', 'none', 7) + `<ellipse cx="27" cy="72" rx="14" ry="11" fill="${M}" ${st(3)}/><ellipse cx="69" cy="62" rx="14" ry="11" fill="${Y}" ${st(3)}/>`,
  rap: () => p('M12 24h24c-6-18 22-18 16 0h24v24c18-6 18 22 0 16v24H12V64c18 6 18-22 0-16z', L, 3),
  bong: () => p('M34 66q-6 14 4 28M68 58q8 16-6 34', 'none', 2.5) + `<ellipse cx="34" cy="38" rx="24" ry="29" fill="${PK}" ${st(3)}/><ellipse cx="68" cy="34" rx="22" ry="26" fill="${B}" ${st(3)}/>` + p('M22 28q4-10 12-11', 'none', 5, W),
  lat: () => `<g transform="rotate(-12 34 52)">${r(12, 18, 44, 64, 9, B)}${tx(34, 62, '?', 32, W)}</g><g transform="rotate(10 66 52)">${r(44, 20, 44, 64, 9, W)}${heart(66, 52, 1.6)}</g>`,
  bingo: () => r(8, 8, 84, 84, 14, W) + [0, 1, 2].map(i => [0, 1, 2].map(j => r(17 + j * 23, 17 + i * 23, 20, 20, 6, i === j ? PK : '#fdece7', false)).join('')).join('') + p('M18 18l64 64', 'none', 6, R),
  dua: () => p('M18 92V10', 'none', 6) + p('M18 14h66v44H18z', W) + [0, 1, 2, 3].map(i => [0, 1].map(j => r(18 + i * 16.5 + (j % 2 ? 0 : 0), 14 + j * 22 + (i % 2) * 11, 16.5, 11, 0, D, false)).join('')).join(''),
  quay: () => [[0, PK], [60, Y], [120, M], [180, B], [240, L], [300, O]].map(([a, f]) => `<path d="M50 54L50 14A40 40 0 0 1 84.600 34z" fill="${f}" ${st(2.5)} transform="rotate(${a} 50 54)"/>`).join('') + c(50, 54, 9, W) + p('M42 4h16l-8 16z', R),
  chop: () => p('M56 6L18 56h26l-8 38 46-56H54z', Y, 3.5),
  tu: () => c(42, 42, 30, B) + c(42, 42, 19, W) + p('M64 64l24 24', 'none', 11) + tx(42, 51, 'a', 28),
  bien: () => p('M16 36q18-30 56-14M72 8v18H54', 'none', 8, '#e86a55') + p('M84 62q-18 30-56 14M28 92V74h18', 'none', 8, '#3FB598'),
};
window.gameArt = id => svg('0 0 100 100', GAME[id](), 'gart');

/* ---------- cảnh nền ---------- */
const cloud = (x, y, k, f = '#fff') => `<g transform="translate(${x} ${y}) scale(${k})" fill="${f}"><circle cx="30" cy="30" r="22"/><circle cx="62" cy="20" r="28"/><circle cx="94" cy="32" r="20"/><rect x="28" y="30" width="68" height="22" rx="11"/></g>`;
const bloom = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-11" rx="8" ry="11" fill="${f}" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#FFE08A"/></g>`;
const note = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${f}"><ellipse cx="8" cy="40" rx="10" ry="8"/><rect x="14" y="4" width="5" height="36" rx="2"/><path d="M19 4q20 4 16 22-4-12-16-12z"/></g>`;
const balloon = (x, y, k, f, t) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 52q-10 24 4 52" fill="none" stroke="#d9b6ac" stroke-width="2.500"/><ellipse rx="42" ry="50" fill="${f}"/><path d="M-26-12q4-20 20-27" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/><path d="M-6 49h12l-6 10z" fill="${f}"/><text y="14" text-anchor="middle" font-size="44" font-weight="900" fill="#57363a" font-family="Nunito">${t || ''}</text></g>`;
window.scenery = () => svg('0 0 1600 900', [
  cloud(70, 96, .9), cloud(1330, 150, .8), cloud(700, 18, .55),
  bloom(26, 330, 1, '#ffc9bb'), bloom(1574, 470, 1.2, '#ffc3a8'), bloom(30, 640, .8, '#A9E4D2'),
  note(1544, 270, .9, '#ffa996'), note(14, 460, .8, '#8fcfc6'), note(1552, 620, .7, '#8ED9C4'),
  '<path d="M0 838q200-70 430-26t470-6 420-12 280 10v96H0z" fill="#CDEFE0"/><path d="M0 862q260-46 520-8t560-14 520 8v52H0z" fill="#E2F6D8"/>',
  bloom(90, 816, .75, '#ff9c86'), bloom(150, 836, .55, '#FFD56B'), bloom(1490, 822, .75, '#FFB38A'), bloom(1430, 842, .55, '#ffc3a8'),
].join(''), 'scene');
window.coverArt = () => svg('0 0 1600 838', [
  '<circle cx="1440" cy="120" r="74" fill="#FFE08A"/><circle cx="1440" cy="120" r="108" fill="#FFE08A" opacity=".35"/>',
  cloud(80, 60, 1.5), cloud(520, 20, .9), cloud(1160, 190, 1.1), cloud(760, 130, .6),
  balloon(120, 270, 1.1, '#ffb4a2', 'ā'), balloon(300, 120, .8, '#ffd2b3', 'b'), balloon(1420, 380, 1.15, '#ffc3a8', 'ü'), balloon(1330, 600, .75, '#A9E4D2', 'zh'), balloon(1530, 250, .65, '#FFD0A8', 'q'),
  note(660, 90, 1.1, '#ffa996'), note(1010, 60, .9, '#8ED9C4'), note(420, 150, .8, '#8fcfc6'),
  '<path d="M0 640q230-150 520-56t520-20 560-30v304H0z" fill="#D9F2E6"/><path d="M0 720q330-120 680-30t920-40v188H0z" fill="#C4EBCF"/><path d="M0 790q400-60 800-8t800-26v82H0z" fill="#E6F7D9"/>',
  ...[[60, 760, '#ff9c86'], [170, 800, '#FFD56B'], [430, 805, '#ffc3a8'], [620, 785, '#FFB38A'], [1080, 800, '#ff9c86'], [1290, 775, '#8fcfc6'], [1500, 795, '#FFD56B']].map(([x, y, f]) => bloom(x, y, 1.1, f)),
].join(''), 'coverbg');
})();

/* khẩu hình theo chuỗi nguyên âm (ai: a → i) và vị trí lưỡi nhìn nghiêng */
(() => {
const D = '#57363a';
const arrow = '<svg class="to" viewBox="0 0 30 20"><path d="M3 10h22M17 3l8 7-8 7" fill="none" stroke="#f4937a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
window.mouthSeq = k => {
  const v = [...k].filter(x => 'aoeiuü'.includes(x));
  return v.length ? `<span class="mseq n${v.length}">${v.map(mouthArt).join(arrow)}</span>` : '';
};
const TONGUE = {
  flat: 'M122 82Q104 78 90 66Q70 56 46 58Q34 59 29 55',      // đầu lưỡi sát mặt trong răng
  curl: 'M122 82Q104 78 90 70Q72 70 62 58Q54 46 54 36',      // cong lưỡi lên
  mid: 'M122 82Q100 70 86 44Q68 30 52 46Q42 62 30 66',       // mặt lưỡi áp ngạc cứng
};
window.tongueArt = k => {
  const t = ['z', 'c', 's'].includes(k) ? 'flat' : ['zh', 'ch', 'sh', 'r'].includes(k) ? 'curl' : ['j', 'q', 'x'].includes(k) ? 'mid' : '';
  if (!t) return '';
  return `<svg class="tongue" viewBox="0 0 140 100"><path d="M14 42Q22 22 44 28Q76 6 128 30" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/><path d="M18 88Q60 100 128 90" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/><path d="M24 36l3 16 8-1 1-18zM24 76l4-15 8 1 1 17z" fill="#fff" stroke="${D}" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 42q-6 4-4 10M12 72q0 10 6 16" fill="none" stroke="#FF7E85" stroke-width="6" stroke-linecap="round"/><path d="${TONGUE[t]}" fill="none" stroke="#ff8a75" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};
window.paperArt = () => `<svg class="paper" viewBox="0 0 120 60"><circle cx="24" cy="30" r="21" fill="#FFD9BC" stroke="${D}" stroke-width="2.5"/><circle cx="18" cy="24" r="2.5" fill="${D}"/><circle cx="32" cy="24" r="2.5" fill="${D}"/><ellipse cx="34" cy="39" rx="5" ry="6" fill="#8E3B52"/><path d="M52 34q8-5 15 0t14 0M54 44q8-4 14 0t12 0" fill="none" stroke="#5FB7E8" stroke-width="3" stroke-linecap="round"/><path d="M88 10l22 3q-2 18 6 32l-22 4q4-20-6-39z" fill="#fff" stroke="${D}" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
})();

;

/* ---------- giao diện cam san hô: cảnh nền và tranh thanh điệu mới ---------- */
(() => {
const cloud = (x, y, k, o = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity="${o}"><circle cx="30" cy="30" r="22"/><circle cx="62" cy="20" r="28"/><circle cx="94" cy="32" r="20"/><rect x="28" y="30" width="68" height="22" rx="11"/></g>`;
const bloom = (x, y, k, f = '#ffa996') => `<g transform="translate(${x} ${y}) scale(${k})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-11" rx="9" ry="11" fill="${f}" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#ffd97a"/></g>`;
const lantern = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-60V-30" stroke="#c9543f" stroke-width="3"/><rect x="-18" y="-32" width="36" height="9" rx="3" fill="#ffc34d"/><ellipse cy="0" rx="32" ry="26" fill="#f4705a"/><path d="M-14-22q-14 22 0 44M14-22q14 22 0 44M0-25v50" fill="none" stroke="#ffb09c" stroke-width="3"/><rect x="-18" y="23" width="36" height="9" rx="3" fill="#ffc34d"/><path d="M-8 32v22M0 32v28M8 32v22" stroke="#f4705a" stroke-width="3" stroke-linecap="round"/></g>`;
const roof = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 40q30-4 40-34h120q10 30 40 34q-4 14-20 14H20Q4 54 0 40z" fill="#3f9e92"/><path d="M40 6h120" stroke="#f6e3b8" stroke-width="8" stroke-linecap="round"/><path d="M62 14l-8 34M86 14l-4 36M114 14l4 36M138 14l8 34" stroke="#7cc4b8" stroke-width="5"/><rect x="34" y="54" width="132" height="10" fill="#d9604c"/><rect x="48" y="64" width="18" height="60" fill="#d9604c"/><rect x="134" y="64" width="18" height="60" fill="#d9604c"/></g>`;
const gingham = (id, y, h, o) => `<defs><pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#fff6f1"/><rect width="14" height="40" fill="#ff9c86" opacity=".38"/><rect width="40" height="14" fill="#ff9c86" opacity=".38"/></pattern></defs><rect y="${y}" width="1600" height="${h}" fill="url(#${id})" opacity="${o}"/>`;
window.scenery = () => `<svg class="scene" viewBox="0 0 1600 900" aria-hidden="true">${gingham('gh1', 806, 32, .75)}${cloud(620, 22, .55, .9)}${cloud(1360, 132, .7, .85)}${cloud(40, 130, .7, .85)}${bloom(24, 340, 1)}${bloom(40, 392, .6, '#ffc9bb')}${bloom(1574, 300, 1.1)}${bloom(1552, 352, .6, '#ffc9bb')}${bloom(28, 662, .8, '#ffc3a8')}${bloom(1576, 640, .85, '#ffc3a8')}<g opacity=".5">${roof(-92, 700, .8)}${roof(1530, 712, .75)}</g></svg>`;
const balloon = (x, y, k, f, t) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 52q-10 24 4 52" fill="none" stroke="#c98f84" stroke-width="2.5"/><ellipse rx="42" ry="50" fill="${f}"/><path d="M-26-12q4-20 20-27" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/><path d="M-6 49h12l-6 10z" fill="${f}"/><text y="14" text-anchor="middle" font-size="44" font-weight="900" fill="#57363a" font-family="Nunito">${t}</text></g>`;
window.coverArt = () => `<svg class="coverbg" viewBox="0 0 1600 838" aria-hidden="true">${gingham('gh2', 752, 86, .8)}${cloud(90, 40, 1.2)}${cloud(620, 70, .8)}${cloud(1180, 30, 1)}${lantern(420, 62, 1)}${lantern(500, 40, .7)}${lantern(1490, 70, 1.05)}${balloon(110, 130, .95, '#ff9c86', 'ā')}${balloon(255, 74, .65, '#ffd97a', 'b')}${balloon(900, 76, .85, '#9ed8cd', 'ü')}${balloon(1085, 112, .66, '#ffc3a8', 'zh')}${balloon(1345, 92, .72, '#ffb4a2', 'q')}${bloom(60, 640, 1.3)}${bloom(130, 700, .8, '#ffc9bb')}${bloom(1548, 660, 1.2)}${bloom(760, 760, .9, '#ffc3a8')}${bloom(690, 90, .8)}</svg>`;

/* sơ đồ 4 thanh trên thang 5 bậc, hai bạn nhỏ trượt theo đường thanh */
window.tonePic = () => {
  const Y = n => 365 - n * 52;
  const kid = (who, x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><circle r="39" fill="#fff"/><circle r="34" fill="${who === 'girl' ? '#ffd9cf' : '#d9f0ec'}"/><image href="img/kid/head_${who}.webp" x="-33" y="-32" width="66" height="64" preserveAspectRatio="xMidYMid meet"/></g>`;
  const line = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#f06a54" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#tip)"/>`;
  return `<svg class="tonesvg" viewBox="0 58 1000 282" role="img" aria-label="Sơ đồ bốn thanh điệu">
  <defs><marker id="tip" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M1 1l8 4-8 4z" fill="#f06a54"/></marker></defs>
  <rect x="2" y="60" width="996" height="278" rx="30" fill="#fff" opacity=".82"/>
  <path d="M60 330q90-150 190-100t170-40q80-110 180 10t170 20q80-150 210-60v170z" fill="#d9f0ec" opacity=".75"/>
  ${[1, 2, 3, 4, 5].map(n => `<path d="M62 ${Y(n)}H975" stroke="#e8b6aa" stroke-width="2" stroke-dasharray="6 7"/><circle cx="36" cy="${Y(n)}" r="17" fill="#ffab97"/><text x="36" y="${Y(n) + 7}" text-anchor="middle" font-size="21" font-weight="900" fill="#57363a" font-family="Nunito">${n}</text>`).join('')}
  ${line(`M95 ${Y(5)}H262`)}${line(`M340 ${Y(3)}L488 ${Y(5)}`)}${line(`M552 ${Y(2)}Q622 ${Y(.1)} 660 ${Y(1.3)}L728 ${Y(4)}`)}${line(`M805 ${Y(5)}L938 ${Y(1)}`)}
  ${kid('girl', 172, Y(5) + 54, 0)}${kid('boy', 384, Y(5) + 20, -14)}${kid('girl', 636, Y(3) - 4, 0)}${kid('boy', 922, Y(4) + 4, 16)}
  ${bloom(105, 300, .8)}${bloom(300, 308, .65, '#ffc3a8')}${bloom(500, 296, .75)}${bloom(790, 300, .7, '#ffc3a8')}
  </svg>`;
};
})();

;
/* ---------- tranh chính: hai bạn nhỏ (bé gái, bé trai) nhiều dáng, bìa, thanh điệu ---------- */
(() => {
const K = (w, o) => window.kid(w, o), PR = window.PROP;
const duoSvg = (a, b, cls, vb = '0 0 640 580') => {
  const [w1, p1, e1, o1] = a, [w2, p2, e2, o2] = b;
  return `<svg class="kidsvg ${cls || ''}" viewBox="${vb}" aria-hidden="true">${window.kidG(w1, Object.assign({ x: -14, y: 0, pose: p1, expr: e1 }, o1))}${window.kidG(w2, Object.assign({ x: 292, y: 0, pose: p2, expr: e2 }, o2))}</svg>`;
};
/* trang đầu tiên và trang kết: cảnh cổng đỏ, hoa anh đào, taxi */
const heroBase = () => {
  const { R, E, C, P, L } = PR;
  return `${R(0, 0, 860, 560, '#cfe8fa')}${PR.cloud(40, 40, .9)}${PR.cloud(560, 20, .7)}${PR.cloud(300, 120, .5, '#ffffffcc')}` +
    `${PR.blossomTree(330, 470, 1.05)}${PR.gate(722, 470, .6)}${PR.bush(140, 440, .8)}${PR.bush(520, 450, .7, '#8fc67a')}` +
    `${PR.gingham(0, 420, 860, 70)}${P('M0 480Q200 460 430 482T860 470V560H0z', '#d8cdf3')}${E(430, 540, 520, 40, '#c7baec', 'opacity=".5"')}` +
    `${PR.taxi(790, 540, .5)}`;
};
window.heroPic = (v = 0) => {
  const kids = v ? [['girl', 'waveL', 'laugh', { stance: 'step' }], ['boy', 'wave', 'cheer', {}]] : [['girl', 'wave', 'smile', { stance: 'step' }], ['boy', 'thumb', 'grin', {}]];
  return `<svg class="scene-pic" viewBox="0 0 860 560" aria-hidden="true">${heroBase()}` +
    `${window.kidG('girl', Object.assign({ x: 120, y: 80, s: .74, pose: kids[0][1], expr: kids[0][2] }, kids[0][3]))}` +
    `${window.kidG('boy', Object.assign({ x: 390, y: 96, s: .7, pose: kids[1][1], expr: kids[1][2] }, kids[1][3]))}${PR.sparkle(120, 90, 1.1, '#fff')}${PR.sparkle(760, 110, .9, '#fff')}</svg>`;
};
const MAP = {
  b1: () => K('girl', { pose: 'wave', expr: 'smile', crop: 'bust', cls: 'mapkid' }),
  b2: () => K('boy', { pose: 'thumb', expr: 'grin', crop: 'bust', cls: 'mapkid' }),
  b3: () => K('girl', { pose: 'point', expr: 'wow', crop: 'bust', cls: 'mapkid' }),
  bd: () => K('boy', { pose: 'head', expr: 'think', crop: 'bust', cls: 'mapkid' }),
  lt: () => K('girl', { pose: 'cheek', expr: 'wink', crop: 'bust', cls: 'mapkid' }),
  tc: () => K('boy', { pose: 'cheer', expr: 'cheer', crop: 'bust', cls: 'mapkid' })
};
const SEC = {
  b1: () => duoSvg(['girl', 'wave', 'smile', {}], ['boy', 'hello', 'grin', {}], 'secpic'),
  b2: () => duoSvg(['boy', 'thumb', 'wink', {}], ['girl', 'cheek', 'love', {}], 'secpic'),
  b3: () => duoSvg(['girl', 'hello', 'laugh', {}], ['boy', 'wave', 'smile', { flip: 1 }], 'secpic'),
  bd: () => duoSvg(['boy', 'head', 'think', {}], ['girl', 'up1', 'wow', {}], 'secpic'),
  lt: () => duoSvg(['girl', 'point', 'cheer', { stance: 'step' }], ['boy', 'hold', 'star', {}], 'secpic'),
  tc: () => duoSvg(['girl', 'cheer', 'laugh', { stance: 'jump' }], ['boy', 'cheer', 'cheer', { stance: 'jump' }], 'secpic')
};
window.mapArt = k => MAP[k]();
window.secArt = k => SEC[k]();
window.winArt = () => duoSvg(['girl', 'cheer', 'laugh', { stance: 'jump' }], ['boy', 'cheer', 'cheer', { stance: 'jump' }], 'winpic');
const EXS = ['smile', 'grin', 'wink', 'cute', 'laugh', 'wow', 'think', 'love', 'yum', 'cheer', 'proud', 'sing'];
window.mascotArt = (n, ask) => {
  const who = n % 2 ? 'girl' : 'boy';
  return { who, html: K(who, { crop: 'head', expr: ask ? 'ask' : EXS[n % EXS.length], cls: 'mhead' }) };
};
window.tonePic = () => {
  const HEADS = { girlsmile: 'girl_wave', boygrin: 'boy_cheer', girlthink: 'girl_think', boywow: 'boy_hello' };
  const Y = n => 365 - n * 52;
  const kid = (who, ex, x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><circle r="40" fill="#fff"/><circle r="35" fill="${who === 'girl' ? '#ffd9cf' : '#d9f0ec'}"/><clipPath id="kc${x|0}"><circle r="35"/></clipPath><image href="img/gpt/${HEADS[who + ex]}.webp" x="-35" y="-35" width="70" height="70" preserveAspectRatio="xMidYMin slice" clip-path="url(#kc${x|0})"/></g>`;
  const line = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#f06a54" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#tip)"/>`;
  const bloom = (x, y, k, f = '#ffa996') => PR.blossomDot(x, y, k * 1.1, f);
  return `<svg class="tonesvg" viewBox="0 58 1000 282" role="img" aria-label="Sơ đồ bốn thanh điệu">
  <defs><marker id="tip" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M1 1l8 4-8 4z" fill="#f06a54"/></marker></defs>
  <rect x="2" y="60" width="996" height="278" rx="30" fill="#fff" opacity=".82"/>
  <path d="M60 330q90-150 190-100t170-40q80-110 180 10t170 20q80-150 210-60v170z" fill="#d9f0ec" opacity=".75"/>
  ${[1, 2, 3, 4, 5].map(n => `<path d="M62 ${Y(n)}H975" stroke="#e8b6aa" stroke-width="2" stroke-dasharray="6 7"/><circle cx="36" cy="${Y(n)}" r="17" fill="#ffab97"/><text x="36" y="${Y(n) + 7}" text-anchor="middle" font-size="21" font-weight="900" fill="#57363a" font-family="Nunito">${n}</text>`).join('')}
  ${line(`M95 ${Y(5)}H262`)}${line(`M340 ${Y(3)}L488 ${Y(5)}`)}${line(`M552 ${Y(2)}Q622 ${Y(.1)} 660 ${Y(1.3)}L728 ${Y(4)}`)}${line(`M805 ${Y(5)}L938 ${Y(1)}`)}
  ${kid('girl', 'smile', 172, Y(5) + 54, 0)}${kid('boy', 'grin', 384, Y(5) + 20, -14)}${kid('girl', 'think', 636, Y(3) - 4, 0)}${kid('boy', 'wow', 922, Y(4) + 4, 16)}
  ${bloom(105, 300, .8)}${bloom(300, 308, .65, '#ffc3a8')}${bloom(500, 296, .75)}${bloom(790, 300, .7, '#ffc3a8')}
  </svg>`;
};
/* bốn tranh 妈 麻 马 骂 */
const { R, E, C, P, L, T } = PR;
window.maArt = i => {
  const inner = [
    `${E(100, 172, 62, 8, '#00000012')}${window.kidG('mom', { x: 46, y: 4, s: .3, pose: 'hug', expr: 'smile' })}${PR.heart(36, 40, 1.1)}${PR.heart(168, 62, .8, '#ff9aa2')}${PR.heart(160, 24, .6)}`,
    `${E(100, 172, 62, 8, '#00000012')}${window.kidG('boy', { x: 46, y: 4, s: .3, pose: 'shrug', expr: 'oops' })}${L('M24 70l10-10 8 10 10-10M170 80l-10-10-8 10-10-10M20 120l10-8 8 8 10-8', 5, '#f0a24a')}${PR.star(160, 30, .7, '#ffd24f')}${PR.star(32, 30, .6, '#ffd24f')}`,
    horse(),
    `${E(100, 172, 70, 8, '#00000012')}${window.kidG('mom', { x: 6, y: 4, s: .3, pose: 'hips', expr: 'angry' })}${window.kidG('boy', { x: 118, y: 58, s: .22, pose: 'cover', expr: 'cry' })}${L('M70 14l-10-10M88 8l2-12', 5, '#e2432f')}`
  ][i];
  return `<svg class="mapic" viewBox="0 0 200 180" aria-hidden="true">${inner}</svg>`;
  function horse() {
    const b = '#c98a4d', d = '#5a3a2a';
    return `${E(100, 172, 70, 8, '#00000012')}${P('M54 96Q36 92 30 118Q44 112 52 108z', d)}` +
      `${[70, 88, 120, 138].map((x, k) => R(x - 6, 112, 13, 54, 6, k % 2 ? '#b4733a' : b) + R(x - 7, 160, 15, 9, 4, d)).join('')}` +
      `${E(98, 100, 56, 30, b)}${P('M128 92Q138 58 150 46L182 58Q174 86 160 106z', b)}${E(172, 52, 27, 18, b, 'transform="rotate(24 172 52)"')}${E(188, 62, 10, 8, '#e9b27c')}${P('M152 36l2-20 14 16z', b)}` +
      `${P('M150 36Q128 44 126 76Q140 68 152 52z', d)}${P('M152 34Q140 40 132 56', 'none', `stroke="${d}" stroke-width="7" stroke-linecap="round"`)}${C(172, 46, 4.5, '#4a2b25')}${C(173, 45, 1.5, '#fff')}${C(190, 61, 1.8, '#6a3a2a')}${E(166, 62, 6, 4, '#f4a07a', 'opacity=".8"')}${L('M176 68q5 3 10 0', 2.5, '#6a3a2a')}`;
  }
};
})();

;
/* ---------- hình minh hoạ từ (khung 80×80) và khẩu hình, vẽ lại theo phong cách hai bạn nhỏ ---------- */
(() => {
const PR = window.PROP, KT = window.KIT, { R, E, C, P, L, T } = PR;
const bust = (who, x, y, s, col, ex = 'smile', o = {}) => {
  const st = o.style || (who === 'girl' ? 'girl' : who);
  const base = who === 'dad' || who === 'mom' || who === 'grandma' ? 'girl' : who;
  const shirt = `<path d="M84 342C84 272 134 252 181 252C228 252 278 272 278 342Z" fill="${col}"/><path d="M150 254q31 26 62 0" fill="none" stroke="${o.collar || '#fff3e6'}" stroke-width="11" stroke-linecap="round"/>` + (o.shirtExtra || '');
  const neck = `<rect x="160" y="228" width="42" height="36" rx="12" fill="${KT.SKIN2}"/>`;
  const rot = o.rot ? ` rotate(${o.rot} 181 260)` : '';
  return `<g transform="translate(${x} ${y + 3}) scale(${s * .94}) translate(-181 -190)${rot}">${neck}${shirt}${KT.head(base, ex, Object.assign({ style: st }, o.h || {}))}${KT.extras((KT.EXPR[ex] || {}).x)}</g>`;
};
const W = {
  slow_baba: () => bust('dad', 40, 42, .27, '#79a8e6', 'smile', { style: 'dad', h: { mustache: 1 } }) + P('M36 66l4 8 4-8z', '#e8553f'),
  slow_mama: () => bust('mom', 40, 42, .27, '#ff9c86', 'smile', { style: 'mom' }) + PR.heart(64, 16, .5),
  slow_gege: () => bust('boy', 32, 42, .25, '#a99bd9', 'grin') + `<circle cx="62" cy="58" r="12" fill="#f2943a"/>` + L('M50 58h24M62 46v24M54 49q8 9 0 18M70 49q-8 9 0 18', 1.6, '#b9591a'),
  slow_didi: () => bust('boy', 30, 50, .19, '#ffd25a', 'cute') + R(46, 52, 28, 12, 5, '#8fd0e8') + P('M52 52q4-10 12-10h6q4 4 4 10z', '#bfe7f7') + C(54, 66, 5, '#4a4358') + C(68, 66, 5, '#4a4358'),
  slow_meimei: () => bust('girl', 32, 46, .22, '#ffb3bb', 'laugh', { style: 'tails' }) + L('M62 34V58', 1.6, '#c98f84') + E(62, 22, 11, 13, '#ff8a9a') + PR.heart(62, 22, .38, '#fff'),
  slow_nainai: () => bust('grandma', 34, 44, .25, '#f2a07e', 'smile', { style: 'grandma', h: { glasses: 1 } }) + R(52, 52, 18, 16, 5, '#8fd0e8') + L('M70 56h5q4 0 4 5t-9 3', 2.6, '#8fd0e8') + L('M56 46q-3-5 0-9M62 46q-3-5 0-9', 2, '#d9c7bf'),
  slow_tade: () => bust('boy', 28, 44, .24, '#a99bd9', 'smile') + R(48, 38, 26, 30, 9, '#f4b72f') + R(52, 52, 18, 12, 4, '#d99118', 'opacity=".6"') + L('M54 38q8-12 14 0', 3, '#d99118'),
  slow_tamen: () => bust('girl', 20, 50, .17, '#a9e0d6', 'smile') + bust('boy', 60, 50, .17, '#a99bd9', 'grin') + bust('girl', 40, 42, .21, '#ffd25a', 'laugh', { style: 'tails' }),
  slow_hongde: () => P('M40 24C26 16 10 28 14 48C18 64 30 74 40 68C50 74 62 64 66 48C70 28 54 16 40 24Z', '#ea4a3e') + P('M26 30C18 36 18 46 22 54', 'none', 'stroke="#ff8a7a" stroke-width="5" stroke-linecap="round"') + L('M40 24q0-10 6-14', 4, '#7a4a35') + P('M44 14q12-10 22-4q-8 10-22 4z', '#74c06a'),
  slow_baide: () => `<g transform="translate(40 52) scale(.2) translate(-181 -140)">${KT.head('girl', 'cute', { style: 'rabbit' })}</g>`,
  slow_heide: () => P('M18 36L14 12l18 12h16l18-12-4 24q6 30-22 30T18 36z', '#3c3647') + E(30, 44, 5, 6, '#ffd24f') + E(50, 44, 5, 6, '#ffd24f') + C(30, 45, 2.4, '#2a2530') + C(50, 45, 2.4, '#2a2530') + P('M37 52h6l-3 4z', '#ff8d98') + L('M12 50l14 2M12 58l14-2M68 50L54 52M68 58L54 56', 1.8, '#d9d2e0'),
  slow_nande: () => bust('boy', 34, 46, .26, '#8ec5f0', 'smile') + C(62, 24, 8, 'none', 'stroke="#4a8fd9" stroke-width="3.5"') + L('M68 18l8-8M70 10h6v6', 3.5, '#4a8fd9'),
  slow_taidu: () => bust('girl', 30, 46, .25, '#ffd25a', 'proud') + `<g transform="translate(54 52) scale(.8)">${P('M0 0h12v22H0z', '#fcc7a3')}${P('M14 22V4l7-10q5 0 3 8l-2 6h12q4 1 2 6l-4 10q-2 4-6 4H14z', '#fcc7a3')}</g>`,
  slow_bufen: () => C(34, 44, 26, '#ffcf6b') + P('M34 44V18A26 26 0 0 1 60 44z', '#ffb0a0') + P('M34 44L47 22A26 26 0 0 1 60 44z', 'none') + L('M34 44V18M34 44L12 56M34 44L52 66', 2, '#f2a64a') + P('M42 46h30a26 26 0 0 1-8 22z', '#ff8a76'),
  slow_daifu: () => bust('girl', 34, 44, .26, '#fff', 'smile', { collar: '#d9eef7', shirtExtra: '<path d="M181 254v88" stroke="#cfe3ea" stroke-width="5"/><path d="M130 300q-20 40 0 60M232 300q20 40 0 60" fill="none" stroke="#6b8fa0" stroke-width="7"/>' }) + C(38, 20, 6, '#d9eef7', 'stroke="#9bb8c4" stroke-width="2"') + R(56, 52, 20, 20, 5, '#fff') + L('M66 56v12M60 62h12', 4, '#e8433b'),
  slow_difang: () => P('M6 64l18-8 18 8 18-8 14 8v10l-14-8-18 8-18-8-18 8z', '#bfe3a8') + L('M18 66q16-6 22 4t26-8', 3, '#fff') + P('M40 58C26 42 22 36 22 26a18 18 0 0 1 36 0c0 10-4 16-18 32z', '#ee5446') + C(40, 26, 7, '#fff') + P('M62 50l4-12 4 12z', '#58a85a') + R(65, 50, 2, 8, 0, '#8e5d3d'),
  slow_name: () => bust('girl', 28, 46, .24, '#ffb3bb', 'wow') + P('M52 40h18l-6-7 M70 40l-6 7', 'none', 'stroke="#f06a54" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"') + L('M52 40h20', 3.5, '#f06a54') + L('M50 56q12-12 26 0', 3, '#f4b72f', 'stroke-dasharray="1 7"'),
  slow_mangma: () => bust('girl', 40, 40, .22, '#a9e0d6', 'oops') + R(6, 56, 66, 8, 3, '#c98f6a') + R(10, 44, 16, 14, 2, '#fff', 'stroke="#e6d8cf" stroke-width="2"') + R(52, 40, 16, 18, 2, '#ffd25a') + L('M14 49h8M14 53h8', 1.6, '#d9c7bf'),
  slow_laima: () => bust('boy', 30, 46, .25, '#a99bd9', 'cute') + `<g transform="translate(58 34) rotate(-20)">${E(0, 0, 10, 13, '#fcc7a3')}${L('M-8-8q-4-12 0-14M-2-12q0-12 3-14M5-10q3-10 6-10M10-2q8-4 8-8', 4.5, '#fcc7a3')}</g>` + L('M70 26q6 4 6 12M72 18q10 6 10 20', 2, '#f06a54'),
  slow_haoma: () => bust('boy', 30, 48, .24, '#8ec5f0', 'ask') + PR.R(46, 6, 30, 24, 9, '#fff', 'stroke="#f0d6c8" stroke-width="2"') + P('M52 30l-4 8 12-8z', '#fff') + T(61, 24, '好?', 19, '#e8433b'),
  slow_baole: () => bust('boy', 40, 38, .21, '#ffd25a', 'yum') + C(40, 62, 17, '#ffd25a') + PR.heart(40, 60, .5, '#fff'),
  slow_paole: () => `<g transform="translate(16 6) scale(.17)">${window.kidG('rabbit', { x: 0, y: 40, pose: 'cheer', expr: 'oops', stance: 'jump' })}</g>` + L('M2 30h10M2 42h8M2 54h10', 3, '#9fd0ea'),
  slow_leima: () => bust('boy', 32, 46, .25, '#a99bd9', 'sad') + P('M62 12q-8 12 0 16t0-16z', '#bfe6fb') + PR.R(50, 34, 26, 22, 8, '#fff', 'stroke="#f0d6c8" stroke-width="2"') + T(63, 52, '?', 20, '#e8433b'),
  slow_leile: () => R(4, 50, 72, 22, 9, '#a8d99a') + R(8, 40, 24, 16, 8, '#fff7ec', 'stroke="#eadfd2" stroke-width="2"') + bust('girl', 26, 36, .2, '#ffd25a', 'sleepy', { rot: -12 }) + T(54, 36, 'Z', 18, '#8a7fd1') + T(66, 20, 'Z', 13, '#b0a7e6')
};
window.W_NEW = W;
/* khẩu hình: hai bạn nhỏ há miệng đúng dạng */
const M = {
  a: `<ellipse cx="181" cy="218" rx="24" ry="28" fill="#b8383a"/><ellipse cx="181" cy="234" rx="14" ry="9" fill="#ff8c8c"/>`,
  o: `<ellipse cx="181" cy="214" rx="14" ry="16" fill="#b8383a"/><ellipse cx="181" cy="221" rx="7" ry="6" fill="#ff8c8c"/>`,
  e: `<path d="M152 208Q181 202 210 208Q208 232 181 232Q154 232 152 208Z" fill="#b8383a"/><path d="M162 226Q181 218 200 226Q192 232 181 232Q170 232 162 226Z" fill="#ff8c8c"/>`,
  i: `<path d="M150 206Q181 220 212 206Q206 232 181 232Q156 232 150 206Z" fill="#fff" stroke="#b8383a" stroke-width="7" stroke-linejoin="round"/><path d="M156 218h50" stroke="#e0b9b0" stroke-width="2.500"/>`,
  u: `<ellipse cx="181" cy="214" rx="8" ry="10" fill="#b8383a"/><path d="M164 202l-10-6M198 202l10-6" stroke="#b8383a" stroke-width="4" stroke-linecap="round"/>`,
  'ü': `<ellipse cx="181" cy="214" rx="7" ry="7" fill="#b8383a"/><path d="M168 200q-6 14 0 28M194 200q6 14 0 28" fill="none" stroke="#b8383a" stroke-width="4" stroke-linecap="round"/>`
};
window.mouthArt = k => {
  if (!M[k]) return '';
  const who = 'aoe'.includes(k) ? 'girl' : 'boy';
  KT.MOUTHS['v_' + k] = M[k];
  return `<svg class="mouth" viewBox="62 44 238 218" aria-hidden="true">${KT.head(who, { eyes: 'open', brow: 'norm', mouth: 'v_' + k })}</svg>`;
};
})();

;
/* ---------- tranh do ChatGPT vẽ (đợt 1): thay các tranh nhân vật vector ---------- */
(() => {
const P = n => `img/gpt/${n}.webp`, I = (n, c) => `<img class="${c || ''}" src="${P(n)}" alt="" draggable="false">`;
const duo = (a, b, c) => `<div class="gduo ${c || ''}">${I(a)}${I(b)}</div>`;
const MAP = { b1: 'girl_wave', b2: 'boy_thumb', b3: 'girl_point', bd: 'boy_think', lt: 'girl_think', tc: 'boy_cheer' };
const SEC = { b1: ['girl_wave', 'boy_hello'], b2: ['boy_thumb', 'girl_cheer'], b3: ['girl_point', 'boy_hello'], bd: ['boy_think', 'girl_wow'], lt: ['girl_think', 'boy_hold'], tc: ['girl_cheer', 'boy_cheer'] };
window.mapArt = k => I(MAP[k], 'mapkid');
window.secArt = k => duo(...SEC[k], 'secpic');
window.winArt = () => duo('girl_cheer', 'boy_cheer', 'winpic');
window.maArt = i => I(['ma1_me', 'ma2_te', 'ma3_ngua', 'ma4_mang'][i], 'mapic');
window.heroPic = (v = 0) => `<img class="scene-pic${v ? ' flip' : ''}" src="${P('cover_cong')}" alt="" draggable="false">`;
const G = ['girl_wave', 'girl_wow', 'girl_cheer', 'girl_point', 'girl_think'], B = ['boy_thumb', 'boy_cheer', 'boy_hello', 'boy_hold', 'boy_think'];
window.mascotArt = (n, ask) => {
  const who = n % 2 ? 'girl' : 'boy', L = who === 'girl' ? G : B;
  return { who, html: I(ask ? who + '_think' : L[(n >> 1) % L.length], 'mhead') };
};
const HAS = new Set(['e_erbai', 'e_erduo', 'e_erge', 'e_erqie', 'e_ersun', 'e_ertong', 'e_erzi', 'e_haomar', 'e_haowanr', 'e_honghuar', 'e_huahuar', 'e_jianer', 'e_liaotianr', 'e_menkour', 'e_miantiaor', 'e_minger', 'e_nver', 'e_qunar', 'e_xiaohair', 'e_yidianr', 'e_yihuir', 'e_yikuair', 'e_yinger', 'e_yixiar', 'e_youdianr', 'slow_baba', 'slow_baide', 'slow_baole', 'slow_bufen', 'slow_daifu', 'slow_didi', 'slow_difang', 'slow_gege', 'slow_haoma', 'slow_heide', 'slow_hongde', 'slow_laima', 'slow_leile', 'slow_leima', 'slow_mama', 'slow_mangma', 'slow_meimei', 'slow_nainai', 'slow_name', 'slow_nande', 'slow_paole', 'slow_tade', 'slow_taidu', 'slow_tamen', 'w_dongbian', 'w_houbian', 'w_jinnian', 'w_jintian', 'w_jiqi', 'w_juqi', 'w_juxing3', 'w_juxing4', 'w_lvli', 'w_mingtian', 'w_nuli', 'w_qianbian', 'w_quanmian', 'w_quanxian', 'w_quqian', 'w_tiqian', 'w_xinnian', 'w_xinxian', 'w_xiuli', 'w_xiuxi', 'w_xiyao', 'w_xuyao', 's_beihai', 's_fayu', 's_fudao', 's_gaohao', 's_keyi', 's_kouyu', 's_laoma', 's_maibi', 's_maimi', 's_wubai', 's_yufa']);
const prevWord = window.wordArt;
window.wordArt = k => HAS.has(k) ? `<svg class="wart" viewBox="0 0 80 80" aria-hidden="true"><image href="${P(k)}" width="80" height="80"/></svg>` : (prevWord ? prevWord(k) : '');
const MO = new Set(['a','o','e','i','u','ü']);
const prevMouth = window.mouthArt;
window.mouthArt = k => MO.has(k) ? `<img class="mouth gm" src="${P('mouth_' + k)}" alt="" draggable="false">` : (prevMouth ? prevMouth(k) : '');
const GM = new Set(['tai','thanh','rap','bong','lat','bingo','dua','quay','chop','tu','bien']);
const prevGame = window.gameArt;
window.gameArt = id => GM.has(id) ? `<img class="gart gimg" src="${P(id)}" alt="" draggable="false">` : prevGame(id);
window.paperArt = () => `<img class="paper pimg" src="${P('paper')}" alt="" draggable="false">`;
window.puffArt = () => `<img class="puff pimg" src="${P('puff')}" alt="" draggable="false">`;
})();
