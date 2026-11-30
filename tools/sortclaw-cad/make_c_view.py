"""Assembled 3D view of the detailed Design C: printed parts solid, bought parts grey, body and table see-through.
Usage: /opt/cad-venv/bin/python make_c_view.py OUT_DIR  -> OUT_DIR/sortclaw-c-detail-3d.html"""
import os, sys, json, math, html
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'out')
import make_c_parts as C
import make_designs as MD
from cadkit import box
from dims import v

GT = C.BT + v('grip_top')
gmin, gmax = C.z_limits()
Hb = v('body_h_tall')
S = MD.common(Hb)
parts = []


def add(k, s, c, ghost=False, op=1.0, beam=False):
    vv, ff = MD.mf(s)
    if len(ff) == 0:
        return
    parts.append({'k': 'beam' if beam else k, 'v': np.round(vv, 2).flatten().tolist(), 'f': ff.astype(int).flatten().tolist(),
                  'c': c, 'o': op, 'g': ghost, 'e': not ghost and not beam})


PCOL = {'turret': '#ff5fa2', 'cap': '#ff5fa2', 'spool': '#f4f4f4', 'sleeve': '#ff5fa2', 'boom': '#ff8fc0',
        'claw_plate': '#ff5fa2', 'finger_a': '#f4f4f4', 'finger_b': '#f4f4f4'}
BCOL = {'susan': '#9aa3ad', 'mg996': '#222222', 'horn': '#dddddd', 'tube': '#b8c2cc', 'bearings': '#6d7782', 'm8': '#8a8f96',
        'stepper': '#d0d0d0', 'switches': '#e74c3c', 'string': '#cfe8ff', 'mg90': '#3a2a5a'}
P0 = C.placed_printed(GT, 0, False)
B0 = C.bought(GT, 0, False)
add('base', C.p_base(), '#ff5fa2')
for k, s in P0.items():
    add(k, s, PCOL[k])
for k, s in B0.items():
    add(k, s, BCOL[k])
add('can', MD.can_at(0, -MD.BIN_R, C.BT), '#c0c6cf')
# lifted over the recycling funnel, see-through
P1 = C.placed_printed(gmax, MD.LEFT, False)
B1 = C.bought(gmax, MD.LEFT, False)
for k in ('sleeve', 'boom', 'claw_plate', 'finger_a', 'finger_b'):
    add(k, P1[k], PCOL[k], beam=True, op=0.3)
g = MD.P(MD.LEFT, MD.BIN_R, 0, gmax)
add('can_held', MD.can_at(g[0], g[1], gmax - v('grip_top')), '#c0c6cf', beam=True, op=0.3)
COLS = {'board': '#c89b6a', 'body': '#9be15d', 'funnels': '#9be15d', 'bins': '#5a616c', 'windows': '#cfe8ff', 'recycle_mark': '#2ecc71', 'trash_mark': '#111111',
        'driver': '#1d6f3a', 'microbit': '#222831', 'uln': '#1d6f3a', 'battery': '#2b2b2b', 'post': '#f0b43c', 'camera': '#ff9f43', 'lens': '#111111',
        'led': '#fff7c2', 'eyes_w': '#ffffff', 'eyes_b': '#111111'}
for k, c in COLS.items():
    ghost = k in ('body', 'bins', 'windows')
    add(k, S[k], c, ghost=ghost, op=0.3 if ghost else 1.0)
add('napkin', MD.napkin_at(215, -290, C.BT), '#f7f3e8')

allv = np.vstack([np.array(p['v']).reshape(-1, 3) for p in parts])
focus = {'setup': [allv.min(0).tolist(), allv.max(0).tolist()],
         'tower': [[-90, -200, 0], [90, 60, C.Z_CAP_TOP + 45]],
         'top': [[-45, -60, C.Z_CAP_TOP - 60], [45, 30, C.Z_CAP_TOP + 45]],
         'claw': [[-60, -MD.BIN_R - 60, 0], [60, -MD.BIN_R + 60, GT + C.C_BOOM + 40]],
         'base': [[-80, -80, 0], [80, 80, C.Z_PLATE_TOP + C.SOCKET_H + 10]]}
dims = [
    {'a': [60, 0, C.Z_TUBE0], 'b': [60, 0, C.Z_TUBE1], 'off': [30, 0, 0], 'text': f'{C.TUBE_L:.0f}', 'note': 'tube cut'},
    {'a': [-60, 0, 0], 'b': [-60, 0, C.Z_CAP_TOP + 40], 'off': [-30, 0, 0], 'text': f'{(C.Z_CAP_TOP + 40) / 25.4:.1f} in', 'note': 'tall'},
]
COL = [('Printed', '#ff5fa2'), ('Printed fingers and spool', '#f4f4f4'), ('Aluminum tube', '#b8c2cc'), ('Bearings and bolts', '#6d7782'),
       ('Motors', '#222222'), ('Switches', '#e74c3c'), ('Camera', '#ff9f43')]
legend = '<span class="sep">Colors</span>' + ''.join(f'<span class="key"><i style="background:{c}"></i>{html.escape(n)}</span>' for n, c in COL)
det = json.load(open(os.path.join(OUT, 'sortclaw-c-detail.json')))
nok = sum(c['ok'] for c in det['checks'])
specs = [('Checks', f'{nok} of {len(det["checks"])} pass'), ('Tube cut', f'{C.TUBE_L:.0f} mm'), ('PLA', f'{det["pla_g"]} g'),
         ('Grip range', f'{det["grip_range"][0]} to {det["grip_range"][1]} mm')]
focus_btns = ''.join(f'<button data-f="{k}"{" class=on" if k == "tower" else ""}>{t}</button>'
                     for k, t in (('tower', 'Tower'), ('top', 'Top and stepper'), ('claw', 'Claw'), ('base', 'Base'), ('setup', 'Whole robot')))
data = {'parts': parts, 'bounds': focus['setup'], 'dims': dims, 'focus': focus, 'focusStart': 'tower', 'fitPad': 1.0,
        'views': {'iso': [-0.65, 1.08], 'front': [0, 1.42], 'side': [-math.pi / 2, 1.42], 'top': [0, .02]}}
tpl = open(os.path.join(HERE, '..', 'ms2000-cad', 'setup.tpl.html')).read()
page = (tpl.replace('__TITLE_TEXT__', 'Sorting Claw Lift Tower, every part')
        .replace('__TITLE_HTML__', 'Lift Tower <span>every part</span>')
        .replace('__LEGEND__', legend)
        .replace('__SPECS__', ''.join(f'<div><dt>{html.escape(a)}</dt><dd>{html.escape(b)}</dd></div>' for a, b in specs))
        .replace('__FOCUS__', focus_btns).replace('__FRONT__', 'Kid view')
        .replace('__FILES__', '/projects/addie/sorting-claw/build')
        .replace('>Print files<', '>Build sheet<').replace('>Bought<', '>Body<').replace('>Laser<', '>Lifted<')
        .replace('__HINT__', 'Pink and white: printed parts. Grey: bought parts at their datasheet sizes. See-through: the arm lifted over the recycling funnel.')
        .replace('__LINKS__', '<a href="/projects/addie/sorting-claw/build">Build sheet</a>')
        .replace('__WHOLE__', 'Lift Tower').replace('__WHOLE_C__', '#ff5fa2')
        .replace('--part:#f0b43c', '--part:#ff5fa2')
        .replace('__DATA__', json.dumps(data, separators=(',', ':'))))
open(os.path.join(OUT, 'sortclaw-c-detail-3d.html'), 'w').write(page)
print('view', len(parts), 'meshes', len(page) // 1024, 'KB')
