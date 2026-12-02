/* 08 · MLA Laddu Singh. Heavy, big belly, curled moustache, slicked hair, white kurta-pyjama, saffron Nehru jacket,
   gold chain, hands on hips. */
(function () {
  const { human, ex, acc } = K.flat;
  K.chars.mla = human({
    name: 'MLA Laddu Singh',
    body: { S: 98, W: 104, belly: 42, legLen: [204, 188], legW: 32, legX: 40, armW: 23, armLen: [146, 128], scale: .98, headScale: 1.04 },
    skin: '#CF8E66',
    face: { fw: 66, jw: 74, chin: -786, nose: [22, 17], moustache: 'curled', moustacheColor: '#1C1A19', age: true, eyeSize: 13.5 },
    hair: { style: 'slick', color: '#1C1A19' },
    top: { type: 'kurta', color: '#F4F1EA', hem: -340, sleeve: 'full', neck: 'mandarin', buttons: 0 },
    overlay: { color: '#D08A2E', hem: -430, open: 6, neck: -760, buttons: '#F1D58A' },
    bottom: { type: 'pyjama', color: '#F4F1EA' },
    feet: { type: 'shoe', color: '#6B3A1E' },
    ring: 'L', wrist: { R: ['gold'] },
    draw: { collar: acc.chain('#D4A43A', 70) },
    rest: { armL: [40, -76, 0], armR: [-40, 76, 0], head: -3 },
    bg: '#D2B48A',
    sheetExpr: ['arrogant', 'angry', 'shocked', 'fake', 'smug', 'shouting'],
    expressions: { arrogant: ex('proud', { lid: .55, lookY: -.4, mouth: 'flat' }), angry: ex('angry', { mouth: 'frown' }), shocked: ex('shocked'), fake: ex('grin', { lid: .5 }), smug: ex('sly'), shouting: ex('angry') },
  });
})();
