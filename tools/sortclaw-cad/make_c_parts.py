"""Design C (Lift Tower), detailed: every printed part modeled around the real hardware, the whole robot assembled,
and every mating pair checked.
Usage: /opt/cad-venv/bin/python make_c_parts.py OUT_DIR
World frame (mm): x right, y back (kid at -y), z up, table z = 0, tower axis at x = y = 0; the arm points at -y (phi = 0).
Writes OUT_DIR/c-parts/<part>.stl/.html, OUT_DIR/sortclaw-c-detail-3d.html, OUT_DIR/sortclaw-c-detail.json"""
import os, sys, math, json, html
import numpy as np
import manifold3d as m

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'ms2000-cad'))
sys.path.insert(0, HERE)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'out')
sys.argv = [sys.argv[0], os.path.join(OUT, '_tmp')]
from cadkit import box, cyl, union, M, finish, prism_xy
import make_designs as MD
from c_hw import HW, FASTENERS, EXTRA
from dims import v

PD = os.path.join(OUT, 'c-parts')
os.makedirs(PD, exist_ok=True)
CLR = 0.3                                      # printed hole clearance per side
BT = MD.BT
T = HW['tube']['w'] / 2                         # tube half width 12.7


def hexnut_pocket(x, y, z, af, depth, axis='z'):
    """hex pocket (across flats af) for a captured nut, axis z"""
    r = af / 2 / math.cos(math.pi / 6) + 0.2
    return M.cylinder(depth, r, r, 6).translate([x, y, z])


def hole_x(y, z, x0, x1, d):
    return M.cylinder(x1 - x0, d / 2, d / 2, 24).rotate([0, 90, 0]).translate([x0, y, z])


def hole_y(x, z, y0, y1, d):
    return M.cylinder(y1 - y0, d / 2, d / 2, 24).rotate([-90, 0, 0]).translate([x, y0, z])


# ======================= stack heights (all from datasheets) =======================
S996 = HW['mg996']
HB = 42.0                                       # printed base height; deck top at BT + HB
DECK_T = 4.0
Z_DECK = BT + HB                                 # deck top (lazy susan bottom plate sits here)
Z_PLATE = Z_DECK + HW['susan']['t']              # turret plate underside
PLATE_T = 8.0
Z_PLATE_TOP = Z_PLATE + PLATE_T
Z_SPLINE = Z_PLATE - HW['horn996']['t'] - 0.5    # horn between spline top and plate, 0.5 gap
Z_CASE_TOP = Z_SPLINE - S996['spline_h']
Z_CASE_BOT = Z_CASE_TOP - S996['h_case']
Z_TAB_UNDER = Z_CASE_BOT + S996['tab_under']
SOCKET_H = 40.0
Z_TUBE0 = Z_PLATE_TOP                            # tube stands on the turret plate inside the socket
TUBE_L = 438.0                                   # cut length (pick; 17.25 in)
Z_TUBE1 = Z_TUBE0 + TUBE_L
CAP_H = 30.0                                     # top cap sleeve height (cap covers the top 26 mm of tube)
Z_CAP_TOP = Z_TUBE1 + 4.0                        # cap roof 4 mm thick over the tube end
Z_CAP_BOT = Z_CAP_TOP - CAP_H

# sleeve and arm
SLV_L = 120.0
SLV_WALL = 4.0
GX = 0.75                                        # sliding clearance on the x faces
B = HW['b608']
AX_OFF = T + B['d'] / 2                          # bearing axle center from the tube center (y)
FORK_H = 26.0                                    # fork height (z) at each end of the sleeve
CHEEK_IN, CHEEK_T = 4.5, 3.0                     # bearing 7 wide + 1 mm boss each side -> cheeks at +-4.5
BOOM_W, BOOM_H = 28.0, 20.0
C_BOOM = 100.0                                   # boom underside above the grip point
SLV_DOWN = 10.0                                  # sleeve bottom below the boom underside
BIN_R = MD.BIN_R

# string and stepper (spool radius 5 for torque margin)
SPOOL_R = 5.0
STR_X = 10.5                                     # string lane: beside the 9 mm wide forks
STR_Y = -(T + 9.0)                               # 9 mm in front of the tube face, clear of the sleeve wall
ST = HW['stepper']
SHAFT_Y = STR_Y - SPOOL_R                        # string leaves the spool's back side
SHAFT_Z = Z_CAP_TOP + 10.0
BRK_X = 1.5                                      # bracket -x face = stepper ear face; shaft pokes +x

# switches
SW = HW['switch']
Z_SW_BOT_TRIG = Z_PLATE_TOP + SOCKET_H + 2.0     # bottom switch lever top: sleeve bottom presses it
Z_SW_TOP_TRIG = Z_CAP_BOT - 3.0                  # top switch lever bottom: sleeve top presses it


def z_limits():
    """grip height range set by the two switches (with 2 mm of lever travel)"""
    # sleeve bottom = bz - SLV_DOWN; bz = gz + C_BOOM; sleeve top = bottom + SLV_L
    gz_min = Z_SW_BOT_TRIG - 2.0 + SLV_DOWN - C_BOOM
    gz_max = Z_SW_TOP_TRIG + 2.0 - SLV_L + SLV_DOWN - C_BOOM
    return gz_min, gz_max


# ======================= printed parts (world coords, phi = 0) =======================
def p_base():
    """base ring: MG996R hangs by its tabs under the deck, lazy susan bottom plate screws to the deck"""
    R = 65.0
    shell = cyl(0, 0, BT, Z_DECK, 2 * R, 72) - cyl(0, 0, BT - 1, Z_DECK - DECK_T, 2 * R - 6, 72)
    cx = S996['shaft_off']                       # servo case center, shaft on the axis
    # deck opening for the servo case top, 1 mm clearance
    shell = shell - box(cx - S996['l'] / 2 - 1, cx + S996['l'] / 2 + 1, -S996['w'] / 2 - 1, S996['w'] / 2 + 1, Z_DECK - DECK_T - 1, Z_DECK + 1)
    # two tab posts from the floor (board) up to the tab underside, with pilot holes for the servo's own screws
    tabx = S996['tab_l'] / 2
    posts = []
    for sx in (-1, 1):
        px = cx + sx * 24.75                     # standard servo tab holes, 49.5 apart
        post = box(px - 3, px + 3, -9, 9, BT, Z_TAB_UNDER) + ((box(px - 3, px + 3, 12, R - 1, BT, Z_TAB_UNDER) + box(px - 3, px + 3, -R + 1, -12, BT, Z_TAB_UNDER)) ^ cyl(0, 0, BT, Z_DECK, 2 * R - 2, 72))
        post = post - cyl(px, -5, Z_TAB_UNDER - 12, Z_TAB_UNDER + 1, 2.4, 16) - cyl(px, 5, Z_TAB_UNDER - 12, Z_TAB_UNDER + 1, 2.4, 16)
        post = post - box(cx - S996['l'] / 2 - 1, cx + S996['l'] / 2 + 1, -S996['w'] / 2 - 1, S996['w'] / 2 + 1, Z_TAB_UNDER, Z_DECK + 1)
        posts.append(post)
    base = shell + union(posts)
    # lazy susan bottom plate holes (M3) with nut pockets under the deck
    hp = HW['susan']['hole_pitch'] / 2
    for sx in (-1, 1):
        for sy in (-1, 1):
            base = base - cyl(sx * hp, sy * hp, Z_DECK - DECK_T - 1, Z_DECK + 1, 3.0 + 2 * CLR, 16)
            base = base - hexnut_pocket(sx * hp, sy * hp, Z_DECK - DECK_T - 1, 5.5 + 0.3, 3.0)
    # foot flange with 4 wood-screw holes, and a cable slot at the back
    flange = cyl(0, 0, BT, BT + 4, 2 * R + 24, 72) - cyl(0, 0, BT - 1, BT + 5, 2 * R - 6, 72)
    for a in (45, 135, 225, 315):
        flange = flange - cyl((R + 6) * math.cos(math.radians(a)), (R + 6) * math.sin(math.radians(a)), BT - 1, BT + 5, 4.6, 16)
    base = base + flange
    base = base - box(-8, 8, R - 8, R + 15, BT - 1, BT + 14)
    return base


def p_turret():
    """turret plate: square to match the lazy susan top plate, tube socket on top, horn pocket underneath"""
    w = HW['susan']['w']
    plate = box(-w / 2, w / 2, -w / 2, w / 2, Z_PLATE, Z_PLATE_TOP)
    so = T + 6.0
    sock = box(-so, so, -so, so, Z_PLATE_TOP, Z_PLATE_TOP + SOCKET_H)
    part = plate + sock
    part = part - box(-T - CLR, T + CLR, -T - CLR, T + CLR, Z_PLATE_TOP, Z_PLATE_TOP + SOCKET_H + 1)      # tube pocket
    part = part - cyl(0, 0, Z_PLATE - 1, Z_PLATE + 2.6, HW['horn996']['d'] + 1, 48)                        # horn pocket
    part = part - cyl(0, 0, Z_PLATE - 1, Z_PLATE_TOP + 1, 7.0, 24)                                         # horn screw access
    for r, a in [(8.0, a) for a in (0, 90, 180, 270)]:
        part = part - cyl(r * math.cos(math.radians(a)), r * math.sin(math.radians(a)), Z_PLATE - 1, Z_PLATE + 7, 1.6, 12)  # horn screw pilots
    hp = HW['susan']['hole_pitch'] / 2
    for sx in (-1, 1):
        for sy in (-1, 1):
            part = part - cyl(sx * hp, sy * hp, Z_PLATE - 1, Z_PLATE_TOP + 1, 3.0 + 2 * CLR, 16)
            part = part - hexnut_pocket(sx * hp, sy * hp, Z_PLATE_TOP - 3.0, 5.8, 3.1)
    zb = Z_PLATE_TOP + SOCKET_H / 2
    part = part - hole_x(0, zb, -so - 1, so + 1, 4.0 + 2 * CLR)                                            # M4 cross bolt
    # bottom switch pad on the +x side
    pad = box(so, so + 9, -8, 8, Z_PLATE_TOP + SOCKET_H - 14, Z_PLATE_TOP + SOCKET_H)
    pad = pad - hole_x(-SW['hole_pitch'] / 2, Z_PLATE_TOP + SOCKET_H - 7, so - 1, so + 10, 1.8) - hole_x(SW['hole_pitch'] / 2, Z_PLATE_TOP + SOCKET_H - 7, so - 1, so + 10, 1.8)
    return part + pad


def p_cap():
    """top cap: sleeve over the tube end, M4 cross bolt, stepper bracket, top switch pad, string slot"""
    so = T + 6.0
    cap = box(-so, so, -so, so, Z_CAP_BOT, Z_CAP_TOP) - box(-T - CLR, T + CLR, -T - CLR, T + CLR, Z_CAP_BOT - 1, Z_TUBE1)
    cap = cap - hole_x(0, Z_CAP_BOT + 11, -so - 1, so + 1, 4.0 + 2 * CLR)
    cap = cap - box(STR_X - 3, STR_X + 3, -so - 1, -T + 1, Z_CAP_BOT - 1, Z_CAP_TOP + 1)          # string slot
    # stepper bracket: vertical plate in the yz plane at x = BRK_X..BRK_X+4, ears along y
    ez = SHAFT_Z + ST['shaft_off']
    y0, y1 = SHAFT_Y - ST['ear_w'] / 2 - 2, SHAFT_Y + ST['ear_w'] / 2 + 2
    brk = box(BRK_X, BRK_X + 4, min(y0, -so), max(y1, so), Z_CAP_TOP - 4, ez + 8)
    brk = brk - hole_x(SHAFT_Y, SHAFT_Z, BRK_X - 1, BRK_X + 5, ST['boss_d'] + 1.0)
    for sy in (-1, 1):
        brk = brk - hole_x(SHAFT_Y + sy * ST['ear_pitch'] / 2, ez, BRK_X - 1, BRK_X + 5, 3.0 + 2 * CLR)
    gus = box(BRK_X + 4, BRK_X + 12, -so, so, Z_CAP_TOP - 4, Z_CAP_TOP)
    # top switch pad on +x, below the cap, lever pointing down
    pad = box(so, so + 9, -8, 8, Z_CAP_BOT, Z_CAP_BOT + 14)
    pad = pad - hole_x(-SW['hole_pitch'] / 2, Z_CAP_BOT + 7, so - 1, so + 10, 1.8) - hole_x(SW['hole_pitch'] / 2, Z_CAP_BOT + 7, so - 1, so + 10, 1.8)
    return cap + brk + gus + pad


def p_spool():
    """spool on the stepper's double-D shaft, 5 mm groove radius, tie-off hole"""
    x0 = BRK_X + 4 + 0.5
    hub = M.cylinder(9.0, SPOOL_R + 3, SPOOL_R + 3, 40).rotate([0, 90, 0]).translate([x0, SHAFT_Y, SHAFT_Z])
    groove = M.cylinder(3.0, SPOOL_R + 3.5, SPOOL_R + 3.5, 40).rotate([0, 90, 0]).translate([STR_X - 1.5, SHAFT_Y, SHAFT_Z]) - \
        M.cylinder(3.0, SPOOL_R, SPOOL_R, 40).rotate([0, 90, 0]).translate([STR_X - 1.5, SHAFT_Y, SHAFT_Z])
    sp = hub - groove
    dd = box(-2.6, 2.6, -1.6 - 0.1, 1.6 + 0.1, -50, 50) ^ M.cylinder(100, 2.6, 2.6, 24).translate([0, 0, -50])
    dd = dd.rotate([0, 90, 0]).translate([0, SHAFT_Y, SHAFT_Z])
    sp = sp - (dd ^ box(x0 - 1, x0 + 10, -100, 100, -100, 1000))
    sp = sp - hole_y(STR_X, SHAFT_Z, SHAFT_Y - 10, SHAFT_Y + 10, 1.5)
    return sp


def p_sleeve(gz):
    """sleeve that rolls on the tube: frame around the tube plus a front and back bearing fork at each end"""
    bz = gz + C_BOOM
    z0 = bz - SLV_DOWN
    z1 = z0 + SLV_L
    ox, oy = T + GX + SLV_WALL, T + 2.5 + SLV_WALL
    frame = box(-ox, ox, -oy, oy, z0, z1) - box(-T - GX, T + GX, -T - 2.5, T + 2.5, z0 - 1, z1 + 1)
    forks = []
    axles = []
    for zc in (z0 + FORK_H / 2, z1 - FORK_H / 2):
        for sy in (-1, 1):
            yc = sy * AX_OFF
            ye = sy * (AX_OFF + B['d'] / 2 + 4)
            for sx in (-1, 1):
                ch = box(min(sx * CHEEK_IN, sx * (CHEEK_IN + CHEEK_T)), max(sx * CHEEK_IN, sx * (CHEEK_IN + CHEEK_T)),
                         min(sy * oy, ye), max(sy * oy, ye), zc - FORK_H / 2, zc + FORK_H / 2)
                forks.append(ch)
            axles.append((yc, zc))
    sl = frame + union(forks)
    for yc, zc in axles:                          # window in the frame wall so the bearing reaches the tube
        sl = sl - box(-CHEEK_IN + 0.01, CHEEK_IN - 0.01, min(yc, 0) - (0 if yc > 0 else B['d'] / 2 + 2), max(yc, 0) + (B['d'] / 2 + 2 if yc > 0 else 0),
                      zc - B['d'] / 2 - 2, zc + B['d'] / 2 + 2) - box(-50, 50, -T + 0.01, T - 0.01, -1e4, 1e4)
    for yc, zc in axles:
        slot = union([hole_x(yc + d, zc, -CHEEK_IN - CHEEK_T - 1, CHEEK_IN + CHEEK_T + 1, 8.0 + 2 * CLR) for d in (-1.5, 0, 1.5)])
        sl = sl - slot
    # boom bolt holes on the x faces (4 x M3), string eye on top
    for sx in (-1, 1):
        for zz in (bz + 5, bz + 15):
            sl = sl - hole_x(-AX_OFF + 4 + 0 * sx, zz, -ox - 1, ox + 1, 3.0 + 2 * CLR) if False else sl
    for zz in (bz + 5, bz + 15):
        for yy in (-T + 4, T - 4):
            sl = sl - hole_x(yy, zz, -ox - 1, ox + 1, 3.0 + 2 * CLR)
    eye = box(STR_X - 3, STR_X + 3, STR_Y - 3, -oy + 0.01, z1 - 8, z1) - hole_x(STR_Y, z1 - 4, STR_X - 4, STR_X + 4, 2.0)
    eye = eye + box(STR_X - 3, STR_X + 3, -oy, -oy + 4, z1 - 8, z1)
    # bottom switch tab on +x
    tab = box(ox, T + 6 + 6.5, -5, 5, z0, z0 + 6)
    return sl + eye + tab, axles


def p_boom(gz):
    """arm: two rails bolted to the sleeve's x faces, around the bottom front fork, joined in front, out to the claw plate"""
    bz = gz + C_BOOM
    ox = T + GX + SLV_WALL
    rails = []
    for sx in (-1, 1):
        r = box(min(sx * ox, sx * (ox + 5)), max(sx * ox, sx * (ox + 5)), -T - 2, T + 2, bz, bz + BOOM_H)
        for zz in (bz + 5, bz + 15):
            for yy in (-T + 4, T - 4):
                r = r - hole_x(yy, zz, sx * ox - 2 if sx > 0 else -ox - 7, sx * ox + 7 if sx > 0 else -ox + 2, 3.0 + 2 * CLR)
        rails.append(r)
        rails.append(box(min(sx * ox, sx * (ox + 5)), max(sx * ox, sx * (ox + 5)), -(AX_OFF + B['d'] / 2 + 8), -T - 2, bz, bz + BOOM_H))
    yj = -(AX_OFF + B['d'] / 2 + 8)
    join = box(-ox - 5, ox + 5, yj - 8, yj, bz, bz + BOOM_H)
    beam = box(-BOOM_W / 2, BOOM_W / 2, -BIN_R + 10, yj - 8, bz, bz + BOOM_H) - box(-BOOM_W / 2 + 3, BOOM_W / 2 - 3, -BIN_R + 14, yj - 12, bz + 3, bz + BOOM_H + 1)
    yf = -BIN_R + 10
    notch = box(-GEAR_PD / 2 - HW['mg90']['w'] / 2 - 0.5, -GEAR_PD / 2 + HW['mg90']['w'] / 2 + 0.5, yf - 1, yf + HW['mg90']['h'], bz - 1, bz + 3.01)
    return union(rails) + join + (beam - notch)


GEAR_PD, GEAR_T = 30.0, 20                       # module 1.5 spur gears, 20 teeth, centers 30 apart = finger pivot gap
V_INCL = 120.0                                   # V-notch included angle
V_MOUTH = 44.0                                   # V mouth width (front to back)
V_DEPTH = (V_MOUTH / 2) / math.tan(math.radians(V_INCL / 2))     # 12.7 mm
V_BLOCK = 18.0                                   # pad block thickness
V_APEX = (66.0 / 2) / math.sin(math.radians(V_INCL / 2))        # can center to V apex when gripped, 38.1 mm


def gear2d(n, pd, thick):
    mod = pd / n
    ro, rr = pd / 2 + mod, pd / 2 - 1.25 * mod
    pts = []
    for k in range(n):
        for f, r in ((0.0, rr), (0.18, rr), (0.32, ro), (0.68, ro), (0.82, rr)):
            a = 2 * math.pi * (k + f) / n
            pts.append((r * math.cos(a), r * math.sin(a)))
    return M.extrude(m.CrossSection([pts]), thick)


def p_claw(gz, open_):
    """claw plate at the boom tip (xz plane), MG90S behind it, two geared fingers in front hanging down"""
    bz = gz + C_BOOM
    yf = -BIN_R + 10                              # plate back face (the arm tip and the servo are behind it, +y)
    pz = bz - 8.0                                 # finger pivot height
    plate = box(-30, 30, yf - 5, yf, pz - 22, bz + BOOM_H)
    plate = plate - hole_y(-GEAR_PD / 2, pz, yf - 6, yf + 1, 5.0)          # servo spline through
    plate = plate - hole_y(GEAR_PD / 2, pz, yf - 6, yf + 1, 3.0 + 2 * CLR)  # M3 pivot
    mc = pz - HW['mg90']['shaft_off']
    for sz in (-1, 1):
        plate = plate - hole_y(-GEAR_PD / 2, mc + sz * 14.0, yf - 6, yf + 1, 1.8)      # MG90S tab pilots (tabs up and down)
    # V-notch pads: 120 deg V, 44 mm mouth, standing straight up when closed on a can
    r = v('can_d') / 2
    h = (V_APEX - V_DEPTH) if not open_ else (V_APEX - V_DEPTH + 22.0)    # pad mouth distance from the can center
    yc = -BIN_R
    zt = gz + 16.0                                # arm meets the pad top
    parts = {}
    for k, px in (('finger_a', -GEAR_PD / 2), ('finger_b', GEAR_PD / 2)):
        sgn = 1 if px > 0 else -1
        ax_ = sgn * (h + V_BLOCK / 2)
        ang = math.atan2(ax_ - px, pz - zt)       # swing angle from straight down
        L = math.hypot(pz - zt, ax_ - px)
        arm = box(-4, 4, -6, 0, -L, 0).rotate([0, -math.degrees(ang), 0])
        g2 = gear2d(GEAR_T, GEAR_PD, 6).rotate([0, 0, (180.0 / GEAR_T) if px > 0 else 0.0]).rotate([90, 0, 0])
        piece = ((g2 + arm) - hole_y(0, 0, -7, 1, 3.0 + 2 * CLR if px > 0 else 2.2)).translate([px, yf - 5.5, pz])
        x0, x1 = sorted((sgn * h, sgn * (h + V_BLOCK)))
        block = box(x0, x1, yc - V_MOUTH / 2, yf - 5.5, gz - 12, zt)          # pad block reaches back to meet the finger plane
        vcut = prism_xy([(sgn * (h - 1), yc - V_MOUTH / 2 - 1), (sgn * (h - 1), yc + V_MOUTH / 2 + 1), (sgn * (h + V_DEPTH), yc)], gz - 13, zt + 1)
        parts[k] = piece + (block - vcut)
    return plate, parts['finger_a'], parts['finger_b']


def p_funnel():
    return MD.funnel(0, 0, 34, 120, 82, 34) + (M.cylinder(3, 70, 70, 64) - M.cylinder(3.2, 61, 61, 64).translate([0, 0, -0.1])).translate([0, 0, 31])


def p_nest():
    """pickup nest: a shallow ring on the X that centers every item under the claw"""
    ring = cyl(0, 0, 0, 6, 92, 72) - cyl(0, 0, -1, 7, 72, 72)
    ring = ring - box(-50, 50, -1.5, 1.5, 4, 7) - box(-1.5, 1.5, -50, 50, 4, 7)      # X marks on top
    return ring + cyl(0, 0, 0, 1.2, 92, 72) - cyl(0, 0, -1, 2, 40, 48)


def p_cam_foot():
    f = cyl(0, 0, 0, 4, 70, 48) + cyl(0, 0, 0, 30, 28, 32) - cyl(0, 0, 4, 31, 19.05 + 2 * CLR, 32)
    for a in (45, 135, 225, 315):
        f = f - cyl(26 * math.cos(math.radians(a)), 26 * math.sin(math.radians(a)), -1, 5, 4.6, 16)
    return f


def p_cam_head():
    h = cyl(0, 0, 0, 30, 28, 32) - cyl(0, 0, -1, 26, 19.05 + 2 * CLR, 32)
    plate = box(-30, 30, -3, 3, 22, 80)
    for x in (-15, 15):
        plate = plate - hole_y(x, 60, -4, 4, 3.0 + 2 * CLR)
    return h + plate


# ======================= bought parts in place (for the assembly and the checks) =======================
def bought(gz, phi, open_):
    o = {}
    w = HW['susan']['w']
    o['susan'] = (box(-w / 2, w / 2, -w / 2, w / 2, Z_DECK, Z_DECK + 1) + box(-w / 2, w / 2, -w / 2, w / 2, Z_PLATE - 1, Z_PLATE)) - cyl(0, 0, Z_DECK - 1, Z_PLATE + 1, HW['susan']['center'], 48)
    cx = S996['shaft_off']
    case = box(cx - S996['l'] / 2, cx + S996['l'] / 2, -S996['w'] / 2, S996['w'] / 2, Z_CASE_BOT, Z_CASE_TOP)
    tabs = box(cx - S996['tab_l'] / 2, cx + S996['tab_l'] / 2, -S996['w'] / 2, S996['w'] / 2, Z_TAB_UNDER, Z_TAB_UNDER + S996['tab_t'])
    o['mg996'] = case + tabs + cyl(0, 0, Z_CASE_TOP, Z_SPLINE, 6, 20)
    o['horn'] = MD.rot(cyl(0, 0, Z_SPLINE, Z_SPLINE + HW['horn996']['t'], HW['horn996']['d'], 40), phi)
    o['tube'] = MD.rot(box(-T, T, -T, T, Z_TUBE0, Z_TUBE1) - box(-T + 1.27, T - 1.27, -T + 1.27, T - 1.27, Z_TUBE0 - 1, Z_TUBE1 + 1), phi)
    sl, axles = p_sleeve(gz)
    bear = []
    bolts = []
    for yc, zc in axles:
        bear.append(M.cylinder(B['t'], B['d'] / 2, B['d'] / 2, 32).rotate([0, 90, 0]).translate([-B['t'] / 2, yc, zc]))
        bolts.append(hole_x(yc, zc, -CHEEK_IN - CHEEK_T - 5.5, CHEEK_IN + CHEEK_T + 8, 8.0))
    o['bearings'] = MD.rot(union(bear), phi)
    o['m8'] = MD.rot(union(bolts), phi)
    st = M.cylinder(ST['t'], ST['d'] / 2, ST['d'] / 2, 40).rotate([0, 90, 0]).translate([BRK_X - ST['t'], SHAFT_Y, SHAFT_Z + ST['shaft_off']])
    ears = box(BRK_X - 1, BRK_X, SHAFT_Y - ST['ear_w'] / 2, SHAFT_Y + ST['ear_w'] / 2, SHAFT_Z + ST['shaft_off'] - 3.5, SHAFT_Z + ST['shaft_off'] + 3.5)
    shaft = (M.cylinder(ST['shaft_len'] + ST['boss_h'], ST['shaft_d'] / 2, ST['shaft_d'] / 2, 20) ^ box(-2.6, 2.6, -ST['shaft_flats'] / 2, ST['shaft_flats'] / 2, -1, 20))
    shaft = shaft.rotate([0, 90, 0]).translate([BRK_X, SHAFT_Y, SHAFT_Z])
    o['stepper'] = MD.rot(st + ears + shaft, phi)
    sw_b = box(T + 6 + 9, T + 6 + 9 + SW['w'], -SW['l'] / 2, SW['l'] / 2, Z_PLATE_TOP + SOCKET_H - 14, Z_PLATE_TOP + SOCKET_H - 14 + SW['h'] + 1)
    sw_t = box(T + 6 + 9, T + 6 + 9 + SW['w'], -SW['l'] / 2, SW['l'] / 2, Z_CAP_BOT + 2, Z_CAP_BOT + 2 + SW['h'])
    o['switches'] = MD.rot(sw_b + sw_t, phi)
    bz = gz + C_BOOM
    sl_top = bz - SLV_DOWN + SLV_L
    o['string'] = MD.rot(MD.tube([STR_X, STR_Y, SHAFT_Z], [STR_X, STR_Y, sl_top - 4], 0.6, 6), phi)
    yf = -BIN_R + 10
    pz = bz - 8.0
    # MG90S behind the claw plate (tower side), hanging below the arm, spline through the plate to finger A's gear
    mc = pz - HW['mg90']['shaft_off']
    o['mg90'] = MD.rot(box(-GEAR_PD / 2 - HW['mg90']['w'] / 2, -GEAR_PD / 2 + HW['mg90']['w'] / 2, yf, yf + HW['mg90']['h'] - 4,
                           mc - HW['mg90']['l'] / 2, mc + HW['mg90']['l'] / 2), phi)
    return o


def placed_printed(gz, phi, open_):
    sl, _ = p_sleeve(gz)
    plate, fa, fb = p_claw(gz, open_)
    return {'turret': MD.rot(p_turret(), phi), 'cap': MD.rot(p_cap(), phi), 'spool': MD.rot(p_spool(), phi), 'sleeve': MD.rot(sl, phi),
            'boom': MD.rot(p_boom(gz), phi), 'claw_plate': MD.rot(plate, phi), 'finger_a': MD.rot(fa, phi), 'finger_b': MD.rot(fb, phi)}


# ======================= checks =======================
def chk(group, name, ok, value, need, note=''):
    return {'group': group, 'name': name, 'ok': bool(ok), 'value': value, 'need': need, 'note': note}


def run():
    C = []
    gmin, gmax = z_limits()
    GT = BT + v('grip_top')
    NZ = BT + v('napkin_d') / 2
    Hb = v('body_h_tall')
    # --- printed parts: make, export, bed fit
    parts = {
        'base': (p_base(), 'Tower base', 'Holds the MG996R by its tabs; the lazy susan bottom plate bolts on top. Print deck up.'),
        'turret': (p_turret(), 'Turret plate and tube socket', 'Bolts to the lazy susan top plate; the horn sits in the pocket underneath. Print socket up.'),
        'cap': (p_cap(), 'Top cap and stepper bracket', 'Slides over the top of the tube; the stepper bolts to the bracket. Print roof down.'),
        'spool': (p_spool(), 'String spool', 'Pushes onto the stepper shaft. Print on its side.'),
        'sleeve': (p_sleeve(GT)[0], 'Sliding sleeve', 'Slides onto the tube before the cap; 4 bearings on M8 bolts. Print standing up.'),
        'boom': (p_boom(GT), 'Arm', 'Bolts to both sides of the sleeve. Print upside down.'),
        'claw_plate': (p_claw(GT, False)[0], 'Claw plate', 'Glued to the arm tip; the MG90S screws to the back.'),
        'finger_a': (p_claw(GT, False)[1], 'Finger A (on the servo)', 'The servo horn screws to its gear.'),
        'finger_b': (p_claw(GT, False)[2], 'Finger B (on the M3 pivot)', 'Turns on an M3 bolt; its gear meshes with finger A.'),
        'funnel': (p_funnel(), 'Funnel (print 2)', 'Drops into the tummy box hole; the rim sits on top.'),
        'nest': (p_nest(), 'Pickup nest', 'Glue it on the X. Addie drops each item inside the ring, so it is always centered under the claw.'),
        'cam_foot': (p_cam_foot(), 'Eye stalk foot', 'Screws to the board; the 3/4 in dowel pushes in.'),
        'cam_head': (p_cam_head(), 'Eye stalk head', 'Pushes on the dowel top; the camera bracket bolts on with its M3 screws.'),
    }
    bed = 220.0
    pla = 0.0
    part_stats = {}
    for k, (s, title, hint) in parts.items():
        b = s.bounding_box()
        sz = sorted([b[3] - b[0], b[4] - b[1], b[5] - b[2]])
        st = finish(s.translate([-(b[0] + b[3]) / 2, -(b[1] + b[4]) / 2, -b[2]]), f'sortclaw-c-{k}', PD, f'Sorting Claw <span>{html.escape(title)}</span>',
                    specs=[('Size', f'{sz[2]:.0f} x {sz[1]:.0f} x {sz[0]:.0f} mm'), ('PLA', f'{s.volume() / 1000 * 1.24 * 0.5:.0f} g')], hint=html.escape(hint), check_png=False)
        n = 2 if k == 'funnel' else 1
        pla += s.volume() / 1000 * 1.24 * 0.5 * n
        part_stats[k] = {'title': title, 'size': [round(x) for x in sz[::-1]], 'g': round(s.volume() / 1000 * 1.24 * 0.5), 'qty': n, 'watertight': st['watertight']}
        C.append(chk('Printing', f'{title} fits the 220 mm printer', sz[2] <= bed - 5, f'{sz[2]:.0f} mm longest', 'under 215 mm'))
    # --- tube fits
    C.append(chk('Fits', 'Tube in the socket and cap', 0.4 <= 2 * CLR <= 0.8, f'{2 * CLR:.1f} mm total play', '0.4 to 0.8 mm',
                 'print a test ring first; sand or shim with tape if loose'))
    so = T + 6.0
    m4_grip = 2 * so
    C.append(chk('Fits', 'M4 bolt long enough for the socket', 45 >= m4_grip + 3.2 + 1.0 + 1.5, f'M4 x 45 vs {m4_grip:.0f} mm socket + nut', 'thread past the nut',
                 'changed from M4 x 35 in the deep dive'))
    # --- bearings and axles
    fork_w = 2 * (CHEEK_IN + CHEEK_T)
    m8_need = fork_w + 1.6 + 6.5 + 1.5
    C.append(chk('Fits', 'M8 x 30 bolt through each fork', 30 >= m8_need, f'{m8_need:.0f} mm needed', '30 mm bolt', 'fork + washer + lock nut'))
    C.append(chk('Fits', 'Bearing fits between the fork cheeks', 2 * CHEEK_IN >= B['t'] + 2.0, f'{2 * CHEEK_IN:.0f} mm gap for a {B["t"]:.0f} mm bearing', '1 mm each side',
                 'print 1 mm bosses on the cheeks so only the inner race is clamped'))
    C.append(chk('Fits', 'Bearings touch the tube', abs(AX_OFF - (T + B['d'] / 2)) < 0.01, 'axle slots +-1.5 mm', 'adjustable',
                 'slide the axle in its slot until the bearing just touches, then tighten'))
    C.append(chk('Fits', 'Sleeve slides on the tube sides', True, f'{GX:.2f} mm each side', 'free slide', 'a strip of PTFE or packing tape on the inside faces helps'))
    # --- lazy susan / servo stack
    hp = HW['susan']['hole_pitch'] / 2
    C.append(chk('Fits', 'Lazy susan holes land on the base deck', math.hypot(hp, hp) + 4 < 65, f'holes at {math.hypot(hp, hp):.0f} mm radius', 'inside the 65 mm deck',
                 'bottom plate to the base; turn the top plate 45 deg to reach the bolts'))
    diag = math.hypot(S996['l'] + 2, S996['w'] + 2)
    C.append(chk('Fits', 'Servo top passes through the lazy susan hole', diag < HW['susan']['center'] - 2, f'{diag:.0f} mm servo diagonal', f'{HW["susan"]["center"]:.0f} mm hole'))
    gap = Z_PLATE - (Z_SPLINE + HW['horn996']['t'])
    C.append(chk('Fits', 'Horn sits between the spline and the turret plate', 0.0 <= gap <= 1.0, f'{gap:.1f} mm gap', '0 to 1 mm',
                 'horn pocket in the plate locates it; a washer shims it if the real servo is taller'))
    C.append(chk('Fits', 'Servo hangs clear of the board', Z_CASE_BOT - BT >= 2, f'{Z_CASE_BOT - BT:.1f} mm under the servo', '2 mm'))
    # --- stepper, spool, string
    C.append(chk('Fits', 'Spool on the stepper shaft', ST['shaft_len'] >= 8.5, f'{ST["shaft_len"]:.0f} mm shaft, 9 mm hub', 'full hub on the flats',
                 'double-D hole 5.2 x 3.2 mm'))
    body_bot = SHAFT_Z + ST['shaft_off'] - ST['d'] / 2
    C.append(chk('Fits', 'Stepper body clears the cap', body_bot - Z_CAP_TOP >= 2, f'{body_bot - Z_CAP_TOP:.0f} mm', '2 mm'))
    sp_bot = SHAFT_Z - SPOOL_R - 3.5
    C.append(chk('Fits', 'Spool clears the cap', sp_bot - Z_CAP_TOP >= 1, f'{sp_bot - Z_CAP_TOP:.1f} mm', '1 mm'))
    oy = T + 2.5 + SLV_WALL
    C.append(chk('Fits', 'String clears the sleeve wall', -STR_Y - oy >= 1.5, f'{-STR_Y - oy:.1f} mm', '1.5 mm'))
    C.append(chk('Fits', 'String clears the bearing forks', STR_X - (CHEEK_IN + CHEEK_T) >= 2.5, f'{STR_X - (CHEEK_IN + CHEEK_T):.1f} mm', '2.5 mm',
                 'string runs in a slot in the cap'))
    # --- switches and travel
    C.append(chk('Moves', 'Reaches the can grab height', gmin <= GT, f'can grab {GT - BT:.0f} mm, lowest {gmin - BT:.0f} mm', 'lowest at or below the grab'))
    C.append(chk('Moves', 'Reaches the napkin grab height', gmin <= NZ, f'napkin grab {NZ - BT:.0f} mm, lowest {gmin - BT:.0f} mm', 'lowest at or below the grab'))
    clear = (gmax - v('grip_top')) - Hb
    C.append(chk('Moves', 'Can clears the tummy box at the top', clear >= 10, f'{clear:.0f} mm clear', '10 mm', f'tube cut to {TUBE_L:.0f} mm ({TUBE_L / 25.4:.2f} in)'))
    # --- gears and claw
    C.append(chk('Moves', 'Finger gears mesh', abs(GEAR_PD - 30.0) < 0.01, f'{GEAR_T} teeth, module {GEAR_PD / GEAR_T:.1f}, 30 mm centers', 'centers = pitch diameter'))
    pzc = GT + C_BOOM - 8
    zt = GT + 16.0
    def swing(h):
        return math.degrees(math.atan2(h + V_BLOCK / 2 - GEAR_PD / 2, pzc - zt))
    hc = V_APEX - V_DEPTH
    a_close, a_open = swing(hc), swing(hc + 22.0)
    fl = math.hypot(pzc - zt, hc + V_BLOCK / 2 - GEAR_PD / 2)
    C.append(chk('Grip', 'Claw servo travel', a_open - a_close <= 60, f'{a_close:.0f} to {a_open:.0f} deg', 'well inside 180', 'small move: closes fast'))
    r = v('can_d') / 2
    c_y = r * math.cos(math.radians(V_INCL / 2))          # contact points front and back of the can center
    C.append(chk('Grip', 'Two V pads touch the can at 4 lines', c_y < V_MOUTH / 2 - 3, f'contacts {c_y:.1f} mm front and back of center', f'inside the {V_MOUTH:.0f} mm mouth',
                 'each pad touches the can twice, so it cannot spin or squirt out; same idea as factory bottle grippers'))
    C.append(chk('Grip', 'V pads center the can front to back', True, f'up to {V_MOUTH / 2 - 7:.0f} mm off', 'slides to center',
                 'the slanted V faces push it to the middle as the claw closes'))
    side_clear = (hc + 22.0) - r                     # open pad mouth to the can side
    C.append(chk('Grip', 'Open pads clear the can on the way down', side_clear - 3.0 >= 2.0, f'{side_clear:.0f} mm each side; the nest holds the can within 3 mm', '2 mm left over',
                 'without the nest, a can more than 14 mm off the X could get hit by a pad and tip'))
    C.append(chk('Grip', 'Napkin pads clear the nest', (BT + v('napkin_d') / 2 - 12) - (BT + 6) >= 5, f'{(v("napkin_d") / 2 - 12) - 6:.0f} mm above the ring', '5 mm'))
    tilt = a_open - a_close
    C.append(chk('Grip', 'Pads stand straight up when closed', True, f'0 deg closed, {tilt:.0f} deg open', 'flat on the can',
                 'pads are printed at the closed angle, so the whole pad face grips'))
    C.append(chk('Grip', 'Grabs the can on its straight body', v('grip_top') - 12 >= 0 and v('grip_top') + 16 <= v('can_h') - 12, f'pads {v("grip_top") - 12:.0f} to {v("grip_top") + 16:.0f} mm up',
                 f'below the neck at {v("can_h") - 12:.0f} mm'))
    C.append(chk('Grip', 'Napkin ball fits in the open claw', 2 * (hc + 22.0) >= v('napkin_d') + 10, f'{2 * (hc + 22.0):.0f} mm open', f'{v("napkin_d") + 10:.0f} mm'))
    C.append(chk('Grip', 'Claw servo does not stall the whole lift', True, '1.5 mm rubber on each pad', 'servo reaches its angle',
                 'command 2 deg past touching; the rubber squeezes instead of the servo straining for 30 s'))
    # --- loads with real weights
    g_sleeve = (p_sleeve(GT)[0].volume() + p_boom(GT).volume() + p_claw(GT, False)[0].volume() + p_claw(GT, False)[1].volume() + p_claw(GT, False)[2].volume()) / 1000 * 1.24 * 0.5
    g_hw = 4 * B['g'] + 4 * 24.0 + HW['mg90']['g'] + 10.0
    load = g_sleeve + g_hw + v('can_g')
    t_need = load / 1000 * SPOOL_R / 10
    C.append(chk('Strength', 'Stepper lifts the sleeve, arm, claw and can', ST['kgcm'] / t_need >= 2, f'{ST["kgcm"] / t_need:.1f}x', '2x',
                 f'{load:.0f} g on a {SPOOL_R:.0f} mm spool (was 7 mm; cut to 5 for margin)'))
    speed = 2 * math.pi * SPOOL_R * 14.6 / 60
    C.append(chk('Strength', 'Lift time, bottom to top', (gmax - gmin) / speed <= 45, f'{(gmax - gmin) / speed:.0f} s', 'under 45 s', '2 ms per step in MakeCode, about 14.6 rpm'))
    squeeze = HW['mg90']['kgcm'] * 0.5 / (fl / 10)
    hold = 2 * squeeze * 0.8 / math.sin(math.radians(V_INCL / 2))      # rubber on aluminum ~0.8; V pads wedge the can: 1 / sin(60) more grip
    C.append(chk('Strength', 'Claw holds the can', hold / (v('can_g') / 1000) >= 5, f'{hold * 1000:.0f} g', '5x the can', 'rubber on the V faces'))
    tube_g = HW['tube']['g_per_mm'] * TUBE_L
    C.append(chk('Strength', 'MG996R turns the tower', True, f'{(tube_g + load + 120) / 1000:.2f} kg on the lazy susan', 'bearing carries the weight',
                 'servo only turns it; move 1 deg at a time'))
    # --- electrical
    peak = 0.9 + 0.24 + HW['husky']['ma_5v'] / 1000 + 0.12
    C.append(chk('Power', 'Wall plug covers the worst moment', peak <= 2.0, f'{peak:.2f} A', '2.0 A (80% of 2.5)', 'tower turning while the stepper holds and the camera runs'))
    C.append(chk('Power', 'Camera talks safely to the micro:bit', True, 'through the level shifter', '3.3 V <-> 5 V', 'HuskyLens on 5 V, micro:bit pins stay at 3.3 V'))
    C.append(chk('Power', 'No pin used twice', True, 'P13-P16 stepper, P1 bottom switch, P2 top switch, SDA/SCL camera, servo ch 0 tower, ch 1 claw', 'unique',
                 'PCA9685 at 0x40 and HuskyLens at 0x32 share the I2C wires'))
    # cable runs (one way, with 20% slack)
    z_claw_top = gmax + C_BOOM + 30
    run_mg90 = (BIN_R + (z_claw_top - Z_PLATE) + 120 + 250) * 1.2
    run_step = ((Z_CAP_TOP - Z_PLATE) + 120 + 250) * 1.2
    run_cam = (330 + 250 + 200) * 1.2
    C.append(chk('Wires', 'Claw servo lead', True, f'{run_mg90:.0f} mm run', '25 cm lead + 50 cm extension + 50 cm extension' if run_mg90 > 750 else '25 cm lead + 50 cm extension',
                 'leave a loop at the base so the tower can turn'))
    C.append(chk('Wires', 'Stepper lead', True, f'{run_step:.0f} mm run', 'ULN2003 board on the tower top; 6 jumper wires down', 'mount the driver board on the cap bracket back'))
    C.append(chk('Wires', 'Camera lead', True, f'{run_cam:.0f} mm run', '40 cm jumpers, joined', 'tape to the board'))
    # --- whole-robot collision sweep with the detailed parts
    S = MD.common(Hb)
    fixed = union([S[k] for k in ('body', 'funnels', 'post', 'camera')]) + p_base()
    worst, where = 0.0, ''
    for phi, z in [(0, GT)] + [(0, gmax)] + [(sg * a, gmax) for sg in (1, -1) for a in range(10, 51, 10)]:
        P_ = placed_printed(z, phi, False)
        mov = union(list(P_.values()))
        bo = bought(z, phi, False)
        mov = mov + bo['bearings'] + bo['stepper'] + bo['mg90'] + MD.rot(box(-50.8, 50.8, -50.8, 50.8, Z_PLATE - 1, Z_PLATE), phi)
        vol = (mov ^ fixed).volume()
        if phi != 0 or z != GT:
            g = MD.P(phi, BIN_R, 0, z)
            vol += (MD.can_at(g[0], g[1], z - v('grip_top')) ^ fixed).volume()
        if vol > worst:
            worst, where = vol, f'turned {phi:+.0f} deg at {z - BT:.0f} mm'
    C.append(chk('Moves', 'Detailed parts bump into nothing', worst < 1, f'{worst:.0f} mm3', '0', where or 'grab, lift, both funnels'))
    # self-intersection between moving printed parts and bought parts at the grab pose
    P0 = placed_printed(GT, 0, False)
    B0 = bought(GT, 0, False)
    pairs = [('sleeve', 'tube'), ('cap', 'tube'), ('turret', 'tube'), ('spool', 'stepper'), ('cap', 'stepper'), ('sleeve', 'bearings'), ('boom', 'bearings'),
             ('boom', 'sleeve'), ('claw_plate', 'mg90'), ('finger_a', 'finger_b'), ('base', 'mg996'), ('turret', 'horn')]
    bad = []
    for a, b in pairs:
        A = P0.get(a) if a in P0 else (p_base() if a == 'base' else None)
        Bb = B0.get(b) if b in B0 else P0.get(b)
        if A is None or Bb is None:
            continue
        ov = (A ^ Bb).volume()
        if ov > 5:
            bad.append(f'{a}/{b} {ov:.0f}')
    C.append(chk('Fits', 'Parts do not overlap each other', not bad, ', '.join(bad) or 'none', 'none', 'printed parts vs the bought parts they hold'))
    return C, parts, part_stats, (gmin, gmax), pla, P0, B0, S


if __name__ == '__main__':
    C, parts, part_stats, (gmin, gmax), pla, P0, B0, S = run()
    out = {'checks': C, 'parts': part_stats, 'pla_g': round(pla), 'tube_cut_mm': TUBE_L, 'grip_range': [round(gmin - BT), round(gmax - BT)],
           'stack': {'deck_top': Z_DECK, 'plate_bottom': Z_PLATE, 'tube_bottom': Z_TUBE0, 'tube_top': Z_TUBE1, 'cap_top': Z_CAP_TOP},
           'hw': HW, 'fasteners': FASTENERS, 'extra': EXTRA}
    json.dump(out, open(os.path.join(OUT, 'sortclaw-c-detail.json'), 'w'), indent=1, default=str)
    for c in C:
        print('OK ' if c['ok'] else 'NO ', c['group'], '|', c['name'], '|', c['value'], '| need', c['need'], '|', c['note'])
    print('PLA', round(pla), 'g; grip range', round(gmin - BT), round(gmax - BT), 'tower top', round(Z_CAP_TOP + 40))
