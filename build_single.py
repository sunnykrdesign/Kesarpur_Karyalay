#!/usr/bin/env python3
"""python3 build_single.py <model.png> <out_basename> <sheet_key>"""
import base64, html, os, sys
D = os.path.dirname(os.path.abspath(__file__))
img, out = sys.argv[1], sys.argv[2]
e = html.escape
b64 = "data:image/png;base64," + base64.b64encode(open(img, "rb").read()).decode()

sys.path.insert(0, D)
from sheets import SHEETS
C = SHEETS[sys.argv[3]]

pal = "".join(f"<div class=sw><i style='background:{h}'></i>{e(n)}<small>{h}</small></div>" for h, n in C["palette"])
outfit = "".join(f"<tr><th>{e(k)}</th><td>{e(v)}</td></tr>" for k, v in C["outfit"])
traits = "".join(f"<span>{e(t)}</span>" for t in C["traits"])
lines = "".join(f"<p class=q>{e(l)}</p>" for l in C["lines"])
expr = " · ".join(e(x) for x in C["expr"])
sets = "".join(f"<li>{e(s)}</li>" for s in C["sets"])
rel = "".join(f"<tr><th>{e(a)}</th><td>{e(b)}</td></tr>" for a, b in C["rel"])

page = f"""<!doctype html><html><head><meta charset=utf-8><style>
@font-face{{font-family:I;src:url(file:///usr/share/fonts/opentype/inter/Inter-Regular.otf)}}
@font-face{{font-family:I;font-weight:700;src:url(file:///usr/share/fonts/opentype/inter/Inter-Bold.otf)}}
@font-face{{font-family:I;font-weight:900;src:url(file:///usr/share/fonts/opentype/inter/Inter-Black.otf)}}
*{{box-sizing:border-box}} body{{margin:0;background:#F3E6CF;font-family:I,sans-serif;color:#3b2716}}
.wrap{{width:1600px;padding:48px 56px}}
.top{{display:flex;align-items:flex-end;justify-content:space-between;border-bottom:5px solid {C['color']};padding-bottom:14px;margin-bottom:24px}}
.k{{letter-spacing:.3em;font-size:16px;color:#8a6a4a;font-weight:700}}
h1{{font-size:78px;font-weight:900;margin:4px 0 0;line-height:1}} h1 span{{color:{C['color']}}}
.role{{font-size:22px;font-weight:700;color:#6b4f3a;margin-top:8px}} .insp{{font-style:italic;color:#8a6a4a;font-size:16px}}
.age{{font-size:20px;font-weight:700;background:{C['color']};color:#fff;padding:8px 18px;border-radius:30px}}
.hero{{width:100%;border-radius:22px;border:6px solid #fff;box-shadow:0 10px 30px #5a3a2233;display:block}}
.cap{{text-align:center;font-size:16px;color:#8a6a4a;margin:10px 0 26px}}
.g{{display:grid;grid-template-columns:1fr 1fr 1fr;gap:24px}}
.b{{background:#fffaf0;border-radius:20px;padding:22px 26px;box-shadow:0 6px 18px #5a3a2222;font-size:17px;line-height:1.5}}
.b h3{{margin:0 0 12px;font-size:22px;font-weight:900;color:{C['color']};text-transform:uppercase;letter-spacing:.06em}}
table{{border-collapse:collapse;width:100%}} th{{text-align:left;vertical-align:top;padding:5px 12px 5px 0;width:110px;color:#6b4f3a}} td{{padding:5px 0}}
.tags span{{display:inline-block;background:#efe3c9;border-radius:8px;padding:5px 11px;margin:0 6px 6px 0;font-weight:700;font-size:15px}}
.q{{font-size:20px;font-weight:700;font-style:italic;color:#a0522d;margin:6px 0}}
.pal{{display:flex;gap:12px;flex-wrap:wrap}} .sw{{width:118px;font-size:14px;font-weight:700}} .sw i{{display:block;height:52px;border-radius:12px;margin-bottom:6px;border:2px solid #fff;box-shadow:0 2px 6px #0002}} .sw small{{display:block;font-weight:400;color:#8a6a4a}}
ul{{margin:0;padding-left:20px}} .span2{{grid-column:span 2}}
footer{{text-align:center;color:#9a7a5a;font-size:14px;margin-top:28px}}
</style></head><body><div class=wrap>
<div class=top><div><div class=k>KESARPUR KARYALAY · CHARACTER SHEET</div>
<h1>{e(C['name'])} <span>· {e(C['title'])}</span></h1>
<div class=role>{e(C['role'])}</div><div class=insp>{e(C['inspired'])}</div></div>
<div class=age>Age {e(C['age'])}</div></div>
<img class=hero src="{b64}">
<div class=cap>Full body (left) · Expressions: {expr}</div>
<div class=g>
<div class="b span2"><h3>Personality</h3>{e(C['persona'])}<div class=tags style="margin-top:12px">{traits}</div></div>
<div class=b><h3>Signature lines</h3>{lines}</div>
<div class=b><h3>Outfit &amp; look</h3><table>{outfit}</table></div>
<div class=b><h3>Colour palette</h3><div class=pal>{pal}</div></div>
<div class=b><h3>Voice</h3>{e(C['voice'])}<h3 style="margin-top:18px">Usual sets</h3><ul>{sets}</ul></div>
<div class="b span2"><h3>Relationships</h3><table>{rel}</table></div>
<div class=b><h3>Drawing rules</h3><ul><li>Always attach this sheet's image as the reference</li>{''.join('<li>'+e(r)+'</li>' for r in C['rules'])}<li>Original face design, not based on any real actor</li></ul></div>
</div>
<footer>Kesarpur Karyalay · Character Sheet {C["num"]} · {e(C["name"])}</footer>
</div></body></html>"""
html_path = os.path.join(D, out + ".html")
open(html_path, "w").write(page)
print(html_path)
