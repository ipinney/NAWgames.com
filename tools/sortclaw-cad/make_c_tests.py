"""Sorting Claw fit check (Batch 1): small test pieces cut from the real parts, each in a ladder of sizes.
Same idea as Dusty's fit checks 2 to 4: print several sizes at once, try the real hardware, keep the winner.
Usage: /opt/cad-venv/bin/python make_c_tests.py OUT_DIR
Writes OUT_DIR/c-tests/<piece>.stl/.html, OUT_DIR/c-tests/sortclaw-fitcheck-plate.stl, OUT_DIR/sortclaw-c-tests.json"""
import os, sys, math, json, html
OUT = sys.argv[1] if len(sys.argv) > 1 else 'out'
import make_c_parts as P                      # same numbers the real parts use
from cadkit import box, cyl, union, M, finish
from c_hw import HW

TD = os.path.join(OUT, 'c-tests')
os.makedirs(TD, exist_ok=True)
T = P.T
CLR = P.CLR


def dots(n, x0, y0, z, pitch=3.0, s=1.4, h=0.8):
    """n raised dots in a row: the ladder number, readable by touch"""
    return union([box(x0 + i * pitch, x0 + i * pitch + s, y0, y0 + s, z, z + h) for i in range(n)])


def lead_in(x, y, ztop, d_top, depth):
    """45 degree screw funnel at the top of a vertical hole (Dusty MOC-004)"""
    return M.cylinder(depth + 0.01, max(d_top / 2 - depth, 0.3), d_top / 2, 24).translate([x, y, ztop - depth])


PIECES = []      # (key, solid, title, what it tests, ladder [(label, value)], current value in the design)


# A. tube socket rings: tube pocket play and the M4 cross hole (turret socket and top cap)
def tube_rings():
    out = []
    for i, (c, m4) in enumerate([(0.2, 4.4), (0.3, 4.6), (0.45, 4.8)]):
        so = T + c + 3.0
        r = box(-so, so, -so, so, 0, 10) - box(-T - c, T + c, -T - c, T + c, -1, 11)
        r = r - P.hole_x(0, 5, -so - 1, so + 1, m4)
        r = r + dots(i + 1, -so + 2, -so + 0.6, 10)
        out.append(r)
    return out


# B. M3 plate: clearance holes on top row, captured-nut pockets on the bottom row
def m3_plate():
    holes = [3.2, 3.4, 3.6, 3.8, 4.0]
    nuts = [5.6, 5.8, 6.0, 6.2, 6.4]
    p = box(0, 72, 0, 30, 0, 4)
    for i, (d, af) in enumerate(zip(holes, nuts)):
        x = 8 + i * 14
        p = p - cyl(x, 8, -1, 6, d, 24)
        p = p - cyl(x, 22, -1, 6, 3.6, 24) - P.hexnut_pocket(x, 22, 4 - 2.6, af, 2.7)
        p = p + dots(i + 1, x - 6, 13.5, 4, pitch=2.5, s=1.2)
    return p


# C. screw pilot bar: blind holes with a 45 degree lead-in, for screws that thread into plastic
PILOTS = [1.6, 1.8, 2.0, 2.2, 2.4, 2.6, 2.8]


def pilot_bar():
    p = box(0, 8 + 10 * len(PILOTS), 0, 12, 0, 10)
    for i, d in enumerate(PILOTS):
        x = 9 + i * 10
        p = p - cyl(x, 6, 1.5, 11, d, 20) - lead_in(x, 6, 10, d + 2.0, 1.0)
        # holes 1 to 4: dots on the front edge; holes 5 to 7: 1 to 3 dots on the back edge
        p = p + (dots(i + 1, x - 4, 0.2, 10, pitch=1.6, s=1.0, h=0.6) if i < 4 else dots(i - 3, x - 4, 10.6, 10, pitch=1.6, s=1.0, h=0.6))
    return p


# D. bearing forks: the real cheek gap with the M8 axle hole at three sizes
def forks():
    out = []
    ci, ct = P.CHEEK_IN, P.CHEEK_T
    for i, d in enumerate([8.4, 8.6, 8.9]):
        f = box(-ci - ct, ci + ct, 0, 14, 0, 3)
        for sx in (-1, 1):
            f = f + box(min(sx * ci, sx * (ci + ct)), max(sx * ci, sx * (ci + ct)), 0, 14, 0, 18)
        f = f - P.hole_x(7, 10.5, -ci - ct - 1, ci + ct + 1, d)
        f = f + union([box(-ci - ct + 0.4, -ci - 0.4, 1 + 3 * k, 2.2 + 3 * k, 18, 18.8) for k in range(i + 1)])     # 1 to 3 bumps on top
        out.append(f)
    return out


# E. spool hubs: the stepper's double-D shaft at three fits
def spools():
    out = []
    for i, e in enumerate([0.1, 0.2, 0.3]):
        h = cyl(0, 0, 0, 9, 2 * (P.SPOOL_R + 3), 40)
        dd = box(-2.5 - e / 2, 2.5 + e / 2, -1.5 - e / 2, 1.5 + e / 2, -1, 10) ^ cyl(0, 0, -1, 10, 5.0 + e, 32)
        h = h - dd + union([box(-6 + 2.2 * k, -6 + 2.2 * k + 1.2, 4.2, 5.4, 9, 9.8) for k in range(i + 1)])
        out.append(h)
    return out


# F. dowel rings: 3/4 in dowels vary, so three sockets
def dowel_rings():
    out = []
    for i, c in enumerate([0.3, 0.6, 1.0]):
        r = cyl(0, 0, 0, 6, 25, 48) - cyl(0, 0, -1, 7, 19.05 + c, 48)
        r = r + union([box(-1.5 + 2.6 * k - 2.6 * i / 2, -0.3 + 2.6 * k - 2.6 * i / 2, 10.2, 11.8, 6, 6.8) for k in range(i + 1)])
        out.append(r)
    return out


# G. claw gears: the real 20 tooth module 1.5 pair on the real 30 mm centers
def gear_pair():
    base = box(-12, 42, -12, 12, 0, 4) - cyl(0, 0, -1, 5, 3.0 + 2 * CLR, 20) - cyl(30, 0, -1, 5, 3.0 + 2 * CLR, 20)
    ga = P.gear2d(P.GEAR_T, P.GEAR_PD, 5).translate([0, 0, 0]) - cyl(0, 0, -1, 6, 3.0 + 2 * CLR, 20)
    gb = P.gear2d(P.GEAR_T, P.GEAR_PD, 5).rotate([0, 0, 180.0 / P.GEAR_T]) - cyl(0, 0, -1, 6, 3.0 + 2 * CLR, 20)
    return base, ga, gb


# H. lazy susan template: the real turret plate hole pattern, thin
def susan_template():
    w = HW['susan']['w']
    hp = HW['susan']['hole_pitch'] / 2
    t = box(-w / 2, w / 2, -w / 2, w / 2, 0, 1.2) - cyl(0, 0, -1, 3, HW['susan']['center'], 72)
    for sx in (-1, 1):
        for sy in (-1, 1):
            t = t - cyl(sx * hp, sy * hp, -1, 3, 3.0 + 2 * CLR, 20)
    return t


# I. MG996R frame: the deck opening and the two tab pilots at the standard 49.5 mm spacing
def mg996_frame():
    s = HW['mg996']
    f = box(-32, 32, -15, 15, 0, 4) - box(-s['l'] / 2 - 1, s['l'] / 2 + 1, -s['w'] / 2 - 1, s['w'] / 2 + 1, -1, 7)
    for sx in (-1, 1):
        for sy in (-1, 1):
            f = f - cyl(sx * 24.75, sy * 5, -1, 5, 2.4, 16)
    return f


# J. MG90S plate: the spline hole and the two tab pilots, as on the claw plate
def mg90_plate():
    off = HW['mg90']['shaft_off']
    p = box(-12, 12, -24, 12, 0, 4) - cyl(0, 0, -1, 6, 5.0, 24)
    for z in (-off + 14.0, -off - 14.0):
        p = p - cyl(0, z, -1, 6, 1.8, 16)
    return p


# K. limit switch pad: the real D2F-L hole pattern
def switch_pad():
    sw = HW['switch']
    p = box(-9, 9, -5, 5, 0, 9)
    for sx in (-1, 1):
        p = p - cyl(sx * sw['hole_pitch'] / 2, 0, -1, 10, 1.8, 16)
    return p


def build():
    pieces = {}
    tr = tube_rings()
    for i, r in enumerate(tr):
        pieces[f'tube_ring_{i + 1}'] = r
    pieces['m3_plate'] = m3_plate()
    pieces['pilot_bar'] = pilot_bar()
    for i, f in enumerate(forks()):
        pieces[f'fork_{i + 1}'] = f
    for i, s in enumerate(spools()):
        pieces[f'spool_{i + 1}'] = s
    for i, r in enumerate(dowel_rings()):
        pieces[f'dowel_ring_{i + 1}'] = r
    gbase, ga, gb = gear_pair()
    pieces['gear_base'], pieces['gear_a'], pieces['gear_b'] = gbase, ga, gb
    pieces['susan_template'] = susan_template()
    pieces['mg996_frame'] = mg996_frame()
    pieces['mg90_plate'] = mg90_plate()
    pieces['switch_pad'] = switch_pad()
    return pieces


PLATES = {
    'a': ('Fit check A: bolts and screws', ['tube_ring_1', 'tube_ring_2', 'tube_ring_3', 'm3_plate', 'pilot_bar', 'switch_pad', 'mg90_plate']),
    'b': ('Fit check B: hole patterns', ['susan_template', 'mg996_frame']),
    'c': ('Fit check C: things that turn', ['fork_1', 'fork_2', 'fork_3', 'spool_1', 'spool_2', 'spool_3',
                                            'dowel_ring_1', 'dowel_ring_2', 'dowel_ring_3', 'gear_base', 'gear_a', 'gear_b']),
}
GAP = 9.0          # room for a 3 mm brim on each piece
BED = 205.0


def pack(sizes):
    """shelf packing, tallest footprint first; returns {key: (x, y)}"""
    order = sorted(sizes, key=lambda k: -sizes[k][1])
    pos, x, y, row_h = {}, 0.0, 0.0, 0.0
    for k in order:
        w, d = sizes[k]
        if x + w > BED:
            x, y, row_h = 0.0, y + row_h + GAP, 0.0
        pos[k] = (x, y)
        x += w + GAP
        row_h = max(row_h, d)
    assert y + row_h <= BED, ('plate too full', y + row_h)
    return pos


def run():
    pieces = build()
    stats = {}
    errs = []
    plates_out = {}
    for pk, (ptitle, keys) in PLATES.items():
        sizes = {}
        for k in keys:
            b = pieces[k].bounding_box()
            sizes[k] = (b[3] - b[0], b[4] - b[1])
        pos = pack(sizes)
        ex = max(pos[k][0] + sizes[k][0] for k in keys) / 2      # center the plate on the bed (Flash Studio bed is -110..110)
        ey = max(pos[k][1] + sizes[k][1] for k in keys) / 2
        placed = []
        pd = os.path.join(TD, f'plate-{pk}')
        os.makedirs(pd, exist_ok=True)
        for f_ in os.listdir(pd):
            os.remove(os.path.join(pd, f_))
        for k in keys:
            s = pieces[k]
            b = s.bounding_box()
            x, y = pos[k]
            s0 = s.translate([-b[0] + x - ex, -b[1] + y - ey, -b[2]])
            placed.append(s0)
            stats[k] = {'size': [round(b[3] - b[0], 1), round(b[4] - b[1], 1), round(b[5] - b[2], 1)], 'g': round(s.volume() / 1000 * 1.24 * 0.6, 1), 'plate': pk}
            finish(s0, k, pd, k, check_png=False)
            os.remove(os.path.join(pd, f'{k}.html'))
        for i in range(len(placed)):
            for j in range(i + 1, len(placed)):
                if (placed[i] ^ placed[j]).volume() > 0.01:
                    errs.append(f'{keys[i]} overlaps {keys[j]}')
        plate = union(placed)
        st = finish(plate, f'sortclaw-fitcheck-{pk}', TD, f'Sorting Claw <span>{html.escape(ptitle)}</span>',
                    specs=[('Pieces', str(len(keys))), ('Bed', '220 x 220 mm')],
                    hint='Try each piece with the real hardware and circle the winner on the fit check sheet.', check_png=False)
        plates_out[pk] = {'title': ptitle, 'pieces': keys, 'size': [round(x) for x in st['size']]}
    for k, s in pieces.items():
        b = s.bounding_box()
        finish(s.translate([-(b[0] + b[3]) / 2, -(b[1] + b[4]) / 2, -b[2]]), f'sortclaw-test-{k}', TD,
               f'Sorting Claw <span>test piece: {html.escape(k.replace("_", " "))}</span>', check_png=False)
    out = {'pieces': stats, 'plates': plates_out, 'errors': errs, 'current': {
               'tube_play_per_side': CLR, 'm4_hole': 4.0 + 2 * CLR, 'm3_hole': 3.0 + 2 * CLR, 'm3_nut_af': 5.8,
               'm8_axle': 8.0 + 2 * CLR, 'spool_dd_extra': 0.2, 'dowel_play': 2 * CLR, 'm2_pilot': 1.8,
               'mg996_pilot': 2.4, 'mg90_pilot': 1.8, 'horn_pilot': 1.6}}
    json.dump(out, open(os.path.join(OUT, 'sortclaw-c-tests.json'), 'w'), indent=1)
    print(json.dumps({'plates': plates_out, 'errors': errs}))


if __name__ == '__main__':
    run()
