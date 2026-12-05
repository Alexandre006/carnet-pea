/* Carnet Speedway 5 — vues 3D techniques. Modèle réaliste mais générique : architecture de la Speedway 5
   (bimoteur, roues 10″ tubeless sur jantes démontables, disques 140 mm, pliage en bas de colonne),
   proportions d'après les dimensions publiées. Unités : mm. x = longueur (avant +), y = hauteur, z = largeur. */
import * as THREE from './lib/three.module.min.js';
import { OrbitControls } from './lib/OrbitControls.js';
import { RoomEnvironment } from './lib/RoomEnvironment.js';
import { RoundedBoxGeometry } from './lib/RoundedBoxGeometry.js';

/* ---------- textures générées ---------- */
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
let _grip, _brushed, _lcd;
const gripTex = () => _grip || (_grip = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#1b1c1e'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { const v = 20 + Math.random() * 40; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6); }
}, [6, 2]));
const brushedTex = () => _brushed || (_brushed = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#9aa0a8'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y++) { const v = 140 + Math.random() * 40; g.fillStyle = `rgba(${v},${v + 4},${v + 10},.55)`; g.fillRect(0, y, w, 1); }
}, [2, 2]));
const lcdTex = () => _lcd || (_lcd = canvasTex(256, 160, (g, w, h) => {
  g.fillStyle = '#0a0d12'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8f1ff'; g.font = 'bold 86px -apple-system, sans-serif'; g.textAlign = 'center'; g.fillText('25', w / 2, 104);
  g.font = '600 20px -apple-system, sans-serif'; g.fillStyle = '#8fa3bf'; g.fillText('km/h', w / 2, 134);
  g.fillStyle = '#4cc27e'; for (let i = 0; i < 5; i++) g.fillRect(20 + i * 14, 18, 10, 18);
  g.fillStyle = '#ff7a45'; g.font = 'bold 22px sans-serif'; g.textAlign = 'right'; g.fillText('3', w - 18, 36);
}));

/* ---------- matériaux ---------- */
const std = (o) => new THREE.MeshStandardMaterial(o);
const MAT = {
  alu: () => std({ color: 0xb4b9c0, metalness: .75, roughness: .32, map: brushedTex() }),
  anod: () => std({ color: 0x2a2c31, metalness: .55, roughness: .38 }),
  dark: () => std({ color: 0x26282c, metalness: .4, roughness: .5 }),
  black: () => std({ color: 0x141517, metalness: .1, roughness: .75 }),
  plastic: () => std({ color: 0x1c1d20, metalness: 0, roughness: .55 }),
  tire: () => std({ color: 0x161616, metalness: 0, roughness: .88 }),
  steel: () => std({ color: 0xd9dce0, metalness: .95, roughness: .22 }),
  disc: () => std({ color: 0xcfd2d6, metalness: .95, roughness: .26 }),
  orange: () => std({ color: 0xe2541c, metalness: .3, roughness: .4 }),
  spring: () => std({ color: 0xe2541c, metalness: .5, roughness: .35 }),
  batt: () => std({ color: 0x31475e, metalness: .1, roughness: .55 }),
  cell: () => std({ color: 0x2e86de, metalness: .4, roughness: .35 }),
  red: () => std({ color: 0xc0392b, metalness: .1, roughness: .5 }),
  grip: () => std({ color: 0xffffff, map: gripTex(), metalness: 0, roughness: .95 }),
  rubber: () => std({ color: 0x202022, metalness: 0, roughness: .9 }),
  pad: () => std({ color: 0x6d5d4b, metalness: .2, roughness: .9 }),
  cable: () => std({ color: 0x2b2d31, metalness: 0, roughness: .6 }),
  cableHi: () => std({ color: 0x3b5bdb, metalness: 0, roughness: .6 }),
  lcd: () => std({ map: lcdTex(), emissive: 0xffffff, emissiveMap: lcdTex(), emissiveIntensity: .7, roughness: .15, metalness: 0 }),
  lens: () => std({ color: 0xf5f7fa, emissive: 0xfff6e0, emissiveIntensity: .6, roughness: .1 }),
  tail: () => std({ color: 0xff2a2a, emissive: 0xff1a1a, emissiveIntensity: .8, roughness: .2 })
};

/* ---------- formes de base ---------- */
const V2 = (x, y) => new THREE.Vector2(x, y);
function mesh(geo, mat) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; return m; }
function cylZ(r, h, mat, seg = 32) { return mesh(new THREE.CylinderGeometry(r, r, h, seg).rotateX(Math.PI / 2), mat); }
function cylX(r, h, mat, seg = 24) { return mesh(new THREE.CylinderGeometry(r, r, h, seg).rotateZ(Math.PI / 2), mat); }
function cylY(r, h, mat, seg = 24) { return mesh(new THREE.CylinderGeometry(r, r, h, seg), mat); }
function box(x, y, z, mat) { return mesh(new THREE.BoxGeometry(x, y, z), mat); }
function rbox(x, y, z, r, mat) { return mesh(new RoundedBoxGeometry(x, y, z, 4, Math.min(r, x / 2 - .1, y / 2 - .1, z / 2 - .1)), mat); }
function latheZ(points, mat, seg = 64) { return mesh(new THREE.LatheGeometry(points, seg).rotateX(Math.PI / 2), mat); } // axe de révolution = z
function tube(points, r, mat) { const c = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))); return mesh(new THREE.TubeGeometry(c, 64, r, 10, false), mat); }
function between(a, b, r, mat, seg = 20) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const m = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), mat);
  m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m;
}
function extrudeZ(shape, depth, mat, bevel = 1.5) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 32 });
  g.translate(0, 0, -depth / 2); return mesh(g, mat);
}
function group(...children) { const g = new THREE.Group(); children.forEach(c => g.add(c)); return g; }
function at(obj, x, y, z) { obj.position.set(x, y, z); return obj; }
function orient(obj, a, b) { // place un objet (axe y) entre deux points
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  obj.position.copy(A).add(B).multiplyScalar(.5); obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return obj;
}

/* ---------- pièces réalistes ---------- */
function tireReal() { // section arrondie + crampons, Ø 255, largeur 70
  const pts = [V2(85, -31), V2(94, -35)];
  for (let i = 0; i <= 40; i++) {
    const t = -Math.PI / 2 + i / 40 * Math.PI; const c = Math.cos(t), s = Math.sin(t);
    pts.push(V2(103 + 24.5 * Math.sign(c) * Math.pow(Math.abs(c), .55), 35 * Math.sign(s) * Math.pow(Math.abs(s), .6)));
  }
  pts.push(V2(94, 35), V2(85, 31));
  const g = group(latheZ(pts, MAT.tire(), 96));
  const N = 44, tread = new THREE.InstancedMesh(new RoundedBoxGeometry(13, 3.2, 15, 2, 1.2), MAT.tire(), N * 2);
  const o = new THREE.Object3D();
  for (let i = 0; i < N * 2; i++) {
    const row = i % 2, a = (Math.floor(i / 2) + row * .5) / N * Math.PI * 2;
    o.position.set(Math.cos(a) * 126.6, Math.sin(a) * 126.6, row ? 12 : -12); o.rotation.set(0, 0, a - Math.PI / 2); o.updateMatrix(); tread.setMatrixAt(i, o.matrix);
  }
  tread.castShadow = true; g.add(tread);
  // marquage du sens de rotation
  return g;
}
function rimHalf(side = 1) { // demi-jante : bande + rebord + face à branches
  const s = side;
  const bm = MAT.anod(); bm.side = THREE.DoubleSide;
  const band = latheZ([V2(78, 2), V2(79, 31), V2(84, 35), V2(89, 35), V2(88, 31), V2(82, 29), V2(82, 0), V2(80, 0)], bm, 72);
  const g = group(band);
  const face = new THREE.Shape(); face.absarc(0, 0, 80, 0, Math.PI * 2, false);
  const hole = new THREE.Path(); hole.absarc(0, 0, 61, 0, Math.PI * 2, true); face.holes.push(hole);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + Math.PI / 6; const h = new THREE.Path(); h.absellipse(Math.cos(a) * 71, Math.sin(a) * 71, 6.5, 4, 0, Math.PI * 2, true, a); face.holes.push(h); }
  g.add(at(extrudeZ(face, 3, MAT.anod(), .8), 0, 0, 31));
  const bolts = new THREE.InstancedMesh(new THREE.CylinderGeometry(3.6, 3.6, 3, 6).rotateX(Math.PI / 2), MAT.steel(), 10);
  const o = new THREE.Object3D(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; o.position.set(Math.cos(a) * 64.5, Math.sin(a) * 64.5, 34); o.updateMatrix(); bolts.setMatrixAt(i, o.matrix); }
  if (s > 0) g.add(bolts); else g.rotation.y = Math.PI;
  return g;
}
function motorReal() {
  const g = group(latheZ([V2(0, -29), V2(56, -29), V2(60, -25), V2(60, 25), V2(56, 29), V2(0, 29)], MAT.dark(), 64));
  for (const z of [-15, -5, 5, 15]) g.add(at(mesh(new THREE.TorusGeometry(60.3, .9, 6, 64), MAT.black()), 0, 0, z));
  g.add(cylZ(16, 64, MAT.alu(), 24));
  return g;
}
function discReal(r = 70) { // disque ventilé : trous de refroidissement + fixation
  const sh = new THREE.Shape(); sh.absarc(0, 0, r, 0, Math.PI * 2, false);
  const inner = new THREE.Path(); inner.absarc(0, 0, 22, 0, Math.PI * 2, true); sh.holes.push(inner);
  for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 14; i++) { const a = (i + ring * .5) / 14 * Math.PI * 2, rr = ring ? 52 : 60; const h = new THREE.Path(); h.absarc(Math.cos(a) * rr, Math.sin(a) * rr, 2.4, 0, Math.PI * 2, true); sh.holes.push(h); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .3; const h = new THREE.Path(); h.absellipse(Math.cos(a) * 37, Math.sin(a) * 37, 7, 4, 0, Math.PI * 2, true, a); sh.holes.push(h); }
  return extrudeZ(sh, 2.2, MAT.disc(), .3);
}
function caliperReal() {
  const g = group(rbox(50, 34, 34, 7, MAT.dark()));
  for (let i = 0; i < 3; i++) g.add(at(box(40, 1.4, 28, MAT.black()), 0, 18 + i * 3, 0));
  g.add(at(cylZ(8, 8, MAT.orange(), 20), 4, -2, -20));
  g.add(at(rbox(10, 34, 7, 2, MAT.alu()), 26, 14, 14));
  return g;
}
function shockReal(len = 140, coil = true) { // corps + ressort + œillets (axe y)
  const g = group(at(cylY(10, len * .55, MAT.anod()), 0, len * .2, 0), at(cylY(5, len * .5, MAT.steel()), 0, -len * .2, 0));
  g.add(at(mesh(new THREE.TorusGeometry(7, 3, 8, 20).rotateY(Math.PI / 2), MAT.alu()), 0, len / 2, 0), at(mesh(new THREE.TorusGeometry(7, 3, 8, 20).rotateY(Math.PI / 2), MAT.alu()), 0, -len / 2, 0));
  if (coil) {
    const pts = []; const turns = 7, h = len * .62; for (let i = 0; i <= turns * 24; i++) { const a = i / 24 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * 14, -h / 2 + i / (turns * 24) * h, Math.sin(a) * 14)); }
    g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 2.4, 8, false), MAT.spring()));
    g.add(at(cylY(17, 4, MAT.alu()), 0, len * .32, 0), at(cylY(17, 4, MAT.alu()), 0, -len * .32, 0));
  }
  return g;
}
function fenderReal(R = 150, a0 = 0, a1 = Math.PI * .6, w = 76) {
  const sh = new THREE.Shape(); sh.absarc(0, 0, R + 6, a0, a1, false); sh.absarc(0, 0, R, a1, a0, true);
  return extrudeZ(sh, w, MAT.plastic(), 1.5);
}
function gripReal(len = 120) {
  const pts = []; for (let i = 0; i <= 30; i++) { const y = -len / 2 + i / 30 * len; pts.push(V2(16 + (i % 2 ? 1.2 : 0) + (i === 0 || i === 30 ? 2 : 0), y)); }
  const m = mesh(new THREE.LatheGeometry(pts, 32), MAT.rubber()); m.geometry.rotateX(Math.PI / 2); return m;
}
function swingPlate(len = 170, h0 = 46, h1 = 30) { // plaque effilée, axe x
  const s = new THREE.Shape(); s.moveTo(0, -h0 / 2); s.lineTo(len, -h1 / 2); s.absarc(len, 0, h1 / 2, -Math.PI / 2, Math.PI / 2, false); s.lineTo(0, h0 / 2); s.absarc(0, 0, h0 / 2, Math.PI / 2, Math.PI * 1.5, false);
  const hole = new THREE.Path(); hole.absarc(len * .5, 0, 7, 0, Math.PI * 2, true); s.holes.push(hole);
  return extrudeZ(s, 9, MAT.alu(), 1.5);
}

/* ---------- assemblages ---------- */
function wheelCore() {
  const P = {};
  P.motor = motorReal();
  P.rimIn = rimHalf(-1); P.rimOut = rimHalf(1);
  P.tire = tireReal();
  P.disc = at(discReal(), 0, 0, 46);
  P.axle = cylZ(7, 190, MAT.steel(), 16);
  const bolts = new THREE.Group(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; bolts.add(at(cylZ(3.6, 14, MAT.steel(), 6), Math.cos(a) * 64.5, Math.sin(a) * 64.5, 38)); }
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
      'Sors le pneu tubeless. La demi-jante intérieure reste sur le moteur.'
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
        add('Bras de fourche', orient(rbox(34, 260, 12, 5, MAT.alu()), [0, -10, s * 66], [10, 250, s * 66]), 'Bras de la fourche avant. Contrôle l\'absence de fissure autour de l\'axe.', 'colonne', []);
        add('Rondelle anti-rotation', at(cylZ(15, 3, MAT.steel(), 6), 0, 0, s * 76), 'Sa forme empêche l\'axe de tourner. Se remonte dans le même sens.', 'roue-av', [[3, [0, 0, s * 70]]]);
        add('Écrou d\'axe (18)', at(cylZ(13, 11, MAT.steel(), 6), 0, 0, s * 84), 'Serrer progressivement, un côté puis l\'autre.', 'roue-av', [[3, [0, 0, s * 110]]]);
      }
      add('Étrier de frein', at(caliperReal(), -58, 52, 50), 'Étrier mécanique (câble). 2 vis de fixation sur la fourche.', 'freins', [[2, [-60, 120, 60]]]);
      add('Câble moteur', tube([[0, 0, -96], [0, 60, -100], [10, 160, -90], [20, 240, -75]], 4, MAT.cable()), 'Sort de l\'axe côté opposé au disque et remonte vers le connecteur.', 'roue-av', [[4, down]]);
      add('Connecteur moteur', at(rbox(18, 34, 18, 3, MAT.black()), 20, 252, -75), 'À débrancher avant de sortir la roue. Contrôle l\'oxydation des broches.', 'deck', [[1, [0, 80, -40]]]);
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
      add('Disque 140 mm', discReal(), 'Disque d\'origine 140 mm. Voilé = frottement à un endroit précis.', 'freins', []);
      add('Moyeu', at(motorReal(), 0, 0, -34), 'Le disque est vissé sur le moyeu moteur.', 'roue-av', []);
      add('Corps d\'étrier', at(rbox(54, 40, 40, 8, MAT.dark()), 0, 66, 0), 'Étrier mécanique. Centrage : desserrer les 2 vis, serrer le levier, resserrer.', 'freins', [[3, [0, 90, 0]]]);
      add('Patte de fixation', at(rbox(84, 14, 10, 4, MAT.alu()), 0, 93, -26), 'Support sur la fourche ou le bras arrière.', 'freins', []);
      for (const s of [1, -1]) add('Vis de fixation d\'étrier', at(cylY(4, 34, MAT.steel(), 6), s * 30, 102, -26), 'Frein filet bleu, serrage ferme sans forcer.', 'freins', [[2, [0, 70, 0]]]);
      add('Plaquette fixe', at(rbox(30, 22, 4, 1.5, MAT.pad()), 0, 60, -6), 'Côté intérieur. Rapprochée du disque avec la molette.', 'plaquettes', [[3, [0, 90, 0]], [5, [0, 90, -60]]]);
      add('Plaquette mobile', at(rbox(30, 22, 4, 1.5, MAT.pad()), 0, 60, 6), 'Côté extérieur, poussée par le câble. À changer sous 1 mm de garniture.', 'plaquettes', [[3, [0, 90, 0]], [5, [0, 90, 60]]]);
      add('Ressort de plaquettes', at(box(26, 2, 12, MAT.steel()), 0, 74, 0), 'Écarte les plaquettes au relâchement.', 'plaquettes', [[3, [0, 90, 0]], [5, [0, 140, 0]]]);
      add('Goupille', at(cylX(2, 70, MAT.steel(), 8), 0, 78, 0), 'Retient les plaquettes.', 'plaquettes', [[3, [0, 90, 0]], [4, [80, 90, 0]]]);
      add('Molette de réglage', at(cylZ(9, 8, MAT.orange(), 20), 0, 66, -26), 'Rapproche la plaquette fixe pour rattraper l\'usure.', 'freins', [[3, [0, 90, 0]]]);
      add('Levier d\'étrier', at(rbox(10, 40, 8, 3, MAT.alu()), 30, 92, 24), 'Actionné par le câble.', 'freins', [[3, [0, 90, 0]]]);
      add('Câble et tendeur', group(tube([[34, 112, 24], [60, 150, 24], [120, 170, 24], [200, 175, 24]], 1.8, MAT.black()), at(cylX(4, 16, MAT.alu()), 68, 156, 24)), 'Le tendeur rattrape la course du levier.', 'freins', [[1, [40, 50, 0]]]);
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
      add('Colonne', at(cylY(22, 420, MAT.alu(), 32), 0, 330, 0), 'Tube de direction vers le guidon. Les câbles passent dedans.', 'colonne', [[4, [0, 260, 0]]]);
      add('Bloc de pliage (colonne)', at(rbox(72, 72, 60, 10, MAT.anod()), 0, 100, 0), 'Partie mobile qui pivote sur l\'axe de pliage.', 'colonne', [[4, [0, 260, 0]]]);
      add('Potence (partie fixe)', at(rbox(112, 46, 82, 10, MAT.alu()), 0, 42, 0), 'Partie fixe sur la direction. Fissure ou filetage abîmé : ne plus rouler.', 'colonne', []);
      add('Axe de pliage', at(cylZ(7, 100, MAT.steel(), 16), 26, 84, 0), 'Axe de pivot. Graisse blanche au lithium au remontage.', 'colonne', [[3, [0, 0, -170]]]);
      add('Écrou d\'axe de pliage', at(cylZ(10, 9, MAT.steel(), 6), 26, 84, 52), 'À resserrer sans bloquer le mouvement.', 'colonne', [[2, [0, 0, 90]]]);
      add('Vis de verrouillage', group(at(cylZ(5, 110, MAT.steel(), 16), 0, 0, 0), at(cylZ(8, 8, MAT.orange(), 20), 0, 0, 58)), 'Vis épaulée conseillée : ISO 7379 8×50 / M6, acier 12.9, avec un écrou M6.', 'colonne', [[1, [0, 0, 150]]]).position.set(-22, 116, 0);
      for (const [x, z] of [[-34, -26], [34, -26], [-34, 26], [34, 26]]) add('Vis sous la potence', group(cylY(4, 30, MAT.steel(), 12), at(cylY(7, 5, MAT.steel(), 6), 0, -17, 0)), 'Frein filet bleu, serrage ferme sans forcer : la visserie d\'origine est fragile.', 'colonne', [[5, [0, -110, 0]]]).position.set(x, 4, z);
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
      add('Coque du deck', at(rbox(660, 30, 230, 12, MAT.anod()), 0, -40, 0), 'Châssis en aluminium. Points d\'étanchéité : avant et côtés.', 'etancheite', []);
      for (const s of [1, -1]) add('Flanc du deck', at(rbox(660, 74, 10, 4, MAT.anod()), 0, 10, s * 110), 'Un cordon de silicone ici améliore l\'étanchéité.', 'etancheite', []);
      add('Plaque de deck + grip', group(rbox(660, 8, 230, 3, MAT.alu()), at(box(610, 1.5, 200, MAT.grip()), 0, 4.6, 0)), 'Se retire par l\'avant. Joint propre ou silicone neuf au remontage.', 'deck', [[2, [0, 240, 0]]]).position.set(0, 49, 0);
      const screws = new THREE.InstancedMesh(new THREE.CylinderGeometry(4, 4, 3, 6), MAT.steel(), 10); { const o = new THREE.Object3D(); let n = 0; for (let i = 0; i < 5; i++) for (const s of [1, -1]) { o.position.set(-300 + i * 150, 56, s * 104); o.updateMatrix(); screws.setMatrixAt(n++, o.matrix); } }
      add('Vis de plaque', screws, 'Longueurs parfois différentes : range-les dans l\'ordre.', 'visserie', [[1, [0, 90, 0]], [2, [0, 330, 0]]]);
      const batt = group(rbox(400, 50, 190, 6, MAT.batt()));
      const cells = new THREE.InstancedMesh(new THREE.CylinderGeometry(9, 9, 4, 16), MAT.cell(), 32); { const o = new THREE.Object3D(); let n = 0; for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { o.position.set(-175 + i * 50, 27, -66 + j * 44); o.updateMatrix(); cells.setMatrixAt(n++, o.matrix); } }
      batt.add(cells);
      add('Batterie 60 V', at(batt, -90, 2, 0), 'Ne jamais ouvrir. Stockage entre 50 et 80 %. Le BMS coupe sous 55 V.', 'batterie', [[5, [0, 170, 0]]]);
      for (const [i, x] of [[0, 175], [1, 255]]) {
        const c = group(rbox(60, 30, 110, 4, MAT.alu())); for (let k = 0; k < 7; k++) c.add(at(box(54, 6, 2, MAT.alu()), 0, 18, -48 + k * 16));
        add(i ? 'Contrôleur avant' : 'Contrôleur arrière', at(c, x, -6, 0), 'Pilote un moteur. Bridage et vitesse se règlent ici et dans l\'écran.', 'deck', [[4, [0, 120, i ? 90 : -90]]]);
      }
      add('Connecteur batterie', at(rbox(30, 16, 22, 3, MAT.red()), 120, 12, 60), 'À débrancher en premier avant toute intervention sur un contrôleur.', 'deck', [[3, [40, 60, 40]]]);
      add('Connecteurs moteurs', at(rbox(26, 14, 40, 3, MAT.black()), 300, 14, -70), 'Broches propres, sans trace de chauffe.', 'deck', [[3, [40, 60, -40]]]);
      add('Faisceau vers la colonne', tube([[280, 20, 0], [330, 30, 0], [380, 80, 0], [420, 160, 0]], 6, MAT.cable()), 'Écran, freins, éclairage. Ne pas le pincer à la fermeture.', 'deck', []);
      add('Port de charge', group(cylX(11, 20, MAT.black(), 20), at(cylX(13, 3, MAT.rubber(), 20), -11, 0, 0)), 'Bouchon fermé en roulant, contrôle l\'oxydation.', 'batterie', []).position.set(-340, 10, 70);
    }
  },
  ensemble: {
    title: 'Vue d\'ensemble', guide: 'anatomie',
    steps: [
      'Trottinette complète (122 × 57 × 118 cm, roues 10″ tubeless, deux moteurs). Touche une pièce pour l\'identifier.',
      'Roue avant déposée.',
      'Roue arrière déposée.',
      'Plaque de deck ouverte : batterie et contrôleurs.',
      'Colonne et guidon séparés au pliage.'
    ],
    build(add) {
      const R = 128, xr = -482, xf = 482, deckY = 178;
      for (const [x, name, k, g] of [[xf, 'Roue avant', 1, 'roue-av'], [xr, 'Roue arrière', 2, 'roue-ar']]) {
        const W = wheelCore(); const g2 = group(W.motor, W.rimIn, W.rimOut, W.tire, W.disc, W.axle, W.bolts);
        add(name, at(g2, x, R, 0), 'Moteur dans le moyeu, jante démontable en deux moitiés, pneu tubeless 10″ × 70 mm, disque 140 mm.', g, [[k, [x > 0 ? 230 : -230, -40, 0]]]);
        add('Étrier de frein', at(caliperReal(), x - 58, R + 50, 50), 'Étrier mécanique à câble.', 'freins', [[k, [x > 0 ? 230 : -230, -40, 0]]]);
      }
      // deck
      add('Châssis du deck', at(rbox(680, 62, 232, 22, MAT.anod()), 0, deckY, 0), 'Contient la batterie et les contrôleurs.', 'deck', []);
      add('Plaque de deck + grip', group(rbox(640, 6, 214, 3, MAT.alu()), at(box(600, 1.4, 196, MAT.grip()), 0, 3.6, 0)), 'S\'ouvre par l\'avant.', 'deck', [[3, [0, 260, 0]]]).position.set(0, deckY + 33, 0);
      add('Batterie 60 V', at(rbox(400, 40, 180, 6, MAT.batt()), -90, deckY + 4, 0), 'Ne jamais ouvrir.', 'batterie', [[3, [0, 110, 0]]]);
      add('Contrôleurs', at(rbox(140, 30, 110, 5, MAT.alu()), 220, deckY + 4, 0), 'Un par moteur sur la version bimoteur.', 'deck', [[3, [0, 150, 0]]]);
      add('Port de charge', at(cylX(10, 14, MAT.black()), -345, deckY + 6, 80), 'Bouchon fermé en roulant.', 'batterie', []);
      add('Feu arrière', at(rbox(16, 22, 120, 5, MAT.tail()), -352, deckY + 6, 0), 'Feu stop : s\'intensifie quand on tire un levier de frein.', 'eclairage', []);
      add('Béquille', between([-160, deckY - 30, -110], [-210, 12, -170], 6, MAT.anod()), 'Contrôle son ressort de rappel et sa vis.', 'visserie', []);
      // arrière : bras oscillant + amortisseur
      for (const s of [1, -1]) {
        const p = swingPlate(160, 46, 30); p.position.set(-325, deckY - 8, s * 54); p.rotation.z = Math.atan2(R - (deckY - 8), xr + 325);
        add('Bras oscillant arrière', p, 'Articulé sur le deck, amorti par la suspension arrière.', 'suspensions', [[2, [-110, -10, 0]]]);
      }
      add('Suspension arrière', orient(shockReal(130), [-332, deckY + 30, 0], [-430, R + 70, 0]), 'Contrôle fuites, claquements et pression (si à air).', 'suspensions', [[2, [-110, -10, 0]]]);
      add('Garde-boue arrière', at(fenderReal(150, Math.PI * .25, Math.PI * .85, 80), xr, R, 0), 'Feu et plaque fixés dessus.', 'visserie', [[2, [-230, -40, 0]]]);
      // avant : potence, fourche, amortisseurs
      for (const s of [1, -1]) add('Bras de fourche avant', orient(rbox(34, 190, 12, 5, MAT.alu()), [xf - 6, R - 8, s * 62], [xf - 72, R + 172, s * 62]), 'Bras de suspension avant.', 'suspensions', [[1, [80, -20, 0]]]);
      for (const s of [1, -1]) add('Suspension avant', orient(shockReal(120), [xf - 30, R + 20, s * 82], [xf - 96, R + 150, s * 82]), 'Amortisseurs avant : contrôle les fuites et les claquements.', 'suspensions', [[1, [80, -20, 0]]]);
      add('Garde-boue avant', at(fenderReal(148, Math.PI * .12, Math.PI * .72, 80), xf, R, 0), 'Les 4 vis de potence sont accessibles dessous (roue et amortisseur déposés).', 'colonne', [[1, [230, -40, 0]]]);
      add('Potence et pliage', group(rbox(96, 74, 86, 12, MAT.anod()), at(cylZ(8, 100, MAT.steel(), 16), 18, -14, 0), at(cylZ(8, 10, MAT.orange(), 20), -24, 14, 50)), 'Point à surveiller : jeu au freinage.', 'colonne', []).position.set(405, 300, 0);
      add('Phare', group(at(rbox(40, 34, 70, 10, MAT.plastic()), 0, 0, 0), at(cylX(14, 4, MAT.lens()), 21, 0, 0)), 'Teste l\'éclairage avant chaque sortie de nuit.', 'eclairage', []).position.set(440, 300, 0);
      // colonne et guidon
      const top = [330, 1060];
      const up = [[4, [0, 320, 0]]];
      add('Colonne', between([405, 335, 0], [top[0], top[1], 0], 22, MAT.alu(), 32), 'Tube de direction. Les câbles passent à l\'intérieur.', 'colonne', up);
      add('Guidon', group(between([top[0], top[1] + 20, -170], [top[0], top[1] + 20, 170], 14, MAT.alu()), at(rbox(50, 40, 60, 10, MAT.anod()), top[0], top[1] + 10, 0)), 'Largeur 57 cm, poignées repliables.', 'poignees', up);
      for (const s of [1, -1]) {
        add('Poignée pliante', group(at(rbox(30, 30, 26, 8, MAT.anod()), top[0], top[1] + 20, s * 180), at(gripReal(110), top[0], top[1] + 20, s * 240)), 'Vis de réglage du jeu dans l\'articulation.', 'poignees', up);
        add('Levier de frein', group(at(rbox(26, 22, 26, 6, MAT.anod()), top[0] + 6, top[1] + 22, s * 150), orient(rbox(10, 100, 8, 4, MAT.alu()), [top[0] + 20, top[1] + 14, s * 155], [top[0] + 34, top[1] + 4, s * 250])), 'Le capteur de levier coupe le moteur et allume le feu stop.', 'freins', up);
      }
      add('Écran + gâchette', group(at(rbox(64, 18, 86, 6, MAT.plastic()), 0, 0, 0), at(box(52, 1, 66, MAT.lcd()), 0, 9.5, 0), at(rbox(30, 10, 22, 4, MAT.plastic()), 18, -6, 52)), 'Gâchette à aimant et capteur Hall. Réglages P0 à PB.', 'ecran', up).position.set(top[0] - 4, top[1] + 46, 0);
      add('Gaine de câbles', tube([[top[0] - 26, top[1] - 10, 26], [372, 720, 34], [400, 420, 40], [380, 280, 50], [300, 215, 60]], 5, MAT.cable()), 'Câbles écran, freins et éclairage vers le deck.', 'deck', [[4, [0, 150, 0]]]);
      add('Câble moteur avant', tube([[xf, R, -82], [xf - 20, R + 80, -84], [xf - 60, R + 150, -70], [410, 280, -50]], 4, MAT.cable()), 'Connecteur à débrancher avant de sortir la roue.', 'roue-av', [[1, [230, -40, 0]]]);
    }
  }
};

export const ASSEMBLY_LIST = ['ensemble', 'roue', 'frein', 'pliage', 'deck'];
export const titleOf = k => ASSEMBLIES[k].title;
/* nomenclature : liste numérotée des pièces d'un ensemble (repère, désignation, quantité) */
export function nomenclature(k) {
  const rows = [], idx = {};
  ASSEMBLIES[k].build((name, obj, desc, guide) => {
    if (!(name in idx)) { idx[name] = rows.length; rows.push({ n: rows.length + 1, name, qty: 0, desc, guide }); }
    rows[idx[name]].qty++;
    obj.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); });
    return obj;
  });
  return rows;
}

/* ---------- visionneuse ---------- */
let current = null;
export function open3D(key = 'ensemble', hooks = {}, opts = {}) {
  close3D();
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  const root = document.createElement('div'); root.className = 'v3d'; root.id = 'v3d';
  root.innerHTML = `
    <div class="v3d-top"><button class="v3d-x" aria-label="Fermer">✕</button><div class="v3d-title"></div><button class="v3d-plan">📐 Plan</button><button class="v3d-reset">⟲</button></div>
    <div class="v3d-tabs">${ASSEMBLY_LIST.map(k => `<button data-k="${k}">${ASSEMBLIES[k].title}</button>`).join('')}</div>
    <div class="v3d-canvas"><div class="v3d-labels"></div></div>
    <div class="v3d-info" hidden></div>
    <div class="v3d-bottom"><div class="v3d-steptxt"></div>
      <div class="v3d-ctl"><button class="v3d-prev">‹</button><div class="v3d-count"></div><button class="v3d-next">›</button><button class="v3d-all">Tout éclater</button></div>
      <div class="v3d-nom" hidden></div>
      <div class="v3d-hint">Un doigt : tourner · deux doigts : zoom et déplacement · touche une pièce pour l'identifier</div></div>`;
  document.body.appendChild(root); document.body.style.overflow = 'hidden';
  const host = root.querySelector('.v3d-canvas');

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(dark ? 0x111214 : 0xeef0f3);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  try { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose(); } catch (e) {}
  scene.add(new THREE.HemisphereLight(0xffffff, dark ? 0x222222 : 0x8a8f99, .9));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(600, 1400, 700); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; scene.add(sun); scene.add(sun.target);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(20000, 20000).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: dark ? .45 : .18 })); ground.receiveShadow = true; scene.add(ground);
  const fill = new THREE.DirectionalLight(0xffffff, .8); fill.position.set(-800, 400, -600); scene.add(fill);
  const camera = new THREE.PerspectiveCamera(38, 1, 1, 20000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = .12;

  const st = { key, step: 0, parts: [], model: null, sel: null, fitBox: null, plan: !!opts.plan, nums: [] };
  const lineMat = new THREE.LineBasicMaterial({ color: dark ? 0xd8dbe0 : 0x1d1f23 });
  const labels = root.querySelector('.v3d-labels');
  function applyPlan(on) {
    st.parts.forEach(p => p.obj.traverse(o => {
      if (!o.isMesh || o.isLineSegments) return;
      if (on && !o.userData.m0) {
        o.userData.m0 = o.material;
        o.material = new THREE.MeshBasicMaterial({ color: dark ? 0x1c1d21 : 0xffffff, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, toneMapped: false });
        if (!o.isInstancedMesh) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 30), lineMat); e.raycast = () => {}; o.add(e); o.userData.edges = e; }
      } else if (!on && o.userData.m0) {
        o.material.dispose(); o.material = o.userData.m0; o.userData.m0 = null;
        if (o.userData.edges) { o.remove(o.userData.edges); o.userData.edges.geometry.dispose(); o.userData.edges = null; }
      }
    }));
    renderer.setClearColor(on ? (dark ? 0x111214 : 0xffffff) : (dark ? 0x111214 : 0xeef0f3));
    ground.visible = !on;
    root.querySelector('.v3d-plan').classList.toggle('on', on);
    labels.hidden = !on;
    const nom = root.querySelector('.v3d-nom'); nom.hidden = !on;
    root.querySelector('.v3d-hint').hidden = on;
    if (on) {
      labels.innerHTML = `<svg class="v3d-leads"></svg>` + st.nums.map(r => `<div class="v3d-lb" data-n="${r.n}">${r.n}</div>`).join('');
      st.lpos = null;
      nom.innerHTML = st.nums.map(r => `<div class="v3d-nr" data-n="${r.n}"><b>${r.n}</b><span>${r.name}</span><i>×${r.qty}</i></div>`).join('');
      nom.querySelectorAll('.v3d-nr').forEach(el => el.onclick = () => showInfo(st.nums[+el.dataset.n - 1].part));
    }
    paint();
  }
  function resize() { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }

  function load(k) {
    st.key = k; st.step = 0; st.sel = null; st.parts = [];
    if (st.model) { scene.remove(st.model); st.model.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material !== lineMat && o.material.dispose(); o.userData.m0 && o.userData.m0.dispose(); }); }
    const model = new THREE.Group(); st.model = model;
    const A = ASSEMBLIES[k];
    A.build((name, obj, desc, guide, keys) => {
      model.add(obj);
      const p = { name, obj, desc, guide, keys: keys || [], base: obj.position.clone(), mats: [] };
      obj.traverse(o => { if (o.isMesh) { o.userData.part = p; p.mats.push(o.material); } });
      st.parts.push(p); return obj;
    });
    st.parts.forEach(p => { p.base = p.obj.position.clone(); });
    st.nums = []; const seen = {};
    st.parts.forEach(p => { if (!(p.name in seen)) { seen[p.name] = st.nums.length; st.nums.push({ n: st.nums.length + 1, name: p.name, qty: 0, part: p }); } st.nums[seen[p.name]].qty++; p.num = seen[p.name] + 1; });
    scene.add(model);
    // cadrage sur l'ensemble éclaté + monté
    const b = new THREE.Box3().setFromObject(model);
    st.parts.forEach(p => p.keys.forEach(([, d]) => { const bb = new THREE.Box3().setFromObject(p.obj); bb.translate(new THREE.Vector3(...d)); b.union(bb); }));
    st.fitBox = b;
    const base = new THREE.Box3().setFromObject(model); ground.position.y = base.min.y - .5;
    const c = b.getCenter(new THREE.Vector3()), sz = b.getSize(new THREE.Vector3()), m = Math.max(sz.x, sz.y, sz.z) * .75;
    sun.target.position.copy(c); sun.position.copy(c).add(new THREE.Vector3(.45, 1, .55).multiplyScalar(m * 2));
    Object.assign(sun.shadow.camera, { left: -m, right: m, top: m, bottom: -m, near: 1, far: m * 6 }); sun.shadow.camera.updateProjectionMatrix();
    fit();
    root.querySelector('.v3d-title').textContent = A.title;
    root.querySelectorAll('.v3d-tabs button').forEach(bt => bt.classList.toggle('on', bt.dataset.k === k));
    applyPlan(st.plan); showInfo(null);
    if (opts.exploded) { st.step = A.steps.length - 1; opts.exploded = false; }
    updStep(true);
  }
  function fit() {
    const b = st.fitBox, c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
    const r = Math.max(s.x, s.y, s.z) * .44; const d = r / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * Math.min(1, camera.aspect));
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
    if (st.plan) {
      st.parts.forEach(p => p.obj.traverse(o => { if (o.isMesh && o.userData.m0) o.material.color.setHex(p === st.sel ? 0xffb08a : p.active ? (dark ? 0x4a2a1c : 0xffe3d6) : (dark ? 0x1c1d21 : 0xffffff)); }));
      labels.querySelectorAll('.v3d-lb').forEach(l => l.classList.toggle('sel', !!st.sel && +l.dataset.n === st.sel.num));
      root.querySelectorAll('.v3d-nr').forEach(l => l.classList.toggle('sel', !!st.sel && +l.dataset.n === st.sel.num));
      return;
    }
    st.parts.forEach(p => p.mats.forEach(m => { if (m.userData.e0 == null) { m.userData.e0 = m.emissive.getHex(); m.userData.i0 = m.emissiveIntensity; m.userData.map0 = m.emissiveMap; } const on = p === st.sel || p.active; m.emissive.setHex(p === st.sel ? 0xe2541c : p.active ? 0x7a2a08 : m.userData.e0); m.emissiveIntensity = p === st.sel ? .65 : p.active ? .45 : m.userData.i0; if (m.emissiveMap !== (on ? null : m.userData.map0)) { m.emissiveMap = on ? null : m.userData.map0; m.needsUpdate = true; } }));
  }
  function showInfo(p) {
    st.sel = p; paint();
    const box = root.querySelector('.v3d-info');
    if (!p) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = `<div class="v3d-iname">${st.plan ? `<span class="v3d-num">${p.num}</span> ` : ''}${p.name}</div>${p.desc ? `<div class="v3d-idesc">${p.desc}</div>` : ''}${p.guide && hooks.openGuide ? `<button class="v3d-ig">Ouvrir la fiche ›</button>` : ''}`;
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
  root.querySelector('.v3d-plan').onclick = () => { st.plan = !st.plan; applyPlan(st.plan); };
  root.querySelector('.v3d-prev').onclick = () => { if (st.step > 0) { st.step--; updStep(); } };
  root.querySelector('.v3d-next').onclick = () => { if (st.step < ASSEMBLIES[st.key].steps.length - 1) { st.step++; updStep(); } };
  root.querySelector('.v3d-all').onclick = () => { const n = ASSEMBLIES[st.key].steps.length - 1; st.step = st.step === n ? 0 : n; updStep(); };
  root.querySelectorAll('.v3d-tabs button').forEach(bt => bt.onclick = () => load(bt.dataset.k));

  const ro = new ResizeObserver(() => { resize(); }); ro.observe(host);
  resize(); load(key);
  renderer.setAnimationLoop(() => {
    st.parts.forEach(p => { if (p.target) p.obj.position.lerp(p.target, .14); });
    controls.update(); renderer.render(scene, camera);
    if (st.plan) {
      const w = host.clientWidth, h = host.clientHeight, v = new THREE.Vector3(), bx = new THREE.Box3();
      const els = labels.querySelectorAll('.v3d-lb'), svgL = labels.querySelector('.v3d-leads');
      const A = st.nums.map(r => { bx.setFromObject(r.part.obj); bx.getCenter(v); v.project(camera); return v.z > 1 ? null : [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h]; });
      const vis = A.filter(Boolean); if (!vis.length) return;
      const cx = vis.reduce((t, a) => t + a[0], 0) / vis.length, cy = vis.reduce((t, a) => t + a[1], 0) / vis.length;
      const L = A.map(a => { if (!a) return null; let dx = a[0] - cx, dy = a[1] - cy; const d = Math.hypot(dx, dy) || 1; return [a[0] + dx / d * 46, a[1] + dy / d * 46]; });
      for (let it = 0; it < 10; it++) for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
        const a = L[i], b = L[j]; if (!a || !b) continue; let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || .01;
        if (d < 26) { const k = (26 - d) / 2 / d; a[0] -= dx * k; a[1] -= dy * k; b[0] += dx * k; b[1] += dy * k; }
      }
      const prev = st.lpos; st.lpos = L.map((l, i) => { if (!l) return null; l[0] = Math.min(w - 13, Math.max(13, l[0])); l[1] = Math.min(h - 13, Math.max(13, l[1])); const p = prev && prev[i]; return p ? [p[0] * .75 + l[0] * .25, p[1] * .75 + l[1] * .25] : l; });
      let lines = '';
      st.lpos.forEach((l, i) => { const el = els[i]; if (!el) return; if (!l) { el.style.display = 'none'; return; } el.style.display = ''; el.style.transform = `translate(${l[0] - 11}px, ${l[1] - 11}px)`; lines += `<line x1="${A[i][0]}" y1="${A[i][1]}" x2="${l[0]}" y2="${l[1]}"/><circle cx="${A[i][0]}" cy="${A[i][1]}" r="2"/>`; });
      svgL.innerHTML = lines;
    }
  });
  current = { root, renderer, ro, controls, scene };
}
export function close3D() {
  if (!current) return;
  current.renderer.setAnimationLoop(null); current.ro.disconnect(); current.controls.dispose();
  current.scene.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); });
  current.renderer.dispose(); current.root.remove(); current = null; document.body.style.overflow = '';
}
