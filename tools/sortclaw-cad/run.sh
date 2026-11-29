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
