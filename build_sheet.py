#!/usr/bin/env python3
import base64, os, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from chars import MAIN, SUPPORT, ANIMALS

D = os.path.dirname(os.path.abspath(__file__))
I = os.path.join(D, "img", "v4")
b64 = lambda p: "data:image/png;base64," + base64.b64encode(open(p, "rb").read()).decode()
e = html.escape


def card(c, img, big=True):
    plots = ""
    if c.get("plots"):
        plots = "<div class=tags>" + "".join(f"<span>{e(p.strip())}</span>" for p in c["plots"].split("|")) + "</div>"
    return f"""
<div class="card {'big' if big else 'small'}" style="--c:{c['color']}">
  <div class=pic><img src="{b64(img)}"></div>
  <div class=info>
    <div class=nm>{e(c['name'])} <small>Age {e(c['age'])}</small></div>
    <div class=role>{e(c['role'])}</div>{('<div class=based>'+e(c['based'])+'</div>') if c.get('based') else ''}
    <p><b>Look:</b> {e(c['look'])}</p>
    <p><b>Personality:</b> {e(c['persona'])}</p>
    <p class=line>{e(c['line'])}</p>
    <p><b>Voice:</b> {e(c['voice'])}</p>
    {plots}
  </div>
</div>"""


img = lambda c: os.path.join(I, c["img"] + ".png")
main_cards = "".join(card(c, img(c)) for c in MAIN)
sup_cards = "".join(card(c, img(c), False) for c in SUPPORT)
ani_cards = "".join(card(c, img(c)) for c in ANIMALS)
palette = [("#EFE8DA", "Off-white"), ("#B5A27A", "Khaki"), ("#5B7DB1", "Faded blue"),
           ("#6B4F3A", "Dusty brown"), ("#8A9A3B", "Soft green"), ("#8E3B46", "Faded maroon"), ("#F3E6CF", "Kraft cream")]
pal = "".join(f"<div class=sw><i style='background:{h}'></i>{n}<br><small>{h}</small></div>" for h, n in palette)

page = f"""<!doctype html><html><head><meta charset=utf-8><style>
@font-face{{font-family:I;src:url(file:///usr/share/fonts/opentype/inter/Inter-Regular.otf)}}
@font-face{{font-family:I;font-weight:700;src:url(file:///usr/share/fonts/opentype/inter/Inter-Bold.otf)}}
@font-face{{font-family:I;font-weight:900;src:url(file:///usr/share/fonts/opentype/inter/Inter-Black.otf)}}
*{{box-sizing:border-box}} body{{margin:0;background:#F3E6CF;font-family:I,sans-serif;color:#3b2716}}
.wrap{{width:1600px;margin:0 auto;padding:56px 64px}}
header{{text-align:center;margin-bottom:28px}}
header .k{{letter-spacing:.3em;font-size:18px;color:#C0603A;font-weight:700}}
header h1{{font-size:84px;font-weight:900;margin:6px 0;color:#5A3A22}}
header p{{font-size:22px;margin:0;color:#7a5a3a}}
h2{{font-size:38px;font-weight:900;color:#7B1E2B;margin:46px 0 18px;border-bottom:4px dashed #C0603A;padding-bottom:8px}}
.lineup{{width:100%;border-radius:22px;box-shadow:0 10px 30px #5a3a2233;border:6px solid #fff}}
.grid{{display:grid;grid-template-columns:1fr 1fr;gap:26px}}
.grid.s{{grid-template-columns:1fr 1fr 1fr}}
.card{{background:#fffaf0;border-radius:22px;display:flex;overflow:hidden;box-shadow:0 6px 18px #5a3a2222;border-top:12px solid var(--c)}}
.card .pic{{background:#efe0c4;flex:0 0 230px;display:flex;align-items:flex-end;justify-content:center}}
.card.small .pic{{flex-basis:170px}}
.card .pic img{{width:100%;display:block}} .card.big .pic{{align-items:center}}
.info{{padding:20px 24px;font-size:16.5px;line-height:1.45}}
.nm{{font-size:30px;font-weight:900}} .nm small{{font-size:15px;font-weight:700;color:#9a7a5a;margin-left:8px}}
.small .nm{{font-size:24px}} .small .info{{font-size:15px}}
.role{{display:inline-block;background:var(--c);color:#fff;font-weight:700;font-size:14px;padding:4px 12px;border-radius:30px;margin:6px 0 8px;text-shadow:0 1px 2px #0005}}
.based{{font-size:13px;color:#8a6a4a;font-style:italic;margin-bottom:4px}} .info p{{margin:6px 0}} .line{{font-size:20px;font-weight:700;color:#C0603A;font-style:italic}}
.small .line{{font-size:17px}}
.tags{{margin-top:8px}} .tags span{{display:inline-block;background:#F3E6CF;border:1px solid #d9c3a0;border-radius:8px;padding:3px 9px;margin:3px 4px 0 0;font-size:13.5px}}
.cols{{display:grid;grid-template-columns:1fr 1fr 1fr;gap:26px}}
.box{{background:#fffaf0;border-radius:22px;padding:24px 28px;font-size:17px;line-height:1.55;box-shadow:0 6px 18px #5a3a2222}}
.box h3{{margin:0 0 10px;font-size:24px;font-weight:900;color:#5A3A22}} .box ul{{margin:0;padding-left:20px}}
.pal{{display:flex;flex-wrap:wrap;gap:14px}} .sw{{font-size:14px;font-weight:700;width:110px}} .sw i{{display:block;height:54px;border-radius:12px;margin-bottom:6px;border:2px solid #fff;box-shadow:0 2px 6px #0002}} .sw small{{font-weight:400;color:#8a6a4a}}
.rel{{font-size:17px;line-height:1.8}} .rel b{{color:#7B1E2B}}
footer{{text-align:center;margin-top:40px;color:#9a7a5a;font-size:15px}}
</style></head><body><div class=wrap>
<header><div class=k>SLICE-OF-LIFE VILLAGE SERIES · CHARACTER BIBLE</div>
<h1>Kesarpur Karyalay</h1>
<p>A reluctant Sachiv, a small panchayat office, and a village that slowly becomes home.</p></header>

<h2>Main Cast</h2>
<img class=lineup src="{b64(os.path.join(I,'lineup_main.png'))}">
<div style="height:26px"></div><div class=grid>{main_cards}</div>

<h2>Supporting Cast</h2>
<img class=lineup src="{b64(os.path.join(I,'lineup_support.png'))}">
<div style="height:26px"></div><div class="grid s">{sup_cards}</div>

<h2>Village Animals</h2>
<img class=lineup src="{b64(os.path.join(I,'lineup_animals.png'))}" style="width:60%;display:block;margin:0 auto">
<div style="height:26px"></div><div class=grid>{ani_cards}</div>

<h2>Who's Who: Relationships</h2>
<div class="box rel">
<b>Nikhil (Sachiv ji)</b> ↔ <b>Ramesh ji</b>: ego clashes, then a father-son bond<br>
<b>Nikhil</b> + <b>Bablu</b> + <b>Chhotu</b>: the office trio, chai and evening talks<br>
<b>Kamla Devi</b> → slowly takes back her power from <b>Ramesh ji</b><br>
<b>Guddi</b> ↔ <b>Nikhil</b>: shy, unspoken connection<br>
<b>Jagdish</b> → leads the opposition camp against the Pradhan family, with <b>Dhaniram</b> as his rumour supplier; <b>MLA Laddu Singh</b> backs whoever helps him<br>
<b>Pappu</b> → caught between both camps, can't be bought<br>
<b>Chameli</b> (goat) eats the office files; <b>Moti</b> (dog) guards the office, chases Chameli and barks at Jagdish<br>
<b>Block Saheb</b> → Nikhil's boss; <b>Masterji</b>, <b>Amma</b>, <b>Sunita Didi</b>, <b>Lallan</b> → the village around them
</div>

<h2>Art &amp; Production Guide</h2>
<div class=cols>
<div class=box><h3>Visual style</h3><ul>
<li>Layered paper-cut craft, same as the Sharma office series, but GROUNDED: plain clothes, muted colours, deadpan expressions</li>
<li>Off-white die-cut sticker border around characters</li>
<li>Big expressive eyes, rosy cheeks, warm amber light</li>
<li>Sets: panchayat office, chai stall, neem tree chaupal, handpump, fields, Dhaniram's charpai</li>
<li>Animals never talk: only reactions, barks and bleats</li><li>Always attach the character's own sheet as the reference image when generating scenes</li></ul></div>
<div class=box><h3>Colour palette</h3><div class=pal>{pal}</div></div>
<div class=box><h3>Stay original ✔</h3><ul>
<li>Use our names, the village <b>Kesarpur</b> and our own designs</li>
<li>Job titles (Sachiv ji, Pradhan ji, Up-Pradhan, Pradhan-pati) are generic and free to use</li>
<li>Don't use any existing show's title, character names, village name, music or logo</li>
<li>Don't draw characters to resemble real actors</li>
<li>Don't recreate famous scenes; write your own situations</li>
<li>Caption idea: "An original village comedy"</li></ul></div>
</div>

<h2>Starter Episode Ideas (30–35s)</h2>
<div class=cols>
<div class=box><h3>1 · Pehla Din</h3>Nikhil arrives on his first day: no electricity, no network, a locked office. Chhotu: "Chai pee lijiye, sab ho jayega."</div>
<div class=box><h3>2 · Signature</h3>Ramesh ji signs a file "on behalf of" Pradhan ji. Kamla Devi quietly takes the pen and signs it herself.</div>
<div class=box><h3>3 · Exam vs Gaon</h3>Nikhil tries to study for his exam. The whole village keeps knocking on the office door with problems.</div>
<div class=box><h3>4 · Gram Sabha</h3>Jagdish turns a simple meeting about a handpump into a full village drama. Dhaniram supplies the rumours.</div>
<div class=box><h3>5 · Chhat pe Chai</h3>Evening on the office roof: Nikhil, Bablu and Chhotu, one cup of chai and one honest line.</div>
<div class=box><h3>6 · Saheb ka Daura</h3>Block Saheb is coming. The office has 10 minutes to find every missing register. Chameli is already chewing one.</div>
</div>
<footer>Kesarpur Karyalay · Character Bible v4 · Illustrations generated in ElevenLabs</footer>
</div></body></html>"""
out = os.path.join(D, "sheet.html")
open(out, "w").write(page)
print(out)
