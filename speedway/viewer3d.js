/* Carnet Speedway 5 — vues 3D techniques (modèles simplifiés, proportions d'après les dimensions publiées).
   Chargé à la demande. Unités : millimètres. x = longueur (avant +), y = hauteur, z = largeur. */
import * as THREE from './lib/three.module.min.js';
import { OrbitControls } from './lib/OrbitControls.js';
import { RoomEnvironment } from './lib/RoomEnvironment.js';

/* ---------- matériaux ---------- */
const std = (color, metalness = .2, roughness = .6) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
const MAT = {
  alu: () => std(0xaeb3ba, .65, .35), dark: () => std(0x2b2d31, .35, .55), black: () => std(0x18191b, .1, .8),
  tire: () => std(0x151515, 0, .92), steel: () => std(0xd5d8dc, .9, .25), disc: () => std(0xc6c9ce, .9, .28),
  orange: () => std(0xe2541c, .2, .45), batt: () => std(0x34495e, .2, .6), cell: () => std(0x2e86de, .3, .45),
  pcb: () => std(0x1e7a4c, .1, .6), red: () => std(0xc0392b, .1, .5), grip: () => std(0x232323, 0, .95),
  pad: () => std(0x6d5d4b, .1, .9), cable: () => std(0x3b5bdb, 0, .7), lcd: () => std(0x0d0f12, .3, .2)
};

/* ---------- formes ---------- */
function cylZ(r, h, mat, seg = 32) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat); m.rotation.x = Math.PI / 2; return m; }
function cylX(r, h, mat, seg = 24) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat); m.rotation.z = Math.PI / 2; return m; }
function cylY(r, h, mat, seg = 24) { return new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat); }
function box(x, y, z, mat) { return new THREE.Mesh(new THREE.BoxGeometry(x, y, z), mat); }
function tireMesh(R = 105, r = 22.5, w = 70) { const m = new THREE.Mesh(new THREE.TorusGeometry(R, r, 20, 64), MAT.tire()); m.scale.z = (w / 2) / r; return m; }
function tube(points, r, mat) { const c = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))); return new THREE.Mesh(new THREE.TubeGeometry(c, 48, r, 10, false), mat); }
function between(a, b, r, mat) { // cylindre entre deux points
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 20), mat);
  m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m;
}
function group(...children) { const g = new THREE.Group(); children.forEach(c => g.add(c)); return g; }
function at(obj, x, y, z) { obj.position.set(x, y, z); return obj; }

/* ---------- assemblages ---------- */
/* chaque pièce : nom, description, fiche liée, images-clés [étape, [dx,dy,dz]] */
function wheelCore(withCable = true) {
  // roue complète centrée sur l'axe : moteur, demi-jantes, pneu, disque
  const P = {};
  P.motor = cylZ(62, 58, MAT.dark());
  P.rimIn = at(cylZ(84, 34, MAT.alu()), 0, 0, -17); P.rimOut = at(cylZ(84, 34, MAT.alu()), 0, 0, 17);
  P.tire = tireMesh();
  P.disc = at(cylZ(70, 2.5, MAT.disc(), 48), 0, 0, 46);
  P.axle = cylZ(7, 190, MAT.steel(), 16);
  const bolts = new THREE.Group(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; bolts.add(at(cylZ(4, 12, MAT.steel(), 12), Math.cos(a) * 72, Math.sin(a) * 72, 40)); }
  P.bolts = bolts;
  return P;
}

const ASSEMBLIES = {
  roue: {
    title: 'Roue avant', guide: 'roue-av',
    steps: [
      'Roue montée. Couche la trottinette sur le côté opposé au disque, sur un carton.',
      'Débranche le connecteur du câble moteur, sans tirer sur les fils.',
      'Dépose l\'étrier (2 vis) s\'il gêne le passage du disque.',
      'Dévisse les deux écrous d\'axe (clé de 18). Garde les rondelles dans l\'ordre et dans leur sens.',
      'Fais descendre la roue hors des bras de fourche en guidant le câble.',
      'Jante démontable : dévisse les vis en étoile.',
      'Retire la demi-jante extérieure.',
      'Sors le pneu. La demi-jante intérieure reste sur le moteur.'
    ],
    build(add) {
      const W = wheelCore(); const down = [0, -300, 0];
      add('Moteur (moyeu)', W.motor, 'Moteur sans balais dans le moyeu. On ne l\'ouvre pas pour un entretien courant.', 'roue-av', [[4, down]]);
      add('Axe de roue', W.axle, 'Axe fixe : il ne doit jamais tourner dans la fourche, sinon le câble moteur s\'arrache.', 'roue-av', [[4, down]]);
      add('Disque de frein 140 mm', W.disc, 'Vissé sur le moteur. À nettoyer uniquement à l\'alcool isopropylique.', 'freins', [[4, down]]);
      add('Demi-jante intérieure', W.rimIn, 'Reste sur le moteur au changement de pneu.', 'jante', [[4, down]]);
      add('Vis de jante', W.bolts, 'Serrage en étoile, en plusieurs passes, avec frein filet bleu.', 'jante', [[4, down], [5, [0, -300, 150]]]);
      add('Demi-jante extérieure', W.rimOut, 'Se retire après les vis. Nettoie la jonction avant de remonter.', 'jante', [[4, down], [6, [0, -300, 110]]]);
      add('Pneu tubeless 10″ × 70 mm', W.tire, 'Sans chambre à air. 3 bar. Sens de rotation indiqué sur le flanc.', 'pneus', [[4, down], [7, [-320, -300, 40]]]);
      for (const s of [1, -1]) {
        add('Bras de fourche', at(box(34, 250, 12, MAT.alu()), 0, 110, s * 66), 'Bras de la fourche avant. Contrôle l\'absence de fissure autour de l\'axe.', 'colonne', []);
        add('Rondelle anti-rotation', at(cylZ(15, 3, MAT.steel(), 6), 0, 0, s * 76), 'Sa forme empêche l\'axe de tourner. Se remonte dans le même sens.', 'roue-av', [[3, [0, 0, s * 70]]]);
        add('Écrou d\'axe (18)', at(cylZ(13, 11, MAT.steel(), 6), 0, 0, s * 84), 'Serrer progressivement, un côté puis l\'autre.', 'roue-av', [[3, [0, 0, s * 110]]]);
      }
      add('Étrier de frein', at(box(46, 34, 36, MAT.dark()), -58, 52, 46), 'Étrier mécanique (câble). 2 vis de fixation sur la fourche.', 'freins', [[2, [-60, 120, 60]]]);
      add('Câble moteur', tube([[0, 0, -96], [0, 60, -100], [10, 160, -90], [20, 240, -75]], 4, MAT.cable()), 'Sort de l\'axe côté opposé au disque et remonte vers le connecteur.', 'roue-av', [[4, down]]);
      add('Connecteur moteur', at(box(18, 30, 18, MAT.black()), 20, 250, -75), 'À débrancher avant de sortir la roue. Contrôle l\'oxydation des broches.', 'deck', [[1, [0, 80, -40]]]);
    }
  },
  frein: {
    title: 'Frein à disque', guide: 'freins',
    steps: [
      'Frein monté : la plaquette fixe (côté roue) se règle à la molette, la plaquette mobile est poussée par le câble.',
      'Décroche le câble du levier d\'étrier.',
      'Dévisse les 2 vis de fixation de l\'étrier.',
      'Dégage l\'étrier du disque.',
      'Retire la goupille qui retient les plaquettes.',
      'Sors les plaquettes et leur ressort. Note le sens du ressort.'
    ],
    build(add) {
      add('Disque 140 mm', at(cylZ(70, 2.5, MAT.disc(), 64), 0, 0, 0), 'Disque d\'origine 140 mm. Voilé = frottement à un endroit précis.', 'freins', []);
      add('Moyeu', at(cylZ(30, 30, MAT.dark()), 0, 0, -18), 'Le disque est vissé sur le moyeu moteur.', 'roue-av', []);
      add('Corps d\'étrier', at(box(52, 40, 40, MAT.dark()), 0, 66, 0), 'Étrier mécanique. Centrage : desserrer les 2 vis, serrer le levier, resserrer.', 'freins', [[3, [0, 90, 0]]]);
      add('Patte de fixation', at(box(80, 14, 10, MAT.alu()), 0, 92, -26), 'Support sur la fourche ou le bras arrière.', 'freins', []);
      for (const s of [1, -1]) add('Vis de fixation d\'étrier', at(cylY(4, 34, MAT.steel(), 12), s * 30, 100, -26), 'Frein filet bleu, serrage ferme sans forcer.', 'freins', [[2, [0, 70, 0]]]);
      add('Plaquette fixe', at(box(30, 22, 4, MAT.pad()), 0, 60, -6), 'Côté intérieur. Rapprochée du disque avec la molette.', 'plaquettes', [[3, [0, 90, 0]], [5, [0, 90, -60]]]);
      add('Plaquette mobile', at(box(30, 22, 4, MAT.pad()), 0, 60, 6), 'Côté extérieur, poussée par le câble. À changer sous 1 mm de garniture.', 'plaquettes', [[3, [0, 90, 0]], [5, [0, 90, 60]]]);
      add('Ressort de plaquettes', at(box(26, 4, 12, MAT.steel()), 0, 74, 0), 'Écarte les plaquettes au relâchement.', 'plaquettes', [[3, [0, 90, 0]], [5, [0, 140, 0]]]);
      add('Goupille', at(cylX(2, 70, MAT.steel(), 8), 0, 78, 0), 'Retient les plaquettes.', 'plaquettes', [[3, [0, 90, 0]], [4, [80, 90, 0]]]);
      add('Molette de réglage', at(cylZ(9, 8, MAT.orange(), 20), 0, 66, -26), 'Rapproche la plaquette fixe pour rattraper l\'usure.', 'freins', [[3, [0, 90, 0]]]);
      add('Levier d\'étrier', at(box(10, 40, 8, MAT.alu()), 30, 92, 24), 'Actionné par le câble.', 'freins', [[3, [0, 90, 0]]]);
      add('Câble et tendeur', tube([[34, 112, 24], [60, 150, 24], [120, 170, 24], [200, 175, 24]], 1.8, MAT.black()), 'Le tendeur rattrape la course du levier.', 'freins', [[1, [40, 50, 0]]]);
    }
  },
  pliage: {
    title: 'Colonne et pliage', guide: 'colonne',
    steps: [
      'Pliage monté. Le jeu vient le plus souvent de la vis de verrouillage, de l\'écrou d\'axe ou des 4 vis sous la potence.',
      'Retire la vis de verrouillage (remplaçable par une vis épaulée 8×50 M6, acier 12.9).',
      'Dévisse l\'écrou de l\'axe de pliage.',
      'Sors l\'axe de pliage.',
      'La colonne se sépare de la potence.',
      'Dessous : les 4 vis de la potence (accès après dépose de la roue avant et d\'un amortisseur).'
    ],
    build(add) {
      add('Colonne', at(box(40, 420, 40, MAT.alu()), 0, 330, 0), 'Tube de direction vers le guidon. Les câbles passent dedans.', 'colonne', [[4, [0, 260, 0]]]);
      add('Bloc de pliage (colonne)', at(box(70, 70, 58, MAT.dark()), 0, 100, 0), 'Partie mobile qui pivote sur l\'axe de pliage.', 'colonne', [[4, [0, 260, 0]]]);
      add('Potence (partie fixe)', at(box(110, 46, 80, MAT.alu()), 0, 42, 0), 'Partie fixe sur la direction. Fissure ou filetage abîmé : ne plus rouler.', 'colonne', []);
      add('Axe de pliage', at(cylZ(7, 100, MAT.steel(), 16), 26, 84, 0), 'Axe de pivot. Graisse blanche au lithium au remontage.', 'colonne', [[3, [0, 0, -170]]]);
      add('Écrou d\'axe de pliage', at(cylZ(10, 9, MAT.steel(), 6), 26, 84, 52), 'À resserrer sans bloquer le mouvement.', 'colonne', [[2, [0, 0, 90]]]);
      add('Vis de verrouillage', at(cylZ(5, 110, MAT.orange(), 16), -22, 116, 0), 'Vis épaulée conseillée : ISO 7379 8×50 / M6, acier 12.9, avec un écrou M6.', 'colonne', [[1, [0, 0, 150]]]);
      for (const [x, z] of [[-34, -26], [34, -26], [-34, 26], [34, 26]]) add('Vis sous la potence', at(cylY(4, 34, MAT.steel(), 12), x, 4, z), 'Frein filet bleu, serrage ferme sans forcer : la visserie d\'origine est fragile.', 'colonne', [[5, [0, -110, 0]]]);
      add('Tube de direction', at(cylY(18, 120, MAT.alu()), 0, -60, 0), 'Relie la potence à la fourche, tourne dans les roulements de direction.', 'roulements', []);
      add('Gaine de câbles', tube([[-30, 560, 24], [-40, 300, 30], [-60, 130, 40], [-120, 40, 40]], 6, MAT.cable()), 'Câbles écran, freins, éclairage. Vérifie qu\'elle ne frotte pas au pliage.', 'deck', [[4, [0, 120, 0]]]);
    }
  },
  deck: {
    title: 'Intérieur du deck', guide: 'deck',
    steps: [
      'Deck fermé. Trottinette éteinte et chargeur débranché.',
      'Dévisse les vis de la plaque (note leurs longueurs).',
      'Soulève la plaque en commençant par l\'avant : des câbles partent vers la colonne.',
      'Débranche les connecteurs (batterie en premier si tu interviens sur un contrôleur).',
      'Les contrôleurs peuvent sortir pour contrôle ou remplacement.',
      'La batterie 60 V : on la débranche, on ne l\'ouvre jamais.'
    ],
    build(add) {
      add('Coque du deck', at(box(660, 30, 230, MAT.dark()), 0, -40, 0), 'Châssis en aluminium. Points d\'étanchéité : avant et côtés.', 'etancheite', []);
      for (const s of [1, -1]) add('Flanc du deck', at(box(660, 70, 8, MAT.dark()), 0, 10, s * 111), 'Un cordon de silicone ici améliore l\'étanchéité.', 'etancheite', []);
      add('Plaque de deck + grip', at(box(660, 8, 230, MAT.alu()), 0, 49, 0), 'Se retire par l\'avant. Joint propre ou silicone neuf au remontage.', 'deck', [[2, [0, 240, 0]]]);
      add('Grip', at(box(600, 2, 200, MAT.grip()), 0, 54, 0), '', 'deck', [[2, [0, 240, 0]]]);
      const screws = new THREE.Group(); for (let i = 0; i < 5; i++) for (const s of [1, -1]) screws.add(at(cylY(3.5, 14, MAT.steel(), 10), -300 + i * 150, 56, s * 104));
      add('Vis de plaque', screws, 'Longueurs parfois différentes : range-les dans l\'ordre.', 'visserie', [[1, [0, 90, 0]], [2, [0, 330, 0]]]);
      const batt = group(box(400, 50, 190, MAT.batt()));
      for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) batt.add(at(cylY(9, 4, MAT.cell(), 14), -175 + i * 50, 27, -66 + j * 44));
      add('Batterie 60 V', at(batt, -90, 2, 0), 'Ne jamais ouvrir. Stockage entre 50 et 80 %. Le BMS coupe sous 55 V.', 'batterie', [[5, [0, 170, 0]]]);
      for (const [i, x] of [[0, 175], [1, 255]]) {
        const c = group(box(60, 32, 110, MAT.alu())); for (let k = 0; k < 6; k++) c.add(at(box(56, 4, 2, MAT.alu()), 0, 18, -45 + k * 18));
        add(i ? 'Contrôleur avant' : 'Contrôleur arrière', at(c, x, -6, 0), 'Pilote un moteur. Bridage et vitesse se règlent ici et dans l\'écran.', 'deck', [[4, [0, 120, i ? 90 : -90]]]);
      }
      add('Connecteur batterie', at(box(30, 16, 22, MAT.red()), 120, 12, 60), 'À débrancher en premier avant toute intervention sur un contrôleur.', 'deck', [[3, [40, 60, 40]]]);
      add('Connecteurs moteurs', at(box(26, 14, 40, MAT.black()), 300, 14, -70), 'Broches propres, sans trace de chauffe.', 'deck', [[3, [40, 60, -40]]]);
      add('Faisceau vers la colonne', tube([[280, 20, 0], [330, 30, 0], [380, 80, 0], [420, 160, 0]], 6, MAT.cable()), 'Écran, freins, éclairage. Ne pas le pincer à la fermeture.', 'deck', []);
      add('Port de charge', at(cylX(10, 24, MAT.black(), 20), -342, 10, 70), 'Bouchon fermé en roulant, contrôle l\'oxydation.', 'batterie', []);
    }
  },
  ensemble: {
    title: 'Vue d\'ensemble', guide: 'anatomie',
    steps: [
      'Trottinette complète, vue technique simplifiée (proportions d\'après les dimensions publiées : 122 × 57 × 118 cm, roues 10″).',
      'Roue avant déposée.',
      'Roue arrière déposée.',
      'Plaque de deck ouverte : batterie et contrôleurs.',
      'Colonne et guidon séparés au pliage.'
    ],
    build(add) {
      const R = 128, xr = -482, xf = 482;
      for (const [x, name, k, g] of [[xf, 'Roue avant', 1, 'roue-av'], [xr, 'Roue arrière', 2, 'roue-ar']]) {
        const W = wheelCore(); const g2 = group(W.motor, W.rimIn, W.rimOut, W.tire, W.disc, W.axle);
        add(name, at(g2, x, R, 0), 'Moteur dans le moyeu, jante démontable, pneu tubeless 10″ × 70 mm, disque 140 mm.', g, [[k, [x > 0 ? 220 : -220, -60, 0]]]);
      }
      add('Châssis du deck', at(box(660, 60, 230, MAT.dark()), 0, 178, 0), 'Contient la batterie et les contrôleurs.', 'deck', []);
      add('Plaque de deck', at(box(660, 8, 230, MAT.alu()), 0, 212, 0), 'S\'ouvre par l\'avant.', 'deck', [[3, [0, 260, 0]]]);
      add('Batterie 60 V', at(box(400, 40, 180, MAT.batt()), -90, 182, 0), 'Ne jamais ouvrir.', 'batterie', [[3, [0, 90, 0]]]);
      add('Contrôleurs', at(box(140, 30, 110, MAT.alu()), 215, 182, 0), 'Un par moteur sur la version bimoteur.', 'deck', [[3, [0, 120, 0]]]);
      for (const s of [1, -1]) {
        add('Bras oscillant arrière', between([-330, 175, s * 52], [xr, R, s * 52], 10, MAT.alu()), 'Articulé sur le deck, amorti par la suspension arrière.', 'suspensions', [[2, [-100, -20, 0]]]);
        add('Bras de fourche avant', between([395, 205, s * 60], [xf, R, s * 60], 10, MAT.alu()), 'Bras de suspension avant.', 'suspensions', [[1, [60, -20, 0]]]);
      }
      add('Suspension arrière', between([-310, 160, 0], [-420, 220, 0], 16, MAT.orange()), 'Contrôle fuites, claquements et pression (si à air).', 'suspensions', [[2, [-100, -20, 0]]]);
      for (const s of [1, -1]) add('Suspension avant', between([440, 170, s * 72], [400, 290, s * 72], 14, MAT.orange()), 'Amortisseurs avant. Contrôle visuel des fuites.', 'suspensions', [[1, [60, -20, 0]]]);
      for (const [x, k] of [[xf, 1], [xr, 2]]) add('Étrier de frein', at(box(44, 32, 30, MAT.dark()), x - 56, R + 52, 46), 'Étrier mécanique à câble.', 'freins', [[k, [x > 0 ? 220 : -220, -60, 0]]]);
      for (const [x, k] of [[xf, 1], [xr, 2]]) add('Garde-boue', at(new THREE.Mesh(new THREE.TorusGeometry(150, 6, 8, 40, Math.PI * .55), MAT.black()), x, R, 0), 'Les 4 vis de potence sont accessibles sous le garde-boue avant.', 'colonne', []).rotation.z = x > 0 ? Math.PI * .25 : Math.PI * .2;
      add('Potence et pliage', at(box(90, 80, 70, MAT.dark()), 400, 260, 0), 'Point à surveiller : jeu au freinage.', 'colonne', []);
      const top = new THREE.Vector3(330, 1060, 0);
      add('Colonne', between([400, 300, 0], [top.x, top.y, 0], 22, MAT.alu()), 'Tube de direction. Les câbles passent à l\'intérieur.', 'colonne', [[4, [0, 300, 0]]]);
      add('Guidon', between([top.x, top.y + 20, -287], [top.x, top.y + 20, 287], 14, MAT.alu()), 'Largeur 57 cm. Les poignées se replient.', 'poignees', [[4, [0, 300, 0]]]);
      for (const s of [1, -1]) {
        add('Poignée pliante', at(cylZ(17, 120, MAT.grip()), top.x, top.y + 20, s * 225), 'Vis de réglage du jeu dans l\'articulation.', 'poignees', [[4, [0, 300, 0]]]);
        add('Levier de frein', at(box(14, 10, 90, MAT.black()), top.x + 28, top.y + 12, s * 210), 'Le capteur de levier coupe le moteur et allume le feu stop.', 'freins', [[4, [0, 300, 0]]]);
      }
      add('Écran + gâchette', at(box(70, 26, 90, MAT.lcd()), top.x - 8, top.y + 40, 70), 'Gâchette à aimant et capteur Hall. Réglages P0 à PB.', 'ecran', [[4, [0, 300, 0]]]);
      add('Phare', at(cylX(22, 30, MAT.steel()), top.x + 30, top.y - 40, 0), 'Teste l\'éclairage avant chaque sortie de nuit.', 'eclairage', [[4, [0, 300, 0]]]);
      add('Gaine de câbles', tube([[top.x - 20, top.y - 20, 24], [380, 700, 30], [420, 330, 34], [330, 200, 40]], 5, MAT.cable()), 'Câbles écran, freins et éclairage vers le deck.', 'deck', [[4, [0, 150, 0]]]);
      add('Câble moteur avant', tube([[xf, R, -80], [470, 220, -70], [420, 300, -50], [380, 230, -40]], 4, MAT.cable()), 'Connecteur à débrancher avant de sortir la roue.', 'roue-av', [[1, [220, -60, 0]]]);
    }
  }
};
export const ASSEMBLY_LIST = ['ensemble', 'roue', 'frein', 'pliage', 'deck'];
export const titleOf = k => ASSEMBLIES[k].title;

/* ---------- visionneuse ---------- */
let current = null;
export function open3D(key = 'ensemble', hooks = {}) {
  close3D();
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  const root = document.createElement('div'); root.className = 'v3d'; root.id = 'v3d';
  root.innerHTML = `
    <div class="v3d-top"><button class="v3d-x" aria-label="Fermer">✕</button><div class="v3d-title"></div><button class="v3d-reset">Recentrer</button></div>
    <div class="v3d-tabs">${ASSEMBLY_LIST.map(k => `<button data-k="${k}">${ASSEMBLIES[k].title}</button>`).join('')}</div>
    <div class="v3d-canvas"></div>
    <div class="v3d-info" hidden></div>
    <div class="v3d-bottom"><div class="v3d-steptxt"></div>
      <div class="v3d-ctl"><button class="v3d-prev">‹</button><div class="v3d-count"></div><button class="v3d-next">›</button><button class="v3d-all">Tout éclater</button></div>
      <div class="v3d-hint">Un doigt : tourner · deux doigts : zoom et déplacement · touche une pièce pour l'identifier</div></div>`;
  document.body.appendChild(root); document.body.style.overflow = 'hidden';
  const host = root.querySelector('.v3d-canvas');

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(dark ? 0x111214 : 0xeef0f3);
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  try { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose(); } catch (e) {}
  scene.add(new THREE.HemisphereLight(0xffffff, dark ? 0x222222 : 0x8a8f99, .9));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(600, 1200, 900); scene.add(sun);
  const fill = new THREE.DirectionalLight(0xffffff, .8); fill.position.set(-800, 400, -600); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(38, 1, 1, 20000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = .12;

  const st = { key, step: 0, parts: [], model: null, sel: null, fitBox: null };
  function resize() { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }

  function load(k) {
    st.key = k; st.step = 0; st.sel = null; st.parts = [];
    if (st.model) { scene.remove(st.model); st.model.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); }); }
    const model = new THREE.Group(); st.model = model;
    const A = ASSEMBLIES[k];
    A.build((name, obj, desc, guide, keys) => {
      model.add(obj);
      const p = { name, obj, desc, guide, keys: keys || [], base: obj.position.clone(), mats: [] };
      obj.traverse(o => { if (o.isMesh) { o.userData.part = p; p.mats.push(o.material); } });
      st.parts.push(p); return obj;
    });
    scene.add(model);
    // cadrage sur l'ensemble éclaté + monté
    const b = new THREE.Box3().setFromObject(model);
    st.parts.forEach(p => p.keys.forEach(([, d]) => { const bb = new THREE.Box3().setFromObject(p.obj); bb.translate(new THREE.Vector3(...d)); b.union(bb); }));
    st.fitBox = b; fit();
    root.querySelector('.v3d-title').textContent = A.title;
    root.querySelectorAll('.v3d-tabs button').forEach(bt => bt.classList.toggle('on', bt.dataset.k === k));
    showInfo(null); updStep(true);
  }
  function fit() {
    const b = st.fitBox, c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
    const r = Math.max(s.x, s.y, s.z) * .5; const d = r / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * Math.min(1, camera.aspect));
    controls.target.copy(c); camera.position.copy(c).add(new THREE.Vector3(.55, .42, 1).normalize().multiplyScalar(d)); camera.near = d / 50; camera.far = d * 20; camera.updateProjectionMatrix(); controls.update();
  }
  function offsetFor(p, step) { let o = [0, 0, 0]; for (const [s, d] of p.keys) if (s <= step) o = d; return o; }
  function updStep(instant) {
    const A = ASSEMBLIES[st.key], n = A.steps.length - 1;
    st.parts.forEach(p => { p.target = p.base.clone().add(new THREE.Vector3(...offsetFor(p, st.step))); if (instant) p.obj.position.copy(p.target); p.active = st.step > 0 && p.keys.some(([s]) => s === st.step); });
    root.querySelector('.v3d-steptxt').textContent = A.steps[st.step];
    root.querySelector('.v3d-count').textContent = st.step === 0 ? 'Monté' : `Étape ${st.step}/${n}`;
    root.querySelector('.v3d-prev').disabled = st.step === 0; root.querySelector('.v3d-next').disabled = st.step === n;
    root.querySelector('.v3d-all').textContent = st.step === n ? 'Remonter' : 'Tout éclater';
    paint();
  }
  function paint() {
    st.parts.forEach(p => p.mats.forEach(m => { m.emissive.setHex(p === st.sel ? 0xe2541c : p.active ? 0x7a2a08 : 0x000000); m.emissiveIntensity = p === st.sel ? .65 : .45; }));
  }
  function showInfo(p) {
    st.sel = p; paint();
    const box = root.querySelector('.v3d-info');
    if (!p) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = `<div class="v3d-iname">${p.name}</div>${p.desc ? `<div class="v3d-idesc">${p.desc}</div>` : ''}${p.guide && hooks.openGuide ? `<button class="v3d-ig">Ouvrir la fiche ›</button>` : ''}`;
    const g = box.querySelector('.v3d-ig'); if (g) g.onclick = () => { const id = p.guide; close3D(); hooks.openGuide(id); };
  }
  // sélection au toucher (sans glisser)
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let down = null;
  renderer.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return;
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects(st.model.children, true).find(h => h.object.userData.part);
    showInfo(hit ? hit.object.userData.part : null);
  });
  root.querySelector('.v3d-x').onclick = () => close3D();
  root.querySelector('.v3d-reset').onclick = () => fit();
  root.querySelector('.v3d-prev').onclick = () => { if (st.step > 0) { st.step--; updStep(); } };
  root.querySelector('.v3d-next').onclick = () => { if (st.step < ASSEMBLIES[st.key].steps.length - 1) { st.step++; updStep(); } };
  root.querySelector('.v3d-all').onclick = () => { const n = ASSEMBLIES[st.key].steps.length - 1; st.step = st.step === n ? 0 : n; updStep(); };
  root.querySelectorAll('.v3d-tabs button').forEach(bt => bt.onclick = () => load(bt.dataset.k));

  const ro = new ResizeObserver(() => { resize(); }); ro.observe(host);
  resize(); load(key);
  renderer.setAnimationLoop(() => {
    st.parts.forEach(p => { if (p.target) p.obj.position.lerp(p.target, .14); });
    controls.update(); renderer.render(scene, camera);
  });
  current = { root, renderer, ro, controls, scene };
}
export function close3D() {
  if (!current) return;
  current.renderer.setAnimationLoop(null); current.ro.disconnect(); current.controls.dispose();
  current.scene.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); });
  current.renderer.dispose(); current.root.remove(); current = null; document.body.style.overflow = '';
}
