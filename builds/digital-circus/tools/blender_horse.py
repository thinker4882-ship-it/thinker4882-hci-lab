# Poly Haven 말 조각상(horse_statue_01, CC0) → 놀이터 목마: 받침을 잘라 내고 앞으로 기울여 달리는 자세, 가운데·크기 맞춤 (달 놀이터)
# 실행: blender -b -P blender_horse.py -- <in.gltf> <out.json> <preview.png> [자를 높이] [기울기(도)]
import bpy, sys, math, bmesh, struct, json, base64, os
from mathutils import Matrix, Vector
a = sys.argv[sys.argv.index('--') + 1:]
src, out, png = a[:3]; cut = float(a[3]) if len(a) > 3 else .03; tilt = float(a[4]) if len(a) > 4 else -35
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src)
o = [o for o in bpy.data.objects if o.type == 'MESH'][0]
if o.data.shape_keys: o.shape_key_clear()
bm = bmesh.new(); bm.from_mesh(o.data)
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)   # 갈라진 이음새 붙이기 (면 줄일 때 틈이 벌어짐)
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, cut), plane_no=(0, 0, 1), clear_inner=True)
bmesh.ops.transform(bm, matrix=Matrix.Rotation(math.radians(tilt), 4, 'Y'), verts=bm.verts)
lo = Vector([min(v.co[i] for v in bm.verts) for i in range(3)]); hi = Vector([max(v.co[i] for v in bm.verts) for i in range(3)])
s = 1.25 / (hi.x - lo.x); c = (lo + hi) / 2
bmesh.ops.transform(bm, matrix=Matrix.Scale(s, 4) @ Matrix.Translation(-c), verts=bm.verts)
print('SIZE', (hi - lo) * s); bm.to_mesh(o.data); bm.free()
d = o.modifiers.new('dec', 'DECIMATE'); d.ratio = 6000 / len(o.data.polygons); bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='dec')
for i in bpy.data.images:
    if max(i.size) > 512: i.scale(512, 512)
tmp = out + '.glb'; bpy.ops.export_scene.gltf(filepath=tmp, export_format='GLB', export_image_format='JPEG', export_jpeg_quality=80)
b = open(tmp, 'rb').read(); os.remove(tmp)
jl = struct.unpack_from('<I', b, 12)[0]; j = json.loads(b[20:20 + jl]); bl = struct.unpack_from('<I', b, 20 + jl)[0]
j['buffers'][0]['uri'] = 'data:application/octet-stream;base64,' + base64.b64encode(b[28 + jl:28 + jl + bl]).decode()
json.dump(j, open(out, 'w'), separators=(',', ':'))
sc = bpy.context.scene; sc.render.engine = 'BLENDER_EEVEE'; sc.render.resolution_x, sc.render.resolution_y = 900, 700
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(50), 0, math.radians(30))); bpy.context.object.data.energy = 4
bpy.ops.object.camera_add(location=(0, -3, .1), rotation=(math.radians(88), 0, 0)); sc.camera = bpy.context.object
sc.render.filepath = png; bpy.ops.render.render(write_still=True)
