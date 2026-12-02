// Render a scene to MP4:  node rig/render.js <scene-name> [out.mp4] [--from 0 --to 3 --still 2.5 --preview]
// Frames are captured from rig/scene.html with Playwright and piped into ffmpeg; line audio and SFX are mixed in.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');

const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const name = args[0] || 'test_nikhil';
const out = path.resolve(args[1] && !args[1].startsWith('--') ? args[1] : `rig/out/${name}.mp4`);
const RIG = __dirname;

(async () => {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const b = await chromium.launch();
  const scale = args.includes('--preview') ? 0.5 : 1;
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.join(RIG, 'scene.html') + `?render&s=${name}`);
  await p.waitForTimeout(400);
  if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
  const info = await p.evaluate(() => sceneInfo());

  const still = opt('still');
  if (still != null) {
    await p.evaluate(t => seek(t), +still);
    const png = out.replace(/\.mp4$/, '') + `_${still}.png`;
    await p.screenshot({ path: png });
    console.log(png); await b.close(); return;
  }

  const from = +(opt('from') || 0), to = Math.min(+(opt('to') || info.duration), info.duration);
  const fps = info.fps, n = Math.round((to - from) * fps);
  const resolve = f => path.isAbsolute(f) ? f : path.join(RIG, f);
  const audio = [...info.audio.map(a => ({ file: resolve(a.file), t: a.start })), ...info.sfx.map(s => ({ file: resolve(s.file), t: s.t, vol: s.vol }))]
    .filter(a => fs.existsSync(a.file) && a.t >= from && a.t < to);

  const ff = ['-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-'];
  audio.forEach(a => ff.push('-i', a.file));
  if (audio.length) {
    const parts = audio.map((a, i) => `[${i + 1}:a]adelay=${Math.round((a.t - from) * 1000)}|${Math.round((a.t - from) * 1000)},volume=${a.vol || 1}[a${i}]`);
    ff.push('-filter_complex', parts.join(';') + ';' + audio.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${audio.length}:normalize=0[aout]`,
      '-map', '0:v', '-map', '[aout]', '-c:a', 'aac', '-b:a', '192k');
  }
  ff.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-t', String(to - from), '-movflags', '+faststart', out);
  const proc = spawn('ffmpeg', ff, { stdio: ['pipe', 'ignore', 'inherit'] });

  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => seek(t), from + i / fps);
    const buf = await p.screenshot({ type: 'jpeg', quality: 92 });
    if (!proc.stdin.write(buf)) await new Promise(r => proc.stdin.once('drain', r));
    if (i % fps === 0) process.stdout.write(`\r${i}/${n} frames  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  proc.stdin.end();
  await new Promise(r => proc.on('close', r));
  console.log(`\n${out}  (${audio.length} audio clip${audio.length === 1 ? '' : 's'})`);
  await b.close();
})();
