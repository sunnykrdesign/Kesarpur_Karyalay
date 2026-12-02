/* 01 · Nikhil · Sachiv ji, flat-vector style.
   Solid shapes, no outlines, one shadow tone per colour (light from the upper left), dot eyes,
   big rosy nose, drooping shoulders, long thin legs, fine grain. Same rig interface as chars/nikhil.js. */
(function () {
  const C = {
    skin: '#E6A07A', skinSh: '#CC8466', stub: '#C98B74', nose: '#D9765C', noseHi: '#EB9A7C', cheek: '#E68A72',
    hair: '#2B2421', hairSh: '#1B1614', hairHi: '#433833',
    shirt: '#7B8350', shirtSh: '#636A3E', shirtDk: '#545A34', stripe: '#5A6139', collar: '#8C945E',
    pants: '#3D3C47', pantsSh: '#2E2D37', pantsHi: '#4A4955', belt: '#262220', buckle: '#C2AE7C',
    sandal: '#2B2421', sole: '#5B4A3E', white: '#F1EADB', pen: '#2E4A7A',
  };
  const HIP = -480, NECK = -772;

  function build(root, { el, g, makeEye, makeBrow }) {
    const uid = 'nf' + Math.random().toString(36).slice(2, 7);
    el('defs', {}, root).innerHTML = `
      <pattern id="${uid}-st" width="15" height="40" patternUnits="userSpaceOnUse">
        <rect width="15" height="40" fill="${C.shirt}"/><rect width="2.6" height="40" fill="${C.stripe}" opacity=".5"/></pattern>
      <pattern id="${uid}-sts" width="15" height="40" patternUnits="userSpaceOnUse">
        <rect width="15" height="40" fill="${C.shirtSh}"/><rect width="2.6" height="40" fill="${C.shirtDk}" opacity=".7"/></pattern>`;
    const ST = `url(#${uid}-st)`, STS = `url(#${uid}-sts)`;
    const P = (d, fill, parent, extra) => el('path', Object.assign({ d, fill }, extra || {}), parent);

    // ---------------------------------------------------------------- legs
    function leg(side) {
      const hip = g(root);
      P('M-25 -12 L25 -12 L22 240 L-21 240Z', C.pants, hip);
      P(`M${side * 8} -12 L${side * 25} -12 L${side * 22} 240 L${side * 9} 240Z`, C.pantsSh, hip);
      P(`M${-side * 4} 0 L${-side * 2} 230`, 'none', hip, { stroke: C.pantsHi, 'stroke-width': 2.5 });          // crease
      P(`M-21 196 Q${side * 4} 210 22 200 L22 214 Q${side * 2} 220 -21 210Z`, C.pantsSh, hip);                   // knee fold
      const knee = g(hip);
      P('M-21 -8 L22 -8 L24 222 L-23 222Z', C.pants, knee);
      P(`M${side * 9} -8 L${side * 22} -8 L${side * 24} 222 L${side * 10} 222Z`, C.pantsSh, knee);
      P(`M${-side * 2} 0 L${-side * 3} 210`, 'none', knee, { stroke: C.pantsHi, 'stroke-width': 2.5 });
      P('M-24 206 L25 206 L26 222 L-25 222Z', C.pantsSh, knee);                                                  // hem
      const foot = g(knee);
      P(`M${-side * 26} 22 L${side * 50} 22 C${side * 56} 22 ${side * 56} 32 ${side * 48} 32 L${-side * 26} 32Z`, C.sole, foot);
      P(`M-18 2 L18 2 C${side * 36 + 10} 4 ${side * 48} 12 ${side * 46} 22 L${-side * 22} 22 C-22 14 -20 6 -18 2Z`, C.skin, foot);
      P(`M${side * 10} 8 C${side * 26} 6 ${side * 40} 12 ${side * 46} 22 L${side * 22} 22Z`, C.skinSh, foot);
      P(`M-14 10 Q${side * 12} -2 ${side * 30} 12`, 'none', foot, { stroke: C.sandal, 'stroke-width': 8, 'stroke-linecap': 'round' });
      return { hip, knee, foot, x: side * 30, y: HIP + 12, len1: 236, len2: 214 };
    }
    const legL = leg(-1), legR = leg(1);
    // trouser seat with belt loops, rides with the hips
    P(`M-80 ${HIP - 6} L80 ${HIP - 6} L74 ${HIP + 40} Q0 ${HIP + 58} -74 ${HIP + 40}Z`, C.pants, root);
    P(`M28 ${HIP - 6} L80 ${HIP - 6} L74 ${HIP + 40} Q50 ${HIP + 52} 28 ${HIP + 52}Z`, C.pantsSh, root);
    P(`M0 ${HIP + 8} L0 ${HIP + 56}`, 'none', root, { stroke: C.pantsSh, 'stroke-width': 3 });

    // ---------------------------------------------------------------- upper body
    const upper = g(root);
    // drooping shoulders, slim chest, shirt tucked with a little blousing over the belt
    const torso = `M-40 -778 C-62 -772 -80 -758 -86 -732 C-92 -690 -90 -620 -86 -560 C-84 -520 -86 -500 -84 ${HIP} L84 ${HIP} C86 -500 84 -520 86 -560 C90 -620 92 -690 86 -732 C80 -758 62 -772 40 -778Z`;
    P(torso, ST, upper);
    P(`M30 -780 C64 -772 84 -752 86 -730 C92 -690 90 -620 86 -560 C84 -520 86 -500 84 ${HIP} L46 ${HIP} C58 -560 60 -690 30 -780Z`, STS, upper);
    P(`M-86 ${HIP - 30} C-40 ${HIP - 14} 40 ${HIP - 14} 86 ${HIP - 30} L84 ${HIP} L-84 ${HIP}Z`, C.shirtSh, upper, { opacity: .7 });  // blousing
    for (const [x, w] of [[-52, 12], [-14, 10], [24, 12], [60, 10]]) P(`M${x - w} ${HIP} L${x} ${HIP - 26} L${x + w} ${HIP}Z`, C.shirtDk, upper, { opacity: .55 });  // tuck folds
    P('M-86 -640 C-74 -630 -70 -612 -74 -596 C-80 -610 -84 -624 -86 -640Z', C.shirtSh, upper);              // underarm fold
    P('M-5 -744 L7 -744 L7 ' + HIP + ' L-5 ' + HIP + 'Z', C.shirtSh, upper, { opacity: .6 });                 // placket
    for (const y of [-716, -668, -620, -572, -524]) el('circle', { cx: 1, cy: y, r: 4, fill: C.white }, upper);
    P('M18 -700 L58 -700 L56 -654 C46 -648 30 -648 20 -654Z', C.shirtSh, upper);                             // pocket
    P('M18 -700 L58 -700 L57 -688 L19 -688Z', C.shirtDk, upper, { opacity: .7 });
    el('rect', { x: 30, y: -720, width: 5, height: 28, rx: 2, fill: C.pen }, upper);
    el('rect', { x: 30, y: -722, width: 5, height: 6, rx: 1, fill: '#C9C2B4' }, upper);
    // belt
    el('rect', { x: -86, y: HIP - 12, width: 172, height: 18, fill: C.belt }, upper);
    for (const x of [-56, 52]) el('rect', { x, y: HIP - 14, width: 7, height: 22, fill: C.pants }, upper);
    el('rect', { x: -11, y: HIP - 14, width: 22, height: 22, rx: 2, fill: 'none', stroke: C.buckle, 'stroke-width': 4 }, upper);

    // ---------------------------------------------------------------- head
    const head = g(upper);
    P(`M-15 -812 L-14 ${NECK + 6} L14 ${NECK + 6} L15 -812Z`, C.skin, head);
    P(`M-15 -812 L15 -812 L15 -792 Q0 -784 -15 -792Z`, C.skinSh, head);                                       // shadow under jaw
    // hair behind the head
    P('M-80 -876 C-98 -930 -74 -998 0 -1000 C74 -1002 100 -936 82 -872Z', C.hairSh, head);
    // ears
    for (const s of [-1, 1]) {
      P(`M${s * 56} -888 C${s * 80} -896 ${s * 82} -852 ${s * 62} -846Z`, C.skin, head);
      P(`M${s * 60} -880 C${s * 72} -882 ${s * 74} -860 ${s * 62} -856Z`, C.skinSh, head);
    }
    // face: egg shape, wider at the jaw
    const faceD = 'M-60 -910 C-64 -864 -62 -824 -44 -806 C-28 -792 28 -792 44 -806 C62 -824 64 -864 60 -910 C58 -964 -58 -964 -60 -910Z';
    P(faceD, C.skin, head);
    const cid = uid + '-f';
    el('clipPath', { id: cid }, head).appendChild(el('path', { d: faceD }));
    const fx = g(head, { 'clip-path': `url(#${cid})` });
    P('M-70 -852 C-56 -826 -38 -828 -22 -836 C-10 -830 12 -830 24 -836 C40 -828 58 -826 70 -852 L70 -780 L-70 -780Z', C.stub, fx);  // stubble
    P('M-16 -832 C-6 -838 8 -838 18 -832 L18 -826 C8 -830 -6 -830 -16 -826Z', C.skinSh, fx, { opacity: .5 });             // upper-lip shadow
    P('M30 -970 C50 -930 54 -860 40 -790 L80 -790 L80 -970Z', C.skinSh, fx, { opacity: .6 });                              // turned side
    P('M-70 -934 C-50 -916 -20 -914 4 -920 C20 -922 40 -918 70 -930 L70 -970 L-70 -970Z', C.skinSh, fx, { opacity: .55 }); // under the fringe
    const blushL = el('ellipse', { cx: -36, cy: -852, rx: 13, ry: 8, fill: C.cheek }, head);
    const blushR = el('ellipse', { cx: 38, cy: -852, rx: 12, ry: 8, fill: C.cheek }, head);
    const eo = { rx: 14.5, ry: 14.5, pr: 6.5, skin: C.skin, rim: 0, lidInk: C.hairSh, lidW: 4 };
    const eyeL = makeEye(head, { ...eo, x: -23, y: -882, side: -1 });
    const eyeR = makeEye(head, { ...eo, x: 25, y: -882, side: 1 });
    const browD = 'M-21 4 C-19 -5 -4 -9 10 -8 C18 -7 23 -3 23 4 C14 1 4 1 -6 3 C-12 5 -17 8 -21 8Z';
    const browL = makeBrow(head, { x: -23, y: -907, side: -1, color: C.hair, d: browD });
    const browR = makeBrow(head, { x: 25, y: -907, side: 1, color: C.hair, d: browD });
    // nose: big and rosy, sits low and overlaps the cheeks
    el('ellipse', { cx: 4, cy: -851, rx: 18, ry: 15, fill: C.nose }, head);
    P('M14 -862 C22 -856 22 -844 12 -838 C18 -846 18 -854 14 -862Z', C.skinSh, head, { opacity: .5 });
    el('ellipse', { cx: -2, cy: -858, rx: 6.5, ry: 4.5, fill: C.noseHi }, head);
    const mouth = el('g', { transform: 'translate(2 -818) scale(.72)' }, head);
    // hair: a tousled mop of big flat lobes, fringe swept to his right, highlight on the lit side
    const hair = g(head);
    P('M-80 -880 C-94 -912 -92 -952 -72 -976 C-64 -1000 -38 -1010 -18 -1002 C-4 -1018 24 -1018 36 -1004 C58 -1010 82 -992 84 -968 C100 -952 98 -916 84 -886 C80 -900 74 -912 64 -920 C52 -932 34 -940 16 -940 C-10 -942 -36 -938 -54 -928 C-66 -918 -74 -900 -80 -880Z', C.hair, hair);
    P('M-40 -1004 C-50 -1024 -30 -1032 -20 -1014 C-14 -1030 6 -1030 8 -1012Z', C.hair, hair);                                      // crown flicks
    P('M18 -1010 C22 -1028 44 -1030 46 -1004Z', C.hair, hair);
    P('M-84 -940 C-104 -938 -110 -912 -96 -898 C-94 -914 -88 -926 -80 -930Z', C.hair, hair);                                              // side flicks
    P('M86 -948 C106 -942 110 -918 96 -906 C94 -920 90 -932 82 -936Z', C.hair, hair);
    // fringe locks falling over the forehead
    P('M36 -996 C6 -976 -26 -956 -50 -914 C-30 -930 -8 -940 12 -944 C28 -960 36 -976 36 -996Z', C.hair, hair);
    P('M58 -982 C48 -952 36 -936 16 -914 C40 -924 58 -938 66 -962Z', C.hair, hair);
    P('M-38 -984 C-56 -964 -64 -944 -66 -918 C-54 -934 -44 -948 -28 -960Z', C.hair, hair);
    // depth: darker underside of the locks, lighter lit crown
    P('M-50 -914 C-30 -930 -8 -940 12 -944 C0 -936 -20 -928 -50 -914Z', C.hairSh, hair);
    P('M16 -914 C40 -924 58 -938 66 -962 C62 -944 48 -928 16 -914Z', C.hairSh, hair);
    P('M-64 -966 C-54 -990 -28 -1002 -6 -996 C-28 -990 -46 -980 -56 -960Z', C.hairHi, hair);
    P('M14 -1000 C30 -1004 50 -996 60 -982 C48 -990 32 -994 14 -1000Z', C.hairHi, hair);
    P('M-8 -982 C10 -986 24 -982 30 -972 C16 -976 4 -976 -8 -982Z', C.hairHi, hair);

    // ---------------------------------------------------------------- collar over the neck
    const collar = g(upper);
    P('M-17 -782 L0 -744 L17 -782Z', C.skinSh, collar);
    P('M-22 -786 L-2 -742 L-34 -752 L-44 -780Z', C.collar, collar);
    P('M22 -786 L2 -742 L34 -752 L44 -780Z', C.shirtSh, collar);

    // ---------------------------------------------------------------- arms
    function arm(side) {
      const lit = side < 0, fill = lit ? ST : STS;
      const sh = g(upper);
      P('M-18 -12 C-22 50 -20 110 -16 160 L16 160 C20 110 22 50 18 -12 C10 -24 -10 -24 -18 -12Z', fill, sh);
      P(`M${side * 4} -16 C${side * 20} -8 ${side * 22} 100 ${side * 16} 160 L${side * 6} 160Z`, lit ? C.shirtSh : C.shirtDk, sh, { opacity: .55 });
      const elb = g(sh);
      P('M-16 -8 L-15 134 L15 134 L16 -8Z', fill, elb);
      P(`M-16 -6 Q0 6 16 -6 L16 6 Q0 14 -16 6Z`, lit ? C.shirtSh : C.shirtDk, elb, { opacity: .6 });                   // elbow crease
      el('rect', { x: -17, y: 120, width: 34, height: 20, rx: 3, fill: lit ? C.collar : C.shirtSh }, elb);
      el('circle', { cx: -side * 9, cy: 131, r: 3, fill: C.white }, elb);
      const hand = g(elb);
      P('M-14 -4 C-19 22 -16 44 0 48 C16 48 19 24 15 -4Z', C.skin, hand);
      P(`M${-side * 13} 4 C${-side * 27} 14 ${-side * 25} 30 ${-side * 13} 31Z`, C.skin, hand);                       // thumb
      P(`M${side * 4} 0 C${side * 15} 14 ${side * 13} 36 0 46 C15 44 18 22 15 -4Z`, C.skinSh, hand, { opacity: .65 });
      return { sh, el: elb, hand, x: side * 74, y: -746, len1: 154, len2: 134 };
    }
    const armL = arm(-1), armR = arm(1);
    return { upper, head, armL, armR, legL, legR, eyeL, eyeR, browL, browR, mouth, blushL, blushR };
  }

  // Small, dark flat mouths that suit this style.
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
    fullBox: '-170 -1070 340 1100', headBox: '-125 -1065 250 300', mouthBox: '-50 -890 100 90',
    rest: { x: 0, y: 0, s: 1, flip: false, lean: -1, head: 3, nod: 0, armL: [5, -5, 0], armR: [-4, 6, 0], legL: [1, -1, 0], legR: [-2, 2, 0], expr: 'deadpan', blink: 0 },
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
