/* 02 · Bablu · Up-Pradhan. Heavy-set, full black beard, grey khadi kurta, white pyjama, gold ring, steel tea glass. */
(function () {
  const { human, ex, prop } = K.flat;
  K.chars.bablu = human({
    name: 'Bablu (Up-Pradhan)',
    body: { S: 104, W: 106, belly: 24, legLen: [214, 196], legW: 32, legX: 40, armW: 24, armLen: [146, 128], headScale: 1.06, scale: .98 },
    skin: '#D49A70',
    face: { fw: 68, jw: 74, chin: -790, nose: [21, 17], eyeX: 27, beard: 'full', beardColor: '#1C1A19', moustache: 'bushy',
            browD: 'M-25 6 C-22 -8 -2 -12 12 -10 C22 -9 27 -4 27 6 C16 2 4 2 -8 5 C-14 7 -20 10 -25 10Z' },
    hair: { style: 'short', color: '#1C1A19' },
    top: { type: 'kurta', color: '#B9B8B4', pattern: 'knit', pat2: '#9c9b96', patSize: 16, sleeve: 'rolled', neck: 'mandarin', hem: -350 },
    bottom: { type: 'pyjama', color: '#F2F0EA' },
    feet: { type: 'chappal', color: '#7A4E2E' },
    ring: 'R',
    draw: { handR: prop('glass') },
    rest: { armL: [12, -6, 0], armR: [-16, 40, 0] },
    bg: '#A8A79E',
    sheetExpr: ['thinking', 'shocked', 'scolding', 'bored', 'sulking', 'daydreaming'],
    expressions: { thinking: ex('thinking'), shocked: ex('shocked'), scolding: ex('angry'), bored: ex('bored'), sulking: ex('sad', { mouth: 'pout' }), daydreaming: ex('dreamy') },
  });
})();
