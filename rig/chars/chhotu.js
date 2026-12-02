/* 05 · Chhotu · the office helper. Wiry, tall wavy puff, thin moustache, maroon check shirt with a pen,
   red thread with a brass pendant, watch and kalava, cutting-chai glass. */
(function () {
  const { human, ex, acc, prop } = K.flat;
  K.chars.chhotu = human({
    name: 'Chhotu (helper)',
    body: { S: 80, W: 76, belly: 0, legLen: [232, 212], legW: 23, legX: 27, armW: 17, armLen: [152, 132], scale: .97 },
    skin: '#C98A60',
    face: { fw: 56, jw: 58, nose: [17, 14], moustache: 'thin', moustacheColor: '#2a201c' },
    hair: { style: 'puff', color: '#1E1E1E' },
    top: { type: 'shirt', color: '#7A2E3A', pattern: 'check', pat2: '#1E1416', patSize: 18, sleeve: 'full', pocket: { pen: '#2B5C9E' }, collarColor: '#83343F' },
    bottom: { type: 'trousers', color: '#2E2E36' },
    feet: { type: 'sandal', color: '#3a2e26' },
    wrist: { L: ['watch'], R: ['kalava'] },
    draw: { collar: acc.chain('#C0392B', 50, '#C9A44A'), handR: prop('glass') },
    rest: { armL: [4, -6, 0], armR: [-16, 40, 0], head: 3, expr: 'listening' },
    bg: '#C7A97E',
    sheetExpr: ['laugh', 'sly', 'listening', 'confused', 'shy', 'panicked'],
    expressions: { laugh: ex('laugh'), sly: ex('sly'), listening: ex('neutral', { lookX: .7, bL: -4, mouth: 'flat' }), confused: ex('confused'), shy: ex('shy'), panicked: ex('panicked') },
  });
})();
