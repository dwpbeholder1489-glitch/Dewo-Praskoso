"""Setelan Cycles, kamera, dan penyusun akhir (bloom)."""
import bpy, os, math
from mathutils import Vector
cam = None


def siap(sc, lebar=1080, spl=16, eks=.45, bloom=.35, ambang=1.2, kontras="AgX - Punchy", cepat=False):
    global cam
    d = bpy.data.cameras.new("kamera")
    cam = bpy.data.objects.new("kamera", d)
    sc.collection.objects.link(cam)
    sc.camera = cam
    d.sensor_fit, d.sensor_height, d.clip_end, d.clip_start = "VERTICAL", 36, 600, .03
    sc.render.engine = "CYCLES"
    c = sc.cycles
    c.samples, c.use_adaptive_sampling, c.adaptive_threshold = spl, True, .03
    c.use_denoising, c.denoiser, c.denoising_quality = True, "OPENIMAGEDENOISE", "BALANCED"
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces, c.transmission_bounces, c.transparent_max_bounces, c.volume_bounces = 3, 2, 2, 2, 12, 0
    c.use_light_tree = False          # +-30% lebih cepat, gambar nyaris sama (diuji di shot 1 & 26)
    c.sample_clamp_indirect, c.sample_clamp_direct, c.blur_glossy, c.seed = 3, 12, .6, 3
    c.caustics_reflective = c.caustics_refractive = False
    r = sc.render
    r.resolution_x, r.resolution_y, r.threads_mode, r.use_persistent_data = lebar, lebar * 16 // 9, "AUTO", True
    v = sc.view_settings
    v.view_transform, v.look, v.exposure = "AgX", kontras, eks
    t = bpy.data.node_groups.new("akhir", "CompositorNodeTree")
    N, L = t.nodes, t.links
    t.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    ke, rl, g = N.new("NodeGroupOutput"), N.new("CompositorNodeRLayers"), N.new("CompositorNodeGlare")
    for k, q in {"Type": "Bloom", "Quality": "High", "Threshold": ambang, "Strength": bloom, "Size": .6}.items():
        g.inputs[k].default_value = q
    L.new(rl.outputs["Image"], g.inputs["Image"])
    L.new(g.outputs["Image"], ke.inputs[0])
    sc.compositing_node_group = t
    return cam


def bidik(p, t, lens=45, guling=0, fokus=None, fstop=None):
    cam.location = p
    q = (Vector(t) - Vector(p)).to_track_quat("-Z", "Y")
    if guling:
        from mathutils import Quaternion
        q = q @ Quaternion((0, 0, 1), math.radians(guling))
    cam.rotation_euler = q.to_euler()
    cam.data.lens = lens
    cam.data.dof.use_dof = fstop is not None
    if fstop is not None:
        cam.data.dof.focus_distance = (Vector(fokus or t) - Vector(p)).length
        cam.data.dof.aperture_fstop = fstop


def foto(sc, fp, jpg=True):
    i = sc.render.image_settings
    i.file_format = "JPEG" if fp.endswith("jpg") else "PNG"
    i.quality = 96
    sc.render.filepath = fp
    bpy.ops.render.render(write_still=True)
