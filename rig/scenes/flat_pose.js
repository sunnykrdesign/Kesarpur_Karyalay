/* Style check: Nikhil (flat) at his office, a few poses. */
window.SCENE_CHARS = ['nikhil_flat'];
window.makeScene = () => {
  const N = K.chars.nikhil_flat;
  const at = { x: 540, y: 1590, s: 1.3 };
  return {
    fps: 30, duration: 9.5,
    background: svg => { K.sets.office(svg); K.el('ellipse', { cx: 540, cy: 1597, rx: 205, ry: 24, fill: '#7d6142', opacity: .45 }, svg); },
    captions: svg => K.sets.captions(svg),
    cast: { nikhil: { def: N, keys: [
      { t: 0, ...at, expr: 'deadpan' },
      { t: 3.6, expr: 'deadpan' },
      { t: 3.9, expr: 'shocked', head: -2, lean: -2, ease: 'back' },
      { t: 4.9, expr: 'shocked', armR: [-4, 6, 0] },
      { t: 5.4, expr: 'irritated', head: 6, lean: 1, armR: [-160, -95, 10], ease: 'out' },
      { t: 7.9, expr: 'irritated', armR: [-160, -95, 10] },
      { t: 8.4, expr: 'smile', head: 3, lean: -1, armR: [-4, 6, 0] },
    ] } },
    lines: [
      { who: 'nikhil', label: 'Sachiv ji', start: 0.7, end: 3.3, text: 'Main yahan sirf kuch mahine ke liye hoon.' },
      { who: 'nikhil', label: 'Sachiv ji', start: 5.6, end: 7.7, text: 'Ye kaam Sachiv ka nahi hai.' },
    ],
  };
};
