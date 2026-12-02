/* 06 · Guddi · the Pradhan's daughter, college student. Slim, very long hair over one shoulder, wine dotted kurta,
   cream knit jacket, jeans, small bindi, silver studs, notebook. */
(function () {
  const { human, ex, prop } = K.flat;
  K.chars.guddi = human({
    name: 'Guddi',
    body: { S: 66, W: 64, belly: 0, legLen: [230, 210], legW: 20, legX: 22, armW: 15, armLen: [146, 128], scale: .92, headScale: 1.04 },
    skin: '#EAAE88',
    face: { fw: 54, jw: 52, chin: -800, nose: [14, 11], eyeSize: 14, cheek: '#EE8C7C', browD: 'M-20 3 C-16 -4 -2 -7 10 -6 C17 -5 21 -2 21 3 C12 0 2 0 -6 2 C-12 3 -17 5 -20 5Z' },
    hair: { style: 'long', color: '#3A2A22' },
    bindi: { r: 3.5, color: '#8E2A5A' }, earrings: { r: 3.5, color: '#D7DCE2' },
    top: { type: 'kurta', color: '#8E2A5A', pattern: 'dots', pat2: '#F4E9EE', patSize: 16, hem: -390, neck: 'round', buttons: 0, sleeve: 'full' },
    armTop: { color: '#EFE6D2', pattern: 'knit', pat2: '#CFC3A8', patSize: 12 },
    overlay: { color: '#EFE6D2', pattern: 'knit', pat2: '#CFC3A8', patSize: 12, hem: -470, open: 24, neck: -690 },
    bottom: { type: 'jeans', color: '#3C4E6B' },
    feet: { type: 'sandal', color: '#7A3A2A' },
    wrist: { L: ['gold'] },
    draw: { handL: prop('notebook') },
    rest: { armL: [-2, -46, 0], armR: [-4, 6, 0], head: -3 },
    bg: '#C9A9A6',
    sheetExpr: ['talking', 'serious', 'shy', 'eyebrow', 'laugh', 'worried'],
    expressions: { talking: ex('talking'), serious: ex('serious'), shy: ex('shy'), eyebrow: ex('eyebrow'), laugh: ex('laugh'), worried: ex('worried') },
  });
})();
