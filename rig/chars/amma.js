/* 10 · Amma · the old lady next door. Small and bent, white saree with blue border over the head,
   thick round glasses, walking stick. */
(function () {
  const { human, ex, prop, acc } = K.flat;
  K.chars.amma = human({
    name: 'Amma',
    body: { S: 68, W: 72, belly: 6, legLen: [190, 176], legW: 20, legX: 22, armW: 14, armLen: [134, 120], scale: .84, headScale: 1.1 },
    skin: '#C98E68',
    face: { fw: 54, jw: 52, chin: -802, nose: [16, 13], wrinkles: true, age: true, browColor: '#D8D4CC', eyeSize: 12 },
    hair: { style: 'pallu', color: '#E2DED6', cloth: '#F6F3EC', clothSh: '#DCD7CC', border: '#2F5FA0', sindoor: '#E2DED6' },
    glasses: { shape: 'round', color: '#2B2421', w: 5.5 },
    top: { type: 'blouse', color: '#9DB7D8', sleeve: 'half', neck: 'round', buttons: 0 },
    bottom: { type: 'saree', color: '#F6F3EC' },
    feet: { type: 'chappal', color: '#5A4636' },
    wrist: { L: ['gold'] },
    draw: {
      handR: prop('stick', { len: 420 }),
      wrap: (p, k) => k.P(p, `M${-k.wb} ${k.wrapLen - 34} L${k.wb} ${k.wrapLen - 34} L${k.wb} ${k.wrapLen - 16} L${-k.wb} ${k.wrapLen - 16}Z`, '#2F5FA0'),
      torso: acc.pallu('#F6F3EC', '#2F5FA0'),
    },
    rest: { armL: [-4, -40, 0], armR: [-22, 12, 10], head: 8, lean: 8 },
    bg: '#B7B3A6',
    sheetExpr: ['watching', 'oneliner', 'suspicious', 'laugh', 'sleepy', 'tut'],
    expressions: { watching: ex('suspicious', { lookX: -.6 }), oneliner: ex('sly', { lid: .45 }), suspicious: ex('suspicious'), laugh: ex('laugh'), sleepy: ex('sleepy'), tut: ex('scold', { mouth: 'pout' }) },
  });
})();
