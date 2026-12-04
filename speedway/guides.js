/* Carnet Speedway 5 — fiches d'atelier et schémas.
   Schémas simplifiés dessinés pour l'app (pas des plans d'usine) : ils montrent l'ordre et la logique des pièces. */

const SVG = {};
const svgWrap = (vb, body) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="schema" role="img">${body}</svg>`;
const lbl = (x1, y1, x2, y2, t, anchor = 'start') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ld"/><circle cx="${x1}" cy="${y1}" r="3" class="dot"/><text x="${x2 + (anchor === 'end' ? -4 : 4)}" y="${y2 + 4}" text-anchor="${anchor}" class="tx">${t}</text>`;

SVG.side = svgWrap('-6 0 416 250', `
  <line x1="118" y1="40" x2="262" y2="58" class="part thick"/>
  <rect x="246" y="40" width="26" height="12" rx="3" class="part fill2"/>
  <line x1="258" y1="54" x2="282" y2="190" class="part thick"/>
  <rect x="268" y="150" width="20" height="30" rx="4" class="part fill2"/>
  <line x1="72" y1="196" x2="276" y2="196" class="part thick"/>
  <rect x="88" y="184" width="176" height="18" rx="5" class="part fill"/>
  <circle cx="294" cy="208" r="28" class="part"/><circle cx="294" cy="208" r="14" class="part fill2"/>
  <circle cx="62" cy="208" r="28" class="part"/><circle cx="62" cy="208" r="14" class="part fill2"/>
  <path d="M276 192 L300 200" class="part"/><path d="M88 192 L66 202" class="part"/>
  <rect x="78" y="176" width="20" height="10" rx="2" class="part fill2"/>
  <circle cx="294" cy="208" r="9" class="part disc"/>
  ${lbl(258, 46, 300, 18, 'Écran + gâchette')}
  ${lbl(140, 43, 40, 18, 'Poignées pliantes', 'start')}
  ${lbl(270, 120, 316, 110, 'Colonne')}
  ${lbl(278, 165, 316, 150, 'Pliage')}
  ${lbl(170, 193, 150, 238, 'Deck : batterie + contrôleurs')}
  ${lbl(300, 196, 330, 246, 'Roue AV')}
  ${lbl(62, 208, 10, 246, 'Roue AR')}
  ${lbl(290, 200, 330, 196, 'Susp. AV')}
  ${lbl(84, 182, 30, 150, 'Susp. AR')}
  ${lbl(294, 208, 345, 226, 'Disque')}
  ${lbl(98, 196, 60, 130, 'Port de charge')}
`);

SVG.wheel = svgWrap('0 0 380 170', `
  <line x1="10" y1="80" x2="350" y2="80" class="axe"/>
  <rect x="20" y="66" width="18" height="28" rx="3" class="part fill2"/>
  <rect x="48" y="62" width="8" height="36" rx="2" class="part"/>
  <rect x="68" y="30" width="16" height="100" rx="4" class="part fill"/>
  <rect x="98" y="40" width="6" height="80" rx="1" class="part disc"/>
  <rect x="118" y="20" width="124" height="120" rx="30" class="part"/>
  <rect x="140" y="46" width="80" height="68" rx="12" class="part fill2"/>
  <rect x="276" y="30" width="16" height="100" rx="4" class="part fill"/>
  <rect x="304" y="62" width="8" height="36" rx="2" class="part"/>
  <rect x="322" y="66" width="18" height="28" rx="3" class="part fill2"/>
  <path d="M180 80 C 200 150, 250 150, 270 160" class="cable"/>
  <text x="29" y="112" class="tx c">Écrou</text><text x="29" y="124" class="tx c">18</text>
  <text x="52" y="56" class="tx c">Rondelle</text>
  <text x="76" y="146" class="tx c">Bras</text>
  <text x="101" y="34" class="tx c">Disque</text>
  <text x="180" y="14" class="tx c">Pneu + jante</text>
  <text x="180" y="84" class="tx c">Moteur</text>
  <text x="284" y="146" class="tx c">Bras</text>
  <text x="300" y="165" class="tx c">Câble moteur → connecteur</text>
`);

SVG.rim = svgWrap('0 0 360 160', `
  <line x1="20" y1="80" x2="340" y2="80" class="axe"/>
  <ellipse cx="70" cy="80" rx="22" ry="62" class="part"/>
  <ellipse cx="70" cy="80" rx="12" ry="46" class="part fill2"/>
  <ellipse cx="150" cy="80" rx="16" ry="70" class="part fill"/>
  <rect x="190" y="38" width="44" height="84" rx="10" class="part fill2"/>
  <ellipse cx="274" cy="80" rx="16" ry="70" class="part fill"/>
  <line x1="300" y1="50" x2="330" y2="50" class="part"/><line x1="300" y1="80" x2="330" y2="80" class="part"/><line x1="300" y1="110" x2="330" y2="110" class="part"/>
  <text x="70" y="156" class="tx c">Pneu tubeless</text>
  <text x="150" y="156" class="tx c">½ jante int.</text>
  <text x="212" y="30" class="tx c">Moteur</text>
  <text x="274" y="156" class="tx c">½ jante ext.</text>
  <text x="318" y="40" class="tx c">Vis</text>
`);

SVG.fold = svgWrap('0 0 400 220', `
  <rect x="150" y="10" width="34" height="120" rx="6" class="part fill"/>
  <rect x="120" y="120" width="110" height="46" rx="10" class="part fill2"/>
  <circle cx="140" cy="143" r="9" class="part disc"/>
  <circle cx="208" cy="143" r="7" class="part"/>
  <rect x="110" y="166" width="130" height="16" rx="4" class="part"/>
  <circle cx="135" cy="190" r="4" class="part"/><circle cx="160" cy="190" r="4" class="part"/><circle cx="190" cy="190" r="4" class="part"/><circle cx="215" cy="190" r="4" class="part"/>
  <path d="M300 60 C 260 60, 250 100, 240 120" class="cable"/>
  ${lbl(140, 143, 20, 110, 'Axe de pliage + écrou')}
  ${lbl(208, 143, 268, 160, 'Vis de verrouillage')}
  <text x="272" y="178" class="tx">(épaulée M6)</text>
  ${lbl(175, 190, 200, 214, '4 vis sous la potence')}
  ${lbl(167, 60, 20, 40, 'Colonne')}
  <text x="300" y="52" class="tx c">Gaine de câbles</text>
`);

SVG.brake = svgWrap('0 0 430 200', `
  <circle cx="130" cy="110" r="70" class="part disc"/>
  <circle cx="130" cy="110" r="24" class="part fill2"/>
  <rect x="168" y="40" width="58" height="44" rx="8" class="part fill"/>
  <rect x="182" y="50" width="6" height="26" class="part"/><rect x="204" y="50" width="6" height="26" class="part"/>
  <circle cx="240" cy="62" r="7" class="part"/>
  <path d="M226 50 C 270 30, 300 20, 340 20" class="cable"/>
  <rect x="268" y="26" width="18" height="10" rx="2" class="part fill2"/>
  ${lbl(130, 150, 30, 190, 'Disque 140 mm')}
  ${lbl(196, 84, 196, 110, 'Étrier (2 vis de fixation)')}
  ${lbl(185, 63, 150, 20, 'Plaquettes')}
  ${lbl(240, 62, 300, 80, 'Molette plaquette fixe')}
  ${lbl(277, 31, 300, 55, 'Tendeur de câble')}
`);

SVG.deck = svgWrap('0 0 390 170', `
  <rect x="20" y="30" width="300" height="110" rx="16" class="part"/>
  <rect x="40" y="48" width="180" height="74" rx="8" class="part fill"/>
  <rect x="234" y="48" width="34" height="74" rx="5" class="part fill2"/>
  <rect x="274" y="48" width="34" height="74" rx="5" class="part fill2"/>
  <path d="M300 85 C 330 85, 340 70, 350 60" class="cable"/>
  <circle cx="28" cy="85" r="5" class="part"/>
  ${lbl(130, 85, 130, 160, 'Batterie 60 V (ne pas ouvrir)')}
  ${lbl(251, 60, 236, 16, 'Contrôleur AR', 'end')}
  ${lbl(291, 60, 300, 16, 'Contrôleur AV')}
  ${lbl(28, 85, 10, 160, 'Charge')}
  <text x="342" y="52" class="tx c">→ colonne</text>
`);

SVG.lcd = svgWrap('0 0 390 150', `
  <rect x="60" y="40" width="150" height="70" rx="12" class="part fill"/>
  <rect x="80" y="54" width="80" height="40" rx="4" class="part fill2"/>
  <path d="M210 70 L270 60 L276 90 L214 92 Z" class="part"/>
  <circle cx="226" cy="78" r="5" class="part disc"/>
  <rect x="190" y="72" width="10" height="12" class="part fill2"/>
  ${lbl(226, 78, 280, 124, 'Aimant (gâchette)')}
  ${lbl(195, 78, 150, 134, 'Capteur Hall')}
  ${lbl(120, 74, 60, 20, 'Écran')}
`);

/* ------------------------------------------------------------------ */
const GUIDES = [
{ id: 'anatomie', cat: 'Comprendre', title: 'Anatomie de la Speedway 5', diff: 1, time: '10 min', svg: 'side',
  intro: 'Avant de démonter quoi que ce soit, situe les grands ensembles. Presque toute la maintenance tourne autour de six zones : roues, freins, colonne et pliage, deck (batterie et contrôleurs), écran, suspensions.',
  tools: [], steps: [
    'Roues : 10 pouces, pneus tubeless (sans chambre à air) de 70 mm sur jantes démontables en deux moitiés. Le moteur est indépendant de la jante, ce qui facilite le changement de pneu.',
    'Moteurs : dans les moyeux. Version bimoteur : un moteur à l\'avant et un à l\'arrière. Version monomoteur : moteur à l\'arrière seulement.',
    'Freins : disques mécaniques (câble) à l\'avant et à l\'arrière, plus un frein électrique réglable (réglage PA).',
    'Deck : il contient la batterie 60 V et le ou les contrôleurs, accessibles en ouvrant le deck par l\'avant.',
    'Colonne et pliage : le point qui demande le plus de surveillance sur ce modèle (jeu, vis qui se desserrent).',
    'Écran : il regroupe l\'affichage, les boutons MODE / SETTING et la gâchette d\'accélération (aimant et capteur à effet Hall).',
    'Suspensions avant et arrière : selon l\'année, à air ou à ressort et amortisseur. Regarde les tiennes : une valve (comme sur un VTT) signifie suspension à air.'
  ], warn: ['Batterie 60 V : on ne l\'ouvre jamais. On peut la débrancher dans le deck, c\'est tout.'],
  tips: ['Prends ta trottinette en photo sous tous les angles aujourd\'hui, dans la section « Mes photos » : ce sera ta référence au remontage.'] },

{ id: 'pneus', cat: 'Roues', title: 'Pression et contrôle des pneus', diff: 1, time: '5 min', svg: null,
  intro: 'Le geste le plus rentable de tout l\'entretien : un pneu bien gonflé tient mieux la route, crève moins et consomme moins.',
  tools: ['Pompe avec manomètre (embout Schrader, comme une voiture)'],
  steps: [
    'Pneus froids (avant de rouler), dévisse le bouchon de valve.',
    'Gonfle à 3 bar (environ 44 psi), la valeur donnée par la communauté Speedway 5. Regarde aussi la plage inscrite sur le flanc du pneu et reste dedans.',
    'Contrôle l\'usure : bande de roulement, coupures, objets plantés, déformations du flanc.',
    'Contrôle que la valve est droite et ne fuit pas (une goutte d\'eau savonneuse dessus : pas de bulles).',
    'Remets le bouchon de valve.'
  ], warn: ['Un pneu tubeless qui perd lentement de l\'air peut venir de la jonction entre les deux moitiés de jante : teste à l\'eau savonneuse tout autour.'],
  tips: ['Un liquide anti-crevaison pour tubeless peut dépanner. Après l\'avoir injecté, roule un peu pour qu\'il se répartisse.'] },

{ id: 'roue-av', cat: 'Roues', title: 'Démonter la roue avant', diff: 2, time: '30–45 min', svg: 'wheel',
  intro: 'Étape de base pour changer un pneu, accéder aux 4 vis sous la potence ou remplacer un roulement.',
  tools: ['Clé plate ou à pipe de 18 (écrous d\'axe)', 'Clés Allen (jeu complet)', 'Tournevis fin pour le connecteur', 'Boîte ou bac pour les pièces', 'Frein filet bleu'],
  steps: [
    'Trottinette éteinte, chargeur débranché. Couche-la sur le côté, sur un carton, côté opposé au disque.',
    'Photographie la roue des deux côtés : sens des rondelles, passage du câble moteur, position de l\'étrier.',
    'Repère le câble du moteur qui sort de l\'axe. Suis-le jusqu\'à son connecteur et débranche-le sans tirer sur les fils (version bimoteur).',
    'Si le disque risque de frotter à la sortie, dépose l\'étrier de frein (2 vis) et laisse-le pendre sans plier le câble.',
    'Dévisse les deux écrous d\'axe de 18. Pose chaque pièce dans l\'ordre, celles de gauche à gauche, celles de droite à droite.',
    'Note bien les rondelles : certaines ont un méplat ou une languette qui empêche l\'axe de tourner. Elles se remontent dans le même sens.',
    'Fais glisser la roue hors des bras de fourche, en guidant le câble pour ne pas l\'écorcher.',
    'Remontage : ordre inverse. Serre les écrous progressivement, un côté puis l\'autre, puis rebranche le connecteur et refixe l\'étrier.',
    'Contrôle final : la roue tourne librement, le disque ne frotte pas, les freins mordent, le moteur répond à faible vitesse.'
  ], warn: ['Un axe qui tourne dans la fourche arrache le câble moteur. Les rondelles anti-rotation sont indispensables.', 'Ne roule jamais sans avoir testé les freins après un remontage.'],
  tips: ['Une vidéo de démontage de la roue avant de Speedway 5 circule sur le forum EspritRoue (fil « FAQ Speedway 5 »).'] },

{ id: 'roue-ar', cat: 'Roues', title: 'Démonter la roue arrière', diff: 2, time: '30–45 min', svg: 'wheel',
  intro: 'Même logique que la roue avant. Le câble du moteur arrière passe le long du bras oscillant jusqu\'au deck.',
  tools: ['Clé de 18 (vérifie la taille sur la tienne)', 'Clés Allen', 'Collier de serrage de rechange', 'Frein filet bleu'],
  steps: [
    'Trottinette éteinte. Retourne-la, guidon replié sur un support souple, ou couche-la sur le côté.',
    'Photographie le passage du câble moteur, les colliers et le garde-boue.',
    'Coupe les colliers qui tiennent le câble si besoin, puis débranche le connecteur moteur (souvent sous le deck ou près du bras).',
    'Dépose l\'étrier arrière si le disque ne passe pas.',
    'Dévisse les écrous d\'axe en gardant l\'ordre des rondelles.',
    'Dégage la roue du bras oscillant.',
    'Remontage dans l\'ordre inverse, nouveaux colliers, câble sans tension ni frottement quand la suspension travaille.',
    'Teste en appuyant sur l\'arrière : la suspension doit se comprimer sans étirer le câble.'
  ], warn: ['Un câble moteur pincé ou tendu par la suspension finit par casser : vérifie-le suspension comprimée.'], tips: [] },

{ id: 'jante', cat: 'Roues', title: 'Changer un pneu (jante démontable)', diff: 2, time: '30 min', svg: 'rim',
  intro: 'Les jantes de la Speedway 5 s\'ouvrent en deux moitiés vissées sur le moteur. Pas besoin de démonte-pneu ni de forcer.',
  tools: ['Clés Allen', 'Eau savonneuse', 'Pompe avec manomètre', 'Frein filet bleu', 'Obus de valve de rechange (option)'],
  steps: [
    'Dégonfle complètement le pneu (retire l\'obus de valve, c\'est plus rapide).',
    'Dépose la roue (fiche roue avant ou arrière). Sur certaines années, la moitié extérieure se démonte roue en place : regarde la tienne.',
    'Dévisse les vis qui serrent les deux moitiés, en étoile.',
    'Décolle le talon du pneu de chaque moitié (en appuyant avec les pouces ou le genou), puis sépare les moitiés.',
    'Nettoie les portées de talon et la jonction entre les moitiés. Vérifie le joint s\'il y en a un.',
    'Monte le pneu neuf dans le bon sens de rotation (flèche sur le flanc), valve bien positionnée.',
    'Rapproche les moitiés et remets les vis avec une goutte de frein filet bleu, serrées en étoile, progressivement.',
    'Badigeonne les talons d\'eau savonneuse et gonfle pour faire « claquer » les talons en place, sans dépasser la pression maxi du flanc.',
    'Ramène à 3 bar, contrôle l\'absence de fuite à l\'eau savonneuse, remonte la roue.'
  ], warn: ['Vis serrées de manière inégale = jante qui fuit ou voile. Toujours en étoile et en plusieurs passes.'], tips: [] },

{ id: 'freins', cat: 'Freins', title: 'Régler les freins à disque', diff: 2, time: '20 min', svg: 'brake',
  intro: 'D\'origine : freins à disque mécaniques (à câble), disques de 140 mm. Un étrier mécanique a une plaquette fixe (réglée par une molette) et une plaquette mobile (poussée par le câble).',
  tools: ['Clés Allen', 'Pince', 'Nettoyant frein ou alcool isopropylique', 'Chiffon propre'],
  steps: [
    'Teste la course du levier : il doit freiner fort avant de toucher la poignée.',
    'Rattrapage rapide : tourne le tendeur de câble (au levier ou à l\'étrier) pour reprendre la course.',
    'Si la plaquette fixe est loin du disque, rapproche-la avec la molette côté intérieur, jusqu\'à presque toucher.',
    'Centrage : desserre légèrement les 2 vis de l\'étrier, serre le levier à fond, resserre les vis levier serré.',
    'Fais tourner la roue : un léger frottement ponctuel est acceptable, un frottement continu non.',
    'Disque voilé (frottement à un endroit précis) : redresse-le très doucement ou remplace-le.',
    'Nettoie le disque à l\'alcool isopropylique, jamais avec un produit gras.',
    'Contrôle le frein électrique : levier tiré, le feu arrière s\'intensifie et « ! » apparaît sur l\'écran.'
  ], warn: ['Huile, graisse ou WD-40 sur un disque ou des plaquettes : freinage perdu. Plaquettes à remplacer si elles sont souillées.'],
  tips: ['Avec les disques de 140 mm d\'origine, les plaquettes s\'usent de façon inégale : c\'est connu sur ce modèle.', 'Des étriers Xtech (hydrauliques) se montent sur les supports d\'origine, avec les disques d\'origine.'] },

{ id: 'plaquettes', cat: 'Freins', title: 'Changer les plaquettes', diff: 2, time: '20 min', svg: 'brake',
  intro: 'À faire quand la garniture descend sous environ 1 mm, ou si les plaquettes ont été souillées par un corps gras.',
  tools: ['Clés Allen', 'Pince fine', 'Plaquettes compatibles avec ton étrier (relève la marque gravée dessus)', 'Alcool isopropylique'],
  steps: [
    'Repère la marque et le modèle de l\'étrier (Repute d\'origine) avant d\'acheter les plaquettes.',
    'Dépose l\'étrier (2 vis) ou la roue selon l\'accès.',
    'Retire la goupille ou la vis qui retient les plaquettes, puis sors-les avec leur ressort.',
    'Desserre la molette de la plaquette fixe au maximum pour faire de la place.',
    'Monte les plaquettes neuves avec le ressort dans le même sens, remets la goupille.',
    'Remonte l\'étrier, puis refais le réglage complet (fiche « Régler les freins »).',
    'Rodage : une vingtaine de freinages progressifs de 20 à 5 km/h, sans bloquer la roue.'
  ], warn: ['Rouler fort avant le rodage : freinage nettement réduit.'], tips: [] },

{ id: 'colonne', cat: 'Châssis', title: 'Jeu de colonne et système de pliage', diff: 3, time: '1 h', svg: 'fold',
  intro: 'Le point faible connu de la Speedway 5 : un jeu qui apparaît en bas de la potence (le guidon part en avant au freinage). Trois causes : vis de verrouillage du pliage, écrou de l\'axe de pliage, et 4 vis sous la potence.',
  tools: ['Clés Allen', 'Clés plates', 'Frein filet bleu', 'Graisse blanche au lithium', 'Option : vis épaulée ISO 7379 8×50 / M6 acier 12.9 + écrou M6'],
  steps: [
    'Diagnostic : trottinette dépliée, frein avant serré, pousse le guidon d\'avant en arrière. Repère d\'où vient le jeu (bas de potence, pliage, ou colonne de direction).',
    'Resserre l\'écrou de l\'axe de pliage, sans bloquer le mouvement.',
    'Vis de verrouillage du pliage : la remplacer par une vis épaulée 8×50 M6 en acier 12.9 (ISO 7379) supprime la plupart du jeu. L\'écrou d\'origine ne va pas : prends un écrou M6 et un peu de graisse blanche au lithium.',
    'Si le jeu persiste : les 4 vis sous la potence. On y accède entre la pièce de potence et le garde-boue avant, ce qui demande de démonter la roue avant et un amortisseur.',
    'Dévisse-les une par une, une goutte de frein filet bleu, puis resserre fermement sans forcer.',
    'Pendant que c\'est ouvert, cherche une fissure ou un filetage abîmé sur la colonne.',
    'Remonte, refais le test de jeu, puis plie et déplie deux fois pour vérifier le fonctionnement.'
  ], warn: ['La visserie d\'origine est fragile : serrer trop fort arrache les filetages ou casse les vis.', 'Un jeu de plusieurs centimètres ou une fissure : ne roule plus et fais contrôler.'],
  tips: ['Ne soulève jamais la trottinette par le guidon une fois pliée : ça charge le système de pliage. Porte-la par le deck et la colonne.'] },

{ id: 'poignees', cat: 'Châssis', title: 'Jeu des poignées pliantes', diff: 1, time: '10 min', svg: null,
  intro: 'Les poignées se replient. Avec le temps, elles prennent du jeu. Une vis de réglage permet de le rattraper.',
  tools: ['Clé Allen fine', 'Frein filet bleu'],
  steps: [
    'Replie la poignée : la vis de réglage apparaît dans l\'articulation.',
    'Agis sur cette vis d\'un petit quart de tour à la fois, puis teste en dépliant.',
    'Objectif : plus de jeu, mais la poignée se replie encore sans forcer.',
    'Si le jeu revient, la vis se dévisse : démonte-la, une goutte de frein filet bleu, et refais le réglage.'
  ], warn: [], tips: ['Une poignée en caoutchouc qui tourne sur son tube : enroule du ruban adhésif sur le tube pour augmenter son diamètre.'] },

{ id: 'visserie', cat: 'Châssis', title: 'Visserie et frein filet', diff: 1, time: '30 min', svg: 'side',
  intro: 'Les vibrations desserrent les vis. Une tournée de contrôle régulière évite la plupart des pannes mécaniques.',
  tools: ['Clés Allen de qualité (pas la clé fournie)', 'Clés plates', 'Frein filet bleu (démontable)', 'Option : clé dynamométrique'],
  steps: [
    'Ordre de la tournée : guidon et poignées, écran, colonne et pliage, potence, axes de roues, étriers, amortisseurs, garde-boue, vis du deck, béquille.',
    'Chaque vis : un essai de serrage. Si elle tourne, démonte-la, nettoie, une goutte de frein filet bleu, resserre.',
    'Serre fermement mais sans forcer : la visserie d\'origine est de qualité moyenne.',
    'Valeurs générales de mécanique (indicatives, pas des données constructeur) pour vis acier dans l\'aluminium : M4 environ 2 à 3 N·m, M5 environ 4 à 5 N·m, M6 environ 7 à 9 N·m, M8 environ 15 à 18 N·m.',
    'Note dans l\'historique les vis qui se desserrent souvent : ce sont celles à surveiller.'
  ], warn: ['Frein filet bleu uniquement (démontable). Le rouge est pratiquement indémontable sans chauffer.'], tips: [] },

{ id: 'deck', cat: 'Électrique', title: 'Ouvrir le deck : contrôleurs et câblage', diff: 3, time: '45 min', svg: 'deck',
  intro: 'Le deck s\'ouvre par l\'avant. On y trouve la batterie, le ou les contrôleurs et les connecteurs vers la colonne et les moteurs.',
  tools: ['Clés Allen', 'Bac aimanté pour vis', 'Gants', 'Mastic silicone ou joint neuf', 'Ruban isolant'],
  steps: [
    'Trottinette éteinte, chargeur débranché, depuis au moins quelques minutes.',
    'Photographie le deck, puis dévisse les vis de la plaque en notant leurs longueurs (pose-les dans l\'ordre sur un ruban adhésif).',
    'Ouvre par l\'avant, doucement : des câbles passent vers la colonne.',
    'Photographie l\'intérieur avant de toucher à quoi que ce soit.',
    'Débranche d\'abord le connecteur de la batterie si tu interviens sur un contrôleur.',
    'Contrôle : connecteurs bien enfoncés, pas de trace de chauffe ou d\'oxydation, gaines sans frottement.',
    'Remontage : aucun câble pincé, joint propre ou nouveau cordon de silicone, vis en croix.'
  ], warn: ['60 V continu : ne jamais court-circuiter les bornes avec un outil.', 'Une modification du contrôleur ou du bridage peut annuler la garantie et rendre la trottinette non conforme sur route.'],
  tips: ['Deux câbles tombent souvent en panne sur ce modèle : celui du capteur de frein et celui qui relie l\'écran au contrôleur.'] },

{ id: 'ecran', cat: 'Électrique', title: 'Écran et gâchette', diff: 2, time: '30 min', svg: 'lcd',
  intro: 'La gâchette contient un petit aimant qui passe devant un capteur à effet Hall. S\'il se décolle, plus d\'accélération.',
  tools: ['Petits tournevis', 'Colle cyanoacrylate ou époxy', 'Pince à épiler'],
  steps: [
    'Symptôme typique : écran et lumières allumés, frein relâché, pas de « PAS » affiché, mais aucune accélération.',
    'Ouvre le boîtier de l\'écran (vis en dessous).',
    'Vérifie l\'aimant dans la partie mobile de la gâchette : s\'il bouge, recolle-le.',
    'L\'aimant ne doit pas toucher le capteur : laisse un petit espace.',
    'Contrôle le connecteur et le câble qui descend vers le contrôleur.',
    'Referme en vérifiant le joint du boîtier.'
  ], warn: ['Si ça ne suffit pas : électronique de l\'écran ou câble écran-contrôleur à remplacer.'], tips: [] },

{ id: 'batterie', cat: 'Électrique', title: 'Batterie : charge, stockage, hiver', diff: 1, time: '—', svg: 'deck',
  intro: 'La pièce la plus chère. Bien traitée, elle dure longtemps.',
  tools: ['Chargeur d\'origine'],
  steps: [
    'Attends environ 1 heure après une sortie avant de charger.',
    'Évite de descendre à 0 % (48 V). Le BMS coupe quand la tension affichée passe sous 55 V : ne te fie pas au seul pourcentage.',
    'Ne laisse pas la trottinette branchée plus de 24 heures.',
    'Stockage (hiver, absence) : entre 50 et 80 %, au sec, à température ambiante. Contrôle et recharge un peu chaque mois.',
    'Une fois par mois : une charge complète jusqu\'à ce que le chargeur passe au vert, pour laisser le BMS équilibrer les cellules.',
    'Charge sur une surface non inflammable, jamais sans surveillance la nuit dans une pièce où l\'on dort.'
  ], warn: ['Batterie gonflée, odeur, chaleur anormale, choc violent : ne la charge plus et isole-la à l\'extérieur.'],
  tips: ['Note la tension à pleine charge dans l\'historique tous les quelques mois : une baisse progressive montre l\'usure de la batterie.'] },

{ id: 'suspensions', cat: 'Châssis', title: 'Suspensions', diff: 2, time: '20 min', svg: 'side',
  intro: 'Selon l\'année, la Speedway 5 a des amortisseurs à air ou à ressort, avec un amortissement hydraulique à l\'avant.',
  tools: ['Pompe pour amortisseurs (si valve)', 'Clés Allen', 'Chiffon'],
  steps: [
    'Contrôle visuel : traces d\'huile sur le corps de l\'amortisseur, tige rayée, soufflet abîmé.',
    'Appuie fort sur l\'avant puis l\'arrière : la suspension doit descendre et remonter sans à-coup ni claquement.',
    'Amortisseur à air : contrôle la pression avec une pompe spéciale, à ajuster selon ton poids. Note la valeur dans l\'historique.',
    'Contrôle le jeu dans les articulations des bras (bagues) : roue soulevée, secoue-la de gauche à droite.',
    'Resserre les vis de fixation des amortisseurs (frein filet bleu).'
  ], warn: ['Un amortisseur qui fuit l\'huile ne se répare pas facilement : remplacement.'], tips: [] },

{ id: 'roulements', cat: 'Roues', title: 'Roulements (roues et direction)', diff: 3, time: '1 h', svg: 'wheel',
  intro: 'Bruit de grondement en roulant ou jeu dans la roue : souvent un roulement.',
  tools: ['Graisse au lithium', 'Extracteur de roulements (pour remplacement)', 'Roulements neufs (relève la référence gravée)'],
  steps: [
    'Diagnostic : roue levée, fais-la tourner à la main. Un grattement ou un jeu latéral indique un roulement fatigué.',
    'Direction : frein serré, pousse d\'avant en arrière. Un « clac » dans la colonne peut venir des roulements de direction.',
    'Après une sortie sous la pluie : un peu de graisse au lithium en spray sur les roulements accessibles.',
    'Pas de WD-40 comme lubrifiant : c\'est un dégraissant.',
    'Si le bruit persiste : remplacement. Note la référence gravée sur l\'ancien (ex. 6001-2RS, à vérifier) avant de commander.'
  ], warn: ['Les roulements des moteurs sont dans le moyeu : ouvrir un moteur est une opération avancée.'], tips: [] },

{ id: 'etancheite', cat: 'Électrique', title: 'Étanchéité', diff: 2, time: '1 h', svg: 'deck',
  intro: 'La Speedway 5 est annoncée IP54 (projections d\'eau), ce qui ne protège pas d\'une grosse pluie ni d\'une flaque profonde.',
  tools: ['Mastic silicone', 'Alcool isopropylique', 'Ballon de baudruche (dépannage écran)'],
  steps: [
    'Points faibles : entrée des câbles à l\'avant du deck, côtés gauche et droit du deck, petit capot avant.',
    'Nettoie à l\'alcool, laisse sécher, puis applique un fin cordon de silicone sur ces zones.',
    'Sous forte pluie, un ballon de baudruche enfilé sur l\'écran le protège en laissant la gâchette utilisable.',
    'Après une sortie mouillée : sèche, garde la trottinette au sec et attends avant de charger.'
  ], warn: ['Une modification peut affecter la garantie : renseigne-toi auprès de ton revendeur.', 'Jamais de jet haute pression.'], tips: [] },

{ id: 'nettoyage', cat: 'Comprendre', title: 'Nettoyage', diff: 1, time: '20 min', svg: null,
  intro: 'Nettoyer, c\'est aussi inspecter : c\'est en passant le chiffon qu\'on voit une fissure ou une vis qui manque.',
  tools: ['Éponge humide', 'Brosse douce', 'Chiffon microfibre', 'Alcool isopropylique pour les disques'],
  steps: [
    'Trottinette éteinte, chargeur débranché.',
    'Éponge à peine humide, jamais de jet : le deck et l\'écran ne sont pas étanches.',
    'Brosse les étriers, les bras de suspension et le dessous du deck.',
    'Nettoie les disques à l\'alcool isopropylique uniquement.',
    'Profites-en pour regarder : câbles, gaines, vis, fissures, état des pneus.'
  ], warn: [], tips: [] },

{ id: 'eclairage', cat: 'Électrique', title: 'Éclairage et clignotants', diff: 1, time: '5 min', svg: null,
  intro: 'Un phare avant, trois feux arrière et des clignotants.',
  tools: [],
  steps: [
    'Allume la trottinette et teste phare, feux arrière, clignotants gauche et droit.',
    'Tire le levier de frein : les feux arrière doivent s\'intensifier.',
    'Feu stop toujours allumé : capteur du levier de frein probablement abîmé.',
    'Feu stop jamais allumé : capteur ou câble capteur-contrôleur probablement abîmé (et le frein électrique ne marche plus non plus).'
  ], warn: [], tips: [] },

{ id: 'diagnostic', cat: 'Comprendre', title: 'Diagnostic des pannes', diff: 1, time: '—', svg: null,
  intro: 'Les symptômes les plus fréquents sur la Speedway 5 et où chercher.',
  tools: [],
  steps: [
    'Pas d\'accélération, écran allumé : aimant de gâchette décollé, câble écran-contrôleur, ou frein détecté comme serré (« ! » affiché).',
    'L\'écran s\'éteint en roulant : batterie trop basse (le BMS coupe sous 55 V). Charge au-dessus de 40 % et réessaie.',
    'Frein électrique inopérant : réglage PA à 0, ou capteur de levier défectueux (voir la fiche Éclairage).',
    'Guidon qui part en avant au freinage : jeu de colonne ou de pliage (fiche dédiée).',
    'Grondement en roulant : roulement de roue.',
    'Bruit métallique au freinage, frottement continu : étrier décentré, disque voilé, plaquettes usées.',
    'Perte de puissance d\'un côté (bimoteur) : connecteur moteur, contrôleur, ou capteurs Hall du moteur.',
    'Pneu qui se dégonfle : valve, jonction des moitiés de jante, crevaison.',
    'Bridé à 25 km/h en mode 3 : c\'est la limite légale en France sur route ouverte.'
  ], warn: ['Un problème de freinage ou de direction : on ne roule plus avant réparation.'], tips: [] },

{ id: 'reglages', cat: 'Comprendre', title: 'Réglages P de l\'écran', diff: 1, time: '10 min', svg: null,
  intro: 'Entrée dans les réglages : appuie environ 3 secondes sur SETTING et MODE en même temps.',
  table: [
    ['P0', 'Taille de roue', '10 pouces'],
    ['P1', 'Tension batterie', '60 V'],
    ['P2', 'Paires de pôles moteur', '15 : ne pas toucher'],
    ['P3', 'Source du signal vitesse', '0 : ne pas toucher'],
    ['P4', 'Unités', '0 = km, 1 = miles'],
    ['P5', 'Démarrage', '0 = immédiat (risqué), 1 = avec élan (conseillé)'],
    ['P6', 'Régulateur de vitesse', '0 = non, 1 = après 8 s'],
    ['P7', 'Accélération progressive', '0 = directe, 1 (vive) à 5 (douce)'],
    ['P8', 'Limite de vitesse', '0 à 100 % (100 par défaut)'],
    ['P9', 'Couple moteur', '1 = 50 %, 2 = 75 % (défaut), 3 = 100 %'],
    ['PA', 'Frein électrique', '0 = arrêt, 1 (faible) à 5 (fort)'],
    ['PB', 'Luminosité écran', '1 à 5 (3 par défaut)']
  ],
  tools: [], steps: [
    'Modes (bouton MODE) : 1 environ 30 km/h, 2 environ 45 km/h, 3 environ 65 km/h, limité à 25 km/h en France sur route.',
    'Note ici tes réglages actuels dans l\'historique pour pouvoir y revenir après une réinitialisation.'
  ], warn: ['Une valeur P2 ou P3 modifiée fausse le compteur de vitesse et de kilomètres.'], tips: [] }
];

const GUIDE_CATS = ['Comprendre', 'Roues', 'Freins', 'Châssis', 'Électrique'];
