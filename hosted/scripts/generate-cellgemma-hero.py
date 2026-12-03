#!/usr/bin/env python3
"""Deterministic generator for hosted/public/assets/cellgemma-hero.svg.
Original artwork for BioAtlas (no third-party imagery). Run: python3 generate-cellgemma-hero.py > cellgemma-hero.svg
"""
import math, random

W, H = 1600, 900
CX, CY = W / 2, H / 2
rng = random.Random(20261203)
COLORS = ["#22d3ee", "#3b82f6", "#60a5fa", "#38bdf8"]

def density(x, y):
    # empty dark centre, densest in a ring, gently fading toward the frame edges
    d = math.hypot((x - CX) / (W * 0.5), (y - CY) / (H * 0.5))
    if d < 0.42:
        return 0.0
    return min(1.0, (d - 0.42) / 0.35) * (0.85 if d > 1.25 else 1.0)

# rejection-sample nodes with a minimum spacing (blue-noise-ish)
nodes = []
attempts = 0
while len(nodes) < 520 and attempts < 60000:
    attempts += 1
    x, y = rng.uniform(-40, W + 40), rng.uniform(-40, H + 40)
    if rng.random() > density(x, y):
        continue
    if any((x - a) ** 2 + (y - b) ** 2 < 26 ** 2 for a, b in nodes):
        continue
    nodes.append((x, y))

# edges: connect each node to its 3 nearest neighbours within a radius
edges = set()
for i, (x, y) in enumerate(nodes):
    near = sorted(((x - a) ** 2 + (y - b) ** 2, j) for j, (a, b) in enumerate(nodes) if j != i)
    for d2, j in near[:3]:
        if d2 < 80 ** 2:
            edges.add((min(i, j), max(i, j)))

def hexagon(x, y, r, rot):
    pts = []
    for k in range(6):
        a = rot + k * math.pi / 3
        pts.append(f"{x + r * math.cos(a):.1f},{y + r * math.sin(a):.1f}")
    return " ".join(pts)

out = []
out.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="CellGemma">')
out.append('''<defs>
<radialGradient id="bg" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#030712"/><stop offset="0.45" stop-color="#06122b"/><stop offset="1" stop-color="#0a1f4d"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity="0.85"/><stop offset="0.55" stop-color="#000" stop-opacity="0.35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="softglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
</defs>''')
out.append(f'<rect width="{W}" height="{H}" fill="url(#bg)"/>')

# hexagonal cell outlines (faint) around a subset of nodes
out.append('<g fill="none" stroke="#3b82f6" stroke-opacity="0.35" stroke-width="1.2">')
for (x, y) in nodes:
    if rng.random() < 0.38:
        out.append(f'<polygon points="{hexagon(x, y, rng.uniform(14, 30), rng.uniform(0, math.pi))}"/>')
out.append('</g>')

# edges with glow
out.append('<g stroke="#60a5fa" stroke-opacity="0.7" stroke-width="1.2" filter="url(#glow)">')
for i, j in sorted(edges):
    (x1, y1), (x2, y2) = nodes[i], nodes[j]
    out.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"/>')
out.append('</g>')

# soft halos behind bright nodes
out.append('<g filter="url(#softglow)" fill="#22d3ee" fill-opacity="0.55">')
for (x, y) in nodes:
    if rng.random() < 0.12:
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{rng.uniform(6, 12):.1f}"/>')
out.append('</g>')

# nodes
out.append('<g filter="url(#glow)">')
for (x, y) in nodes:
    r = rng.choice([1.6, 2, 2.4, 3, 3.6]) if rng.random() > 0.08 else rng.uniform(4.5, 6)
    out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{rng.choice(COLORS)}"/>')
out.append('</g>')

# dark centre vignette so the title reads cleanly
out.append(f'<ellipse cx="{CX}" cy="{CY}" rx="{W*0.36}" ry="{H*0.40}" fill="url(#vig)"/>')
FONT = "font-family=\"Inter, Roboto, 'Helvetica Neue', Arial, sans-serif\" font-size=\"128\" font-weight=\"600\" letter-spacing=\"-2\""
SPLIT = CX - 65  # 'Cell' ends here, 'Gemma' starts here (two anchored runs render consistently everywhere)
out.append(f'<text x="{SPLIT}" y="{CY + 44}" text-anchor="end" fill="#ffffff" {FONT}>Cell</text>')
out.append(f'<text x="{SPLIT}" y="{CY + 44}" text-anchor="start" fill="#4f8cff" {FONT}>Gemma</text>')
out.append('</svg>')
print("\n".join(out))
