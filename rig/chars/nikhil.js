/* 01 · Nikhil · Sachiv ji. Units: feet at y=0, about 1010 tall. Viewer-left limbs are "L". */
(function () {
  const C = {
    skin: '#E7A673', skinSh: '#C9814F', blush: '#E7766A', hair: '#1B1613', hairHi: '#3A312B',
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
      <pattern id="${sid}-st" width="7" height="6" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="#3a2418" opacity=".22"/><circle cx="5.5" cy="5" r=".85" fill="#3a2418" opacity=".16"/>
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
    el('path', { d: `M-28 -792 L-25 ${NECK + 4} L25 ${NECK + 4} L28 -792Z`, fill: C.skin }, head);
    el('path', { d: 'M-28 -780 Q0 -752 28 -780 L28 -760 Q0 -742 -28 -760Z', fill: C.skinSh, opacity: .55 }, head);
    // back hair mass (behind face)
    el('path', { d: 'M-118 -858 C-136 -940 -106 -1016 -30 -1028 C30 -1042 104 -1012 122 -948 C132 -910 126 -878 116 -852 L100 -884 L-100 -884Z', fill: C.hair }, head);
    // ears
    for (const s of [-1, 1]) {
      el('ellipse', { cx: s * 103, cy: -846, rx: 22, ry: 31, fill: C.skin }, head);
      el('path', { d: `M${s * 98} -866 Q${s * 116} -862 ${s * 112} -840 Q${s * 108} -826 ${s * 100} -830`, fill: 'none', stroke: C.skinSh, 'stroke-width': 4, 'stroke-linecap': 'round' }, head);
      el('ellipse', { cx: s * 106, cy: -846, rx: 9, ry: 14, fill: C.blush, opacity: .35 }, head);
    }
    // face
    const faceD = 'M-101 -905 C-103 -834 -94 -792 -64 -770 C-40 -754 40 -754 64 -770 C94 -792 103 -834 101 -905 C101 -968 -101 -968 -101 -905Z';
    el('path', { d: faceD, fill: C.skin }, head);
    // stubble on jaw and upper lip
    el('path', { d: 'M-96 -830 C-92 -798 -70 -772 -40 -762 C-14 -756 14 -756 40 -762 C70 -772 92 -798 96 -830 C80 -800 56 -790 30 -800 C14 -806 -14 -806 -30 -800 C-56 -790 -80 -800 -96 -830Z', fill: `url(#${sid}-st)` }, head);
    el('path', { d: 'M-22 -799 Q0 -806 22 -799 L20 -794 Q0 -800 -20 -794Z', fill: `url(#${sid}-st)` }, head);
    const blushL = el('ellipse', { cx: -64, cy: -808, rx: 24, ry: 13, fill: C.blush, filter: 'url(#k-soft)' }, head);
    const blushR = el('ellipse', { cx: 64, cy: -808, rx: 24, ry: 13, fill: C.blush, filter: 'url(#k-soft)' }, head);
    // nose
    el('path', { d: 'M-2 -842 Q-14 -816 -4 -808 Q6 -804 14 -811', fill: 'none', stroke: C.skinSh, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, head);
    // eyes, brows
    const eo = { rx: 31, ry: 27, pr: 13, skin: C.skin, crease: C.skinSh };
    const eyeL = makeEye(head, { ...eo, x: -44, y: -852, side: -1 });
    const eyeR = makeEye(head, { ...eo, x: 44, y: -852, side: 1 });
    const browL = makeBrow(head, { x: -46, y: -898, side: -1, color: C.hair });
    const browR = makeBrow(head, { x: 46, y: -898, side: 1, color: C.hair });
    const mouth = el('g', { transform: 'translate(0 -786) scale(1.3)' }, head);
    // hair: puffy clumps around the crown + locks falling from a side part
    const hairG = g(head);
    el('path', { d: 'M-112 -880 C-128 -962 -88 -1022 0 -1026 C88 -1024 128 -962 112 -880 C102 -916 62 -938 0 -936 C-62 -938 -102 -912 -112 -880Z', fill: C.hair }, hairG);
    // tousled tufts: pointed clumps radiating from the crown, swept slightly to one side
    const tufts = [[188, 16, 20], [200, 22, 26], [213, 24, 30], [226, 26, 32], [240, 28, 32], [254, 30, 34], [268, 28, 34], [282, 30, 34], [296, 28, 32], [310, 26, 32], [324, 24, 30], [338, 22, 26], [350, 16, 22], [260, 38, 16], [300, 36, 14]];
    for (const [deg, len, w] of tufts) {
      const a = deg * Math.PI / 180, bx = Math.cos(a) * 104, by = -948 + Math.sin(a) * 72;
      const nx = Math.cos(a), ny = Math.sin(a), px = -ny, py = nx, sw = 9;
      const tx = bx + nx * len + px * sw, ty = by + ny * len + py * sw;
      el('path', { d: `M${bx - px * w} ${by - py * w} Q${bx + nx * len * .7 - px * w * .3} ${by + ny * len * .7 - py * w * .3} ${tx} ${ty} Q${bx + nx * len * .4 + px * w * .6} ${by + ny * len * .4 + py * w * .6} ${bx + px * w} ${by + py * w}Z`, fill: C.hair }, hairG);
    }
    const locks = [
      'M-70 -990 C-40 -960 -30 -936 -42 -904 C-56 -930 -76 -950 -100 -956Z',
      'M-36 -1000 C0 -970 18 -940 10 -908 C-4 -936 -26 -956 -58 -968Z',
      'M0 -1004 C40 -976 58 -950 56 -916 C40 -944 18 -962 -14 -972Z',
      'M40 -996 C76 -972 96 -946 100 -916 C82 -940 62 -956 30 -966Z',
      'M-96 -960 C-104 -930 -104 -900 -96 -880 C-110 -896 -120 -926 -116 -956Z',
    ];
    for (const d of locks) el('path', { d, fill: C.hair }, hairG);
    // flyaway tufts on top
    for (const d of ['M-30 -1040 Q-44 -1074 -20 -1080 Q-30 -1060 -16 -1044Z', 'M24 -1046 Q30 -1080 56 -1074 Q34 -1066 36 -1046Z', 'M96 -1000 Q124 -1014 132 -994 Q114 -1000 106 -988Z', 'M-112 -982 Q-138 -994 -142 -970 Q-126 -980 -118 -968Z'])
      el('path', { d, fill: C.hair }, hairG);
    for (const d of ['M-80 -990 Q-50 -1010 -14 -1004', 'M14 -1010 Q50 -1014 84 -990', 'M-20 -978 Q14 -960 28 -930', 'M50 -970 Q74 -952 82 -926', 'M-96 -940 Q-88 -966 -66 -980'])
      el('path', { d, fill: 'none', stroke: C.hairHi, 'stroke-width': 3, 'stroke-linecap': 'round' }, hairG);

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
    return { upper, head, armL, armR, legL, legR, eyeL, eyeR, browL, browR, mouth, blushL, blushR };
  }

  K.chars.nikhil = {
    name: 'Nikhil', build, hip: HIP, neck: NECK,
    rest: { x: 0, y: 0, s: 1, flip: false, lean: 0, head: 0, nod: 0, armL: [7, -5, 0], armR: [-7, 5, 0], legL: [2, -1, 0], legR: [-2, 1, 0], expr: 'deadpan', blink: 0 },
    // Matches the model sheet: Deadpan, Shocked, Irritated, Rare smile, Tired, Suspicious
    expressions: {
      deadpan: { lid: 0.42, bL: 2, bR: 2, rL: -2, rR: -2, mouth: 'flat' },
      shocked: { lid: 0, bL: -16, bR: -16, rL: -8, rR: -8, pupil: 0.75, mouth: 'o', blush: .7 },
      irritated: { lid: 0.48, slant: 0.5, bL: 6, bR: 2, rL: 14, rR: 10, lookX: 0.3, mouth: 'frown' },
      smile: { lid: 0.3, low: 0.25, bL: -4, bR: -6, rL: -4, rR: -6, lookX: 0.5, mouth: 'smile', blush: .75 },
      tired: { lid: 1, bL: -4, bR: -4, rL: -12, rR: -12, mouth: 'yawn', blush: .65 },
      suspicious: { lid: 0.5, low: 0.3, slant: 0.25, bL: 6, bR: -6, rL: 10, rR: -6, lookX: -0.6, mouth: 'smirk' },
      neutral: { lid: 0.2, mouth: 'flat' },
    },
  };
})();
