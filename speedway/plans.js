/* Carnet Speedway 5 — plans techniques dessinés pour l'app (pas des plans constructeur).
   Cotes générales publiées ; les cotes marquées * sont estimées et à vérifier sur ta trottinette. */
(function () {
const INK = '#1d1f23', DIM = '#2f55d4', SOFT = '#8a9099', ACC = '#e2541c';
const st = `<style>
 .ln{fill:none;stroke:${INK};stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round}
 .th{stroke-width:3}.hid{stroke-dasharray:5 4;stroke:${SOFT};stroke-width:1.1}
 .ax{stroke:${SOFT};stroke-width:.8;stroke-dasharray:14 3 2 3;fill:none}
 .dm{stroke:${DIM};stroke-width:.9;fill:none}.dt{fill:${DIM};font:600 12px -apple-system,sans-serif}
 .tt{fill:${INK};font:700 13px -apple-system,sans-serif;letter-spacing:.4px}
 .sm{fill:${INK};font:500 11px -apple-system,sans-serif}.mu{fill:${SOFT};font:500 10.5px -apple-system,sans-serif}
 .bx{fill:#fff;stroke:${INK};stroke-width:1.5}.bxa{fill:#fff5f0;stroke:${ACC};stroke-width:1.6}
 .pw{stroke:#c0392b;stroke-width:3;fill:none}.ph{stroke:${INK};stroke-width:2.4;fill:none}
 .sg{stroke:${DIM};stroke-width:1.3;fill:none;stroke-dasharray:6 3}
</style>
<defs><marker id="ar" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="${DIM}"/></marker>
<marker id="ak" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="${INK}"/></marker></defs>`;
// cote horizontale / verticale
const dimH = (x1, x2, y, t, ext0, ext1) => `${ext0 != null ? `<line class="dm" x1="${x1}" y1="${ext0}" x2="${x1}" y2="${y + 5}"/><line class="dm" x1="${x2}" y1="${ext1 ?? ext0}" x2="${x2}" y2="${y + 5}"/>` : ''}<line class="dm" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" marker-start="url(#ar)" marker-end="url(#ar)"/><rect x="${(x1 + x2) / 2 - t.length * 3.6 - 4}" y="${y - 16}" width="${t.length * 7.2 + 8}" height="14" fill="#fff"/><text class="dt" x="${(x1 + x2) / 2}" y="${y - 5}" text-anchor="middle">${t}</text>`;
const dimV = (x, y1, y2, t, ext0, ext1) => `${ext0 != null ? `<line class="dm" x1="${ext0}" y1="${y1}" x2="${x + 5}" y2="${y1}"/><line class="dm" x1="${ext1 ?? ext0}" y1="${y2}" x2="${x + 5}" y2="${y2}"/>` : ''}<line class="dm" x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" marker-start="url(#ar)" marker-end="url(#ar)"/><text class="dt" x="${x - 6}" y="${(y1 + y2) / 2}" text-anchor="middle" transform="rotate(-90 ${x - 6} ${(y1 + y2) / 2})">${t}</text>`;
const callout = (x, y, tx, ty, n) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="${INK}" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="2" fill="${INK}"/><circle cx="${tx}" cy="${ty}" r="9" fill="#fff" stroke="${INK}" stroke-width="1.2"/><text x="${tx}" y="${ty + 4}" text-anchor="middle" style="font:700 10.5px -apple-system,sans-serif;fill:${INK}">${n}</text>`;

/* ---------- plan d'ensemble : profil, face, dessus ---------- */
function planEnsemble() {
  const s = .42, X = x => 70 + (x + 610) * s, Y = y => 560 - y * s;
  const R = 127.5, xr = -482, xf = 482;
  const wheel = (x) => `<circle class="ln" cx="${X(x)}" cy="${Y(R)}" r="${R * s}"/><circle class="ln" cx="${X(x)}" cy="${Y(R)}" r="${88 * s}"/><circle class="ln" cx="${X(x)}" cy="${Y(R)}" r="${60 * s}"/><circle class="ln" cx="${X(x)}" cy="${Y(R)}" r="2.5"/><line class="ax" x1="${X(x) - 70}" y1="${Y(R)}" x2="${X(x) + 70}" y2="${Y(R)}"/><line class="ax" x1="${X(x)}" y1="${Y(R) - 70}" x2="${X(x)}" y2="${Y(R) + 70}"/>`;
  const arc = (x, r, a0, a1) => { const p = a => [X(x) + Math.cos(a) * r * s, Y(R) - Math.sin(a) * r * s]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path class="ln" d="M${x0} ${y0} A${r * s} ${r * s} 0 0 0 ${x1} ${y1}"/>`; };
  const top = [330, 1060];
  let side = `<text class="tt" x="70" y="40">VUE DE PROFIL (côté gauche)</text>
    <line class="ln" x1="40" y1="${Y(0)}" x2="640" y2="${Y(0)}" style="stroke:${SOFT}"/>
    ${wheel(xr)}${wheel(xf)}
    ${arc(xr, 150, Math.PI * .25, Math.PI * .85)}${arc(xf, 148, Math.PI * .12, Math.PI * .72)}
    <rect class="ln" x="${X(-340)}" y="${Y(211)}" width="${680 * s}" height="${64 * s}" rx="8"/>
    <line class="ln" x1="${X(-320)}" y1="${Y(206)}" x2="${X(320)}" y2="${Y(206)}" style="stroke:${SOFT}"/>
    <path class="ln" d="M${X(-325)} ${Y(170)} L${X(xr)} ${Y(R)}"/><path class="ln th" d="M${X(-332)} ${Y(208)} L${X(-430)} ${Y(R + 70)}" style="stroke:${ACC}"/>
    <path class="ln" d="M${X(xf)} ${Y(R)} L${X(xf - 72)} ${Y(R + 172)}"/><path class="ln th" d="M${X(xf - 30)} ${Y(R + 20)} L${X(xf - 96)} ${Y(R + 150)}" style="stroke:${ACC}"/>
    <rect class="ln" x="${X(357)}" y="${Y(337)}" width="${96 * s}" height="${74 * s}" rx="5"/>
    <path class="ln th" d="M${X(405)} ${Y(335)} L${X(top[0])} ${Y(top[1])}"/>
    <circle class="ln" cx="${X(top[0])}" cy="${Y(top[1] + 20)}" r="7"/>
    <rect class="ln" x="${X(top[0] - 36)}" y="${Y(top[1] + 56)}" width="${64 * s}" height="${18 * s}" rx="3"/>
    <path class="ln" d="M${X(top[0] + 20)} ${Y(top[1] + 14)} l 14 4"/>
    <rect class="ln" x="${X(-360)}" y="${Y(195)}" width="${16 * s}" height="${22 * s}"/>
    ${callout(X(top[0] - 4), Y(top[1] + 50), X(top[0] - 4) - 50, Y(top[1] + 90), 1)}
    ${callout(X(390), Y(700), X(390) + 60, Y(720), 2)}
    ${callout(X(405), Y(300), X(405) + 70, Y(360), 3)}
    ${callout(X(xf - 60), Y(R + 85), X(xf) + 80, Y(R + 140), 4)}
    ${callout(X(xf), Y(R), X(xf) + 80, Y(R - 40), 5)}
    ${callout(X(0), Y(190), X(0), Y(190) + 70, 6)}
    ${callout(X(-380), Y(R + 40), X(-380) - 60, Y(R + 160), 7)}
    ${callout(X(xr), Y(R), X(xr) - 50, Y(R - 70), 8)}
    ${dimH(X(-610), X(610), Y(0) + 48, '1220', Y(R), Y(R))}
    ${dimH(X(xr), X(xf), Y(0) + 24, '≈ 964 *', Y(R) + 8, Y(R) + 8)}
    ${dimV(X(610) + 40, Y(0), Y(top[1] + 120), '1180', X(xf) + 20, X(top[0]) + 20)}
    ${dimV(X(-610) - 18, Y(0), Y(255), 'Ø 255 (10″)', X(xr) - 10)}
    ${dimV(X(-140), Y(0), Y(211), '≈ 211 *')}`;
  // vue de face
  const fx = 760, F = (z) => fx + z * s;
  let face = `<text class="tt" x="${fx - 120}" y="40">VUE DE FACE</text>
    <line class="ln" x1="${fx - 140}" y1="${Y(0)}" x2="${fx + 140}" y2="${Y(0)}" style="stroke:${SOFT}"/>
    <rect class="ln" x="${F(-35)}" y="${Y(255)}" width="${70 * s}" height="${255 * s}" rx="10"/>
    <rect class="ln hid" x="${F(-116)}" y="${Y(211)}" width="${232 * s}" height="${64 * s}" rx="5"/>
    <line class="ln" x1="${F(-62)}" y1="${Y(R)}" x2="${F(-62)}" y2="${Y(R + 175)}"/><line class="ln" x1="${F(62)}" y1="${Y(R)}" x2="${F(62)}" y2="${Y(R + 175)}"/>
    <rect class="ln" x="${F(-48)}" y="${Y(337)}" width="${96 * s}" height="${74 * s}" rx="5"/>
    <line class="ln th" x1="${F(0)}" y1="${Y(337)}" x2="${F(0)}" y2="${Y(top[1])}"/>
    <rect class="ln" x="${F(-287)}" y="${Y(top[1] + 34)}" width="${574 * s}" height="${28 * s}" rx="6"/>
    <rect class="ln" x="${F(-287)}" y="${Y(top[1] + 36)}" width="${110 * s}" height="${32 * s}" rx="6" style="fill:#eef0f3"/><rect class="ln" x="${F(177)}" y="${Y(top[1] + 36)}" width="${110 * s}" height="${32 * s}" rx="6" style="fill:#eef0f3"/>
    <rect class="ln" x="${F(-43)}" y="${Y(top[1] + 66)}" width="${86 * s}" height="${20 * s}" rx="3"/>
    <line class="ax" x1="${F(0)}" y1="${Y(-30)}" x2="${F(0)}" y2="${Y(top[1] + 140)}"/>
    ${dimH(F(-287), F(287), Y(top[1] + 120), '575', Y(top[1] + 40))}
    ${dimH(F(-35), F(35), Y(0) + 24, '70', Y(R))}
    ${dimH(F(-116), F(116), Y(0) + 48, '≈ 232 *', Y(150))}`;
  // vue de dessus
  const ty0 = 760, T = (x, z) => [X(x), ty0 + z * s];
  const rect = (x0, z0, x1, z1, cls = 'ln', rx = 4) => { const [a, b] = T(x0, z0), [c, d] = T(x1, z1); return `<rect class="${cls}" x="${a}" y="${b}" width="${c - a}" height="${d - b}" rx="${rx}"/>`; };
  let topv = `<text class="tt" x="70" y="${ty0 - 140}">VUE DE DESSUS</text>
    ${rect(-340, -116, 340, 116, 'ln', 10)}${rect(-300, -98, 300, 98, 'ln hid', 4)}
    ${rect(xr - 127, -35, xr + 127, 35, 'ln', 12)}${rect(xf - 127, -35, xf + 127, 35, 'ln', 12)}
    ${rect(357, -43, 453, 43, 'ln', 5)}
    ${rect(top[0] - 14, -287, top[0] + 14, 287, 'ln', 6)}
    ${rect(top[0] - 18, -287, top[0] + 18, -177, 'ln', 6)}${rect(top[0] - 18, 177, top[0] + 18, 287, 'ln', 6)}
    ${rect(top[0] - 36, -43, top[0] + 28, 43, 'ln', 4)}
    <line class="ax" x1="${X(-640)}" y1="${ty0}" x2="${X(640)}" y2="${ty0}"/>
    ${dimV(X(610) + 40, ty0 - 287 * s, ty0 + 287 * s, '575', X(top[0]) + 20)}
    ${dimH(X(-340), X(340), ty0 + 116 * s + 28, '≈ 680 *', ty0 + 116 * s + 4)}`;
  const cart = `<g transform="translate(470 895)"><rect x="0" y="0" width="380" height="96" fill="#fff" stroke="${INK}" stroke-width="1.4"/>
    <line x1="0" y1="30" x2="380" y2="30" stroke="${INK}"/><line x1="230" y1="30" x2="230" y2="96" stroke="${INK}"/>
    <text class="tt" x="12" y="20">SPEEDWAY 5 — PLAN D'ENSEMBLE</text>
    <text class="sm" x="12" y="48">Cotes en mm · échelle libre</text>
    <text class="sm" x="12" y="64">* cote estimée, à relever</text>
    <text class="sm" x="12" y="80">Pliée : 1250 × 570 × 400</text>
    <text class="sm" x="242" y="48">Carnet Speedway 5</text><text class="mu" x="242" y="64">Schéma de principe,</text><text class="mu" x="242" y="78">pas un plan constructeur</text></g>
    <g transform="translate(40 905)" class="sm"><text class="tt" x="0" y="0">REPÈRES</text>
    ${['Écran + gâchette', 'Colonne (câbles intérieurs)', 'Potence et pliage', 'Suspension avant', 'Roue avant (moteur, disque)', 'Deck : batterie + contrôleurs', 'Suspension arrière', 'Roue arrière (moteur, disque)'].map((t, i) => `<text class="sm" x="${(i % 2) * 200}" y="${20 + Math.floor(i / 2) * 18}"><tspan style="font-weight:700">${i + 1}</tspan>  ${t}</text>`).join('')}</g>`;
  return `<svg viewBox="0 0 880 1005" xmlns="http://www.w3.org/2000/svg">${st}<rect width="880" height="1005" fill="#fff"/>${side}${face}${topv}${cart}</svg>`;
}

/* ---------- schéma électrique synoptique ---------- */
function schemaElec() {
  const B = (x, y, w, h, t, sub, cls = 'bx') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><text class="tt" x="${x + w / 2}" y="${y + (sub ? h / 2 - 2 : h / 2 + 5)}" text-anchor="middle">${t}</text>${sub ? `<text class="mu" x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle">${sub}</text>` : ''}`;
  const L = (d, cls, label, lx, ly) => `<path class="${cls}" d="${d}" marker-end="url(#ak)"/>${label ? `<text class="mu" x="${lx}" y="${ly}">${label}</text>` : ''}`;
  return `<svg viewBox="0 0 880 700" xmlns="http://www.w3.org/2000/svg">${st}<rect width="880" height="700" fill="#fff"/>
  <text class="tt" x="30" y="34">SCHÉMA ÉLECTRIQUE — SYNOPTIQUE FONCTIONNEL (version bimoteur)</text>
  ${B(40, 280, 150, 70, 'Port de charge', 'chargeur 67,2 V max *')}
  ${B(250, 240, 200, 150, '', '', 'bxa')}<text class="tt" x="350" y="268" text-anchor="middle">BATTERIE 60 V</text>
  ${B(275, 290, 150, 70, 'BMS', 'protection · coupure < 55 V')}
  ${B(540, 120, 160, 70, 'Contrôleur AV', '')}
  ${B(540, 440, 160, 70, 'Contrôleur AR', '')}
  ${B(740, 100, 120, 110, 'Moteur AV', 'moyeu, sans balais')}
  ${B(740, 420, 120, 110, 'Moteur AR', 'moyeu, sans balais')}
  ${B(250, 70, 200, 80, 'Écran + gâchette', 'marche, modes, P0–PB')}
  ${B(30, 70, 170, 60, 'Leviers de frein', 'capteur coupe-moteur')}
  ${B(30, 560, 170, 60, 'Éclairage', 'phare · feux AR · clignotants')}
  ${B(250, 590, 200, 60, 'Boutons commodo', 'clignotants · phare *')}
  ${L('M190 315 L250 315', 'pw', 'charge', 200, 306)}
  ${L('M450 300 C 500 300, 500 155, 540 155', 'pw', '+ / − 60 V', 470, 220)}
  ${L('M450 330 C 500 330, 500 475, 540 475', 'pw', '+ / − 60 V', 470, 420)}
  ${L('M700 145 L740 145', 'ph', '3 phases', 702, 136)}
  ${L('M700 475 L740 475', 'ph', '3 phases', 702, 466)}
  ${L('M740 185 L700 175', 'sg', 'Hall 5 fils', 700, 205)}
  ${L('M740 505 L700 495', 'sg', 'Hall 5 fils', 700, 528)}
  ${L('M450 110 C 500 110, 500 140, 540 140', 'sg', 'câble écran', 462, 100)}
  ${L('M620 190 L620 440', 'sg', 'liaison AV ↔ AR *', 628, 320)}
  ${L('M200 100 L250 100', 'sg', '', 0, 0)}
  ${L('M115 560 C 115 470, 520 520, 540 495', 'sg', 'alim. éclairage *', 220, 512)}
  <path class="sg" d="M280 590 L280 570 L222 570 L222 175 L300 175 L300 150" marker-end="url(#ak)"/>
  <g transform="translate(560 545)"><rect width="300" height="120" fill="#fff" stroke="${INK}"/>
  <text class="tt" x="12" y="22">LÉGENDE</text>
  <line class="pw" x1="12" y1="42" x2="52" y2="42"/><text class="sm" x="62" y="46">Puissance 60 V (gros câbles)</text>
  <line class="ph" x1="12" y1="62" x2="52" y2="62"/><text class="sm" x="62" y="66">Phases moteur (3 gros fils)</text>
  <line class="sg" x1="12" y1="82" x2="52" y2="82"/><text class="sm" x="62" y="86">Signaux (fils fins)</text>
  <text class="mu" x="12" y="108">* à vérifier sur ta trottinette</text></g>
  <text class="mu" x="30" y="688">Synoptique de principe : il montre ce qui est relié à quoi. Couleurs de fils, types de connecteurs et brochages : relève-les dans « Nomenclatures et relevés ».</text>
  </svg>`;
}
window.PLANS = { planEnsemble, schemaElec };
})();
