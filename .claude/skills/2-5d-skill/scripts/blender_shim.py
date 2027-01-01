"""Blender 5 dari paket PyPI `bpy`, dipanggil seperti program blender biasa (dipakai pasang_cloud.sh)."""
import sys, os, runpy
a = sys.argv[1:]
import bpy
if "--version" in a:
    print("Blender", bpy.app.version_string); sys.exit(0)
s = a[a.index("-P") + 1]
bpy.ops.wm.read_factory_settings()
sys.argv = ["blender"] + a
sys.path.insert(0, os.path.dirname(os.path.abspath(s)))
runpy.run_path(s, run_name="__main__")
