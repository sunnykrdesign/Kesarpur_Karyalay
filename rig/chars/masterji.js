/* 09 · Masterji · retired schoolteacher. Thin, bald with white side tufts, round glasses, white moustache,
   cream kurta, brown sweater vest, white dhoti, folded newspaper. */
(function () {
  const { human, ex, prop } = K.flat;
  K.chars.masterji = human({
    name: 'Masterji',
    body: { S: 74, W: 70, belly: 6, legLen: [222, 204], legW: 20, legX: 25, armW: 15, armLen: [150, 130], scale: .92 },
    skin: '#D49B74',
    face: { fw: 56, jw: 54, chin: -800, nose: [18, 15], moustache: 'thin', moustacheColor: '#EDEAE4', browColor: '#EDEAE4', wrinkles: true, age: true, eyeSize: 12.5 },
    hair: { style: 'bald', color: '#EDEAE4' },
    glasses: { shape: 'round', color: '#3a2e26', w: 3.5 },
    top: { type: 'kurta', color: '#EFE6D0', hem: -360, sleeve: 'full', neck: 'mandarin', buttons: 0 },
    overlay: { color: '#7A5236', pattern: 'knit', pat2: '#5C3C26', patSize: 12, hem: -470, open: 0, neck: -720 },
    bottom: { type: 'dhoti', color: '#F6F3EC' },
    feet: { type: 'chappal', color: '#4A3020' },
    draw: { handR: prop('newspaper') },
    rest: { armL: [3, -4, 0], armR: [-10, 30, 0], head: 4, lean: 3 },
    bg: '#BFAE94',
    sheetExpr: ['strict', 'correcting', 'proud', 'shocked', 'advice', 'dozing'],
    expressions: { strict: ex('firm', { lookY: .2 }), correcting: ex('eyebrow', { mouth: 'o' }), proud: ex('proud'), shocked: ex('shocked'), advice: ex('calm', { mouth: 'smile', bL: -4, bR: -4 }), dozing: ex('dozing') },
  });
})();
