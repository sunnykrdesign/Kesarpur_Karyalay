# Kesarpur Karyalay

An original village panchayat comedy series of illustrated characters for Instagram reels, in a layered paper-cut style.
The illustrations were generated in ElevenLabs, and the sheets were assembled locally.


A reluctant Sachiv, a small panchayat office, and a village that slowly becomes home.
The names, faces and storylines are our own. Only generic job titles (Sachiv ji, Pradhan ji, Up-Pradhan, Pradhan-pati, Sahayak) are used.

| Sheet | File |
|---|---|
| Group character bible v4 (all sheets + animals) | `sheets/Kesarpur_Character_Sheet.jpg` / `.pdf` |
| 01 · Nikhil · Sachiv ji | `sheets/CharSheet_01_Sachiv_ji.jpg` / `.pdf` |
| 02 · Bablu · Up-Pradhan | `sheets/CharSheet_02_Bablu_Up-Pradhan.jpg` / `.pdf` |
| 03 · Ramesh ji · Pradhan-pati | `sheets/CharSheet_03_Ramesh_ji.jpg` / `.pdf` |
| 04 · Kamla Devi · Pradhan ji | `sheets/CharSheet_04_Kamla_Devi.jpg` / `.pdf` |
| 05 · Jagdish (main rival) | `sheets/CharSheet_05_Jagdish.jpg` / `.pdf` |
| 06 · Chhotu · Sahayak | `sheets/CharSheet_06_Chhotu.jpg` / `.pdf` |
| 07 · Guddi · Pradhan's niece | `sheets/CharSheet_07_Guddi.jpg` / `.pdf` |
| 08 · Pappu · the accidental star | `sheets/CharSheet_08_Pappu.jpg` / `.pdf` |
| 09 · Chameli · the goat | `sheets/CharSheet_09_Chameli_Goat.jpg` / `.pdf` |
| 10 · Moti · the dog | `sheets/CharSheet_10_Moti_Dog.jpg` / `.pdf` |

Every main character now has an individual sheet.

### Files
- `chars.py`: group cast data (main and supporting cast)
- `sheets.py`: per-character sheet data (outfit, palette, traits, lines, drawing rules)
- `img/`: illustrations
  - `*_model.png`: per-character model sheets
  - `v4/`: full-body crops and lineups used by the group bible (v4)
  - `main.png`, `support.png`, `m*.png`, `s*.png`: earlier v3 lineups and crops
  - `v2/`: earlier colourful version
- `build_sheet.py`, `build_single.py`, `render.js`: HTML → PNG/PDF builders

### Rebuild
```bash
python3 build_sheet.py                                   # -> sheet.html
python3 build_single.py img/kamla_model.png CharSheet_04_Kamla_Devi kamla
node render.js "$PWD/CharSheet_04_Kamla_Devi.html" "$PWD/CharSheet_04_Kamla_Devi"   # -> .png + .pdf
```
Requirements: Python 3, Node and Playwright (Chromium), and the Inter font at `/usr/share/fonts/opentype/inter/`.
The sheet keys are `sachiv`, `bablu`, `ramesh`, `kamla`, `jagdish`, `chhotu`, `guddi`, `pappu`, `chameli` and `moti`.

## Episodes

| Ep | Title | File | How it's made |
|---|---|---|---|
| 1 | Pehla Din (72s, 9:16) | `anim/ep1/Kesarpur_Ep1_Pehla_Din.mp4` | Puppets cut from the sheets (`anim/cutout.py`) on code-drawn sets (`anim/ep1/render_ep1.py`). ElevenLabs only for voices, a 25s music loop and 3 animal SFX (`anim/ep1/assets/`); other SFX are synthesised. |

Voices: Nikhil – Rohit Kumar · Bablu – Bhola (gruff, comic) · Chhotu – Guddu (cheerful).
Re-render: `python3 anim/cutout.py && python3 anim/ep1/render_ep1.py` (trimmed voice WAVs are rebuilt automatically into `anim/work/ep1/`).
