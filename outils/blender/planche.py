# SAGIO — planche de contrôle. blender -b -P planche.py -- <dossier des images> <sortie.png> [colonnes] [noms…]
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from commun import *
import numpy as np
a = arguments(); d, s, c, noms = a[0], os.path.abspath(a[1]), int(a[2]), a[3:]; t = 128; l = -(-len(noms) // c); P = np.zeros((l * t, c * t, 4), dtype=np.float32); P[:] = (.62, .74, .88, 1)
for i, n in enumerate(noms):
    f = os.path.join(d, n + '.webp')
    if not os.path.exists(f): continue
    im = bpy.data.images.load(f); w, h = im.size; q = np.empty(w * h * 4, dtype=np.float32); im.pixels.foreach_get(q); q = q.reshape(h, w, 4)[:, :h]; k = max(1, h // t); q = q[::k, ::k][:t, :t]; y = (l - 1 - i // c) * t; x = (i % c) * t; z = P[y:y + q.shape[0], x:x + q.shape[1]]; al = q[..., 3:]; z[..., :3] = z[..., :3] * (1 - al) + q[..., :3] * al
o = bpy.data.images.new('p', c * t, l * t); o.pixels.foreach_set(P.ravel()); o.filepath_raw = s; o.file_format = 'PNG'; o.save(); print('PLANCHE', c, l)
