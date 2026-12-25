// Met à jour la table emoji → rendu 3D de illustrations.js d'après les modèles Blender.
// node sagio/outils/table.js
const fs = require('fs'), path = require('path');
const racine = path.join(__dirname, '..'), paires = {};
const lire = (f) => fs.readFileSync(path.join(__dirname, 'blender', f + '.py'), 'utf8');
for (const m of lire('objets').matchAll(/'([a-z0-9-]+)': \('([^']+)', [a-z_]+\)/g)) paires[m[2]] = m[1];
for (const f of ['personnages', 'animaux', 'nature', 'choses', 'culture']) {
  const s = lire(f);
  for (const m of s.matchAll(/O\('([^']+)', '([a-z0-9-]+)'(?! \+)/g)) paires[m[1]] = m[2];
  // séries : for e, n, … in (('🙂', 'nom', …), …): O(e, 'préfixe-' + n, …)
  for (const l of s.split('\n')) {
    if (!/^\s*for e, n/.test(l)) continue;
    const p = (l.match(/O\(e, '([a-z-]+)' \+ n/) || [])[1] || '';
    for (const m of l.split(': O(')[0].matchAll(/\('([^']+)', '([a-z0-9-]+)'/g)) paires[m[1]] = p + m[2];
  }
}
for (const e in paires) if (/^[\x20-\x7f]+$/.test(e)) delete paires[e];
const absents = Object.entries(paires).filter(([, n]) => !fs.existsSync(path.join(racine, 'rendus/objets', n + '.webp')));
if (absents.length) console.log('Sans image :', absents.map((x) => x.join(' ')).join(', '));
let lignes = '', l = '   ';
for (const [e, n] of Object.entries(paires)) { const x = ` '${e}': '${n}',`; if (l.length + x.length > 130) { lignes += l + '\n'; l = '   '; } l += x; }
const f = path.join(racine, 'illustrations.js'); let s = fs.readFileSync(f, 'utf8');
const a = s.indexOf('const OBJETS = {'), b = s.indexOf('};', a);
s = s.slice(0, a) + 'const OBJETS = {\n' + lignes + l + '\n  ' + s.slice(b);
fs.writeFileSync(f, s); console.log(Object.keys(paires).length, 'objets');
