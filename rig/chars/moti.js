/* 16 · Moti · the office dog. Lean desi sighthound, fawn coat with a white blaze and chest, tall pointed ears,
   tail curled over the back, red cloth collar. Pose extras: `tail` (wag angle), `ear`, `tongue: 1`. */
(function () {
  const { quadLeg, asArm, quadDef, dark, light, ex } = K.flat;
  const { el, g } = K;
  const FAWN = '#C48A3A', WHITE = '#F4EEE2', NOSE = '#2A1E1A', PINK = '#E59A92';
  const NX = 196, NY = -560, HIP = -400;
  function build(root, api) {
    const { makeEye, makeBrow } = api;
    const P = (p, d, fill, x) => el('path', Object.assign({ d, fill }, x || {}), p);
    const R = g(root);
    const far = c => dark(c, .25);
    const armL = asArm(quadLeg(R, { x: 112, y: -360, l1: 180, l2: 168, w1: 16, w2: 8, color: far(FAWN), paw: far(WHITE) }));
    const legL = quadLeg(R, { x: -104, y: -390, l1: 196, l2: 180, w1: 26, w2: 8, color: far(FAWN), paw: far(WHITE) });
    const upper = g(R);
    // curled tail
    const tail = g(upper);
    P(tail, 'M0 0 C-30 -20 -50 -70 -26 -98 C-4 -122 30 -104 22 -78 C16 -60 0 -62 -4 -74 C4 -78 8 -88 0 -94 C-20 -96 -28 -60 -2 -30 C6 -20 10 -12 8 -4Z', FAWN);
    P(tail, 'M-26 -98 C-12 -114 10 -114 20 -96 C10 -102 -6 -102 -16 -92Z', WHITE);
    // neck and body: deep chest, tucked waist
    P(upper, 'M100 -470 C120 -530 160 -568 206 -580 L232 -530 C214 -500 196 -440 180 -380 L110 -380Z', FAWN);
    const bodyD = 'M-150 -440 C-160 -476 -110 -492 -30 -482 C50 -488 130 -500 168 -470 C196 -446 196 -380 178 -340 C160 -306 120 -300 92 -322 C40 -360 -30 -370 -86 -370 C-126 -372 -150 -400 -150 -440Z';
    P(upper, bodyD, FAWN);
    const cid = 'dgb' + Math.random().toString(36).slice(2, 7);
    el('clipPath', { id: cid }, upper).appendChild(el('path', { d: bodyD }));
    const clip = g(upper, { 'clip-path': `url(#${cid})` });
    P(clip, 'M200 -470 C170 -440 150 -390 130 -330 L200 -300Z', WHITE);
    P(clip, 'M-160 -390 C-80 -380 40 -360 200 -330 L200 -290 L-160 -290Z', '#2a160c', { opacity: .16 });
    P(clip, 'M-140 -470 C-60 -484 60 -490 150 -474 C80 -478 -40 -474 -140 -458Z', '#fff', { opacity: .2 });
    for (const x of [-10, 20, 50]) P(clip, `M${x} -440 C${x + 6} -410 ${x + 10} -390 ${x + 14} -372`, 'none', { stroke: dark(FAWN, .2), 'stroke-width': 3, opacity: .5 });
    // chest blaze up the front of the neck
    P(upper, 'M196 -520 C214 -480 200 -420 180 -380 C170 -420 176 -470 186 -520Z', WHITE);
    // collar
    P(upper, 'M150 -520 C170 -534 210 -544 230 -536 L232 -514 C206 -522 172 -512 152 -498Z', '#B8352E');
    P(upper, 'M150 -508 C140 -490 136 -472 140 -458 L152 -460 C150 -476 156 -490 160 -500Z', '#9A2A24');
    P(upper, 'M160 -506 C160 -486 168 -470 176 -462 L184 -470 C176 -480 172 -494 170 -506Z', '#B8352E');
    // head
    const wrap = g(upper, { transform: `translate(${NX} 0)` });
    const headOuter = g(wrap);
    const head = g(headOuter, { transform: 'translate(0 -580) scale(1.25) translate(0 580)' });
    const earFar = g(head, { transform: 'translate(-4 -628)' });
    P(earFar, 'M-14 0 L2 -66 L22 -4Z', far(FAWN));
    const headD = 'M-38 -616 C-32 -656 20 -662 42 -632 C72 -620 110 -606 124 -590 C130 -576 118 -566 100 -566 C70 -564 40 -562 20 -556 C-12 -550 -42 -578 -38 -616Z';
    P(head, headD, FAWN);
    const hid = cid + 'h';
    el('clipPath', { id: hid }, head).appendChild(el('path', { d: headD }));
    const hc = g(head, { 'clip-path': `url(#${hid})` });
    P(hc, 'M2 -660 C26 -640 60 -620 130 -598 L130 -586 C70 -600 30 -620 -6 -646Z', WHITE);
    P(hc, 'M70 -580 C90 -578 110 -574 130 -576 L130 -560 L60 -560Z', WHITE);
    P(hc, 'M-40 -580 C0 -560 60 -556 130 -566 L130 -540 L-40 -540Z', '#2a160c', { opacity: .16 });
    el('ellipse', { cx: -10, cy: -600, rx: 22, ry: 20, fill: dark(FAWN, .08) }, hc);
    const blushL = el('ellipse', { cx: 0, cy: 0, rx: 1, ry: 1, fill: 'none' }, head);
    const blushR = el('ellipse', { cx: 30, cy: -590, rx: 11, ry: 6, fill: PINK }, head);
    const farEyes = g(head, { style: 'display:none' });
    const eyeL = makeEye(farEyes, { x: 0, y: 0, rx: 9, ry: 9, pr: 4, skin: FAWN, side: -1, rim: 0 });
    const eyeR = makeEye(head, { x: 30, y: -616, rx: 10, ry: 10, pr: 6, skin: FAWN, side: 1, rim: 0, lidInk: '#3a2414', lidW: 3.5 });
    const browD = 'M-12 3 C-10 -3 0 -5 8 -4 C12 -3 14 0 14 3 C8 1 2 1 -4 2 C-8 3 -10 4 -12 4Z';
    const browL = makeBrow(farEyes, { x: 0, y: 0, side: -1, color: dark(FAWN, .3), d: browD });
    const browR = makeBrow(head, { x: 28, y: -634, side: 1, color: dark(FAWN, .35), d: browD });
    el('ellipse', { cx: 122, cy: -588, rx: 10, ry: 8, fill: NOSE }, head);
    el('ellipse', { cx: 119, cy: -591, rx: 3, ry: 2, fill: '#fff', opacity: .4 }, head);
    const mouth = g(head, { transform: 'translate(96 -566) scale(.4)' });
    const tongue = P(head, 'M84 -566 C84 -548 92 -538 100 -540 C106 -542 106 -556 104 -566Z', '#D86A6A');
    const earNear = g(head, { transform: 'translate(-14 -626)' });
    P(earNear, 'M-16 2 L0 -70 L24 -2Z', FAWN);
    P(earNear, 'M-6 -4 L2 -50 L14 -4Z', PINK);
    const armR = asArm(quadLeg(R, { x: 136, y: -360, l1: 180, l2: 168, w1: 17, w2: 8, color: FAWN, sock: WHITE, paw: WHITE }));
    const legR = quadLeg(R, { x: -122, y: -390, l1: 196, l2: 180, w1: 28, w2: 8, color: FAWN, paw: WHITE });
    const thigh = P(R, 'M-160 -430 C-170 -370 -150 -320 -100 -310 C-80 -350 -90 -410 -120 -440Z', FAWN);
    const extra = (p, e) => {
      tail.setAttribute('transform', `translate(-146 -446) rotate(${(p.tail || 0) + (e.rR < -8 ? 40 : 0)})`);
      const ear = Math.max(-40, Math.min(10, (e.rR || 0) * 2.2)) + (p.ear || 0);
      earNear.setAttribute('transform', `translate(-14 -626) rotate(${ear})`);
      earFar.setAttribute('transform', `translate(-4 -628) rotate(${ear})`);
      tongue.style.display = p.tongue ? '' : 'none';
      thigh.setAttribute('transform', upper.getAttribute('transform') || '');
      headOuter.setAttribute('transform', `translate(0 ${NY}) rotate(${p.head || 0}) translate(0 ${-NY + (p.nod || 0)})`);
    };
    return { upper, head: g(wrap), armL, armR, legL, legR, eyeL, eyeR, browL, browR, mouth, blushL, blushR, extra };
  }
  K.chars.moti = quadDef({
    name: 'Moti (the office dog)', build, hip: HIP, neck: NY, bg: '#A8B4B0',
    fullBox: '-250 -800 640 830', headBox: '90 -760 290 345', mouthBox: '270 -600 90 85',
    rests: {
      pant: () => `<path d="M-18 -4 Q0 22 18 -4Z" fill="#5A2A24"/>`,
      growl: () => `<path d="M-18 -4 Q0 4 18 -4 L16 6 Q0 12 -16 6Z" fill="#5A2A24"/><path d="M-14 -3 L-10 3 L-6 -2 L-2 3 L2 -2 L6 3 L10 -2 L14 -3Z" fill="#fff"/>`,
    },
    rest: { x: 0, y: 0, s: 1, flip: false, lean: 0, head: 0, nod: 0, armL: [2, -2, 0], armR: [-4, 2, 0], legL: [-10, 16, 0], legR: [-16, 22, 0], expr: 'alert', tail: 0, ear: 0, tongue: 0 },
    sheetFull: { tongue: 1, expr: 'happy' }, sheetPoses: { happy: { tongue: 1 } },
    sheetExpr: ['alert', 'happy', 'sad', 'suspicious', 'startled', 'sleepy'],
    expressions: {
      neutral: { lid: .25, mouth: 'flat' },
      alert: ex('neutral', { lid: .1, lookX: .5, bL: -4, bR: -4 }),
      happy: ex('smile', { mouth: 'pant', lid: .35 }),
      sad: ex('sad', { mouth: 'flat' }),
      suspicious: ex('suspicious', { mouth: 'growl' }),
      startled: ex('startled', { mouth: 'o' }),
      sleepy: ex('dozing'),
    },
  });
})();
