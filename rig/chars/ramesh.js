/* 03 · Ramesh ji · Pradhan-pati. Stocky, round belly, peach check half-sleeve shirt (untucked), grey-templed swept hair,
   salt-and-pepper moustache, red kalava, hands-on-hips stance. */
(function () {
  const { human, ex } = K.flat;
  K.chars.ramesh = human({
    name: 'Ramesh ji (Pradhan-pati)',
    body: { S: 92, W: 96, belly: 32, legLen: [206, 192], legW: 28, legX: 34, armW: 21, armLen: [148, 130], scale: .95 },
    skin: '#D9966C',
    face: { fw: 62, jw: 66, nose: [20, 16], moustache: 'thick', moustacheColor: '#8C8C8C', age: true, browColor: '#3a3532' },
    hair: { style: 'swept', color: '#1C1A19', grey: '#A29C96' },
    top: { type: 'shirt', color: '#E9C9B0', pattern: 'check', pat2: '#FFF3E8', patSize: 16, sleeve: 'half', hem: -440 },
    bottom: { type: 'trousers', color: '#4A3A2C' },
    feet: { type: 'chappal', color: '#6B4226' },
    wrist: { R: ['kalava'] },
    rest: { armL: [38, -73, 0], armR: [-38, 73, 0], head: -2 },
    bg: '#C2A58A',
    sheetExpr: ['sly', 'shocked', 'scolding', 'proud', 'worried', 'fatherly'],
    expressions: { sly: ex('sly'), shocked: ex('shocked'), scolding: ex('scold', { mouth: 'shout' }), proud: ex('proud'), worried: ex('worried'), fatherly: ex('smile', { lid: .4 }) },
  });
})();
