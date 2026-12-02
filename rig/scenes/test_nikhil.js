/* Test: Nikhil at his desk, two lines, reactions and a hand-to-head gesture. Timing is faked from the text
   until real ElevenLabs audio is added: give each line  audio: 'audio/x.mp3'  and  alignment: <ElevenLabs JSON>. */
window.SCENE_CHARS = ['nikhil'];
window.makeScene = () => {
  const N = K.chars.nikhil;
  const at = { x: 540, y: 1790, s: 1.42 };
  return {
    fps: 30, duration: 9.5,
    background: svg => K.sets.office(svg),
    foreground: svg => K.sets.desk(svg, 1500),
    captions: svg => K.sets.captions(svg),
    cast: {
      nikhil: {
        def: N,
        keys: [
          { t: 0, ...at, expr: 'deadpan' },
          { t: 0.6, head: -3 },
          { t: 3.6, head: -3, expr: 'deadpan' },
          { t: 3.9, expr: 'shocked', head: 4, lean: -2, ease: 'back' },
          { t: 4.9, expr: 'shocked', head: 4, lean: -2, armR: [-7, 5, 0] },
          { t: 5.4, expr: 'irritated', head: -6, lean: 1, armR: [-160, -92, 10], ease: 'out' },
          { t: 7.9, expr: 'irritated', head: -6, armR: [-160, -92, 10] },
          { t: 8.4, expr: 'smile', head: 3, lean: 0, armR: [-7, 5, 0] },
        ],
      },
    },
    lines: [
      { who: 'nikhil', label: 'Sachiv ji', start: 0.7, end: 3.3, text: 'Main yahan sirf kuch mahine ke liye hoon.' },
      { who: 'nikhil', label: 'Sachiv ji', start: 5.6, end: 7.7, text: 'Ye kaam Sachiv ka nahi hai.' },
    ],
  };
};
