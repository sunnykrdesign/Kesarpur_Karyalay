/* 12 · Lallan · postman and gossip. Khaki cap and uniform, half sleeves, thick moustache, leather mail bag, letter. */
(function () {
  const { human, ex, acc, prop } = K.flat;
  K.chars.lallan = human({
    name: 'Lallan (postman)',
    body: { S: 80, W: 82, belly: 16, legLen: [216, 198], legW: 25, legX: 30, armW: 18, armLen: [148, 130], scale: .95 },
    skin: '#C8875E',
    face: { fw: 58, jw: 62, nose: [19, 16], moustache: 'thick', moustacheColor: '#2A221E', eyeSize: 14 },
    hair: { style: 'cap', color: '#2A221E', capColor: '#9C8A60', capBand: '#6B5A38', visor: '#3a3022' },
    top: { type: 'shirt', color: '#B5A27A', sleeve: 'half', pocket: true, buttonColor: '#C9A44A' },
    bottom: { type: 'trousers', color: '#A8956C' },
    belt: '#4A3020',
    feet: { type: 'shoe', color: '#3a2a1e' },
    draw: { torso: acc.satchel('#6B4226', '#8A5A34', '#6B4226'), handR: prop('letter') },
    rest: { armL: [4, -6, 0], armR: [-20, 50, 0], head: 4 },
    bg: '#B6A98A',
    sheetExpr: ['gossip', 'surprised', 'nosy', 'grin', 'whisper', 'worried'],
    expressions: { gossip: ex('sly', { mouth: 'grin' }), surprised: ex('shocked'), nosy: ex('suspicious', { lookX: -.8 }), grin: ex('grin'), whisper: ex('sly', { mouth: 'o', lookX: .8 }), worried: ex('worried') },
  });
})();
