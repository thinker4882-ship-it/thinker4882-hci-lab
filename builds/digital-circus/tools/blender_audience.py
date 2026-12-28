# 서커스 관객: 앉은 마네킹 셋(정장 man · 원피스 woman · 중절모 old) + 팔 세 자세(무릎 lap · 벌림 open · 맞댐 shut) → 한 파일 glTF
# 실행: blender -b -P blender_audience.py -- <out.json> <preview.png>
# 원점 = 앉은 엉덩이 자리, 앞 = +Y(게임에선 -Z). *_c = 옷감(게임에서 사람마다 색을 입힘), *_r = 나머지(꼭짓점 색 그대로), *_h = 머리(원점 = 목, 따로 돌아감)
import bpy, bmesh, sys, os, math, json, struct, base64
from mathutils import Vector
out, png = sys.argv[sys.argv.index('--') + 1:][:2]
bpy.ops.wm.read_factory_settings(use_empty=True)
SKIN, HAIR, DARK, SHOE, WHITE, TIE, FELT = (.80, .72, .62), (.045, .03, .025), (.05, .048, .055), (.02, .018, .018), (.78, .76, .7), (.32, .04, .04), (.10, .075, .055)

def hull(balls):
    """공 여러 개를 감싸는 볼록한 덩어리. 공 = (자리, 반지름) 또는 (자리, (rx, ry, rz))"""
    bm = bmesh.new()
    for c, r in balls:
        r = (r, r, r) if isinstance(r, (int, float)) else r
        t = bmesh.new(); bmesh.ops.create_icosphere(t, subdivisions=2, radius=1)
        for v in t.verts: bm.verts.new((c[0] + v.co.x * r[0], c[1] + v.co.y * r[1], c[2] + v.co.z * r[2]))
        t.free()
    res = bmesh.ops.convex_hull(bm, input=bm.verts); bmesh.ops.delete(bm, geom=[g for g in res['geom_interior'] if isinstance(g, bmesh.types.BMVert)], context='VERTS')
    return bm

def limb(*pts): return [hull([pts[i], pts[i + 1]]) for i in range(len(pts) - 1)]

def solid(bms, tris, rgb, voxel=.014, smooth=6):
    """덩어리들을 하나로 녹여 붙이고(복셀) 부드럽게 → 면 수 줄임 → 색"""
    me = bpy.data.meshes.new('m'); bm = bmesh.new()
    for b in bms: t = bpy.data.meshes.new('t'); b.to_mesh(t); b.free(); bm.from_mesh(t)
    bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('o', me); bpy.context.collection.objects.link(o)
    m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = voxel
    m = o.modifiers.new('s', 'SMOOTH'); m.iterations = smooth; m.factor = .5
    dg = bpy.context.evaluated_depsgraph_get(); n = len(o.evaluated_get(dg).to_mesh().polygons) * 2
    m = o.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, tris / n); m.use_collapse_triangulate = True
    dg = bpy.context.evaluated_depsgraph_get(); nm = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    o = bpy.data.objects.new('p', nm); bpy.context.collection.objects.link(o)
    ca = nm.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
    for d in ca.data: d.color = (*rgb, 1)
    for p in nm.polygons: p.use_smooth = True
    return o

def join(name, objs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1: bpy.ops.object.join()
    o = bpy.context.object; o.name = o.data.name = name; o.data.color_attributes.active_color_index = 0; o.data.color_attributes.render_color_index = 0; return o

S = (-1, 1); both = lambda f: sum((f(s) for s in S), [])
# ── 다리 (바지 / 맨다리) ──
legs = lambda r: both(lambda s: limb(((s * .085, .0, .075), .085 * r), ((s * .10, .40, .07), .065 * r), ((s * .10, .43, -.36), .047 * r)))
shoes = lambda: both(lambda s: [hull([((s * .10, .41, -.41), (.042, .05, .035)), ((s * .11, .54, -.425), (.042, .06, .022))])])
# ── 몸통: 골반 → 허리 → 가슴 → 어깨 ──
def torso(w, waist, bust=0):
    return [hull([((0, 0, .08), (.155 * w, .115, .08)), ((0, -.01, .27), (waist, .095, .08))]),
            hull([((0, -.01, .27), (waist, .095, .08)), ((0, .005 + bust, .44), (.155 * w, .11 + bust, .09))]),
            hull([((0, .0, .44), (.15 * w, .105, .08)), ((-.15 * w, -.01, .545), .058), ((.15 * w, -.01, .545), .058), ((0, -.01, .585), (.075, .06, .045))])]
neck = lambda: [hull([((0, -.005, .56), .05), ((0, .0, .68), .046)])]
# 옷깃 사이 셔츠와 넥타이 (멀리서도 '사람 옷'으로 읽히는 곳)
shirt = lambda: [hull([((-.045, .085, .555), .018), ((.045, .085, .555), .018), ((0, .117, .37), .012)])]
tie = lambda: [hull([((0, .105, .55), .017), ((0, .135, .41), .02), ((0, .134, .34), .008)])]

def head(name, hair, extra=[]):
    face = [hull([((0, .0, .135), (.092, .105, .105)), ((0, .03, .06), (.058, .062, .05))]), hull([((0, -.01, -.02), .046), ((0, -.005, .06), .046)])]
    ears = both(lambda s: [hull([((s * .097, -.005, .11), (.014, .022, .032))])])
    return join(name, [solid(face + ears, 260, SKIN, .009, 3), *hair, *extra])

cap = lambda: hull([((0, -.028, .165), (.108, .112, .095)), ((0, -.05, .10), (.098, .075, .07))])
man_hair = lambda: [solid([cap(), hull([((-.05, .07, .225), (.05, .035, .022)), ((.045, .065, .222), (.045, .035, .02))])], 150, HAIR, .011, 2)]
bob = lambda: [solid([hull([((0, -.025, .17), (.122, .12, .1)), ((0, -.045, .08), (.13, .085, .08)), ((0, -.04, .015), (.12, .07, .035))])]
                     + both(lambda s: [hull([((s * .103, .03, .13), (.03, .05, .07)), ((s * .105, .025, .03), (.027, .042, .035))])])
                     + [hull([((-.05, .085, .215), (.05, .028, .025)), ((.05, .085, .215), (.05, .028, .025))])], 230, HAIR, .011, 2)]
def hat():
    bpy_parts = [hull([((0, -.005, .205), (.165, .185, .010))]), hull([((0, -.01, .215), (.108, .122, .02)), ((0, -.012, .305), (.088, .104, .022))])]
    band = [hull([((0, -.01, .222), (.112, .126, .012))])]
    return [solid(bpy_parts, 190, FELT, .009, 1), solid(band, 60, DARK, .009, 0), solid([hull([((0, -.05, .10), (.10, .07, .07))])], 60, (.35, .34, .33), .011, 2)]

objs = []
# 정장
objs += [join('man_c', [solid(torso(1.08, .138), 260, (1, 1, 1))]), join('man_r', [solid(legs(1.05), 240, DARK), solid(shoes(), 90, SHOE, .01), solid(neck(), 40, SKIN), solid(shirt(), 40, WHITE, .008, 1), solid(tie(), 40, TIE, .007, 1)]), head('man_h', man_hair())]
# 원피스: 치마가 무릎까지 한 덩어리
skirt = lambda: [hull([((0, .0, .085), (.165, .12, .085)), ((-.11, .36, .075), (.085, .06, .075)), ((.11, .36, .075), (.085, .06, .075))]), hull([((-.11, .40, .06), (.085, .04, .07)), ((.11, .40, .06), (.085, .04, .07)), ((-.10, .44, -.08), (.09, .035, .02)), ((.10, .44, -.08), (.09, .035, .02))])]
collar = lambda: both(lambda s: [hull([((s * .025, .092, .575), .016), ((s * .085, .062, .585), .018), ((s * .055, .108, .525), .010)])])
objs += [join('woman_c', [solid(torso(.92, .108, .012) + skirt(), 340, (1, 1, 1))]), join('woman_r', [solid(both(lambda s: limb(((s * .10, .40, -.03), .045), ((s * .10, .43, -.36), .036))), 120, SKIN), solid(shoes(), 90, SHOE, .01), solid(neck(), 40, SKIN), solid(collar(), 70, WHITE, .008, 1)]), head('woman_h', bob())]
# 중절모: 배 나오고 등이 조금 굽음 + 조끼 자리의 셔츠
belly = lambda: [hull([((0, .035, .20), (.15, .13, .11)), ((0, .01, .42), (.15, .11, .08))])]
objs += [join('old_c', [solid(torso(1.04, .15) + belly(), 270, (1, 1, 1))]), join('old_r', [solid(legs(1.08), 240, (.11, .095, .08)), solid(shoes(), 90, SHOE, .01), solid(neck(), 40, SKIN), solid(shirt(), 40, WHITE, .008, 1)]), head('old_h', hat())]
# ── 팔: 어깨 → 팔꿈치 → 손목 → 손 ──
POSE = {'lap': ((.225, .03, .30), (.115, .25, .175), (.09, .33, .155)), 'open': ((.25, .10, .33), (.185, .30, .44), (.155, .37, .50)), 'shut': ((.235, .11, .33), (.075, .29, .43), (.025, .37, .49))}
for k, (e, w, h) in POSE.items():
    m = lambda s, p: (s * p[0], p[1], p[2])
    objs += [join(f'arm_{k}_c', [solid(both(lambda s: limb(((s * .165, -.01, .54), .062), (m(s, e), .047), (m(s, w), .038))), 240, (1, 1, 1))]),
             join(f'arm_{k}_r', [solid(both(lambda s: [hull([(m(s, w), .026), (m(s, h), (.022, .045, .034) if k != 'lap' else (.038, .05, .020))])]), 90, SKIN, .009, 2)])]
print('면 수', {o.name: len(o.data.polygons) for o in objs})
mt = bpy.data.materials.new('m')
for o in objs: o.data.materials.clear(); o.data.materials.append(mt)
tmp = out + '.glb'; bpy.ops.export_scene.gltf(filepath=tmp, export_format='GLB', export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=True, export_active_vertex_color_when_no_material=True)
b = open(tmp, 'rb').read(); os.remove(tmp)   # 아티팩트가 .glb를 못 내줘서 한 파일 glTF로 (blender_slim.py와 같음)
jl = struct.unpack_from('<I', b, 12)[0]; j = json.loads(b[20:20 + jl]); bl = struct.unpack_from('<I', b, 20 + jl)[0]
j['buffers'][0]['uri'] = 'data:application/octet-stream;base64,' + base64.b64encode(b[28 + jl:28 + jl + bl]).decode()
json.dump(j, open(out, 'w'), separators=(',', ':')); print('속성', j['meshes'][0]['primitives'][0]['attributes'])
# 미리보기: 셋을 나란히 (팔 자세 하나씩)
D = {o.name: o for o in objs}
for o in objs: o.hide_render = True
nt = mt; mt.use_nodes = True; a = mt.node_tree.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Color'; mt.node_tree.links.new(a.outputs[0], mt.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
for i, (t, p, c) in enumerate([('man', 'lap', (.10, .13, .2)), ('woman', 'open', (.45, .16, .14)), ('old', 'shut', (.28, .2, .12))]):
    cm = mt.copy(); cm.node_tree.links.clear(); n = cm.node_tree.nodes; cm.node_tree.links.new(n['Principled BSDF'].outputs[0], n['Material Output'].inputs[0]); n['Principled BSDF'].inputs['Base Color'].default_value = (*c, 1)
    for nm, z in [(t + '_c', 0), (t + '_r', 0), (t + '_h', .68), (f'arm_{p}_c', 0), (f'arm_{p}_r', 0)]:
        q = D[nm].copy(); q.data = q.data.copy(); q.hide_render = False; q.location = ((i - 1) * .75, 0, z); bpy.context.collection.objects.link(q)
        if nm.endswith('_c'): q.data.materials[0] = cm
sc = bpy.context.scene; sc.render.engine = 'BLENDER_EEVEE'; sc.render.resolution_x, sc.render.resolution_y = 1300, 800
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(50), 0, math.radians(150))); bpy.context.object.data.energy = 3
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.5, .5, .52, 1)
bpy.ops.object.camera_add(location=(-1.0, 2.9, .9)); cam = bpy.context.object; sc.camera = cam
t = bpy.data.objects.new('t', None); sc.collection.objects.link(t); t.location = (0, .1, .25); c = cam.constraints.new('TRACK_TO'); c.target = t; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
sc.render.filepath = png; bpy.ops.render.render(write_still=True)
