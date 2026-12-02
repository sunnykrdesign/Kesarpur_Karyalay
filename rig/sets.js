/* Paper-cut sets and caption strip, drawn in code (1080x1920 vertical frame). */
(function () {
  const { el, g } = K;
  const layer = (p, d, fill, extra) => el('path', Object.assign({ d, fill, filter: 'url(#k-set)' }, extra || {}), p);

  function setDefs(svg) {
    if (svg.querySelector('#k-set')) return;
    const d = svg.querySelector('defs') || el('defs', {}, svg);
    d.insertAdjacentHTML('beforeend', `
      <filter id="k-set" x="-5%" y="-5%" width="110%" height="115%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="5"/><feOffset dx="4" dy="7" result="b"/>
        <feFlood flood-color="#3b2414" flood-opacity=".25"/><feComposite in2="b" operator="in" result="sh"/>
        <feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <linearGradient id="k-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9D3A6"/><stop offset="1" stop-color="#DDBF8C"/></linearGradient>
      <radialGradient id="k-light" cx=".5" cy=".25" r=".7"><stop offset="0" stop-color="#FFE2A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE2A8" stop-opacity="0"/></radialGradient>`);
  }

  // Panchayat office interior: lime-washed wall, window, file racks, notice board, ceiling fan, desk edge.
  function office(svg) {
    setDefs(svg);
    const L = g(svg, { filter: 'url(#k-paper)' });
    el('rect', { width: 1080, height: 1920, fill: 'url(#k-wall)' }, L);
    el('rect', { y: 1180, width: 1080, height: 740, fill: '#B99868' }, L);           // floor
    layer(L, 'M0 1170 L1080 1170 L1080 1196 L0 1196Z', '#8C6A44');                  // skirting
    el('rect', { y: 0, width: 1080, height: 120, fill: '#D6B985' }, L);
    // window with bars and green outside
    layer(L, 'M640 330 L960 330 L960 720 L640 720Z', '#7E5A3A');
    el('rect', { x: 662, y: 352, width: 276, height: 346, fill: '#A9C27A' }, L);
    el('path', { d: 'M662 560 Q760 500 860 540 T938 520 L938 698 L662 698Z', fill: '#7F9E55' }, L);
    el('circle', { cx: 880, cy: 420, r: 34, fill: '#FFE7A6' }, L);
    for (let x = 690; x < 940; x += 42) el('rect', { x, y: 352, width: 8, height: 346, fill: '#55565C' }, L);
    // metal file rack, left
    layer(L, 'M60 520 L380 520 L380 1180 L60 1180Z', '#6F7378');
    const files = ['#B8463F', '#3F6E8C', '#C99A3E', '#5E7A46', '#8B4A6B', '#B8463F', '#3F6E8C'];
    for (let r = 0; r < 4; r++) {
      el('rect', { x: 72, y: 540 + r * 160, width: 296, height: 140, fill: '#4D5156' }, L);
      let x = 80;
      for (let i = 0; i < 6; i++) {
        const w = 34 + ((r * 7 + i * 13) % 4) * 6, h = 100 + ((i * 17 + r * 5) % 4) * 10;
        el('rect', { x, y: 540 + r * 160 + 140 - h, width: w, height: h, rx: 3, fill: files[(i + r) % files.length], filter: 'url(#k-set)' }, L);
        el('rect', { x: x + 6, y: 540 + r * 160 + 140 - h + 14, width: w - 12, height: 12, fill: '#F3E6CF', opacity: .7 }, L);
        x += w + 6;
      }
      el('rect', { x: 64, y: 680 + r * 160, width: 312, height: 10, fill: '#8A8F95' }, L);
    }
    // notice board
    layer(L, 'M430 380 L590 380 L590 560 L430 560Z', '#9C6B3E');
    el('rect', { x: 444, y: 394, width: 132, height: 152, fill: '#C9A06A' }, L);
    [['#F7F0E1', 452, 404, 60, 70], ['#F2D27C', 520, 410, 48, 56], ['#F7F0E1', 498, 476, 66, 60]].forEach(([c, x, y, w, h]) => {
      el('rect', { x, y, width: w, height: h, fill: c, transform: `rotate(${(x % 7) - 3} ${x} ${y})` }, L);
      el('circle', { cx: x + w / 2, cy: y + 6, r: 4, fill: '#B8463F' }, L);
    });
    // wall calendar text-free and a framed portrait shape
    layer(L, 'M150 250 L290 250 L290 420 L150 420Z', '#F3E6CF');
    el('rect', { x: 150, y: 250, width: 140, height: 40, fill: '#B8463F' }, L);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) el('rect', { x: 162 + j * 25, y: 304 + i * 26, width: 16, height: 14, fill: '#D8C6A6' }, L);
    // ceiling fan
    el('rect', { x: 536, y: 0, width: 8, height: 160, fill: '#5A5A5E' }, L);
    layer(L, 'M480 160 L600 160 L590 190 L490 190Z', '#6B6B70');
    layer(L, 'M300 178 Q420 160 500 172 L500 182 Q420 192 300 188Z', '#7A7A80');
    layer(L, 'M580 172 Q660 160 780 178 L780 188 Q660 192 580 182Z', '#7A7A80');
    el('rect', { width: 1080, height: 1920, fill: 'url(#k-light)' }, L);
  }

  // Desk in the foreground that hides lower bodies for talking shots.
  function desk(svg, y) {
    y = y || 1480;
    const L = g(svg, { filter: 'url(#k-paper)' });
    layer(L, `M-20 ${y} L1100 ${y} L1100 1940 L-20 1940Z`, '#8A5A34');
    el('rect', { x: -20, y, width: 1120, height: 34, fill: '#A87146' }, L);
    layer(L, `M120 ${y - 70} L330 ${y - 70} L330 ${y} L120 ${y}Z`, '#E9DCC0');               // file stack
    layer(L, `M130 ${y - 110} L320 ${y - 110} L320 ${y - 70} L130 ${y - 70}Z`, '#3F6E8C');
    layer(L, `M760 ${y - 64} Q800 ${y - 84} 840 ${y - 64} L834 ${y} L766 ${y}Z`, '#C9CDD2');   // steel glass
    el('rect', { x: 772, y: y - 52, width: 56, height: 22, fill: '#B07A45', opacity: .85 }, L);
  }

  // Caption strip: Hinglish line on a paper slip. Returns an updater for the scene runner.
  function captions(svg) {
    const G = g(svg, { opacity: 0 });
    const bg = el('rect', { x: 90, y: 1650, width: 900, height: 120, rx: 22, fill: '#FFF8EC', filter: 'url(#k-set)' }, G);
    const t = el('text', { x: 540, y: 1724, 'text-anchor': 'middle', 'font-family': 'Inter, sans-serif', 'font-weight': 800, 'font-size': 42, fill: '#2B1C10' }, G);
    const who = el('text', { x: 130, y: 1640, 'font-family': 'Inter, sans-serif', 'font-weight': 800, 'font-size': 30, fill: '#8E2B36' }, G);
    return ln => {
      if (!ln) { G.setAttribute('opacity', 0); return; }
      G.setAttribute('opacity', 1);
      t.textContent = ln.text.replace(/^"|"$/g, '');
      const w = Math.min(980, Math.max(400, t.getComputedTextLength() + 90));
      bg.setAttribute('x', 540 - w / 2); bg.setAttribute('width', w);
      who.setAttribute('x', 540 - w / 2 + 24);
      who.textContent = ln.label || '';
    };
  }

  K.sets = { office, desk, captions, setDefs };
})();
