"""Sorting Claw: three design alternatives built on one table layout, with fit checks.
Usage: /opt/cad-venv/bin/python make_designs.py OUT_DIR
World (mm): x right, y back (the kid stands at -y), z up, table top z = 0. Robot turn axis at x = y = 0.
Writes OUT_DIR/sortclaw-{a,b,c}-3d.html and OUT_DIR/sortclaw-checks.json."""
import os, sys, json, math, html
import numpy as np
import manifold3d as m

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'ms2000-cad'))
sys.path.insert(0, HERE)
from cadkit import box, cyl, union, M
from dims import D, v

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'out')
os.makedirs(OUT, exist_ok=True)

BT = v('board_t')
PICK = np.array([0.0, -v('pick_r')])
GRIP_Z = BT + v('grip_from_bottom')            # grip height at the pickup X
BIN_R = v('bin_r')
LEFT, RIGHT = 90.0, -90.0                      # turn angles: +90 faces left (recycling), -90 right (trash)


# ---------------- helpers ----------------
def mf(s):
    mm = s.to_mesh()
    return np.array(mm.vert_properties)[:, :3], np.array(mm.tri_verts)


def tube(p0, p1, r, n=12):
    p0, p1 = np.asarray(p0, float), np.asarray(p1, float)
    d = p1 - p0; L = float(np.linalg.norm(d)); z = d / L
    x = np.cross(z, [0, 0, 1.0] if abs(z[2]) < .9 else [1.0, 0, 0]); x /= np.linalg.norm(x); y = np.cross(z, x)
    return M.cylinder(L, r, r, n).transform(np.column_stack([x, y, z, p0]))


def bar(p0, p1, w, t):
    """flat bar from p0 to p1 (3D points), width w across, thickness t (normal to the bar in the vertical plane)"""
    p0, p1 = np.asarray(p0, float), np.asarray(p1, float)
    d = p1 - p0; L = float(np.linalg.norm(d)); e = d / L
    side = np.cross(e, [0, 0, 1.0]); side = side / np.linalg.norm(side) if np.linalg.norm(side) > 1e-6 else np.array([1.0, 0, 0])
    nrm = np.cross(side, e)
    s = M.cube([L, w, t]).translate([0, -w / 2, -t / 2])
    return s.transform(np.column_stack([e, side, nrm, p0]))


def turn(phi):
    """unit forward and lateral vectors for a turn angle in degrees (0 = toward the kid, +90 = left)"""
    a = math.radians(phi)
    return np.array([-math.sin(a), -math.cos(a), 0.0]), np.array([math.cos(a), -math.sin(a), 0.0])


def P(phi, u, w, z):
    """point from (forward u, lateral w, height z) at turn angle phi"""
    d, l = turn(phi)
    return d * u + l * w + np.array([0, 0, z])


def rot(s, phi):
    """turn a part built facing the kid (-y) to turn angle phi (+ = left)"""
    return s.rotate([0, 0, -phi])


def rotx(s, phi):
    """turn a part built facing +x (forward) to turn angle phi"""
    return s.rotate([0, 0, -90 - phi])


def funnel(cx, cy, z_top, d_top, d_low, h, wall=2.5):
    o = M.cylinder(h, d_low / 2 + wall, d_top / 2 + wall, 48).translate([cx, cy, z_top - h])
    i = M.cylinder(h + 0.2, d_low / 2, d_top / 2, 48).translate([cx, cy, z_top - h - 0.1])
    return o - i


def can_at(x, y, z0):
    c = M.cylinder(v('can_h') - 8, v('can_d') / 2, v('can_d') / 2, 40).translate([x, y, z0 + 4])
    c = c + M.cylinder(4, v('can_d') / 2 - 4, v('can_d') / 2, 40).translate([x, y, z0])
    c = c + M.cylinder(4, v('can_d') / 2, 27, 40).translate([x, y, z0 + v('can_h') - 4])
    return c


def napkin_at(x, y, z0):
    r = v('napkin_d') / 2
    return M.sphere(r, 20).scale([1.0, 1.1, 0.85]).translate([x, y, z0 + r * 0.85])


# ---------------- shared scene ----------------
def common(Hb, rise=0.0):
    """table, board, pickup X, U-shaped body with tummy bins and funnels, camera eye-stalk"""
    S = {}
    tw, td = v('table_w'), v('table_d')
    S['table'] = box(-tw / 2, tw / 2, -td + 457.2 / 2 + 60, 457.2 / 2 + 60, -20, -0.5)
    bw, bd = v('board_w'), v('board_d')
    y0 = -bd + 150.0
    S['board'] = box(-bw / 2, bw / 2, y0, y0 + bd, 0, BT)
    S['pickx'] = union([bar([PICK[0] - 30 * c, PICK[1] - 30 * s, BT + 0.6], [PICK[0] + 30 * c, PICK[1] + 30 * s, BT + 0.6], 8, 1.2)
                        for c, s in ((1, 1), (1, -1))])
    # body: two side blocks (tummy bins) and a back block, open in the middle for the robot
    xi, xo, yf, yb, yk = 95.0, 285.0, -95.0, 120.0, 150.0
    shell = []
    for sx in (-1, 1):
        a, b = sorted((sx * xi, sx * xo))
        outer = box(a, b, yf, yb, BT, Hb)
        inner = box(a + 4, b - 4, yf + 4, yb - 4, BT + 4, Hb - 4)
        hole = cyl(sx * BIN_R, 0, Hb - 6, Hb + 1, 96)
        win = box(a + 25, b - 25, yf - 1, yf + 5, BT + 25, Hb - 45)
        shell.append(outer - inner - hole - win)
    shell.append(box(-xo, xo, yb, yk, BT, Hb + 30) - box(-xo + 4, xo - 4, yb + 4, yk - 4, BT + 4, Hb + 26))
    S['body'] = union(shell)
    S['funnels'] = union([funnel(sx * BIN_R, 0, Hb + 4, 120, 82, 34) for sx in (-1, 1)])
    bh = max(60.0, Hb - BT - 70)
    S['bins'] = union([box(sx * BIN_R - 75, sx * BIN_R + 75, -70, 100, BT + 6, BT + 6 + bh)
                       - box(sx * BIN_R - 72, sx * BIN_R + 72, -67, 97, BT + 9, BT + 7 + bh) for sx in (-1, 1)])
    S['windows'] = union([box(sx * BIN_R - 70, sx * BIN_R + 70, yf - 1.5, yf - 0.5, BT + 25, Hb - 45) for sx in (-1, 1)])
    S['recycle_mark'] = box(-BIN_R - 40, -BIN_R + 40, yf - 2.5, yf - 1.5, Hb - 38, Hb - 14)
    S['trash_mark'] = box(BIN_R - 40, BIN_R + 40, yf - 2.5, yf - 1.5, Hb - 38, Hb - 14)
    # electronics on the back block: micro:bit on the driver board
    S['driver'] = box(-v('drv_w') / 2, v('drv_w') / 2, yk + 0.5, yk + 2.1, Hb - 60, Hb - 60 + v('drv_h'))
    S['microbit'] = box(-v('bit_w') / 2, v('bit_w') / 2, yk + 6, yk + 7.6, Hb - 60 + 14, Hb - 60 + 14 + v('bit_h'))
    # camera eye-stalk in front, looking back and down at the pickup X
    cam = np.array([0.0, -300.0, 235.0])
    aim = np.array([PICK[0], PICK[1], BT + rise + 55.0])
    S['_rise'] = rise
    S['_cam'] = (cam, aim)
    S['post'] = tube([0, -300, BT], [0, -300, cam[2] - 30], 9, 16) + cyl(0, -300, BT, BT + 6, 70, 40)
    ax = (aim - cam) / np.linalg.norm(aim - cam)
    side = np.cross(ax, [0, 0, 1.0]); side /= np.linalg.norm(side); up = np.cross(side, ax)
    hw, hh, ht = v('husky_w'), v('husky_h'), v('husky_t')
    hb = M.cube([ht, hw, hh]).translate([-ht, -hw / 2, -hh / 2])
    S['camera'] = hb.transform(np.column_stack([ax, side, up, cam]))
    S['lens'] = M.cylinder(6, 7, 7, 24).rotate([0, 90, 0]).transform(np.column_stack([ax, side, up, cam]))
    eyes = []
    for s in (-1, 1):
        c = cam + up * (hh / 2 + 16) + side * (s * 16) - ax * 4
        eyes.append(M.sphere(15, 24).scale([0.45, 1, 1]).transform(np.column_stack([ax, side, up, c])))
        eyes.append(M.sphere(6, 16).scale([0.5, 1, 1]).transform(np.column_stack([ax, side, up, c + ax * 6 + up * -4])))
    S['eyes_w'] = eyes[0] + eyes[2]
    S['eyes_b'] = eyes[1] + eyes[3]
    # field-of-view pyramid
    L = float(np.linalg.norm(aim - cam)) + 60
    th, tv = math.tan(math.radians(v('husky_hfov') / 2)), math.tan(math.radians(v('husky_vfov') / 2))
    base = [cam + ax * L + side * (sh * th * L) + up * (sv * tv * L) for sh, sv in ((1, 1), (-1, 1), (-1, -1), (1, -1))]
    S['_fov'] = (cam, ax, side, up, th, tv)
    S['fov'] = union([tube(cam, b, 0.8, 6) for b in base] + [tube(base[i], base[(i + 1) % 4], 0.8, 6) for i in range(4)])
    S['_body_box'] = (xi, xo, yf, yb, yk, Hb)
    return S


def fov_check(S):
    cam, ax, side, up, th, tv = S['_fov']
    z0 = BT + S.get('_rise', 0.0)
    pts = []
    for x in (-v('can_d') / 2, v('can_d') / 2):
        for y in (PICK[1] - v('can_d') / 2, PICK[1] + v('can_d') / 2):
            for z in (z0, z0 + v('can_h')):
                pts.append([x, y, z])
    worst = 0.0
    for p in pts:
        q = np.array(p) - cam
        f = q @ ax
        worst = max(worst, abs(q @ side) / (f * th), abs(q @ up) / (f * tv))
    dist = float(np.linalg.norm(np.array([PICK[0], PICK[1], BT + 60]) - cam))
    can_frac = math.degrees(2 * math.atan(v('can_h') / 2 / dist)) / v('husky_vfov')
    return worst, dist, can_frac


def sweep_check(S, pose_fn, z_lift, z_pick, gfb):
    """grab at the X, lift, swing to each funnel: largest overlap (mm3) of moving parts or the held can with anything fixed.
    At the X the waiting can is an obstacle for every moving part except the fingers that close on it."""
    fixed = union([S[k] for k in ('body', 'funnels', 'post', 'camera') if k in S])
    z0 = BT + S.get('_rise', 0.0)
    waiting = can_at(PICK[0], PICK[1], z0)
    worst, where = 0.0, ''
    steps = [(0, z_pick, False)] + [(0, z_lift, True)] + [(sg * a, z_lift, True) for sg in (1, -1) for a in range(15, 91, 15)]
    for phi, z, held in steps:
        o, g = pose_fn(phi, z)
        skip = ('mg996', 'b_base', 'b_susan', 'wa_plate', 'wa_feet')
        mov = union([s for k, s in o.items() if k not in skip])
        if held:
            mov = mov + can_at(g[0], g[1], g[2] - gfb)
            vol = (mov ^ fixed).volume()
        else:
            body = union([s for k, s in o.items() if k not in skip + ('fingers', 'claw')])
            vol = (mov ^ fixed).volume() + (body ^ waiting).volume()
        if vol > worst:
            worst, where = vol, f'turned {phi:+.0f} deg, grip {z:.0f} mm'
    return worst, where


def check(name, ok, value, need, note=''):
    return {'name': name, 'ok': bool(ok), 'value': value, 'need': need, 'note': note}


# ---------------- Design A: kit metal arm ----------------
def ik_a(r, z, limits=True):
    """grip center at radius r, height z -> (a1, a2) degrees or None (limits=False ignores the joint ranges)"""
    gu, gz = v('fing_grip_at') + 25.0, -22.0            # grip center from the wrist pivot
    sz = BT + v('wa_deck_z') + v('wa_shoulder_z')
    wx, wz = r - gu - v('wa_shoulder_fwd'), z - gz - sz
    L1, L2 = v('wa_L1'), v('wa_L2')
    d = math.hypot(wx, wz)
    if d > L1 + L2 - 2 or d < abs(L1 - L2) + 2:
        return None
    best = None
    base = math.atan2(wz, wx)
    k = math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))
    for sgn in (1, -1):
        a1 = base + sgn * k
        ex, ez = L1 * math.cos(a1), L1 * math.sin(a1)
        a2 = math.atan2(wz - ez, wx - ex)
        A1, A2 = math.degrees(a1), math.degrees(a2)
        lo1, hi1 = v('wa_a1'); lo2, hi2 = v('wa_a2'); lor, hir = v('wa_rel')
        if not limits or (lo1 <= A1 <= hi1 and lo2 <= A2 <= hi2 and lor <= A1 - A2 <= hir):
            if best is None or A1 > best[0]:
                best = (A1, A2)
    return best


def arm_a(phi, a1, a2, grip_open, holding=None):
    """Waveshare arm at a pose; returns dict of manifolds"""
    o = {}
    pl, pw = v('wa_plate_l'), v('wa_plate_w')
    o['wa_plate'] = box(-pw / 2, pw / 2, -45, -45 + pl, BT + v('wa_feet'), BT + v('wa_feet') + 3)
    o['wa_feet'] = union([cyl(x, y, BT, BT + v('wa_feet'), 6, 12) for x in (-pw / 2 + 6, pw / 2 - 6) for y in (-39, -45 + pl - 6)])
    o['mg996'] = box(-v('mg996_w') / 2, v('mg996_w') / 2, -10, -10 + v('mg996_l'), BT + v('wa_feet') + 3, BT + v('wa_deck_z') - 3)
    dz = BT + v('wa_deck_z')
    deck = box(-30, 30, -30, 30, dz - 3, dz)
    sb = box(-v('wa_box_w') / 2, v('wa_box_w') / 2, -v('wa_box_d') / 2, v('wa_box_d') / 2, dz, dz + 58) - \
        box(-v('wa_box_w') / 2 + 3, v('wa_box_w') / 2 - 3, -v('wa_box_d') / 2 - 1, v('wa_box_d') / 2 - 3, dz + 3, dz + 59)
    o['wa_turret'] = rot(deck + sb, phi)
    o['mg90_side'] = rot(union([box(sx * 30, sx * 30 + sx * v('mg90_w'), -v('mg90_l') / 2, v('mg90_l') / 2, dz + 30, dz + 30 + v('mg90_h'))
                                if sx > 0 else box(-30 - v('mg90_w'), -30, -v('mg90_l') / 2, v('mg90_l') / 2, dz + 30, dz + 30 + v('mg90_h'))
                                for sx in (1, -1)]), phi)
    sz = dz + v('wa_shoulder_z')
    S0 = P(phi, v('wa_shoulder_fwd'), 0, sz)
    A1, A2 = math.radians(a1), math.radians(a2)
    E = S0 + P(phi, v('wa_L1') * math.cos(A1), 0, v('wa_L1') * math.sin(A1)) - np.array([0, 0, 0])
    E = np.array([E[0], E[1], E[2]])
    Wp = E + P(phi, v('wa_L2') * math.cos(A2), 0, v('wa_L2') * math.sin(A2)) - P(phi, 0, 0, 0)
    links = []
    for w in (-22, 22):
        off = P(phi, 0, w, 0) - P(phi, 0, 0, 0)
        links.append(bar(S0 + off, E + off, 10, 3))
    links.append(bar(E, Wp, 12, 3))
    links.append(bar(S0 + P(phi, -25, 0, 0) - P(phi, 0, 0, 0), S0 + P(phi, -25, 0, 0) - P(phi, 0, 0, 0) + (Wp - E) * 0.6 + np.array([0, 0, 18]), 8, 3))
    o['wa_links'] = union(links)
    # wrist: gripper servo and printed wide fingers (gripper stays level)
    wb = box(-12, 30, -14, 14, -6, 0)
    o['wa_wrist'] = rotx(wb, phi).translate(list(Wp))
    o['mg90_grip'] = rotx(box(0, v('mg90_l'), -v('mg90_w') / 2, v('mg90_w') / 2, 0, v('mg90_h')), phi).translate(list(Wp + np.array([0, 0, 0])))
    fl, gap = v('fing_len'), v('fing_pivot_gap')
    ang = math.radians(v('fing_open_deg') if grip_open else (math.degrees(math.asin(max(0.0, (v('can_d') + 2 - gap) / 2 / v('fing_grip_at'))))
                                                               if holding == 'can' else 20.0))
    fingers = []
    for s in (-1, 1):
        p0 = np.array([25.0, s * gap / 2, -22.0])
        p1 = p0 + np.array([fl * math.cos(ang), s * fl * math.sin(ang), 0])
        f = bar(p0, p1, 6, 18) if False else None
        L = fl
        piece = M.cube([L, 4, 24]).translate([0, -2, -12])
        piece = piece + M.cube([4, 10, 24]).translate([L - 4, -10 if s > 0 else 0, -12])
        piece = piece.rotate([0, 0, math.degrees(s * ang)]).translate(list(p0))
        fingers.append(piece)
    fing = union(fingers)
    o['fingers'] = rotx(fing, phi).translate(list(Wp))
    grip = Wp + P(phi, v('fing_grip_at') + 25.0, 0, -22.0) - P(phi, 0, 0, 0)
    return o, grip


def design_a():
    # highest grip at the funnel radius, then size the tummy boxes to clear it
    zmax = max(z for z in np.arange(40, 400, 1.0) if ik_a(BIN_R, z))
    can_bottom = zmax - v('grip_from_bottom')
    Hb = math.floor((can_bottom - 15) / 5) * 5
    RISE = v('riser_a')
    S = common(Hb, RISE)
    S['riser'] = cyl(PICK[0], PICK[1], BT, BT + RISE, 110, 48)
    S['pickx'] = S['pickx'].translate([0, 0, RISE])
    pick_ok = ik_a(v('pick_r'), GRIP_Z + RISE)
    pick = pick_ok or ik_a(v('pick_r'), GRIP_Z + RISE, limits=False)
    over = ik_a(BIN_R, zmax)
    parts = []
    o1, g1 = arm_a(0, *pick, grip_open=False, holding='can')
    o2, g2 = arm_a(LEFT, *over, grip_open=False, holding='can')
    o3, g3 = arm_a(RIGHT, *over, grip_open=True)
    # reach and range of motion
    lift = zmax - GRIP_Z - RISE
    gap = v('fing_pivot_gap') + 2 * v('fing_grip_at') * math.sin(math.radians(v('fing_open_deg')))
    # torque: shoulder (MG996R) with the arm level and a can, elbow (MG90S) the same
    g = v('wa_link_g')
    r_w = v('wa_L1') + v('wa_L2')
    m_end = v('mg90_g') + v('fing_g') + v('can_g') + 10
    t_sh = (2 * g * v('wa_L1') / 2 + g * (v('wa_L1') + v('wa_L2') / 2) + m_end * (r_w + 75)) / 1000 / 10   # kg*cm
    t_el = (g * v('wa_L2') / 2 + m_end * (v('wa_L2') + 75)) / 1000 / 10
    fw, fd, fcf = fov_check(S)
    checks = [
        check('Claw opens wider than the can', gap >= v('can_d') + 10, f'{gap:.0f} mm', f'{v("can_d") + 10:.0f} mm',
              f'printed fingers; stock fingers open about {v("wa_stock_open"):.0f} mm, too small for a {v("can_d"):.0f} mm can'),
        check('Reaches the pickup X', pick_ok is not None, f'forearm {pick[1]:.0f} deg', f'{v("wa_a2")[0]:.0f} deg or less steep',
              f'grabbing {GRIP_Z - BT + RISE:.0f} mm off the board (on a {RISE:.0f} mm pickup pad) needs the forearm pointing {-pick[1]:.0f} deg down; estimated limit about {-v("wa_a2")[0]:.0f}. Check on arrival'),
        check('Reaches both funnels', over is not None, f'{BIN_R:.0f} mm left and right', 'inside the arm range'),
        check('Lifts the can over the tummy box', can_bottom - Hb >= 10, f'{can_bottom - Hb:.0f} mm clear',
              '10 mm', f'tummy boxes can only be {Hb:.0f} mm tall; highest grip {zmax:.0f} mm'),
        check('Shoulder motor strong enough', v('mg996_kgcm') / t_sh >= 2, f'{v("mg996_kgcm") / t_sh:.1f}x', '2x',
              f'needs {t_sh:.2f} kg-cm arm straight out with a can, MG996R has {v("mg996_kgcm"):.0f}'),
        check('Elbow motor strong enough', v('mg90_kgcm') / t_el >= 2, f'{v("mg90_kgcm") / t_el:.1f}x', '2x',
              f'needs {t_el:.2f} kg-cm with the arm straight out, MG90S has {v("mg90_kgcm"):.1f}; may sag or buzz holding a can far out'),
    ]
    def pf(phi, z):
        a = ik_a(BIN_R, z) or ik_a(BIN_R, z, limits=False)
        return arm_a(phi, *a, grip_open=False, holding='can')
    nap = ik_a(v('pick_r'), BT + RISE + v('napkin_d') / 2)
    nap_free = nap or ik_a(v('pick_r'), BT + RISE + v('napkin_d') / 2, limits=False)
    checks.insert(2, check('Reaches down to a napkin', nap is not None, f'forearm {nap_free[1]:.0f} deg', f'{v("wa_a2")[0]:.0f} deg or less steep',
                           f'grabs the napkin ball through its middle, {RISE + v("napkin_d") / 2:.0f} mm off the board'))
    vol, where = sweep_check(S, pf, zmax, GRIP_Z + RISE, v('grip_from_bottom'))
    checks.append(check('Nothing bumps into anything', vol < 1, f'{vol:.0f} mm3 overlap', '0', where or 'grab, lift, swing to each funnel'))
    meta = {'Hb': Hb, 'lift': lift, 'zmax': zmax, 'gfb': v('grip_from_bottom')}
    return S, [('pose', o1), ('ghostL', o2), ('ghostR', o3)], [g1, g2], checks, meta, (fw, fd, fcf)


# ---------------- Design B: claw crane ----------------
GT = BT + v('grip_top')                          # top-down claws grab near the top of the can


def crane_b(phi, drop, open_):
    o = {}
    top = v('tower_top')
    o['b_base'] = cyl(0, 0, BT, BT + 60, 130, 64) - cyl(0, 0, BT + 4, BT + 57, 122, 64)
    o['mg996'] = box(-v('mg996_w') / 2, v('mg996_w') / 2, -v('mg996_l') / 2 + 10, v('mg996_l') / 2 + 10, BT + 6, BT + 6 + v('mg996_h'))
    o['b_susan'] = cyl(0, 0, BT + 60, BT + 68, 120, 64) - cyl(0, 0, BT + 59, BT + 69, 60, 48)
    tower = box(-22, 22, -22, 22, BT + 68, top) - box(-18, 18, -18, 18, BT + 72, top - 4)
    boom = box(-14, 14, -175, 30, top - 24, top)
    o['b_tower'] = rot(tower + boom, phi)
    o['fs90r'] = rot(box(-v('fs90r_w') / 2, v('fs90r_w') / 2, 22, 22 + v('fs90r_l'), top - 30, top - 30 + v('fs90r_h')), phi)
    o['spool'] = rot(cyl(0, 34, top - 6, top + 6, 2 * v('spool_r'), 32), phi)
    pul = P(phi, BIN_R, 0, top - 30)
    o['pulley'] = rot(M.cylinder(10, 12, 12, 24).rotate([0, 90, 0]).translate([-5, -BIN_R, top - 30]), phi)
    hub_top = pul[2] - drop
    hub = M.cylinder(v('claw3_h'), 30, 34, 40).translate([0, 0, hub_top - v('claw3_h')])
    srv = box(-v('mg90_w') / 2, v('mg90_w') / 2, -v('mg90_l') / 2, v('mg90_l') / 2, hub_top - v('claw3_h') + 6, hub_top - 6)
    fing = []
    rr = (v('claw3_open') / 2) if open_ else (v('can_d') / 2 + 1)
    for k in range(3):
        a = math.radians(k * 120 + 90)
        p0 = np.array([30 * math.cos(a), 30 * math.sin(a), hub_top - v('claw3_h')])
        pm = np.array([(rr + 10) * math.cos(a), (rr + 10) * math.sin(a), hub_top - v('claw3_h') - 18])
        p1 = np.array([(rr + 4) * math.cos(a), (rr + 4) * math.sin(a), hub_top - v('claw3_h') - v('claw3_fing')])
        tip = p1 + np.array([-8 * math.cos(a), -8 * math.sin(a), -6])
        fing.append(tube(p0, pm, 4, 10) + tube(pm, p1, 4, 10) + tube(p1, tip, 4, 10))
    c = P(phi, BIN_R, 0, 0)
    o['claw_hub'] = hub.translate([c[0], c[1], 0])
    o['claw'] = union(fing).translate([c[0], c[1], 0])
    o['mg90_grip'] = srv.translate([c[0], c[1], 0])
    o['string'] = tube(pul - [0, 0, 10], np.array([c[0], c[1], hub_top]), 0.6, 6)
    grip = np.array([c[0], c[1], hub_top - v('claw3_h') - v('claw3_fing') + 12])
    return o, grip


def design_b():
    Hb = v('body_h_b')
    S = common(Hb)
    top = v('tower_top')
    pul_z = top - 30
    fing_reach = v('claw3_h') + v('claw3_fing') - 12      # hub top to grip center
    drop_pick = pul_z - GT - fing_reach
    drop_min = 22.0                                         # hub top stops just under the pulley
    zmax = pul_z - drop_min - fing_reach
    o1, g1 = crane_b(0, drop_pick, False)
    o2, g2 = crane_b(LEFT, drop_min, False)
    o3, g3 = crane_b(RIGHT, drop_min, True)
    gfb = v('grip_top')
    can_bottom = zmax - gfb
    hub_clear = (GT - 12 + v('claw3_fing')) - (BT + v('can_h'))
    load = (v('mg90_g') + 40 + v('can_g')) / 1000           # kg on the string
    winch = v('fs90r_kgcm') / (load * v('spool_r') / 10)
    fw, fd, fcf = fov_check(S)
    checks = [
        check('Claw opens wider than the can', v('claw3_open') >= v('can_d') + 10, f'{v("claw3_open"):.0f} mm', f'{v("can_d") + 10:.0f} mm',
              f'3 printed fingers; grabs {gfb:.0f} mm up, near the top, and the claw body stays {hub_clear:.0f} mm above the can'),
        check('Reaches the pickup X', abs(BIN_R - v('pick_r')) < 1, f'{v("pick_r"):.0f} mm out', 'boom tip over the X', 'boom length is fixed'),
        check('Reaches both funnels', True, f'{BIN_R:.0f} mm left and right', 'boom tip over each funnel', 'the turntable turns 90 each way'),
        check('Lifts the can over the tummy box', can_bottom - Hb >= 10, f'{can_bottom - Hb:.0f} mm clear', '10 mm',
              f'tummy boxes {Hb:.0f} mm tall; tower {top / 25.4:.0f} in tall'),
        check('Winch strong enough', winch >= 2, f'{winch:.0f}x', '2x', f'{load * 1000:.0f} g on a {v("spool_r"):.0f} mm spool, FS90R'),
        check('Claw hangs still', False, 'swings on the string', 'no swing',
              'turn slowly and wait 1 s before letting go; a top switch resets the winch each time'),
    ]
    nz = BT + v('napkin_d') / 2
    checks.insert(2, check('Reaches down to a napkin', pul_z - nz - fing_reach > 0, f'lowers {pul_z - nz - fing_reach:.0f} mm of string', 'string long enough',
                           f'goes lower for a napkin ({nz - BT:.0f} mm) than for a can ({GT - BT:.0f} mm); the camera decides first'))
    pf = lambda phi, z: crane_b(phi, pul_z - z - fing_reach, False)
    vol, where = sweep_check(S, pf, zmax, GT, gfb)
    checks.append(check('Nothing bumps into anything', vol < 1, f'{vol:.0f} mm3 overlap', '0', where or 'grab, lift, swing to each funnel'))
    meta = {'Hb': Hb, 'lift': zmax - GT, 'zmax': zmax, 'gfb': gfb}
    return S, [('pose', o1), ('ghostL', o2), ('ghostR', o3)], [g1, g2], checks, meta, (fw, fd, fcf)


# ---------------- Design C: lift tower ----------------
C_BOOM = 58.0                                     # boom underside above the grip center


def tower_c(phi, gz, open_):
    o = {}
    top = v('col_top')
    o['b_base'] = cyl(0, 0, BT, BT + 60, 130, 64) - cyl(0, 0, BT + 4, BT + 57, 122, 64)
    o['mg996'] = box(-v('mg996_w') / 2, v('mg996_w') / 2, -v('mg996_l') / 2 + 10, v('mg996_l') / 2 + 10, BT + 6, BT + 6 + v('mg996_h'))
    o['b_susan'] = cyl(0, 0, BT + 60, BT + 68, 120, 64) - cyl(0, 0, BT + 59, BT + 69, 60, 48)
    col = box(-25, 25, -25, 25, BT + 68, top) - box(-21, 21, -21, 21, BT + 72, top + 1)
    rack = union([box(-8, 8, -25 - 4, -25, z, z + 3) for z in np.arange(BT + 80, top - 10, 6.3)])
    cap = box(-30, 30, -30, 30, top, top + 6)
    o['c_column'] = rot(col + cap, phi)
    o['c_rack'] = rot(rack, phi)
    bz = gz + C_BOOM
    car = box(-36, 36, -40, 36, bz - 10, bz + 50) - box(-27, 27, -27, 27, bz - 11, bz + 51)
    boom = box(-14, 14, -BIN_R - 22, -36, bz, bz + 20)
    o['c_carriage'] = rot(car + boom, phi)
    o['fs90r'] = rot(box(-v('fs90r_l') / 2, v('fs90r_l') / 2, -40 - v('fs90r_w'), -40, bz + 5, bz + 5 + v('fs90r_h')), phi)
    o['c_switches'] = rot(box(30, 42, -10, 10, top - 16, top - 4) + box(30, 42, -10, 10, BT + 74, BT + 86), phi)
    # claw: gripper servo on top of the boom tip, printed wide fingers hang below and close on the can
    gap = v('fing_pivot_gap')
    half = (v('can_d') / 2 + 1) if not open_ else (v('can_d') / 2 + 22)
    pieces = [box(-22, 22, -BIN_R - 10, -BIN_R + 10, bz - 8, bz)]
    for sx in (-1, 1):
        p0 = np.array([sx * gap / 2, -BIN_R, bz - 8])
        pm = np.array([sx * (half + 8), -BIN_R, bz - 26])
        p1 = np.array([sx * (half + 2), -BIN_R, gz - 12])
        pieces.append(bar(p0, pm, 26, 4) + bar(pm, p1, 26, 4))
    o['claw'] = rot(union(pieces), phi)
    o['mg90_grip'] = rot(box(-v('mg90_w') / 2, v('mg90_w') / 2, -BIN_R + 2, -BIN_R + 2 + v('mg90_l'), bz + 20, bz + 20 + v('mg90_h')), phi)
    grip = P(phi, BIN_R, 0, gz)
    return o, grip


def design_c():
    Hb = v('body_h_tall')
    S = common(Hb)
    top = v('col_top')
    zmax = top - 6 - 4 - 50 - C_BOOM            # carriage top just under the cap switch
    o1, g1 = tower_c(0, GT, False)
    o2, g2 = tower_c(LEFT, zmax, False)
    o3, g3 = tower_c(RIGHT, zmax, True)
    gfb = v('grip_top')
    can_bottom = zmax - gfb
    gap = v('can_d') + 44
    load = (60 + 30 + v('mg90_g') + v('fing_g') + v('can_g') + 10) / 1000
    lift = v('fs90r_kgcm') / (load * v('spool_r') / 10)
    lowest = GT + C_BOOM - 10 - (BT + 68)
    boom_clear = GT + C_BOOM - 8 - (BT + v('can_h'))
    fw, fd, fcf = fov_check(S)
    checks = [
        check('Claw opens wider than the can', gap >= v('can_d') + 10, f'{gap:.0f} mm', f'{v("can_d") + 10:.0f} mm',
              f'printed wide fingers; grabs {gfb:.0f} mm up and the boom stays {boom_clear:.0f} mm above the can'),
        check('Reaches the pickup X', lowest >= 0, f'{v("pick_r"):.0f} mm out', 'carriage clears the base',
              f'carriage bottom {lowest:.0f} mm above the turntable at the grab'),
        check('Reaches both funnels', True, f'{BIN_R:.0f} mm left and right', 'boom tip over each funnel', 'turntable turns 90 each way'),
        check('Lifts the can over the tummy box', can_bottom - Hb >= 10, f'{can_bottom - Hb:.0f} mm clear', '10 mm',
              f'tummy boxes {Hb:.0f} mm tall; column {top / 25.4:.0f} in tall'),
        check('Lift motor strong enough', lift >= 2, f'{lift:.0f}x', '2x', f'carriage plus can {load * 1000:.0f} g on a {v("spool_r"):.0f} mm gear, FS90R'),
        check('Claw hangs still', True, 'rigid carriage', 'no swing', 'rides on the column; two switches mark top and bottom'),
    ]
    nz = BT + v('napkin_d') / 2
    nlow = nz + C_BOOM - 10 - (BT + 68)
    checks.insert(2, check('Reaches down to a napkin', nlow >= 2, f'{nlow:.0f} mm to spare', 'carriage clears the base',
                           f'goes lower for a napkin ({nz - BT:.0f} mm) than for a can ({GT - BT:.0f} mm); the camera decides first'))
    pf = lambda phi, z: tower_c(phi, z, False)
    vol, where = sweep_check(S, pf, zmax, GT, gfb)
    checks.append(check('Nothing bumps into anything', vol < 1, f'{vol:.0f} mm3 overlap', '0', where or 'grab, lift, swing to each funnel'))
    meta = {'Hb': Hb, 'lift': zmax - GT, 'zmax': zmax, 'gfb': gfb}
    return S, [('pose', o1), ('ghostL', o2), ('ghostR', o3)], [g1, g2], checks, meta, (fw, fd, fcf)


# ---------------- page ----------------
COL = {
    'riser': ('#c89b6a', False, 1.0),
    'table': ('#2b3a4f', True, 1.0), 'board': ('#c89b6a', False, 1.0), 'pickx': ('#ff5fa2', False, 1.0),
    'body': ('#9be15d', True, 0.35), 'funnels': ('#9be15d', False, 1.0), 'bins': ('#5a616c', True, 0.8), 'windows': ('#cfe8ff', True, 0.25),
    'recycle_mark': ('#2ecc71', False, 1.0), 'trash_mark': ('#111111', False, 1.0),
    'driver': ('#1d6f3a', False, 1.0), 'microbit': ('#222831', False, 1.0),
    'post': ('#f0b43c', False, 1.0), 'camera': ('#ff9f43', False, 1.0), 'lens': ('#111111', False, 1.0),
    'eyes_w': ('#ffffff', False, 1.0), 'eyes_b': ('#111111', False, 1.0), 'fov': ('#4ad0e8', 'beam', 0.7),
    'wa_plate': ('#2f6fd6', False, 1.0), 'wa_feet': ('#d4af37', False, 1.0), 'wa_turret': ('#2f6fd6', False, 1.0), 'wa_links': ('#3f86f0', False, 1.0),
    'wa_wrist': ('#2f6fd6', False, 1.0), 'fingers': ('#f4f4f4', False, 1.0), 'mg996': ('#222222', False, 1.0), 'mg90_side': ('#3a2a5a', False, 1.0),
    'mg90_grip': ('#3a2a5a', False, 1.0),
    'b_base': ('#ff5fa2', False, 1.0), 'b_susan': ('#c0c6cf', False, 1.0), 'b_tower': ('#ff5fa2', False, 1.0), 'fs90r': ('#222222', False, 1.0),
    'spool': ('#f4f4f4', False, 1.0), 'pulley': ('#f4f4f4', False, 1.0), 'claw': ('#f4f4f4', False, 1.0), 'claw_hub': ('#ff5fa2', False, 1.0), 'string': ('#cfe8ff', False, 1.0),
    'c_column': ('#ff5fa2', False, 1.0), 'c_rack': ('#f4f4f4', False, 1.0), 'c_carriage': ('#ff5fa2', False, 1.0), 'c_switches': ('#e74c3c', False, 1.0),
    'can': ('#c0c6cf', False, 1.0), 'can_held': ('#c0c6cf', 'beam', 0.35), 'napkin': ('#f7f3e8', False, 1.0),
}


def build(key, title, fn, legend_rows, specs_extra):
    S, poses, grips, checks, meta, (fw, fd, fcf) = fn()
    checks.insert(4, check('Camera sees the whole can', fw <= 1.0, f'{fw * 100:.0f}% of the view used', 'under 100%',
                           f'{fd:.0f} mm from the X; a can fills about {fcf * 100:.0f}% of the picture height'))
    bw, bd = v('board_w'), v('board_d')
    checks.append(check('Fits the 3 ft table', bw <= v('table_w') and bd + 300 <= v('table_d'),
                        f'{bw / 25.4:.0f} x {bd / 25.4:.0f} in board', '36 x 30 in table',
                        f'leaves {(v("table_d") - bd) / 25.4:.0f} in behind for the trifold board'))
    parts = []

    def add(k, s, color=None, ghost=None, op=None):
        c, g, o = COL.get(k, ('#cccccc', False, 1.0))
        c = color or c; g = g if ghost is None else ghost; o = o if op is None else op
        vv, ff = mf(s)
        if len(ff) == 0:
            return
        kk = 'beam' if g == 'beam' else k
        parts.append({'k': kk, 'v': np.round(vv, 2).flatten().tolist(), 'f': ff.astype(int).flatten().tolist(),
                      'c': c, 'o': o, 'g': g is True, 'e': g is False})
    for k, s in S.items():
        if not k.startswith('_'):
            add(k, s)
    for name, o in poses:
        for k, s in o.items():
            if name == 'pose':
                add(k, s)
            else:
                add(k, s, ghost='beam', op=0.28)
    # items: the can held at the pickup (grip pose), a napkin waiting on the right
    g0 = grips[0]
    add('can', can_at(g0[0], g0[1], g0[2] - meta['gfb']))
    gl = grips[1]
    add('can_held', can_at(gl[0], gl[1], gl[2] - meta['gfb']))
    add('napkin', napkin_at(200, -240, BT))
    add('napkin', napkin_at(255, -205, BT))
    add('can', can_at(-230, -235, BT))
    focus = {}
    allv = np.vstack([np.array(p['v']).reshape(-1, 3) for p in parts if p['k'] != 'table'])
    focus['setup'] = [allv.min(0).tolist(), allv.max(0).tolist()]
    focus['robot'] = [[-300, -330, 0], [300, 160, max(meta['zmax'] + 120, 300)]]
    focus['claw'] = [[g0[0] - 90, g0[1] - 90, 0], [g0[0] + 90, g0[1] + 90, g0[2] + 120]]
    Hb = meta['Hb']
    dims = [
        {'a': [-bw / 2, -bd + 150, 0], 'b': [bw / 2, -bd + 150, 0], 'off': [0, -50, 0], 'text': '24 in', 'note': 'board'},
        {'a': [bw / 2, -bd + 150, 0], 'b': [bw / 2, 150, 0], 'off': [50, 0, 0], 'text': '18 in', 'note': ''},
        {'a': [-285, -95, BT], 'b': [-285, -95, Hb], 'off': [-40, 0, 0], 'text': f'{Hb:.0f}', 'note': 'tummy box'},
        {'a': [0, 0, BT], 'b': [0, -v('pick_r'), BT], 'off': [0, 0, 0], 'text': f'{v("pick_r"):.0f}', 'note': 'to the X'},
    ]
    legend = '<span class="sep">Colors</span>' + ''.join(f'<span class="key"><i style="background:{c}"></i>{html.escape(n)}</span>' for n, c in legend_rows)
    nfail = sum(not c['ok'] for c in checks)
    specs = [('Checks passed', f'{len(checks) - nfail} of {len(checks)}'), ('Lift', f'{meta["lift"]:.0f} mm'),
             ('Tummy boxes', f'{Hb:.0f} mm tall')] + specs_extra
    focus_btns = ''.join(f'<button data-f="{k}"{" class=on" if k == "robot" else ""}>{t}</button>'
                         for k, t in (('robot', 'Robot'), ('claw', 'Claw and can'), ('setup', 'Whole table')))
    data = {'parts': parts, 'bounds': focus['setup'], 'dims': dims, 'focus': focus, 'focusStart': 'robot', 'fitPad': 1.0,
            'views': {'iso': [-0.65, 1.08], 'front': [0, 1.42], 'side': [-math.pi / 2, 1.42], 'top': [0, .02]}}
    tpl = open(os.path.join(HERE, '..', 'ms2000-cad', 'setup.tpl.html')).read()
    page = (tpl.replace('__TITLE_TEXT__', f'Sorting Claw {title} in 3D')
            .replace('__TITLE_HTML__', f'Sorting Claw <span>{html.escape(title)}</span>')
            .replace('__LEGEND__', legend)
            .replace('__SPECS__', ''.join(f'<div><dt>{html.escape(a)}</dt><dd>{html.escape(b)}</dd></div>' for a, b in specs))
            .replace('__FOCUS__', focus_btns).replace('__FRONT__', 'Kid view')
            .replace('__FILES__', '/projects/addie/sorting-claw/designs')
            .replace('>Print files<', '>All designs<').replace('>Bought<', '>Table<').replace('>Laser<', '>Moves<')
            .replace('__HINT__', 'Solid: the claw grabbing the can at the X. See-through: the claw over the recycling funnel (left) and the trash funnel (right). Blue lines: what the camera sees.')
            .replace('__LINKS__', '<a href="/projects/addie/sorting-claw/designs">All designs</a>')
            .replace('__WHOLE__', title).replace('__WHOLE_C__', '#9be15d')
            .replace('--part:#f0b43c', '--part:#9be15d')
            .replace('__DATA__', json.dumps(data, separators=(',', ':'))))
    open(os.path.join(OUT, f'sortclaw-{key}-3d.html'), 'w').write(page)
    return {'key': key, 'title': title, 'checks': checks, 'Hb': Hb, 'lift': round(meta['lift']), 'zmax': round(meta['zmax']),
            'kb': len(page) // 1024}


LEG = [('Base board', '#c89b6a'), ('Tummy body', '#9be15d'), ('Camera', '#ff9f43'), ('Printed parts', '#ff5fa2'),
       ('Claw fingers', '#f4f4f4'), ('Motors', '#222222'), ('Camera view', '#4ad0e8')]
res = [
    build('a', 'A: Kit Arm', design_a, [('Metal kit arm', '#2f6fd6')] + LEG, [('Arm', 'Waveshare metal kit')]),
    build('b', 'B: Claw Crane', design_b, LEG, [('Arm', 'printed crane, string winch')]),
    build('c', 'C: Lift Tower', design_c, LEG, [('Arm', 'printed column, gear lift')]),
]
json.dump({'designs': res, 'dims': {k: {'mm': list(val) if isinstance(val, tuple) else val, 'basis': b, 'note': n}
                                     for k, (val, b, n) in D.items()}},
          open(os.path.join(OUT, 'sortclaw-checks.json'), 'w'), indent=1)
for r in res:
    print(r['title'], 'Hb', r['Hb'], 'lift', r['lift'], 'zmax', r['zmax'], r['kb'], 'KB')
    for c in r['checks']:
        print('   ', 'OK ' if c['ok'] else 'NO ', c['name'], '|', c['value'], '| need', c['need'], '|', c['note'])
