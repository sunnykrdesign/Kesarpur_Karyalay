/* Kesarpur Karyalay puppet engine.
   Characters are layered SVG with jointed parts, numeric expressions and Rhubarb-style mouth shapes (A-H, X).
   Classic script (no modules) so pages work straight from file:// and inside Playwright. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  let uid = 0;

  // ------------------------------------------------------------ svg helpers
  function el(tag, attrs, parent, html) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs || {}) n.setAttribute(k, attrs[k]);
    if (html != null) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  const g = (parent, attrs) => el('g', attrs || {}, parent);
  const tf = (x, y, r, s) => `translate(${x || 0} ${y || 0}) rotate(${r || 0})` + (s != null ? ` scale(${s})` : '');

  // Shared look: off-white die-cut sticker border, soft drop shadow, paper grain.
  function defs(svg) {
    if (svg.querySelector('#k-sticker')) return;
    const d = el('defs', {}, svg);
    d.innerHTML = `
    <filter id="k-sticker" x="-15%" y="-10%" width="130%" height="125%" color-interpolation-filters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius="7" result="dil"/>
      <feGaussianBlur in="dil" stdDeviation="7" result="blur"/>
      <feOffset in="blur" dx="3" dy="8" result="off"/>
      <feFlood flood-color="#3b2414" flood-opacity=".28"/><feComposite in2="off" operator="in" result="shadow"/>
      <feFlood flood-color="#F8EFDF"/><feComposite in2="dil" operator="in" result="border"/>
      <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="noise"/>
      <feColorMatrix in="noise" type="matrix" values="0 0 0 0 .2  0 0 0 0 .13  0 0 0 0 .06  0 0 0 .28 -.11" result="grain"/>
      <feComposite in="grain" in2="SourceAlpha" operator="in" result="grainIn"/>
      <feMerge><feMergeNode in="shadow"/><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/><feMergeNode in="grainIn"/></feMerge>
    </filter>
    <filter id="k-grain" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="3" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .22 -.09" result="g"/>
      <feComposite in="g" in2="SourceAlpha" operator="in" result="gi"/>
      <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gi"/></feMerge>
    </filter>
    <filter id="k-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
    ${[2, 3, 4, 6, 8, 10, 12].map(r => `<filter id="k-blur${r}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${r}"/></filter>`).join('')}
    <filter id="k-paper" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="9" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 .25  0 0 0 0 .16  0 0 0 0 .07  0 0 0 .5 -.18" result="gr"/>
      <feComposite in="gr" in2="SourceGraphic" operator="in" result="gi"/>
      <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gi"/></feMerge>
    </filter>`;
    return d;
  }

  // ------------------------------------------------------------ shared face parts
  const INK = '#2a1a12';

  // Eye: white, pupil, upper and lower lids (skin) with a heavy lid line. side=-1 viewer-left eye, +1 viewer-right.
  function makeEye(parent, o) {
    const id = 'k' + (++uid);
    const grp = g(parent, { transform: `translate(${o.x} ${o.y})` });
    el('clipPath', { id }, grp).appendChild(el('ellipse', { rx: o.rx, ry: o.ry }));
    const white = el('ellipse', { rx: o.rx, ry: o.ry, fill: '#FFFDF7' }, grp);
    const pupil = el('circle', { r: o.pr, fill: '#17110d', 'clip-path': `url(#${id})` }, grp);
    const shine = el('circle', { r: o.pr * 0.28, fill: '#fff', 'clip-path': `url(#${id})` }, grp);
    const lid = el('path', { fill: o.skin, 'clip-path': `url(#${id})` }, grp);
    const low = el('path', { fill: o.skin, 'clip-path': `url(#${id})` }, grp);
    const rim = el('ellipse', { rx: o.rx, ry: o.ry, fill: 'none', stroke: INK, 'stroke-width': o.rim == null ? 2 : o.rim, opacity: o.rim === 0 ? 0 : .6 }, grp);
    const line = el('path', { fill: 'none', stroke: o.lidInk || INK, 'stroke-width': o.lidW || 5.5, 'stroke-linecap': 'round' }, grp);
    return {
      set(p, blink) {
        const { rx, ry } = o, s = o.side;
        // top: 0 = lid fully open (above eye), 1 = closed. slant > 0 drops the inner corner (cross).
        const top = Math.min(1, p.lid + (1 - p.lid) * blink);
        const yEdge = -ry - 4 + top * (2 * ry + 4);
        const sl = p.slant * ry * 0.5 * (1 - top * 0.6), inner = s < 0 ? 1 : -1; // inner corner is toward the nose
        const yL = inner > 0 ? yEdge - sl : yEdge + sl, yR = inner > 0 ? yEdge + sl : yEdge - sl;
        const bow = top > 0.92 ? -ry * 0.25 : ry * 0.12 * (1 - top);
        lid.setAttribute('d', `M${-rx - 6} ${-ry - 8} L${-rx - 6} ${yL} Q0 ${(yL + yR) / 2 + bow} ${rx + 6} ${yR} L${rx + 6} ${-ry - 8}Z`);
        line.setAttribute('d', top < 0.02 ? '' : `M${-rx - 2} ${yL} Q0 ${(yL + yR) / 2 + bow} ${rx + 2} ${yR}`);
        const lb = ry - p.low * ry * 1.1;
        low.setAttribute('d', p.low > 0.01 ? `M${-rx - 6} ${ry + 8} L${-rx - 6} ${lb + 4} Q0 ${lb - 6} ${rx + 6} ${lb + 4} L${rx + 6} ${ry + 8}Z` : '');
        const px = p.lookX * rx * 0.55, py = p.lookY * ry * 0.5 + (top > 0.4 ? ry * 0.15 : 0);
        const pr = o.pr * p.pupil;
        pupil.setAttribute('cx', px); pupil.setAttribute('cy', py); pupil.setAttribute('r', pr);
        shine.setAttribute('cx', px - pr * 0.35); shine.setAttribute('cy', py - pr * 0.4); shine.setAttribute('r', pr * 0.26);
        const shut = top >= 0.99;
        for (const n of [white, rim, pupil, shine, lid, low]) n.style.display = shut ? 'none' : '';
        if (shut) line.setAttribute('d', `M${-rx} ${ry * 0.05} Q0 ${ry * 0.5} ${rx} ${ry * 0.05}`);
      }
    };
  }

  // Thick tapered brow, drawn for the viewer-right side; mirrored for the left.
  function makeBrow(parent, o) {
    const grp = g(parent);
    el('path', { d: o.d || 'M-34 8 C-24 -6 6 -12 34 -4 C38 2 36 10 30 10 C8 4 -16 6 -30 18 C-38 20 -40 12 -34 8Z', fill: o.color }, grp);
    return {
      set(y, rot) { grp.setAttribute('transform', `translate(${o.x} ${o.y + y}) scale(${o.side} 1) rotate(${rot})`); }
    };
  }

  // Mouth shapes. Rhubarb set: A closed (M B P), B slightly open (most consonants), C open (E), D wide (A),
  // E rounded (O), F puckered (U W), G teeth on lip (F V), H tongue up (L), X rest (uses the expression's mouth).
  const M_IN = '#4b1d18', TEETH = '#FFF8EE', TONGUE = '#C9564E', LIP = '#6a2e22';
  function opening(w, h, teethTop, tongue, round) {
    const id = 'k' + (++uid);
    const shape = round
      ? `M0 ${-h / 2} C${w * 0.56} ${-h / 2} ${w * 0.56} ${h / 2} 0 ${h / 2} C${-w * 0.56} ${h / 2} ${-w * 0.56} ${-h / 2} 0 ${-h / 2}Z`
      : `M${-w / 2} ${-h * 0.15} C${-w * 0.3} ${-h * 0.55} ${w * 0.3} ${-h * 0.55} ${w / 2} ${-h * 0.15} C${w * 0.35} ${h * 0.75} ${-w * 0.35} ${h * 0.75} ${-w / 2} ${-h * 0.15}Z`;
    let s = `<clipPath id="${id}"><path d="${shape}"/></clipPath><path d="${shape}" fill="${M_IN}"/>`;
    if (teethTop) s += `<rect x="${-w}" y="${-h}" width="${2 * w}" height="${h * 0.5 + teethTop}" fill="${TEETH}" clip-path="url(#${id})"/>`;
    if (tongue) s += `<ellipse cx="0" cy="${h * 0.5}" rx="${w * 0.32}" ry="${h * tongue}" fill="${TONGUE}" clip-path="url(#${id})"/>`;
    s += `<path d="${shape}" fill="none" stroke="${LIP}" stroke-width="3" stroke-linejoin="round"/>`;
    return s;
  }
  const VISEMES = {
    A: () => `<path d="M-17 0 Q0 3 17 0" fill="none" stroke="${LIP}" stroke-width="4.5" stroke-linecap="round"/><path d="M-9 7 Q0 10 9 7" fill="none" stroke="${LIP}" stroke-width="2" opacity=".5" stroke-linecap="round"/>`,
    B: () => opening(32, 11, 1, 0),
    C: () => opening(34, 19, 1, 0.25),
    D: () => opening(38, 30, 0, 0.35),
    E: () => opening(24, 24, 0, 0.3, true),
    F: () => opening(14, 15, 0, 0, true),
    G: () => opening(30, 10, 4, 0) + `<path d="M-14 5 Q0 9 14 5" fill="none" stroke="${LIP}" stroke-width="3" stroke-linecap="round"/>`,
    H: () => opening(32, 22, 1, 0.55),
  };
  // Resting mouths used by expressions when not speaking.
  const RESTS = {
    flat: () => `<path d="M-17 1 Q0 -1 17 1" fill="none" stroke="${LIP}" stroke-width="4" stroke-linecap="round"/>`,
    frown: () => `<path d="M-16 4 Q0 -4 16 4" fill="none" stroke="${LIP}" stroke-width="4" stroke-linecap="round"/>`,
    smile: () => `<path d="M-24 -4 Q0 16 24 -4" fill="none" stroke="${LIP}" stroke-width="4.2" stroke-linecap="round"/><path d="M-27 -6 Q-25 -2 -22 -3" fill="none" stroke="${LIP}" stroke-width="3" stroke-linecap="round"/><path d="M27 -6 Q25 -2 22 -3" fill="none" stroke="${LIP}" stroke-width="3" stroke-linecap="round"/>`,
    smirk: () => `<path d="M-14 3 Q4 4 20 -5" fill="none" stroke="${LIP}" stroke-width="4" stroke-linecap="round"/>`,
    o: () => opening(14, 13, 0, 0, true),
    yawn: () => opening(36, 40, 0, 0.35, true),
    grin: () => `<path d="M-26 -4 Q0 22 26 -4 Q0 4 -26 -4Z" fill="${TEETH}" stroke="${LIP}" stroke-width="3.5" stroke-linejoin="round"/>`,
  };

  // Numeric expression parameters. brow*: y offset (+down) and rotation (+ = inner end down / cross).
  // lid: upper-lid closure 0..1, slant: lid tilt (+ = inner corner lower), low: lower-lid rise, pupil: size scale.
  const BASE_EXPR = { wr: 0, fur: 0, bL: 0, rL: 0, bR: 0, rR: 0, lid: 0, slant: 0, low: 0, pupil: 1, lookX: 0, lookY: 0, blush: 0.6, mouth: 'flat' };

  // ------------------------------------------------------------ character
  class Character {
    constructor(def, svgParent) {
      this.def = def;
      defs(svgParent.ownerSVGElement || svgParent);
      this.root = g(svgParent, def.filter === null ? {} : { filter: def.filter || 'url(#k-sticker)' });
      this.parts = def.build(this.root, { el, g, makeEye, makeBrow, INK });
      this.mouthKey = null;
      this.pose = Object.assign({}, def.rest);
    }
    // pose: x, y, s (scale), flip, lean, head, nod, arms/legs as [shoulder, elbow, hand] / [hip, knee, foot],
    // expr (name or params), mouth (viseme or null), blink 0..1, breathe 0..1
    set(pose) {
      const P = this.parts, d = this.def, p = Object.assign({}, d.rest, pose);
      this.root.setAttribute('transform', `translate(${p.x} ${p.y}) scale(${(p.flip ? -1 : 1) * p.s} ${p.s})`);
      const br = Math.sin((p.breathe || 0) * Math.PI * 2) * 0.008;
      P.upper.setAttribute('transform', tf(0, d.hip, p.lean) + ` scale(1 ${1 + br}) translate(0 ${-d.hip})`);
      P.head.setAttribute('transform', tf(0, d.neck, p.head) + ` translate(0 ${-d.neck + (p.nod || 0)})`);
      for (const side of ['L', 'R']) {
        const a = p['arm' + side], A = P['arm' + side];
        A.sh.setAttribute('transform', tf(A.x, A.y, a[0]));
        A.el.setAttribute('transform', tf(0, A.len1, a[1]));
        A.hand.setAttribute('transform', tf(0, A.len2, a[2] || 0));
        const l = p['leg' + side], Lg = P['leg' + side];
        Lg.hip.setAttribute('transform', tf(Lg.x, Lg.y, l[0]));
        Lg.knee.setAttribute('transform', tf(0, Lg.len1, l[1]));
        Lg.foot.setAttribute('transform', tf(0, Lg.len2, l[2] || 0));
      }
      const e = resolveExpr(d, p.expr);
      P.browL.set(e.bL, e.rL); P.browR.set(e.bR, e.rR);
      const b = p.blink || 0;
      P.eyeL.set({ ...e, slant: e.slant }, b); P.eyeR.set({ ...e, slant: e.slant }, b);
      P.blushL.setAttribute('opacity', e.blush); P.blushR.setAttribute('opacity', e.blush);
      const key = p.mouth && p.mouth !== 'X' ? 'v' + p.mouth : 'r' + e.mouth;
      if (key !== this.mouthKey) {
        this.mouthKey = key;
        P.mouth.innerHTML = key[0] === 'v' ? VISEMES[p.mouth]() : (d.rests && d.rests[e.mouth] || RESTS[e.mouth] || RESTS.flat)();
      }
      if (P.extra) P.extra(p, e);
    }
  }
  function resolveExpr(def, x) {
    if (x && typeof x === 'object') return Object.assign({}, BASE_EXPR, x);
    return Object.assign({}, BASE_EXPR, (def.expressions || {})[x] || {});
  }

  // ------------------------------------------------------------ lip sync
  // Letter -> viseme for romanised Hindi / English. Good enough for cartoon timing.
  function letterViseme(c) {
    c = c.toLowerCase();
    if ('mbp'.includes(c)) return 'A';
    if (c === 'a') return 'D';
    if ('ei'.includes(c)) return 'C';
    if (c === 'o') return 'E';
    if ('uwq'.includes(c)) return 'F';
    if ('fv'.includes(c)) return 'G';
    if (c === 'l') return 'H';
    if (/[a-z]/.test(c)) return 'B';
    if (/[.,!?;:…]/.test(c)) return 'X';
    return null; // space and others: keep previous shape
  }
  function mergeCues(raw, minDur) {
    const out = [];
    for (const c of raw) {
      const last = out[out.length - 1];
      if (last && (last.value === c.value || c.end - c.start < minDur)) last.end = c.end;
      else out.push({ ...c });
    }
    return out;
  }
  // ElevenLabs "with-timestamps" / forced-alignment output -> cues. Accepts
  // {characters, character_start_times_seconds, character_end_times_seconds} or {alignment:{...}} or {characters:[{text,start,end}]}.
  function alignmentToCues(a, offset) {
    offset = offset || 0;
    a = a.alignment || a.normalized_alignment || a;
    let chars;
    if (Array.isArray(a.characters) && typeof a.characters[0] === 'object')
      chars = a.characters.map(c => ({ ch: c.text, start: c.start, end: c.end }));
    else chars = a.characters.map((ch, i) => ({ ch, start: a.character_start_times_seconds[i], end: a.character_end_times_seconds[i] }));
    const raw = []; let prev = 'X';
    for (const c of chars) {
      let v = letterViseme(c.ch || ' ');
      if (v == null) v = c.end - c.start > 0.12 ? 'X' : prev;
      raw.push({ start: c.start + offset, end: c.end + offset, value: v }); prev = v;
    }
    const cues = mergeCues(raw, 0.05);
    if (cues.length) cues.push({ start: cues[cues.length - 1].end, end: cues[cues.length - 1].end + 0.1, value: 'X' });
    return cues;
  }
  // Rhubarb Lip Sync JSON (rhubarb -f json) -> cues
  function rhubarbToCues(j, offset) {
    return (j.mouthCues || j).map(c => ({ start: c.start + (offset || 0), end: c.end + (offset || 0), value: c.value }));
  }
  // No audio yet: fake a believable timing from the text so scenes can be blocked out for free.
  function textToCues(text, start, dur) {
    const w = [...text].map(ch => /[aeiou]/i.test(ch) ? 1.3 : /[a-z]/i.test(ch) ? 0.8 : /[.,!?]/.test(ch) ? 2.5 : 0.4);
    const total = w.reduce((a, b) => a + b, 0), k = dur / total;
    let t = start, prev = 'X'; const raw = [];
    [...text].forEach((ch, i) => {
      let v = letterViseme(ch); if (v == null) v = prev;
      raw.push({ start: t, end: t + w[i] * k, value: v }); t += w[i] * k; prev = v;
    });
    const cues = mergeCues(raw, 0.06);
    cues.push({ start: t, end: t + 0.2, value: 'X' });
    return cues;
  }
  function cueAt(cues, t) {
    for (const c of cues) if (t >= c.start && t < c.end) return c.value;
    return null;
  }

  // ------------------------------------------------------------ timeline
  const EASE = {
    linear: t => t,
    inOut: t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2,
    out: t => 1 - (1 - t) ** 3,
    in: t => t ** 3,
    back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
    snap: t => t < 1 ? 0 : 1,
  };
  function lerp(a, b, t) {
    if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * t;
    if (Array.isArray(a) && Array.isArray(b)) return a.map((v, i) => lerp(v, b[i] != null ? b[i] : v, t));
    if (a && b && typeof a === 'object' && typeof b === 'object') {
      const o = {}; for (const k in Object.assign({}, a, b)) o[k] = lerp(a[k] != null ? a[k] : b[k], b[k] != null ? b[k] : a[k], t); return o;
    }
    return t < 1 ? a : b;
  }
  // keys: [{t, ...pose, ease}] sorted. Values carry forward. 'expr' tweens over exprTime seconds.
  function sampleTrack(def, keys, t) {
    let pose = Object.assign({}, def.rest), prevPose = pose, prevT = 0;
    const exprOf = x => resolveExpr(def, x);
    let exPrev = exprOf(def.rest.expr), exCur = exPrev, exT = -1;
    const states = [];
    let acc = Object.assign({}, def.rest);
    for (const k of keys) { const s = Object.assign({}, acc, k); delete s.t; delete s.ease; states.push({ t: k.t, s, ease: k.ease }); acc = s; }
    let i = -1; while (i + 1 < states.length && states[i + 1].t <= t) i++;
    const a = i >= 0 ? states[i] : { t: 0, s: Object.assign({}, def.rest) };
    const b = states[i + 1];
    if (b) { const u = (t - a.t) / (b.t - a.t); pose = lerp(a.s, b.s, EASE[b.ease || 'inOut'](Math.max(0, Math.min(1, u)))); }
    else pose = Object.assign({}, a.s);
    // expression: find last change and tween briefly
    let curName = def.rest.expr, prevName = curName, changeT = -9;
    for (const s of states) { if (s.t > t) break; if (s.s.expr !== curName) { prevName = curName; curName = s.s.expr; changeT = s.t; } }
    const u = Math.min(1, (t - changeT) / 0.14);
    const ex = lerp(exprOf(prevName), exprOf(curName), EASE.out(u)); ex.mouth = exprOf(curName).mouth;
    pose.expr = ex;
    return pose;
  }

  // Deterministic auto-blink: returns 0..1 closure.
  function autoBlink(t, seed) {
    let s = seed * 9301 + 49297, tt = 0.6 + (seed % 7) * 0.13;
    while (tt < t + 1) {
      const d = t - tt;
      if (d >= 0 && d < 0.16) return d < 0.07 ? d / 0.07 : 1 - (d - 0.07) / 0.09;
      s = (s * 16807) % 2147483647; tt += 2.2 + (s % 1000) / 1000 * 2.8;
    }
    return 0;
  }

  // ------------------------------------------------------------ scene runner
  // scene = { width, height, fps, duration, background(svg, K), cast: {id: {def, keys:[...]}}, lines: [{who, start, end?, text, cues?, audio?}] }
  function mount(svg, scene) {
    defs(svg);
    if (scene.background) scene.background(svg, K);
    const layer = g(svg);
    const actors = {};
    Object.entries(scene.cast).forEach(([id, c], i) => {
      actors[id] = { c, ch: new Character(c.def, layer), seed: i * 31 + 7, cues: [] };
    });
    for (const ln of scene.lines || []) {
      const a = actors[ln.who]; if (!a) continue;
      const end = ln.end != null ? ln.end : ln.start + Math.max(0.8, ln.text.length * 0.065);
      ln.end = end;
      const cues = ln.cues || (ln.alignment ? alignmentToCues(ln.alignment, ln.start) : textToCues(ln.text, ln.start, end - ln.start));
      a.cues.push(...cues);
    }
    if (scene.foreground) scene.foreground(svg, K);
    const capEl = scene.captions ? scene.captions(svg, K) : null;
    function seek(t) {
      for (const id in actors) {
        const a = actors[id];
        const pose = sampleTrack(a.c.def, a.c.keys || [], t);
        const v = cueAt(a.cues, t);
        pose.mouth = v;
        const talking = v && v !== 'X';
        pose.blink = Math.max(pose.blink || 0, autoBlink(t, a.seed));
        pose.breathe = t / 3.2 + a.seed;
        if (talking) { pose.head = (pose.head || 0) + Math.sin(t * 7.3 + a.seed) * 1.6; pose.nod = (pose.nod || 0) + Math.sin(t * 11) * 1.5; }
        a.ch.set(pose);
      }
      if (capEl) {
        const ln = (scene.lines || []).find(l => t >= l.start && t < l.end + 0.25);
        capEl(ln ? ln : null);
      }
    }
    seek(0);
    return { seek, actors };
  }

  const K = { el, g, tf, defs, Character, VISEMES, RESTS, letterViseme, alignmentToCues, rhubarbToCues, textToCues, mount, EASE, autoBlink, sampleTrack, chars: {} };
  window.K = K;
})();
