# 마트 카트 (2000s 한국 대형마트풍): 은색 철망 바구니 + 빨간 손잡이·범퍼 + 바퀴 4개 → GLB
# 실행: blender -b -P blender_cart.py -- <out.glb> <preview.png>
import bpy, sys, math
from mathutils import Vector
out_glb, out_png = sys.argv[sys.argv.index('--') + 1:][:2]
bpy.ops.wm.read_factory_settings(use_empty=True)

def mat(name, rgb, metal=0.0, rough=0.5):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*rgb, 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough
    return m
SILVER = mat('silver', (0.75, 0.77, 0.80), 0.9, 0.35)
RED = mat('red', (0.75, 0.05, 0.05), 0.0, 0.4)
BLACK = mat('black', (0.04, 0.04, 0.045), 0.0, 0.7)
parts = {SILVER: [], RED: [], BLACK: []}

def rod(a, b, r=0.006, m=SILVER, v=6):
    """두 점 사이 가는 막대 (철사)"""
    a, b = Vector(a), Vector(b); d = b - a
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=d.length, location=(a + b) / 2)
    o = bpy.context.object; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    o.data.materials.append(m); parts[m].append(o); return o

def blk(c, s, m):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c); o = bpy.context.object; o.scale = s; o.data.materials.append(m); parts[m].append(o); return o

# 바구니: 아래 판(좁음) → 위 테(넓음), 뒤(손잡이 쪽, +y)가 더 넓고 높음. y = 앞뒤, x = 좌우
z0, z1 = 0.55, 1.0
def rim(z):
    t = (z - z0) / (z1 - z0)
    return (0.22 + 0.06 * t, -0.42 - 0.04 * t, 0.42 + 0.04 * t)   # 반폭, 앞 y, 뒤 y
N = 7
for k in range(N + 1):   # 가로 테 (높이 방향 링)
    z = z0 + (z1 - z0) * k / N; hw, yf, yb = rim(z); r = 0.008 if k in (0, N) else 0.0045
    rod((-hw, yf, z), (hw, yf, z), r); rod((-hw, yb, z), (hw, yb, z), r); rod((-hw, yf, z), (-hw, yb, z), r); rod((hw, yf, z), (hw, yb, z), r)
hw0, yf0, yb0 = rim(z0); hw1, yf1, yb1 = rim(z1)
for i in range(13):   # 옆면 세로 철사
    t = i / 12
    for s in (-1, 1): rod((s * hw0, yf0 + (yb0 - yf0) * t, z0), (s * hw1, yf1 + (yb1 - yf1) * t, z1))
for i in range(9):    # 앞·뒤 세로 철사
    t = i / 8
    rod((-hw0 + 2 * hw0 * t, yf0, z0), (-hw1 + 2 * hw1 * t, yf1, z1)); rod((-hw0 + 2 * hw0 * t, yb0, z0), (-hw1 + 2 * hw1 * t, yb1, z1))
for i in range(9): t = i / 8; rod((-hw0 + 2 * hw0 * t, yf0, z0), (-hw0 + 2 * hw0 * t, yb0, z0))   # 바닥
for i in range(1, 8): y = yf0 + (yb0 - yf0) * i / 8; rod((-hw0, y, z0), (hw0, y, z0))
# 손잡이 (빨강) + 받침대
rod((-0.3, 0.6, 1.05), (0.3, 0.6, 1.05), 0.018, RED, 12)
for s in (-1, 1): rod((s * 0.28, yb1, z1), (s * 0.28, 0.6, 1.05), 0.01)
# 앞 모서리 빨간 범퍼
for s in (-1, 1): blk((s * hw1, yf1 - 0.01, z1 - 0.02), (0.06, 0.05, 0.06), RED)
blk((0, yf1 - 0.015, z1 - 0.02), (2 * hw1 - 0.1, 0.03, 0.04), RED)
# 아래 틀: 뒤 다리 2개가 바구니까지, 바닥 틀 + 아래 선반
fy, by, fz = -0.38, 0.38, 0.12
for s in (-1, 1):
    rod((s * 0.2, by, fz), (s * 0.27, yb0 + 0.02, z0 + 0.05), 0.012)   # 뒤 다리
    rod((s * 0.2, fy, fz), (s * 0.2, by, fz), 0.012)                   # 바닥 옆 틀
    rod((s * 0.2, fy, fz), (s * 0.2, yf0 + 0.05, z0), 0.01)            # 앞 받침
rod((-0.2, fy, fz), (0.2, fy, fz), 0.012); rod((-0.2, by, fz), (0.2, by, fz), 0.012)
for i in range(1, 6): y = fy + (by - fy) * i / 6; rod((-0.2, y, fz + 0.01), (0.2, y, fz + 0.01), 0.005)   # 아래 선반
# 바퀴 4개 (검정) + 바퀴 받침
for sx in (-1, 1):
    for sy in (fy, by):
        rod((sx * 0.2, sy, fz), (sx * 0.2, sy, 0.07), 0.008)
        bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.055, depth=0.035, location=(sx * 0.2, sy, 0.055), rotation=(0, math.pi / 2, 0))
        o = bpy.context.object; o.data.materials.append(BLACK); parts[BLACK].append(o)
# 재료별로 합치기 → 물체 3개
for m, objs in parts.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); bpy.context.object.name = 'cart_' + m.name
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
nv = sum(len(o.data.vertices) for o in bpy.data.objects if o.type == 'MESH'); print('정점 수', nv)
bpy.ops.export_scene.gltf(filepath=out_glb, export_format='GLB', use_selection=False)
# 미리보기 렌더
sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'; sc.display.shading.light = 'STUDIO'; sc.display.shading.color_type = 'MATERIAL'
sc.render.resolution_x, sc.render.resolution_y = 900, 700; sc.render.filepath = out_png
bpy.ops.object.camera_add(location=(1.7, -1.9, 1.5)); cam = bpy.context.object; sc.camera = cam
d = Vector((0, 0, 0.55)) - cam.location; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
bpy.ops.render.render(write_still=True)
