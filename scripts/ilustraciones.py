"""Genera las ilustraciones SVG "impresas por capas": python scripts/ilustraciones.py"""
import math, pathlib

OUT = pathlib.Path(__file__).resolve().parent.parent / 'assets'
BLUE, WHITE = (0, 87, 255), (226, 235, 255)

def ring(r, n=48, sides=None, twist=0, cx=0, cy=0):
    n = sides or n
    return [(cx + r * math.cos(2 * math.pi * i / n + twist), cy + r * math.sin(2 * math.pi * i / n + twist)) for i in range(n)]

def box(w, d, cx=0, cy=0):
    return [(cx - w / 2, cy - d / 2), (cx + w / 2, cy - d / 2), (cx + w / 2, cy + d / 2), (cx - w / 2, cy + d / 2)]

def tone(c, k):
    return '#%02x%02x%02x' % tuple(max(0, min(255, int(v * k if k <= 1 else v + (255 - v) * (k - 1)))) for v in c)

def poly(pts, z, fill, extra=''):
    # proyección isométrica
    p = ' '.join(f'{200 + (x - y) * .87:.1f},{300 + (x + y) * .5 - z:.1f}' for x, y in pts)
    return f'<polygon points="{p}" fill="{fill}"{extra}/>'

def solid(layers, z0, height, step, color):
    """layers(t) devuelve lista de (polígono, es_hueco) para la altura relativa t."""
    out, count = [], int(height / step)
    for i in range(count + 1):
        for pts, hole in layers(i / count):
            shade = .38 if hole else (.78 if i % 2 else .9)
            if i == count:
                shade = .45 if hole else 1.28
            out.append(poly(pts, z0 + i * step, tone(color, shade)))
    return ''.join(out)

def svg(name, body, shadow=130):
    s = f'<ellipse cx="200" cy="318" rx="{shadow}" ry="{shadow * .42:.0f}" fill="#06143a" opacity=".13"/>'
    (OUT / f'{name}.svg').write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">{s}{body}</svg>\n', encoding='utf-8')

pot = solid(lambda t: [(ring(62 + 38 * math.sin(t * 2.2), sides=8, twist=t * .7), False)], 0, 140, 5, BLUE)
pot += poly(ring(74, sides=8, twist=.7), 141, tone(BLUE, .3))
for dx, dy, h in ((0, 0, 62), (-26, 8, 40), (24, -14, 48)):
    pot += solid(lambda t, dx=dx, dy=dy: [(ring(15 * (1 - t) + 2, cx=dx, cy=dy), False)], 141, h, 4, (40, 190, 150))
svg('maceta', pot)

def gear(t):
    pts = []
    for i in range(12):
        for k, r in ((0, 90), (.18, 118), (.5, 118), (.68, 90)):
            a = 2 * math.pi * (i + k) / 12
            pts.append((r * math.cos(a), r * math.sin(a)))
    return [(pts, False), (ring(32), True)]
svg('engrane', solid(gear, 30, 55, 5, BLUE), 150)

def tag(t):
    outline = [(x - 55, y) for x, y in ring(62)[12:37]] + [(x + 70, y) for x, y in ring(62)[36:] + ring(62)[:13]]
    return [(outline, False), (ring(17, cx=-78), True)]
key = solid(tag, 40, 28, 4, BLUE) + solid(lambda t: [(box(92, 16, 36, -14), False)], 72, 10, 5, WHITE) + solid(lambda t: [(box(66, 16, 23, 22), False)], 72, 10, 5, WHITE)
svg('llavero', key, 140)

body = solid(lambda t: [(ring(66 - 42 * t + 8 * math.sin(t * 6), sides=10, twist=t), False)], 0, 150, 5, BLUE)
head = solid(lambda t: [(ring(max(4, 44 * math.sin(math.pi * (.08 + .88 * t))), sides=10, twist=t * .5), False)], 152, 78, 4, WHITE)
svg('figura', body + head, 95)

stand = solid(lambda t: [(box(170, 130), False)], 0, 18, 4, BLUE)
stand += solid(lambda t: [(box(130, 18, 0, -30 - 34 * t), False)], 18, 150, 5, BLUE)
stand += solid(lambda t: [(box(130, 16, 0, 46), False)], 18, 26, 4, WHITE)
svg('soporte', stand, 135)

case = solid(lambda t: [(box(200, 140), False), (box(172, 112), True)], 0, 64, 4, BLUE)
case += poly(box(172, 112), 12, tone(BLUE, .45)) + poly(box(120, 70, -10, 0), 18, '#1fa971')
for cx, cy in ((-48, -20), (-10, 12), (30, -12)):
    case += solid(lambda t, cx=cx, cy=cy: [(box(24, 20, cx, cy), False)], 18, 16, 4, (40, 52, 90))
svg('prototipo', case, 160)

# portada: jarrón en plena impresión, las capas aparecen de abajo hacia arriba
parts = [poly(box(300, 300), -14, '#0d1f52'), poly(box(300, 300), -4, '#1a3478')]
for i in range(-4, 5):
    parts += [poly(box(300, 1, 0, i * 33), -4, '#35d0ff', ' opacity=".35"'), poly(box(1, 300, i * 33, 0), -4, '#35d0ff', ' opacity=".35"')]
N = 52
for i in range(N):
    t = i / N
    pts = ring(58 + 34 * math.sin(t * 4.6 + .3), sides=7, twist=t * 1.5)
    top = i == N - 1
    parts.append(f'<g class="capa" style="--i:{i}">' + poly(pts, i * 4, '#35d0ff' if top else tone(BLUE, 1.1 if i % 2 else .88)) +
                 (poly([(x * .82, y * .82) for x, y in pts], i * 4, '#04102e') if top else '') + '</g>')
z = 300 - N * 4
parts.append(f'<g class="boquilla"><path d="M20 {z - 74}H380" stroke="#7f93c9" stroke-width="9" stroke-linecap="round"/>'
             f'<rect x="228" y="{z - 96}" width="54" height="48" rx="8" fill="#e2ebff"/>'
             f'<path d="M240 {z - 48}h30l-9 18h-12z" fill="#ffb02e"/><path d="M255 {z - 96}c0-60 70-40 90-90" fill="none" stroke="#35d0ff" stroke-width="5"/></g>')
css = '<style>.capa{animation:a .35s both;animation-delay:calc(var(--i)*45ms)}.boquilla{animation:a .5s 2.3s both}@keyframes a{from{opacity:0;translate:0 -8px}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>'
(OUT / 'hero.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -20 540 500">{css}{"".join(parts)}</svg>\n', encoding='utf-8')
