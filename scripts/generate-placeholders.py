"""Generate simple, original SVG placeholder illustrations for the site.

Run: python3 scripts/generate-placeholders.py
Output: public/images/placeholders/*.svg
These are drawn locally (no stock photos). Swap them for real photos of
Veiled Sweets bakes by editing src/config/site.ts.
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "images" / "placeholders"
OUT.mkdir(parents=True, exist_ok=True)

W, H = 800, 1000  # 4:5 portrait, good for Instagram-style tiles

BG = {
    "rose": ("#F6E4DF", "#EBCFC8"),
    "cream": ("#FBF3E6", "#F1E2CA"),
    "caramel": ("#F4E3CC", "#E6C9A3"),
    "sage": ("#EEF0E4", "#DCE0CB"),
    "blush": ("#FAEDEA", "#F0D7D2"),
}


def frame(bg, body, label=None):
    a, b = BG[bg]
    dots = "".join(
        f'<circle cx="{x}" cy="{y}" r="3" fill="#ffffff" opacity="0.55"/>'
        for x in range(60, W, 120)
        for y in range(60, H, 120)
    )
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{label or 'Illustrated placeholder treat'}">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>
  <radialGradient id="glow" cx="0.5" cy="0.45" r="0.55"><stop offset="0" stop-color="#ffffff" stop-opacity="0.7"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/>
{dots}
<rect width="{W}" height="{H}" fill="url(#glow)"/>
<ellipse cx="400" cy="800" rx="290" ry="52" fill="#3B2A22" opacity="0.10"/>
<ellipse cx="400" cy="780" rx="300" ry="58" fill="#FFFDF8"/>
<ellipse cx="400" cy="772" rx="250" ry="40" fill="none" stroke="#E8D8C4" stroke-width="4"/>
{body}
</svg>
'''


def layer_cake(c1="#F7E7DA", c2="#C98B8B", top="#FFFDF8"):
    return f'''
<rect x="210" y="430" width="380" height="330" rx="24" fill="{c1}"/>
<rect x="210" y="560" width="380" height="26" fill="{c2}" opacity="0.85"/>
<rect x="210" y="660" width="380" height="26" fill="{c2}" opacity="0.85"/>
<path d="M210 455 Q210 420 245 420 L555 420 Q590 420 590 455 L590 480 Q560 520 530 480 Q500 525 470 480 Q440 530 410 480 Q380 525 350 480 Q320 530 290 480 Q260 520 230 480 Q215 470 210 480 Z" fill="{top}"/>
<circle cx="300" cy="405" r="24" fill="#B5485A"/><circle cx="400" cy="398" r="26" fill="#B5485A"/><circle cx="500" cy="405" r="24" fill="#B5485A"/>
<path d="M400 372 q8 -22 26 -26" stroke="#5E7A3E" stroke-width="5" fill="none" stroke-linecap="round"/>
'''


def cupcakes():
    def one(cx, frost, cup):
        return f'''
<path d="M{cx-85} 620 L{cx+85} 620 L{cx+62} 760 L{cx-62} 760 Z" fill="{cup}"/>
{''.join(f'<line x1="{cx-60+i*20}" y1="624" x2="{cx-46+i*15}" y2="758" stroke="#ffffff" stroke-opacity="0.35" stroke-width="4"/>' for i in range(7))}
<ellipse cx="{cx}" cy="610" rx="98" ry="42" fill="{frost}"/>
<ellipse cx="{cx}" cy="565" rx="78" ry="40" fill="{frost}"/>
<ellipse cx="{cx}" cy="522" rx="52" ry="34" fill="{frost}"/>
<circle cx="{cx}" cy="482" r="18" fill="#B5485A"/>
<circle cx="{cx-30}" cy="560" r="4" fill="#C08A52"/><circle cx="{cx+28}" cy="590" r="4" fill="#C08A52"/><circle cx="{cx+10}" cy="530" r="4" fill="#ffffff"/>
'''
    return one(285, "#F3D4CF", "#C08A52") + one(515, "#FFF8EE", "#8C5A3C")


def cookies():
    def one(cx, cy, r):
        chips = "".join(
            f'<ellipse cx="{cx+dx}" cy="{cy+dy}" rx="{r*0.09}" ry="{r*0.07}" fill="#4A2E22"/>'
            for dx, dy in [(-r*0.4, -r*0.3), (r*0.3, -r*0.4), (r*0.1, r*0.05), (-r*0.3, r*0.35), (r*0.45, r*0.3), (-r*0.05, -r*0.6)]
        )
        return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#D9A566"/><circle cx="{cx}" cy="{cy}" r="{r*0.86}" fill="#E2B477"/>{chips}'
    return one(300, 650, 120) + one(520, 640, 105) + one(410, 500, 115)


def croissants():
    def one(cx, cy, s):
        return f'''
<g transform="translate({cx} {cy}) scale({s})">
<path d="M-150 30 Q-120 -90 0 -95 Q120 -90 150 30 Q120 55 90 20 Q60 60 30 10 Q0 60 -30 10 Q-60 60 -90 20 Q-120 55 -150 30 Z" fill="#D4924B"/>
<path d="M-90 20 Q-80 -60 -40 -85 M-30 10 Q-20 -70 0 -95 M30 10 Q20 -70 0 -95 M90 20 Q80 -60 40 -85" stroke="#A9682F" stroke-width="7" fill="none" stroke-linecap="round"/>
<ellipse cx="-20" cy="-60" rx="40" ry="10" fill="#F0C27E" opacity="0.6"/>
</g>'''
    return one(330, 700, 1.05) + one(480, 560, 0.9)


def macarons():
    colors = ["#E8B4B8", "#C8D5B0", "#F3D7A6", "#D9C2E0", "#F6E2DC", "#C9A27E"]
    out = ""
    pos = [(260, 700), (400, 710), (540, 700), (330, 600), (470, 600), (400, 500)]
    for (cx, cy), c in zip(pos, colors):
        out += f'''
<ellipse cx="{cx}" cy="{cy+22}" rx="70" ry="26" fill="{c}"/>
<rect x="{cx-64}" y="{cy-4}" width="128" height="18" rx="9" fill="#FFF8EE"/>
<ellipse cx="{cx}" cy="{cy-14}" rx="70" ry="30" fill="{c}"/>
<ellipse cx="{cx-18}" cy="{cy-26}" rx="24" ry="7" fill="#ffffff" opacity="0.45"/>'''
    return out


def tart():
    berries = "".join(
        f'<circle cx="{400+dx}" cy="{600+dy}" r="{r}" fill="{c}"/>'
        for dx, dy, r, c in [
            (-120, 0, 22, "#B5485A"), (-60, -25, 20, "#3E3A6B"), (0, -32, 24, "#B5485A"),
            (60, -25, 20, "#3E3A6B"), (120, 0, 22, "#B5485A"), (-80, 25, 18, "#3E3A6B"),
            (-20, 15, 22, "#B5485A"), (40, 20, 18, "#3E3A6B"), (95, 32, 16, "#B5485A"),
        ]
    )
    return f'''
<path d="M180 610 L230 740 L570 740 L620 610 Z" fill="#D9A566"/>
{''.join(f'<path d="M{200+i*40} 615 L{240+i*34} 738" stroke="#B9844A" stroke-width="6"/>' for i in range(11))}
<ellipse cx="400" cy="610" rx="220" ry="58" fill="#C98F52"/>
<ellipse cx="400" cy="604" rx="196" ry="46" fill="#FFF1D6"/>
{berries}
<path d="M392 548 q10 -24 34 -24 q-6 22 -34 24z" fill="#5E7A3E"/>
'''


def cinnamon_rolls():
    def one(cx, cy, r):
        return f'''
<circle cx="{cx}" cy="{cy}" r="{r}" fill="#C98A4F"/>
<path d="M{cx} {cy} m-6 0 a6 6 0 1 1 12 0 a18 18 0 1 1 -36 0 a30 30 0 1 1 60 0 a{r*0.55} {r*0.55} 0 1 1 -{r*1.1} 0 a{r*0.75} {r*0.75} 0 1 1 {r*1.5} 0" stroke="#8C5A3C" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M{cx-r*0.8} {cy-r*0.2} q{r*0.3} {r*0.4} {r*0.6} 0 q{r*0.3} {r*0.45} {r*0.6} 0 q{r*0.25} {r*0.35} {r*0.5} -{r*0.05}" stroke="#FFFDF8" stroke-width="12" fill="none" stroke-linecap="round" opacity="0.9"/>'''
    return one(300, 660, 110) + one(510, 660, 105) + one(405, 520, 100)


def gift_box():
    return f'''
<rect x="220" y="520" width="360" height="240" rx="16" fill="#FFFDF8"/>
<rect x="200" y="480" width="400" height="70" rx="14" fill="#F3D4CF"/>
<rect x="380" y="480" width="40" height="280" fill="#C98B8B"/>
<path d="M400 480 Q330 400 300 440 Q290 480 400 480 Q470 400 500 440 Q510 480 400 480Z" fill="#C98B8B"/>
<circle cx="400" cy="478" r="16" fill="#A8646A"/>
<text x="400" y="680" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="44" fill="#3B2A22">Veiled Sweets</text>
'''


def brownies():
    out = ""
    for i, (x, y) in enumerate([(220, 620), (410, 620), (315, 500)]):
        out += f'''
<rect x="{x}" y="{y}" width="170" height="130" rx="12" fill="#5A3A2B"/>
<rect x="{x}" y="{y}" width="170" height="34" rx="12" fill="#3F2820"/>
<path d="M{x+20} {y+12} q30 14 60 0 q30 -14 70 4" stroke="#7B523F" stroke-width="5" fill="none"/>
<circle cx="{x+40+i*20}" cy="{y+70}" r="7" fill="#C08A52"/><circle cx="{x+120-i*10}" cy="{y+95}" r="6" fill="#C08A52"/>'''
    return out


def dipped_oreos():
    out = ""
    for i, (cx, cy) in enumerate([(280, 690), (400, 700), (520, 690), (340, 590), (460, 590)]):
        coat = ["#F3D4CF", "#FFFDF8", "#C98B8B", "#FFFDF8", "#F3D4CF"][i]
        out += f'''
<circle cx="{cx}" cy="{cy}" r="62" fill="{coat}"/>
<circle cx="{cx}" cy="{cy}" r="62" fill="none" stroke="#3B2A22" stroke-opacity="0.12" stroke-width="3"/>
<path d="M{cx-40} {cy-10} q20 -16 40 0 q20 16 40 0" stroke="#B5485A" stroke-width="5" fill="none" stroke-linecap="round"/>
<circle cx="{cx-20}" cy="{cy+22}" r="4" fill="#C08A52"/><circle cx="{cx+18}" cy="{cy+18}" r="4" fill="#ffffff"/>'''
    return out


def dipped_pretzels():
    out = ""
    for i, x in enumerate([290, 360, 430, 500]):
        coat = ["#F3D4CF", "#4A2E22", "#FFFDF8", "#C98B8B"][i]
        out += f'''
<g transform="rotate({-8 + i * 5} {x} 600)">
<rect x="{x-14}" y="420" width="28" height="350" rx="14" fill="#C98A4F"/>
<rect x="{x-18}" y="420" width="36" height="260" rx="18" fill="{coat}"/>
<circle cx="{x-6}" cy="470" r="3" fill="#ffffff"/><circle cx="{x+7}" cy="520" r="3" fill="#B5485A"/><circle cx="{x-4}" cy="580" r="3" fill="#C08A52"/>
</g>'''
    return out


def marshmallow_pops():
    out = ""
    for i, (x, y) in enumerate([(300, 520), (400, 480), (500, 520)]):
        coat = ["#F3D4CF", "#FFFDF8", "#E8B4B8"][i]
        out += f'''
<rect x="{x-4}" y="{y+60}" width="8" height="200" rx="4" fill="#FFFDF8" stroke="#E8D8C4" stroke-width="2"/>
<rect x="{x-45}" y="{y-30}" width="90" height="95" rx="18" fill="#FFFFFF"/>
<path d="M{x-45} {y+10} h90 v37 a18 18 0 0 1 -18 18 h-54 a18 18 0 0 1 -18 -18 z" fill="{coat}"/>
<circle cx="{x-15}" cy="{y+35}" r="4" fill="#B5485A"/><circle cx="{x+15}" cy="{y+45}" r="4" fill="#C08A52"/>'''
    return out


def cheesecake_minis():
    out = ""
    for cx, cy in [(290, 690), (510, 690), (400, 580)]:
        out += f'''
<path d="M{cx-70} {cy-20} L{cx+70} {cy-20} L{cx+55} {cy+70} L{cx-55} {cy+70} Z" fill="#FFFDF8" stroke="#E8D8C4" stroke-width="3"/>
<rect x="{cx-70}" y="{cy-30}" width="140" height="22" rx="8" fill="#2F2420"/>
<ellipse cx="{cx}" cy="{cy-40}" rx="60" ry="26" fill="#FFF8EE"/>
<circle cx="{cx-18}" cy="{cy-50}" r="5" fill="#2F2420"/><circle cx="{cx+14}" cy="{cy-44}" r="4" fill="#2F2420"/>
<circle cx="{cx+28}" cy="{cy-58}" r="16" fill="#2F2420"/>'''
    return out


ITEMS = {
    "celebration-cake": ("rose", layer_cake(), "Illustration of a layered celebration cake"),
    "vanilla-cake": ("cream", layer_cake("#FFF4E0", "#C08A52", "#FFFDF8"), "Illustration of a vanilla bean layer cake"),
    "cupcakes": ("blush", cupcakes(), "Illustration of two frosted cupcakes"),
    "cookies": ("caramel", cookies(), "Illustration of chocolate chip cookies"),
    "croissants": ("cream", croissants(), "Illustration of buttery croissants"),
    "macarons": ("sage", macarons(), "Illustration of pastel macarons"),
    "berry-tart": ("rose", tart(), "Illustration of a berry tart"),
    "cinnamon-rolls": ("caramel", cinnamon_rolls(), "Illustration of glazed cinnamon rolls"),
    "gift-box": ("blush", gift_box(), "Illustration of a Veiled Sweets gift box"),
    "brownies": ("cream", brownies(), "Illustration of fudgy brownies"),
    "dipped-oreos": ("blush", dipped_oreos(), "Illustration of candy-dipped cookies"),
    "dipped-pretzels": ("caramel", dipped_pretzels(), "Illustration of dipped pretzel rods"),
    "marshmallow-pops": ("rose", marshmallow_pops(), "Illustration of dipped marshmallow pops"),
    "cheesecake-minis": ("sage", cheesecake_minis(), "Illustration of mini cookies-and-cream cheesecakes"),
}

for name, (bg, body, label) in ITEMS.items():
    (OUT / f"{name}.svg").write_text(frame(bg, body, label))
    print("wrote", name)
