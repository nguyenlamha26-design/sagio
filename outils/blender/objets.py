# SAGIO — objets 3D (vignettes à fond transparent). blender -b -P objets.py -- <dossier de sortie> [noms…]
# Repère : X vers la droite, Z vers le haut, la caméra regarde vers +Y. Même orientation que l'emoji remplacé.
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from commun import *
pi = math.pi
NOIR, BLANC = '#1c1c28', '#ffffff'

def cercle(n, r, d=0, cx=0, cz=0): return [(cx + r * math.cos(d + 2 * pi * i / n), cz + r * math.sin(d + 2 * pi * i / n)) for i in range(n)]
def etoile(n, a, b, d=pi / 2): return [((a if i % 2 == 0 else b) * math.cos(d + pi * i / n), (a if i % 2 == 0 else b) * math.sin(d + pi * i / n)) for i in range(2 * n)]
def oeil(x, z, r, y=-.9):
    S((x, y, z), r, mat(BLANC, .2)); S((x - r * .15, y - r * .7, z), r * .6, mat(NOIR, .1)); S((x - r * .35, y - r * 1.2, z + r * .25), r * .2, mat(BLANC, .1, emis=.6))
def oeilnoir(x, z, r, y=-.9): S((x, y, z), r, mat(NOIR, .08)); S((x - r * .3, y - r * .8, z + r * .35), r * .28, mat(BLANC, .1, emis=.7))
def contour(o, p=.3): return o

def soleil_():
    m = mat('#ffb41f', .4, emis=.25)
    for i in range(12):
        a = i * pi / 6; Cy((1.32 * math.cos(a), .1, 1.32 * math.sin(a)), .24, .6 if i % 2 else .8, m, (0, pi / 2 - a, 0), .03, .05)
    S((0, 0, 0), 1, relief(mat('#ffd02e', .35, emis=.35, sss=.2), 2.5, .15, '#ffb41f'))
def goutte(m=None, p=(0, 0, 0), k=1):
    pf = [(0, 1.55), (.12, 1.2), (.34, .75), (.62, .25), (.8, -.2), (.82, -.5), (.68, -.85), (.4, -1.1), (0, -1.2)]
    v, f = [], []; n = 48
    for (r, z) in pf:
        for i in range(n): v.append((r * math.cos(2 * pi * i / n), r * math.sin(2 * pi * i / n), z))
    for j in range(len(pf) - 1):
        for i in range(n): f.append((j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))
    me = bpy.data.meshes.new('g'); me.from_pydata(v, [], f); me.materials.append(m or mat('#2f9bf0', .08, sss=.1, vernis=1)); me.shade_smooth()
    o = bpy.data.objects.new('g', me); bpy.context.collection.objects.link(o); o.modifiers.new('s', 'SUBSURF').render_levels = 2; o.location = p; o.scale = (k, k, k); return o
def eau():
    goutte(); S((-.32, -.68, -.15), (.1, .06, .24), mat(BLANC, .1, emis=.8), rot=(0, .3, 0))
CONT = [  # contours grossiers des continents (longitude, latitude)
    [(-165, 65), (-125, 70), (-85, 72), (-60, 55), (-55, 48), (-70, 42), (-80, 28), (-97, 25), (-95, 17), (-83, 9), (-105, 20), (-118, 33), (-125, 48), (-150, 60)],
    [(-80, 8), (-60, 10), (-35, -7), (-40, -22), (-58, -38), (-68, -54), (-74, -45), (-70, -18), (-81, -5)],
    [(-17, 15), (-10, 32), (10, 37), (32, 31), (43, 12), (51, 11), (40, -15), (32, -28), (18, -34), (12, -15), (9, 4), (-8, 5)],
    [(-10, 37), (-9, 44), (0, 49), (8, 55), (5, 61), (25, 71), (60, 70), (100, 77), (140, 73), (178, 67), (160, 60), (140, 52), (122, 38), (121, 28), (108, 18), (105, 9), (98, 16), (90, 22), (80, 8), (72, 20), (58, 25), (56, 18), (44, 12), (35, 30), (28, 37), (15, 40), (5, 43)],
    [(114, -22), (130, -12), (142, -11), (153, -27), (147, -38), (130, -32), (115, -34)], [(-50, 60), (-22, 70), (-20, 81), (-60, 81), (-55, 70)], [(-180, -72), (180, -72), (180, -90), (-180, -90)]]
def dedans(x, y, P):
    k = False
    for i in range(len(P)):
        (a, b), (c, d) = P[i], P[i - 1]
        if (b > y) != (d > y) and x < (c - a) * (y - b) / (d - b) + a: k = not k
    return k
MONDE = []
def terre():
    from mathutils import noise
    global MONDE
    n, W = 0, 720; Hh = 360; im = bpy.data.images.new('monde', W, Hh); px = MONDE; mer_, ter, sab, gl = lin('#1f78d6'), lin('#58b84a'), lin('#d9c077'), lin('#ffffff')
    for j in range(0 if px else Hh):
        la = -90 + 180 * (j + .5) / Hh
        for i in range(W):
            lo = -180 + 360 * (i + .5) / W; q = Vector((lo / 9, la / 9, 0)); lx, ly = lo + 5 * noise.noise(q), la + 4 * noise.noise(q + Vector((9, 4, 2)))
            t = any(dedans(lx, ly, P) for P in CONT); c = mer_
            if t: c = sab if (abs(la - 22) < 9 and -17 < lo < 60) or (la < -18 and la > -30 and 118 < lo < 142) else ter
            if la > 74 or la < -70: c = gl
            # teintes enregistrées en sRGB
            px += [(1.055 * v ** (1 / 2.4) - .055) if v > .0031 else v * 12.92 for v in c[:3]] + [1]
    MONDE = px; im.pixels = px; m = mat('#ffffff', .35, vernis=.3); t = m.node_tree; x = t.nodes.new('ShaderNodeTexImage'); x.image = im; t.links.new(x.outputs[0], t.nodes['Principled BSDF'].inputs['Base Color'])
    o = S((0, 0, 0), 1.3, m, 96); o['tourne'] = 1; o.rotation_euler = (0, 0, -.35)
PHASE = 0
def feu():
    for k, c, y, e in ((1, '#ff5a1f', 0, .5), (.68, '#ffa51f', -.35, .7), (.38, '#ffe45c', -.65, 1)):
        P = [(0, -1.2), (-.75, -.95), (-1, -.3), (-.75, .35), (-.55, 0), (-.35, .8), (.1, 1.6), (.3, .85), (.55, .35), (.7, .7), (1, -.1), (.8, -.9)]
        P = [(x + .13 * (z + 1.2) / 2 * math.sin(2.4 * z - PHASE + y * 3), z + (.1 * (z + 1.2) / 2 * math.sin(PHASE + x * 4 + y * 5) if z > .3 else 0)) for x, z in P]
        Ex([(x * k, (z + 1.2) * k - 1.2) for x, z in P], .1, mat(c, .35, emis=e, sss=.2), y, .22 * k, True)
def poisson(c='#4aa3e8', c2='#bfe3ff', rayures=None):
    m = mat(c, .25, vernis=.6); n = mat(c2, .4); S((0, 0, 0), (1.15, .5, .72), m); S((-.05, -.03, -.22), (1.0, .5, .52), n)
    Ex([(.95, 0), (1.75, .7), (1.55, 0), (1.75, -.7)], .05, m, 0, .08); Ex([(-.2, .6), (.3, 1.05), (.65, .4)], .04, m, 0, .07); Ex([(.0, -.1), (.55, -.42), (.5, .1)], .02, m, -.55, .05)
    if rayures:
        for x, w in ((-.42, .1), (.2, .12), (.82, .07)): S((x, 0, 0), (w, .52 * math.sqrt(1 - (x / 1.2) ** 2) + .03, .74 * math.sqrt(1 - (x / 1.17) ** 2) + .02), mat(rayures, .35))
    oeil(-.72, .16, .15, -.38)
def clown(): poisson('#ff8a1f', '#ff9d3d', '#ffffff')
def tronc(h=1.2, r=.2, z=-1.4, c='#8a5a34'): Cy((0, 0, z + h / 2), r * 1.25, h, relief(mat(c, .9), 8, .4), r2=r * .8)
def arbre():
    tronc(1.3, .2); m = relief(mat('#4fae48', .7), 5, .6, '#7fd05c'); R = random.Random(2)
    Me([(0, 0, .45, .95), (-.65, 0, .15, .65), (.65, 0, .15, .65), (-.35, -.2, .95, .6), (.4, -.1, .95, .6), (0, -.45, .2, .6)], m)
def sapin():
    tronc(.6, .17, -1.5); m = relief(mat('#2f8f4e', .7), 7, .5, '#4bb068')
    for i in range(4): Cy((0, 0, -.75 + i * .52), 1.02 - i * .2, .85, m, r2=.05, biseau=.06)
def palmier():
    Tu([(.25, 0, -1.5), (.1, 0, -.6), (-.05, 0, .2), (0, 0, .75)], .15, relief(mat('#a9763f', .9), 9, .5), [1.3, 1, .9, .8]); m = mat('#3fa64e', .5)
    for i in range(9):
        a = i * 2 * pi / 9; q = [(math.cos(a) * r, math.sin(a) * r, .8 + z) for r, z in ((0, 0), (.45, .3), (.9, .2), (1.3, -.3))]; o = Tu(q, .15, m, [.5, 1, .9, .1]); o.scale = (1, 1, 1)
    for a in (0, 2, 4): S((.17 * math.cos(a), -.2, .66 + .1 * math.sin(a)), .14, mat('#6b4022', .6))
def oiseau():
    m = mat('#4b9be8', .45); Me([(.1, 0, -.1, .85), (-.4, 0, .45, .62)], m, .05); S((-.05, -.35, -.35), (.55, .5, .55), mat('#e8f4ff', .5)); Ex([(.7, .1), (1.65, .35), (1.5, -.05), (.7, -.35)], .06, m, 0, .06)
    Cy((-1.05, -.1, .45), .16, .42, mat('#ffa726', .4), (0, -pi / 2, 0), .01); o = S((.3, -.72, -.05), (.55, .12, .33), mat('#2f78c4', .5), rot=(0, .35, 0)); oeilnoir(-.58, .6, .1, -.52)
    for x in (-.05, .3): Tu([(x, -.1, -.85), (x, -.1, -1.25), (x - .2, -.2, -1.28)], .04, mat('#ffa726', .5), doux=False)
def feuille_(m, a, L=1.4, p=(0, 0), y=0, l=.38):
    c = lambda t: max(.05, l * L * .82 * math.sin(pi * min(1, t) ** .85) ** .8) if t < 1 else 0
    P = [(c(i / 20), L * 1.08 * i / 20) for i in range(21)] + [(-c(i / 20), L * 1.08 * i / 20) for i in range(19, -1, -1)]
    return Ex(P, .01, m, y, .045, False, p, -a)
def feuille():
    m = mat('#58b947', .4, sss=.15); a = .6; d = lambda r: (-.6 + r * math.sin(a), -.13, -.8 + r * math.cos(a)); feuille_(m, a, 1.9, (-.6, -.8), 0, .45)
    n = mat('#a8e07a', .5); Tu([d(-.7), d(0), d(1), d(1.9)], .04, n, [1.5, 1, .8, .3])
    for r in (.45, .85, 1.25):
        for s in (-1, 1): q = d(r); Tu([q, (q[0] + .42 * math.sin(a + s * .8), -.12, q[2] + .42 * math.cos(a + s * .8))], .018, n, doux=False)
def herbe():
    m = mat('#4ca34a', .5); Tu([(0, 0, -1.5), (0, 0, 0), (.05, 0, 1)], .06, mat('#3d8a3f', .6)); Tu([(0, -.2, -1.4), (0, -.2, 0), (.04, -.2, .9)], .07, mat('#4f9e4a', .6))
    for i in range(4):
        for s in (-1, 1): feuille_(m, s * (1.0 - i * .12), 1.05 - i * .13, (0, -1.0 + i * .52), -.05 * i, .3)
    feuille_(m, 0, .8, (.04, .85), 0, .3)
def pousse():
    m = mat('#5cc24e', .4, sss=.1); Tu([(0, 0, -1.3), (.03, 0, -.6), (0, 0, .1)], .1, mat('#7ccf58', .5)); feuille_(m, 1.05, 1.35, (0, .02), 0, .48); feuille_(m, -1.05, 1.35, (0, .02), 0, .48)
    S((0, 0, -1.4), (.95, .7, .28), relief(mat('#7a4e2c', .95), 6, .7))
def satellite():
    a = -.6; g = []; o = [B((0, 0, 0), (.62, .62, .85), relief(mat('#e8b63a', .3, .7), 9, .35), .06)]; p = mat('#2456b8', .2, .3, vernis=1); q = mat('#cfd6e4', .3, .8)
    for s in (-1, 1):
        o += [B((s * 1.35, 0, 0), (1.35, .05, .72), q, .02), B((s * .55, 0, 0), (.4, .08, .08), q, .02)]
        for i in range(4):
            for j in range(2): o.append(B((s * (.85 + i * .335), -.035, -.17 + j * .34), (.3, .03, .3), p, .01))
    o += [Cy((0, 0, -.6), .1, .35, q), Cy((0, 0, -.85), .12, .3, q, (0, 0, 0), .45)]; tourner(o, a)
def tourner(obs, a, ax='Y'):
    e = bpy.data.objects.new('v', None); bpy.context.collection.objects.link(e)
    for o in obs: o.parent = e
    e.rotation_euler = (0, a, 0) if ax == 'Y' else (a, 0, 0) if ax == 'X' else (0, 0, a); return e
def etoile_(): Ex(etoile(5, 1.4, .68), .12, mat('#ffcb2e', .25, emis=.12, vernis=.8), 0, .22)
def avion():
    m, b = mat('#f4f7fc', .25, vernis=.6), mat('#3b82d6', .3); o = [S((0, 0, 0), (1.55, .24, .26), m)]
    o += [Ex([(.35, .1), (-.35, 1.45), (-.65, 1.45), (-.3, .1)], .03, m, 0, .04), Ex([(.35, -.1), (-.35, -1.45), (-.65, -1.45), (-.3, -.1)], .03, m, 0, .04), Ex([(-1.1, .05), (-1.45, .55), (-1.65, .55), (-1.5, .05)], .03, b, 0, .03), Ex([(-1.1, -.05), (-1.45, -.55), (-1.65, -.55), (-1.5, -.05)], .03, b, 0, .03)]
    o += [S((1.12, -.13, 0), (.2, .14, .17), mat('#22395c', .1))]
    for s in (-1, 1): o.append(Cy((.12, -.15, s * .65), .1, .42, b, (0, pi / 2, 0)))
    tourner(o, -pi / 4)
def nuage_(c='#ffffff', dz=0): return Me([(0, 0, .15 + dz, .8), (-.75, 0, -.12 + dz, .55), (.8, 0, -.1 + dz, .58), (.35, -.1, .5 + dz, .55), (-.4, -.1, .42 + dz, .5), (0, -.2, -.25 + dz, .6)], mat(c, .8, sss=.1))
def nuage(): nuage_()
def pluie():
    nuage_('#dfe8f4', .45)
    for x, z in ((-.7, -.75), (0, -.95), (.7, -.75)): goutte(None, (x, -.2, z), .24)
def orage():
    nuage_('#7f8ba6', .45); Ex([(.15, -.1), (-.35, -.95), (.0, -.9), (-.2, -1.65), (.5, -.65), (.12, -.7), (.42, -.1)], .04, mat('#ffd02e', .3, emis=.7), -.5, .05)
    for x in (-.85, .85): goutte(None, (x, -.2, -.75), .2)
def eclair(): Ex([(.35, 1.5), (-.8, -.15), (-.1, -.1), (-.45, -1.5), (.8, .3), (.1, .25), (.75, 1.5)], .1, mat('#ffcb2e', .25, emis=.3, vernis=.6), 0, .1)
def voiture():
    m = mat('#e8433c', .2, vernis=1); v = mat('#23364f', .08); n = mat('#23232b', .7); g = mat('#cfd5de', .25, .8)
    Ex([(-1.6, -.45), (-1.6, .02), (-1.35, .2), (-.85, .28), (-.45, .85), (.6, .85), (1.1, .28), (1.55, .2), (1.6, -.45)], .5, m, 0, .12); 
    for q in ([(-.65, .28), (-.35, .7), (.02, .7), (.02, .28)], [(.14, .28), (.14, .7), (.52, .7), (.85, .28)]): Ex(q, .02, v, -.63, .02)
    for x in (-.95, .95): Cy((x, -.5, -.5), .36, .3, n, (pi / 2, 0, 0), biseau=.06); Cy((x, -.68, -.5), .2, .06, g, (pi / 2, 0, 0))
    S((-1.6, -.42, .0), (.08, .16, .1), mat('#fff3b0', .2, emis=1)); S((1.62, -.42, .0), (.06, .14, .09), mat('#ff5a4a', .2, emis=.5))
def maison():
    B((0, 0, -.55), (1.8, 1.4, 1.5), mat('#fbeccd', .7), .04); Ex([(-1.3, .15), (0, 1.35), (1.3, .15)], .75, relief(mat('#d9573f', .6), 9, .3), 0, .06); B((-.38, -.72, -.85), (.5, .1, .9), mat('#8a5a34', .6), .03); S((-.22, -.8, -.85), .045, mat('#f2c94c', .2, .8))
    B((.45, -.72, -.45), (.58, .06, .58), mat(BLANC, .5), .02); B((.45, -.76, -.45), (.46, .04, .46), mat('#7fd0f5', .1, emis=.15), .01); B((.45, -.79, -.45), (.05, .03, .46), mat(BLANC, .5), 0); B((.45, -.79, -.45), (.46, .03, .05), mat(BLANC, .5), 0); B((.75, .2, 1.05), (.3, .3, .8), mat('#a8553f', .8), .03)
def glacon():
    o = [B((0, 0, 0), (1.7, 1.7, 1.7), mat('#a5ddff', .12, sss=.35, vernis=1), .22)]; e = tourner(o, .7, 'Z'); e.rotation_euler = (.35, 0, .7)
    for p, r in (((-.5, -1.12, .3), .1), ((.45, -1.05, -.2), .07), ((-.3, -1.2, -.35), .06)): S(p, r, mat(BLANC, .2, emis=.4))
def voilier():
    m = mat('#b06a35', .5); Ex([(-1.4, -.75), (1.4, -.75), (.95, -1.4), (-.95, -1.4)], .3, m, 0, .08); B((0, 0, -.72), (2.7, .72, .1), mat('#e2a35f', .5), .03); Cy((.05, 0, .4), .055, 2.3, mat('#7a4a26', .6))
    Ex([(-.08, -.45), (-.08, 1.45), (-1.25, -.45)], .02, mat('#ffffff', .6), 0, .03); Ex([(.18, -.45), (.18, 1.1), (1.05, -.45)], .02, mat('#ff6b57', .6), 0, .03)
def fourmi():
    m = mat('#5a2f22', .25, vernis=.7); S((.85, 0, 0), (.62, .45, .48), m); S((.1, 0, .02), (.32, .26, .26), m); S((-.6, 0, .12), (.42, .38, .38), m)
    for i, x in enumerate((-.12, .1, .3)):
        for s in (-1, 1): Tu([(x, -.1 * s, 0), (x + (i - 1) * .35, -.55 * s, .28), (x + (i - 1) * .6, -.85 * s, -.75)], .05, m)
    for s in (-1, 1): Tu([(-.8, -.12 * s, .4), (-1.1, -.25 * s, .85), (-1.45, -.3 * s, .75)], .04, m)
    oeilnoir(-.75, .22, .09, -.33)
def oeuf(): o = S((0, 0, 0), (1.05, 1.05, 1.35), mat('#fbe9d2', .45, sss=.2)); q = o.modifiers.new('t', 'SIMPLE_DEFORM'); q.deform_method = 'TAPER'; q.deform_axis = 'Z'; q.factor = -.28
def flocon():
    m = mat('#bfe9ff', .12, sss=.2, emis=.12, vernis=1)
    for i in range(6):
        a = i * pi / 3 + pi / 2; c, s = math.cos(a), math.sin(a); Tu([(0, 0, 0), (1.4 * c, 0, 1.4 * s)], .1, m, doux=False)
        for r, l in ((.65, .42), (1.0, .32)):
            for d in (-.9, .9): Tu([(r * c, 0, r * s), (r * c + l * math.cos(a + d), 0, r * s + l * math.sin(a + d))], .075, m, doux=False)
    Ex(cercle(6, .26), .05, m, 0, .05)
def croissant(): 
    P = [(1.3 * math.cos(a), 1.3 * math.sin(a)) for a in [pi * .32 + i * (pi * 1.36) / 22 for i in range(23)]]; Q = [(.52 + 1.02 * math.cos(a), 1.02 * math.sin(a)) for a in [pi * 1.6 - i * (pi * 1.2) / 20 for i in range(1, 20)]]
    Ex([(-x, z) for x, z in P + Q], .08, relief(mat('#ffd65a', .4, emis=.2), 3, .2), 0, .14)
def lune():
    o = S((0, 0, 0), 1.3, relief(mat('#ece4c8', .85, emis=.06), 1.3, .3, '#c5bda5'), 96); R = random.Random(5)
    for _ in range(16):
        v = Vector((R.uniform(-1, 1), R.uniform(-1, -.35), R.uniform(-1, 1))).normalized(); r = R.uniform(.08, .26); To(v * 1.285, r, r * .16, mat('#d8d0b4', .9), v.to_track_quat('Z', 'Y').to_euler()); S(v * 1.262, (r, r, .05), mat('#b5ad95', .9), 24, v.to_track_quat('Z', 'Y').to_euler())
def crabe():
    m = mat('#ef4b35', .3, vernis=.6); S((0, 0, -.1), (.95, .6, .6), m); 
    for s in (-1, 1):
        for i in range(3): Tu([(s * .7, -.1, -.3), (s * (1.15 + i * .08), -.2, -.1 - i * .25), (s * (1.3 + i * .02), -.25, -.75 - i * .12)], .08, m, [1.2, 1, .4])
        Tu([(s * .7, -.2, .15), (s * 1.15, -.3, .35), (s * 1.1, -.35, .7)], .11, m); Ex([(0, -.2), (.35, .05), (.4, .5), (.1, .3), (-.08, .62), (-.3, .3), (-.25, 0)], .08, m, -.35, .08, True, (s * 1.12, .85), 0); Tu([(s * .28, -.35, .35), (s * .3, -.4, .75)], .06, m); oeilnoir(s * .3, .85, .15, -.42)
    Tu([(-.25, -.62, -.2), (0, -.66, -.3), (.25, -.62, -.2)], .035, mat('#8e2418', .5))
def coquillage():
    m = relief(mat('#f2cfa2', .35, vernis=.5), 3, .1, '#d99a68')
    n = 60
    for i in range(n):
        q = i / n; a = q * 5.2 * pi; r = .62 * (1 - q) ** 1.1 + .04; S((-.55 + 1.9 * q + 0, .45 * (1 - q) * math.sin(a), -.35 + .95 * q * .8 + .45 * (1 - q) * math.cos(a)), r, m, 24)
    S((-.75, -.55, -.55), (.4, .25, .3), mat('#ff9f8a', .3, vernis=.6), rot=(0, .5, 0))
def fleur():
    m = mat('#ffd23f', .4, sss=.1)
    for i in range(10): a = i * pi / 5; S((.85 * math.cos(a), .02 * (i % 2), .85 * math.sin(a)), (.52, .12, .28), m, rot=(0, -a, 0))
    S((0, -.12, 0), (.46, .28, .46), relief(mat('#f08a24', .7), 14, .8))
def champignon():
    r = mat('#e23a30', .2, vernis=.8); Cy((0, 0, -.75), .42, 1.3, mat('#fff3e0', .6), r2=.3, biseau=.12); o = S((0, 0, .05), (1.35, 1.35, 1.15), r); q = o.modifiers.new('b', 'BOOLEAN'); c = B((0, 0, -1.05), (4, 4, 2), r, 0); c.hide_render = True; q.object = c; q.operation = 'DIFFERENCE'; Cy((0, 0, -.03), 1.24, .12, mat('#f6dcc0', .7), biseau=.05)
    for v, k in (((-.55, -.8, .55), .22), ((.35, -.95, .35), .17), ((.1, -.55, 1.0), .2), ((.85, -.5, .5), .16), ((-.98, -.4, .22), .13)): w = Vector(v).normalized(); S((w.x * 1.35, w.y * 1.35, .05 + w.z * 1.15), (k, k, .05), mat(BLANC, .4), 24, w.to_track_quat('Z', 'Y').to_euler())
def volcan():
    m = relief(mat('#7a5648', .95), 4, .9, '#5c4038'); Cy((0, 0, -.55), 1.6, 1.8, m, r2=.48, biseau=.05); l = mat('#ff5a1f', .3, emis=1.6); Cy((0, 0, .36), .42, .1, l)
    for q in ([(-.1, -.5, .38), (-.25, -.85, -.1), (-.2, -1.2, -.7)], [(.25, -.45, .38), (.5, -.75, 0), (.55, -.95, -.4)]): Tu(q, .12, l, [1.2, 1, .7])
    Me([(0, 0, .95, .34), (-.3, 0, 1.25, .34), (.3, 0, 1.3, .36), (0, 0, 1.55, .36)], mat('#b9b3b8', .9), .05)
    for p in ((-.6, -.3, .8), (.65, -.3, .75), (.15, -.4, .7)): S(p, .1, l)
def explosion(): Ex(etoile(9, 1.55, .85, .2), .1, mat('#ff5a26', .35, emis=.35), .2, .08); Ex(etoile(9, 1.12, .62, .35), .1, mat('#ffb021', .35, emis=.5), -.1, .07); Ex(etoile(8, .65, .38, .1), .08, mat('#fff0a0', .3, emis=.9), -.35, .05)
def coeur():
    v, f = [], []; n, k = 96, 18; C = [(16 * math.sin(a) ** 3 / 13, (13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)) / 13 + .1) for a in [2 * pi * i / n for i in range(n)]]
    for j in range(k + 1):
        q = -pi / 2 + pi * j / k; e = math.cos(q) ** .7 if 0 < j < k else 0; v += [(x * e, .55 * math.sin(q), z * e) for x, z in C]
    for j in range(k):
        for i in range(n): f.append((j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))
    me = bpy.data.meshes.new('c'); me.from_pydata(v, [], f); me.shade_smooth(); me.materials.append(mat('#ee2f45', .15, vernis=1)); q = bpy.data.objects.new('c', me); bpy.context.collection.objects.link(q); q.modifiers.new('s', 'SUBSURF').render_levels = 1
def ampoule():
    S((0, 0, .4), 1, mat('#ffe27a', .1, emis=.55, vernis=1)); Cy((0, 0, -.6), .72, .6, mat('#ffe27a', .1, emis=.5), (pi, 0, 0), .45); g = mat('#aab2bf', .3, .8)
    for i in range(3): To((0, 0, -.95 - i * .17), .4, .09, g)
    Cy((0, 0, -1.15), .38, .55, g); S((0, 0, -1.48), .2, mat('#3a3f4a', .5)); Tu([(-.25, -.9, -.2), (-.3, -.93, .45), (-.1, -.96, .25), (.1, -.96, .5), (.3, -.93, .25), (.25, -.9, -.2)], .035, mat('#ff9a1f', .4, emis=1.2))
def crevette():
    m = mat('#ff9270', .3, vernis=.5, sss=.2); P = []
    for i in range(9): a = .5 + i * .48; r = .5 - i * .035; x, z = .95 * math.cos(a) * -1, .95 * math.sin(a); S((x, 0, z), (r, r * .8, r), m if i % 2 else mat('#ffb59a', .3, vernis=.5))
    Ex([(0, 0), (.45, .4), (.55, 0), (.4, -.4)], .03, m, 0, .06, False, (.72, -.95), .4); oeilnoir(-1.1, .55, .1, -.38)
    for d in (0, .3): Tu([(-1.1, -.2, .35), (-1.5, -.2, .9 + d), (-.9, -.2, 1.5 + d * .3)], .03, m)
    for i in range(4): a = 1.6 + i * .5; Tu([(-.6 * math.cos(a), -.1, .6 * math.sin(a)), (-.25 * math.cos(a), -.2, .25 * math.sin(a))], .05, m)
def abeille():
    j, n = mat('#ffc928', .4), mat('#2b2430', .4); S((.2, 0, -.1), (1.0, .68, .7), j)
    for x in (.05, .5, .9): S((x, 0, -.1), (.1, .7 * math.sqrt(max(0, 1 - ((x - .2) / 1.0) ** 2)) + .02, .72 * math.sqrt(max(0, 1 - ((x - .2) / 1.0) ** 2)) + .02), n)
    S((-.85, -.05, .02), .5, n); oeil(-1.0, .12, .15, -.45); w = mat('#e3f4ff', .1, alpha=.75, vernis=1); S((.05, -.2, .95), (.34, .07, .62), w, rot=(0, -.3, 0)); S((.55, .1, .85), (.3, .07, .55), w, rot=(0, .35, 0)); Cy((1.25, 0, -.1), .09, .3, n, (0, pi / 2, 0), .005)
    for d in (0, .25): Tu([(-.95 + d, -.1, .4), (-1.15 + d, -.15, .75), (-1.35 + d, -.15, .8)], .035, n)
def vaguelette():
    m = mat('#2a86dc', .08, vernis=1); Ex([(-1.5, -1), (1.5, -1), (1.5, -.5), (1.0, -.6), (.6, -.25), (.55, .2), (.8, .55), (.35, .75), (-.25, .6), (-.8, .05), (-1.15, -.45), (-1.5, -.65)][::-1], .3, m, 0, .12, True)
    for p, r in (((.75, -.5, .62), .2), ((.45, -.5, .78), .22), ((.1, -.5, .78), .19), ((-.25, -.5, .62), .16), ((.92, -.5, .42), .13), ((-.55, -.45, .36), .12)): S(p, r, mat(BLANC, .5, sss=.2))
def corail():
    m = relief(mat('#ff6f61', .6, sss=.1), 10, .3)
    def br(p, a, l, r, n):
        q = (p[0] + l * math.sin(a), p[1] + (n % 2) * .08, p[2] + l * math.cos(a)); Tu([p, ((p[0] + q[0]) / 2 + .04, p[1], (p[2] + q[2]) / 2), q], r, m, [1, .9, .8])
        if n:
            for d in ((-.55, .5) if n != 2 else (-.75, 0, .7)): br(q, a + d, l * .78, r * .8, n - 1)
        else: S(q, r * .95, m, 16)
    br((0, 0, -1.4), 0, .75, .19, 3)
def thermometre():
    v = mat('#f3f7ff', .15, vernis=1); r = mat('#ee3338', .2, emis=.15); Cy((0, .1, .3), .34, 2.2, v, biseau=.3); S((0, .05, -.95), .56, v); S((0, -.25, -.95), .42, r); Cy((0, -.28, -.1), .11, 1.4, r)
    for i in range(5): B((.2, -.24, -.2 + i * .28), (.18, .04, .045), mat('#5a6478', .5), 0)
def diamant():
    n = 8; H = [(0, 0, -1.25)] + [(1.3 * math.cos(2 * pi * i / n), 1.3 * math.sin(2 * pi * i / n), .3) for i in range(n)] + [(.78 * math.cos(2 * pi * (i + .5) / n), .78 * math.sin(2 * pi * (i + .5) / n), .85) for i in range(n)]
    f = []
    for i in range(n): j = (i + 1) % n; f += [(0, j + 1, i + 1), (i + 1, j + 1, n + 1 + i), (j + 1, n + 1 + j, n + 1 + i)]
    f.append(tuple(n + 1 + i for i in range(n))); me = bpy.data.meshes.new('d'); me.from_pydata(H, [], f)
    for c in ('#4fc3ff', '#8fdcff', '#2f9fee', '#c4efff', '#69d0ff'): me.materials.append(mat(c, .08, .15, emis=.12, vernis=1))
    for i, p in enumerate(me.polygons): p.material_index = (i * 7 + i // 3) % 5
    o = bpy.data.objects.new('d', me); o.rotation_euler = (0, 0, .2); bpy.context.collection.objects.link(o)
def comete():
    f = mat('#ff9a2e', .4, emis=.8, alpha=.9); Ex([(-.95, -.35), (-.35, -.95), (1.5, 1.5)], .05, f, .2, .1); Ex([(-.8, -.45), (-.45, -.8), (.9, .9)], .05, mat('#ffe065', .3, emis=1.1), -.1, .08); S((-.6, -.2, -.6), .68, relief(mat('#8d6a58', .95), 3, .9, '#6a4c40'))
def montagne(neige=True):
    from mathutils import noise
    v, f = [], []; n = 90
    for j in range(n + 1):
        for i in range(n + 1):
            x, y = -1.7 + 3.4 * i / n, -1.3 + 2.6 * j / n; z = max(1.5 - 1.35 * math.hypot(x + .25, y * 1.1), .85 - 1.2 * math.hypot(x - .85, y * 1.1), 0); z += .28 * noise.ridged_multi_fractal(Vector((x * 1.3, y * 1.3, 4)), 1, 2, 5, 1, 2) * min(1, z * 1.5) - .1; v.append((x, y, z * 1.35 - 1.1))
    for j in range(n):
        for i in range(n):
            a = j * (n + 1) + i
            if max(v[a][2], v[a + n + 2][2]) > -1.2: f.append((a, a + 1, a + n + 2, a + n + 1))
    me = bpy.data.meshes.new('m'); me.from_pydata(v, [], f); me.materials.append(relief(mat('#80766f' if neige else '#7d8a5c', .95), 5, .5)); me.materials.append(mat('#ffffff', .7, sss=.1))
    if neige:
        for p in me.polygons:
            if sum(v[k][2] for k in p.vertices) / 4 > .15 + .25 * noise.noise(Vector((p.center.x * 4, p.center.y * 4, 0))): p.material_index = 1
    me.shade_smooth(); bpy.context.collection.objects.link(bpy.data.objects.new('m', me))
def mont(): montagne(False)
def paquebot():
    b, c = mat('#2f5fae', .4), mat(BLANC, .4); Ex([(-1.55, -.35), (1.5, -.35), (1.2, -1.1), (-1.15, -1.1)], .35, b, 0, .07); B((.1, 0, -.12), (2.2, .75, .4), c, .05); B((.2, 0, .28), (1.6, .6, .4), c, .05)
    for x in (-.15, .55): Cy((x, 0, .8), .2, .75, mat('#e8433c', .4)); Cy((x, 0, 1.12), .21, .16, mat('#23232b', .5))
    for i in range(6): Cy((-.75 + i * .34, -.39, -.12), .075, .04, mat('#7fd0f5', .1), (pi / 2, 0, 0))
def manchot():
    n, b = mat('#26304a', .4), mat(BLANC, .5); Me([(0, 0, -.35, .95, (.8, .7, 1.05)), (0, 0, .75, .7)], n, .05); S((0, -.42, -.45), (.62, .5, .85), b); 
    for s in (-1, 1): S((s * .24, -.52, .8), (.26, .2, .3), b); oeilnoir(s * .22, .86, .1, -.72); S((s * .95, -.05, -.35), (.16, .3, .7), n, rot=(0, s * -.3, 0)); S((s * .35, -.4, -1.4), (.32, .45, .12), mat('#ffa726', .4))
    Cy((0, -.85, .62), .15, .3, mat('#ffa726', .4), (pi / 2, 0, 0), .01)
def ballon():
    r = mat('#ec3b46', .12, vernis=1); S((0, 0, .45), (1, 1, 1.18), r); Cy((0, 0, -.8), .14, .2, r, r2=.03); Tu([(0, 0, -.9), (.12, 0, -1.2), (-.08, 0, -1.5), (.05, 0, -1.8)], .025, mat('#8a8f9c', .5))
def fusee():
    b, r = mat('#f1f4fa', .25, vernis=.6), mat('#ea4335', .3); o = [S((0, 0, .2), (.55, .55, 1.35), b), Cy((0, 0, -.9), .42, .3, mat('#9aa3b2', .3, .7), r2=.36)]
    o += [Cy((0, 0, 1.28), .34, .6, r, r2=.02), To((0, -.5, .45), .22, .06, mat('#9aa3b2', .3, .7), (pi / 2, 0, 0)), S((0, -.45, .45), (.2, .08, .2), mat('#4fb5ee', .08))]
    for s in (-1, 1): o.append(Ex([(s * .42, -.1), (s * 1.0, -.95), (s * .95, -1.15), (s * .35, -.8)], .05, r, 0, .05))
    o += [Cy((0, 0, -1.4), .02, .8, mat('#ffb021', .3, emis=1), r2=.3), Cy((0, -.1, -1.25), .01, .5, mat('#fff0a0', .3, emis=1.4), r2=.18)]; tourner(o, pi / 4)
def telescope():
    n, g = mat('#33507e', .3, vernis=.5), mat('#e2b64a', .25, .7); o = [Cy((0, 0, .1), .32, 1.4, n, (0, pi / 2, 0), .38), Cy((.95, 0, .1), .42, .55, n, (0, pi / 2, 0)), Cy((.72, 0, .1), .45, .1, g, (0, pi / 2, 0)), Cy((-.85, 0, .1), .2, .5, g, (0, pi / 2, 0)), Cy((1.24, 0, .1), .36, .05, mat('#a8dcff', .05), (0, pi / 2, 0))]; e = tourner(o, -.5); e.location = (0, 0, .45)
    for a in (-.75, 0, .75): Tu([(0, 0, .35), (a, -.35 + abs(a) * .6, -1.4)], .06, mat('#8a5a34', .5), doux=False)
def loupe():
    g = mat('#5b6b85', .3, .6); o = [To((0, 0, 0), .85, .12, g, (pi / 2, 0, 0)), S((0, 0, 0), (.82, .08, .82), mat('#bfe8ff', .03, alpha=.45, vernis=1)), Cy((0, 0, -1.55), .15, 1.15, mat('#c8602f', .35, vernis=.6), biseau=.08)]; e = tourner(o, -pi / 4); e.location = (-.35, 0, .35)
def feuilles():
    for c, a, p, y in (('#e8842c', .5, (-.7, -.6), 0), ('#d9502e', -.7, (.6, -.9), -.25)): feuille_(mat(c, .45), a, 1.5, p, y, .42); Tu([(p[0] - .25 * math.sin(a), y - .1, p[1] - .25 * math.cos(a)), (p[0] + 1.3 * math.sin(a), y - .1, p[1] + 1.3 * math.cos(a))], .03, mat('#8f3f1c', .5), doux=False)
def tasse():
    b = mat('#f6f8fc', .15, vernis=1); Cy((0, 0, -.45), .72, 1.15, b, (0, 0, 0), .9, .08); Cy((0, 0, .13), .8, .04, mat('#5a3018', .2)); To((1.02, 0, -.35), .34, .1, b, (pi / 2, 0, 0)); Cy((0, 0, -1.1), 1.35, .12, b, biseau=.05)
    for x in (-.35, .1, .5): Tu([(x, 0, .4), (x + .13, 0, .75), (x - .08, 0, 1.1), (x + .06, 0, 1.45)], .05, mat('#dfe6f2', .8, alpha=.8, emis=.2), [.6, 1, .8, .2])
def saturne():
    m = relief(mat('#eebf74', .5), .1, 0); t = m.node_tree; w = t.nodes.new('ShaderNodeTexWave'); w.bands_direction = 'Z'; w.inputs['Scale'].default_value = 1.1; w.inputs['Distortion'].default_value = .8; r = t.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = lin('#e0a45c'); r.color_ramp.elements[1].color = lin('#f8dda0'); c = t.nodes.new('ShaderNodeTexCoord')
    t.links.new(c.outputs['Object'], w.inputs['Vector']); t.links.new(w.outputs[0], r.inputs[0]); t.links.new(r.outputs[0], t.nodes['Principled BSDF'].inputs['Base Color']); o = [S((0, 0, 0), 1, m, 96)]
    for R, k, col in ((1.42, .1, '#d9a66a'), (1.7, .13, '#f0d5a2'), (1.95, .07, '#c99a68')): q = To((0, 0, 0), R, k, mat(col, .6)); q.scale = (1, 1, .12); o.append(q)
    e = tourner(o, -.4); e.rotation_euler = (.28, -.4, 0)
def aimant():
    r, g = mat('#e5352f', .25, vernis=.7), mat('#d5dbe5', .25, .8); a = [(.85 * math.cos(pi + i * pi / 16), 0, -.3 + .85 * math.sin(pi + i * pi / 16)) for i in range(17)]; o = [Tu(a, .34, r)]
    for s in (-1, 1): o += [Cy((s * .85, 0, .1), .34, .85, r), Cy((s * .85, 0, .75), .35, .5, g)]
    tourner(o, 0)
def seau():
    m = mat('#4f9fe0', .3, vernis=.5); Cy((0, 0, -.35), .72, 1.6, m, r2=1.0, biseau=.04); Cy((0, 0, .44), .92, .05, mat('#8fd4ff', .05)); To((0, 0, .45), 1.0, .07, m); Tu([(-1.0, 0, .45), (-.75, 0, 1.2), (0, 0, 1.5), (.75, 0, 1.2), (1.0, 0, .45)], .05, mat('#aab2bf', .3, .8))
def batterie():
    o = [Cy((0, 0, -.35), .62, 1.7, mat('#3fbf5f', .25, vernis=.8), biseau=.06), Cy((0, 0, .75), .62, .5, mat('#2b2f3a', .3, vernis=.8), biseau=.06), Cy((0, 0, 1.1), .24, .25, mat('#c9d0db', .25, .8), biseau=.05)]; Ex([(.12, .5), (-.3, -.08), (-.02, -.05), (-.14, -.5), (.3, .1), (.03, .08)], .02, mat('#fff3a0', .3, emis=.6), -.66, .02, False, (0, -.35))
def cactus():
    m = relief(mat('#4ea655', .6), 9, .3); Cy((0, 0, -.2), .42, 2.5, m, biseau=.38); 
    for s, z in ((-1, -.3), (1, .1)): Tu([(s * .3, 0, z), (s * .85, 0, z), (s * .98, 0, z + .2), (s * .98, 0, z + .85)], .22, m); S((s * .98, 0, z + .87), .22, m)
    S((0, -.1, 1.1), (.2, .2, .14), mat('#ff6fa5', .4))
    for i in range(16): a = i * 2.4; S((.43 * math.cos(a), -abs(.43 * math.sin(a)), -1.1 + i * .13), .035, mat('#fff8d8', .5), 8)
def pomme():
    r = mat('#e5302e', .15, vernis=1); Me([(-.35, 0, 0, .85), (.35, 0, 0, .85), (0, -.3, -.05, .8), (0, .3, -.05, .8), (0, 0, -.35, .75)], r, .05); Tu([(0, 0, .55), (.05, 0, .9), (.18, 0, 1.2)], .07, mat('#6b4022', .7)); feuille_(mat('#58b947', .4), 1.15, .75, (.08, .9), -.05, .45)
def bulles():
    m = mat('#bfe9ff', .03, alpha=.38, vernis=1)
    for p, r in (((-.35, 0, -.25), .85), ((.75, -.1, .55), .5), ((.65, -.2, -.85), .32)): S(p, r, m); S((p[0] - r * .4, p[1] - r * .75, p[2] + r * .42), (r * .2, r * .08, r * .13), mat(BLANC, .1, emis=.9), rot=(0, -.7, 0))
def microbe():
    m = mat('#6fce55', .3, vernis=.5, sss=.2); S((0, 0, 0), (.95, .8, .95), m)
    for i in range(12):
        a = i * pi / 6; Tu([(.85 * math.cos(a), 0, .85 * math.sin(a)), (1.35 * math.cos(a), 0, 1.35 * math.sin(a))], .06, m, doux=False); S((1.38 * math.cos(a), 0, 1.38 * math.sin(a)), .13, m, 20)
    for p, r in (((-.35, -.72, .3), .2), ((.4, -.68, -.1), .25), ((-.15, -.72, -.42), .16), ((.25, -.65, .5), .12)): S(p, (r, .1, r), mat('#3c9a3c', .4))
def antenne():
    g, w = mat('#9aa5b8', .35, .4), mat('#eef2f8', .4); o = S((0, 0, 0), (1.15, 1.15, .5), w); q = o.modifiers.new('b', 'BOOLEAN'); c = S((0, 0, .35), (1.25, 1.25, .55), w); c.hide_render = True; q.object = c; k = Cy((0, 0, .25), .035, .95, g); z = S((0, 0, .75), .12, mat('#ee4037', .3, emis=.3)); e = tourner([o, c, k, z], -.7); e.rotation_euler = (.45, -.7, 0); e.location = (.0, 0, .35)
    Cy((.15, .1, -.75), .5, 1.1, g, r2=.12)
def telephone():
    B((0, 0, 0), (1.5, .22, 2.8), mat('#23262f', .2, vernis=1), .1); B((0, -.12, 0), (1.32, .02, 2.55), mat('#3f7df0', .1, emis=.35), 0)
    cs = ['#ff5f57', '#ffbd2e', '#28c840', '#a56bff', '#ff8ac0', '#4fd1e8', '#ffffff', '#ff9d42', '#7be08a']
    for i, c in enumerate(cs): B((-.4 + (i % 3) * .4, -.16, .75 - (i // 3) * .45), (.28, .05, .28), mat(c, .3, emis=.2), .02)
    B((0, -.15, 1.17), (.35, .03, .07), mat('#111318', .3), .01)
def tourbillon():
    m = mat('#3b8df0', .2, vernis=.8)
    for k in (0, pi): Tu([((.12 + .062 * i) * math.cos(k + i * .42), 0, (.12 + .062 * i) * math.sin(k + i * .42)) for i in range(20)], .17, m, [.5 + i * .035 for i in range(16)] + [.9, .7, .45, .15])
def rocher():
    R = random.Random(4); o = S((0, 0, 0), (1.35, 1, .95), relief(mat('#8f8f96', .95), 4, .7, '#74747c'), 64); q = o.modifiers.new('d', 'DISPLACE'); t = bpy.data.textures.new('v', 'VORONOI'); t.noise_scale = 1.1; q.texture = t; q.strength = .55; q.mid_level = .4
def ordinateur():
    g = mat('#c3cad6', .3, .6); B((0, .2, .35), (2.6, .1, 1.7), g, .05); B((0, .13, .37), (2.4, .02, 1.5), mat('#2c5fd0', .1, emis=.35), 0); o = B((0, -.45, -.62), (2.9, 1.5, .1), g, .04)
    for j in range(3):
        for i in range(9): B((-1.08 + i * .27, -.75 + j * .3 + .1, -.55), (.21, .21, .05), mat('#3a404c', .5), .01)
    for i, w in enumerate((1.3, .9, 1.5)): B((-.95 + w / 2, .1, .8 - i * .32), (w, .02, .12), mat(['#7be08a', '#ffffff', '#ffd45e'][i], .3, emis=.5), 0)
def vent():
    m = mat('#eaf5ff', .5, sss=.2)
    for z, L, s in ((.55, 1.1, 1), (0, 1.35, 1), (-.55, .8, -1)): Tu([(-1.5, 0, z), (0, 0, z), (L - .3, 0, z), (L, 0, z + s * .3), (L - .3, 0, z + s * .55), (L - .55, 0, z + s * .35)], .12, m, [.3, 1, 1, 1, .9, .5])
def cerveau():
    from mathutils import noise
    o = S((0, 0, .15), 1, mat('#f28fb0', .38, sss=.25, vernis=.35), 220)
    for v in o.data.vertices:
        d = v.co.normalized(); n = noise.noise(d * 1.9 + Vector((3, 1, 7))) + .35 * noise.noise(d * 4.2); h = (.5 + .5 * math.cos(n * 21)) ** .6; r = .93 + .1 * h
        v.co = Vector((d.x * 1.3, d.y * .95, d.z * (.98 if d.z > 0 else .72))) * r
    c = S((.72, .05, -.68), (.5, .45, .34), mat('#e2749a', .5), 90)
    for v in c.data.vertices: v.co *= .95 + .06 * math.cos(v.co.z * 42)
    Tu([(.2, 0, -.5), (.3, 0, -1.35)], .19, mat('#e2749a', .5), [1.1, .8])

LISTE = {'soleil': ('☀️', soleil_), 'goutte': ('💧', eau), 'terre': ('🌍', terre), 'feu': ('🔥', feu), 'poisson': ('🐟', poisson), 'clown': ('🐠', clown), 'arbre': ('🌳', arbre), 'sapin': ('🌲', sapin), 'palmier': ('🌴', palmier),
 'oiseau': ('🐦', oiseau), 'vent': ('💨', vent), 'herbe': ('🌿', herbe), 'feuille': ('🍃', feuille), 'pousse': ('🌱', pousse), 'satellite': ('🛰️', satellite), 'etoile': ('⭐', etoile_), 'microbe': ('🦠', microbe), 'avion': ('✈️', avion), 'telephone': ('📱', telephone),
 'tourbillon': ('🌀', tourbillon), 'rocher': ('🪨', rocher), 'pluie': ('🌧️', pluie), 'voiture': ('🚗', voiture), 'nuage': ('☁️', nuage), 'glacon': ('🧊', glacon), 'maison': ('🏠', maison), 'voilier': ('⛵', voilier), 'fourmi': ('🐜', fourmi), 'oeuf': ('🥚', oeuf),
 'cerveau': ('🧠', cerveau), 'flocon': ('❄️', flocon), 'croissant': ('🌙', croissant), 'crabe': ('🦀', crabe), 'coquillage': ('🐚', coquillage), 'fleur': ('🌼', fleur), 'champignon': ('🍄', champignon), 'volcan': ('🌋', volcan), 'explosion': ('💥', explosion),
 'orage': ('⛈️', orage), 'coeur': ('❤️', coeur), 'ampoule': ('💡', ampoule), 'crevette': ('🦐', crevette), 'abeille': ('🐝', abeille), 'eclair': ('⚡', eclair), 'vague': ('🌊', vaguelette), 'corail': ('🪸', corail), 'thermometre': ('🌡️', thermometre), 'diamant': ('💎', diamant),
 'comete': ('☄️', comete), 'montagne': ('🏔️', montagne), 'mont': ('⛰️', mont), 'paquebot': ('🚢', paquebot), 'manchot': ('🐧', manchot), 'ballon': ('🎈', ballon), 'fusee': ('🚀', fusee), 'telescope': ('🔭', telescope), 'loupe': ('🔍', loupe), 'feuilles': ('🍂', feuilles),
 'tasse': ('☕', tasse), 'saturne': ('🪐', saturne), 'aimant': ('🧲', aimant), 'seau': ('🪣', seau), 'batterie': ('🔋', batterie), 'cactus': ('🌵', cactus), 'pomme': ('🍎', pomme), 'bulles': ('🫧', bulles), 'antenne': ('📡', antenne), 'ordinateur': ('💻', ordinateur), 'lune': ('🌕', lune)}

def rendre(nom, dossier, taille=128 if os.environ.get('SAGIO_ESSAI') else 256, image=0, sur=1):
    global PHASE; PHASE = 2 * pi * image / sur
    s = vider(); s.render.resolution_x = s.render.resolution_y = taille; s.render.film_transparent = True; s.cycles.samples = 10 if os.environ.get('SAGIO_ESSAI') else 40
    s.render.image_settings.color_mode = 'RGBA'; s.render.image_settings.quality = 88
    b = s.world.node_tree.nodes['Background']; b.inputs[0].default_value = lin('#e6ecff'); b.inputs[1].default_value = .55
    LISTE[nom][1]()
    if sur > 1 and nom == 'terre': bpy.data.objects['Sphere'].rotation_euler.z += 2 * pi * image / sur
    inc = .16; e = bpy.data.objects.new('cam', bpy.data.cameras.new('c')); s.collection.objects.link(e); s.camera = e; e.data.type = 'ORTHO'
    e.rotation_euler = (pi / 2 - inc, 0, 0); bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    d = e.rotation_euler.to_matrix(); ux, uy, uz = d.col[0], d.col[1], d.col[2]; X, Y = [], []
    for i in dg.object_instances:
        o = i.object
        if o.hide_render or o.type in ('LIGHT', 'CAMERA', 'EMPTY'): continue
        try: me = o.to_mesh()
        except RuntimeError: continue
        M = i.matrix_world.copy()
        for v in me.vertices: p = M @ v.co; X.append(p.dot(ux)); Y.append(p.dot(uy))
        o.to_mesh_clear()
    cx, cy, k = (min(X) + max(X)) / 2, (min(Y) + max(Y)) / 2, max(max(X) - min(X), max(Y) - min(Y)); e.location = ux * cx + uy * cy + uz * 20; e.data.ortho_scale = k * 1.04
    if nom == 'feu': e.data.ortho_scale = 3.5; q = ux * 0 + uy * .12 + uz * 20; e.location = q
    lampe((-4, -5, 6), 520, 3, '#fff5e6'); lampe((5, -5, 1), 130, 5, '#dce6ff'); lampe((2, 5, 5), 420, 3, '#ffffff')
    if sur > 1:
        s.render.image_settings.file_format = 'PNG'; s.render.filepath = os.path.join(dossier, '_%s_%02d.png' % (nom, image))
    else: s.render.filepath = os.path.join(dossier, nom + '.webp')
    bpy.ops.render.render(write_still=True); print('RENDU', nom, image, flush=True)

def bande(nom, dossier, n):
    """Rend n images et les assemble côte à côte dans un seul fichier."""
    import numpy as np
    t = 96 if os.environ.get('SAGIO_ESSAI') else 224; T = []
    for i in range(n): rendre(nom, dossier, t, i, n)
    for i in range(n):
        f = os.path.join(dossier, '_%s_%02d.png' % (nom, i)); im = bpy.data.images.load(f); a = np.empty(t * t * 4, dtype=np.float32); im.pixels.foreach_get(a); T.append(a.reshape(t, t, 4)); os.remove(f)
    a = np.concatenate(T, axis=1); im = bpy.data.images.new('bande', t * n, t, alpha=True); im.pixels.foreach_set(a.ravel()); im.update()
    s = bpy.context.scene; s.render.image_settings.file_format = 'WEBP'; s.render.image_settings.color_mode = 'RGBA'; s.render.image_settings.quality = 84; im.save_render(os.path.join(dossier, nom + '.webp'), scene=s)

BANDES = {'terre': 24, 'feu': 12}

if __name__ == '__main__':
    a = arguments(); a[0] = os.path.abspath(a[0]); os.makedirs(a[0], exist_ok=True); import traceback
    for n in a[1:] or list(LISTE):
        try: bande(n, a[0], BANDES[n]) if n in BANDES else rendre(n, a[0])
        except Exception: print('ECHEC', n); traceback.print_exc()
