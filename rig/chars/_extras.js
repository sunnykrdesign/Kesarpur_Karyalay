/* Shared accessory drawers for the flat cast (gamchha, chains, bags, drapes). Used as draw hooks. */
(function () {
  const F = K.flat;
  F.acc = {
    // checked gamchha over both shoulders, ends hanging down the chest
    gamchha(c1, c2, one) {
      return (p, k) => {
        const id = k.uid + 'gm', fill = k.pattern(k.defs, id, { color: c1, pattern: 'bigcheck', pat2: c2, patSize: 18 });
        const S = k.B.S;
        k.P(p, `M${-S * .9} -742 C${-S * .7} -790 ${S * .7} -790 ${S * .9} -742 L${S * .6} -744 C${S * .4} -770 ${-S * .4} -770 ${-S * .6} -744Z`, fill);
        if (!one) k.P(p, `M${-S * .62} -748 L${-S * .32} -748 L${-S * .36} -560 L${-S * .66} -566Z`, fill);
        k.P(p, `M${S * .32} -748 L${S * .62} -748 L${S * .66} -566 L${S * .36} -560Z`, fill);
        k.shadow(p, `M${S * .5} -748 L${S * .62} -748 L${S * .66} -566 L${S * .52} -563Z`, .2);
        for (const x of one ? [1] : [-1, 1]) for (let i = -2; i <= 2; i++) k.P(p, `M${x * S * .5 + i * 5} ${x > 0 ? -560 : -564} l0 14`, 'none', { stroke: c1, 'stroke-width': 3 });
      };
    },
    // single gamchha slung over one shoulder (falls front and back)
    chain(color, len, pendant) {
      return (p, k) => {
        k.P(p, `M-22 -780 Q0 ${-780 + len} 22 -780`, 'none', { stroke: color, 'stroke-width': 4.5 });
        if (pendant) k.el('circle', { cx: 0, cy: -780 + len / 2 + 2, r: 7, fill: pendant }, p);
      };
    },
    beads(color, len) {
      return (p, k) => { for (let i = 0; i <= 12; i++) { const t = i / 12, x = -24 + 48 * t, y = -780 + len * 4 * t * (1 - t) * .5 * 2; k.el('circle', { cx: x, cy: y, r: 3.6, fill: color }, p); } };
    },
    // strap across the chest from right shoulder to left hip and a bag at the hip
    satchel(strap, bag, flap) {
      return (p, k) => {
        const S = k.B.S, W = k.B.W;
        k.P(p, `M${S * .55} -770 L${S * .78} -760 L${-W * .7} -520 L${-W * .95} -536Z`, strap);
        k.P(p, `M${-W - 40} -560 L${-W + 36} -560 L${-W + 32} -450 L${-W - 36} -450Z`, bag);
        k.P(p, `M${-W - 42} -566 L${-W + 38} -566 L${-W + 36} -520 Q${-W} -510 ${-W - 40} -520Z`, flap || k.dark(bag, .2));
        k.el('rect', { x: -W - 6, y: -530, width: 10, height: 14, rx: 2, fill: '#C9A44A' }, p);
      };
    },
    // saree pallu falling from the left shoulder diagonally across the chest
    pallu(color, border, pat) {
      return (p, k) => {
        const S = k.B.S, W = k.B.W;
        const fill = pat ? k.pattern(k.defs, k.uid + 'pl', Object.assign({ color }, pat)) : color;
        const d = `M${-S - 4} -742 C${-S * .7} -786 ${-S * .2} -784 ${-S * .05} -772 L${W + 6} -590 L${W + 10} -540 L${W - 30} -520 Z`;
        k.P(p, d, fill);
        k.shadow(p, `M${W - 30} -560 L${W + 10} -540 L${W - 30} -520Z`, .2);
        k.P(p, `M${-S * .05} -772 L${W + 6} -590`, 'none', { stroke: border, 'stroke-width': 7 });
        for (const x of [-20, 10, 40]) k.shadow(p, `M${x - 30} -740 L${x - 24} -740 L${x + 40} -600 L${x + 34} -600Z`, .1);
      };
    },
    all(...fns) { return (p, k) => fns.forEach(f => f && f(p, k)); },
  };
})();

/* Side-view quadruped helpers (Chameli the goat, Moti the dog). Front legs map to armL/armR and hind legs to
   legL/legR (L = far side, R = near side), so the same [hip, knee, foot] pose arrays drive them.
   The head turns about the neck joint; ears follow the brows (worried = droop), and pose keys `tail` and `ear`
   add extra angle. */
(function () {
  const { el, g } = K;
  const F = K.flat;
  // A leg: upper and lower segments plus hoof or paw. Returns a rig limb.
  F.quadLeg = function (parent, o) {
    const { x, y, l1, l2, w1, w2, color, hoof, paw, sock } = o;
    const hip = g(parent);
    el('path', { d: `M${-w1} -14 C${-w1 - 2} ${l1 * .4} ${-w2 - 2} ${l1 * .7} ${-w2} ${l1 + 4} L${w2} ${l1 + 4} C${w2 + 2} ${l1 * .6} ${w1 + 4} ${l1 * .3} ${w1} -14Z`, fill: color }, hip);
    const knee = g(hip);
    el('path', { d: `M${-w2} -6 L${-w2 * .8} ${l2} L${w2 * .8} ${l2} L${w2} -6Z`, fill: sock || color }, knee);
    el('path', { d: `M${w2 * .1} -6 L${w2} -6 L${w2 * .8} ${l2} L${w2 * .2} ${l2}Z`, fill: '#2a160c', opacity: .14 }, knee);
    if (hoof) el('path', { d: `M${-w2 * .9} ${l2 - 4} L${w2 * .9} ${l2 - 4} L${w2 * 1.3} ${l2 + 14} L${-w2 * 1.1} ${l2 + 14}Z`, fill: hoof }, knee);
    if (paw) el('path', { d: `M${-w2} ${l2 - 10} C${-w2} ${l2 + 10} ${w2 * 3} ${l2 + 16} ${w2 * 3.2} ${l2 + 8} C${w2 * 3} ${l2} ${w2} ${l2 - 6} ${w2} ${l2 - 10}Z`, fill: paw }, knee);
    return { hip, knee, foot: g(knee), x, y, len1: l1, len2: 0, sh: hip, el: knee, hand: g(knee) };
  };
  F.asArm = L => ({ sh: L.hip, el: L.knee, hand: L.foot, x: L.x, y: L.y, len1: L.len1, len2: 0 });
  F.quadDef = function (cfg) {
    return Object.assign({
      filter: 'url(#k-grain)', rests: Object.assign({}, F.RESTS, cfg.rests || {}),
      ground: F.dark(cfg.bg, .15),
    }, cfg);
  };
})();
