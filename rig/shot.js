// Screenshot a rig page: node rig/shot.js <page.html?query> <out.png> [width]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [page, out, w] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +(w || 1548), height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  const [file, q] = page.split('?');
  await p.goto('file://' + path.resolve(file) + (q ? '?' + q : ''));
  await p.waitForTimeout(300);
  await p.screenshot({ path: out, fullPage: true });
  if (errs.length) console.log('ERRORS:\n' + errs.join('\n'));
  await b.close();
})();
