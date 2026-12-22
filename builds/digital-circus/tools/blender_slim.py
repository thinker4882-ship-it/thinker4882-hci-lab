# Tripo 등에서 받은 무거운 GLB → 폰용 가벼운 glTF 한 파일(.json, 아티팩트가 .glb를 못 내보내서)
# 실행: blender -b -P blender_slim.py -- <in.glb> <out.json> <preview.png> [면 수 목표=30000] [텍스처 크기=1024]
import bpy, sys, math
a = sys.argv[sys.argv.index('--') + 1:]
src, out, png = a[:3]; target = int(a[3]) if len(a) > 3 else 30000; tex = int(a[4]) if len(a) > 4 else 1024
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
for o in [o for o in bpy.data.objects if o.type == 'MESH']:
    if o.data.shape_keys: o.shape_key_clear()   # 표정·변형 키가 있으면 면 줄이기가 안 됨
    n = len(o.data.polygons)
    if n > target:   # 면 줄이기 (모양 유지하며 비율로)
        d = o.modifiers.new('dec', 'DECIMATE'); d.ratio = target / n
        bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='dec')
    print('MESH', o.name, n, '->', len(o.data.polygons))
for i in bpy.data.images:   # 텍스처 줄이기
    if max(i.size) > tex: i.scale(tex, tex)
    i.file_format = 'JPEG'
import struct, json, base64, os
tmp = out + '.glb'; bpy.ops.export_scene.gltf(filepath=tmp, export_format='GLB', export_image_format='JPEG', export_jpeg_quality=80)
b = open(tmp, 'rb').read(); os.remove(tmp)   # GLB → 한 파일 glTF: 바이너리 덩어리를 base64로 안에 넣음
jl = struct.unpack_from('<I', b, 12)[0]; j = json.loads(b[20:20 + jl]); bl = struct.unpack_from('<I', b, 20 + jl)[0]
j['buffers'][0]['uri'] = 'data:application/octet-stream;base64,' + base64.b64encode(b[28 + jl:28 + jl + bl]).decode()
json.dump(j, open(out, 'w'), separators=(',', ':'))
# 미리보기: 앞 비스듬히
sc = bpy.context.scene; sc.render.engine = 'BLENDER_EEVEE'; sc.render.resolution_x, sc.render.resolution_y = 900, 700
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(50), 0, math.radians(30))); bpy.context.object.data.energy = 4
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.6, .6, .62, 1)
bpy.ops.object.camera_add(location=(1.6, -1.9, 1.3)); cam = bpy.context.object; sc.camera = cam
t = bpy.data.objects.new('t', None); sc.collection.objects.link(t); t.location = (0, 0, .3)
c = cam.constraints.new('TRACK_TO'); c.target = t; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
sc.render.filepath = png; bpy.ops.render.render(write_still=True)
