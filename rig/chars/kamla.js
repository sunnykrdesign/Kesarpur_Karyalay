/* 01 · Kamla Devi · Pradhan. Short, sturdy, cream saree with pallu over the head, teal knit cardigan, sindoor, big bindi,
   gold bead necklace, bangles. Calm and firm. */
(function () {
  const { human, ex, acc } = K.flat;
  K.chars.kamla = human({
    name: 'Kamla Devi (Pradhan)',
    body: { S: 76, W: 86, belly: 10, legLen: [200, 186], legW: 26, legX: 28, armW: 19, armLen: [140, 124], scale: .9, headScale: 1.04 },
    skin: '#E3A47E',
    face: { fw: 58, jw: 62, nose: [16, 13], age: true, browColor: '#4a3a32', eyeSize: 13.5 },
    hair: { style: 'pallu', color: '#B8B2AA', cloth: '#EBDDC3', clothSh: '#D6C6A8', border: '#B8463F', sindoor: '#E2662B' },
    bindi: { r: 6, color: '#B8231C' }, earrings: { r: 4.5, color: '#D4A43A' },
    top: { type: 'blouse', color: '#2F7F7A', pattern: 'knit', patSize: 14, sleeve: 'full', neck: 'v', buttons: 0 },
    overlay: { color: '#2F7F7A', pattern: 'knit', patSize: 14, hem: -470, open: 14, neck: -700, buttons: '#D4A43A' },
    bottom: { type: 'saree', color: '#EBDDC3', pattern: 'paisley', pat2: '#F2B8A0', pat3: '#9CC3D8', patSize: 30 },
    feet: { type: 'chappal', color: '#8A4B2E' },
    wrist: { L: ['bangles'], R: ['bangles'] },
    draw: { collar: acc.beads('#D4A43A', 34) },
    rest: { armL: [-4, -48, 0], armR: [4, 48, 0], head: 1 },
    bg: '#B9B08F',
    sheetExpr: ['calm', 'surprised', 'firm', 'motherly', 'worried', 'proud'],
    expressions: { calm: ex('calm'), surprised: ex('shocked'), firm: ex('firm'), motherly: ex('smile', { lid: .35 }), worried: ex('worried'), proud: ex('proud') },
  });
})();
