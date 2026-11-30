"""Pictures of the three fit check plates for the build guide. Usage: python shots_tests.py out"""
import sys, os, glob
import numpy as np
import trimesh
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d.art3d import Poly3DCollection

OUT = sys.argv[1] if len(sys.argv) > 1 else 'out'
for pk in 'abc':
    fig = plt.figure(figsize=(8, 6), facecolor='#0d1b2e')
    ax = fig.add_subplot(projection='3d', facecolor='#0d1b2e')
    lo, hi = np.array([1e9] * 3), np.array([-1e9] * 3)
    cols = ['#5ad1e6', '#f472b6', '#a3e635', '#fbbf24']
    for i, f in enumerate(sorted(glob.glob(f'{OUT}/c-tests/plate-{pk}/*.stl'))):
        m = trimesh.load(f)
        tri = m.triangles
        n = m.face_normals
        shade = 0.55 + 0.45 * np.clip(n @ np.array([0.3, -0.4, 0.86]), 0, 1)
        base = matplotlib.colors.to_rgb(cols[i % len(cols)])
        fc = np.clip(np.outer(shade, base), 0, 1)
        ax.add_collection3d(Poly3DCollection(tri, facecolors=fc, edgecolor='none'))
        lo = np.minimum(lo, m.bounds[0]); hi = np.maximum(hi, m.bounds[1])
        c = m.bounds.mean(0)
        ax.text(c[0], c[1], m.bounds[1][2] + 6, os.path.basename(f)[:-4].replace('_', ' '), color='white', fontsize=7, ha='center')
    span = (hi - lo).max()
    mid = (hi + lo) / 2
    ax.set_xlim(mid[0] - span / 2, mid[0] + span / 2); ax.set_ylim(mid[1] - span / 2, mid[1] + span / 2); ax.set_zlim(0, span * 0.2); ax.set_box_aspect((1, 1, 0.2), zoom=1.35)
    ax.view_init(elev=58, azim=-70)
    ax.set_axis_off()
    plt.subplots_adjust(0, 0, 1, 1)
    plt.savefig(f'{OUT}/c-tests/fitcheck-{pk}.jpg', dpi=110, facecolor='#0d1b2e')
    plt.close(fig)
print('ok')
