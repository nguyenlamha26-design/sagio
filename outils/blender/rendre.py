# SAGIO — rend les vignettes 3D. blender -b --factory-startup -P rendre.py -- <dossier> [noms… | module | manquants | i/n]
#   module : personnages, animaux, nature, choses ou culture · manquants : seulement les images absentes · 2/3 : deuxième tiers de la liste
import os, sys, time, traceback; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import objets, importlib
from objets import LISTE, BANDES, rendre, bande, arguments
MODULES = {'objets': list(LISTE)}
for m in ('personnages', 'animaux', 'nature', 'choses', 'culture'):
    if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), m + '.py')):
        av = set(LISTE); importlib.import_module(m); MODULES[m] = [n for n in LISTE if n not in av]
a = arguments(); d = os.path.abspath(a[0]); os.makedirs(d, exist_ok=True)
noms, part, manque = [], None, False
for x in a[1:]:
    if x in MODULES: noms += MODULES[x]
    elif x == 'manquants': manque = True
    elif '/' in x: part = [int(q) for q in x.split('/')]
    elif x in LISTE: noms.append(x)
    else: print('ECHEC nom inconnu', x)
noms = noms or list(LISTE)
if part: noms = noms[part[0] - 1::part[1]]
if manque: noms = [n for n in noms if not os.path.exists(os.path.join(d, n + '.webp'))]
t = time.time()
for n in noms:
    try: bande(n, d, BANDES[n]) if n in BANDES else rendre(n, d)
    except Exception: print('ECHEC', n); traceback.print_exc()
print('FINI', len(noms), round(time.time() - t), 's', flush=True)
