#!/bin/sh
# Rebuild the three designs, thumbnails, and copy to the site: ./run.sh
set -e
cd "$(dirname "$0")"
/opt/cad-venv/bin/python make_designs.py out
/opt/batchzero/venv/bin/python make_shots.py out out/shots
PUB=../../public/projects/addie/sortclaw-cad
mkdir -p $PUB/shots
python3 -c "
from PIL import Image
for k in 'abc':
    for s in ('','-front','-claw'):
        im=Image.open(f'out/shots/sortclaw-{k}{s}.png').convert('RGB'); im.thumbnail((640,560)); im.save(f'$PUB/shots/sortclaw-{k}{s}.jpg',quality=80)
"
cp out/sortclaw-*-3d.html out/sortclaw-checks.json $PUB/
cp out/sortclaw-checks.json ../../src/app/projects/addie/sorting-claw/designs/checks.json
echo published
# detailed Design C: parts, checks, assembly view, thumbnails
/opt/cad-venv/bin/python make_c_parts.py out
/opt/cad-venv/bin/python make_c_view.py out
/opt/batchzero/venv/bin/python shots_c.py out out/shots
python3 -c "
from PIL import Image
for k in ('tower','top','claw','base','setup'):
    im=Image.open(f'out/shots/c-{k}.png').convert('RGB'); im.thumbnail((640,640)); im.save(f'$PUB/shots/sortclaw-c-{k}.jpg',quality=80)
"
mkdir -p $PUB/c-parts
cp out/sortclaw-c-detail-3d.html out/sortclaw-c-detail.json $PUB/
cp out/c-parts/*.stl out/c-parts/*.html $PUB/c-parts/
cp out/sortclaw-c-detail.json ../../src/app/projects/addie/sorting-claw/build/detail.json
echo published detail
# Batch 1 fit check plates: ladders of hole sizes, sliced for the Adventurer 5M
/opt/cad-venv/bin/python make_c_tests.py out
python3 slice_tests.py out
/opt/cad-venv/bin/python shots_tests.py out
mkdir -p $PUB/c-tests
cp out/c-tests/sortclaw-* out/c-tests/fitcheck-*.jpg out/c-tests/slice-summary.json $PUB/c-tests/
cp out/sortclaw-c-tests.json ../../src/app/projects/addie/sorting-claw/build/tests.json
echo published tests
