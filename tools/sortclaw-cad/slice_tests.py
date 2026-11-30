"""Slice the Sorting Claw fit check plates for the Adventurer 5M with Flash Studio (same pipeline as Dusty).
Usage: python3 slice_tests.py out   (after make_c_tests.py)"""
import os, sys, re, glob, shutil, json
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'out')
ORCA = '/opt/nawgames/tools/dusty-chassis/orca/build3mf.py'
src = open(ORCA).read()
exec(src.split("os.makedirs(f'{W}/out'")[0])          # W, run(), rewrite(), COMMON, SLOW
COMMON['brim_width'] = '3'
PER_OBJ.clear()
summary = {}
for pk, title in (('a', 'Fit check A'), ('b', 'Fit check B'), ('c', 'Fit check C')):
    n = 20 + ord(pk) - ord('a')
    PLATES[n] = (f'sortclaw-fitcheck-{pk}', title)
    wd = f'{W}/sortclaw-{pk}'
    shutil.rmtree(wd, ignore_errors=True)
    os.makedirs(wd)
    for f in glob.glob(f'{OUT}/c-tests/plate-{pk}/*.stl'):
        shutil.copy(f, wd)
    stls = ' '.join(sorted(glob.glob(f'{wd}/*.stl'))).replace(W + '/', '')
    raw = f'{W}/raw'; shutil.rmtree(raw, ignore_errors=True); os.makedirs(raw)
    m, p, f = f'{W}/m.json', f'{W}/p.json', f'{W}/f.json'
    run(f'--arrange 0 --orient 0 --load-settings "{m};{p}" --load-filaments "{f}" --outputdir {raw} --export-3mf p{n}.3mf {stls}', f'{W}/log_export_{n}.txt')
    final = f'{OUT}/c-tests/sortclaw-fitcheck-{pk}.3mf'
    tmp = f'{W}/out/sortclaw-fitcheck-{pk}.3mf'
    os.makedirs(f'{W}/out', exist_ok=True)
    rewrite(f'{raw}/p{n}.3mf', tmp, n, False)
    data = open(tmp, 'rb').read().replace(b'Dusty plate', b'Sorting Claw plate').replace(b'nawgames.com/projects/nolan/dusty', b'nawgames.com/projects/addie/sorting-claw')
    open(tmp, 'wb').write(data)
    sl = f'{W}/slice{n}'; shutil.rmtree(sl, ignore_errors=True); os.makedirs(sl)
    run(f'--slice 0 --outputdir {sl} {tmp}', f'{W}/log_slice_{n}.txt')
    g = glob.glob(f'{sl}/*.gcode')
    head = open(g[0]).read()
    tm_ = re.search(r'; (?:estimated printing time|model printing time)[^=]*= *([^\n]+)', head)
    gr = re.search(r'; filament used \[g\] = *([^\n]+)', head)
    shutil.copy(tmp, final)
    shutil.copy(g[0], f'{OUT}/c-tests/sortclaw-fitcheck-{pk}.gcode')
    summary[pk] = {'time': tm_.group(1).strip() if tm_ else None, 'grams': gr.group(1).strip() if gr else None}
    print(pk, summary[pk], flush=True)
json.dump(summary, open(f'{OUT}/c-tests/slice-summary.json', 'w'), indent=1)
