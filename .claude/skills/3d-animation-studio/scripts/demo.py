"""Minimal procedural Blender 4.x animation starter; no external assets."""
import bpy, math, sys
from pathlib import Path
from mathutils import Vector
out = Path(sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else './output').resolve()
out.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
s = bpy.context.scene
s.render.engine = 'CYCLES'
s.cycles.samples = 16
s.cycles.use_denoising = False  # build Blender Ubuntu tanpa OpenImageDenoise: denoising menggagalkan render
s.render.resolution_x = 720
s.render.resolution_y = 1280
s.render.resolution_percentage = 100
s.render.fps = 30
s.frame_start, s.frame_end = 1, 150
s.world = bpy.data.worlds.new('Studio World')
s.world.use_nodes = True
s.world.node_tree.nodes['Background'].inputs[0].default_value = (.12,.12,.12,1)
def material(name, color):
    m = bpy.data.materials.new(name); m.diffuse_color = (*color,1); return m
bpy.ops.mesh.primitive_plane_add(size=200)
bpy.context.object.data.materials.append(material('Floor',(.13,.16,.15)))
bpy.ops.mesh.primitive_cube_add(size=1.6, location=(0,0,1))
obj=bpy.context.object; obj.name='Demo Product'; obj.data.materials.append(material('Green',(.04,.42,.19)))
mod=obj.modifiers.new('Soft edges','BEVEL'); mod.width=.09; mod.segments=4
obj.modifiers.new('Normals','WEIGHTED_NORMAL')
for f,a in [(1,0),(150,math.tau)]:
    obj.rotation_euler.z=a; obj.keyframe_insert(data_path='rotation_euler',frame=f)
def aim(o, target): o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(4,-6,3.5)); s.camera=bpy.context.object; aim(s.camera,(0,0,1)); s.camera.data.lens=48
for loc,power,size in [((3,-4,6),1100,4),((-4,1,4),800,3)]:
    bpy.ops.object.light_add(type='AREA',location=loc); l=bpy.context.object; l.data.energy=power; l.data.shape='DISK'; l.data.size=size; aim(l,(0,0,1))
s.render.image_settings.file_format='PNG'
s.render.filepath=str(out/'frame_')
s.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'demo.blend'))
s.render.filepath=str(out/'preview.png'); bpy.ops.render.render(write_still=True)
