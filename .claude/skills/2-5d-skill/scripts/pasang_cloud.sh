#!/bin/sh
# Memasang mesin 2.5D + Blender 5 (PyPI `bpy`) di sesi cloud. Tidak menyentuh Blender 4 bawaan.
# Butuh Python 3.13 dan akses github.com, pypi.org. Ukuran terpasang ±1,8 GB. Aman dijalankan ulang.
set -e
SINI=$(cd "$(dirname "$0")" && pwd)
RUMAH=${SHORTS_HOME:-$HOME/.2-5d-skill}
python3.13 "$SINI/short.py" setup --install
"$RUMAH/venv/bin/python" -m pip install -q --disable-pip-version-check bpy==5.2.6
mkdir -p "$RUMAH/bin"
printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$RUMAH/venv/bin/python" "$SINI/blender_shim.py" > "$RUMAH/bin/blender"
chmod +x "$RUMAH/bin/blender"
"$RUMAH/venv/bin/python" "$SINI/short.py" check
