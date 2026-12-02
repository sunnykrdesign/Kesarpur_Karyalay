/* 07 · Pappu · the earnest villager. Thin, scruffy beard, messy short hair, khaki kurta, teal check lungi,
   red-and-cream gamchha over one shoulder, rubber chappals. */
(function () {
  const { human, ex, acc } = K.flat;
  K.chars.pappu = human({
    name: 'Pappu',
    body: { S: 76, W: 70, belly: 0, legLen: [226, 206], legW: 20, legX: 26, armW: 15, armLen: [152, 132], scale: .95 },
    skin: '#B97A52',
    face: { fw: 54, jw: 54, chin: -800, nose: [17, 14], beard: 'scruffy', beardColor: '#2A221E', moustache: 'thin', eyeSize: 14 },
    hair: { style: 'short', color: '#241E1B' },
    top: { type: 'kurta', color: '#C9B48F', hem: -380, sleeve: 'rolled', neck: 'round' },
    bottom: { type: 'lungi', color: '#2F7F86', pattern: 'bigcheck', pat2: '#1F4E7A', patSize: 36 },
    feet: { type: 'chappal', color: '#3D6FA0' },
    draw: { collar: acc.gamchha('#F1E6D0', '#B8463F', true) },
    rest: { armL: [3, -4, 0], armR: [-3, 5, 0], head: 2 },
    bg: '#A7B6A2',
    sheetExpr: ['earnest', 'dignified', 'confused', 'proud', 'startled', 'tears'],
    expressions: { earnest: ex('worried', { mouth: 'flat', rL: -8, rR: -8 }), dignified: ex('calm', { lookY: -.3 }), confused: ex('confused'), proud: ex('proud'), startled: ex('startled'), tears: ex('tears') },
  });
})();
