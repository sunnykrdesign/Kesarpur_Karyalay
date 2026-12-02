/* 11 · Sunita Didi · ASHA worker. Neat braid, pink saree with dots and the pallu across the chest, bindi,
   sling bag, register, bangles. Brisk and kind. */
(function () {
  const { human, ex, acc, prop } = K.flat;
  K.chars.sunita = human({
    name: 'Sunita Didi (ASHA)',
    body: { S: 70, W: 68, belly: 4, legLen: [222, 204], legW: 21, legX: 23, armW: 15, armLen: [146, 128], scale: .92 },
    skin: '#D9996F',
    face: { fw: 55, jw: 54, chin: -800, nose: [15, 12], eyeSize: 14, browD: 'M-20 3 C-16 -4 -2 -7 10 -6 C17 -5 21 -2 21 3 C12 0 2 0 -6 2 C-12 3 -17 5 -20 5Z' },
    hair: { style: 'braid', color: '#241A16' },
    bindi: { r: 5, color: '#B8231C' }, earrings: { r: 4, color: '#D4A43A' },
    top: { type: 'blouse', color: '#C04A6A', sleeve: 'half', neck: 'round', buttons: 0 },
    bottom: { type: 'saree', color: '#E58AA6', pattern: 'dots', pat2: '#FBE3EA', patSize: 22 },
    feet: { type: 'sandal', color: '#6B3A2A' },
    wrist: { L: ['bangles'], R: ['bangles'] },
    draw: { torso: acc.all(acc.pallu('#E58AA6', '#C04A6A', { pattern: 'dots', pat2: '#FBE3EA', patSize: 22 }), acc.satchel('#5A3A24', '#3F6E8C')), handL: prop('register', { color: '#2E7D6B' }) },
    rest: { armL: [-4, -50, 0], armR: [-3, 6, 0], head: 2 },
    bg: '#D3B1A6',
    sheetExpr: ['brisk', 'smile', 'serious', 'annoyed', 'surprised', 'proud'],
    expressions: { brisk: ex('talking', { lid: .3 }), smile: ex('smile'), serious: ex('serious'), annoyed: ex('scold', { lookX: -.5 }), surprised: ex('shocked'), proud: ex('proud') },
  });
})();
