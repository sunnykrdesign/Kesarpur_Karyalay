/* Flat-style character kit. One configurable human builder that produces a rig definition for K.Character.
   Look: solid shapes, no outlines, one shadow tone (light from upper left), dot eyes, big rosy nose, fine grain.
   Each character file calls K.flat.human({...}) with its build, clothes, face, hair and props. */
(function () {
  const { el, g } = K;

  // ------------------------------------------------------------ colour helpers
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => toHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));
  const dark = (c, t) => mix(c, '#20140e', t == null ? .22 : t);
  const light = (c, t) => mix(c, '#fff6e6', t == null ? .2 : t);
  const SHADOW = '#2a160c';

  let uidN = 0;
  const P = (parent, d, fill, extra) => el('path', Object.assign({ d, fill }, extra || {}), parent);

  // ------------------------------------------------------------ fabric patterns
  function pattern(defs, id, f) {
    const b = f.color, c = f.pat2 || dark(b, .3), s = f.patSize || 14;
    let body = `<rect width="${s}" height="${s}" fill="${b}"/>`;
    switch (f.pattern) {
      case 'stripe': body += `<rect width="${s * .18}" height="${s}" fill="${c}" opacity=".6"/>`; break;
      case 'check': body += `<rect width="${s}" height="${s * .3}" fill="${c}" opacity=".55"/><rect width="${s * .3}" height="${s}" fill="${c}" opacity=".55"/>`; break;
      case 'bigcheck': body += `<rect width="${s}" height="${s * .42}" fill="${c}" opacity=".8"/><rect width="${s * .42}" height="${s}" fill="${c}" opacity=".8"/><rect width="${s * .42}" height="${s * .42}" fill="${dark(c, .3)}"/>`; break;
      case 'hstripe': body += `<rect width="${s}" height="${s * .25}" fill="${c}" opacity=".85"/>`; break;
      case 'dots': body += `<circle cx="${s * .3}" cy="${s * .3}" r="${s * .1}" fill="${c}"/><circle cx="${s * .8}" cy="${s * .8}" r="${s * .1}" fill="${c}"/>`; break;
      case 'paisley': body += `<ellipse cx="${s * .3}" cy="${s * .3}" rx="${s * .14}" ry="${s * .09}" fill="${c}"/><ellipse cx="${s * .8}" cy="${s * .78}" rx="${s * .14}" ry="${s * .09}" fill="${f.pat3 || c}"/>`; break;
      case 'knit': body += `<path d="M0 ${s * .5} L${s * .25} ${s * .2} L${s * .5} ${s * .5} L${s * .75} ${s * .2} L${s} ${s * .5}" fill="none" stroke="${c}" stroke-width="${s * .08}" opacity=".5"/>`; break;
      case 'argyle': body += `<path d="M${s / 2} 0 L${s} ${s / 2} L${s / 2} ${s} L0 ${s / 2}Z" fill="${c}" opacity=".7"/>`; break;
    }
    defs.insertAdjacentHTML('beforeend', `<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse">${body}</pattern>`);
    return `url(#${id})`;
  }

  // ------------------------------------------------------------ the human builder
  function human(cfg) {
    const B = Object.assign({ S: 84, W: 84, belly: 0, hem: -480, legLen: [236, 214], legW: 25, armW: 18, armLen: [154, 134], headScale: 1, scale: 1, sx: 1 }, cfg.body);
    const HIP = -480, NECK = -772, TT = -778;
    const skin = cfg.skin || '#E6A07A', skinSh = dark(skin, .2);
    const F = Object.assign({ fw: 60, jw: 62, chin: -796, nose: [18, 15], noseColor: mix(skin, '#c84a3a', .45), eyeX: 24, eyeSize: 14.5, lidInk: '#1B1614', cheek: mix(skin, '#e0605a', .35) }, cfg.face);
    const H = Object.assign({ style: 'mop', color: '#2B2421' }, cfg.hair);
    H.sh = H.sh || dark(H.color, .35); H.hi = H.hi || light(H.color, .12);

    function build(root, api) {
      const { makeEye, makeBrow } = api;
      const uid = 'fk' + (++uidN);
      const defs = el('defs', {}, root);
      const R = g(root, { transform: `scale(${B.scale * B.sx} ${B.scale})` });
      const top = cfg.top || { type: 'shirt', color: '#888' };
      const TOP = pattern(defs, uid + 't', top);
      const bottom = cfg.bottom || { type: 'trousers', color: '#3D3C47' };
      const BOT = pattern(defs, uid + 'b', bottom);
      const shadow = (parent, d, o) => P(parent, d, SHADOW, { opacity: o == null ? .2 : o });
      const S = B.S, W = B.W, BL = B.belly;
      const hook = (name, parent, extra) => cfg.draw && cfg.draw[name] && cfg.draw[name](parent, Object.assign({ P, el, g, dark, light, mix, shadow, skin, skinSh, uid, defs, pattern, B, F, H, cfg }, extra || {}));

      // ---------------- legs
      const bt = bottom.type, bare = bt === 'lungi' || bt === 'dhoti' || bt === 'saree' || bt === 'shorts';
      function leg(side) {
        const w = B.legW, [l1, l2] = B.legLen;
        const legFill = bare ? skin : BOT, legSh = bare ? skinSh : dark(bottom.color, .25);
        const hip = g(R);
        P(hip, `M${-w} -12 L${w} -12 L${w * .88} ${l1 + 4} L${-w * .84} ${l1 + 4}Z`, legFill);
        P(hip, `M${side * w * .3} -12 L${side * w} -12 L${side * w * .88} ${l1 + 4} L${side * w * .36} ${l1 + 4}Z`, legSh, { opacity: bare ? .5 : 1 });
        const knee = g(hip);
        const flare = bt === 'pyjama' ? 1.15 : bt === 'jeans' ? .95 : 1;
        P(knee, `M${-w * .84} -8 L${w * .88} -8 L${w * flare} ${l2} L${-w * flare} ${l2}Z`, legFill);
        P(knee, `M${side * w * .36} -8 L${side * w * .88} -8 L${side * w * flare} ${l2} L${side * w * .4} ${l2}Z`, legSh, { opacity: bare ? .5 : 1 });
        if (!bare) {
          if (bt === 'trousers') P(knee, `M${-side * 2} 0 L${-side * 3} ${l2 - 12}`, 'none', { stroke: light(bottom.color, .12), 'stroke-width': 2.5 });
          if (bt === 'jeans') P(knee, `M${side * w * .5} 0 L${side * w * .55} ${l2}`, 'none', { stroke: light(bottom.color, .25), 'stroke-width': 2, 'stroke-dasharray': '6 4' });
          if (bt === 'pyjama') for (const y of [l2 - 30, l2 - 16]) P(knee, `M${-w} ${y} Q0 ${y + 8} ${w * 1.1} ${y - 2}`, 'none', { stroke: dark(bottom.color, .15), 'stroke-width': 3 });
          P(knee, `M${-w * flare} ${l2 - 14} L${w * flare} ${l2 - 14} L${w * flare} ${l2} L${-w * flare} ${l2}Z`, dark(bottom.color, .25), { opacity: .6 });
        }
        const foot = g(knee);
        const fc = (cfg.feet && cfg.feet.color) || '#2B2421', ft = (cfg.feet && cfg.feet.type) || 'sandal';
        const fy = l2 - 2;
        if (ft === 'shoe') {
          P(foot, `M${-side * 22} ${fy - 6} C${-side * 22} ${fy - 20} ${side * 20} ${fy - 22} ${side * 40} ${fy - 6} C${side * 54} ${fy} ${side * 54} ${fy + 12} ${side * 44} ${fy + 12} L${-side * 24} ${fy + 12}Z`, fc);
          P(foot, `M${side * 10} ${fy - 16} C${side * 30} ${fy - 14} ${side * 48} ${fy - 4} ${side * 50} ${fy + 6} L${side * 18} ${fy + 6}Z`, dark(fc, .3));
        } else {
          P(foot, `M${-side * 26} ${fy + 20} L${side * 50} ${fy + 20} C${side * 56} ${fy + 20} ${side * 56} ${fy + 30} ${side * 48} ${fy + 30} L${-side * 26} ${fy + 30}Z`, ft === 'chappal' ? fc : '#5B4A3E');
          P(foot, `M-18 ${fy} L18 ${fy} C${side * 36 + 10} ${fy + 2} ${side * 48} ${fy + 10} ${side * 46} ${fy + 20} L${-side * 22} ${fy + 20} C-22 ${fy + 12} -20 ${fy + 4} -18 ${fy}Z`, skin);
          P(foot, `M${side * 10} ${fy + 6} C${side * 26} ${fy + 4} ${side * 40} ${fy + 10} ${side * 46} ${fy + 20} L${side * 22} ${fy + 20}Z`, skinSh);
          P(foot, `M-14 ${fy + 8} Q${side * 12} ${fy - 4} ${side * 30} ${fy + 10}`, 'none', { stroke: ft === 'chappal' ? dark(fc, .25) : fc, 'stroke-width': 8, 'stroke-linecap': 'round' });
        }
        return { hip, knee, foot: g(foot), x: side * (B.legX || 30), y: HIP + 12, len1: l1, len2: 0 };
      }
      const legL = leg(-1), legR = leg(1);
      // feet must follow the shin: the rig rotates "foot" about the ankle; we drew the foot inside the knee group,
      // so give the engine an empty foot group at the ankle.
      // hips / seat
      if (!bare) {
        P(R, `M${-W + 4} ${HIP - 6} L${W - 4} ${HIP - 6} L${W - 10} ${HIP + 40} Q0 ${HIP + 58} ${-W + 10} ${HIP + 40}Z`, BOT);
        P(R, `M${W * .35} ${HIP - 6} L${W - 4} ${HIP - 6} L${W - 10} ${HIP + 40} Q${W * .6} ${HIP + 52} ${W * .35} ${HIP + 52}Z`, dark(bottom.color, .25));
      }
      // wrap garments over the legs
      const wrapLen = { lungi: -110, dhoti: -150, saree: -18, shorts: -330 }[bt];
      if (wrapLen) {
        const wb = W + (bt === 'saree' ? 18 : 10), wt = W + 2;
        P(R, `M${-wt} ${HIP - 10} L${wt} ${HIP - 10} L${wb} ${wrapLen} L${-wb} ${wrapLen}Z`, BOT);
        shadow(R, `M${wt * .35} ${HIP - 10} L${wt} ${HIP - 10} L${wb} ${wrapLen} L${wb * .4} ${wrapLen}Z`, .18);
        if (bt === 'lungi') { P(R, `M${-wt} ${HIP - 10} L${wt} ${HIP - 10} L${wt} ${HIP + 8} L${-wt} ${HIP + 8}Z`, dark(bottom.color, .2)); shadow(R, `M-6 ${HIP + 8} L6 ${HIP + 8} L${wb * .2} ${wrapLen} L${wb * .05} ${wrapLen}Z`, .2); }
        if (bt === 'dhoti') for (const x of [-20, 4, 26]) shadow(R, `M${x - 4} ${HIP} L${x + 4} ${HIP} L${x * 1.3 + 8} ${wrapLen} L${x * 1.3} ${wrapLen}Z`, .14);
        if (bt === 'saree') for (const x of [-30, -10, 10, 30]) shadow(R, `M${x - 3} ${HIP + 40} L${x + 3} ${HIP + 40} L${x * 1.4 + 7} ${wrapLen} L${x * 1.4} ${wrapLen}Z`, .12);
        hook('wrap', R, { HIP, wrapLen, wb, wt });
      }

      // ---------------- upper body
      const upper = g(R);
      const hairBack = g(upper); // long hair / pallu behind the body, follows the head
      const hairBackI = g(hairBack, { transform: `translate(0 -790) scale(${B.headScale}) translate(0 790)` });
      const hem = top.hem || (top.type === 'kurta' ? -330 : top.type === 'blouse' ? -600 : HIP);
      const hw = top.type === 'kurta' ? W + 12 + BL * .6 : W;
      const torso = `M${-S * .47} ${TT} C${-S * .72} ${TT + 6} ${-S * .93} ${TT + 20} ${-S} -732 C${-S - 6} -690 ${-S - 4 - BL * .3} -640 ${-W - BL} -585 C${-W - BL * 1.1} -540 ${-W - BL * .7} -500 ${-hw} ${hem} L${hw} ${hem} C${W + BL * .7} -500 ${W + BL * 1.1} -540 ${W + BL} -585 C${S + 4 + BL * .3} -640 ${S + 6} -690 ${S} -732 C${S * .93} ${TT + 20} ${S * .72} ${TT + 6} ${S * .47} ${TT}Z`;
      const tcid = uid + 'tc';
      el('clipPath', { id: tcid }, upper).appendChild(el('path', { d: torso }));
      hook('behindTorso', upper, { HIP, TT, hem });
      if (top.type === 'blouse' || bt === 'saree') { // bare midriff / saree waist
        P(upper, `M${-W - BL} -610 L${W + BL} -610 L${W + 2} ${HIP} L${-W - 2} ${HIP}Z`, skin);
      }
      P(upper, torso, TOP);
      const tsh = g(upper, { 'clip-path': `url(#${tcid})` });
      shadow(tsh, `M${S * .36} ${TT - 4} C${S * .8} ${TT + 10} ${S + 10} -700 ${W + BL + 12} -585 L${hw + 20} ${hem + 10} L${hw * .55} ${hem + 10} C${W * .7} -560 ${S * .7} -690 ${S * .36} ${TT - 4}Z`, .22);
      if (BL > 6) shadow(tsh, `M${-W - BL} -545 Q0 ${-520 + BL * .4} ${W + BL} -545 L${W + BL} -520 Q0 ${-494 + BL * .4} ${-W - BL} -520Z`, .12);
      if (top.type === 'shirt' && hem === HIP) {
        shadow(tsh, `M${-W - BL} ${HIP - 30} C${-W * .4} ${HIP - 14} ${W * .4} ${HIP - 14} ${W + BL} ${HIP - 30} L${W + BL} ${HIP} L${-W - BL} ${HIP}Z`, .16);
        for (const [x, w] of [[-W * .6, 11], [-W * .15, 9], [W * .3, 11], [W * .7, 9]]) shadow(tsh, `M${x - w} ${HIP} L${x} ${HIP - 24} L${x + w} ${HIP}Z`, .16);
      }
      if (top.type === 'kurta') for (const x of [-hw * .5, hw * .15, hw * .6]) shadow(tsh, `M${x - 6} -470 L${x + 4} -470 L${x * 1.08 + 8} ${hem} L${x * 1.08 - 4} ${hem}Z`, .1);
      // placket & buttons
      if (top.buttons !== 0 && top.type !== 'blouse' && top.type !== 'tshirt') {
        const by = top.type === 'kurta' ? -560 : hem;
        P(upper, `M-5 -744 L7 -744 L7 ${by} L-5 ${by}Z`, SHADOW, { opacity: .12 });
        for (let y = -716; y > by + 20; y -= 48) el('circle', { cx: 1, cy: y, r: 4, fill: top.buttonColor || '#F1EADB' }, upper);
      }
      if (top.pocket) {
        const pc = top.pocket === true ? {} : top.pocket;
        P(upper, 'M18 -700 L58 -700 L56 -654 C46 -648 30 -648 20 -654Z', SHADOW, { opacity: .14 });
        if (pc.pen) el('rect', { x: 30, y: -720, width: 5, height: 28, rx: 2, fill: pc.pen }, upper);
      }
      // belt (tucked shirts)
      if (top.type === 'shirt' && hem === HIP && cfg.belt !== false && !wrapLen) {
        el('rect', { x: -W - 2, y: HIP - 12, width: 2 * W + 4, height: 18, fill: cfg.belt || '#262220' }, upper);
        el('rect', { x: -11, y: HIP - 14, width: 22, height: 22, rx: 2, fill: 'none', stroke: '#C2AE7C', 'stroke-width': 4 }, upper);
      }
      hook('torso', upper, { HIP, TT, hem, S, W, BL, tsh });
      // overlays: jacket / vest / cardigan
      const ov = cfg.overlay;
      if (ov) {
        const OV = pattern(defs, uid + 'o', ov);
        const oh = ov.hem || HIP + 10, ow = W + BL * .9 + 4;
        const open = ov.open == null ? 18 : ov.open;
        for (const s of [-1, 1]) {
          P(upper, `M${s * (S * .3)} ${TT - 2} C${s * S * .7} ${TT + 4} ${s * (S + 2)} ${TT + 18} ${s * (S + 3)} -732 C${s * (S + 8)} -690 ${s * (S + 6 + BL * .4)} -640 ${s * (ow + 2)} -585 C${s * (ow + 4)} -540 ${s * ow} -500 ${s * ow} ${oh} L${s * open} ${oh} L${s * open} -640 L${s * 6} ${ov.neck || -720}Z`, OV);
        }
        shadow(g(upper, { 'clip-path': `url(#${tcid})` }), `M${S * .5} ${TT} C${S + 4} -700 ${ow + 8} -600 ${ow + 8} ${oh} L${ow * .55} ${oh} C${ow * .6} -600 ${S * .7} -690 ${S * .5} ${TT}Z`, .2);
        P(upper, `M${-S * .48} ${TT} L-6 ${ov.neck || -720} L${S * .48} ${TT}`, 'none', { stroke: dark(ov.color, .25), 'stroke-width': 4, opacity: .5 });
        if (ov.buttons) for (let y = -680; y < oh - 10; y += 46) el('circle', { cx: -open + 2, cy: y, r: 4.5, fill: ov.buttons }, upper);
        hook('overlay', upper, { HIP, TT, oh, ow, open });
      }

      // ---------------- head
      const head = g(upper);
      const HS = B.headScale;
      const HI = g(head, { transform: `translate(0 -790) scale(${HS}) translate(0 790)` });
      const nw = F.neckW || 15;
      P(HI, `M${-nw} -812 L${-nw + 1} ${NECK + 6} L${nw - 1} ${NECK + 6} L${nw} -812Z`, skin);
      P(HI, `M${-nw} -812 L${nw} -812 L${nw} -792 Q0 -784 ${-nw} -792Z`, skinSh);
      const hairBehind = g(HI);
      for (const s of [-1, 1]) {
        const ex = F.fw - 4;
        P(HI, `M${s * ex} -888 C${s * (ex + 24)} -896 ${s * (ex + 26)} -852 ${s * (ex + 6)} -846Z`, skin);
        P(HI, `M${s * (ex + 4)} -880 C${s * (ex + 16)} -882 ${s * (ex + 18)} -860 ${s * (ex + 6)} -856Z`, skinSh);
        if (cfg.earrings) el('circle', { cx: s * (ex + 10), cy: -838, r: cfg.earrings.r || 5, fill: cfg.earrings.color || '#D4A43A' }, HI);
      }
      const { fw, jw, chin } = F;
      const faceD = F.d || `M${-fw} -910 C${-fw - 4} -862 ${-jw} -826 ${-jw * .72} -806 C${-jw * .4} ${chin + 2} ${jw * .4} ${chin + 2} ${jw * .72} -806 C${jw} -826 ${fw + 4} -862 ${fw} -910 C${fw} -964 ${-fw} -964 ${-fw} -910Z`;
      P(HI, faceD, skin);
      const fcid = uid + 'f';
      el('clipPath', { id: fcid }, HI).appendChild(el('path', { d: faceD }));
      const fx = g(HI, { 'clip-path': `url(#${fcid})` });
      if (F.stubble) P(fx, `M-80 -852 C-56 -826 -38 -828 -22 -836 C-10 -830 12 -830 24 -836 C40 -828 58 -826 80 -852 L80 -770 L-80 -770Z`, F.stubble, { opacity: F.stubbleOp || .8 });
      P(fx, `M${fw * .5} -975 C${fw * .85} -930 ${fw * .9} -860 ${jw * .66} -790 L90 -790 L90 -975Z`, skinSh, { opacity: .6 });
      if (F.wrinkles) for (const y of [-930, -940]) P(fx, `M-26 ${y} Q0 ${y - 5} 26 ${y}`, 'none', { stroke: skinSh, 'stroke-width': 3, 'stroke-linecap': 'round' });
      if (F.age) { P(fx, `M${-jw * .55} -840 Q${-jw * .5} -820 ${-jw * .35} -808`, 'none', { stroke: skinSh, 'stroke-width': 3, 'stroke-linecap': 'round' }); P(fx, `M${jw * .55} -840 Q${jw * .5} -820 ${jw * .35} -808`, 'none', { stroke: skinSh, 'stroke-width': 3, 'stroke-linecap': 'round' }); }
      hook('face', fx, { faceD });
      // beard sits on the face, under the nose and mouth
      if (F.beard) {
        const bc = F.beardColor || H.color, full = F.beard === 'full';
        const bd = full
          ? `M${-fw - 2} -880 C${-fw} -830 ${-jw} -800 ${-jw * .6} -776 C${-jw * .3} ${chin + 34} ${jw * .3} ${chin + 34} ${jw * .6} -776 C${jw} -800 ${fw} -830 ${fw + 2} -880 L${fw - 6} -862 C${fw - 10} -836 ${jw * .4} -826 ${jw * .2} -836 C10 -840 -10 -840 ${-jw * .2} -836 C${-jw * .4} -826 ${-fw + 10} -836 ${-fw + 6} -862Z`
          : `M${-fw + 2} -858 C${-fw + 2} -826 ${-jw * .8} -800 ${-jw * .5} -786 C${-jw * .26} ${chin + 18} ${jw * .26} ${chin + 18} ${jw * .5} -786 C${jw * .8} -800 ${fw - 2} -826 ${fw - 2} -858 C${fw - 10} -834 ${jw * .4} -828 ${jw * .2} -836 C10 -840 -10 -840 ${-jw * .2} -836 C${-jw * .4} -828 ${-fw + 10} -834 ${-fw + 2} -858Z`;
        P(HI, bd, bc);
        if (!full) for (let i = -4; i <= 4; i++) P(HI, `M${i * 12 - 5} ${chin + 6} L${i * 12} ${chin + 16 - Math.abs(i) * 2} L${i * 12 + 5} ${chin + 6}Z`, bc);
        P(HI, `M${jw * .2} -836 C${jw * .4} -826 ${fw - 10} -836 ${fw - 6} -862 L${fw + 2} -880 C${fw} -830 ${jw} -800 ${jw * .6} -776 Z`, SHADOW, { opacity: .18 });
      }
      const blushL = el('ellipse', { cx: -F.eyeX - 12, cy: -852, rx: 13, ry: 8, fill: F.cheek }, HI);
      const blushR = el('ellipse', { cx: F.eyeX + 14, cy: -852, rx: 12, ry: 8, fill: F.cheek }, HI);
      const eo = { rx: F.eyeSize, ry: F.eyeSize, pr: F.eyeSize * .45, skin, rim: 0, lidInk: F.lidInk, lidW: 4 };
      const eyeL = makeEye(HI, { ...eo, x: -F.eyeX + 1, y: -882, side: -1 });
      const eyeR = makeEye(HI, { ...eo, x: F.eyeX + 1, y: -882, side: 1 });
      const browD = F.browD || 'M-21 4 C-19 -5 -4 -9 10 -8 C18 -7 23 -3 23 4 C14 1 4 1 -6 3 C-12 5 -17 8 -21 8Z';
      const browC = F.browColor || H.color;
      const browL = makeBrow(HI, { x: -F.eyeX + 1, y: -907, side: -1, color: browC, d: browD });
      const browR = makeBrow(HI, { x: F.eyeX + 1, y: -907, side: 1, color: browC, d: browD });
      if (F.beard) el('ellipse', { cx: 2, cy: -817, rx: 20, ry: 11, fill: dark(skin, .35) }, HI);
      const mouth = el('g', { transform: `translate(2 -818) scale(.72)` }, HI);
      const [nrx, nry] = F.nose;
      el('ellipse', { cx: 4, cy: -851, rx: nrx, ry: nry, fill: F.noseColor }, HI);
      P(HI, `M${4 + nrx * .5} -${851 + nry * .7} C${4 + nrx * 1.05} -${851 + nry * .3} ${4 + nrx * 1.05} -${851 - nry * .5} ${4 + nrx * .45} -${851 - nry * .85} C${4 + nrx * .8} -846 ${4 + nrx * .8} -856 ${4 + nrx * .5} -${851 + nry * .7}Z`, SHADOW, { opacity: .14 });
      el('ellipse', { cx: -2, cy: -858, rx: nrx * .36, ry: nry * .3, fill: light(F.noseColor, .3) }, HI);
      // moustache over the top lip
      if (F.moustache) {
        const mc = F.moustacheColor || F.beardColor || H.color, m = F.moustache;
        const md = {
          thin: 'M-20 -826 C-10 -834 10 -834 22 -826 C10 -829 -8 -829 -20 -826Z',
          thick: 'M-30 -820 C-26 -838 -6 -840 2 -832 C10 -840 30 -838 34 -820 C24 -826 12 -828 2 -824 C-8 -828 -20 -826 -30 -820Z',
          bushy: 'M-38 -816 C-34 -842 -6 -846 2 -834 C10 -846 38 -842 42 -816 C30 -824 14 -828 2 -822 C-10 -828 -26 -824 -38 -816Z',
          curled: 'M-44 -830 C-48 -844 -36 -846 -30 -836 C-20 -846 -4 -846 2 -834 C8 -846 24 -846 34 -836 C40 -846 52 -844 48 -830 C42 -822 34 -826 30 -830 C20 -824 10 -826 2 -822 C-6 -826 -16 -824 -26 -830 C-30 -826 -38 -822 -44 -830Z',
        }[m] || m;
        P(HI, md, mc);
      }
      if (cfg.bindi) el('circle', { cx: 2, cy: -921, r: cfg.bindi.r || 4.5, fill: cfg.bindi.color || '#C0392B' }, HI);
      hook('headFront', HI, { faceD });
      // hair
      const hair = g(HI);
      drawHair(hair, hairBehind, hairBackI, H, F, { P, el, g, uid, defs, cfg, skin, shadow });
      if (cfg.glasses) {
        const gl = cfg.glasses, gc = gl.color || '#2B2421', r = F.eyeSize + 5;
        for (const s of [-1, 1]) {
          const cx = s * F.eyeX + 1;
          if (gl.shape === 'square') el('rect', { x: cx - r - 2, y: -882 - r + 2, width: 2 * r + 4, height: 2 * r - 4, rx: 5, fill: 'none', stroke: gc, 'stroke-width': gl.w || 4 }, HI);
          else el('circle', { cx, cy: -882, r, fill: gl.tint || 'none', 'fill-opacity': .2, stroke: gc, 'stroke-width': gl.w || 4 }, HI);
          P(HI, `M${s * (F.eyeX + r)} -884 L${s * (F.fw + 2)} -888`, 'none', { stroke: gc, 'stroke-width': 3 });
        }
        P(HI, `M${-F.eyeX + r - 1} -884 Q1 -892 ${F.eyeX - r + 3} -884`, 'none', { stroke: gc, 'stroke-width': 3.5 });
      }
      hook('headTop', HI, { faceD });

      // ---------------- collar over the neck
      const collar = g(upper);
      const neckline = top.neck || (top.type === 'kurta' ? 'mandarin' : top.type === 'blouse' ? 'round' : top.type === 'tshirt' ? 'round' : 'shirt');
      const cc = top.collarColor || light(top.color, .08);
      if (F.beard === 'full') { /* beard covers the neckline */ } else if (neckline === 'shirt') {
        P(collar, 'M-17 -782 L0 -744 L17 -782Z', skinSh);
        P(collar, 'M-22 -786 L-2 -742 L-34 -752 L-44 -780Z', cc);
        P(collar, 'M22 -786 L2 -742 L34 -752 L44 -780Z', dark(cc, .2));
      } else if (neckline === 'mandarin') {
        P(collar, 'M-14 -782 L0 -748 L14 -782Z', skinSh);
        P(collar, 'M-24 -790 C-24 -780 -20 -776 -14 -774 L-12 -786Z', cc);
        P(collar, 'M24 -790 C24 -780 20 -776 14 -774 L12 -786Z', dark(cc, .2));
      } else if (neckline === 'round') {
        P(collar, 'M-24 -782 Q0 -754 24 -782 L24 -778 Q0 -746 -24 -778Z', dark(top.color, .25), { opacity: .7 });
      } else if (neckline === 'v') {
        P(collar, 'M-22 -782 L0 -730 L22 -782Z', skinSh);
      }
      hook('collar', collar, { TT });

      // ---------------- arms
      const sl = top.sleeve || 'full';
      const armTop = cfg.armTop ? pattern(defs, uid + 'a', cfg.armTop) : TOP;  // cardigan sleeves etc.
      const armColor = cfg.armTop ? cfg.armTop.color : top.color;
      function arm(side) {
        const aw = B.armW, [a1, a2] = B.armLen;
        const sh = g(upper);
        const upperFill = sl === 'none' ? skin : armTop;
        const slEnd = sl === 'half' ? a1 * .5 : sl === 'short' ? a1 * .3 : a1 + 6;
        P(sh, `M${-aw} -12 C${-aw - 4} 50 ${-aw - 2} 110 ${-aw + 2} ${a1 + 6} L${aw - 2} ${a1 + 6} C${aw + 2} 110 ${aw + 4} 50 ${aw} -12 C${aw * .5} -24 ${-aw * .5} -24 ${-aw} -12Z`, skin);
        if (sl !== 'none') P(sh, `M${-aw - 1} -12 C${-aw - 5} 30 ${-aw - 4} ${slEnd * .7} ${-aw - 3} ${slEnd} L${aw + 3} ${slEnd} C${aw + 4} ${slEnd * .7} ${aw + 5} 30 ${aw + 1} -12 C${aw * .5} -25 ${-aw * .5} -25 ${-aw - 1} -12Z`, upperFill);
        shadow(sh, `M${side * aw * .2} -16 C${side * aw * 1.1} -8 ${side * aw * 1.2} 100 ${side * aw * .9} ${a1 + 6} L${side * aw * .3} ${a1 + 6}Z`, side > 0 ? .24 : .1);
        if (sl === 'half' || sl === 'short') P(sh, `M${-aw - 3} ${slEnd - 8} L${aw + 3} ${slEnd - 8} L${aw + 3} ${slEnd} L${-aw - 3} ${slEnd}Z`, SHADOW, { opacity: .15 });
        const elb = g(sh);
        const fwd = aw * .88;
        P(elb, `M${-fwd} -8 L${-fwd + 1} ${a2} L${fwd - 1} ${a2} L${fwd} -8Z`, skin);
        if (sl === 'full') {
          P(elb, `M${-fwd - 1} -8 L${-fwd} ${a2} L${fwd} ${a2} L${fwd + 1} -8Z`, armTop);
          P(elb, `M${-fwd} -6 Q0 6 ${fwd} -6 L${fwd} 6 Q0 14 ${-fwd} 6Z`, SHADOW, { opacity: .14 });
          el('rect', { x: -fwd - 1, y: a2 - 14, width: 2 * fwd + 2, height: 20, rx: 3, fill: light(armColor, .06) }, elb);
          P(elb, `M${-fwd - 1} ${a2 - 14} L${fwd + 1} ${a2 - 14} L${fwd + 1} ${a2 + 6} L${-fwd - 1} ${a2 + 6}Z`, SHADOW, { opacity: side > 0 ? .2 : .06 });
        } else if (sl === 'rolled') {
          el('rect', { x: -fwd - 4, y: -12, width: 2 * fwd + 8, height: 22, rx: 6, fill: light(armColor, .08) }, elb);
        }
        shadow(elb, `M${side * fwd * .3} -8 L${side * fwd} -8 L${side * fwd} ${a2} L${side * fwd * .3} ${a2}Z`, side > 0 ? .2 : .06);
        // wrist things
        const wrist = (cfg.wrist && cfg.wrist[side < 0 ? 'L' : 'R']) || [];
        for (const w of wrist) {
          if (w === 'kalava') { P(elb, `M${-fwd} ${a2 - 8} Q0 ${a2 - 2} ${fwd} ${a2 - 8}`, 'none', { stroke: '#C0392B', 'stroke-width': 4 }); }
          if (w === 'watch') { el('rect', { x: -fwd, y: a2 - 16, width: 2 * fwd, height: 10, fill: '#B8BCC2' }, elb); el('rect', { x: -6, y: a2 - 20, width: 12, height: 16, rx: 3, fill: '#D8DCE2' }, elb); }
          if (w === 'bangles') for (let i = 0; i < 3; i++) P(elb, `M${-fwd - 1} ${a2 - 12 + i * 5} Q0 ${a2 - 6 + i * 5} ${fwd + 1} ${a2 - 12 + i * 5}`, 'none', { stroke: ['#C0392B', '#D4A43A', '#2E7D6B'][i], 'stroke-width': 3.5 });
          if (w === 'gold') P(elb, `M${-fwd - 1} ${a2 - 8} Q0 ${a2 - 2} ${fwd + 1} ${a2 - 8}`, 'none', { stroke: '#D4A43A', 'stroke-width': 4 });
        }
        const hand = g(elb, { transform: `translate(0 ${a2})` });
        const hg = g(hand);
        P(hg, 'M-14 -4 C-19 22 -16 44 0 48 C16 48 19 24 15 -4Z', skin);
        P(hg, `M${-side * 13} 4 C${-side * 27} 14 ${-side * 25} 30 ${-side * 13} 31Z`, skin);
        P(hg, `M${side * 4} 0 C${side * 15} 14 ${side * 13} 36 0 46 C15 44 18 22 15 -4Z`, skinSh, { opacity: .65 });
        if (cfg.ring && cfg.ring === (side < 0 ? 'L' : 'R')) el('rect', { x: -6, y: 30, width: 12, height: 6, rx: 3, fill: '#D4A43A' }, hg);
        hook(side < 0 ? 'handL' : 'handR', hand, { side });
        return { sh, el: elb, hand: g(hand), x: side * (S - 10), y: -746, len1: a1, len2: 0 };
      }
      const armL = arm(-1), armR = arm(1);
      hook('front', upper, { HIP, TT, S, W, BL });

      // keep long hair / pallu behind the body moving with the head
      const extra = () => { hairBack.setAttribute('transform', head.getAttribute('transform') || ''); };
      return { upper, head, armL, armR, legL, legR, eyeL, eyeR, browL, browR, mouth, blushL, blushR, extra };
    }

    const sc = B.scale, HSc = B.headScale, cy = y => (-790 + (y + 790) * HSc) * sc;
    const box = (y0, h, w) => `${-w / 2 * sc * HSc} ${cy(y0)} ${w * sc * HSc} ${h * sc * HSc}`;
    const rest = Object.assign({ x: 0, y: 0, s: 1, flip: false, lean: 0, head: 2, nod: 0, armL: [5, -5, 0], armR: [-4, 6, 0], legL: [1, -1, 0], legR: [-2, 2, 0], expr: (cfg.sheetExpr || ['neutral'])[0], blink: 0 }, cfg.rest);
    const expressions = Object.assign({ neutral: { lid: .25, mouth: 'flat', blush: .8 } }, cfg.expressions);
    return {
      name: cfg.name, build, hip: -480, neck: -772, filter: 'url(#k-grain)', rests: RESTS,
      bg: cfg.bg || '#B7A07C', ground: dark(cfg.bg || '#B7A07C', .15), sheetExpr: cfg.sheetExpr, height: cfg.height,
      fullBox: cfg.fullBox || '-190 -1090 380 1120', headBox: cfg.headBox || box(-1075, 310, 260), mouthBox: box(-866, 96, 100),
      rest, expressions,
    };
  }

  // ------------------------------------------------------------ hair styles
  function drawHair(hair, behind, back, H, F, k) {
    const { P, el } = k, c = H.color, sh = H.sh, hi = H.hi, fw = F.fw;
    const grey = H.grey;   // temple grey colour
    switch (H.style) {
      case 'mop':
        P(behind, 'M-80 -876 C-98 -930 -74 -998 0 -1000 C74 -1002 100 -936 82 -872Z', sh);
        P(hair, 'M-80 -880 C-94 -912 -92 -952 -72 -976 C-64 -1000 -38 -1010 -18 -1002 C-4 -1018 24 -1018 36 -1004 C58 -1010 82 -992 84 -968 C100 -952 98 -916 84 -886 C80 -900 74 -912 64 -920 C52 -932 34 -940 16 -940 C-10 -942 -36 -938 -54 -928 C-66 -918 -74 -900 -80 -880Z', c);
        P(hair, 'M36 -996 C6 -976 -26 -956 -50 -914 C-30 -930 -8 -940 12 -944 C28 -960 36 -976 36 -996Z', c);
        P(hair, 'M-64 -966 C-54 -990 -28 -1002 -6 -996 C-28 -990 -46 -980 -56 -960Z', hi);
        break;
      case 'short': // short thick messy (Bablu, Pappu)
        P(behind, `M${-fw - 8} -880 C${-fw - 20} -940 -50 -992 0 -994 C50 -996 ${fw + 22} -944 ${fw + 8} -878Z`, sh);
        P(hair, `M${-fw - 8} -884 C${-fw - 16} -930 ${-fw} -976 -30 -988 C-20 -1004 10 -1006 22 -994 C46 -1000 ${fw + 12} -976 ${fw + 12} -944 C${fw + 18} -920 ${fw + 12} -900 ${fw + 6} -884 C${fw} -904 ${fw - 10} -918 ${fw - 24} -924 L${fw - 34} -914 L${fw - 44} -930 L${fw - 58} -920 L${fw - 70} -934 L${fw - 84} -922 L${fw - 98} -934 L${-fw + 14} -920 C${-fw + 4} -914 ${-fw - 4} -900 ${-fw - 8} -884Z`, c);
        P(hair, `M-40 -984 C-50 -1006 -30 -1012 -22 -996 C-14 -1014 8 -1014 10 -996 C20 -1010 40 -1006 38 -988Z`, c);
        P(hair, `M${fw + 6} -950 C${fw + 24} -950 ${fw + 28} -930 ${fw + 16} -918Z`, c);
        P(hair, `M${-fw + 6} -952 C${-fw + 18} -976 -24 -990 0 -986 C-22 -980 -36 -972 ${-fw + 14} -946Z`, hi);
        break;
      case 'puff': // wavy puff with a side sweep (Chhotu)
        P(behind, `M${-fw - 6} -880 C${-fw - 18} -944 -56 -1006 0 -1012 C60 -1016 ${fw + 22} -970 ${fw + 8} -878Z`, sh);
        P(hair, `M${-fw - 6} -884 C${-fw - 16} -934 ${-fw - 8} -984 -36 -1004 C-24 -1024 10 -1030 28 -1018 C54 -1022 ${fw + 20} -998 ${fw + 14} -966 C${fw + 22} -946 ${fw + 14} -906 ${fw + 4} -884 C${fw - 4} -908 ${fw - 16} -926 ${fw - 34} -932 C${fw - 30} -950 ${fw - 50} -960 ${fw - 70} -952 C-30 -942 -46 -930 ${-fw + 6} -918 C${-fw} -906 ${-fw - 4} -894 ${-fw - 6} -884Z`, c);
        P(hair, `M-44 -990 C-24 -1014 14 -1020 38 -1006 C14 -1008 -14 -1002 -34 -982Z`, hi);
        P(hair, `M${fw - 34} -932 C${fw - 30} -950 ${fw - 50} -960 ${fw - 70} -952 C${fw - 50} -948 ${fw - 42} -942 ${fw - 38} -928Z`, sh);
        break;
      case 'swept': // thick hair swept to one side, soft fringe (Ramesh)
        P(behind, `M${-fw - 8} -878 C${-fw - 20} -944 -50 -998 4 -1000 C60 -1000 ${fw + 20} -944 ${fw + 8} -876Z`, sh);
        P(hair, `M${-fw - 8} -880 C${-fw - 16} -936 ${-fw + 4} -992 0 -998 C50 -1004 ${fw + 16} -966 ${fw + 12} -920 C${fw + 14} -904 ${fw + 10} -892 ${fw + 6} -882 C${fw} -900 ${fw - 6} -914 ${fw - 18} -922 C${fw - 40} -946 ${-fw + 30} -950 ${-fw + 8} -928 C${-fw} -918 ${-fw - 6} -900 ${-fw - 8} -880Z`, c);
        P(hair, `M-22 -996 C10 -990 ${fw} -968 ${fw + 10} -930 C${fw - 6} -946 ${fw - 30} -956 ${fw - 50} -952 C${fw - 40} -944 ${fw - 34} -934 ${fw - 34} -920 C${fw - 52} -942 -10 -960 -40 -950 C-40 -970 -34 -988 -22 -996Z`, c);
        P(hair, `M${-fw - 4} -930 C${-fw - 2} -968 -40 -992 -10 -996 C-34 -984 ${-fw + 12} -966 ${-fw + 6} -930Z`, hi);
        P(hair, `M-14 -984 C16 -984 ${fw - 10} -966 ${fw} -946 C${fw - 18} -960 10 -974 -14 -984Z`, hi);
        break;
      case 'combed': // oiled, combed back, receding (Jagdish)
        P(behind, `M${-fw - 6} -876 C${-fw - 16} -940 -46 -990 2 -992 C52 -994 ${fw + 18} -940 ${fw + 6} -874Z`, sh);
        P(hair, `M${-fw - 6} -880 C${-fw - 12} -930 ${-fw + 2} -980 0 -990 C${fw - 2} -990 ${fw + 12} -930 ${fw + 6} -880 C${fw} -900 ${fw - 4} -920 ${fw - 14} -936 C${fw - 30} -950 ${fw - 40} -944 ${fw - 52} -952 C-10 -962 ${-fw + 46} -956 ${-fw + 30} -948 C${-fw + 16} -944 ${-fw + 4} -920 ${-fw} -900 C${-fw - 2} -892 ${-fw - 4} -886 ${-fw - 6} -880Z`, c);
        for (const x of [-34, -14, 6, 26]) P(hair, `M${x} -956 C${x + 2} -972 ${x + 6} -982 ${x + 12} -986`, 'none', { stroke: hi, 'stroke-width': 3, 'stroke-linecap': 'round' });
        break;
      case 'slick': // slicked with a side parting (MLA, Block Saheb)
        P(behind, `M${-fw - 6} -878 C${-fw - 16} -940 -46 -994 2 -996 C52 -998 ${fw + 18} -942 ${fw + 6} -876Z`, sh);
        P(hair, `M${-fw - 6} -882 C${-fw - 12} -936 ${-fw + 2} -986 -10 -994 C40 -1004 ${fw + 14} -960 ${fw + 8} -882 C${fw} -906 ${fw - 6} -926 ${fw - 18} -938 C${fw - 40} -952 -10 -954 -24 -950 C${-fw + 20} -946 ${-fw + 4} -930 ${-fw - 2} -900Z`, c);
        P(hair, `M-24 -950 C-20 -970 -14 -986 -10 -994`, 'none', { stroke: k.skin, 'stroke-width': 3, opacity: .7 });
        P(hair, `M-4 -960 C20 -980 50 -976 ${fw} -950 C40 -966 20 -970 -4 -960Z`, hi);
        break;
      case 'bald': // bald crown, fluffy side tufts above the ears (Masterji)
        for (const sd of [-1, 1]) {
          P(hair, `M${sd * (fw - 6)} -952 C${sd * (fw + 10)} -950 ${sd * (fw + 18)} -932 ${sd * (fw + 14)} -916 C${sd * (fw + 22)} -904 ${sd * (fw + 16)} -884 ${sd * (fw + 4)} -880 C${sd * (fw + 2)} -900 ${sd * (fw - 2)} -926 ${sd * (fw - 8)} -940Z`, c);
          P(hair, `M${sd * (fw + 4)} -936 C${sd * (fw + 14)} -928 ${sd * (fw + 14)} -912 ${sd * (fw + 8)} -900`, 'none', { stroke: H.sh, 'stroke-width': 2.5, opacity: .5 });
        }
        el('ellipse', { cx: -20, cy: -948, rx: 16, ry: 8, fill: '#fff', opacity: .25 }, hair);
        break;
      case 'long': { // very long straight hair, middle parting (Guddi)
        P(back, `M${-fw - 14} -900 C${-fw - 30} -980 -40 -1004 0 -1002 C40 -1004 ${fw + 30} -980 ${fw + 16} -900 C${fw + 22} -800 ${fw + 30} -700 ${fw + 40} -560 L${-fw - 40} -560 C${-fw - 30} -700 ${-fw - 22} -800 ${-fw - 14} -900Z`, sh);
        P(hair, `M${-fw - 10} -880 C${-fw - 18} -950 -40 -1000 0 -1000 C40 -1000 ${fw + 18} -950 ${fw + 10} -880 C${fw + 6} -910 ${fw} -930 ${fw - 10} -940 C20 -960 6 -968 0 -972 C-6 -968 -20 -960 ${-fw + 10} -940 C${-fw} -930 ${-fw - 6} -910 ${-fw - 10} -880Z`, c);
        // the lock over one shoulder (in front)
        P(hair, `M${fw + 2} -926 C${fw + 24} -880 ${fw + 26} -820 ${fw + 16} -760 C${fw + 8} -700 ${fw + 18} -650 ${fw + 28} -610 C${fw + 2} -640 ${fw - 10} -700 ${fw - 2} -770 C${fw + 6} -830 ${fw + 6} -870 ${fw - 6} -910Z`, c);
        P(hair, `M${-fw + 6} -960 C-30 -990 -10 -994 -2 -988 C-20 -982 -34 -974 ${-fw + 14} -950Z`, H.hi);
        break; }
      case 'braid': // neat hair with a long braid over the shoulder (Sunita)
        P(behind, `M${-fw - 8} -878 C${-fw - 18} -944 -46 -996 0 -996 C46 -996 ${fw + 18} -944 ${fw + 8} -878Z`, sh);
        P(hair, `M${-fw - 8} -880 C${-fw - 14} -946 -40 -996 0 -996 C40 -996 ${fw + 14} -946 ${fw + 8} -880 C${fw + 2} -910 ${fw - 6} -930 ${fw - 16} -940 C20 -958 6 -962 0 -966 C-6 -962 -20 -958 ${-fw + 16} -940 C${-fw + 6} -930 ${-fw - 2} -910 ${-fw - 8} -880Z`, c);
        for (let i = 0; i < 8; i++) el('ellipse', { cx: fw + 10 + (i % 2 ? 4 : -4), cy: -860 + i * 34, rx: 13 - i * .6, ry: 20, fill: i % 2 ? c : sh }, hair);
        el('rect', { x: fw + 2, y: -594, width: 16, height: 10, rx: 4, fill: '#C0392B' }, hair);
        break;
      case 'pallu': { // saree pallu over the head (Kamla, Amma)
        const pc = H.cloth, pcs = H.clothSh || pc;
        P(behind, `M${-fw - 6} -880 C${-fw - 14} -940 -40 -984 0 -984 C40 -984 ${fw + 14} -940 ${fw + 6} -880Z`, H.color);
        P(hair, `M${-fw + 2} -900 C${-fw + 2} -950 -30 -972 0 -972 C30 -972 ${fw - 2} -950 ${fw - 2} -900 C${fw - 14} -930 20 -950 0 -950 C-20 -950 ${-fw + 14} -930 ${-fw + 2} -900Z`, H.color);
        P(hair, 'M-2 -972 L2 -972 L2 -952 L-2 -952Z', H.sindoor || '#E2662B');
        // the cloth: hood around the head, falling to the shoulders, and behind the back
        P(back, `M${-fw - 26} -900 C${-fw - 36} -990 -50 -1012 0 -1012 C50 -1012 ${fw + 36} -990 ${fw + 26} -900 C${fw + 40} -820 ${fw + 60} -760 ${fw + 70} -600 L${-fw - 70} -600 C${-fw - 60} -760 ${-fw - 40} -820 ${-fw - 26} -900Z`, pcs);
        P(hair, `M${-fw - 22} -860 C${-fw - 30} -960 -50 -1008 0 -1008 C50 -1008 ${fw + 30} -960 ${fw + 22} -860 C${fw + 30} -820 ${fw + 40} -800 ${fw + 46} -770 C${fw + 26} -790 ${fw + 12} -830 ${fw + 8} -880 C${fw + 4} -940 40 -976 0 -976 C-40 -976 ${-fw - 4} -940 ${-fw - 8} -880 C${-fw - 12} -830 ${-fw - 26} -790 ${-fw - 46} -770 C${-fw - 40} -800 ${-fw - 30} -820 ${-fw - 22} -860Z`, pc);
        if (H.border) P(hair, `M${-fw - 8} -880 C${-fw - 4} -940 -40 -976 0 -976 C40 -976 ${fw + 4} -940 ${fw + 8} -880`, 'none', { stroke: H.border, 'stroke-width': 6 });
        break; }
      case 'cap': { // postman cap
        for (const sd of [-1, 1]) P(hair, `M${sd * (fw + 4)} -884 C${sd * (fw + 8)} -910 ${sd * (fw + 4)} -930 ${sd * (fw - 8)} -942 L${sd * (fw - 14)} -930 C${sd * (fw - 4)} -916 ${sd * fw} -900 ${sd * (fw - 2)} -884Z`, c);
        P(hair, `M${-fw - 8} -942 C${-fw - 8} -1016 ${fw + 8} -1016 ${fw + 8} -942Z`, H.capColor);
        P(hair, `M${fw * .2} -1004 C${fw * .8} -996 ${fw + 8} -970 ${fw + 8} -942 L${fw * .5} -942Z`, '#000', { opacity: .14 });
        P(hair, `M${-fw - 10} -950 L${fw + 10} -950 L${fw + 10} -936 L${-fw - 10} -936Z`, H.capBand || '#5a4a30');
        P(hair, `M${-fw + 4} -936 C-10 -926 30 -924 ${fw + 26} -930 L${fw + 10} -942Z`, H.visor || '#3a3022');
        el('circle', { cx: 0, cy: -972, r: 7, fill: '#C9A44A' }, hair);
        break; }
    }
    if (grey) { // grey temples
      for (const s of [-1, 1]) P(hair, `M${s * (fw + 6)} -884 C${s * (fw + 8)} -900 ${s * (fw + 4)} -916 ${s * (fw - 4)} -926 C${s * (fw - 2)} -912 ${s * fw} -898 ${s * (fw + 2)} -884Z`, grey);
    }
  }

  // ------------------------------------------------------------ resting mouths (shared)
  const LIP = '#5A2A24';
  const RESTS = {
    flat: () => `<path d="M-14 0 Q0 -1 14 0" fill="none" stroke="${LIP}" stroke-width="5" stroke-linecap="round"/>`,
    frown: () => `<path d="M-14 4 Q0 -5 14 4" fill="none" stroke="${LIP}" stroke-width="5" stroke-linecap="round"/>`,
    smile: () => `<path d="M-18 -2 Q0 14 18 -2" fill="none" stroke="${LIP}" stroke-width="5" stroke-linecap="round"/>`,
    grin: () => `<path d="M-22 -4 Q0 20 22 -4Z" fill="${LIP}"/><path d="M-18 -2 Q0 4 18 -2 L16 2 Q0 7 -16 2Z" fill="#fff"/>`,
    laugh: () => `<path d="M-22 -6 Q0 30 22 -6Z" fill="${LIP}"/><path d="M-18 -4 Q0 2 18 -4 L16 1 Q0 6 -16 1Z" fill="#fff"/><ellipse cy="10" rx="9" ry="5" fill="#C25A50"/>`,
    smirk: () => `<path d="M-12 3 Q4 4 18 -6" fill="none" stroke="${LIP}" stroke-width="5" stroke-linecap="round"/>`,
    pout: () => `<ellipse rx="9" ry="6" fill="${LIP}"/>`,
    o: () => `<ellipse rx="8" ry="10" fill="${LIP}"/>`,
    shout: () => `<path d="M-20 -8 Q0 -12 20 -8 Q18 24 0 26 Q-18 24 -20 -8Z" fill="${LIP}"/><path d="M-16 -7 Q0 -10 16 -7 L15 -2 Q0 -4 -15 -2Z" fill="#fff"/><ellipse cy="16" rx="9" ry="6" fill="#C25A50"/>`,
    yawn: () => `<ellipse rx="16" ry="22" fill="${LIP}"/><ellipse cy="10" rx="9" ry="7" fill="#C25A50"/>`,
    wobble: () => `<path d="M-16 4 Q-8 -2 0 3 Q8 -2 16 4" fill="none" stroke="${LIP}" stroke-width="5" stroke-linecap="round"/>`,
  };

  // ------------------------------------------------------------ props for hands
  const PROPS = {
    glass: (h, k) => { k.P(h, 'M-16 18 L16 18 L13 62 L-13 62Z', '#C9CDD2'); k.P(h, 'M-14 30 L14 30 L12 56 L-12 56Z', '#B07A45'); k.P(h, 'M4 18 L16 18 L13 62 L6 62Z', '#000', { opacity: .12 }); },
    register: (h, k) => { k.el('rect', { x: -40, y: 10, width: 64, height: 86, rx: 4, fill: k.color || '#7A2E3A', transform: 'rotate(-8)' }, h); k.el('rect', { x: -34, y: 20, width: 52, height: 14, fill: '#F1EADB', opacity: .8, transform: 'rotate(-8)' }, h); },
    notebook: (h, k) => { k.el('rect', { x: -30, y: 12, width: 50, height: 66, rx: 3, fill: '#3F6E8C', transform: 'rotate(-6)' }, h); k.el('rect', { x: -30, y: 12, width: 6, height: 66, fill: '#2B4A60', transform: 'rotate(-6)' }, h); },
    newspaper: (h, k) => { k.P(h, 'M-44 10 L30 4 L34 74 L-40 82Z', '#ECE6D8'); for (let i = 0; i < 5; i++) k.P(h, `M-34 ${24 + i * 10} L22 ${20 + i * 10}`, 'none', { stroke: '#8a8478', 'stroke-width': 3 }); },
    stick: (h, k) => { k.P(h, `M-4 0 L4 0 L6 ${k.len || 620} L-2 ${k.len || 620}Z`, '#6B4A2E'); k.P(h, 'M-10 -6 C-10 -18 14 -18 14 -6 L6 -2 L-2 -2Z', '#5a3c24'); },
    briefcase: (h, k) => { k.el('rect', { x: -44, y: 40, width: 88, height: 64, rx: 6, fill: '#5A3A24' }, h); k.P(h, 'M-14 40 L-14 28 L14 28 L14 40', 'none', { stroke: '#3a2416', 'stroke-width': 6 }); k.el('rect', { x: -44, y: 60, width: 88, height: 4, fill: '#3a2416' }, h); },
    letter: (h, k) => { k.el('rect', { x: -10, y: 14, width: 54, height: 36, rx: 2, fill: '#F1EADB', transform: 'rotate(-14)' }, h); k.P(h, 'M-8 18 L18 34 L42 6', 'none', { stroke: '#C9B48F', 'stroke-width': 2.5, transform: 'rotate(-14)' }); },
    phone: (h, k) => { k.el('rect', { x: -12, y: 8, width: 24, height: 42, rx: 4, fill: '#222' }, h); k.el('rect', { x: -9, y: 12, width: 18, height: 32, rx: 2, fill: '#6FA8C8' }, h); },
  };
  function prop(name, opts) { return (h, k) => PROPS[name](h, Object.assign({}, k, opts || {})); }

  // ------------------------------------------------------------ expression presets
  const EX = {
    neutral: { lid: .25, mouth: 'flat' },
    calm: { lid: .32, bL: 1, bR: 1, mouth: 'flat' },
    smile: { lid: .3, low: .3, bL: -3, bR: -3, mouth: 'smile', blush: 1 },
    grin: { lid: .25, low: .35, bL: -4, bR: -4, mouth: 'grin', blush: 1 },
    laugh: { lid: 1, bL: -8, bR: -8, rL: -8, rR: -8, mouth: 'laugh', blush: 1.2 },
    shocked: { lid: 0, bL: -12, bR: -12, rL: -6, rR: -6, pupil: .75, mouth: 'o', wr: 1 },
    startled: { lid: 0, bL: -14, bR: -14, rL: -8, rR: -8, pupil: .65, mouth: 'shout', wr: 1 },
    angry: { lid: .35, slant: .6, bL: 6, bR: 6, rL: 16, rR: 16, mouth: 'shout' },
    scold: { lid: .4, slant: .5, bL: 5, bR: 5, rL: 14, rR: 14, mouth: 'frown' },
    sly: { lid: .5, low: .2, bL: 4, bR: -6, rL: 10, rR: -6, lookX: -.7, mouth: 'smirk' },
    suspicious: { lid: .55, low: .35, slant: .2, bL: 5, bR: -4, rL: 10, rR: -4, lookX: .6, mouth: 'flat' },
    worried: { lid: .2, bL: -6, bR: -6, rL: -14, rR: -14, mouth: 'wobble' },
    sad: { lid: .45, bL: -2, bR: -2, rL: -14, rR: -14, lookY: .6, mouth: 'frown' },
    bored: { lid: .65, mouth: 'flat', lookX: -.4 },
    proud: { lid: .45, low: .2, bL: -3, bR: -3, lookY: -.3, mouth: 'smirk', blush: 1 },
    confused: { lid: .2, bL: -10, bR: 4, rL: -6, rR: 10, lookX: .4, mouth: 'pout' },
    sleepy: { lid: 1, bL: -2, bR: -2, rL: -8, rR: -8, mouth: 'yawn' },
    dozing: { lid: 1, mouth: 'flat' },
    thinking: { lid: .3, bL: -6, bR: 2, rL: -6, rR: 6, lookX: .5, lookY: -.6, mouth: 'pout' },
    shy: { lid: .4, low: .2, lookY: .6, lookX: .4, mouth: 'smile', blush: 1.4 },
    dreamy: { lid: .35, lookX: -.5, lookY: -.7, mouth: 'smile', blush: 1 },
    serious: { lid: .35, bL: 3, bR: 3, rL: 6, rR: 6, mouth: 'flat' },
    firm: { lid: .35, slant: .25, bL: 4, bR: 4, rL: 10, rR: 10, mouth: 'flat' },
    eyebrow: { lid: .35, bL: 4, bR: -12, rL: 6, rR: -6, mouth: 'smirk' },
    panicked: { lid: 0, bL: -14, bR: -14, rL: -16, rR: -16, pupil: .6, mouth: 'shout', wr: 1 },
    tears: { lid: .35, bL: -6, bR: -6, rL: -16, rR: -16, lookY: .4, mouth: 'wobble', blush: 1.3 },
    talking: { lid: .28, low: .15, bL: -2, bR: -2, mouth: 'smile' },
  };
  const ex = (name, tweak) => Object.assign({}, EX[name], tweak || {});

  K.flat = { EX, ex, human, mix, dark, light, RESTS, PROPS, prop, pattern };
})();
