#!/usr/bin/env python3
"""
generate_hobbies_scene.py
-------------------------
Generates the layered SVG backdrop for the Hobbies section
("Dreamy Sky City": one-point-perspective skyscraper canyon, a huge pink cloud with
a hovering drum, floating orange panels, a wet mirror plaza and a lone umbrella figure).

Why a script: every building, window, floor line and reflection is computed from ONE
pinhole camera (see proj/refl below), so nothing is hand-placed and nothing drifts.
All layers share the same 1600x900 canvas, so when the page draws them with
`background-size: cover` they line up pixel for pixel.

Usage:   python3 generate_hobbies_scene.py [output_dir]
Default: public/scenes/hobbies
Only the Python standard library is needed. Output is deterministic (fixed seeds).
"""

import math
import os
import random
import sys

# ───────────────────────────── Camera ─────────────────────────────
W, H = 1600, 900            # canvas
CX, H0 = 800.0, 600.0       # vanishing point (screen)
F = 900.0                   # focal length in px
CAMH = 1.7                  # camera height above the ground (world units)
CORR = 16.0                 # half width of the street between the towers
NB = 10                     # depth buckets for wall gradients

OUT = sys.argv[1] if len(sys.argv) > 1 else "public/scenes/hobbies"


def proj(X, Y, Z):
    """world (X right, Y up, Z forward) -> screen"""
    return (CX + F * X / Z, H0 - F * (Y - CAMH) / Z)


def refl(X, Y, Z):
    """same point mirrored in the ground plane (wet floor reflection)"""
    return proj(X, -Y, Z)


# ───────────────────────────── Helpers ─────────────────────────────
def fmt(v):
    s = f"{v:.1f}"
    if s.endswith(".0"):
        s = s[:-2]
    return "0" if s == "-0" else s


def hx(c):
    return tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))


def to_hex(rgb):
    return "#%02x%02x%02x" % tuple(max(0, min(255, round(v))) for v in rgb)


def mix(a, b, t):
    A, B = hx(a), hx(b)
    return to_hex([A[i] + (B[i] - A[i]) * t for i in range(3)])


def ramp(stops, l):
    for i in range(len(stops) - 1):
        p0, c0 = stops[i]
        p1, c1 = stops[i + 1]
        if l <= p1:
            return mix(c0, c1, (l - p0) / (p1 - p0) if p1 > p0 else 0)
    return stops[-1][1]


def quad(pts):
    return "M" + "L".join(f"{fmt(x)} {fmt(y)}" for x, y in pts) + "Z"


def inside(pt, poly):
    x, y = pt
    c = False
    n = len(poly)
    for i in range(n):
        x1, y1 = poly[i]
        x2, y2 = poly[(i + 1) % n]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


def svg(inner, defs=""):
    d = f"<defs>{defs}</defs>" if defs else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
        f'width="{W}" height="{H}" preserveAspectRatio="xMidYMid slice">{d}{inner}</svg>'
    )


def write(name, content):
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(content)
    kb = os.path.getsize(path) / 1024
    print(f"  {name:<14} {kb:7.1f} KB")


# ───────────────────────────── Sky + stars ─────────────────────────────
def sky():
    defs = (
        '<linearGradient id="sg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="620">'
        '<stop offset="0" stop-color="#0d1688"/><stop offset=".3" stop-color="#2b45c8"/>'
        '<stop offset=".55" stop-color="#6b8cf2"/><stop offset=".78" stop-color="#c9b6ff"/>'
        '<stop offset="1" stop-color="#ffd2e8"/></linearGradient>'
        '<radialGradient id="hz" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff0f8" stop-opacity=".95"/>'
        '<stop offset="1" stop-color="#fff0f8" stop-opacity="0"/></radialGradient>'
    )
    inner = (
        f'<rect width="{W}" height="{H}" fill="url(#sg)"/>'
        f'<ellipse cx="{CX:.0f}" cy="585" rx="560" ry="210" fill="url(#hz)"/>'
    )
    return svg(inner, defs)


def stars(seed, n):
    r = random.Random(seed)
    out = []
    for _ in range(n):
        x, y = r.uniform(0, W), r.uniform(0, 470)
        rad = r.choice([0.7, 0.9, 1.2, 1.6])
        col = r.choice(["#ffffff", "#ffffff", "#e0e7ff", "#ffd6f2"])
        out.append(f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="{rad}" fill="{col}"/>')
    return svg("".join(out))


# ───────────────────────────── City (floor, reflections, towers, person) ─────────────────────────────
def make_side(sign, seed):
    r = random.Random(seed)
    out, z = [], 15.0
    while z < 380:
        d = r.uniform(16, 38)
        gap = r.choice([0, 0, 0, 3, 6])
        inner = CORR + r.choice([0, 0, 0, 3, 7, 12])
        out.append(
            dict(
                sign=sign,
                z0=z,
                z1=z + d,
                inner=inner,
                bw=r.uniform(26, 50),
                h=r.uniform(75, 175) if z < 140 else r.uniform(60, 150),
                t=min(1.0, (z - 15) / 365.0),
                seed=int(r.random() * 1e9),
            )
        )
        z += d + gap
    return out


BUILDS = sorted(make_side(-1, 11) + make_side(1, 29), key=lambda b: -b["z0"])  # far -> near
for _b in BUILDS:
    X = _b["sign"] * _b["inner"]
    Xo = _b["sign"] * (_b["inner"] + _b["bw"])
    _b["side"] = [proj(X, 0, _b["z0"]), proj(X, _b["h"], _b["z0"]), proj(X, _b["h"], _b["z1"]), proj(X, 0, _b["z1"])]
    _b["front"] = [proj(X, 0, _b["z0"]), proj(X, _b["h"], _b["z0"]), proj(Xo, _b["h"], _b["z0"]), proj(Xo, 0, _b["z0"])]

WIN_COLS = [("#f8fbff", 0.55), ("#a5f3fc", 0.78), ("#ffc4ee", 0.90), ("#ffe08a", 1.01)]


def pick(r):
    v = r.random()
    for c, th in WIN_COLS:
        if v < th:
            return c
    return WIN_COLS[0][0]


def haze(c, t):
    return mix(c, "#f6c2ea", (t ** 1.4) * 0.5)


def wall_defs():
    out = []
    for b in range(NB + 1):
        t = b / NB
        top = haze(mix("#0e1a72", "#6f8cf0", t), t)
        bot = haze(mix("#2347c8", "#f2b9e9", t), t)
        for gid, a, c in (
            (f"w{b}", top, bot),
            (f"f{b}", mix(top, "#a9c6ff", 0.2), mix(bot, "#ffe3f5", 0.2)),
        ):
            out.append(
                f'<linearGradient id="{gid}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="720">'
                f'<stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{c}"/></linearGradient>'
            )
    return "".join(out)


def draw_building(b, mirror, glints):
    P = refl if mirror else proj
    X = b["sign"] * b["inner"]
    Xo = b["sign"] * (b["inner"] + b["bw"])
    z0, z1, h, t = b["z0"], b["z1"], b["h"], b["t"]
    bi = min(NB, int(t * NB + 0.5))
    side = [P(X, 0, z0), P(X, h, z0), P(X, h, z1), P(X, 0, z1)]
    front = [P(X, 0, z0), P(X, h, z0), P(Xo, h, z0), P(Xo, 0, z0)]
    parts = [
        f'<path d="{quad(front)}" fill="url(#f{bi})"/>',
        f'<path d="{quad(side)}" fill="url(#w{bi})"/>',
    ]

    r = random.Random(b["seed"] + (7 if mirror else 0))
    g = 1 + z0 / 120.0
    dy, dzp = 3.1 * g, 2.6 * g
    d = z1 - z0
    ncols = max(3, int(d / dzp))
    dz = d / ncols
    nrows = max(1, int((h - 2) / dy))
    prob = 0.20 if mirror else 0.52
    groups = {c: [] for c, _ in WIN_COLS}
    nearer = [n for n in BUILDS if n["z0"] < z0]

    for k in range(ncols):
        za, zb = z0 + k * dz + dz * 0.2, z0 + (k + 1) * dz - dz * 0.2
        for j in range(nrows):
            if r.random() > prob:
                continue
            ya = 1.8 + j * dy
            yb = ya + dy * 0.52
            pts = [P(X, yb, za), P(X, yb, zb), P(X, ya, zb), P(X, ya, za)]
            xs, ys = [p[0] for p in pts], [p[1] for p in pts]
            if max(xs) < 0 or min(xs) > W or max(ys) < 0 or min(ys) > H:
                continue
            groups[pick(r)].append(quad(pts))
            if not mirror and r.random() < 0.09:
                c = (sum(xs) / 4, sum(ys) / 4)
                if not any(inside(c, n["side"]) or inside(c, n["front"]) for n in nearer):
                    glints.append(pts)

    op = (0.95 - 0.35 * t) * (0.7 if mirror else 1.0)
    for col, ds in groups.items():
        if ds:
            parts.append(f'<path d="{"".join(ds)}" fill="{col}" opacity="{op:.2f}"/>')

    if not mirror:
        # faint "digital rain" streaks down every window column
        lines = []
        for k in range(ncols):
            zc = z0 + (k + 0.5) * dz
            x, yb = P(X, 0, zc)
            _, yt = P(X, h, zc)
            if -5 < x < W + 5:
                lines.append(f"M{fmt(x)} {fmt(min(H, yb))}L{fmt(x)} {fmt(max(-50, yt))}")
        if lines:
            parts.append(f'<path d="{"".join(lines)}" stroke="#fff" stroke-opacity=".08" stroke-width=".8" fill="none"/>')
        # glowing corner edges
        e1 = f"M{fmt(side[0][0])} {fmt(side[0][1])}L{fmt(side[1][0])} {fmt(side[1][1])}"
        e2 = f"M{fmt(front[3][0])} {fmt(front[3][1])}L{fmt(front[2][0])} {fmt(front[2][1])}"
        parts.append(f'<path d="{e1}{e2}" stroke="#bff3ff" stroke-opacity="{0.6 - 0.35 * t:.2f}" stroke-width="1" fill="none"/>')
        # roof line
        parts.append(
            f'<path d="M{fmt(side[1][0])} {fmt(side[1][1])}L{fmt(side[2][0])} {fmt(side[2][1])}" '
            f'stroke="#ffffff" stroke-opacity=".35" stroke-width="1" fill="none"/>'
        )
    return "".join(parts)


def floor_svg():
    s = [f'<rect x="0" y="{H0:.0f}" width="{W}" height="{H - H0:.0f}" fill="url(#fl)"/>']
    z = 9.0
    while z < 420:
        y = H0 + F * CAMH / z
        a = 0.30 * (1 - (z - 9) / 420) ** 2 + 0.05
        s.append(f'<line x1="0" y1="{fmt(y)}" x2="{W}" y2="{fmt(y)}" stroke="#fff" stroke-opacity="{a:.2f}" stroke-width=".9"/>')
        z *= 1.16
    for Xw in range(-120, 121, 4):
        zmin = max(5.2, F * abs(Xw) / 2500.0)
        x1, y1 = proj(Xw, 0, zmin)
        x2, y2 = proj(Xw, 0, 440)
        s.append(f'<line x1="{fmt(x1)}" y1="{fmt(y1)}" x2="{fmt(x2)}" y2="{fmt(y2)}" stroke="#fff" stroke-opacity=".14" stroke-width=".8"/>')
    return "".join(s)


def person(mirror):
    Z = 24.0
    s = F / Z
    fy = H0 + F * CAMH / Z

    def pt(x, y):
        return (CX + x * s, fy + y * s if mirror else fy - y * s)

    def poly(points):
        return "M" + "L".join(f"{fmt(a)} {fmt(b)}" for a, b in (pt(x, y) for x, y in points)) + "Z"

    body = [
        poly([(-0.15, 0), (-0.02, 0), (-0.02, 0.9), (-0.15, 0.9)]),
        poly([(0.02, 0), (0.15, 0), (0.15, 0.9), (0.02, 0.9)]),
        poly([(-0.2, 0.88), (0.2, 0.88), (0.17, 1.5), (-0.17, 1.5)]),
        poly([(-0.2, 1.46), (-0.27, 1.0), (-0.22, 0.98), (-0.15, 1.4)]),
        poly([(0.2, 1.46), (0.27, 1.0), (0.22, 0.98), (0.15, 1.4)]),
    ]
    hx0, hy0 = pt(0, 1.62)
    head = f'<circle cx="{fmt(hx0)}" cy="{fmt(hy0)}" r="{fmt(0.11 * s)}"/>'
    cxu = 0.1
    dome = poly([
        (cxu - 0.62, 1.84), (cxu - 0.5, 2.18), (cxu, 2.28), (cxu + 0.5, 2.18), (cxu + 0.62, 1.84),
        (cxu + 0.31, 1.9), (cxu, 1.85), (cxu - 0.31, 1.9),
    ])
    pole = poly([(cxu - 0.012, 1.86), (cxu + 0.012, 1.86), (cxu + 0.012, 1.3), (cxu - 0.012, 1.3)])
    rim = "#ff9fe0"
    return (
        f'<g fill="#080a35" stroke="{rim}" stroke-opacity=".55" stroke-width=".5">'
        f'<path d="{"".join(body)}"/>{head}<path d="{dome}" fill="#10186a"/><path d="{pole}"/></g>'
    )


def city():
    glints = []
    defs = (
        wall_defs()
        + '<linearGradient id="fl" gradientUnits="userSpaceOnUse" x1="0" y1="600" x2="0" y2="900">'
        '<stop offset="0" stop-color="#ffe9f6"/><stop offset=".25" stop-color="#e4cdfb"/>'
        '<stop offset=".6" stop-color="#8f95f2"/><stop offset="1" stop-color="#3b44bf"/></linearGradient>'
        '<linearGradient id="fo" gradientUnits="userSpaceOnUse" x1="0" y1="600" x2="0" y2="900">'
        '<stop offset="0" stop-color="#ffe9f6" stop-opacity="0"/><stop offset=".4" stop-color="#bda8f6" stop-opacity=".45"/>'
        '<stop offset="1" stop-color="#3b44bf" stop-opacity=".92"/></linearGradient>'
        '<linearGradient id="hb" gradientUnits="userSpaceOnUse" x1="0" y1="575" x2="0" y2="625">'
        '<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/>'
        '<stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
        '<radialGradient id="pg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd0f2" stop-opacity=".85"/>'
        '<stop offset="1" stop-color="#ffd0f2" stop-opacity="0"/></radialGradient>'
        '<filter id="bl" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="14"/></filter>'
    )
    out = [floor_svg()]

    # reflections (far -> near), faded into the floor colour
    out.append('<g opacity=".55">')
    for b in BUILDS:
        if b["z0"] < 230:
            out.append(draw_building(b, True, []))
    out.append("</g>")
    out.append(f'<rect x="0" y="{H0:.0f}" width="{W}" height="{H - H0:.0f}" fill="url(#fo)"/>')

    # end-of-street backdrop (hazy towers)
    r = random.Random(3)
    base = H0 + F * CAMH / 420
    for i in range(-6, 7):
        w = r.uniform(22, 40)
        hh = r.uniform(80, 210)
        col = mix("#a7b9ff", "#f6c2ea", r.uniform(0.35, 0.7))
        out.append(f'<rect x="{fmt(CX + i * 30 - w / 2)}" y="{fmt(base - hh)}" width="{fmt(w)}" height="{fmt(hh)}" fill="{col}" opacity=".85"/>')

    # real towers, far -> near (windows are drawn per building so nearer walls hide them)
    for b in BUILDS:
        out.append(draw_building(b, False, glints))

    # fog at the foot of the towers, glow on the horizon, glow under the figure
    out.append(
        '<g filter="url(#bl)" opacity=".55" fill="#ffd0f0">'
        '<ellipse cx="260" cy="690" rx="420" ry="34"/><ellipse cx="1340" cy="690" rx="420" ry="34"/>'
        '<ellipse cx="800" cy="612" rx="460" ry="22"/></g>'
    )
    out.append(f'<rect x="0" y="575" width="{W}" height="50" fill="url(#hb)"/>')
    fy = H0 + F * CAMH / 24.0
    out.append(f'<ellipse cx="{CX:.0f}" cy="{fmt(fy + 4)}" rx="70" ry="12" fill="url(#pg)"/>')
    out.append('<g opacity=".4">' + person(True) + "</g>")
    out.append(person(False))
    return svg("".join(out), defs), glints


def glint_svg(paths):
    d = "".join(quad(p) for p in paths)
    defs = '<filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>'
    return svg(f'<path d="{d}" fill="#bff6ff" filter="url(#g)" opacity=".9"/><path d="{d}" fill="#ffffff"/>', defs)


# ───────────────────────────── Clouds + hovering drum ─────────────────────────────
MAIN_STOPS = [(0, "#ffb286"), (0.12, "#a58af0"), (0.3, "#d27fe6"), (0.55, "#f79ee0"), (0.8, "#ffd6f4"), (1, "#fff8fd")]
PEACH_STOPS = [(0, "#e8786a"), (0.4, "#fdba74"), (0.8, "#ffe0b5"), (1, "#fff3dc")]
TEAL_STOPS = [(0, "#2a9d9b"), (0.5, "#67e8f9"), (1, "#d9fbff")]


def cluster(cx, cy, rx, ry, n, rmin, rmax, stops, seed, flat=0.45):
    r = random.Random(seed)
    cs = []
    for _ in range(n):
        th = r.uniform(0, 2 * math.pi)
        u = math.sqrt(r.random())
        sn = math.sin(th)
        x = cx + rx * u * math.cos(th)
        y = cy + ry * u * (sn if sn < 0 else sn * flat)
        rad = (rmax + (rmin - rmax) * (u ** 1.1)) * r.uniform(0.8, 1.2)
        cs.append((x, y, rad))
    cs.sort(key=lambda c: -c[1])  # lowest first, so lit tops overlap the shaded undersides
    ymin = cy - ry - rmax * 0.2
    ymax = cy + ry * flat + rmax * 0.3
    body, hi = [], []
    for x, y, rad in cs:
        l = max(0.0, min(1.0, 1 - (y - ymin) / (ymax - ymin)))
        body.append(f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="{fmt(rad)}" fill="{ramp(stops, l)}"/>')
        if l > 0.6:
            hi.append(f'<circle cx="{fmt(x - rad * 0.2)}" cy="{fmt(y - rad * 0.3)}" r="{fmt(rad * 0.55)}" fill="#fff" opacity=".28"/>')
    return "".join(body) + "".join(hi)


def cloud_svg():
    defs = (
        '<linearGradient id="dr" x1="0" y1="0" x2="1" y2="0">'
        '<stop offset="0" stop-color="#f6a5d8" stop-opacity=".78"/><stop offset=".5" stop-color="#ffd9ef" stop-opacity=".62"/>'
        '<stop offset="1" stop-color="#d58ae8" stop-opacity=".82"/></linearGradient>'
        '<filter id="soft" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.2"/></filter>'
        '<filter id="mist" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="18"/></filter>'
    )
    cxd, ty, by, rx, ry = 800, 335, 458, 135, 30
    drum = [
        f'<ellipse cx="{cxd}" cy="{by + 6}" rx="{rx + 40}" ry="22" fill="#ffc0e8" opacity=".25" filter="url(#mist)"/>',
        f'<path d="M{cxd - rx} {ty}L{cxd - rx} {by}A{rx} {ry} 0 0 0 {cxd + rx} {by}L{cxd + rx} {ty}Z" fill="url(#dr)"/>',
    ]
    for k in range(-12, 13):
        x = cxd + rx * k / 12
        e = ry * math.sqrt(max(0.0, 1 - (k / 12) ** 2))
        drum.append(f'<line x1="{fmt(x)}" y1="{fmt(ty + e)}" x2="{fmt(x)}" y2="{fmt(by + e)}" stroke="#fff" stroke-opacity=".22" stroke-width=".8"/>')
    for y in (ty + 28, ty + 56, ty + 88):
        drum.append(f'<path d="M{cxd - rx} {y}A{rx} {ry} 0 0 0 {cxd + rx} {y}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1"/>')
    drum.append(f'<path d="M{cxd - rx} {by}A{rx} {ry} 0 0 0 {cxd + rx} {by}" fill="none" stroke="#ffe0f6" stroke-opacity=".9" stroke-width="2"/>')

    inner = (
        "".join(drum)
        + '<g filter="url(#soft)">'
        + cluster(800, 230, 470, 125, 170, 34, 98, MAIN_STOPS, 5)
        + cluster(1380, 170, 120, 40, 40, 18, 44, MAIN_STOPS, 24)
        + cluster(1500, 335, 90, 26, 26, 14, 34, MAIN_STOPS, 25)
        + cluster(360, 505, 170, 34, 36, 16, 40, PEACH_STOPS, 21)
        + cluster(1250, 520, 190, 36, 38, 16, 42, PEACH_STOPS, 23)
        + cluster(150, 570, 150, 28, 30, 14, 34, TEAL_STOPS, 22)
        + "</g>"
        + '<ellipse cx="800" cy="352" rx="300" ry="38" fill="#ffc0e8" opacity=".35" filter="url(#mist)"/>'
        + '<circle cx="1010" cy="372" r="8" fill="#ffe9b0"/><circle cx="1010" cy="372" r="14" fill="none" stroke="#ffe9b0" stroke-opacity=".6"/>'
    )
    return svg(inner, defs)


# ───────────────────────────── Floating orange panels ─────────────────────────────
def lattice(ox, oy, u, v, limit, seed, flip=False):
    r = random.Random(seed)
    out = []
    for i in range(0, 12):
        for j in range(0, 10):
            if i * 0.9 + j * 1.1 > limit:
                continue
            roll = r.random()
            if roll > 0.78:
                continue
            p0 = (ox + i * u[0] + j * v[0], oy + i * u[1] + j * v[1])
            pts = [
                p0,
                (p0[0] + u[0] * 0.86, p0[1] + u[1] * 0.86),
                (p0[0] + u[0] * 0.86 + v[0] * 0.86, p0[1] + u[1] * 0.86 + v[1] * 0.86),
                (p0[0] + v[0] * 0.86, p0[1] + v[1] * 0.86),
            ]
            if flip:
                pts = [(W - x, y) for x, y in pts]
            xs, ys = [p[0] for p in pts], [p[1] for p in pts]
            if max(xs) < 0 or min(xs) > W or max(ys) < 0 or min(ys) > 480:
                continue
            if roll < 0.18:
                out.append(f'<path d="{quad(pts)}" fill="#f59e0b" fill-opacity=".85" stroke="#fde68a" stroke-width="1.2"/>')
            elif roll < 0.30:
                out.append(f'<path d="{quad(pts)}" fill="#fde68a" fill-opacity=".9"/>')
            else:
                out.append(f'<path d="{quad(pts)}" fill="none" stroke="#fbbf24" stroke-width="1.5"/>')
    return "".join(out)


def panels_svg():
    glow = '<filter id="pgl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3"/></filter>'
    a = lattice(-50, 24, (52, -16), (18, 44), 11.5, 41)
    b = lattice(-30, 8, (46, -12), (16, 38), 6.5, 43, flip=True)
    r = random.Random(47)
    bits = []
    for _ in range(14):
        x, y, s = r.uniform(20, 560), r.uniform(10, 300), r.uniform(4, 9)
        bits.append(f'<path d="M{fmt(x)} {fmt(y - s)}L{fmt(x + s)} {fmt(y)}L{fmt(x)} {fmt(y + s)}L{fmt(x - s)} {fmt(y)}Z" fill="#fbbf24" fill-opacity=".8"/>')
    inner = f'<g filter="url(#pgl)" opacity=".7">{a}</g>{a}{b}{"".join(bits)}'
    return svg(inner, glow)


# ───────────────────────────── Main ─────────────────────────────
def main():
    print(f"writing to {OUT}/")
    write("sky.svg", sky())
    write("stars-a.svg", stars(1, 70))
    write("stars-b.svg", stars(2, 70))
    city_svg, glints = city()
    write("city.svg", city_svg)
    write("glints-a.svg", glint_svg(glints[0::2]))
    write("glints-b.svg", glint_svg(glints[1::2]))
    write("cloud.svg", cloud_svg())
    write("panels.svg", panels_svg())
    print(f"  ({len(BUILDS)} towers, {len(glints)} glint windows)")


if __name__ == "__main__":
    main()
