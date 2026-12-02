/* 04 · Jagdish · the rival. Lean and tall, combed salt-and-pepper hair, thick moustache, stubble,
   striped shirt with rolled sleeves, green check gamchha over the shoulders. */
(function () {
  const { human, ex, acc } = K.flat;
  K.chars.jagdish = human({
    name: 'Jagdish (rival)',
    body: { S: 80, W: 78, belly: 4, legLen: [244, 222], legW: 23, legX: 28, armW: 17, armLen: [160, 140], scale: 1, headScale: .98 },
    skin: '#C08058',
    face: { fw: 56, jw: 56, chin: -800, nose: [18, 14], moustache: 'thick', moustacheColor: '#3E3A36', stubble: '#5c4636', stubbleOp: .35, wrinkles: true, age: true, eyeSize: 13.5 },
    hair: { style: 'combed', color: '#6B6560', hi: '#A49E98' },
    top: { type: 'shirt', color: '#E8EEF4', pattern: 'stripe', pat2: '#7FA3C8', patSize: 12, sleeve: 'rolled' },
    bottom: { type: 'trousers', color: '#7A7D80' },
    feet: { type: 'chappal', color: '#6B4226' },
    draw: { collar: acc.gamchha('#E8F0E0', '#3F8A4E') },
    rest: { armL: [6, -4, 0], armR: [-8, 10, 0], head: 3 },
    bg: '#A9B29A',
    sheetExpr: ['rant', 'smug', 'suspicious', 'shocked', 'namaste', 'sulking'],
    expressions: { rant: ex('angry'), smug: ex('proud', { mouth: 'smirk', lid: .5 }), suspicious: ex('suspicious'), shocked: ex('shocked'), namaste: ex('smile', { lid: .7, low: .3 }), sulking: ex('sad', { mouth: 'pout', lookX: .6 }) },
  });
})();
