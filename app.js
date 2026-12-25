// SAGIO — les grandes questions « Pourquoi ? »
// Les questions sont dans donnees/*.js (une catégorie par fichier), chargées après ce fichier.
(function () {
  const LANGUES = ['fr', 'en', 'vi', 'es'];
  const NOMS_LANGUES = { fr: 'FR', en: 'EN', vi: 'VI', es: 'ES' };

  const TEXTES = {
    fr: {
      pause: 'Mettre l’animation en pause', lecture: 'Lancer l’animation',
      surtitre: '✨ Une encyclopédie des « pourquoi ? »',
      titre: 'Pourquoi le monde est-il comme ça ?',
      sousTitre: 'Les questions que se posent les curieux de tous les âges, expliquées simplement, avec un fait étonnant et la source pour aller plus loin.',
      recherche: 'Chercher une question : ciel, volcan, chat…',
      hasard: '🎲 Une question au hasard',
      favoris: '⭐ Mes favoris',
      toutes: 'Toutes',
      questions: 'questions', categories: 'catégories', langues: 'langues',
      resultat: (n) => (n === 1 ? '1 question' : n + ' questions'),
      aucune: 'Aucune question ne correspond. Essaie un autre mot !',
      aucunFavori: 'Pas encore de favori : touche l’étoile d’une question pour la garder ici.',
      leSaviezVous: '💡 Le savais-tu ?',
      source: '📚 Source :',
      precedente: '← Précédente', suivante: 'Suivante →',
      fermer: 'Fermer', partager: 'Copier le lien', ajouterFavori: 'Ajouter aux favoris', retirerFavori: 'Retirer des favoris',
      lienCopie: 'Lien copié !',
      themeClair: 'Passer en mode clair', themeSombre: 'Passer en mode sombre',
      esprit: 'SAGIO est inspiré de l’esprit des « 10 vạn câu hỏi vì sao » (Cent mille pourquoi). Les textes sont originaux, écrits pour ce site.',
      sources: 'Chaque réponse renvoie vers une source fiable (NASA, NOAA, Wikipédia…) pour vérifier et approfondir.',
      univers: '🪐 Retour à l’Univers créatif de Lam Ha',
    },
    en: {
      pause: 'Pause the animation', lecture: 'Play the animation',
      surtitre: '✨ An encyclopedia of “why?”',
      titre: 'Why is the world the way it is?',
      sousTitre: 'Questions curious minds of every age ask, explained simply, with a surprising fact and a source to dig deeper.',
      recherche: 'Search a question: sky, volcano, cat…',
      hasard: '🎲 Random question',
      favoris: '⭐ My favourites',
      toutes: 'All',
      questions: 'questions', categories: 'categories', langues: 'languages',
      resultat: (n) => (n === 1 ? '1 question' : n + ' questions'),
      aucune: 'No question matches. Try another word!',
      aucunFavori: 'No favourites yet: tap a question’s star to keep it here.',
      leSaviezVous: '💡 Did you know?',
      source: '📚 Source:',
      precedente: '← Previous', suivante: 'Next →',
      fermer: 'Close', partager: 'Copy link', ajouterFavori: 'Add to favourites', retirerFavori: 'Remove from favourites',
      lienCopie: 'Link copied!',
      themeClair: 'Switch to light mode', themeSombre: 'Switch to dark mode',
      esprit: 'SAGIO is inspired by the spirit of “10 vạn câu hỏi vì sao” (One Hundred Thousand Whys). All texts are original, written for this site.',
      sources: 'Every answer links to a reliable source (NASA, NOAA, Wikipedia…) to check and learn more.',
      univers: '🪐 Back to Lam Ha’s creative universe',
    },
    vi: {
      pause: 'Tạm dừng hoạt hình', lecture: 'Chạy hoạt hình',
      surtitre: '✨ Bách khoa những câu hỏi “Vì sao?”',
      titre: 'Vì sao thế giới lại như thế?',
      sousTitre: 'Những câu hỏi mà người tò mò ở mọi lứa tuổi đều thắc mắc, giải thích dễ hiểu, kèm một sự thật thú vị và nguồn để tìm hiểu thêm.',
      recherche: 'Tìm câu hỏi: bầu trời, núi lửa, mèo…',
      hasard: '🎲 Câu hỏi ngẫu nhiên',
      favoris: '⭐ Câu hỏi yêu thích',
      toutes: 'Tất cả',
      questions: 'câu hỏi', categories: 'chủ đề', langues: 'ngôn ngữ',
      resultat: (n) => n + ' câu hỏi',
      aucune: 'Không có câu hỏi nào phù hợp. Hãy thử từ khác nhé!',
      aucunFavori: 'Chưa có câu hỏi yêu thích: chạm vào ngôi sao của một câu hỏi để lưu lại đây.',
      leSaviezVous: '💡 Bạn có biết?',
      source: '📚 Nguồn:',
      precedente: '← Câu trước', suivante: 'Câu sau →',
      fermer: 'Đóng', partager: 'Sao chép liên kết', ajouterFavori: 'Thêm vào yêu thích', retirerFavori: 'Bỏ khỏi yêu thích',
      lienCopie: 'Đã sao chép liên kết!',
      themeClair: 'Chuyển sang chế độ sáng', themeSombre: 'Chuyển sang chế độ tối',
      esprit: 'SAGIO lấy cảm hứng từ tinh thần của bộ sách “10 vạn câu hỏi vì sao”. Mọi nội dung đều được viết mới cho trang này.',
      sources: 'Mỗi câu trả lời đều dẫn đến một nguồn đáng tin cậy (NASA, NOAA, Wikipedia…) để kiểm chứng và tìm hiểu sâu hơn.',
      univers: '🪐 Quay về Vũ trụ sáng tạo của Lam Ha',
    },
    es: {
      pause: 'Pausar la animación', lecture: 'Reproducir la animación',
      surtitre: '✨ Una enciclopedia de «¿por qué?»',
      titre: '¿Por qué el mundo es así?',
      sousTitre: 'Las preguntas que se hacen los curiosos de todas las edades, explicadas con sencillez, con un dato sorprendente y la fuente para saber más.',
      recherche: 'Busca una pregunta: cielo, volcán, gato…',
      hasard: '🎲 Pregunta al azar',
      favoris: '⭐ Mis favoritas',
      toutes: 'Todas',
      questions: 'preguntas', categories: 'categorías', langues: 'idiomas',
      resultat: (n) => (n === 1 ? '1 pregunta' : n + ' preguntas'),
      aucune: 'Ninguna pregunta coincide. ¡Prueba otra palabra!',
      aucunFavori: 'Aún no hay favoritas: toca la estrella de una pregunta para guardarla aquí.',
      leSaviezVous: '💡 ¿Sabías que…?',
      source: '📚 Fuente:',
      precedente: '← Anterior', suivante: 'Siguiente →',
      fermer: 'Cerrar', partager: 'Copiar enlace', ajouterFavori: 'Añadir a favoritas', retirerFavori: 'Quitar de favoritas',
      lienCopie: '¡Enlace copiado!',
      themeClair: 'Cambiar a modo claro', themeSombre: 'Cambiar a modo oscuro',
      esprit: 'SAGIO se inspira en el espíritu de «10 vạn câu hỏi vì sao» (Cien mil porqués). Todos los textos son originales, escritos para este sitio.',
      sources: 'Cada respuesta enlaza con una fuente fiable (NASA, NOAA, Wikipedia…) para comprobar y profundizar.',
      univers: '🪐 Volver al Universo creativo de Lam Ha',
    },
  };

  const CATEGORIES = [];
  const QUESTIONS = [];
  const etat = {
    langue: lireLangue(),
    categorie: 'toutes',
    recherche: '',
    favorisSeulement: false,
    favoris: new Set(JSON.parse(localStorage.getItem('sagio.favoris') || '[]')),
    liste: [], // questions affichées, dans l'ordre (sert à précédente / suivante)
    ouverte: null,
  };

  function lireLangue() {
    const enregistree = localStorage.getItem('sagio.langue');
    if (LANGUES.includes(enregistree)) return enregistree;
    const nav = (navigator.language || 'fr').slice(0, 2).toLowerCase();
    return LANGUES.includes(nav) ? nav : 'fr';
  }

  const $ = (id) => document.getElementById(id);
  const t = (cle) => TEXTES[etat.langue][cle];
  const sansAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

  // Source : { titre, url } ou 'wp:Titre_article' (Wikipédia en anglais)
  function source(s) {
    if (typeof s === 'string' && s.startsWith('wp:')) {
      const titre = s.slice(3);
      return { titre: 'Wikipedia — ' + titre.replace(/_/g, ' '), url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(titre).replace(/%2C/g, ',').replace(/%3A/g, ':') };
    }
    return s;
  }

  function ajouterQuestions(c, liste) {
    liste.forEach((q) => {
      q.source = source(q.source);
      const fiche = Object.assign({ cat: c }, q);
      if (ILLUS[q.id] && !fiche.ill) fiche.ill = ILLUS[q.id];
      QUESTIONS.push(fiche);
    });
  }

  function categorie(c) {
    CATEGORIES.push(c);
    const liste = c.questions;
    c.questions = [];
    ajouter(c.id, liste);
  }

  // Ajoute des questions à une catégorie déjà déclarée (fichiers donnees/*-2.js)
  function ajouter(id, liste) {
    const c = CATEGORIES.find((x) => x.id === id);
    if (!c) throw new Error('Catégorie inconnue : ' + id);
    c.questions.push(...liste);
    ajouterQuestions(c, liste);
  }

  // Illustrations des questions déclarées sans elles (donnees/illustrations-base.js)
  const ILLUS = {};
  function illustrer(table) {
    Object.assign(ILLUS, table);
    QUESTIONS.forEach((q) => { if (table[q.id] && !q.ill) q.ill = table[q.id]; });
  }

  // ---------- Affichage ----------
  function textesFixes() {
    document.documentElement.lang = etat.langue;
    document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
    $('recherche').placeholder = t('recherche');
    $('recherche').setAttribute('aria-label', t('recherche'));
    $('hasard').textContent = t('hasard');
    $('voir-favoris').textContent = t('favoris');
    $('fiche-prec').textContent = t('precedente');
    $('fiche-suiv').textContent = t('suivante');
    $('fiche-fermer').setAttribute('aria-label', t('fermer'));
    $('fiche-partager').textContent = '🔗';
    $('fiche-partager').title = t('partager');
    $('fiche-partager').setAttribute('aria-label', t('partager'));
    boutonTheme();

    const langues = document.querySelector('.langues');
    langues.innerHTML = '';
    LANGUES.forEach((l) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = NOMS_LANGUES[l];
      b.lang = l;
      b.setAttribute('aria-pressed', String(l === etat.langue));
      b.onclick = () => changerLangue(l);
      langues.appendChild(b);
    });

    $('chiffres').innerHTML =
      `<span><b>${QUESTIONS.length}</b>${t('questions')}</span>` +
      `<span><b>${CATEGORIES.length}</b>${t('categories')}</span>` +
      `<span><b>${LANGUES.length}</b>${t('langues')}</span>`;
  }

  function boutonsCategories() {
    const nav = $('categories');
    nav.innerHTML = '';
    const ajouter = (id, emoji, nom, n, couleur) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `<span aria-hidden="true">${emoji}</span>${nom} <small>${n}</small>`;
      if (couleur) b.style.setProperty('--c', couleur);
      b.setAttribute('aria-pressed', String(etat.categorie === id));
      b.onclick = () => { etat.categorie = id; boutonsCategories(); grille(); };
      nav.appendChild(b);
    };
    ajouter('toutes', '🌈', t('toutes'), QUESTIONS.length);
    CATEGORIES.forEach((c) => ajouter(c.id, c.emoji, c.nom[etat.langue], c.questions.length, c.couleur));
  }

  function filtrer() {
    const mots = sansAccents(etat.recherche.trim()).split(/\s+/).filter(Boolean);
    return QUESTIONS.filter((q) => {
      if (etat.categorie !== 'toutes' && q.cat.id !== etat.categorie) return false;
      if (etat.favorisSeulement && !etat.favoris.has(q.id)) return false;
      if (!mots.length) return true;
      const texte = sansAccents([q.q[etat.langue], q.r[etat.langue], q.fait[etat.langue], q.cat.nom[etat.langue]].join(' '));
      return mots.every((m) => texte.includes(m));
    });
  }

  function grille() {
    etat.liste = filtrer();
    const g = $('grille');
    g.innerHTML = '';
    $('resultat').textContent = t('resultat')(etat.liste.length);
    if (!etat.liste.length) {
      g.innerHTML = `<div class="vide verre"><span>${etat.favorisSeulement ? '⭐' : '🔭'}</span>${etat.favorisSeulement && !etat.recherche ? t('aucunFavori') : t('aucune')}</div>`;
      return;
    }
    etat.liste.forEach((q, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'carte verre';
      b.style.setProperty('--c', q.cat.couleur);
      b.style.animationDelay = Math.min(i * 25, 400) + 'ms';
      b.innerHTML =
        `<span class="carte-emoji" aria-hidden="true">${q.cat.emoji}</span>` +
        `<span class="carte-cat">${q.cat.nom[etat.langue]}</span>` +
        `<h3 class="carte-q">${q.q[etat.langue]}</h3>` +
        (etat.favoris.has(q.id) ? '<span class="carte-fav" aria-hidden="true">⭐</span>' : '');
      b.onclick = () => ouvrir(q);
      g.appendChild(b);
    });
  }

  // ---------- Fiche ----------
  function ouvrir(q, sansHistorique) {
    etat.ouverte = q;
    const f = $('fiche');
    f.style.setProperty('--c', q.cat.couleur);
    $('fiche-categorie').textContent = q.cat.emoji + ' ' + q.cat.nom[etat.langue];
    $('fiche-question').textContent = q.q[etat.langue];
    $('fiche-reponse').textContent = q.r[etat.langue];
    $('fiche-fait').textContent = q.fait[etat.langue];
    const s = $('fiche-source');
    s.href = q.source.url;
    s.textContent = q.source.titre + ' ↗';
    boutonFavori();
    lancerIllustration(q);
    const liste = etat.liste.includes(q) ? etat.liste : QUESTIONS;
    const i = liste.indexOf(q);
    $('fiche-prec').disabled = i <= 0;
    $('fiche-suiv').disabled = i >= liste.length - 1;
    $('fiche-prec').style.visibility = i <= 0 ? 'hidden' : 'visible';
    $('fiche-suiv').style.visibility = i >= liste.length - 1 ? 'hidden' : 'visible';
    if (!f.open) f.showModal();
    f.scrollTop = 0;
    if (!sansHistorique) history.replaceState(null, '', '#' + q.id);
  }

  function voisine(pas) {
    const liste = etat.liste.includes(etat.ouverte) ? etat.liste : QUESTIONS;
    const q = liste[liste.indexOf(etat.ouverte) + pas];
    if (q) ouvrir(q);
  }

  function fermer() {
    $('fiche').close();
  }

  let illustration = null;
  function lancerIllustration(q) {
    if (illustration) illustration.arreter();
    illustration = null;
    const boite = $('fiche-illus');
    boite.hidden = !q.ill || !window.SAGIO_ILLUS;
    if (boite.hidden) return;
    illustration = SAGIO_ILLUS.animer($('fiche-canvas'), q.ill, etat.langue);
    boutonPause();
  }

  function boutonPause() {
    const b = $('fiche-pause');
    const marche = illustration && illustration.enMarche;
    b.textContent = marche ? '⏸' : '▶';
    b.title = marche ? t('pause') : t('lecture');
    b.setAttribute('aria-label', b.title);
  }

  function boutonFavori() {
    const b = $('fiche-favori');
    const oui = etat.favoris.has(etat.ouverte.id);
    b.textContent = oui ? '⭐' : '☆';
    b.title = oui ? t('retirerFavori') : t('ajouterFavori');
    b.setAttribute('aria-label', b.title);
    b.setAttribute('aria-pressed', String(oui));
  }

  function basculerFavori() {
    const id = etat.ouverte.id;
    if (etat.favoris.has(id)) etat.favoris.delete(id); else etat.favoris.add(id);
    localStorage.setItem('sagio.favoris', JSON.stringify([...etat.favoris]));
    boutonFavori();
    grille();
  }

  function toast(message) {
    const el = $('toast');
    el.textContent = message;
    el.classList.add('visible');
    clearTimeout(toast.minuterie);
    toast.minuterie = setTimeout(() => el.classList.remove('visible'), 1800);
  }

  // ---------- Langue et thème ----------
  function changerLangue(l) {
    etat.langue = l;
    localStorage.setItem('sagio.langue', l);
    textesFixes();
    boutonsCategories();
    grille();
    if ($('fiche').open) ouvrir(etat.ouverte, true);
  }

  function boutonTheme() {
    const sombre = document.documentElement.dataset.theme === 'sombre';
    const b = $('theme');
    b.textContent = sombre ? '☀️' : '🌙';
    b.title = sombre ? t('themeClair') : t('themeSombre');
    b.setAttribute('aria-label', b.title);
  }

  function basculerTheme() {
    const nouveau = document.documentElement.dataset.theme === 'sombre' ? 'clair' : 'sombre';
    document.documentElement.dataset.theme = nouveau;
    localStorage.setItem('sagio.theme', nouveau);
    boutonTheme();
  }

  // ---------- Démarrage ----------
  function demarrer() {
    textesFixes();
    boutonsCategories();
    grille();

    $('recherche').addEventListener('input', (e) => { etat.recherche = e.target.value; grille(); });
    $('hasard').onclick = () => {
      const liste = etat.liste.length ? etat.liste : QUESTIONS;
      const autres = liste.filter((q) => q !== etat.ouverte);
      ouvrir(autres[Math.floor(Math.random() * autres.length)] || liste[0]);
    };
    $('voir-favoris').onclick = (e) => {
      etat.favorisSeulement = !etat.favorisSeulement;
      e.currentTarget.setAttribute('aria-pressed', String(etat.favorisSeulement));
      grille();
    };
    $('theme').onclick = basculerTheme;
    $('fiche-fermer').onclick = fermer;
    $('fiche-prec').onclick = () => voisine(-1);
    $('fiche-suiv').onclick = () => voisine(1);
    $('fiche-favori').onclick = basculerFavori;
    $('fiche-partager').onclick = () => {
      const lien = location.href.split('#')[0] + '#' + etat.ouverte.id;
      (navigator.clipboard ? navigator.clipboard.writeText(lien) : Promise.reject())
        .then(() => toast(t('lienCopie')))
        .catch(() => prompt(t('partager'), lien));
    };
    const f = $('fiche');
    $('fiche-pause').onclick = () => { if (illustration) { illustration.basculer(); boutonPause(); } };
    f.addEventListener('close', () => { if (illustration) illustration.arreter(); illustration = null; });
    f.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));
    f.addEventListener('click', (e) => { if (e.target === f) fermer(); }); // clic hors de la fiche
    document.addEventListener('keydown', (e) => {
      if (f.open) {
        if (e.key === 'ArrowLeft') voisine(-1);
        if (e.key === 'ArrowRight') voisine(1);
        return;
      }
      if (e.key === '/' && document.activeElement !== $('recherche')) { e.preventDefault(); $('recherche').focus(); }
    });

    // Lien direct vers une question : sagio/#ciel-bleu
    // lien direct collé dans une page SAGIO déjà ouverte
    window.addEventListener('hashchange', () => {
      const autre = QUESTIONS.find((q) => q.id === decodeURIComponent(location.hash.slice(1)));
      if (autre && (autre !== etat.ouverte || !$('fiche').open)) ouvrir(autre, true);
    });
    const id = decodeURIComponent(location.hash.slice(1));
    const q = QUESTIONS.find((x) => x.id === id);
    if (q) ouvrir(q, true);
  }

  window.SAGIO = { categorie, ajouter, illustrer, demarrer };
})();
