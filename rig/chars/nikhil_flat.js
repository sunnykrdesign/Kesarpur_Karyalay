/* 01 · Nikhil · Sachiv ji, flat-vector style: solid shapes, no outlines, one shadow tone per colour,
   dot eyes, big rosy nose, long thin legs, fine grain. Same rig interface as chars/nikhil.js. */
(function () {
  const C = {
    skin: '#E6A07A', skinSh: '#CB8264', stub: '#C98A72', nose: '#D9765C', noseHi: '#EA9478', cheek: '#E58A74',
    hair: '#2B2421', hairSh: '#1D1816', hairHi: '#3E3531',
    shirt: '#7B8350', shirtSh: '#62693D', stripe: '#59603A', collar: '#8A925C',
    pants: '#3D3C47', pantsSh: '#2E2D37', belt: '#262220', buckle: '#B9A77A', sandal: '#2B2421', white: '#F4EEE2',
  };
  const HIP = -480, NECK = -770;

  function build(root, { el, g, makeEye, makeBrow }) {
    const uid = 'nf' + Math.random().toString(36).slice(2, 7);
    el('defs', {}, root).innerHTML = `
      <pattern id="${uid}-st" width="16" height="40" patternUnits="userSpaceOnUse">
        <rect width="16" height="40" fill="${C.shirt}"/><rect width="3" height="40" fill="${C.stripe}" opacity=".55"/></pattern>
      <pattern id="${uid}-sts" width="16" height="40" patternUnits="userSpaceOnUse">
        <rect width="16" height="40" fill="${C.shirtSh}"/><rect width="3" height="40" fill="${C.stripe}" opacity=".7"/></pattern>`;
    const ST = `url(#${uid}-st)`, STS = `url(#${uid}-sts)`;

    // ---- legs: long and thin, small sandals
    function leg(side) {
      const hip = g(root);
      el('path', { d: 'M-24 -10 L24 -10 L21 238 L-20 238Z', fill: C.pants }, hip);
      el('path', { d: `M${side * 6} -10 L${side * 24} -10 L${side * 21} 238 L${side * 8} 238Z`, fill: C.pantsSh }, hip);
      const knee = g(hip);
      el('path', { d: 'M-20 -6 L21 -6 L19 226 L-19 226Z', fill: C.pants }, knee);
      el('path', { d: `M${side * 7} -6 L${side * 21} -6 L${side * 19} 226 L${side * 8} 226Z`, fill: C.pantsSh }, knee);
      const foot = g(knee);
      el('path', { d: `M-20 4 L20 4 C${side * 40 + 16} 6 ${side * 46 + 6} 18 ${side * 40} 22 L${-side * 22} 22 C-24 18 -24 8 -20 4Z`, fill: C.skin }, foot);
      el('path', { d: `M${-side * 24} 20 L${side * 48} 20 L${side * 46} 28 L${-side * 24} 28Z`, fill: C.sandal }, foot);
      el('path', { d: `M-16 8 Q${side * 10} -2 ${side * 26} 10`, fill: 'none', stroke: C.sandal, 'stroke-width': 7, 'stroke-linecap': 'round' }, foot);
      return { hip, knee, foot, x: side * 30, y: HIP + 10, len1: 232, len2: 222 };
    }
    const legL = leg(-1), legR = leg(1);
    el('path', { d: `M-82 ${HIP - 6} L82 ${HIP - 6} L76 ${HIP + 40} Q0 ${HIP + 56} -76 ${HIP + 40}Z`, fill: C.pants }, root);
    el('path', { d: `M30 ${HIP - 6} L82 ${HIP - 6} L76 ${HIP + 40} Q50 ${HIP + 50} 30 ${HIP + 50}Z`, fill: C.pantsSh }, root);

    // ---- upper body: narrow sloping shoulders, slight belly, slouch
    const upper = g(root);
    const torso = `M-58 -772 C-86 -762 -94 -712 -92 -640 C-90 -580 -88 -520 -82 ${HIP} L82 ${HIP} C88 -520 90 -580 92 -640 C94 -712 86 -762 58 -772 C30 -780 -30 -780 -58 -772Z`;
    el('path', { d: torso, fill: ST }, upper);
    el('path', { d: `M34 -776 C70 -770 90 -730 92 -640 C90 -580 88 -520 82 ${HIP} L40 ${HIP} C56 -560 60 -690 34 -776Z`, fill: STS }, upper);
    el('path', { d: `M-82 ${HIP - 34} Q0 ${HIP - 20} 82 ${HIP - 34} L82 ${HIP} L-82 ${HIP}Z`, fill: C.shirtSh, opacity: .55 }, upper);
    for (const y of [-720, -670, -620, -570, -520]) el('circle', { cx: 2, cy: y, r: 4, fill: C.white, opacity: .85 }, upper);
    el('path', { d: 'M18 -690 L56 -690 L54 -650 L20 -650Z', fill: C.shirtSh }, upper);   // pocket
    el('rect', { x: 34, y: -706, width: 4, height: 22, fill: '#2B3A5C' }, upper);           // pen
    el('rect', { x: -84, y: HIP - 12, width: 168, height: 18, fill: C.belt }, upper);
    el('rect', { x: -11, y: HIP - 14, width: 22, height: 22, fill: 'none', stroke: C.buckle, 'stroke-width': 4 }, upper);

    // ---- head
    const head = g(upper);
    el('path', { d: `M-17 -810 L-16 ${NECK + 6} L16 ${NECK + 6} L17 -810Z`, fill: C.skinSh }, head);
    // back hair
    el('path', { d: 'M-76 -878 C-94 -936 -64 -996 0 -998 C66 -1000 98 -940 78 -874Z', fill: C.hairSh }, head);
    for (const s of [-1, 1]) {
      el('ellipse', { cx: s * 66, cy: -868, rx: 15, ry: 21, fill: C.skin }, head);
      el('ellipse', { cx: s * 68, cy: -868, rx: 7, ry: 12, fill: C.skinSh }, head);
    }
    // face: long oval, flat shadow on his left, stubble tone on the jaw
    const faceD = 'M-64 -904 C-66 -850 -58 -812 -30 -802 C-14 -797 14 -797 30 -802 C58 -812 66 -850 64 -904 C62 -962 -62 -962 -64 -904Z';
    el('path', { d: faceD, fill: C.skin }, head);
    const cid = uid + '-f';
    el('clipPath', { id: cid }, head).appendChild(el('path', { d: faceD }));
    const fx = g(head, { 'clip-path': `url(#${cid})` });
    el('path', { d: 'M-70 -858 C-62 -838 -44 -834 -24 -840 C-10 -836 10 -836 24 -840 C44 -834 62 -838 70 -858 L70 -790 L-70 -790Z', fill: C.stub, opacity: .75 }, fx);
    el('path', { d: 'M30 -980 C52 -950 58 -880 46 -790 L80 -790 L80 -980Z', fill: C.skinSh, opacity: .55 }, fx);
    const blushL = el('ellipse', { cx: -36, cy: -852, rx: 13, ry: 8, fill: C.cheek }, head);
    const blushR = el('ellipse', { cx: 40, cy: -852, rx: 13, ry: 8, fill: C.cheek }, head);
    // eyes: small whites with dot pupils and heavy lids; brows short and thick
    const eo = { rx: 14, ry: 14, pr: 6.5, skin: C.skin, rim: 0, lidInk: C.hairSh, lidW: 4 };
    const eyeL = makeEye(head, { ...eo, x: -24, y: -884, side: -1 });
    const eyeR = makeEye(head, { ...eo, x: 26, y: -884, side: 1 });
    const browD = 'M-20 4 C-18 -4 -4 -8 10 -7 C18 -6 22 -2 22 4 C14 2 4 2 -6 4 C-12 5 -16 8 -20 8Z';
    const browL = makeBrow(head, { x: -24, y: -908, side: -1, color: C.hair, d: browD });
    const browR = makeBrow(head, { x: 26, y: -908, side: 1, color: C.hair, d: browD });
    // the nose: big, rosy, overlapping the cheeks
    el('ellipse', { cx: 4, cy: -856, rx: 19, ry: 16, fill: C.nose }, head);
    el('ellipse', { cx: -2, cy: -862, rx: 7, ry: 5, fill: C.noseHi }, head);
    const mouth = el('g', { transform: 'translate(2 -822) scale(.72)' }, head);
    // hair: a few big flat lobes, swept to one side, darker underside
    const hair = g(head);
    el('path', { d: 'M-76 -884 C-90 -930 -80 -980 -40 -998 C-20 -1020 30 -1018 52 -1000 C84 -990 96 -950 80 -896 C76 -910 70 -920 62 -926 C52 -914 36 -912 24 -922 C14 -906 -4 -904 -14 -918 C-26 -902 -46 -902 -54 -916 C-62 -902 -70 -894 -76 -884Z', fill: C.hair }, hair);
    el('path', { d: 'M-46 -992 C-70 -1006 -66 -1026 -44 -1020 C-36 -1036 -12 -1034 -10 -1016 C2 -1030 26 -1028 26 -1012 C42 -1020 62 -1008 58 -990Z', fill: C.hair }, hair);
    el('path', { d: 'M76 -940 C96 -936 102 -920 90 -906 C88 -918 82 -928 74 -930Z', fill: C.hair }, hair);
    el('path', { d: 'M-80 -930 C-100 -926 -104 -906 -92 -896 C-90 -910 -84 -920 -78 -922Z', fill: C.hair }, hair);
    el('path', { d: 'M-54 -916 C-60 -930 -40 -950 -24 -946 C-34 -936 -40 -926 -40 -912Z', fill: C.hairSh }, hair);
    el('path', { d: 'M24 -922 C30 -944 56 -950 70 -936 C58 -936 50 -930 40 -918Z', fill: C.hairSh }, hair);
    el('path', { d: 'M-30 -990 C-6 -1004 30 -1000 52 -982', fill: 'none', stroke: C.hairHi, 'stroke-width': 4, 'stroke-linecap': 'round' }, hair);
    el('path', { d: 'M-62 -950 C-56 -972 -40 -984 -22 -988', fill: 'none', stroke: C.hairHi, 'stroke-width': 4, 'stroke-linecap': 'round' }, hair);

    // ---- collar over the neck
    const collar = g(upper);
    el('path', { d: 'M-18 -778 L0 -742 L18 -778Z', fill: C.skinSh }, collar);
    for (const s of [-1, 1]) el('path', { d: `M${s * 22} -782 L${s * 2} -740 L${s * 36} -752 L${s * 42} -776Z`, fill: s < 0 ? C.collar : C.shirtSh }, collar);

    // ---- arms: thin sleeves, simple mitten hands
    function arm(side) {
      const sh = g(upper);
      el('path', { d: 'M-17 -10 C-20 50 -18 110 -15 156 L15 156 C18 110 20 50 17 -10 C10 -20 -10 -20 -17 -10Z', fill: side > 0 ? STS : ST }, sh);
      const elb = g(sh);
      el('path', { d: 'M-15 -6 L-14 132 L14 132 L15 -6Z', fill: side > 0 ? STS : ST }, elb);
      el('rect', { x: -16, y: 120, width: 32, height: 18, fill: side > 0 ? C.shirtSh : C.collar }, elb);
      const hand = g(elb);
      el('path', { d: 'M-13 -4 C-17 20 -14 40 0 44 C14 44 17 22 14 -4Z', fill: C.skin }, hand);
      el('path', { d: `M${-side * 12} 4 C${-side * 24} 14 ${-side * 22} 28 ${-side * 12} 28Z`, fill: C.skin }, hand);
      el('path', { d: `M${side * 4} 0 C${side * 14} 14 ${side * 12} 34 0 42 C14 40 16 20 14 -4Z`, fill: C.skinSh, opacity: .6 }, hand);
      return { sh, el: elb, hand, x: side * 72, y: -752, len1: 150, len2: 132 };
    }
    const armL = arm(-1), armR = arm(1);
    return { upper, head, armL, armR, legL, legR, eyeL, eyeR, browL, browR, mouth, blushL, blushR };
  }

  // Small, dark flat mouths that suit this style (used for rests; visemes come from the engine).
  const LIP = '#5A2A24';
  const rests = {
    flat: () => `<path d="M-14 0 Q0 -1 14 0" fill="none" stroke="${LIP}" stroke-width="5" stroke-linecap="round"/>`,
    frown: () => `<path d="M-14 4 Q0 -5 14 4" fill="none" stroke="${LIP}" stroke-width="5" stroke-linecap="round"/>`,
    smile: () => `<path d="M-18 -2 Q0 14 18 -2" fill="none" stroke="${LIP}" stroke-width="5" stroke-linecap="round"/>`,
    smirk: () => `<path d="M-12 3 Q4 4 18 -6" fill="none" stroke="${LIP}" stroke-width="5" stroke-linecap="round"/>`,
    o: () => `<ellipse rx="8" ry="10" fill="${LIP}"/>`,
    yawn: () => `<ellipse rx="16" ry="22" fill="${LIP}"/><ellipse cy="10" rx="9" ry="7" fill="#C25A50"/>`,
  };

  K.chars.nikhil_flat = {
    name: 'Nikhil (flat style)', build, hip: HIP, neck: NECK, filter: 'url(#k-grain)', rests,
    bg: '#B7A07C', ground: '#9A8463',
    fullBox: '-170 -1060 340 1090', headBox: '-120 -1060 240 300', mouthBox: '-50 -890 100 90',
    rest: { x: 0, y: 0, s: 1, flip: false, lean: 0, head: 0, nod: 0, armL: [5, -4, 0], armR: [-5, 4, 0], legL: [1, -1, 0], legR: [-1, 1, 0], expr: 'deadpan', blink: 0 },
    expressions: {
      deadpan: { lid: 0.5, bL: 2, bR: 2, mouth: 'flat', blush: .8 },
      shocked: { lid: 0, bL: -10, bR: -10, rL: -6, rR: -6, pupil: .8, mouth: 'o', blush: 1 },
      irritated: { lid: 0.55, slant: .5, bL: 4, bR: 2, rL: 14, rR: 10, lookX: .3, mouth: 'frown', blush: .8 },
      smile: { lid: 0.35, low: .3, bL: -3, bR: -4, lookX: .5, mouth: 'smile', blush: 1 },
      tired: { lid: 1, bL: -2, bR: -2, rL: -10, rR: -10, mouth: 'yawn', blush: .9 },
      suspicious: { lid: .55, low: .3, bL: 4, bR: -5, rL: 10, rR: -6, lookX: -.6, mouth: 'smirk', blush: .8 },
      neutral: { lid: .25, mouth: 'flat', blush: .8 },
    },
  };
})();
