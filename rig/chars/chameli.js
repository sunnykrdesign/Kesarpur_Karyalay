/* 15 · Chameli · the goat who eats government forms. Black-and-white patched coat, brown eye patch, floppy ears,
   small swept-back horns, wispy beard, red-and-yellow collar with a brass bell.
   Pose extras: `paper: 1` shows a half-eaten form in her mouth, `tail` and `ear` add angle. */
(function () {
  const { quadLeg, asArm, quadDef, dark, light, ex } = K.flat;
  const { el, g } = K;
  const WHITE = '#F2EEE6', BLACK = '#262222', BROWN = '#8A5A3A', HORN = '#A39684', PINK = '#E7A9A0';
  const NX = 190, NY = -520, HIP = -350;
  function build(root, api) {
    const { makeEye, makeBrow } = api;
    const P = (p, d, fill, x) => el('path', Object.assign({ d, fill }, x || {}), p);
    const R = g(root);
    const far = c => dark(c, .22);
    // far legs (behind the body)
    const armL = asArm(quadLeg(R, { x: 92, y: -300, l1: 150, l2: 140, w1: 17, w2: 9, color: far(WHITE), hoof: '#3a302a' }));
    const legL = quadLeg(R, { x: -112, y: -320, l1: 160, l2: 152, w1: 24, w2: 9, color: far(BLACK), hoof: '#1a1414' });
    const upper = g(R);
    // tail
    const tail = g(upper);
    P(tail, 'M0 0 C-14 -10 -22 -34 -12 -46 C-2 -40 6 -20 8 -4Z', BLACK);
    // neck and body
    P(upper, 'M96 -452 C116 -500 150 -540 196 -556 L232 -500 C206 -470 194 -410 166 -330 L120 -330Z', WHITE);
    const bodyD = 'M-180 -400 C-192 -450 -120 -472 -40 -462 C40 -470 120 -478 162 -436 C192 -404 184 -330 152 -292 C100 -254 -100 -254 -160 -290 C-196 -320 -192 -370 -180 -400Z';
    P(upper, bodyD, WHITE);
    const cid = 'gtb' + Math.random().toString(36).slice(2, 7);
    el('clipPath', { id: cid }, upper).appendChild(el('path', { d: bodyD }));
    const clip = g(upper, { 'clip-path': `url(#${cid})` });
    P(clip, 'M-90 -480 C-40 -470 30 -478 60 -440 C80 -400 50 -350 0 -350 C-40 -350 -70 -380 -100 -400 C-120 -420 -120 -470 -90 -480Z', BLACK);
    P(clip, 'M-200 -420 C-170 -440 -140 -420 -130 -380 C-120 -330 -150 -280 -200 -280Z', BLACK);
    P(clip, 'M-200 -296 C-100 -280 80 -280 200 -320 L200 -240 L-200 -240Z', '#2a160c', { opacity: .16 });
    P(clip, 'M-150 -460 C-60 -470 60 -476 140 -450 C80 -456 -40 -452 -150 -440Z', '#fff', { opacity: .25 });
    // collar and bell
    P(upper, 'M120 -472 C140 -486 178 -496 206 -490 L210 -470 C180 -476 146 -468 126 -452Z', '#B8352E');
    P(upper, 'M124 -464 C146 -476 180 -484 208 -480 L209 -476 C180 -480 148 -470 125 -458Z', '#E8B93A');
    P(upper, 'M160 -464 L170 -464 L174 -444 L156 -444Z', '#8C6A2E');
    el('circle', { cx: 165, cy: -436, r: 11, fill: '#C9A44A' }, upper);
    el('circle', { cx: 161, cy: -440, r: 3.5, fill: '#F1DB98' }, upper);
    // head
    const wrap = g(upper, { transform: `translate(${NX} 0)` });
    const headOuter = g(wrap);
    const head = g(headOuter, { transform: 'translate(0 -540) scale(1.3) translate(0 540)' });
    const earFar = g(head, { transform: 'translate(-2 -592)' });
    P(earFar, 'M0 0 C-24 -10 -56 4 -70 40 C-66 52 -52 48 -46 36 C-36 18 -20 8 0 6Z', far(BLACK));
    const hornFar = P(head, 'M2 -630 C-2 -656 -22 -672 -38 -670 C-28 -662 -16 -648 -12 -628Z', far(HORN));
    P(head, 'M-10 -630 C-16 -656 -34 -670 -50 -666 C-40 -658 -28 -646 -24 -626Z', HORN);
    const headD = 'M-34 -600 C-26 -642 36 -650 54 -606 C68 -584 104 -566 108 -540 C110 -518 92 -508 72 -510 C50 -512 30 -516 14 -520 C-16 -528 -42 -560 -34 -600Z';
    P(head, headD, WHITE);
    const hid = cid + 'h';
    el('clipPath', { id: hid }, head).appendChild(el('path', { d: headD }));
    const hc = g(head, { 'clip-path': `url(#${hid})` });
    P(hc, 'M-40 -660 C0 -650 30 -640 56 -620 C40 -600 30 -596 10 -600 C-10 -610 -30 -616 -44 -612Z', BLACK);
    el('ellipse', { cx: 26, cy: -588, rx: 22, ry: 18, fill: BROWN }, hc);
    P(hc, 'M60 -560 C80 -560 110 -556 112 -540 L112 -500 L60 -500Z', light(PINK, .3));
    P(hc, 'M-40 -540 C0 -520 60 -510 120 -520 L120 -490 L-40 -490Z', '#2a160c', { opacity: .14 });
    // beard
    for (const [x, l, c] of [[46, 34, '#CFC8BA'], [54, 42, '#DCD6CA'], [62, 30, '#CFC8BA']]) P(head, `M${x - 6} -512 C${x - 4} ${-504 + l * .4} ${x - 8} ${-512 + l * .8} ${x - 12} ${-512 + l} C${x - 2} ${-512 + l * .7} ${x + 4} ${-512 + l * .3} ${x + 5} -512Z`, c);
    const blushL = el('ellipse', { cx: 0, cy: 0, rx: 1, ry: 1, fill: 'none' }, head);
    const blushR = el('ellipse', { cx: 40, cy: -562, rx: 12, ry: 7, fill: PINK }, head);
    const farEyes = g(head, { style: 'display:none' });
    const eyeL = makeEye(farEyes, { x: 0, y: 0, rx: 9, ry: 9, pr: 4, skin: BROWN, side: -1, rim: 0 });
    const eyeR = makeEye(head, { x: 28, y: -590, rx: 11, ry: 10, pr: 5, skin: BROWN, side: 1, rim: 0, lidInk: '#1B1614', lidW: 3.5 });
    const browD = 'M-12 3 C-10 -3 0 -5 8 -4 C12 -3 14 0 14 3 C8 1 2 1 -4 2 C-8 3 -10 4 -12 4Z';
    const browL = makeBrow(farEyes, { x: 0, y: 0, side: -1, color: BLACK, d: browD });
    const browR = makeBrow(head, { x: 28, y: -608, side: 1, color: '#3a2a22', d: browD });
    el('ellipse', { cx: 100, cy: -542, rx: 6, ry: 4, fill: '#3a2a26', transform: 'rotate(30 100 -542)' }, head);
    const mouth = g(head, { transform: 'translate(84 -518) scale(.42)' });
    const paper = g(head, { transform: 'translate(84 -516) rotate(14) scale(.75)' });
    P(paper, 'M0 -10 L58 -18 L64 30 L46 26 L40 36 L30 26 L18 34 L8 22 L4 30Z', '#F4EEDC');
    for (let i = 0; i < 3; i++) P(paper, `M10 ${-4 + i * 9} L52 ${-10 + i * 9}`, 'none', { stroke: '#9a9484', 'stroke-width': 2.5 });
    el('rect', { x: 34, y: -16, width: 18, height: 8, fill: '#B8463F', opacity: .8 }, paper);
    const earNear = g(head, { transform: 'translate(-8 -588)' });
    P(earNear, 'M0 0 C-24 -10 -58 4 -74 42 C-70 54 -56 50 -50 38 C-38 18 -20 10 2 8Z', BLACK);
    P(earNear, 'M-8 4 C-26 0 -46 14 -58 36 C-48 24 -30 12 -8 10Z', '#4a3c38');
    // near legs
    const armR = asArm(quadLeg(R, { x: 118, y: -300, l1: 150, l2: 140, w1: 18, w2: 9, color: WHITE, hoof: '#3a302a' }));
    const legR = quadLeg(R, { x: -132, y: -320, l1: 160, l2: 152, w1: 26, w2: 9, color: WHITE, sock: BLACK, hoof: '#1a1414' });
    // flank over the near hind leg top
    P(R, 'M-186 -360 C-176 -300 -150 -270 -110 -266 C-90 -300 -100 -350 -130 -380Z', WHITE);
    P(R, 'M-186 -360 C-182 -330 -170 -300 -150 -284 C-160 -320 -160 -350 -170 -372Z', BLACK);
    void hornFar;
    // the near flank is part of the body: keep it leaning with the upper body
    const flank = R.lastChild, flank2 = flank.previousSibling;
    const extra = (p, e) => {
      tail.setAttribute('transform', `translate(-182 -420) rotate(${(p.tail || 0) + (e.wr ? -18 : 0)})`);
      const droop = Math.max(-20, Math.min(30, -(e.rR || 0) * 1.2)) + (p.ear || 0);
      earNear.setAttribute('transform', `translate(-8 -588) rotate(${droop})`);
      earFar.setAttribute('transform', `translate(-2 -592) rotate(${droop})`);
      paper.style.display = p.paper ? '' : 'none';
      const t = upper.getAttribute('transform') || '';
      flank.setAttribute('transform', t); flank2.setAttribute('transform', t);
      headOuter.setAttribute('transform', `translate(0 ${NY}) rotate(${p.head || 0}) translate(0 ${-NY + (p.nod || 0)})`);
    };
    return { upper, head: g(wrap), armL, armR, legL, legR, eyeL, eyeR, browL, browR, mouth, blushL, blushR, extra };
  }
  K.chars.chameli = quadDef({
    name: 'Chameli (the goat)', build, hip: HIP, neck: NY, bg: '#B5B48C',
    fullBox: '-260 -780 660 820', headBox: '70 -750 290 345', mouthBox: '255 -556 90 85',
    rests: {
      chew: () => `<path d="M-14 0 Q-6 6 0 0 Q6 6 14 0" fill="none" stroke="#5A2A24" stroke-width="5" stroke-linecap="round"/>`,
      bleat: () => `<ellipse rx="14" ry="18" fill="#5A2A24"/><ellipse cy="8" rx="8" ry="6" fill="#C25A50"/>`,
    },
    rest: { x: 0, y: 0, s: 1, flip: false, lean: 0, head: 0, nod: 0, armL: [4, -4, 0], armR: [-6, 4, 0], legL: [6, -4, 0], legR: [-4, 6, 0], expr: 'chewing', tail: 0, ear: 0, paper: 0 },
    sheetFull: { paper: 1 }, sheetPoses: { chewing: { paper: 1 }, smug: { paper: 1 } },
    sheetExpr: ['chewing', 'curious', 'guilty', 'startled', 'smug', 'sleepy'],
    expressions: {
      neutral: { lid: .3, mouth: 'flat' },
      chewing: ex('bored', { lid: .55, mouth: 'chew', lookX: .2 }),
      curious: ex('thinking', { mouth: 'flat', lookX: .6, lookY: 0 }),
      guilty: ex('worried', { lookY: .5, lookX: -.5, mouth: 'chew' }),
      startled: ex('startled', { mouth: 'bleat' }),
      smug: ex('proud', { mouth: 'chew', lookX: .5 }),
      sleepy: ex('dozing'),
    },
  });
})();
