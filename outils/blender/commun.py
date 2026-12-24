# SAGIO — outils communs aux scènes Blender (matières, formes simples, rendu).
import bpy, math, random, sys, os
from mathutils import Vector

def lin(h):
    h = h.lstrip('#')
    f = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)

def vider():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.device = 'CPU'
    s.cycles.use_denoising = True
    s.cycles.max_bounces = 6
    s.render.threads_mode = 'FIXED'
    s.render.threads = int(os.environ.get('SAGIO_FILS', 9))
    s.view_settings.view_transform = 'Standard'
    s.render.image_settings.file_format = 'WEBP'
    s.world = bpy.data.worlds.new('monde')
    s.world.use_nodes = True
    return s

def mat(c, rug=.45, metal=0, emis=0, verre=0, sss=0, alpha=1, vernis=0):
    m = bpy.data.materials.new('m'); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    col = lin(c)
    b.inputs['Base Color'].default_value = col
    b.inputs['Roughness'].default_value = rug
    b.inputs['Metallic'].default_value = metal
    b.inputs['Transmission Weight'].default_value = verre
    b.inputs['Subsurface Weight'].default_value = sss
    b.inputs['Subsurface Radius'].default_value = (.2, .1, .06)
    b.inputs['Alpha'].default_value = alpha
    b.inputs['Coat Weight'].default_value = vernis
    if emis:
        b.inputs['Emission Color'].default_value = col
        b.inputs['Emission Strength'].default_value = emis
    return m

def relief(m, echelle=6, force=.3, c2=None, detail=5, seuil=(.4, .6)):
    """Ajoute du grain (bosses) et, si c2 est donné, des taches d'une seconde couleur."""
    t = m.node_tree; b = t.nodes['Principled BSDF']
    co = t.nodes.new('ShaderNodeTexCoord'); n = t.nodes.new('ShaderNodeTexNoise')
    n.inputs['Scale'].default_value = echelle; n.inputs['Detail'].default_value = detail
    t.links.new(co.outputs['Object'], n.inputs['Vector'])
    if force:
        bu = t.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = force
        t.links.new(n.outputs['Fac'], bu.inputs['Height']); t.links.new(bu.outputs['Normal'], b.inputs['Normal'])
    if c2:
        r = t.nodes.new('ShaderNodeValToRGB')
        r.color_ramp.elements[0].position, r.color_ramp.elements[1].position = seuil
        r.color_ramp.elements[0].color = b.inputs['Base Color'].default_value; r.color_ramp.elements[1].color = lin(c2)
        t.links.new(n.outputs['Fac'], r.inputs['Fac']); t.links.new(r.outputs['Color'], b.inputs['Base Color'])
    return m

def brume(m, c, d0, d1, maxi=1):
    """Fond la matière dans la couleur c avec la distance."""
    t = m.node_tree; o = t.nodes['Material Output']; b = o.inputs['Surface'].links[0].from_socket
    cam = t.nodes.new('ShaderNodeCameraData'); mr = t.nodes.new('ShaderNodeMapRange')
    mr.inputs['From Min'].default_value, mr.inputs['From Max'].default_value, mr.inputs['To Max'].default_value = d0, d1, maxi
    e = t.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = lin(c)
    mx = t.nodes.new('ShaderNodeMixShader')
    t.links.new(cam.outputs['View Distance'], mr.inputs['Value']); t.links.new(mr.outputs['Result'], mx.inputs['Fac'])
    t.links.new(b, mx.inputs[1]); t.links.new(e.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], o.inputs['Surface'])
    return m

def _fin(m, lisse=True):
    o = bpy.context.object
    if m: o.data.materials.append(m)
    if lisse and o.type == 'MESH': bpy.ops.object.shade_smooth()
    return o

def S(p, r, m, seg=48, rot=(0, 0, 0)):
    r = (r, r, r) if isinstance(r, (int, float)) else r
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, location=p, rotation=rot)
    bpy.context.object.scale = r
    return _fin(m)

def Cy(p, r, h, m, rot=(0, 0, 0), r2=None, biseau=.02, v=48):
    bpy.ops.mesh.primitive_cone_add(vertices=v, radius1=r, radius2=r if r2 is None else r2, depth=h, location=p, rotation=rot)
    o = _fin(m, False); arr(o, biseau); return o

def B(p, d, m, biseau=.05, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=p, rotation=rot)
    o = bpy.context.object; o.scale = d; bpy.ops.object.transform_apply(location=False, rotation=False)
    _fin(m, False); arr(o, biseau); return o

def arr(o, b):
    if b:
        q = o.modifiers.new('b', 'BEVEL'); q.width = b; q.segments = 4; q.limit_method = 'ANGLE'; q.angle_limit = .5
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.shade_smooth_by_angle(angle=.7)

def To(p, R, r, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=72, minor_segments=20, location=p, rotation=rot)
    return _fin(m)

def Tu(pts, r, m, rayons=None, doux=True):
    """Tube passant par des points."""
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 6; cu.use_fill_caps = True
    s = cu.splines.new('BEZIER' if doux else 'POLY')
    P = s.bezier_points if doux else s.points
    P.add(len(pts) - 1)
    for i, q in enumerate(pts):
        if doux: P[i].co = q; P[i].handle_left_type = P[i].handle_right_type = 'AUTO'
        else: P[i].co = (*q, 1)
        if rayons: P[i].radius = rayons[i]
    o = bpy.data.objects.new('t', cu); bpy.context.collection.objects.link(o); cu.materials.append(m); return o

def Ex(pts, ep, m, y=0, biseau=.05, doux=False, loc=(0, 0), rot=0):
    """Contour (x, z) extrudé face à la caméra."""
    cu = bpy.data.curves.new('e', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    cu.extrude = ep; cu.bevel_depth = biseau; cu.bevel_resolution = 5
    s = cu.splines.new('BEZIER' if doux else 'POLY'); s.use_cyclic_u = True
    P = s.bezier_points if doux else s.points; P.add(len(pts) - 1)
    for i, (x, z) in enumerate(pts):
        if doux: P[i].co = (x, z, 0); P[i].handle_left_type = P[i].handle_right_type = 'AUTO'
        else: P[i].co = (x, z, 0, 1)
    o = bpy.data.objects.new('e', cu); bpy.context.collection.objects.link(o); cu.materials.append(m)
    o.location = (loc[0], y, loc[1]); o.rotation_euler = (math.pi / 2, -rot, 0); return o

def Me(boules, m, res=.06):
    """Volume fondu fait de boules : (x, y, z, r) ou (x, y, z, r, (sx, sy, sz))."""
    mb = bpy.data.metaballs.new('g'); mb.resolution = mb.render_resolution = res; mb.threshold = .3
    for b in boules:
        e = mb.elements.new(); e.co = b[:3]; e.radius = b[3] * 1.45
        if len(b) > 4: e.type = 'ELLIPSOID'; e.size_x, e.size_y, e.size_z = b[4]
    o = bpy.data.objects.new('g' + ''.join(random.choices('abcdefghij', k=12)), mb); bpy.context.collection.objects.link(o); mb.materials.append(m); return o

def lampe(p, force, taille, c='#ffffff', cible=(0, 0, 0)):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = force; l.size = taille; l.color = lin(c)[:3]
    o = bpy.data.objects.new('l', l); o.location = p; o.rotation_euler = (Vector(cible) - Vector(p)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.collection.objects.link(o); return o

def soleil(rot, force, c='#ffffff', angle=.05):
    l = bpy.data.lights.new('s', 'SUN'); l.energy = force; l.color = lin(c)[:3]; l.angle = angle
    o = bpy.data.objects.new('s', l); o.rotation_euler = rot; bpy.context.collection.objects.link(o); return o

def arguments():
    return sys.argv[sys.argv.index('--') + 1:]
