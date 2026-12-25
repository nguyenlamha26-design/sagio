# SAGIO — familles de formes réutilisées par personnages.py, animaux.py, nature.py, choses.py et culture.py.
# Une couleur peut remplacer une matière : '#rrggbb', ou avec un préfixe : m: métal, v: verre, e: lumineux, r: mat.
import objets as _o
from objets import *
from objets import LISTE

def mm(c):
    k, h = (c[0], c[2:]) if c[1] == ':' else ('', c)
    return {'m': lambda: mat(h, .28, .75), 'v': lambda: mat(h, .05, alpha=.5, vernis=1), 'e': lambda: mat(h, .3, emis=.7), 'r': lambda: mat(h, .9)}.get(k, lambda: mat(h, .38, vernis=.3))()
def _w(f): return lambda *a, **k: f(*[mm(x) if isinstance(x, str) and '#' in x else x for x in a], **k)
S, Cy, B, To, Tu, Ex, Me, feuille_, goutte = [_w(f) for f in (S, Cy, B, To, Tu, Ex, Me, feuille_, goutte)]
N, W, J, R_, V, BL, G, BR = '#23232e', '#ffffff', '#ffcf33', '#e8433c', '#4caf50', '#3b82d6', '#9aa5b8', '#8a5a34'
FY = (pi / 2, 0, 0); FX = (0, pi / 2, 0)

def O(e, nom, f): LISTE[nom] = (e, f)
def L(p, r, c, **k): return Tu(p, r, c, doux=False, **k)
def D(x, z, r, c, y=0, ep=.1, r2=None, b=.03): return Cy((x, y, z), r, ep, c, FY, r2, b)          # disque face caméra
def groupe(f, p=(0, 0, 0), k=1, rot=(0, 0, 0)):
    av = set(bpy.data.objects); f(); e = bpy.data.objects.new('v', None); bpy.context.collection.objects.link(e)
    for o in set(bpy.data.objects) - av:
        if o is not e and o.parent is None: o.parent = e
    e.location = p; e.scale = (k, k, k) if not isinstance(k, tuple) else k; e.rotation_euler = rot; return e
def incl(f, a, p=(0, 0, 0), k=1): return groupe(f, p, k, (0, a, 0))
def maille(v, f, m, p=(0, 0, 0), k=1, rot=(0, 0, 0), lisse=True):
    me = bpy.data.meshes.new('m'); me.from_pydata(v, [], f); me.materials.append(mm(m) if isinstance(m, str) else m)
    if lisse: me.shade_smooth()
    o = bpy.data.objects.new('m', me); bpy.context.collection.objects.link(o); o.location = p; o.scale = (k, k, k) if not isinstance(k, tuple) else k; o.rotation_euler = rot; return o
def rev(pf, m, p=(0, 0, 0), k=1, rot=(0, 0, 0), n=48):
    """Solide de révolution : profil (rayon, hauteur), adouci."""
    P = []
    for i in range(len(pf) - 1):
        a, b, c, d = pf[max(0, i - 1)], pf[i], pf[i + 1], pf[min(len(pf) - 1, i + 2)]
        for j in range(5):
            t = j / 5; P.append(tuple(.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3) for q in (0, 1)))
    P.append(pf[-1]); v = [(max(0, r) * math.cos(2 * pi * i / n), max(0, r) * math.sin(2 * pi * i / n), z) for r, z in P for i in range(n)]
    f = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(len(P) - 1) for i in range(n)]
    f += [tuple(range(n))[::-1], tuple((len(P) - 1) * n + i for i in range(n))]; return maille(v, f, m, p, k, rot)
def Tx(s, p, k, m, ep=.05):
    cu = bpy.data.curves.new('x', 'FONT'); cu.body = s; cu.size = k; cu.extrude = ep; cu.bevel_depth = .015; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'
    cu.materials.append(mm(m) if isinstance(m, str) else m); o = bpy.data.objects.new('x', cu); bpy.context.collection.objects.link(o); o.location = p; o.rotation_euler = FY; return o
def rect(x, z, w, h): return [(x - w / 2, z - h / 2), (x + w / 2, z - h / 2), (x + w / 2, z + h / 2), (x - w / 2, z + h / 2)]
def arc(x, z, r, a, b, n=10, k=1): return [(x + r * math.cos(a + (b - a) * i / n), z + k * r * math.sin(a + (b - a) * i / n)) for i in range(n + 1)]
def ovale(x, z, a, b, n=28): return [(x + a * math.cos(2 * pi * i / n), z + b * math.sin(2 * pi * i / n)) for i in range(n)]

# ---------- dessin sur une boule ----------
def F(x, z, R=1.25, d=.02, c=(0, 0, 0)): return (c[0] + x, c[1] - math.sqrt(max(0, R * R - x * x - z * z)) - d, c[2] + z)
def trait(P, r, m, R=1.25, c=(0, 0, 0)): return Tu([F(x, z, R, .01, c) for x, z in P], r, m)
def patch(P, m, R=1.25, d=.015, c=(0, 0, 0)):
    """Pastille plaquée sur une boule (contour étoilé autour de son centre)."""
    n, k = len(P), 8; gx, gz = sum(x for x, _ in P) / n, sum(z for _, z in P) / n
    v = [F(gx, gz, R, d, c)] + [F(gx + (x - gx) * j / k, gz + (z - gz) * j / k, R, d, c) for j in range(1, k + 1) for x, z in P]
    f = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)] + [(1 + j * n + i, 1 + j * n + (i + 1) % n, 1 + (j + 1) * n + (i + 1) % n, 1 + (j + 1) * n + i) for j in range(k - 1) for i in range(n)]
    return maille(v, f, m)
def yeux(t, R=1.25, c=(0, 0, 0), k=1, e=.42, z=.25, col='#4a2c17'):
    for s in (-1, 1):
        x = s * e; A = lambda P: [(x + a * k, z + b * k) for a, b in P]
        if t == 'rond': S(F(x, z, R, -.03, c), (.13 * k, .09 * k, .2 * k), mat(col, .1)); S(F(x - .04 * k, z + .08 * k, R, .05 * k, c), .035 * k, mat(W, .1, emis=.7))
        elif t == 'rit': trait(A(arc(0, -.06, .2, .1, pi - .1)), .055 * k, col, R, c)
        elif t == 'dort': trait(A(arc(0, .06, .2, -.1, -pi + .1)), .055 * k, col, R, c)
        elif t == 'serre': trait(A([(-.2 * s * -1, .15), (0, 0)][::1]), .055 * k, col, R, c); trait(A([(.2 * s, -.15), (0, 0)]), .055 * k, col, R, c)
        elif t == 'croix': trait(A([(-.17, -.17), (.17, .17)]), .055 * k, col, R, c); trait(A([(-.17, .17), (.17, -.17)]), .055 * k, col, R, c)
        elif t == 'spirale': trait(A([((.03 + .011 * i) * math.cos(i * .6), (.03 + .011 * i) * math.sin(i * .6)) for i in range(24)]), .032 * k, col, R, c)
        elif t in ('grand', 'cote', 'haut', 'demi'):
            patch(A(ovale(0, 0, .3, .33)), W, R, .02, c); dx, dz = {'grand': (0, 0), 'cote': (.13, 0), 'haut': (.05, .15), 'demi': (0, -.05)}[t]; S(F(x + dx * k, z + dz * k, R, .0, c), (.13 * k, .06 * k, .14 * k), mat(col, .1))
            if t == 'demi': patch(A(arc(0, .02, .33, 0, pi)), '#f0b429', R, .06, c)
        elif t == 'plat': trait(A([(-.18, 0), (0, 0), (.18, 0)]), .05 * k, col, R, c)
def bouche(t, R=1.25, c=(0, 0, 0), k=1, z=-.42, col='#5b2b16'):
    A = lambda P: [(a * k, z + b * k) for a, b in P]; T = lambda P, r=.055: trait(A(P), r * k, col, R, c); rg = '#7a1f1f'
    if t == 'sourire': T(arc(0, .25, .5, -pi + .5, -.5))
    elif t == 'petit': T(arc(0, .12, .26, -pi + .4, -.4))
    elif t == 'triste': T(arc(0, -.35, .4, .5, pi - .5))
    elif t == 'plat': T([(-.38, 0), (0, 0), (.38, 0)])
    elif t == 'coin': T([(-.3, -.02), (.05, -.02), (.32, .12)])
    elif t == 'ondule': T([(-.45, -.06), (-.22, .08), (0, -.06), (.22, .08), (.45, -.06)])
    elif t in ('ouvert', 'langue'): patch(A(arc(0, .22, .66, -pi, 0, 18, .9)), rg, R, .02, c); patch(A(rect(0, .15, 1.12, .14)), W, R, .03, c); patch(A(ovale(0, -.22, .3, .13)), '#ff6b7a', R, .03, c)
    elif t == 'o': patch(A(ovale(0, -.05, .2, .26)), rg, R, .02, c)
    elif t == 'cri': patch(A(ovale(0, -.12, .28, .42)), rg, R, .02, c)
    elif t == 'baille': patch(A(ovale(0, -.1, .42, .42)), rg, R, .02, c); patch(A(ovale(0, -.32, .25, .15)), '#ff6b7a', R, .03, c)
    elif t == 'dents':
        patch(A(rect(0, 0, 1.0, .42)), W, R, .02, c); T([(-.5, 0), (0, 0), (.5, 0)], .025)
        for x in (-.25, 0, .25): T([(x, -.2), (x, .2)], .025)
        T(rect(0, 0, 1.0, .42) + [(-.5, -.21)], .04)
    elif t == 'bisou': To(F(0, z, R, .02, c), .1 * k, .06 * k, col, FY)
def visage(y='rond', b='sourire', c='#ffcb2e', plus=None):
    S((0, 0, 0), 1.25, mat(c, .35, sss=.12, vernis=.5), 64); yeux(y) if y else 0; bouche(b) if b else 0; plus() if plus else 0
def joues(c='#ff8a6b', a=.3): [patch(ovale(s * .75, -.12, .2, .15), mat(c, .5, alpha=.8), d=.012) for s in (-1, 1)]
def sourcils(a=0, z=.62, col='#6b3f1d'): [trait([(s * .24, z - a * .12), (s * .42, z), (s * .62, z + a * .1)], .045, col) for s in (-1, 1)]

# ---------- personnages ----------
PEAU = '#ffcb4d'
def corps(tete=(0, 1.05), bg=((-.32, .55), (-.52, .1), (-.5, -.32)), bd=((.32, .55), (.52, .1), (.5, -.32)), jg=((-.15, -.35), (-.17, -.95), (-.18, -1.55)), jd=((.15, -.35), (.17, -.95), (.18, -1.55)), torse=((0, .52), (0, -.3)), haut='#ff7043', bas='#3f51a5', peau=PEAU, chev='#6b3f1d', pied='#3a3a48', plus=None, dy=.16):
    q = lambda P, y: [(x, y, z) for x, z in P]
    Tu(q(jg, dy), .15, bas, [1.2, 1, .85]); Tu(q(jd, -dy * .5), .15, bas, [1.2, 1, .85])
    for j, y in ((jg, dy), (jd, -dy * .5)): S((j[2][0] - .06, y - .06, j[2][1] - .03), (.2, .2, .11), pied)
    Tu(q(torse, 0), .32, haut, [1, .9]); Tu([(torse[0][0], 0, torse[0][1]), (tete[0], 0, tete[1])], .13, peau)
    for b, y in ((bg, .1), (bd, -.25)): Tu(q(b[:2], y), .115, haut); Tu(q(b[1:], y), .09, peau); S((b[2][0], y, b[2][1]), .125, peau); S((b[1][0], y, b[1][1]), .11, haut)
    tx, tz = tete; S((tx, 0, tz), .4, mat(peau, .4, sss=.1)); c = (tx, 0, tz)
    if chev: S((tx, .07, tz + .09), .415, chev)
    yeux('rond', .4, c, .36, .15, .02); bouche('petit', .4, c, .34, -.13); plus() if plus else 0
def buste(peau=PEAU, chev='#6b3f1d', haut='#4a90e2', style='court', y='rond', b='sourire', plus=None):
    S((0, 0, .35), (.78, .74, .86), mat(peau, .4, sss=.1)); Cy((0, 0, -.55), .28, .5, peau); S((0, .05, -1.35), (1.2, .6, .72), haut)
    for s in (-1, 1): S((s * .78, 0, .3), (.13, .1, .19), peau)
    if style == 'long': S((0, .25, .25), (1.0, .7, 1.05), chev); [Tu([(s * .72, .05, .85), (s * .92, .05, .1), (s * .85, .05, -.75)], .24, chev) for s in (-1, 1)]
    if style in ('court', 'long'): S((0, .14, .62), (.86, .78, .74), chev); [S((x, -.55, 1.0), (.36, .22, .2), chev, rot=(0, a, 0)) for x, a in ((-.35, -.4), (.2, .3))]
    if style == 'chignon': S((0, .14, .6), (.86, .76, .74), chev); S((0, .1, 1.45), .36, chev)
    if style == 'couettes': S((0, .14, .62), (.86, .78, .74), chev); [S((s * 1.05, .1, .35), (.28, .26, .45), chev) for s in (-1, 1)]; [S((x, -.5, 1.02), (.38, .24, .2), chev, rot=(0, a, 0)) for x, a in ((-.35, -.4), (.35, .4))]
    if style == 'chauve': [S((s * .72, .15, .45), (.2, .4, .35), chev) for s in (-1, 1)]
    if style == 'bebe': Tu([(0, -.2, 1.15), (.1, -.35, 1.4), (-.05, -.5, 1.35)], .06, chev)
    c = (0, 0, .35); yeux(y, .77, c, .7, .28, .02); bouche(b, .77, c, .62, -.36); S((0, -.76, .25), (.09, .1, .09), peau); plus() if plus else 0
def main(d=(1, 1, 1, 1, 1), peau=PEAU, poignet=True, ecart=.12):
    """Main levée : pouce, index, majeur, annulaire, auriculaire (1 tendu, 0 plié)."""
    p = mat(peau, .4, sss=.12); S((0, 0, -.35), (.68, .3, .72), p)
    if poignet: Cy((0, 0, -1.2), .36, .8, p, r2=.42, biseau=.1)
    for i, l in enumerate((1.15, 1.3, 1.2, .95)):
        x = .48 - i * .32; a = ecart * (1.5 - i)
        if d[i + 1]: Tu([(x, 0, .05), (x + a * .5, 0, .05 + l * .5), (x + a, 0, .05 + l)], .165, p)
        else: S((x, -.25, .12), (.18, .26, .24), p); S((x, -.36, -.08), (.165, .2, .2), p)
    if d[0]: Tu([(.4, -.05, -.65), (.8, -.1, -.3), (1.08, -.1, .15)], .18, p)
    else: Tu([(.55, -.2, -.45), (.4, -.46, -.25), (-.1, -.5, -.18)], .17, p)

# ---------- animaux ----------
def quad(c, v=None, L=.95, H=.5, P=.85, ep=.15, T=(-1.15, .7), R=.38, mu=(.3, .22), cm=None, ore='pointu', co=None, qu='long', cq=None, ta=None, ray=None, pied=None, laine=False, nez=N, plus=None):
    """Quadrupède tourné vers la gauche."""
    m = relief(mat(c, .75), 9, .25) if not laine else mat(c, .95); zb = -.1
    S((.2, 0, zb), (L, H * .85, H), m); S((-.5 * L + .1, 0, zb + .05), (H * .85, H * .8, H * 1.02), m); S((.75 * L, 0, zb + .02), (H * .85, H * .8, H), m)
    if v: S((.17, -.02, zb - H * .27), (L * .93, H * .8, H * .8), v)
    for x in (-.5 * L, .85 * L):
        for y in (-.24, .24): Tu([(x, y, zb - H * .4), (x + .03, y, zb - H - P * .4), (x, y, zb - H - P)], ep, m, [1.3, 1, .95]); S((x - .05, y, zb - H - P), (ep * 1.25, ep * 1.2, ep * .8), pied or m)
    Tu([(-.45 * L, 0, zb + .15), ((-.45 * L + T[0]) / 2 - .02, 0, (zb + .15 + T[1]) / 2 + .02), (T[0] + .1, 0, T[1] - .05)], R * .8, m, [1.25, .95, .85])
    x, z = T; S((x, 0, z), (R * 1.05, R * .92, R), m); mc = cm or m; S((x - R * .55 - mu[0] * .5, -.02, z - R * .22), (mu[0] * .75 + .1, mu[1] * .95, mu[1]), mc)
    if nez: S((x - R * .55 - mu[0] * 1.2 - .08, -.03, z - R * .12), (.08, .09, .07), nez)
    oeilnoir(x - R * .35, z + R * .25, .065 + R * .05, -R * .82)
    oc = co or c
    for s in (-1, 1):
        y = s * R * .55
        if ore == 'pointu': Cy((x + R * .35, y, z + R * 1.0), R * .33, R * .85, oc, (0, .2, 0), .02, .02)
        elif ore == 'rond': S((x + R * .4, y, z + R * .8), (R * .35, .08, R * .38), oc)
        elif ore == 'long': S((x + R * .45, y * .7, z + R * 1.6), (R * .2, .07, R * .95), oc, rot=(0, .25, 0))
        elif ore == 'tombe': S((x + R * .55, y * 1.5, z + R * .05), (R * .3, .08, R * .6), oc)
        elif ore == 'cote': S((x + R * .7, y * 1.7, z + R * .5), (R * .5, .08, R * .22), oc, rot=(0, .2, 0))
    a = 1.0 * L + .28; cq = cq or m
    if qu == 'long': Tu([(a - .15, 0, .1), (a + .3, 0, -.05), (a + .35, 0, -.6)], .09, cq, [1.2, 1, .7])
    elif qu == 'haut': Tu([(a - .15, 0, .1), (a + .35, 0, .35), (a + .25, 0, .95)], .1, cq, [1.2, 1, .8])
    elif qu == 'court': S((a + .05, 0, .12), .15, cq)
    elif qu == 'crin': Tu([(a - .15, 0, .15), (a + .25, 0, .1), (a + .3, 0, -.95)], .14, cq, [.7, 1.2, .5])
    elif qu == 'gros': S((a + .35, 0, .15), (.55, .22, .25), cq, rot=(0, -.45, 0))
    elif qu == 'vache': L_ = [(a - .1, 0, .15), (a + .1, 0, -.2), (a + .1, 0, -.75)]; Tu(L_, .05, m); S(L_[2], (.09, .09, .16), cq)
    if ta:
        r = random.Random(3)
        for i in range(ta[1]):
            u, w = r.uniform(-.85, .95), r.uniform(-.35, .75); h = H * math.sqrt(max(.05, 1 - u * u * .8)); S((.2 + u * L, -math.sqrt(max(.0, 1 - w * w)) * H * .82 * math.sqrt(max(.1, 1 - u * u * .75)), zb + w * h), (ta[2] * r.uniform(.7, 1.2), .07, ta[2] * r.uniform(.7, 1.1)), ta[0])
    if ray:
        for i in range(7):
            u = -.75 + i * .27; h = math.sqrt(max(.05, 1 - u * u * .7)); To((.2 + u * L, 0, zb + .02), H * .93 * h, .045, ray, FX).scale = (1, .86, 1)
    if laine:
        r = random.Random(1); lm = mat(c, .95, sss=.1)
        for i in range(60):
            t, u = r.uniform(0, 2 * pi), r.uniform(-1, 1); q = math.sqrt(1 - u * u); S((.2 + u * L * 1.02, q * math.cos(t) * H * .9, zb + .05 + q * math.sin(t) * H * 1.02), .21, lm, 16)
    plus() if plus else 0
def tete(c, ore='pointu', co=None, ci=None, mus=None, nez=N, yx='rond', plus=None, moust=False, b='petit', pn=(.16, .1)):
    """Tête d'animal vue de face."""
    m = relief(mat(c, .7), 8, .15); S((0, 0, 0), (1.2, 1.1, 1.08), m, 64); oc, ic = co or c, ci or '#ffb3a7'
    for s in (-1, 1):
        if ore == 'pointu': Ex([(s * .25, .7), (s * 1.0, 1.65), (s * 1.12, .35)], .1, oc, .1, .1); Ex([(s * .48, .8), (s * .9, 1.35), (s * .97, .55)], .02, ic, -.12, .04)
        elif ore == 'rond': S((s * .85, .1, .85), (.42, .2, .42), oc); S((s * .85, -.08, .83), (.26, .1, .26), ic)
        elif ore == 'grand': S((s * 1.15, .1, .65), (.62, .2, .62), oc); S((s * 1.15, -.1, .62), (.42, .1, .42), ic)
        elif ore == 'long': S((s * .42, .1, 1.4), (.24, .15, .75), oc, rot=(0, s * .12, 0)); S((s * .42, -.03, 1.4), (.13, .07, .55), ic, rot=(0, s * .12, 0))
        elif ore == 'tombe': S((s * 1.12, -.1, .15), (.3, .22, .75), oc, rot=(0, -s * .2, 0))
    if mus: S((0, -.72, -.38), (.62, .52, .45), mus)
    if nez: S((0, -1.2 if mus else -1.08, -.16), (pn[0], .1, pn[1]), nez)
    yeux(yx, 1.13, (0, 0, 0), .85, .45, .2, N); bouche(b, 1.24 if mus else 1.1, (0, 0, 0), .7, -.45, N)
    if moust: [L([F(s * .55, -.3 - i * .13, 1.1), (s * 1.45, -.95, -.22 - i * .2)], .02, '#f2f2f2') for s in (-1, 1) for i in range(3)]
    plus() if plus else 0
def ois(c, v=None, bec='#ffa726', lb=.4, cou=0, pat=.45, qu=(.6, .15), cq=None, ca=None, T=None, R=.42, corps_=(.8, .55, .6), cp=None, plus=None, cr=None, rb=.13, ct=None):
    """Oiseau tourné vers la gauche."""
    m = mat(c, .55); a, b_, h = corps_; S((.15, 0, -.1), (a, b_, h), m, rot=(0, -.15, 0)); S((-.15, -.04, -.22), (a * .72, b_ * .92, h * .85), v or c)
    x, z = T or (-.45, .5 + cou); tm = ct or c
    if cou: Tu([(-.35, 0, .1), (-.6, 0, .3 + cou * .35), (-.38, 0, .3 + cou * .75), (x, 0, z)], .15, tm, [1.6, 1, .9, 1])
    else: S((-.25, 0, .25), (.42, .4, .45), m)
    S((x, 0, z), R, tm); Cy((x - R - lb * .35, 0, z - .04), rb, lb, bec, (0, -pi / 2, 0), .02, .01); oeilnoir(x - R * .35, z + R * .22, .07, -R * .86)
    w = ca or c; S((.35, -b_ * .9, -.02), (a * .68, .1, h * .55), w, rot=(0, .3, 0)); S((.6, -b_ * .88, -.12), (a * .55, .08, h * .35), w, rot=(0, .35, 0))
    Ex([(a * .8, .12), (a + qu[0], qu[1] + .18), (a + qu[0] + .05, qu[1] - .12), (a * .8, -.3)], .06, cq or c, 0, .06)
    for s in (-.08, .28): L([(s, -s * .5, -h - .02), (s, -s * .5, -h - .1 - pat), (s - .2, -.1, -h - .12 - pat)], .045, cp or bec)
    if cr: [S((x + .08 + i * .13, 0, z + R * .95 - i * .06), (.09, .06, .2), cr, rot=(0, .3 + i * .25, 0)) for i in range(3)]
    plus() if plus else 0
def vol(c, v=W, bec='#ffa726', bout=None, ct=None, plus=None):
    """Oiseau en vol, ailes ouvertes."""
    m = mat(c, .5); S((0, 0, 0), (.75, .32, .3), m, rot=(0, .15, 0)); S((-.7, 0, .16), .27, ct or c); Cy((-1.08, 0, .12), .1, .32, bec, (0, -pi / 2, 0), .01, .01); oeilnoir(-.8, .24, .05, -.23)
    for y, s in ((.15, .9), (-.2, 1)):
        Ex([(-.4, .05), (-.25 + .1 * s, .75), (.35, 1.35 * s), (1.05, 1.5 * s), (.85, .8), (.55, .1)], .04, c, y, .06); bout and Ex([(.35, 1.36 * s), (1.07, 1.52 * s), (.95, 1.05 * s)], .05, bout, y - .02, .06)
    Ex([(.6, .1), (1.3, .2), (1.35, -.2), (.6, -.12)], .04, v, 0, .05); plus() if plus else 0
def baleine(c, v, plus=None, dos=True, L=1.25, H=.68):
    S((-.15, 0, 0), (L, .6, H), mat(c, .3, vernis=.6)); S((-.22, -.05, -.18), (L * .92, .58, H * .8), v); Tu([(.7, 0, -.05), (1.25, 0, .15), (1.5, 0, .55)], .28, c, [1.3, .7, .35])
    for s in (-1, 1): S((1.52 + s * .22, -.05, .72), (.34, .12, .15), c, rot=(0, s * -.5, 0))
    S((-.2, -.62, -.4), (.38, .1, .18), c, rot=(0, .6, 0)); dos and Ex([(-.1, .55), (.35, 1.05), (.45, .5)], .05, c, 0, .06); oeilnoir(-.98, .02, .08, -.38); plus() if plus else 0
def insecte(c, tetec=None, n=3, L=.8, H=.5, plus=None, ant=True, pc=None):
    """Insecte vu de dessus, tête en haut."""
    pc = pc or N
    for i in range(n):
        for s in (-1, 1): z = .35 - i * .45; Tu([(s * H * .6, 0, z), (s * (H + .4), -.05, z + .22 - i * .12), (s * (H + .62), .05, z - .15 - i * .2)], .055, pc)
    S((0, 0, -.1), (H, .42, L), mat(c, .25, vernis=.8) if isinstance(c, str) else c); S((0, -.02, L * .92), (.32, .3, .28), tetec or c); [S((s * .16, -.22, L + .12), .08, N) for s in (-1, 1)]
    ant and [Tu([(s * .12, 0, L + .15), (s * .25, 0, L + .45), (s * .5, 0, L + .6)], .03, pc) for s in (-1, 1)]; plus() if plus else 0

# ---------- choses ----------
def roue(x, z, r=.33, y=-.45, ep=.25, j='m:#cfd5de'): Cy((x, y, z), r, ep, 'r:#26262e', FY, biseau=.05); Cy((x, y - ep * .5, z), r * .55, .06, j, FY)
def vitre(P, y, c='#8fd3f7'): return Ex(P, .015, mat(c, .06, emis=.12, vernis=1), y, .015)
def boite(w, d, h, c, p=(0, 0, 0), a=.5, b=.05, inc=0): return B(p, (w, d, h), c, b, (inc, 0, a))
def cadran(h, m_, c=W, bord=R_, R=1.2, y=0):
    D(0, 0, R, bord, y, .35, b=.1); D(0, 0, R * .86, c, y - .17, .06)
    for i in range(12): a = i * pi / 6; S((R * .72 * math.cos(a), y - .22, R * .72 * math.sin(a)), .05 if i % 3 else .08, N, 16)
    ah, am = pi / 2 - (h % 12 + m_ / 60) * pi / 6, pi / 2 - m_ * pi / 30; L([(0, y - .25, 0), (R * .4 * math.cos(ah), y - .25, R * .4 * math.sin(ah))], .06, N); L([(0, y - .28, 0), (R * .62 * math.cos(am), y - .28, R * .62 * math.sin(am))], .04, N); S((0, y - .28, 0), .08, bord)
def panneau(P, c, b=.1): Ex(P, .08, c, 0, b)
