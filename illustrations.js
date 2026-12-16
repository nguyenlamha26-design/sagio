// SAGIO — moteur des illustrations animées (canvas).
// Une illustration = { f: fond, l: [calques] } décrite dans les données de chaque question.
//
// Fonds (f) : ciel, nuit, espace, mer, terre, desert, neige, labo, corps, foret, coucher, abysse, sombre
//
// Calque emoji : { e: '🐱' ou ['🌑','🌕'] (alterne), x, y (0 à 1), s: taille (px pour 300 px de haut),
//   m: mouvement ou liste de mouvements, v: vitesse, ph: décalage, a: amplitude, o: opacité,
//   n: nombre de copies (réparties sur la largeur w), x2/y2 : arrivée (va, aller, pluie, monte),
//   cx/cy/r/ry : orbite (ro = rayon d'orbite pour les formes), flip: true (miroir) }
// Mouvements (m) : flotte, pulse, tourne, balance, tremble, clignote, orbite, va, aller, pluie, monte,
//   grandit, saute
//
// Calque forme : { t: type, ... } avec les mêmes mouvements possibles (m) :
//   rect {x,y,w,h,c,r}            cercle {x,y,r,c,trait,lw}      anneau {x,y,rx,ry,c,lw}
//   ligne {x,y,x2,y2,c,lw,dash}   rayon {x,y,x2,y2,c,lw}         fleche {x,y,x2,y2,c,lw}
//   ondes {x,y,r,c,n,lw}          courbe {x,y,x2,amp,freq,c,lw}  vague {y,amp,c,o}
//   particules {x,y,w,h,n,c,sz,dir}  zigzag {x,y,x2,y2,c}        arcenciel {x,y,r,lw}
//   barre {x,y,w,h,c,de,a}        texte {x,y,txt,c,s,b}  (txt : texte ou {fr,en,vi,es})
// Les tailles r, rx, lw, amp, sz sont des fractions de la hauteur (r: .1 = 10 % de la hauteur).
(function () {
  const FONDS = {
    ciel: ['#5fb8f5', '#d4efff'], nuit: ['#080c2a', '#263070'], espace: ['#02030d', '#15113a'],
    mer: ['#6cc4f7', '#dff4ff'], terre: ['#7cc8f7', '#e2f5ff'], desert: ['#ffcf8a', '#fff1d6'],
    neige: ['#bcd9f7', '#f4f9ff'], labo: ['#eceffd', '#d5daf5'], corps: ['#ffe3eb', '#ffc9d8'],
    foret: ['#b9e8c4', '#effbf1'], coucher: ['#ff8a5c', '#ffd59a'], abysse: ['#0c6a9c', '#010d1f'],
    sombre: ['#1a1740', '#2f2870'],
  };
  const SOL = {
    mer: { y: 0.58, c: ['#2f8fd8', '#0b4f8a'], vague: true },
    terre: { y: 0.8, c: ['#7bc96f', '#4c9a45'] },
    desert: { y: 0.76, c: ['#f2c27a', '#d99b4c'] },
    neige: { y: 0.8, c: ['#ffffff', '#dce9f7'] },
    foret: { y: 0.82, c: ['#6dbb62', '#3e8a3a'] },
    coucher: { y: 0.62, c: ['#ff7a59', '#7a2e55'], vague: true },
  };
  const ETOILES = Array.from({ length: 70 }, (_, i) => [((i * 97) % 101) / 101, ((i * 53) % 89) / 89, (i % 3) + 1, i]);
  const POLICE_EMOJI = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
  const frac = (x) => x - Math.floor(x);
  const lerp = (a, b, p) => a + (b - a) * p;

  function fond(ctx, W, H, f, t) {
    const [c1, c2] = FONDS[f] || FONDS.ciel;
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (f === 'espace' || f === 'nuit' || f === 'sombre') {
      ETOILES.forEach(([x, y, s, i]) => {
        ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 1.3 + i);
        ctx.fillStyle = '#fff';
        ctx.fillRect(x * W, y * H * (f === 'nuit' ? 0.7 : 1), s * H / 300, s * H / 300);
      });
      ctx.globalAlpha = 1;
    }
    if (f === 'abysse') particules(ctx, W, H, { x: 0, y: 0, w: 1, h: 1, n: 30, c: 'rgba(255,255,255,.35)', sz: 0.006, dir: 'haut', v: 0.3 }, t);
    const sol = SOL[f];
    if (sol) {
      const y0 = sol.y * H;
      const g2 = ctx.createLinearGradient(0, y0, 0, H);
      g2.addColorStop(0, sol.c[0]); g2.addColorStop(1, sol.c[1]);
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += W / 60) ctx.lineTo(x, y0 + (sol.vague ? Math.sin(x / W * 14 + t * 2) * H * 0.012 : 0));
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    }
  }

  // Position, échelle, rotation et opacité d'un calque au temps t
  function mouvement(c, t, W, H, copie, n) {
    const v = c.v == null ? 1 : c.v;
    const ph = (c.ph || 0) + (n > 1 ? copie / n : 0);
    let x = (c.x == null ? 0.5 : c.x) + (n > 1 ? (c.w || 0) * (copie / (n - 1) - 0.5) : 0);
    let y = c.y == null ? 0.5 : c.y;
    let sc = 1, rot = 0, alpha = c.o == null ? 1 : c.o;
    [].concat(c.m || []).forEach((m) => {
      const a = c.a;
      if (m === 'flotte') y += Math.sin(t * 2 * v + ph * 6.28) * (a || 0.03);
      else if (m === 'saute') y -= Math.abs(Math.sin(t * 3 * v + ph * 6.28)) * (a || 0.08);
      else if (m === 'pulse') sc *= 1 + (a || 0.15) * Math.sin(t * 3 * v + ph * 6.28);
      else if (m === 'tourne') rot += t * v + ph * 6.28;
      else if (m === 'balance') rot += Math.sin(t * 2 * v + ph * 6.28) * (a || 0.35);
      else if (m === 'tremble') { x += Math.sin(t * 45 + ph * 9) * (a || 0.006); y += Math.cos(t * 37 + ph * 7) * (a || 0.006); }
      else if (m === 'clignote') alpha *= 0.55 + 0.45 * Math.sin(t * 3 * v + ph * 6.28);
      else if (m === 'orbite') {
        const ang = t * v + ph * 6.28;
        const r = c.ro != null ? c.ro : c.r == null ? 0.3 : c.r;
        x = (c.cx == null ? 0.5 : c.cx) + r * Math.cos(ang);
        y = (c.cy == null ? 0.5 : c.cy) + (c.ry == null ? r * W / H : c.ry) * Math.sin(ang);
      } else if (m === 'va' || m === 'pluie' || m === 'monte') {
        const p = frac(t * v * 0.25 + ph);
        const x2 = c.x2 == null ? x : c.x2 + (x - (c.x == null ? 0.5 : c.x));
        const y2 = c.y2 == null ? (m === 'monte' ? -0.08 : 1.08) : c.y2;
        x = lerp(x, x2, p); y = lerp(y, y2, p);
        alpha *= Math.min(1, Math.sin(Math.PI * p) * 3);
      } else if (m === 'aller') {
        const p = (1 - Math.cos(t * v * 1.5 + ph * 6.28)) / 2;
        x = lerp(x, c.x2 == null ? x : c.x2, p); y = lerp(y, c.y2 == null ? y : c.y2, p);
      } else if (m === 'grandit') {
        const p = frac(t * v * 0.35 + ph);
        sc *= 0.15 + p; alpha *= Math.min(1, (1 - p) * 4);
      }
    });
    return { x: x * W, y: y * H, sc, rot, alpha };
  }

  function texte(txt, langue) {
    return typeof txt === 'object' ? txt[langue] || txt.fr : txt;
  }

  function particules(ctx, W, H, c, t) {
    const n = c.n || 20, sz = (c.sz || 0.012) * H, v = c.v == null ? 1 : c.v;
    ctx.fillStyle = c.c || '#fff';
    for (let i = 0; i < n; i++) {
      const a = (i * 0.618) % 1, b = (i * 0.414 + 0.3) % 1;
      let px = a, py = b;
      const p = frac(t * v * 0.2 + b);
      if (c.dir === 'haut') py = 1 - p;
      else if (c.dir === 'bas') py = p;
      else if (c.dir === 'droite') px = p;
      else if (c.dir === 'gauche') px = 1 - p;
      else { px = a + Math.sin(t * v * 1.7 + i) * 0.05; py = b + Math.cos(t * v * 1.3 + i * 2) * 0.05; }
      ctx.beginPath();
      ctx.arc(((c.x || 0) + px * (c.w == null ? 1 : c.w)) * W, ((c.y || 0) + py * (c.h == null ? 1 : c.h)) * H, sz, 0, 7);
      ctx.fill();
    }
  }

  function fleche(ctx, x1, y1, x2, y2, lw) {
    const ang = Math.atan2(y2 - y1, x2 - x1), k = lw * 4;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - k * Math.cos(ang - 0.45), y2 - k * Math.sin(ang - 0.45));
    ctx.lineTo(x2 - k * Math.cos(ang + 0.45), y2 - k * Math.sin(ang + 0.45));
    ctx.closePath(); ctx.fill();
  }

  function forme(ctx, c, W, H, t, langue) {
    const X = (v) => v * W, Y = (v) => v * H, lw = (c.lw || 0.012) * H;
    const col = c.c || '#ffffff';
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    const v = c.v == null ? 1 : c.v;
    switch (c.t) {
      case 'rect': {
        const r = (c.r || 0) * H;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(X(c.x), Y(c.y), X(c.w), Y(c.h), r); else ctx.rect(X(c.x), Y(c.y), X(c.w), Y(c.h));
        c.trait ? ctx.stroke() : ctx.fill();
        break;
      }
      case 'cercle':
        ctx.beginPath(); ctx.arc(X(c.x), Y(c.y), (c.r || 0.1) * H, 0, 7);
        c.trait ? ctx.stroke() : ctx.fill();
        break;
      case 'anneau':
        ctx.beginPath(); ctx.ellipse(X(c.x), Y(c.y), (c.rx || 0.3) * H, (c.ry || 0.1) * H, c.rot || 0, 0, 7); ctx.stroke();
        break;
      case 'ligne':
        if (c.dash) ctx.setLineDash([lw * 2, lw * 2]);
        ctx.beginPath(); ctx.moveTo(X(c.x), Y(c.y)); ctx.lineTo(X(c.x2), Y(c.y2)); ctx.stroke();
        ctx.setLineDash([]);
        break;
      case 'rayon':
        ctx.setLineDash([lw * 3, lw * 2]);
        ctx.lineDashOffset = -t * 60 * v * (H / 300);
        ctx.beginPath(); ctx.moveTo(X(c.x), Y(c.y)); ctx.lineTo(X(c.x2), Y(c.y2)); ctx.stroke();
        ctx.setLineDash([]); ctx.lineDashOffset = 0;
        break;
      case 'fleche': {
        fleche(ctx, X(c.x), Y(c.y), X(c.x2), Y(c.y2), lw);
        const p = frac(t * v * 0.5);
        ctx.globalAlpha *= 0.9;
        ctx.beginPath(); ctx.arc(lerp(X(c.x), X(c.x2), p), lerp(Y(c.y), Y(c.y2), p), lw * 1.4, 0, 7); ctx.fill();
        break;
      }
      case 'ondes': {
        const n = c.n || 3, R = (c.r || 0.3) * H, base = ctx.globalAlpha;
        for (let i = 0; i < n; i++) {
          const p = frac(t * v * 0.5 + i / n);
          ctx.globalAlpha = base * (1 - p);
          ctx.beginPath(); ctx.arc(X(c.x), Y(c.y), p * R, 0, 7); ctx.stroke();
        }
        ctx.globalAlpha = base;
        break;
      }
      case 'courbe': {
        const amp = (c.amp || 0.05) * H, fr = c.freq || 3;
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const p = i / 80;
          const yy = Y(c.y) + Math.sin(p * fr * 6.283 - t * 3 * v) * amp;
          i ? ctx.lineTo(lerp(X(c.x), X(c.x2), p), yy) : ctx.moveTo(X(c.x), yy);
        }
        ctx.stroke();
        break;
      }
      case 'vague': {
        const amp = (c.amp || 0.02) * H;
        ctx.beginPath(); ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += W / 60) ctx.lineTo(x, Y(c.y) + Math.sin(x / W * (c.freq || 12) + t * 2 * v) * amp);
        ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
        break;
      }
      case 'particules':
        particules(ctx, W, H, c, t);
        break;
      case 'zigzag': {
        const visible = frac(t * v * 0.5) < 0.12;
        if (!visible) break;
        ctx.lineWidth = lw * 1.3;
        ctx.beginPath(); ctx.moveTo(X(c.x), Y(c.y));
        for (let i = 1; i <= 6; i++) {
          const p = i / 6;
          ctx.lineTo(lerp(X(c.x), X(c.x2), p) + (i < 6 ? (i % 2 ? 1 : -1) * W * 0.025 : 0), lerp(Y(c.y), Y(c.y2), p));
        }
        ctx.stroke();
        break;
      }
      case 'arcenciel': {
        const cols = ['#ff3b3b', '#ff9f1c', '#ffe14d', '#3ddc63', '#3aa0ff', '#4b4bd6', '#9b4bd6'];
        const R = (c.r || 0.5) * H, w = (c.lw || 0.025) * H;
        ctx.lineWidth = w;
        cols.forEach((col2, i) => {
          ctx.strokeStyle = col2;
          ctx.beginPath(); ctx.arc(X(c.x), Y(c.y), R - i * w, Math.PI, 0); ctx.stroke();
        });
        break;
      }
      case 'barre': {
        const p = (c.de || 0) + ((c.a == null ? 1 : c.a) - (c.de || 0)) * ((1 - Math.cos(t * v)) / 2);
        ctx.globalAlpha *= 0.3;
        ctx.fillRect(X(c.x), Y(c.y), X(c.w), Y(c.h));
        ctx.globalAlpha /= 0.3;
        if (c.vertical) ctx.fillRect(X(c.x), Y(c.y + c.h * (1 - p)), X(c.w), Y(c.h * p));
        else ctx.fillRect(X(c.x), Y(c.y), X(c.w * p), Y(c.h));
        break;
      }
      case 'texte':
        ctx.font = `${c.b === false ? 500 : 700} ${(c.s || 18) * H / 300}px system-ui, sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(texte(c.txt, langue), X(c.x), Y(c.y));
        break;
    }
  }

  function dessiner(ctx, ill, W, H, t, langue) {
    ctx.clearRect(0, 0, W, H);
    fond(ctx, W, H, ill.f, t);
    (ill.l || []).forEach((c) => {
      const n = c.e ? c.n || 1 : 1;
      for (let i = 0; i < n; i++) {
        const base = { x: (c.x == null ? 0.5 : c.x) * W, y: (c.y == null ? 0.5 : c.y) * H };
        const p = mouvement(c, t, W, H, i, n);
        if (p.alpha <= 0) continue;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(p.sc * (c.flip ? -1 : 1), p.sc);
        if (c.e) {
          const e = Array.isArray(c.e) ? c.e[Math.floor(t * (c.v || 1) * 1.2 + (c.ph || 0) * c.e.length) % c.e.length] : c.e;
          ctx.font = `${(c.s || 40) * H / 300}px ${POLICE_EMOJI}`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(e, 0, 0);
        } else {
          ctx.translate(-base.x, -base.y);
          forme(ctx, c, W, H, t, langue);
        }
        ctx.restore();
      }
    });
  }

  // Lance l'animation dans un canvas ; renvoie un objet pour la piloter.
  function animer(canvas, ill, langue) {
    const ctx = canvas.getContext('2d');
    let marche = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 2, dernier = performance.now(), id = 0;
    function taille() {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
    }
    function image(maintenant) {
      if (marche) t += Math.min(0.05, (maintenant - dernier) / 1000);
      dernier = maintenant;
      if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * Math.min(2, devicePixelRatio || 1))) taille();
      dessiner(ctx, ill, canvas.width, canvas.height, t, langue);
      id = requestAnimationFrame(image);
    }
    taille();
    id = requestAnimationFrame(image);
    return {
      arreter() { cancelAnimationFrame(id); },
      basculer() { marche = !marche; return marche; },
      get enMarche() { return marche; },
    };
  }

  window.SAGIO_ILLUS = { animer };
})();
