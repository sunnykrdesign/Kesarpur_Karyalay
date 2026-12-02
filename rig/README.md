# Code rig: animate the cast without paying for animation

Each character is rebuilt as layered SVG with jointed parts, so poses, expressions and mouth shapes are all set from code.
Scenes are written as small timeline files and rendered to a 1080×1920 MP4. Audio, meaning voices and sound effects, comes from ElevenLabs.

**Status:** only Nikhil (Sachiv ji) is built so far. He's the prototype for the other 15.

## Files
| File | What it is |
|---|---|
| `kesarpur.js` | Engine: the `Character` class, eyes, brows, the 9 mouth shapes, expression tweening, auto-blink, timeline, lip sync |
| `chars/nikhil.js` | Nikhil's drawing, rest pose and 6 expressions (deadpan, shocked, irritated, smile, tired, suspicious) |
| `sets.js` | Paper-cut sets drawn in code (office, desk) and the caption strip |
| `scenes/*.js` | One file per scene: cast, keyframes, dialogue lines, SFX |
| `scene.html` | Open it in a browser to scrub and play a scene (`scene.html?s=test_nikhil`) |
| `model_sheet.html` | The rig's model sheet: full body, expressions and mouth shapes (`?c=nikhil`) |
| `render.js` | Scene → MP4 (Playwright frames piped into ffmpeg, audio mixed in) |

## Render
```bash
node rig/render.js test_nikhil                      # -> rig/out/test_nikhil.mp4
node rig/render.js test_nikhil out.png --still 6.5  # one frame, for checking a pose
node rig/render.js test_nikhil --from 3 --to 6      # just part of a scene
```

## Writing a scene
```js
cast: { nikhil: { def: K.chars.nikhil, keys: [
  { t: 0,   x: 540, y: 1790, s: 1.42, expr: 'deadpan' },
  { t: 3.9, expr: 'shocked', head: 4, lean: -2, ease: 'back' },
  { t: 5.4, expr: 'irritated', armR: [-160, -92, 10] },    // shoulder, elbow, hand (degrees)
]}},
lines: [{ who: 'nikhil', label: 'Sachiv ji', start: 0.7, end: 3.3, text: 'Main yahan sirf kuch mahine ke liye hoon.',
          audio: 'audio/ep1_l1.mp3', alignment: { /* ElevenLabs timestamps JSON */ } }],
sfx: [{ t: 3.9, file: 'audio/sting.mp3', vol: 0.8 }],
```
- **Pose values:** `x`, `y`, `s` (scale), `flip`, `lean`, `head`, `nod`, `armL`/`armR` `[shoulder, elbow, hand]`, `legL`/`legR` `[hip, knee, foot]`, `expr`.
- **Between keys:** values tween with `ease` (`inOut`, `out`, `in`, `back`, `snap`, `linear`).
- **Expressions:** cross-fade in 0.14 s.
- **Automatic:** blinking, breathing and the small head bob while talking.

## Lip sync from ElevenLabs
Mouth shapes follow the Rhubarb set: A (M/B/P) · B · C (E) · D (A) · E (O) · F (U/W) · G (F/V) · H (L) · X (rest).
1. Make the line in ElevenLabs.
2. Get its timing in one of these ways:
   - the text-to-speech *with timestamps* endpoint;
   - the *forced alignment* endpoint, with the audio and the text;
   - Rhubarb Lip Sync on the audio.
3. Put the JSON on the line as `alignment` (ElevenLabs) or `cues: K.rhubarbToCues(json, start)` (Rhubarb).
4. Without either one, timing is guessed from the text, which is good enough for blocking a scene.

## Adding a character
Copy `chars/nikhil.js` and redraw the parts in `build()`. Keep the part names, because the engine drives them:
`upper`, `head`, `armL/R`, `legL/R`, `eyeL/R`, `browL/R`, `mouth`, `blushL/R`.
Then add the expressions from their sheet in `sheets.py`.
