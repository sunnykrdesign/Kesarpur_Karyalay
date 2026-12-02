const { chromium } = require('playwright');
(async () => {
  const [,, html, base] = process.argv;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1.5 });
  await p.goto('file://' + html); await p.waitForTimeout(600);
  await p.screenshot({ path: base + '.png', fullPage: true });
  const h = await p.evaluate(() => document.body.scrollHeight);
  await p.pdf({ path: base + '.pdf', width: '1600px', height: h + 'px', printBackground: true });
  await b.close();
})();
