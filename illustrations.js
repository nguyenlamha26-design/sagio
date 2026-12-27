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
//   barre {x,y,w,h,c,de,a}  demi {x,y,r,c}        texte {x,y,txt,c,s,b}  (txt : texte ou {fr,en,vi,es})
// Les tailles r, rx, lw, amp, sz sont des fractions de la hauteur (r: .1 = 10 % de la hauteur).
//
// Les décors et les objets sont des rendus 3D faits avec Blender (dossier rendus/,
// scènes dans outils/blender/). Tant qu'une image n'est pas là, le dessin simple la remplace.
(function () {
  // Emoji → rendu 3D (rendus/objets/<nom>.webp)
  const OBJETS = {
    '☀️': 'soleil', '💧': 'goutte', '🌍': 'terre', '🔥': 'feu', '🐟': 'poisson', '🐠': 'clown', '🌳': 'arbre', '🌲': 'sapin',
    '🌴': 'palmier', '🐦': 'oiseau', '💨': 'vent', '🌿': 'herbe', '🍃': 'feuille', '🌱': 'pousse', '🛰️': 'satellite',
    '⭐': 'etoile', '🦠': 'microbe', '✈️': 'avion', '📱': 'telephone', '🌀': 'tourbillon', '🪨': 'rocher', '🌧️': 'pluie',
    '🚗': 'voiture', '☁️': 'nuage', '🧊': 'glacon', '🏠': 'maison', '⛵': 'voilier', '🐜': 'fourmi', '🥚': 'oeuf', '🧠': 'cerveau',
    '❄️': 'flocon', '🌙': 'croissant', '🦀': 'crabe', '🐚': 'coquillage', '🌼': 'fleur', '🍄': 'champignon', '🌋': 'volcan',
    '💥': 'explosion', '⛈️': 'orage', '❤️': 'coeur', '💡': 'ampoule', '🦐': 'crevette', '🐝': 'abeille', '⚡': 'eclair',
    '🌊': 'vague', '🪸': 'corail', '🌡️': 'thermometre', '💎': 'diamant', '☄️': 'comete', '🏔️': 'montagne', '⛰️': 'mont',
    '🚢': 'paquebot', '🐧': 'manchot', '🎈': 'ballon', '🚀': 'fusee', '🔭': 'telescope', '🔍': 'loupe', '🍂': 'feuilles',
    '☕': 'tasse', '🪐': 'saturne', '🧲': 'aimant', '🪣': 'seau', '🔋': 'batterie', '🌵': 'cactus', '🍎': 'pomme', '🫧': 'bulles',
    '📡': 'antenne', '💻': 'ordinateur', '🌕': 'lune', '😂': 'v-larmes', '🤣': 'v-roule', '😊': 'v-ravi', '😌': 'v-serein',
    '😋': 'v-miam', '😛': 'v-langue', '😗': 'v-bisou', '😎': 'v-lunettes', '😳': 'v-gene', '😱': 'v-peur', '😢': 'v-pleure',
    '😣': 'v-peine', '😖': 'v-confus', '😠': 'v-fache', '😅': 'v-sueur', '😪': 'v-somnole', '😴': 'v-dort', '🥱': 'v-baille',
    '😷': 'v-masque', '🤒': 'v-fievre', '🤧': 'v-mouche', '🤢': 'v-nausee', '🥵': 'v-chaud', '🥶': 'v-froid',
    '😵‍💫': 'v-vertige', '🤤': 'v-bave', '🤔': 'v-pense', '🤨': 'v-doute', '🙃': 'v-envers', '🤫': 'v-chut', '🤠': 'v-cowboy',
    '😮‍💨': 'v-souffle', '🌝': 'lune-visage', '🌞': 'soleil-visage', '👻': 'fantome', '👽': 'extraterrestre', '🤖': 'robot',
    '👾': 'monstre-pixel', '☠️': 'crane', '🎃': 'citrouille', '🧍': 'debout', '🚶': 'marche', '🏃': 'court', '🙋': 'leve-main',
    '🧑': 'personne', '👶': 'bebe', '🧒': 'enfant', '👧': 'fille', '👦': 'garcon', '👩': 'femme', '👨': 'homme',
    '👴': 'grand-pere', '👵': 'grand-mere', '👤': 'silhouette', '🗣️': 'parle', '🏄': 'surf', '🏊': 'nage', '🚲': 'velo',
    '🚴': 'cycliste', '🤸': 'roue-gym', '🧗': 'escalade', '🏋️': 'halteres', '⛷️': 'ski', '🛏️': 'lit', '🛌': 'au-lit',
    '🛶': 'canoe', '🚣': 'rameur', '🧘': 'meditation', '🧖': 'sauna', '🧚': 'fee', '🧜': 'sirene', '🕵️': 'detective',
    '🧑‍💻': 'informaticien', '👩‍💻': 'informaticienne', '👨‍💻': 'informaticien-h', '🧑‍🌾': 'fermier', '🧑‍🔧': 'mecanicien',
    '🤿': 'plongee', '🫂': 'calin', '✋': 'main', '🖐️': 'main-ouverte', '🤚': 'main-dos', '☝️': 'index', '👆': 'doigt-haut',
    '👇': 'doigt-bas', '👉': 'doigt-droite', '👌': 'main-ok', '🤞': 'doigts-croises', '🤏': 'pincer', '👊': 'poing',
    '👋': 'coucou', '👍': 'pouce', '🤝': 'poignee-main', '✍️': 'ecrire', '💪': 'biceps', '🦾': 'bras-robot', '🦵': 'jambe',
    '🦶': 'pied', '👣': 'traces', '👁️': 'oeil', '👀': 'yeux', '👂': 'oreille', '👃': 'nez', '👄': 'bouche', '👅': 'langue',
    '🦷': 'dent', '🦴': 'os', '🫁': 'poumons', '🩸': 'sang', '💅': 'vernis', '🫀': 'coeur-organe', '🙂': 'v-sourit',
    '😀': 'v-content', '😄': 'v-joyeux', '😆': 'v-hilare', '😐': 'v-neutre', '😮': 'v-etonne', '😬': 'v-grimace', '😏': 'v-malin',
    '😟': 'v-inquiet', '🧑‍🚀': 'astronaute', '👩‍🚀': 'astronaute-f', '👨‍🚀': 'astronaute-h', '🤚🏻': 'main-1',
    '🤚🏼': 'main-2', '🤚🏽': 'main-3', '🤚🏾': 'main-4', '🤚🏿': 'main-5', '🐋': 'baleine', '🐳': 'baleine-souffle',
    '🦈': 'requin', '🐬': 'dauphin', '🦭': 'phoque', '🐙': 'pieuvre', '🦑': 'calmar', '🪼': 'meduse', '🐡': 'poisson-globe',
    '🦪': 'huitre', '🦞': 'homard', '🪰': 'mouche', '🦟': 'moustique', '🦋': 'papillon', '🐛': 'chenille', '🦗': 'grillon',
    '🪲': 'scarabee', '🐞': 'coccinelle', '🪳': 'cafard', '🕷️': 'araignee', '🦂': 'scorpion', '🪱': 'ver', '🐌': 'escargot',
    '🐢': 'tortue', '🐍': 'serpent', '🦎': 'lezard', '🐊': 'crocodile', '🐸': 'grenouille', '🦕': 'sauropode',
    '🦖': 'tyrannosaure', '🐉': 'dragon', '🐕': 'chien', '🐈': 'chat', '🐎': 'cheval', '🫏': 'ane', '🦓': 'zebre', '🐄': 'vache',
    '🐃': 'buffle', '🐑': 'mouton', '🐐': 'chevre', '🐖': 'cochon', '🐪': 'dromadaire', '🐫': 'chameau', '🦙': 'lama',
    '🦒': 'girafe', '🦌': 'cerf', '🐺': 'loup', '🐆': 'leopard', '🐅': 'tigre', '🐘': 'elephant', '🦛': 'hippopotame',
    '🦏': 'rhinoceros', '🐿️': 'ecureuil', '🦫': 'castor', '🦦': 'loutre', '🦡': 'blaireau', '🦨': 'mouffette', '🦝': 'raton',
    '🦘': 'kangourou', '🦔': 'herisson', '🐀': 'rat', '🐇': 'lapin', '🐒': 'singe', '🦧': 'orang-outan', '🦍': 'gorille',
    '🦥': 'paresseux', '🦇': 'chauve-souris', '🐶': 'tete-chien', '🐱': 'tete-chat', '😺': 'chat-content', '😿': 'chat-triste',
    '🐭': 'tete-souris', '🐹': 'tete-hamster', '🦊': 'tete-renard', '🐻': 'tete-ours', '🐻‍❄️': 'tete-ours-blanc',
    '🐨': 'tete-koala', '🐼': 'tete-panda', '🐯': 'tete-tigre', '🦁': 'tete-lion', '🐷': 'tete-cochon', '🐴': 'tete-cheval',
    '🦄': 'licorne', '🐔': 'tete-poule', '🙉': 'singe-sourd', '🐾': 'pattes', '🦅': 'aigle', '🕊️': 'colombe', '🦆': 'canard',
    '🪿': 'oie', '🦢': 'cygne', '🦩': 'flamant', '🦜': 'perroquet', '🐦‍⬛': 'corbeau', '🐓': 'coq', '🐣': 'poussin-oeuf',
    '🐥': 'poussin', '🦉': 'hibou', '🦚': 'paon', '🦤': 'dodo', '🌾': 'ble', '🌸': 'cerisier', '🌺': 'hibiscus', '🌷': 'tulipe',
    '🌻': 'tournesol', '🌹': 'rose', '🥀': 'fane', '🪻': 'jacinthe', '🪷': 'lotus', '☘️': 'trefle', '🍀': 'trefle4',
    '🪴': 'plante-pot', '🎋': 'bambou', '🎄': 'sapin-noel', '🍁': 'erable', '🪶': 'plume', '🪵': 'buche', '🍌': 'banane',
    '🍋': 'citron', '🍊': 'orange', '🥭': 'mangue', '🍏': 'pomme-verte', '🍐': 'poire', '🍇': 'raisin', '🍒': 'cerise',
    '🍓': 'fraise', '🍉': 'pasteque', '🥝': 'kiwi', '🥥': 'coco', '🥑': 'avocat', '🍅': 'tomate', '🌽': 'mais', '🥕': 'carotte',
    '🥔': 'patate', '🍠': 'patate-douce', '🧅': 'oignon', '🧄': 'ail', '🥒': 'concombre', '🥬': 'salade', '🥦': 'brocoli',
    '🌶️': 'piment', '🫛': 'petits-pois', '🫘': 'haricots', '🌰': 'chataigne', '🥜': 'cacahuete', '🫒': 'olive', '🫐': 'myrtille',
    '🍍': 'ananas', '🌎': 'terre-ameriques', '🌏': 'terre-asie', '🌐': 'globe', '🌌': 'galaxie', '🌪️': 'tornade', '🌅': 'aube',
    '🌈': 'arc-en-ciel', '⛅': 'eclaircie', '🌤️': 'beau-temps', '🌦️': 'giboulee', '🌩️': 'nuage-eclair', '🌠': 'etoile-filante',
    '✨': 'etincelles', '🌟': 'etoile-brillante', '⛱️': 'parasol', '🏖️': 'plage', '🏝️': 'ile', '🏕️': 'camping', '🏜️': 'desert',
    '🏞️': 'parc', '🗾': 'japon', '⛄': 'bonhomme-neige', '🪹': 'nid', '🪺': 'nid-oeufs', '🌑': 'lune-0', '🌒': 'lune-1',
    '🌓': 'lune-2', '🌔': 'lune-3', '🌖': 'lune-5', '🌗': 'lune-6', '🌘': 'lune-7', '🔴': 'boule-rouge', '🔵': 'boule-bleu',
    '🟢': 'boule-vert', '🟠': 'boule-orangee', '🟣': 'boule-violet', '⚫': 'boule-noir', '⚪': 'boule-blanc', '💙': 'coeur-bleu',
    '🤍': 'coeur-blanc', '💕': 'deux-coeurs', '🧂': 'sel', '🥛': 'lait', '🍞': 'pain', '🥖': 'baguette', '🥤': 'gobelet',
    '🍬': 'bonbon', '🍽️': 'couvert', '🍳': 'poele', '🥫': 'conserve', '🥄': 'cuillere', '🍲': 'marmite', '🥣': 'bol',
    '🍚': 'riz', '🍜': 'nouilles', '🍝': 'spaghetti', '🥗': 'salade-bol', '🧀': 'fromage', '🍖': 'viande-os', '🥩': 'steak',
    '🍾': 'champagne', '🍶': 'sake', '🍷': 'vin', '🍵': 'the', '🫖': 'theiere', '🍫': 'chocolat', '🍯': 'miel', '🎂': 'gateau',
    '🧁': 'cupcake', '🍦': 'glace', '🍨': 'coupe-glace', '🍪': 'biscuit', '🍟': 'frites', '🍮': 'flan', '🧃': 'jus',
    '🧋': 'the-bulles', '🧈': 'beurre', '🍙': 'onigiri', '🥢': 'baguettes', '🍿': 'popcorn', '🍭': 'sucette', '🌯': 'burrito',
    '🥧': 'tarte', '🫙': 'bocal', '🏺': 'amphore', '🧴': 'flacon', '🧼': 'savon', '🔨': 'marteau', '⛏️': 'pioche',
    '✂️': 'ciseaux', '🔩': 'vis', '🪛': 'tournevis', '🪚': 'scie', '⏰': 'reveil', '⏱️': 'chrono', '🕰️': 'pendule', '⌚': 'montre',
    '⏳': 'sablier', '📅': 'calendrier', '📄': 'page', '📝': 'note', '✏️': 'crayon', '🖋️': 'stylo-plume', '🗒️': 'bloc-notes',
    '📜': 'parchemin', '📚': 'livres', '📖': 'livre-ouvert', '🗂️': 'dossiers', '✉️': 'enveloppe', '📎': 'trombone',
    '📍': 'repere', '📏': 'regle', '📦': 'colis', '🛍️': 'sacs', '🔑': 'cle', '🔒': 'cadenas', '🔓': 'cadenas-ouvert',
    '🔐': 'cadenas-cle', '🕯️': 'bougie', '🔦': 'torche', '🔔': 'cloche', '📷': 'photo', '📸': 'photo-flash', '👑': 'couronne',
    '🧸': 'nounours', '👓': 'lunettes', '🕶️': 'lunettes-soleil', '🥽': 'lunettes-protection', '💉': 'seringue', '💊': 'gelule',
    '🩹': 'pansement', '🩺': 'stethoscope', '🔬': 'microscope', '🧪': 'eprouvette', '⚗️': 'alambic', '🧬': 'adn', '⚛️': 'atome',
    '🧮': 'boulier', '⚖️': 'balance', '🧭': 'boussole', '⚙️': 'engrenage', '🎧': 'casque-audio', '🔊': 'son', '🔇': 'muet',
    '🎵': 'note-musique', '🎶': 'notes-musique', '🎮': 'manette', '🚨': 'gyrophare', '🚿': 'douche', '🚰': 'robinet',
    '🚽': 'toilettes', '🧻': 'papier-toilette', '🪥': 'brosse-dents', '🪞': 'miroir', '🪟': 'fenetre', '🖼️': 'tableau',
    '💺': 'siege', '📺': 'television', '🖥️': 'ecran', '⌨️': 'clavier', '🖱️': 'souris-ordi', '💾': 'disquette',
    '☎️': 'telephone-fixe', '📻': 'radio', '🎙️': 'micro-studio', '🎤': 'micro', '🎬': 'clap', '🎥': 'camera', '🎨': 'palette',
    '🎻': 'violon', '🎸': 'guitare', '🥁': 'tambour', '👕': 'tee-shirt', '🧥': 'manteau', '👔': 'chemise', '👖': 'jean',
    '🧤': 'gants', '🧦': 'chaussettes', '👟': 'basket', '🥾': 'botte', '⛸️': 'patin', '🎩': 'haut-forme', '👒': 'chapeau',
    '⛑️': 'casque-secours', '🧵': 'fil', '🧶': 'laine', '💍': 'bague', '☂️': 'parapluie', '⚽': 'football', '🎾': 'tennis',
    '🏈': 'rugby', '🎯': 'cible', '⛳': 'golf', '🥅': 'but', '🏅': 'medaille', '🪀': 'yoyo', '🪃': 'boomerang',
    '🪁': 'cerf-volant', '🛡️': 'bouclier', '🗡️': 'dague', '🏹': 'arc', '🎣': 'peche', '🪝': 'crochet', '🪂': 'parachute',
    '🎆': 'feu-artifice', '🎇': 'cierge', '🎉': 'fete', '🚙': 'suv', '🏎️': 'formule1', '🚚': 'camion', '🚛': 'poids-lourd',
    '🛻': 'pick-up', '🚒': 'pompiers', '🚑': 'ambulance', '🚜': 'tracteur', '🚂': 'locomotive', '🚃': 'wagon', '🚆': 'train',
    '🚄': 'tgv', '🚅': 'shinkansen', '🚁': 'helicoptere', '🛩️': 'avionnette', '🛸': 'soucoupe', '🛵': 'scooter',
    '🚤': 'hors-bord', '🛞': 'pneu', '🎢': 'montagnes-russes', '🎡': 'grande-roue', '🏙️': 'ville', '🏢': 'bureau', '🏭': 'usine',
    '🗼': 'tour', '🏛️': 'temple', '🏰': 'chateau', '🏘️': 'maisons', '🏡': 'maison-jardin', '🏚️': 'maison-ruine', '🛖': 'hutte',
    '🏟️': 'stade', '⛲': 'fontaine', '🏗️': 'grue', '🗽': 'liberte', '🗿': 'moai', '🕳️': 'trou', '⛽': 'essence',
    '🧯': 'extincteur', '🛢️': 'baril', '🗜️': 'presse', '🧱': 'briques', '🗺️': 'carte', '🪙': 'piece', '🔌': 'prise',
    '❓': 'question', '❗': 'exclamation', '❌': 'croix', '✅': 'coche', '🚫': 'interdit', '⛔': 'sens-interdit', '🛑': 'stop',
    '⚠️': 'attention', '🔺': 'triangle', '☢️': 'radioactif', '💠': 'losange', '🔷': 'losange-bleu', '🔶': 'losange-orange',
    '🟥': 'carre-rouge', '⬡': 'hexagone', '✳️': 'asterisque', '🔄': 'rotation', '🔁': 'repeter', '♻️': 'recyclage',
    '♨️': 'source-chaude', '💤': 'zzz', '💭': 'pensee', '💦': 'gouttelettes', '🔪': 'couteau', '🎲': 'de', '🔗': 'lien',
    '❔': 'logo', '🕐': 'heure-1', '🕑': 'heure-2', '🕒': 'heure-3', '🕔': 'heure-5', '🕕': 'heure-6', '🕘': 'heure-9',
    '🕛': 'heure-12', '📕': 'livre-rouge', '📗': 'livre-vert', '📘': 'livre-bleu', '📙': 'livre-orange', '1️⃣': 'chiffre-1',
    '2️⃣': 'chiffre-2', '3️⃣': 'chiffre-3', '👗': 'robe', '🖤👗': 'robe-noire', '👠': 'talon-aiguille', '👰': 'mariee',
    '🤵': 'marie', '👘': 'kimono', '🥻': 'sari', '👙': 'bikini', '👜': 'sac-main', '👛': 'porte-monnaie', '🪡': 'aiguille',
    '👞': 'chaussure-ville', '💄': 'rouge-levres', '🚔': 'police', '👮': 'policier', '🧑‍⚖️': 'juge', '🧑‍🔬': 'scientifique',
    '🧑‍🍳': 'cuisinier', '🧑‍🎤': 'chanteur', '🥷': 'ninja', '🧔': 'barbu', '👸': 'princesse', '🤴': 'prince',
    '🥷👘': 'samourai', '👸🐍': 'cleopatre', '🧙': 'mage', '🧛': 'vampire', '🙅': 'refus', '🙇': 'courbette', '💃': 'danseuse',
    '👥': 'groupe', '💬': 'bulle', '😰': 'v-angoisse', '😨': 'v-effroi', '🤕': 'v-blesse', '🤐': 'v-muet', '😍': 'v-amoureux',
    '😵': 'v-etourdi', '🤬': 'v-jure', '💀': 'tete-mort', '👹': 'ogre', '💢': 'colere', '🤟': 'main-amour', '🙏': 'mains-jointes',
    '👏': 'applaudir', '📒': 'carnet', '📂': 'dossier-ouvert', '📋': 'presse-papiers', '🩻': 'radiographie', '🧳': 'valise',
    '💵': 'billet', '💸': 'argent-vole', '💰': 'sac-argent', '🏦': 'banque', '💳': 'carte-banque', '🧾': 'ticket',
    '🏷️': 'etiquette', '🎟️': 'billet-entree', '📈': 'courbe-haut', '📉': 'courbe-bas', '🖨️': 'imprimante', '🛒': 'chariot',
    '🏪': 'magasin', '🏫': 'ecole', '🏥': 'hopital', '🚪': 'porte', '📢': 'porte-voix', '📰': 'journal', '🚦': 'feux',
    '🚌': 'bus', '🪦': 'tombe', '⚓': 'ancre', '🧹': 'balai', '🍕': 'pizza', '🥐': 'viennoiserie', '🥪': 'sandwich',
    '🍴': 'couverts', '🥞': 'crepes', '🍣': 'sushi', '🍩': 'beignet', '🍑': 'fruit-peche', '🥂': 'flutes', '🥮': 'gateau-lune',
    '🎭': 'masques', '🖌️': 'pinceau', '🎺': 'trompette', '🎹': 'piano', '🩰': 'chaussons', '🏮': 'lanterne', '🏆': 'coupe',
    '🥇': 'medaille-or', '⚔️': 'epees', '🏀': 'basketball', '🏉': 'ballon-rugby', '🥊': 'gant-boxe', '🥋': 'judogi',
    '🏒': 'crosse', '🏸': 'volant', '🏁': 'drapeau-damier', '🥌': 'curling', '🛹': 'skate', '🎁': 'cadeau', '🔮': 'boule-cristal',
    '🎅': 'pere-noel', '🧧': 'enveloppe-rouge', '🪔': 'lampe-huile', '🕌': 'mosquee', '🐈‍⬛': 'chat-noir', '🐂': 'boeuf',
    '🧨': 'petard', '🚕': 'taxi', '🦤🇦🇺': 'emeu', '🪑': 'chaise', '✊🏿': 'poing-leve', '🧝': 'elfe', '⚾': 'baseball',
    '🌉': 'pont', '🗝️': 'cle-ancienne', '🐲': 'dragon-feu', '🎠': 'cheval-troie', '🐦‍🔥': 'phenix', '🧲🐎': 'fer-cheval',
    '🤯': 'v-explose', '♾️': 'moebius', '🖍️': 'craie-cire', '⛵🧔': 'drakkar', '⛵👑': 'galion', '🏠🌬️': 'moulin',
    '🚢🐙': 'sous-marin', '📰🍇': 'presse-gutenberg', '👠💎': 'pantoufle-verre', '🧟': 'monstre-vert', '🦄🐋': 'narval',
    '⛪': 'eglise', '🕌🤍': 'taj-mahal', '🏟️🏛️': 'colisee', '🕰️🏰': 'big-ben', '👹🪨': 'gargouille', '🧊🏠': 'igloo',
    '⛵🎭': 'opera-sydney', '🏯': 'chateau-japonais', '🎈🚢': 'dirigeable', '🔺💎': 'pyramide-verre', '🧅⛪': 'saint-basile',
    '⛺⚪': 'yourte', '🧍✝️': 'christ-redempteur', '🦖🪶': 'raptor-plumes', '🦕🦏': 'triceratops', '🦕🔺': 'stegosaure',
    '🦕🛡️': 'ankylosaure', '🦖⛵': 'spinosaure', '🦕🪽': 'pterosaure', '🐏🦕': 'pachycephalosaure', '🦕🎺': 'parasaurolophus',
    '🦣': 'mammouth', '🐯🦷': 'smilodon', '🦬': 'bison', '🦌🗡️': 'saola', '🪰💧': 'libellule', '🪲🪨': 'trilobite',
    '🥚🧵': 'cocon', '🦋🧡': 'monarque', '🏳️': 'drapeau-blanc', '🚩': 'fanion', '⛵☠️': 'bateau-pirate', '🕊️📄': 'grue-origami',
    '👨‍🎨': 'artiste', '👩‍🎓': 'diplomee', '🎶🐑': 'cornemuse', '🃏': 'joker', '🥨': 'bretzel', '🥠': 'biscuit-fortune',
    '🥟': 'ravioli', '🫑': 'poivron', '🍔': 'hamburger', '🪒': 'rasoir', '🗑️': 'poubelle', '🧢': 'casquette', '🧺': 'panier',
    '♟️': 'pion', '🧊🎨': 'rubiks-cube', '🧱🔴': 'brique-jouet', '🪓': 'hache', '🎳': 'bowling', '🧩': 'puzzle',
    '🕹️': 'joystick', '🎰': 'machine-sous', '🪆': 'matriochka', '🗳️': 'urne', '🚇': 'metro', '🐦‍⬛🩺': 'medecin-peste',
    '🧥🖤': 'blouson-cuir', '🏍️': 'moto', '💂': 'garde-royale', '🧷': 'epingle-nourrice', '🪖': 'casque-militaire',
    '🎒': 'sac-a-dos', '🧽': 'eponge', '🤡': 'v-clown', '🛁': 'baignoire', '🦸': 'super-heros', '🍼': 'biberon',
    '🕸️🪶': 'attrape-reves', '🏏': 'cricket', '🤺': 'escrimeur', '✈️🔺': 'concorde', '🪧': 'pancarte', '🎈🧺': 'montgolfiere',
    '🛷': 'luge', '👒🎋': 'non-la', '🥁🌟': 'trong-dong', '👩‍⚖️': 'avocate', '🧥🔴': 'sweat-capuche', '💿🖤': 'vinyle',
    '💿': 'cd', '🎷': 'saxophone', '⏱️🎵': 'metronome', '🥁🥁': 'batterie-musique', '🎸🌺': 'ukulele', '🛢️🎵': 'steelpan',
    '🪵🎵': 'didgeridoo', '🎶📦': 'boite-musique', '🦜🤍': 'cacatoes', '📯': 'cor-alpes', '🟩📝': 'tableau-vert',
    '🎓': 'chapeau-diplome', '🍱': 'plateau-repas', '🧒🔺': 'bonnet-ane', '🎒🇯🇵': 'randoseru',
  };
  // Rendus animés : une bande d'images carrées côte à côte
  const BANDES = { terre: { n: 24, v: 4, fondu: true }, feu: { n: 12, v: 12 } };
  const images = {};
  function rendu(chemin) {
    let i = images[chemin];
    if (!i) { i = images[chemin] = new Image(); i.decoding = 'async'; i.src = 'rendus/' + chemin + '.webp'; }
    return i.complete && i.naturalWidth ? i : null;
  }
  const nomObjet = (e) => OBJETS[e] || OBJETS[e.replace(/[\uFE0E\uFE0F]/g, '')] || OBJETS[e.replace(/\uFE0E/g, '') + '\uFE0F'];
  const objet = (e) => (nomObjet(e) ? 'objets/' + nomObjet(e) : null);
  // Découpe un texte en morceaux : [texte] ou [emoji, image 3D]
  const decoupeur = window.Intl && Intl.Segmenter ? new Intl.Segmenter('fr', { granularity: 'grapheme' }) : null;
  const EMOJI = /[\u2190-\u2BFF\u{1F000}-\u{1FAFF}\u20E3]/u;
  const memoire = new Map();
  function morceaux(s) {
    if (!EMOJI.test(s)) return [[s]];
    let r = memoire.get(s);
    if (r) return r;
    r = [];
    for (const g of decoupeur ? [...decoupeur.segment(s)].map((x) => x.segment) : Array.from(s)) {
      const o = EMOJI.test(g) && objet(g);
      if (o) r.push([g, o]);
      else if (r.length && !r[r.length - 1][1]) r[r.length - 1][0] += g;
      else r.push([g]);
    }
    memoire.set(s, r);
    return r;
  }
  // Images dont une illustration a besoin
  function besoins(ill) {
    const l = ['fonds/' + (FONDS[ill.f] ? ill.f : 'ciel')];
    (ill.l || []).forEach((c) => [].concat(c.e || []).forEach((e) => { if (objet(e) && !(Array.isArray(c.e) && !c.e.every(objet))) l.push(objet(e)); }));
    (ill.l || []).forEach((c) => {
      if (c.t === 'texte') (typeof c.txt === 'object' ? Object.values(c.txt) : [String(c.txt)]).forEach((s) => morceaux(s).forEach((m) => m[1] && l.push(m[1])));
    });
    return [...new Set(l)];
  }

  const FONDS = {
    ciel: ['#5fb8f5', '#d4efff'], nuit: ['#080c2a', '#263070'], espace: ['#02030d', '#15113a'],
    mer: ['#6cc4f7', '#dff4ff'], terre: ['#7cc8f7', '#e2f5ff'], desert: ['#ffcf8a', '#fff1d6'],
    neige: ['#bcd9f7', '#f4f9ff'], labo: ['#eceffd', '#d5daf5'], corps: ['#ffe3eb', '#ffc9d8'],
    foret: ['#b9e8c4', '#effbf1'], coucher: ['#ff8a5c', '#ffd59a'], abysse: ['#0c6a9c', '#010d1f'],
    sombre: ['#1a1740', '#2f2870'], salle: ['#fbe6d2', '#e2b588'], scene: ['#6e1020', '#3a0c14'],
    stade: ['#58b4f2', '#4fae5c'], ville: ['#7cc2f5', '#d9dfe8'],
  };
  // Décors chargés : voile clair, et contour autour des textes pour qu’ils restent lisibles
  const VOILE = { salle: 'rgba(255,248,240,.34)', ville: 'rgba(240,247,255,.26)', stade: 'rgba(225,240,255,.26)' };
  let fondCourant = '';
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

  // Décor 3D : léger mouvement de caméra, et l'eau ondule sous l'horizon
  function decor(ctx, W, H, f, t, im) {
    const iw = im.naturalWidth, ih = im.naturalHeight, marge = 0.03, dw = W * (1 + marge), dx = -W * marge / 2 * (1 + 0.8 * Math.sin(t * 0.25));
    ctx.drawImage(im, dx, 0, dw, H);
    if (SOL[f] && SOL[f].vague) {
      const y0 = SOL[f].y + 0.01, n = 44;
      for (let i = 0; i < n; i++) {
        const p = i / n, y = y0 + (1 - y0) * p, h = (1 - y0) / n;
        const d = Math.sin(t * 1.6 + p * 26) * W * 0.004 * (0.25 + p) + Math.sin(t * 0.9 + p * 11) * W * 0.003 * p;
        const dy = Math.sin(t * 1.3 + p * 15) * 0.006 * p;
        ctx.drawImage(im, 0, Math.min(ih - 2, (y + dy) * ih), iw, h * ih + 1, dx + d, y * H, dw, h * H + 1);
      }
    }
  }

  function fond(ctx, W, H, f, t) {
    const im = rendu('fonds/' + (FONDS[f] ? f : 'ciel'));
    const [c1, c2] = FONDS[f] || FONDS.ciel;
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (im) decor(ctx, W, H, f, t, im);
    fondCourant = f;
    if (im && VOILE[f]) { ctx.fillStyle = VOILE[f]; ctx.fillRect(0, 0, W, H); }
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
    if (sol && !im) {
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

  // Volume : lumière en haut à gauche, ombre en bas à droite (couleurs pleines et pas trop sombres)
  function plein(col) {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(col);
    if (!m) return false;
    const h = m[1].length === 3 ? [...m[1]].map((x) => x + x).join('') : m[1];
    return parseInt(h.slice(0, 2), 16) + parseInt(h.slice(2, 4), 16) + parseInt(h.slice(4), 16) > 110;
  }
  function volumeBoule(ctx, x, y, r) {
    let g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,.38)'); g.addColorStop(0.45, 'rgba(255,255,255,0)');
    g.addColorStop(0.6, 'rgba(10,10,50,0)'); g.addColorStop(1, 'rgba(10,10,50,.38)');
    ctx.fillStyle = g; ctx.fill();
    if (r < 6) return;
    g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.48, 0, x - r * 0.4, y - r * 0.48, r * 0.3);
    g.addColorStop(0, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fill();
  }
  function volumeBloc(ctx, x, y, w, h) {
    const debout = h > w * 1.6;
    const g = debout ? ctx.createLinearGradient(x, 0, x + w, 0) : ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, 'rgba(255,255,255,.26)'); g.addColorStop(0.35, 'rgba(255,255,255,.04)'); g.addColorStop(1, 'rgba(10,10,50,.24)');
    ctx.fillStyle = g; ctx.fill();
  }
  // Trait rond : un filet clair par-dessus
  function reflet(ctx, lw, tracer) {
    if (lw < 3 || !plein(ctx.strokeStyle)) return;
    ctx.save(); ctx.translate(-lw * 0.12, -lw * 0.2); ctx.lineWidth = lw * 0.3; ctx.strokeStyle = 'rgba(255,255,255,.45)'; tracer(); ctx.restore();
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
        if (!c.trait && plein(col)) volumeBloc(ctx, X(c.x), Y(c.y), X(c.w), Y(c.h));
        break;
      }
      case 'cercle':
        ctx.beginPath(); ctx.arc(X(c.x), Y(c.y), (c.r || 0.1) * H, 0, 7);
        c.trait ? ctx.stroke() : ctx.fill();
        if (!c.trait && plein(col)) volumeBoule(ctx, X(c.x), Y(c.y), (c.r || 0.1) * H);
        break;
      case 'demi': // moitié droite d'un disque (côté nuit d'une planète)
        ctx.beginPath(); ctx.arc(X(c.x), Y(c.y), c.r * H, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill();
        break;
      case 'anneau':
        ctx.beginPath(); ctx.ellipse(X(c.x), Y(c.y), (c.rx || 0.3) * H, (c.ry || 0.1) * H, c.rot || 0, 0, 7); ctx.stroke();
        reflet(ctx, lw, () => ctx.stroke());
        break;
      case 'ligne':
        if (c.dash) ctx.setLineDash([lw * 2, lw * 2]);
        ctx.beginPath(); ctx.moveTo(X(c.x), Y(c.y)); ctx.lineTo(X(c.x2), Y(c.y2)); ctx.stroke();
        reflet(ctx, lw, () => ctx.stroke());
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
        reflet(ctx, lw, () => ctx.stroke());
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
        ecrire(ctx, String(texte(c.txt, langue)), X(c.x), Y(c.y), (c.s || 18) * H / 300);
        break;
    }
  }

  // Écrit un texte centré, en remplaçant ses emojis par leur rendu 3D
  function contour(ctx, s, x, y, px) {
    if (!VOILE[fondCourant] && fondCourant !== 'scene') return;
    const n = parseInt(String(ctx.fillStyle).slice(1, 7), 16), clair = ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) > 150;
    ctx.lineWidth = Math.max(2, px * 0.22); ctx.lineJoin = 'round';
    ctx.strokeStyle = clair ? 'rgba(24,26,60,.62)' : 'rgba(255,255,255,.82)';
    ctx.strokeText(s, x, y);
  }
  function ecrire(ctx, s, x, y, px) {
    const p = morceaux(s);
    if (p.length === 1 && !p[0][1]) { contour(ctx, s, x, y, px); ctx.fillText(s, x, y); return; }
    const l = p.map((m) => (m[1] ? px * 1.35 : ctx.measureText(m[0]).width));
    let g = x - l.reduce((a, b) => a + b, 0) / 2;
    ctx.textAlign = 'left';
    p.forEach((m, i) => {
      const v = m[1] && vignette(m[0], Math.max(4, Math.round(px)));
      if (v) ctx.drawImage(v, 0, 0, v.cote, v.cote, g + l[i] / 2 - v.cote / 2, y - v.cote / 2, v.cote, v.cote);
      else if (!m[1]) { contour(ctx, m[0], g, y, px); ctx.fillText(m[0], g, y); }
      g += l[i];
    });
  }

  // Remplace les emojis de la page par leur rendu 3D (icônes de l'interface)
  function habiller(racine) {
    const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT), noeuds = [];
    while (w.nextNode()) if (EMOJI.test(w.currentNode.data)) noeuds.push(w.currentNode);
    noeuds.forEach((n) => {
      if (n.parentElement.closest('script, style, title, option, .emoji-brut')) return;
      const p = morceaux(n.data);
      if (!p.some((m) => m[1] && !BANDES[nomObjet(m[0])])) return;
      const f = document.createDocumentFragment();
      p.forEach((m) => {
        if (!m[1] || BANDES[nomObjet(m[0])]) { f.append(m[0]); return; }
        const i = document.createElement('img');
        i.className = 'icone3d'; i.alt = ''; i.width = i.height = 24; i.decoding = 'async';
        i.onerror = () => i.replaceWith(Object.assign(document.createElement('span'), { className: 'emoji-brut', textContent: m[0] }));
        i.src = 'rendus/' + m[1] + '.webp';
        f.append(i);
      });
      n.replaceWith(f);
    });
  }
  new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach((n) => {
    if (n.nodeType === 1) habiller(n);
    else if (n.nodeType === 3 && n.parentElement && EMOJI.test(n.data)) habiller(n.parentElement);
  }))).observe(document.documentElement, { childList: true, subtree: true });
  if (document.body) habiller(document.body);

  // Vignette d'un objet ou d'un emoji avec son ombre, gardée en mémoire à la bonne taille
  let vignettes = new Map();
  function vignette(e, px, simple) {
    const nom = simple ? null : objet(e), im = nom && rendu(nom);
    if (nom && !im && !images[nom].rate) return null;
    const cle = e + '|' + px + (im ? '|3d' : '');
    let v = vignettes.get(cle);
    if (v) return v;
    if (vignettes.size > 80) vignettes = new Map();
    const cote = Math.ceil(px * 1.7), bande = im && BANDES[nomObjet(e)], n = bande ? bande.n : 1, k = px * 1.22;
    v = document.createElement('canvas'); v.width = cote * n; v.height = cote;
    const c = v.getContext('2d');
    c.shadowColor = 'rgba(10,10,45,.38)'; c.shadowBlur = px * 0.1; c.shadowOffsetY = px * 0.06;
    if (im) {
      const f = im.naturalHeight;
      c.imageSmoothingQuality = 'high';
      for (let i = 0; i < n; i++) c.drawImage(im, i * f, 0, f, f, i * cote + (cote - k) / 2, (cote - k) / 2, k, k);
    } else {
      c.font = `${px}px ${POLICE_EMOJI}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(e, cote / 2, cote / 2);
    }
    v.bande = bande; v.cote = cote;
    vignettes.set(cle, v);
    return v;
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
        // la Terre tourne sur elle-même grâce à ses images, sans rouler
        const globe = c.e === '🌍' && [].concat(c.m || []).includes('tourne') && rendu('objets/terre');
        if (!globe) ctx.rotate(p.rot);
        ctx.scale(p.sc * (c.flip ? -1 : 1), p.sc);
        if (c.e) {
          const e = Array.isArray(c.e) ? c.e[Math.floor(t * (c.v || 1) * 1.2 + (c.ph || 0) * c.e.length) % c.e.length] : c.e;
          const v = vignette(e, Math.max(4, Math.round((c.s || 40) * H / 300)), Array.isArray(c.e) && !c.e.every(objet));
          if (v) {
            const b = v.bande, q = b ? t * b.v + (c.ph || 0) * b.n : 0, i = b ? Math.floor(q) % b.n : 0;
            const poser = (k) => ctx.drawImage(v, k * v.cote, 0, v.cote, v.cote, -v.cote / 2, -v.cote / 2, v.cote, v.cote);
            poser(i);
            if (b && b.fondu) { ctx.globalAlpha *= frac(q); poser((i + 1) % b.n); }
          }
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
    besoins(ill).forEach((n) => { rendu(n); images[n].onerror = () => { images[n].rate = true; }; });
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
