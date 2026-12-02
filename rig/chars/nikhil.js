/* 01 · Nikhil · Sachiv ji. Units: feet at y=0, about 1010 tall. Viewer-left limbs are "L". */
(function () {
  const C = {
    skin: '#EBA56C', skinSh: '#C9814F', skinDeep: '#B96A3C', skinEye: '#EEAB72', noseTip: '#EA8A62', earIn: '#D9705A',
    blush: '#EE7A6A', stub: '#3A2418', hair: '#191411', hairDk: '#0E0B09', hairMid: '#262019', hairHi: '#4A4039',
    shirt: '#6D7542', shirtSh: '#565D33', stripe: '#3C4224', collar: '#626A3B',
    pants: '#3C3B41', pantsSh: '#2B2A30', belt: '#1B1B1D', buckle: '#A3A6AB', sandal: '#1C1C1C', ink: '#2a1a12',
  };
  const HIP = -470, NECK = -722;

  function build(root, { el, g, makeEye, makeBrow }) {
    const defs = el('defs', {}, root);
    const sid = 'nk-stripe-' + Math.random().toString(36).slice(2, 7);
    defs.innerHTML = `
      <pattern id="${sid}" width="15" height="40" patternUnits="userSpaceOnUse">
        <rect width="15" height="40" fill="${C.shirt}"/><rect x="0" width="2.6" height="40" fill="${C.stripe}" opacity=".75"/>
        <rect x="7" width="1" height="40" fill="${C.stripe}" opacity=".25"/>
      </pattern>
      <radialGradient id="${sid}-skin" cx="0.42" cy="0.42" r="0.62"><stop offset="0" stop-color="#F3B57C"/><stop offset=".7" stop-color="${C.skin}"/><stop offset="1" stop-color="#D88E58"/></radialGradient>
      <pattern id="${sid}-st" width="7" height="6" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r=".8" fill="#3a2418" opacity=".18"/><circle cx="5.5" cy="5" r=".7" fill="#3a2418" opacity=".13"/>
      </pattern>`;
    const STRIPE = `url(#${sid})`;

    // ---- legs (behind everything)
    function leg(side) {
      const x = side * 46;
      const hip = g(root);
      el('path', { d: 'M-46 -14 L46 -14 L42 232 L-40 232Z', fill: C.pants }, hip);
      el('path', { d: `M${side * 20} -10 L${side * 40} -10 L${side * 37} 230 L${side * 24} 230Z`, fill: C.pantsSh, opacity: .55 }, hip);
      const knee = g(hip);
      el('path', { d: 'M-40 -8 L42 -8 L38 214 L-38 214Z', fill: C.pants }, knee);
      el('path', { d: `M${side * 20} -6 L${side * 38} -6 L${side * 35} 212 L${side * 22} 212Z`, fill: C.pantsSh, opacity: .55 }, knee);
      el('path', { d: 'M-38 196 Q0 208 38 196 L38 214 L-38 214Z', fill: C.pantsSh, opacity: .6 }, knee);
      const foot = g(knee);
      el('ellipse', { cx: side * 10, cy: 14, rx: 50, ry: 13, fill: C.sandal }, foot);
      el('path', { d: `M-30 -2 C-34 12 ${side * 10 - 40} 10 ${side * 10 - 42} 6 L${side * 10 + 46} 6 C${side * 10 + 50} 0 26 -6 30 -2Z`, fill: C.skin }, foot);
      el('path', { d: 'M-34 2 Q0 -14 34 2', fill: 'none', stroke: C.sandal, 'stroke-width': 9, 'stroke-linecap': 'round' }, foot);
      for (let i = 0; i < 4; i++) el('ellipse', { cx: side * (16 + i * 8), cy: 5, rx: 4, ry: 3, fill: C.skinSh, opacity: .5 }, foot);
      return { hip, knee, foot, x, y: HIP + 8, len1: 222, len2: 206 };
    }
    const legL = leg(-1), legR = leg(1);
    // trouser seat and belt line ride with the hips
    el('path', { d: `M-108 ${HIP - 12} L108 ${HIP - 12} L100 ${HIP + 60} Q0 ${HIP + 78} -100 ${HIP + 60}Z`, fill: C.pants }, root);
    el('path', { d: `M0 ${HIP + 10} L0 ${HIP + 70}`, stroke: C.pantsSh, 'stroke-width': 3 }, root);

    // ---- upper body (leans from the hip)
    const upper = g(root);
    // torso
    const torsoD = `M-104 -708 C-118 -690 -114 -560 -106 ${HIP - 6} L106 ${HIP - 6} C114 -560 118 -690 104 -708 C74 -728 40 -732 0 -726 C-40 -732 -74 -728 -104 -708Z`;
    el('path', { d: torsoD, fill: STRIPE }, upper);
    el('path', { d: `M56 -718 C100 -700 112 -640 108 ${HIP - 6} L80 ${HIP - 6} C90 -560 90 -660 56 -718Z`, fill: C.shirtSh, opacity: .45 }, upper);
    el('path', { d: `M-112 ${HIP - 40} Q0 ${HIP - 20} 108 ${HIP - 40} L108 ${HIP - 6} L-108 ${HIP - 6}Z`, fill: C.shirtSh, opacity: .35 }, upper);
    el('path', { d: `M0 -676 L0 ${HIP - 8}`, stroke: C.stripe, 'stroke-width': 2.5, opacity: .8 }, upper);
    for (const y of [-648, -598, -548, -500]) el('circle', { cx: 6, cy: y, r: 5, fill: '#24261a' }, upper);
    // pocket (character's left = viewer right)
    el('path', { d: 'M26 -640 L76 -640 L74 -588 L28 -588Z', fill: 'none', stroke: C.stripe, 'stroke-width': 2.5, opacity: .9 }, upper);
    el('path', { d: 'M26 -628 L76 -628', stroke: C.stripe, 'stroke-width': 2, opacity: .7 }, upper);
    el('path', { d: 'M50 -660 L52 -640 M47 -652 L57 -652', stroke: '#2a2a1c', 'stroke-width': 2, opacity: .7 }, upper);
    // belt
    el('rect', { x: -116, y: HIP - 14, width: 232, height: 24, rx: 4, fill: C.belt }, upper);
    el('rect', { x: -15, y: HIP - 16, width: 30, height: 28, rx: 3, fill: 'none', stroke: C.buckle, 'stroke-width': 4.5 }, upper);
    for (const x of [-70, 70]) el('rect', { x: x - 4, y: HIP - 16, width: 8, height: 28, fill: C.pants }, upper);

    // ---- head
    const head = g(upper);
    let seed = 1234;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const soft = r => `url(#k-blur${r})`;
    // A tapered, slightly curved brush strand from base (bx,by) to tip (tx,ty).
    function strand(parent, bx, by, tx, ty, w, bend, fill, edge) {
      const dx = tx - bx, dy = ty - by, L = Math.hypot(dx, dy) || 1, px = -dy / L, py = dx / L;
      const mx = bx + dx * .5 + px * bend, my = by + dy * .5 + py * bend;
      const r = w * .28;   // rounded, slightly blunt tip reads as a soft painted clump
      el('path', { d: `M${bx - px * w} ${by - py * w} Q${mx - px * w * .55} ${my - py * w * .55} ${tx - px * r} ${ty - py * r} A${r} ${r} 0 0 1 ${tx + px * r} ${ty + py * r} Q${mx + px * w * .55} ${my + py * w * .55} ${bx + px * w} ${by + py * w}Z`, fill }, parent);
      if (edge) el('path', { d: `M${bx + px * w * .6} ${by + py * w * .6} Q${mx + px * w * .4} ${my + py * w * .4} ${tx} ${ty}`, fill: 'none', stroke: edge, 'stroke-width': 1.6, opacity: .7, 'stroke-linecap': 'round' }, parent);
    }
    // neck with a soft shadow under the jaw
    el('path', { d: `M-25 -800 L-23 ${NECK + 4} L23 ${NECK + 4} L25 -800Z`, fill: C.skin }, head);
    el('path', { d: 'M-34 -790 Q0 -742 34 -790 L34 -752 Q0 -726 -34 -752Z', fill: C.skinDeep, opacity: .55, filter: soft(6) }, head);
    // back hair mass (behind the face and ears)
    el('path', { d: 'M-116 -884 C-136 -956 -106 -1026 -30 -1038 C32 -1050 110 -1020 126 -956 C134 -922 126 -896 116 -880 L96 -896 L-96 -896Z', fill: C.hairDk }, head);
    // ears: big, warm, red inside
    for (const s of [-1, 1]) {
      const eg = g(head);
      el('path', { d: `M${s * 86} -880 C${s * 130} -898 ${s * 142} -848 ${s * 132} -822 C${s * 124} -802 ${s * 102} -800 ${s * 88} -812Z`, fill: C.skin }, eg);
      el('ellipse', { cx: s * 112, cy: -846, rx: 14, ry: 22, fill: C.earIn, opacity: .8, filter: soft(4) }, eg);
      el('path', { d: `M${s * 104} -872 C${s * 130} -876 ${s * 132} -844 ${s * 122} -828 C${s * 116} -818 ${s * 106} -820 ${s * 104} -826`, fill: 'none', stroke: C.skinDeep, 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: .8 }, eg);
    }
    // face: squarish jaw, broad chin, painted gradient
    const fid = sid + '-face';
    const faceD = 'M-94 -914 C-97 -852 -93 -806 -77 -780 C-58 -756 -30 -746 0 -746 C30 -746 58 -756 77 -780 C93 -806 97 -852 94 -914 C94 -980 -94 -980 -94 -914Z';
    el('clipPath', { id: fid }, head).appendChild(el('path', { d: faceD }));
    el('path', { d: faceD, fill: `url(#${sid}-skin)` }, head);
    const shade = g(head, { 'clip-path': `url(#${fid})` });
    el('path', { d: 'M-120 -930 C-90 -912 -60 -908 0 -912 C60 -908 90 -912 120 -930 L120 -990 L-120 -990Z', fill: C.skinDeep, opacity: .55, filter: soft(10) }, shade);   // under the hair
    el('ellipse', { cx: 104, cy: -846, rx: 34, ry: 96, fill: C.skinDeep, opacity: .38, filter: soft(12) }, shade);   // turned side
    el('ellipse', { cx: -112, cy: -846, rx: 22, ry: 90, fill: C.skinDeep, opacity: .22, filter: soft(10) }, shade);
    el('ellipse', { cx: 0, cy: -744, rx: 96, ry: 20, fill: C.skinDeep, opacity: .4, filter: soft(8) }, shade);       // under-chin turn
    el('ellipse', { cx: -30, cy: -900, rx: 46, ry: 16, fill: '#FFD3A0', opacity: .35, filter: soft(10) }, shade);   // forehead light
    // stubble: fine dots over the jaw and upper lip, denser along the jaw edge
    el('path', { d: 'M-98 -832 C-94 -796 -72 -770 -40 -760 C-14 -754 14 -754 40 -760 C72 -770 94 -796 98 -832 C84 -804 60 -796 34 -804 C16 -808 -16 -808 -34 -804 C-60 -796 -84 -804 -98 -832Z', fill: `url(#${sid}-st)` }, shade);
    el('ellipse', { cx: 0, cy: -797, rx: 26, ry: 6, fill: C.stub, opacity: .16, filter: soft(3) }, shade);
    for (let i = 0; i < 150; i++) {
      const u = rnd() * 2 - 1, x = u * 98, edge = -747 - 34 * Math.abs(u) ** 2.6 - (Math.abs(u) > .8 ? (Math.abs(u) - .8) * 200 : 0);
      el('circle', { cx: x + (rnd() - .5) * 4, cy: edge - rnd() * 12 - 2, r: .7 + rnd() * .6, fill: C.stub, opacity: .15 + rnd() * .25 }, shade);
    }
    // cheeks: soft rosy patches with a few freckles
    const blushL = g(head), blushR = g(head);
    for (const [bg, s] of [[blushL, -1], [blushR, 1]]) {
      el('ellipse', { cx: s * 58, cy: -808, rx: 24, ry: 15, fill: C.blush, filter: soft(8) }, bg);
      for (let i = 0; i < 5; i++) el('circle', { cx: s * (52 + rnd() * 24), cy: -816 + rnd() * 12, r: 1.4, fill: '#B5503F', opacity: .5 }, bg);
    }
    // nose: soft bridge shadow, round warm tip, small nostrils
    el('path', { d: 'M8 -870 Q16 -840 12 -818', fill: 'none', stroke: C.skinDeep, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .45, filter: soft(3) }, head);
    el('ellipse', { cx: 2, cy: -806, rx: 18, ry: 6, fill: C.skinDeep, opacity: .45, filter: soft(4) }, head);
    el('path', { d: 'M-5 -866 C-10 -846 -17 -830 -16 -816 L18 -816 C18 -830 11 -846 6 -866Z', fill: C.noseTip, opacity: .55, filter: soft(2) }, head);
    el('ellipse', { cx: 1, cy: -817, rx: 17, ry: 15, fill: C.noseTip }, head);
    el('ellipse', { cx: 7, cy: -811, rx: 10, ry: 7, fill: C.skinDeep, opacity: .35, filter: soft(3) }, head);
    el('ellipse', { cx: -5, cy: -824, rx: 6, ry: 4, fill: '#FFD6AE', opacity: .65 }, head);
    for (const s of [-1, 1]) el('path', { d: `M${s * 4} -808 Q${s * 9} -805 ${s * 13} -810`, fill: 'none', stroke: '#9A5236', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, head);
    // expression lines (shown by the expression's "wr" and "fur" values)
    const wrinkles = g(head, { opacity: 0 });
    for (const [y, w] of [[-930, 34], [-918, 44]]) el('path', { d: `M${-w} ${y + 2} Q0 ${y - 4} ${w} ${y + 2}`, fill: 'none', stroke: C.skinDeep, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, wrinkles);
    const furrow = g(head, { opacity: 0 });
    el('path', { d: 'M-6 -906 Q-8 -894 -5 -884 M6 -906 Q8 -894 5 -884', fill: 'none', stroke: C.skinDeep, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, furrow);
    // eyes, brows, mouth
    const eo = { rx: 30, ry: 30, pr: 12, skin: C.skinEye, crease: C.skinDeep };
    const eyeL = makeEye(head, { ...eo, x: -42, y: -852, side: -1 });
    const eyeR = makeEye(head, { ...eo, x: 42, y: -852, side: 1 });
    const browD = 'M-38 8 C-32 -8 -6 -15 18 -13 C31 -12 42 -4 46 5 C38 2 25 0 12 2 C-6 4 -22 11 -35 18 C-42 18 -42 12 -38 8Z';
    const browL = makeBrow(head, { x: -46, y: -898, side: -1, color: C.hair, d: browD });
    const browR = makeBrow(head, { x: 46, y: -898, side: 1, color: C.hair, d: browD });
    const mouth = el('g', { transform: 'translate(0 -786) scale(1.3)' }, head);

    // ---- hair: many tapered brush strands on a base cap, swept to his left, a few locks on the forehead
    const hairG = g(head);
    el('path', { d: 'M-108 -884 C-128 -962 -92 -1034 0 -1036 C92 -1034 128 -962 108 -884 C100 -922 70 -962 4 -964 C-60 -960 -98 -924 -108 -884Z', fill: C.hair }, hairG);
    const cols = [C.hair, C.hair, C.hairDk, C.hairMid];
    // outer clumps: short, wide flicks that give a soft rounded mass with a broken edge
    for (let i = 0; i < 140; i++) {
      const phi = Math.PI * (1.06 + rnd() * 0.88);
      const bx = Math.cos(phi) * 98, by = -952 + Math.sin(phi) * 52;
      const sweep = 0.06 + rnd() * 0.12, rr = .94 + rnd() ** 2 * .2;
      const tx = Math.cos(phi + sweep) * 128 * rr, ty = -952 + Math.sin(phi + sweep) * 76 * rr;
      strand(hairG, bx, by, tx, ty, 11 + rnd() * 10, (.25 + rnd() * .75) * 20, cols[i % cols.length], i % 3 ? null : C.hairHi);
    }
    // fringe: locks from the crown falling forward onto the forehead
    const fringe = [[-64, -994, -100, -900, 14, 14], [-40, -1004, -60, -900, 16, 16], [-16, -1006, -30, -906, 14, 18], [6, -1006, 2, -922, 13, 12],
      [30, -1002, 46, -930, 14, -8], [56, -994, 82, -924, 13, -10], [78, -982, 110, -914, 11, -8], [-84, -978, -114, -910, 12, 10]];
    fringe.forEach(([bx, by, tx, ty, w, b], i) => strand(hairG, bx, by, tx, ty, w, b, i % 3 ? C.hair : C.hairDk, C.hairHi));
    // big loose clumps flaring at the temples and crown, like the painted sheet
    for (const [bx, by, tx, ty, w, b] of [[-96, -952, -130, -926, 18, -12], [-102, -930, -124, -900, 13, -8], [96, -956, 132, -934, 18, 12], [100, -934, 122, -904, 12, 8],
      [-60, -1010, -74, -1046, 16, -10], [10, -1020, 22, -1054, 15, 10], [60, -1006, 84, -1036, 16, 12]])
      strand(hairG, bx, by, tx, ty, w, b, C.hair, C.hairHi);
    // a few fine flyaways at the crown
    for (let i = 0; i < 7; i++) {
      const phi = Math.PI * (1.25 + rnd() * .55);
      const bx = Math.cos(phi) * 108, by = -960 + Math.sin(phi) * 80;
      strand(hairG, bx, by, bx + Math.cos(phi + .7) * (10 + rnd() * 8), by + Math.sin(phi + .7) * (10 + rnd() * 8), 2.5 + rnd() * 1.5, 6, C.hair);
    }
    // highlight strokes follow the sweep
    for (let i = 0; i < 9; i++) {
      const phi = Math.PI * (1.08 + rnd() * .84), r0 = .35 + rnd() * .3, r1 = r0 + .35 + rnd() * .25, sw = .15;
      const x0 = Math.cos(phi) * 100 * r0, y0 = -962 + Math.sin(phi) * 70 * r0, x1 = Math.cos(phi + sw) * 110 * r1, y1 = -962 + Math.sin(phi + sw) * 78 * r1;
      el('path', { d: `M${x0} ${y0} Q${(x0 + x1) / 2 + 6} ${(y0 + y1) / 2 - 4} ${x1} ${y1}`, fill: 'none', stroke: C.hairHi, 'stroke-width': 1.5 + rnd() * 1.2, 'stroke-linecap': 'round', opacity: .35 + rnd() * .3 }, hairG);
    }
    // sideburns
    for (const s of [-1, 1]) strand(hairG, s * 93, -900, s * 92, -872, 5, 0, C.hair);

    // ---- collar sits over the neck
    const collar = g(upper);
    el('path', { d: 'M-27 -726 L0 -670 L27 -726Z', fill: C.skin }, collar);
    el('path', { d: 'M-6 -700 L0 -684 L6 -700', fill: 'none', stroke: C.skinSh, 'stroke-width': 2.5 }, collar);
    for (const s of [-1, 1]) {
      el('path', { d: `M${s * 31} -731 L${s * 4} -668 L${s * 52} -690 L${s * 64} -722Z`, fill: C.collar, stroke: C.stripe, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, collar);
    }

    // ---- arms (front)
    function arm(side) {
      const x = side * 100, y = -700;
      const sh = g(upper);
      el('path', { d: 'M-27 -12 C-32 60 -30 120 -26 182 L26 182 C30 120 32 60 27 -12 C18 -26 -18 -26 -27 -12Z', fill: STRIPE }, sh);
      el('path', { d: `M${side * 6} -14 C${side * 30} 0 ${side * 30} 120 ${side * 26} 182 L${side * 12} 182Z`, fill: C.shirtSh, opacity: .5 }, sh);
      const elb = g(sh);
      el('path', { d: 'M-25 -10 L-23 150 L23 150 L25 -10Z', fill: STRIPE }, elb);
      el('path', { d: `M${side * 8} -10 L${side * 25} -10 L${side * 23} 150 L${side * 10} 150Z`, fill: C.shirtSh, opacity: .5 }, elb);
      el('rect', { x: -25, y: 138, width: 50, height: 26, rx: 4, fill: C.collar, stroke: C.stripe, 'stroke-width': 2 }, elb);
      el('circle', { cx: side * -12, cy: 151, r: 3.5, fill: '#24261a' }, elb);
      const hand = g(elb);
      el('path', { d: 'M-19 -4 C-25 28 -22 58 -6 68 C10 74 23 60 23 32 L20 -4Z', fill: C.skin }, hand);
      el('path', { d: `M${side * -19} 8 C${side * -34} 22 ${side * -32} 40 ${side * -20} 44`, fill: C.skin, stroke: C.skinSh, 'stroke-width': 3, 'stroke-linecap': 'round' }, hand);
      el('path', { d: 'M-8 40 L-8 60 M4 42 L4 64 M14 38 L14 56', stroke: C.skinSh, 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: .7 }, hand);
      return { sh, el: elb, hand, x, y, len1: 172, len2: 158 };
    }
    const armL = arm(-1), armR = arm(1);
    const extra = (p, e) => { wrinkles.setAttribute('opacity', e.wr || 0); furrow.setAttribute('opacity', e.fur || 0); };
    return { upper, head, armL, armR, legL, legR, eyeL, eyeR, browL, browR, mouth, blushL, blushR, extra };
  }

  K.chars.nikhil = {
    name: 'Nikhil', build, hip: HIP, neck: NECK,
    rest: { x: 0, y: 0, s: 1, flip: false, lean: 0, head: 0, nod: 0, armL: [7, -5, 0], armR: [-7, 5, 0], legL: [2, -1, 0], legR: [-2, 1, 0], expr: 'deadpan', blink: 0 },
    // Matches the model sheet: Deadpan, Shocked, Irritated, Rare smile, Tired, Suspicious
    expressions: {
      deadpan: { lid: 0.42, bL: 2, bR: 2, rL: -2, rR: -2, mouth: 'flat' },
      shocked: { wr: 1, lid: 0, bL: -16, bR: -16, rL: -8, rR: -8, pupil: 0.75, mouth: 'o', blush: .7 },
      irritated: { fur: 1, lid: 0.48, slant: 0.5, bL: 6, bR: 2, rL: 14, rR: 10, lookX: 0.3, mouth: 'frown' },
      smile: { lid: 0.3, low: 0.25, bL: -4, bR: -6, rL: -4, rR: -6, lookX: 0.5, mouth: 'smile', blush: .75 },
      tired: { lid: 1, bL: -4, bR: -4, rL: -12, rR: -12, mouth: 'yawn', blush: .65 },
      suspicious: { fur: .5, lid: 0.5, low: 0.3, slant: 0.25, bL: 6, bR: -6, rL: 10, rR: -6, lookX: -0.6, mouth: 'smirk' },
      neutral: { lid: 0.2, mouth: 'flat' },
    },
  };
})();
