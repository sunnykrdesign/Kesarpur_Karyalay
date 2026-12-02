/* 13 · Block Saheb · the BDO. Plump, slicked hair, square glasses, white shirt with pens, grey trousers,
   black shoes, briefcase. Bored and bureaucratic. */
(function () {
  const { human, ex, prop } = K.flat;
  K.chars.block = human({
    name: 'Block Saheb (BDO)',
    body: { S: 88, W: 94, belly: 26, legLen: [214, 198], legW: 28, legX: 34, armW: 20, armLen: [148, 130], scale: .96 },
    skin: '#DDA882',
    face: { fw: 62, jw: 68, chin: -790, nose: [18, 14], moustache: 'thin', moustacheColor: '#1C1A19', eyeSize: 13 },
    hair: { style: 'slick', color: '#1C1A19' },
    glasses: { shape: 'square', color: '#1C1A19', w: 4.5 },
    top: { type: 'shirt', color: '#F2F3F5', sleeve: 'full', pocket: { pen: '#1E4E9E' } },
    bottom: { type: 'trousers', color: '#6A6E74' },
    feet: { type: 'shoe', color: '#1C1A19' },
    wrist: { L: ['watch'] },
    draw: { handR: prop('briefcase') },
    rest: { armL: [4, -6, 0], armR: [-2, 4, 0], head: -2 },
    bg: '#A9AFB4',
    sheetExpr: ['bored', 'stern', 'unimpressed', 'surprised', 'yawning', 'order'],
    expressions: { bored: ex('bored'), stern: ex('firm'), unimpressed: ex('bored', { lid: .55, mouth: 'frown', bL: 3, bR: 3 }), surprised: ex('shocked'), yawning: ex('sleepy'), order: ex('scold', { mouth: 'shout', lookX: .6 }) },
  });
})();
