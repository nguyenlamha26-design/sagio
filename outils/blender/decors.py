# SAGIO — les 17 décors. blender -b -P decors.py -- <dossier de sortie> [noms…]
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from commun import *
from mathutils import noise
pi = math.pi
ESSAI = os.environ.get('SAGIO_ESSAI')

L, H = 1280, 560
CIEL = {'ciel': ('#5fb8f5', '#d4efff'), 'nuit': ('#080c2a', '#263070'), 'espace': ('#02030d', '#15113a'), 'mer': ('#6cc4f7', '#dff4ff'),
        'terre': ('#7cc8f7', '#e2f5ff'), 'desert': ('#ffcf8a', '#fff1d6'), 'neige': ('#bcd9f7', '#f4f9ff'), 'labo': ('#eceffd', '#d5daf5'),
        'corps': ('#ffe3eb', '#ffc9d8'), 'foret': ('#b9e8c4', '#effbf1'), 'coucher': ('#ff7a55', '#ffd59a'), 'abysse': ('#0c6a9c', '#010d1f'),
        'sombre': ('#1a1740', '#2f2870'), 'salle': ('#fdf3e6', '#f3e0cc'), 'scene': ('#5a1020', '#2a0812'), 'stade': ('#58b4f2', '#dff3ff'), 'ville': ('#7cc2f5', '#fdeedd')}

def scene(nom, horizon=.5, ambiance=1.0, bas=1.0, focale=35):
    s = vider(); s.render.resolution_x, s.render.resolution_y = L, H
    s.cycles.samples = 12 if ESSAI else 48; s.render.resolution_percentage = 50 if ESSAI else 100
    s.render.image_settings.quality = 84
    cam = bpy.data.cameras.new('c'); cam.lens = focale; cam.shift_y = (horizon - .5) * H / L; cam.clip_end = 5000
    o = bpy.data.objects.new('c', cam); o.rotation_euler = (math.pi / 2, 0, 0); o.location = (0, 0, 1.7); s.collection.objects.link(o); s.camera = o
    # ciel : dégradé à l'écran pour la caméra, dégradé vertical pour les reflets
    t = s.world.node_tree; t.nodes.clear(); N = t.nodes.new; K = t.links.new
    out = N('ShaderNodeOutputWorld'); mix = N('ShaderNodeMixShader'); lp = N('ShaderNodeLightPath')
    tc = N('ShaderNodeTexCoord')
    def branche(sortie, p0, p1, force):
        sep = N('ShaderNodeSeparateXYZ'); K(tc.outputs[sortie], sep.inputs[0]); r = N('ShaderNodeValToRGB')
        r.color_ramp.elements[0].position = p0; r.color_ramp.elements[1].position = p1
        r.color_ramp.elements[0].color = lin(CIEL[nom][1]); r.color_ramp.elements[1].color = lin(CIEL[nom][0])
        K(sep.outputs['Y' if sortie == 'Window' else 'Z'], r.inputs[0]); b = N('ShaderNodeBackground'); b.inputs[1].default_value = force
        K(r.outputs[0], b.inputs[0]); return b
    a = branche('Generated', 0, .7, ambiance); b = branche('Window', 1 - bas, 1, 1)
    K(lp.outputs['Is Camera Ray'], mix.inputs[0]); K(a.outputs[0], mix.inputs[1]); K(b.outputs[0], mix.inputs[2]); K(mix.outputs[0], out.inputs[0])
    return s

def terrain(m, haut, x=(-60, 60), y=(2, 160), nx=260, ny=260):
    v, f = [], []
    for j in range(ny + 1):
        q = j / ny; yy = y[0] + (y[1] - y[0]) * q ** 2.2
        for i in range(nx + 1):
            xx = (x[0] + (x[1] - x[0]) * i / nx) * (.12 + .88 * q ** 1.1)
            v.append((xx, yy, haut(xx, yy)))
    for j in range(ny):
        for i in range(nx):
            a = j * (nx + 1) + i; f.append((a, a + 1, a + nx + 2, a + nx + 1))
    me = bpy.data.meshes.new('t'); me.from_pydata(v, [], f); me.shade_smooth(); me.materials.append(m)
    o = bpy.data.objects.new('t', me); bpy.context.collection.objects.link(o); return o

def fbm(x, y, e, d=4): return noise.fractal(Vector((x / e, y / e, 3.1)), 1, 2, d)

def herbe(m, haut, n, y0, y1, t=.12, graine=1):
    R = random.Random(graine); v, f = [], []
    for _ in range(n):
        y = y0 + (y1 - y0) * R.random() ** 1.7; x = R.uniform(-.62, .62) * (y + 1); z = haut(x, y)
        a = R.uniform(0, 6.28); h = t * R.uniform(.5, 1.3); w = h * .1; dx, dy = math.cos(a) * w, math.sin(a) * w
        px, py = R.uniform(-.4, .4) * h, R.uniform(-.4, .4) * h; k = len(v)
        v += [(x - dx, y - dy, z), (x + dx, y + dy, z), (x + dx * .7 + px * .4, y + dy * .7 + py * .4, z + h * .6), (x - dx * .7 + px * .4, y - dy * .7 + py * .4, z + h * .6), (x + px, y + py, z + h)]
        f += [(k, k + 1, k + 2, k + 3), (k + 3, k + 2, k + 4)]
    me = bpy.data.meshes.new('h'); me.from_pydata(v, [], f); me.materials.append(m)
    bpy.context.collection.objects.link(bpy.data.objects.new('h', me))

def montagnes(m, y, h, larg, graine, base=0, dent=1.0):
    n = 240; v, f = [], []; pf = 40
    for j in range(pf + 1):
        q = j / pf
        for i in range(n + 1):
            x = -larg + 2 * larg * i / n; crete = h * (.55 + .6 * noise.fractal(Vector((x / larg * 3 + graine, 0, 0)), 1, 2, 3))
            z = crete * q + dent * h * .22 * noise.ridged_multi_fractal(Vector((x / larg * 7 + graine, q * 1.6, 1)), 1, 2.1, 5, 1, 2) * q * (1 - q * .4)
            v.append((x, y + q * h * 1.2, base + z))
    for j in range(pf):
        for i in range(n):
            a = j * (n + 1) + i; f.append((a, a + 1, a + n + 2, a + n + 1))
    me = bpy.data.meshes.new('mo'); me.from_pydata(v, [], f); me.shade_smooth(); me.materials.append(m)
    bpy.context.collection.objects.link(bpy.data.objects.new('mo', me))

def nuage(x, y, z, k, m, graine):
    R = random.Random(graine); b = []
    for i in range(16):
        u = R.uniform(-1, 1); r = (1.15 - abs(u)) * R.uniform(.45, .8)
        b.append((u * 2.4 * k, R.uniform(-.5, .5) * k, max(0, R.uniform(-.1, .75)) * (1 - abs(u)) * k, r * k * .8))
    o = Me(b, m, .12 * k); o.location = (x, y, z)

def ocean(m, vagues=1.0, graine=2):
    R = random.Random(graine); on = [(R.uniform(-.5, .5), 2 * pi / l, l * .017, R.uniform(0, 6)) for l in (.7, 1.1, 1.7, 2.6, 4.1, 6.5, 10, 16, 27)]
    def h(x, y):
        z = 0; g = noise.noise(Vector((x / 14, y / 14, graine))) * 2.2
        for d, k, a, p in on:
            c = 1 - abs(math.sin((x * math.sin(d) + y * math.cos(d)) * k / 2 + p + g)); z += a * vagues * c ** 1.6 * (1 + .7 * noise.noise(Vector((x * k / 7, y * k / 7, p))))
        return z
    bosses = relief(m, 1.6, .22); terrain(bosses, h, x=(-190, 190), y=(1.5, 260), nx=520, ny=620)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 2300, 0)); p = bpy.context.object; p.scale = (9000, 4100, 1); p.data.materials.append(m)

def ciel():
    scene('ciel', .97, .8)
    m = brume(mat('#ffffff', .9), '#d4ecff', 5, 120, .4)
    for i, (x, y, z, k) in enumerate([(-23, 48, 1.2, 3.6), (-9, 55, .2, 3), (4, 52, -.2, 2.8), (16, 50, .6, 3.4), (28, 56, 1.6, 4)]): nuage(x, y, z, k, m, i + 3)
    soleil((.9, .8, 0), 1.5, '#fff0dc', .2)

def nuit():
    scene('nuit', .9, .8)
    for y, h, c, g in ((220, 26, '#28336f', 1), (120, 13, '#1a2356', 7), (60, 5.5, '#10173c', 13)): montagnes(relief(mat(c, .9), .2, .2), y, h, y * 1.1, g, -1, .5)
    soleil((.9, -.7, 0), 2.6, '#8fa4ff', .1)
    terrain(relief(mat('#0c1230', .95), 3, .3), lambda x, y: .25 * fbm(x, y, 9))

def nebuleuse(cs, force, e=2.2, graine=0.0):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 60, 1.7), rotation=(math.pi / 2, 0, 0)); o = bpy.context.object; o.scale = (80, 40, 1)
    m = bpy.data.materials.new('n'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); N, K = t.nodes.new, t.links.new
    out, em, tc = N('ShaderNodeOutputMaterial'), N('ShaderNodeEmission'), N('ShaderNodeTexCoord'); tot = None
    for i, (c, s0, s1) in enumerate(cs):
        n = N('ShaderNodeTexNoise'); n.noise_dimensions = '4D'; n.inputs['W'].default_value = i * 4.7 + graine; n.inputs['Scale'].default_value = e; n.inputs['Detail'].default_value = 9; n.inputs['Distortion'].default_value = .5
        mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (2.2, 1, 1); K(tc.outputs['Generated'], mp.inputs[0]); K(mp.outputs[0], n.inputs['Vector'])
        r = N('ShaderNodeValToRGB'); r.color_ramp.interpolation = 'EASE'; r.color_ramp.elements[0].position = s0; r.color_ramp.elements[1].position = s1
        r.color_ramp.elements[0].color = (0, 0, 0, 1); r.color_ramp.elements[1].color = lin(c); K(n.outputs['Fac'], r.inputs[0])
        if tot is None: tot = r.outputs[0]
        else:
            a = N('ShaderNodeMix'); a.data_type = 'RGBA'; a.blend_type = 'ADD'; a.inputs['Factor'].default_value = 1; K(tot, a.inputs['A']); K(r.outputs[0], a.inputs['B']) if False else None
            K(tot, a.inputs[6]); K(r.outputs[0], a.inputs[7]); tot = a.outputs[2]
    K(tot, em.inputs[0]); em.inputs[1].default_value = force
    tr, ad = N('ShaderNodeBsdfTransparent'), N('ShaderNodeAddShader'); K(tr.outputs[0], ad.inputs[0]); K(em.outputs[0], ad.inputs[1]); K(ad.outputs[0], out.inputs[0]); o.data.materials.append(m)

def etoiles(n, graine, y=59):
    R = random.Random(graine); m = mat('#ffffff', emis=1.2)
    for _ in range(n): S((R.uniform(-32, 32), y, 1.7 + R.uniform(-14, 14)), R.choice([.025, .03, .04, .06]), m, 8)

def espace():
    scene('espace'); nebuleuse([('#4a35b0', .46, .8), ('#a83a8c', .54, .84), ('#1f74a8', .52, .84)], .6, 1.6, 2); etoiles(110, 4)

def mer():
    scene('mer', .58, 1.0, .42 + .58); ocean(brume(mat('#0f5aa6', .1), '#8fcdf2', 40, 600, .8), 1.1, 7)
    soleil((.95, .5, 0), 2.2, '#fff2d8', .08)

def terre():
    scene('terre', .8, .6)
    h = lambda x, y: .16 * fbm(x, y, 7) + (.5 * fbm(x, y, 40) if y > 25 else 0)
    terrain(brume(relief(mat('#3f9440', .9), .5, .5, '#6fb84e'), '#bfe6c8', 25, 240, .75), h)
    herbe(relief(mat('#3f9a3e', .7), .4, 0, '#86c955'), h, 26000, 2.6, 26)
    for y, hh, c, g in ((190, 13, '#9ccfae', 3), (120, 7, '#83c28c', 9)): montagnes(brume(mat(c, .9), '#d6f0ee', 20, 330, .8), y, hh, y * 1.1, g, -1, .15)
    soleil((.95, .7, 0), 2.1, '#fff0d0', .05)

def desert():
    scene('desert', .76, .5)
    def h(x, y):
        k = min(1, max(0, (y - 8) / 40)); d = noise.noise(Vector((x / 24 + y / 60, y / 30, 5))); return .1 * fbm(x, y, 9) + k * 7 * max(0, 1 - abs(d) * 2.6) * .6 - k * 1.2
    m = relief(mat('#dfa04e', .95), 5, 0, '#ecb468'); t = m.node_tree
    w = t.nodes.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = 2.2; w.inputs['Distortion'].default_value = 5; w.inputs['Detail Scale'].default_value = .6; w.bands_direction = 'Y'
    co = t.nodes.new('ShaderNodeTexCoord'); bu = t.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .25
    t.links.new(co.outputs['Object'], w.inputs['Vector']); t.links.new(w.outputs['Fac'], bu.inputs['Height']); t.links.new(bu.outputs['Normal'], t.nodes['Principled BSDF'].inputs['Normal'])
    terrain(brume(m, '#ffe6bd', 25, 200, .75), h); soleil((1.15, .95, 0), 2.6, '#ffe0ae', .03)

def neige():
    scene('neige', .8, .82)
    h = lambda x, y: .22 * fbm(x, y, 9)
    for y, hh, g in ((320, 62, 5), (230, 34, 12)): montagnes(brume(relief(mat('#8ea8cc', .9), .05, .4, '#ffffff', 6, (.38, .5)), '#dcebfb', 60, 520, .85), y, hh, y * 1.1, g, -1, 1.3)
    terrain(brume(relief(mat('#ffffff', .8, sss=.0), 2, .12), '#eaf3fd', 20, 200, .8), h); soleil((1.1, -.9, 0), 1.5, '#ffeed8', .04)

def labo():
    s = scene('labo', .72, .95); m = mat('#eef0fb', .55)
    pr = [(-60, 0, 0)]; v, f = [], []; prof = [(1, 0)] + [(13 + 4 * math.sin(a), 4 - 4 * math.cos(a)) for a in [i * math.pi / 40 for i in range(21)]] + [(17, 30)]
    for (y, z) in prof: v += [(-40, y, z), (40, y, z)]
    f = [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(prof) - 1)]
    me = bpy.data.meshes.new('cy'); me.from_pydata(v, [], f); me.shade_smooth(); me.materials.append(m); s.collection.objects.link(bpy.data.objects.new('cy', me))
    lampe((-9, 2, 9), 560, 5, '#fff3e2', (0, 15, 2)); lampe((10, 4, 7), 260, 5, '#dfe4ff', (3, 15, 3))

def corps():
    s = scene('corps', .5, .9); s.camera.data.dof.use_dof = True; s.camera.data.dof.focus_distance = 30; s.camera.data.dof.aperture_fstop = .5
    R = random.Random(6); m = brume(mat('#ff8fa6', .4, sss=.3), '#ffd6e1', -14, 14, .93)
    for i in range(26):
        y = R.uniform(9, 26); x = R.uniform(-.55, .55) * y; z = 1.7 + R.uniform(-.24, .24) * y; rot = (R.uniform(0, 3), R.uniform(0, 3), 0); k = R.uniform(.5, .85)
        o = To((x, y, z), .62 * k, .3 * k, m, rot); S((x, y, z), (.62 * k, .62 * k, .16 * k), m, 24, rot)
    lampe((-6, 0, 10), 900, 6, '#ffffff', (0, 14, 1)); lampe((8, 3, -6), 300, 6, '#ffb3c8', (0, 14, 1))

def sapin(x, y, z, k, m, tr):
    Cy((x, y, z + .3 * k), .1 * k, .8 * k, tr, biseau=0, v=10)
    for i in range(4): Cy((x, y, z + (.9 + i * .55) * k), (.85 - i * .17) * k, 1.0 * k, m, r2=.02, biseau=0, v=18)

def foret():
    scene('foret', .82, 1.0); h = lambda x, y: .16 * fbm(x, y, 7); R = random.Random(3)
    for y0, y1, n, c in ((85, 110, 60, '#a6d9b1'), (50, 66, 34, '#8bca98'), (40, 48, 16, '#86c892')):
        m, tr = brume(mat(c, .9), '#d8f2dd', 5, 95, .85), brume(mat('#8a7358', .9), '#d8f2dd', 10, 90, .8)
        for i in range(n):
            y = R.uniform(y0, y1); x = (-.6 + 1.2 * (i + R.random()) / n) * y
            if y0 < 60 and abs(x) < .33 * y: continue
            if R.random() < .55: sapin(x, y, 0, R.uniform(2.6, 4), m, tr)
            else:
                k = R.uniform(2.4, 3.6); Cy((x, y, k), .16 * k, 2 * k, tr, biseau=0, v=10)
                for j in range(5): S((x + R.uniform(-.7, .7) * k, y + R.uniform(-.5, .5) * k, (2.1 + R.uniform(-.4, .5)) * k), R.uniform(.55, .85) * k, m, 20)
    terrain(brume(relief(mat('#55a04c', .9), 1.4, .5, '#84c45e'), '#c5ebca', 25, 140, .8), h)
    herbe(relief(mat('#5fae4f', .7), .5, 0, '#96d168'), h, 30000, 2.6, 24, .15); soleil((.75, .55, 0), 2.6, '#fff6d8', .08)

def coucher():
    scene('coucher', .62, .9); ocean(brume(mat('#8a3f60', .22), '#ff9a6a', 50, 800, .8), .9, 5)
    soleil((1.36, 0, math.pi), .07, '#ffb878', .16)

def abysse():
    s = scene('abysse', .5, .5); m = brume(relief(mat('#1d5470', .95), 1.5, .6, '#123a52'), '#03263f', 5, 34, .92)
    terrain(m, lambda x, y: -4.6 + .8 * fbm(x, y, 5) + .03 * y, y=(3, 40)); R = random.Random(8)
    for i in range(13):
        x = R.choice([-1, 1]) * R.uniform(3.5, 9); y = R.uniform(8, 18); o = S((x, y, -3.9), (R.uniform(.5, 1.5), 1, R.uniform(.5, 1.7)), m, 24); q = o.modifiers.new('d', 'DISPLACE'); tx = bpy.data.textures.new('c', 'CLOUDS'); q.texture = tx; q.strength = .5
    lampe((-3, 8, 9), 900, 5, '#7fd8ff', (0, 14, -3))
    # rayons de lumière
    e = bpy.data.materials.new('r'); e.use_nodes = True; t = e.node_tree; t.nodes.clear(); N, K = t.nodes.new, t.links.new
    o_, tr, em, ad, tc, sp, ma, mb = N('ShaderNodeOutputMaterial'), N('ShaderNodeBsdfTransparent'), N('ShaderNodeEmission'), N('ShaderNodeAddShader'), N('ShaderNodeTexCoord'), N('ShaderNodeSeparateXYZ'), N('ShaderNodeMath'), N('ShaderNodeMath')
    ma.operation = 'POWER'; ma.inputs[1].default_value = 2.2; em.inputs[0].default_value = lin('#5fc8f5'); K(tc.outputs['Generated'], sp.inputs[0]); K(sp.outputs['Y'], ma.inputs[0])
    sx, sy = N('ShaderNodeMath'), N('ShaderNodeMath'); sx.operation = 'PINGPONG'; sx.inputs[1].default_value = .5; K(sp.outputs['X'], sx.inputs[0]); mb.operation = 'MULTIPLY'; K(ma.outputs[0], mb.inputs[0]); K(sx.outputs[0], mb.inputs[1])
    K(mb.outputs[0], em.inputs[1]); K(tr.outputs[0], ad.inputs[0]); K(em.outputs[0], ad.inputs[1]); K(ad.outputs[0], o_.inputs[0])
    for x, w, a in ((-5, 1.6, .22), (-2.6, .9, .2), (0, 2, .17), (3, 1.1, .13), (5, 1.8, .1)):
        bpy.ops.mesh.primitive_plane_add(size=1, location=(x, 11, 2.6), rotation=(math.pi / 2, a, 0)); p = bpy.context.object; p.scale = (w, 9, 1); p.data.materials.append(e)

def sombre():
    s = scene('sombre', .74, .8); m = mat('#59537f', .55)
    prof = [(1, 0)] + [(13 + 4 * math.sin(a), 4 - 4 * math.cos(a)) for a in [i * math.pi / 40 for i in range(21)]] + [(17, 30)]; v = []
    for (y, z) in prof: v += [(-40, y, z), (40, y, z)]
    me = bpy.data.meshes.new('cy'); me.from_pydata(v, [], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(prof) - 1)]); me.shade_smooth(); me.materials.append(m); s.collection.objects.link(bpy.data.objects.new('cy', me))
    lampe((-8, 5, 9), 420, 5, '#b9a8ff', (-3, 16, 3)); lampe((9, 6, 6), 260, 5, '#8fb0ff', (5, 16, 3))

def paves(quads, m):
    """Un seul maillage pour beaucoup de petits rectangles (x, y, z, largeur, hauteur)."""
    v, f = [], []
    for x, y, z, w, h in quads: k = len(v); v += [(x - w / 2, y, z - h / 2), (x + w / 2, y, z - h / 2), (x + w / 2, y, z + h / 2), (x - w / 2, y, z + h / 2)]; f.append((k, k + 1, k + 2, k + 3))
    me = bpy.data.meshes.new('p'); me.from_pydata(v, [], f); me.materials.append(m); bpy.context.collection.objects.link(bpy.data.objects.new('p', me))

def parquet(cs, prof, large, pas):
    R = random.Random(5); n = int(2 * large / pas); ms = [mat(c, .32, vernis=.25) for c in cs]
    for i in range(n): B((-large + (i + .5) * pas, prof / 2, -.05), (pas * .985, prof, .1), ms[R.randrange(len(ms))], 0)

def rideau(x0, x1, y, z0, z1, m, plis, ampl, serre=0):
    n, k = 260, 24; v = []
    for j in range(k + 1):
        q = j / k; z = z0 + (z1 - z0) * q; pince = 1 - serre * math.exp(-((q - .38) / .2) ** 2)
        for i in range(n + 1):
            u = i / n; a = x0 if abs(x0) > abs(x1) else x1; x = x0 + (x1 - x0) * u; x = a + (x - a) * pince
            v.append((x, y + ampl * math.sin(u * plis * 2 * pi) + ampl * .4 * math.sin(u * plis * 4.6 * pi + 1), z))
    me = bpy.data.meshes.new('r'); me.from_pydata(v, [], [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(k) for i in range(n)]); me.shade_smooth(); me.materials.append(m)
    bpy.context.collection.objects.link(bpy.data.objects.new('r', me))

def salle():
    scene('salle', .62, .75); parquet(('#d9ab78', '#d3a26d', '#dfb585'), 20, 13, .62)
    B((0, 20.1, 5), (34, .2, 14), mat('#f7e9da', .8), 0); B((0, 19.95, .28), (34, .12, .56), mat('#fffaf3', .4), .03)
    # fenêtre
    x, z = -6.9, 4.5; B((x, 19.92, z), (3.5, .1, 4.1), mat('#fffdf8', .4), .05); B((x, 19.86, z), (3.0, .06, 3.6), mat('#a9dcff', .2, emis=.9), 0)
    [S((x + dx, 19.8, z - 1.75 + h * .3), (w, .02, h), mat('#8fd49a', .8, emis=.35)) for dx, w, h in ((-.8, .7, .8), (.5, 1.0, .6))]
    B((x, 19.78, z), (.12, .08, 3.6), mat('#fffdf8', .4), .01); B((x, 19.78, z + .3), (3.0, .08, .12), mat('#fffdf8', .4), .01); B((x, 19.6, z - 2.1), (3.9, .7, .16), mat('#fffdf8', .4), .03)
    for s_ in (-1, 1): rideau(x + s_ * 2.5, x + s_ * 1.35, 19.45, 1.4, 7.0, mat('#7fb8c9', .8), 5, .09)
    # étagères et livres
    R = random.Random(9); bois = mat('#b98352', .5)
    for z in (3.3, 5.1):
        B((7.2, 19.6, z), (4.2, .8, .13), bois, .02); x = 5.4
        while x < 8.0:
            w = R.uniform(.14, .27); h = R.uniform(.75, 1.15); B((x + w / 2, 19.6, z + .07 + h / 2), (w * .94, .6, h), mat(R.choice(('#e07a5f', '#5f8fc9', '#81b29a', '#f2cc6b', '#a78bc9', '#e9e1d3')), .6), .02); x += w
        S((8.7, 19.6, z + .42), .36, mat(R.choice(('#f2a65a', '#8fc9b0')), .3))
    # cadres, fauteuil et plante
    for x, z, c in ((1.9, 5.7, '#f4b9a0'), (3.7, 5.2, '#a9cbe8')): B((x, 19.9, z), (1.3, .1, 1.6), bois, .02); B((x, 19.84, z), (1.05, .04, 1.35), mat('#fffaf0', .6), 0); S((x, 19.8, z), (.32, .02, .32), mat(c, .6))
    Cy((9.3, 18.4, .55), .5, 1.1, mat('#e8dfd2', .5), r2=.62); [S((9.3 + .8 * math.sin(a) * k, 18.3 + .2 * math.cos(3 * a), 1.9 + 1.0 * math.cos(a) * k), (.2, .08, .75), mat('#4f9a5f', .5), rot=(0, a, 0)) for a, k in [(-1.2 + i * .4, .9 + .15 * (i % 2)) for i in range(7)]]
    lampe((-8, 6, 9), 900, 5, '#fff0d8', (2, 18, 1)); lampe((8, 2, 8), 420, 5, '#ffe6d8', (0, 18, 3))

def scene_():
    s = scene('scene', .64, .25); parquet(('#8a5230', '#7f4a2a', '#945a36'), 18, 12, .7); m = relief(mat('#b3142c', .75, sss=.02), 40, .05)
    rideau(-12, 12, 18, 0, 11, relief(mat('#8c0f24', .8), 40, .05), 26, .28)
    for k in (-1, 1): rideau(k * 11.5, k * 4.6, 15, 0, 11, m, 9, .38, .34); Tu([(k * 7.4, 14.4, 4.25), (k * 8.0, 14.3, 4.0), (k * 9.6, 14.4, 4.5)], .13, mat('#e8b03a', .3, .8))
    # lambrequin en festons
    for i in range(7):
        x = -9 + i * 3; S((x, 14.3, 8.0), (1.62, .35, 1.25), m); Tu([(x + 1.55 * math.sin(a), 13.95, 8.0 - 1.22 * math.cos(a)) for a in [-1.2 + j * .3 for j in range(9)]], .07, mat('#e8b03a', .3, .8))
    B((0, .0, 0), (.01, .01, .01), m, 0)
    lampe((0, 5, 12), 1500, 2.2, '#ffe9c4', (0, 13, 0)); lampe((-8, 4, 8), 700, 3, '#ffd0a8', (-3, 17, 3)); lampe((8, 4, 8), 700, 3, '#ffd0a8', (3, 17, 3))

def stade():
    scene('stade', .66, .8); R = random.Random(2); vs = [relief(mat(c, .9), 3, .3) for c in ('#4fae48', '#5fc055')]
    for i in range(16): B((-60 + i * 8, 40, -.05), (8.02, 90, .1), vs[i % 2], 0)
    herbe(relief(mat('#58b84c', .7), .5, 0, '#7fd468'), lambda x, y: 0, 14000, 2.6, 16, .07)
    bl = mat('#ffffff', .8); B((0, 17, .012), (120, .16, .02), bl, 0); B((0, 52, .012), (120, .3, .02), bl, 0); To((0, 30, .0), 7, .1, bl, (0, 0, 0))
    # but
    [Cy((x, 52, 2.1), .13, 4.2, bl) for x in (-5.5, 5.5)]; B((0, 52, 4.2), (11.2, .26, .26), bl, 0); paves([(-5.5 + i * .5, 53.5, 2.05, .04, 4.1) for i in range(23)] + [(0, 53.5, .3 + j * .5, 11, .04) for j in range(8)], mat('#ffffff', .8))
    # tribunes et public
    br = mat('#c8d3e4', .8); P = [[] for _ in range(6)]
    for j in range(13):
        y, z = 66 + j * 1.5, 1.6 + j * .95; B((0, y, z), (150, 1.5, .95), br, 0)
        for i in range(210):
            if R.random() < .86: P[R.randrange(6)].append((-52 + i * .5 + R.uniform(-.1, .1), y - .8, z + .85, .32, .62))
    for q, c in zip(P, ('#ff5a5a', '#ffd23f', '#3b82f6', '#ffffff', '#ff9a3c', '#6fd08a')): paves(q, mat(c, .8))
    paves([(0, 65, .8, 150, 1.7)], mat('#2f5fd0', .6)); paves([(-48 + i * 12, 64.9, .8, 7, .8) for i in range(9)], mat('#dfe9ff', .6))
    B((0, 90, 17.5), (150, 14, .7), mat('#eef3fb', .6), 0)
    for x in (-33, 33): Cy((x, 63, 11), .4, 22, mat('#aab6c8', .4)); B((x, 62.5, 22.5), (7, .6, 3.2), mat('#dfe6f0', .4), .1); [S((x - 2.4 + i * 1.6, 62, 21.8 + j * 1.4), .5, mat('#fffbe0', emis=1.4)) for i in range(4) for j in range(2)]
    soleil((.9, .6, 0), 2.2, '#fff2d8', .05)

def ville():
    scene('ville', .74, .75); R = random.Random(12)
    for y, n, h0, h1, cs, br in ((150, 26, 22, 52, ('#a9c4e6', '#b9cfea', '#9db9de'), .8), (95, 17, 12, 30, ('#9fb8dc', '#c9b5cf', '#e0c3ae'), .55), (58, 13, 6, 15, ('#e8a988', '#f0cf9a', '#8fb4d9', '#d98f86', '#a8c9b4'), .25)):
        l = y * .62; pas = 2 * l / n; F_ = []
        for i in range(n):
            x = -l + (i + .5) * pas; w = pas * R.uniform(.86, 1.0); h = R.uniform(h0, h1); c = R.choice(cs)
            if y < 90 and abs(x) < 9: h = h0
            m = brume(mat(c, .8), '#e2effb', 20, 210, .85); B((x, y + 5, h / 2), (w, 10, h), m, 0); B((x, y + 5, h + .15), (w * 1.05, 10.4, .3 + h * .015), m, 0); u = y / 58; cx = max(2, int(w / (1.35 * u))); cz = int((h - 2 * u) / (1.7 * u))
            F_ += [(x + (a - (cx - 1) / 2) * w / cx, y - .06, 2.6 * u + b * 1.7 * u, .62 * u, .95 * u) for a in range(cx) for b in range(cz) if 2.6 * u + b * 1.7 * u < h - .8 * u]
        paves(F_, brume(mat('#4f7096' if y < 90 else '#7f9fc4', .15, vernis=.5), '#e2effb', 20, 210, .85))
    # rue, trottoir, arbres et lampadaires
    B((0, 24, -.06), (160, 60, .1), relief(mat('#7f8798', .9), 3, .2), 0); B((0, 52, .1), (160, 11, .34), mat('#d9d6d0', .8), 0); B((0, 3.4, .02), (60, 3.2, .12), mat('#dedad3', .8), 0)
    [B((-40 + i * 5, 22, .0), (2.6, .5, .02), mat('#ffffff', .8), 0) for i in range(17)]
    for i, x in enumerate((-26, -19, -12.5, 12.5, 19, 26)): Cy((x, 48, 1.5), .22, 3, mat('#8a6548', .9)); [S((x + dx, 48, 4 + dz), r, relief(mat('#5fae5a', .8), 1, .5, '#86cc6e')) for dx, dz, r in ((0, .5, 1.6), (-1.0, -.2, 1.15), (1.0, -.1, 1.2))]
    for x in (-9, 9): Cy((x, 47, 3), .1, 6, mat('#4a5468', .4)); S((x, 47, 6.1), .4, mat('#fff3c8', emis=.8))
    soleil((.85, -.7, 0), 2.3, '#fff0d6', .05)

if __name__ == '__main__':
    import traceback
    a = arguments(); a[0] = os.path.abspath(a[0]); os.makedirs(a[0], exist_ok=True)
    for n in a[1:] or list(CIEL):
        try: globals()[{'scene': 'scene_'}.get(n, n)]()
        except Exception: traceback.print_exc(); print('ECHEC', n); continue
        bpy.context.scene.render.filepath = os.path.join(a[0], n + '.webp'); bpy.ops.render.render(write_still=True); print('RENDU', n, flush=True)
