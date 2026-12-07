// Mittens for Pip — scene artwork (inline SVG) and hotspot layout.
// Each scene paints a full-frame picture; hotspots are <g class="hotspot">
// groups inside the SVG, with an invisible hit shape and a soft glow shape
// so players can see what answers back.

function glowEllipse(cx, cy, rx, ry) {
  return `<ellipse class="hotspot-glow" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ffd166"/>`;
}
function hitRect(x, y, w, h) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(0,0,0,0)"/>`;
}
function hitCircle(cx, cy, r) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(0,0,0,0)"/>`;
}

const SCENES = {

living: {
  name: "The Living Room",
  walkY: 592,
  start: { x: 640, y: 592 },
  svg(S) {
    const mochiOnBasket = !S.mochiMoved;
    const mittenInBasket = S.mochiMoved && !S.hasRedMitten && !S.gaveRed;
    return `
<svg viewBox="0 0 1280 640" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="lv-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8a5a36"/><stop offset="1" stop-color="#6f4526"/>
    </linearGradient>
    <linearGradient id="lv-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a4713e"/><stop offset="1" stop-color="#7d5228"/>
    </linearGradient>
    <linearGradient id="lv-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#bfe0f2"/><stop offset="1" stop-color="#e8f4fb"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="470" fill="url(#lv-wall)"/>
  <rect y="470" width="1280" height="170" fill="url(#lv-floor)"/>
  ${[0,1,2,3,4,5].map(i => `<line x1="${i*230+40}" y1="470" x2="${i*230-60}" y2="640" stroke="#6b4423" stroke-width="4"/>`).join("")}
  <ellipse cx="640" cy="580" rx="330" ry="46" fill="#a33b3b"/>
  <ellipse cx="640" cy="580" rx="270" ry="36" fill="#c0524a"/>
  <ellipse cx="640" cy="580" rx="200" ry="26" fill="#d98a4a"/>

  <!-- window with falling snow -->
  <g>
    <rect x="70" y="52" width="270" height="270" rx="10" fill="url(#lv-sky)" stroke="#4a2f1a" stroke-width="12"/>
    <rect x="70" y="176" width="270" height="10" fill="#4a2f1a"/>
    <rect x="198" y="52" width="10" height="270" fill="#4a2f1a"/>
    <circle cx="130" cy="280" r="26" fill="#fff"/><circle cx="170" cy="292" r="20" fill="#fff"/><circle cx="105" cy="292" r="16" fill="#fff"/>
    <path d="M60 322 L350 322 L330 290 L80 290 Z" fill="#5b3a20"/>
    <g class="snowfall" fill="#ffffff">
      <circle cx="110" cy="90" r="4" style="animation-duration:3.1s"/><circle cx="160" cy="70" r="3" style="animation-duration:2.4s"/>
      <circle cx="230" cy="110" r="4.5" style="animation-duration:3.8s"/><circle cx="290" cy="80" r="3" style="animation-duration:2.8s"/>
      <circle cx="260" cy="150" r="3.5" style="animation-duration:3.3s"/><circle cx="120" cy="180" r="3" style="animation-duration:2.6s"/>
    </g>
  </g>
  <g class="hotspot" data-id="window">${hitRect(70, 52, 270, 270)}${glowEllipse(205, 320, 120, 10)}</g>

  <!-- fireplace -->
  <g>
    <rect x="428" y="270" width="196" height="290" fill="#7a4a3a"/>
    <rect x="412" y="248" width="228" height="30" fill="#5f382a"/>
    <rect x="462" y="360" width="128" height="200" fill="#2b1a12"/>
    <ellipse class="flame" cx="526" cy="520" rx="34" ry="52" fill="#ff9d3c"/>
    <ellipse class="flame" cx="526" cy="532" rx="20" ry="34" fill="#ffd23c"/>
    <rect x="486" y="540" width="84" height="14" rx="7" fill="#4a2c17"/>
    <rect x="470" y="286" width="34" height="44" fill="#c0524a"/><rect x="516" y="282" width="26" height="48" fill="#3f7a4e"/>
    <rect x="552" y="288" width="30" height="42" fill="#d9a441"/>
  </g>
  <g class="hotspot" data-id="fireplace">${hitRect(428, 260, 196, 300)}${glowEllipse(526, 566, 90, 10)}</g>

  <!-- bookshelf -->
  <g>
    <rect x="692" y="80" width="196" height="356" fill="#5f382a"/>
    ${[0,1,2].map(r => `<rect x="704" y="${176 + r*112}" width="172" height="10" fill="#4a2c1c"/>`).join("")}
    ${[0,1,2].map(r => [0,1,2,3,4,5].map(i =>
      `<rect x="${712 + i*28}" y="${116 + r*112}" width="20" height="${58 + ((i*7 + r*13) % 14)}" fill="${["#c0524a","#3f7a4e","#d9a441","#4a6fa5","#8a5aa0","#c97b4a"][(i + r*2) % 6]}"/>`).join("")).join("")}
    <rect x="692" y="426" width="196" height="14" fill="#4a2c1c"/>
  </g>
  <g class="hotspot" data-id="bookshelf">${hitRect(692, 80, 196, 356)}${glowEllipse(790, 452, 90, 10)}</g>

  <!-- Grandma Hoot on her armchair -->
  <g>
    <rect x="946" y="392" width="176" height="150" rx="26" fill="#7a3b4e"/>
    <rect x="928" y="330" width="212" height="90" rx="30" fill="#8c4763"/>
    <rect x="920" y="430" width="34" height="90" rx="14" fill="#7a3b4e"/>
    <rect x="1114" y="430" width="34" height="90" rx="14" fill="#7a3b4e"/>
    <ellipse cx="1034" cy="368" rx="47" ry="52" fill="#8a6844"/>
    <ellipse cx="1034" cy="382" rx="32" ry="34" fill="#e8d9b8"/>
    <circle cx="1018" cy="356" r="13" fill="#fff"/><circle cx="1050" cy="356" r="13" fill="#fff"/>
    <circle cx="1018" cy="357" r="6.5" fill="#26221f"/><circle cx="1050" cy="357" r="6.5" fill="#26221f"/>
    <path d="M1028 368 L1034 376 L1040 368 Z" fill="#e8a13c"/>
    <path d="M992 330 q10 -16 24 -6 M1052 324 q14 -10 24 6" stroke="#8a6844" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M1006 414 q28 12 56 0 l-4 26 q-24 8 -48 0 Z" fill="#b4552d"/>
    <circle cx="1034" cy="424" r="5" fill="#ffd166"/>
  </g>
  <g class="hotspot" data-id="hoot">${hitCircle(1034, 380, 86)}${glowEllipse(1034, 556, 96, 10)}</g>

  <!-- laundry basket and Mochi -->
  <g>
    <path d="M168 470 L392 470 L368 566 L192 566 Z" fill="#c99a5b"/>
    <path d="M168 470 L392 470 L386 506 L174 506 Z" fill="#b5854a"/>
    ${[0,1,2].map(i => `<line x1="${178 + i*6}" y1="${516 + i*16}" x2="${382 - i*6}" y2="${516 + i*16}" stroke="#a5763f" stroke-width="5"/>`).join("")}
    <path d="M210 470 q30 -26 62 -6 q34 -22 66 2 q22 4 30 14 l-186 0 q8 -12 28 -10Z" fill="#e8eef2"/>
    ${mittenInBasket ? `<g transform="rotate(-14 300 452)"><rect x="282" y="420" width="36" height="44" rx="14" fill="#c0392b"/><rect x="282" y="452" width="36" height="12" fill="#922b21"/><circle cx="322" cy="438" r="11" fill="#c0392b"/></g>` : ""}
    ${mochiOnBasket ? `
    <g>
      <ellipse cx="280" cy="452" rx="66" ry="26" fill="#5b5f6b"/>
      <circle cx="338" cy="436" r="24" fill="#5b5f6b"/>
      <path d="M322 420 l-4 -14 l14 8 Z" fill="#5b5f6b"/><path d="M348 418 l6 -13 l10 11 Z" fill="#5b5f6b"/>
      <circle cx="332" cy="438" r="3.4" fill="#26221f"/><circle cx="350" cy="438" r="3.4" fill="#26221f"/>
      <path d="M214 458 q-26 4 -30 -14" stroke="#5b5f6b" stroke-width="10" fill="none" stroke-linecap="round"/>
      <text class="zzz" x="356" y="404" font-size="24" fill="#cfd8e3">z</text>
      <text class="zzz" x="368" y="392" font-size="17" fill="#cfd8e3" style="animation-delay:1.2s">z</text>
    </g>` : `
    <g>
      <ellipse cx="420" cy="540" rx="40" ry="16" fill="#5b5f6b"/>
      <circle cx="452" cy="528" r="17" fill="#5b5f6b"/>
      <path d="M440 516 l-3 -10 l10 6 Z" fill="#5b5f6b"/><path d="M458 514 l4 -9 l8 8 Z" fill="#5b5f6b"/>
      <circle cx="448" cy="529" r="2.6" fill="#26221f"/><circle cx="460" cy="529" r="2.6" fill="#26221f"/>
      <path d="M384 544 q-20 2 -22 -12" stroke="#5b5f6b" stroke-width="8" fill="none" stroke-linecap="round"/>
    </g>`}
  </g>
  <g class="hotspot" data-id="basket">${hitRect(160, 420, 250, 150)}${glowEllipse(280, 580, 110, 10)}</g>
  ${mochiOnBasket ? `<g class="hotspot" data-id="mochi">${hitCircle(300, 440, 62)}</g>` : `<g class="hotspot" data-id="mochi">${hitCircle(428, 532, 44)}</g>`}

  <!-- doors -->
  <g>
    <rect x="0" y="170" width="66" height="330" fill="#4a2f1a"/>
    <rect x="10" y="186" width="46" height="140" fill="#5f3d22"/><rect x="10" y="342" width="46" height="140" fill="#5f3d22"/>
    <rect x="2" y="120" width="120" height="34" rx="6" fill="#2f4a5e"/>
    <text x="62" y="143" font-size="17" fill="#ffe9a8" text-anchor="middle" font-weight="bold">← PORCH</text>
  </g>
  <g class="hotspot" data-id="door-porch">${hitRect(0, 120, 130, 390)}${glowEllipse(40, 520, 44, 10)}</g>
  <g>
    <rect x="1214" y="170" width="66" height="330" fill="#4a2f1a"/>
    <rect x="1224" y="186" width="46" height="140" fill="#5f3d22"/><rect x="1224" y="342" width="46" height="140" fill="#5f3d22"/>
    <rect x="1150" y="120" width="128" height="34" rx="6" fill="#5e2f2f"/>
    <text x="1214" y="143" font-size="17" fill="#ffe9a8" text-anchor="middle" font-weight="bold">KITCHEN →</text>
  </g>
  <g class="hotspot" data-id="door-kitchen">${hitRect(1150, 120, 130, 390)}${glowEllipse(1240, 520, 44, 10)}</g>
</svg>`;
  },
  hotspots: [
    { id: "window", name: "Look: snowy window", x: 300, y: 470 },
    { id: "fireplace", name: "Look: fireplace", x: 526, y: 592 },
    { id: "bookshelf", name: "Look: bookshelf", x: 790, y: 500 },
    { id: "hoot", name: "Talk: Grandma Hoot", x: 1010, y: 592 },
    { id: "basket", name: "Look: laundry basket", x: 300, y: 592 },
    { id: "mochi", name: "Mochi the cat", x: 380, y: 592 },
    { id: "door-porch", name: "Go: to the porch", x: 120, y: 560 },
    { id: "door-kitchen", name: "Go: to the kitchen", x: 1160, y: 560 },
  ],
},

kitchen: {
  name: "The Kitchen",
  walkY: 592,
  start: { x: 240, y: 592 },
  svg(S) {
    const jarOpen = S.jarOpened;
    return `
<svg viewBox="0 0 1280 640" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="kt-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7fae7a"/><stop offset="1" stop-color="#64925f"/>
    </linearGradient>
    <linearGradient id="kt-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b98a56"/><stop offset="1" stop-color="#96693a"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="452" fill="url(#kt-wall)"/>
  <rect y="452" width="1280" height="188" fill="url(#kt-floor)"/>
  ${[0,1,2,3,4,5,6,7].map(i => `<rect x="${i*164+8}" y="470" width="150" height="66" fill="${i % 2 ? "#a87c4c" : "#bd905c"}"/>`).join("")}

  <!-- window -->
  <rect x="520" y="46" width="230" height="200" rx="10" fill="#dceef8" stroke="#4c3a24" stroke-width="10"/>
  <rect x="628" y="46" width="8" height="200" fill="#4c3a24"/>
  <circle cx="580" cy="200" r="20" fill="#fff"/><circle cx="612" cy="210" r="15" fill="#fff"/>
  <circle cx="690" cy="196" r="18" fill="#fff"/><circle cx="716" cy="206" r="13" fill="#fff"/>
  <g class="hotspot" data-id="k-window">${hitRect(520, 46, 230, 200)}${glowEllipse(635, 258, 100, 9)}</g>

  <!-- cabinets and counter -->
  <rect x="40" y="60" width="400" height="130" fill="#8a6844"/>
  <rect x="56" y="76" width="112" height="98" fill="#a37c50"/><rect x="184" y="76" width="112" height="98" fill="#a37c50"/><rect x="312" y="76" width="112" height="98" fill="#a37c50"/>
  <rect x="30" y="330" width="700" height="26" fill="#6e4f2e"/>
  <rect x="40" y="356" width="680" height="110" fill="#8a6844"/>
  <rect x="60" y="372" width="150" height="80" fill="#75562f"/><rect x="230" y="372" width="150" height="80" fill="#75562f"/><rect x="400" y="372" width="150" height="80" fill="#75562f"/><rect x="570" y="372" width="130" height="80" fill="#75562f"/>

  <!-- cookie jar on the counter -->
  <g>
    <ellipse cx="330" cy="330" rx="66" ry="10" fill="rgba(0,0,0,.18)"/>
    <path d="M282 330 L290 246 Q330 228 370 246 L378 330 Z" fill="#bfe0f2" opacity="0.92"/>
    <circle cx="308" cy="292" r="13" fill="#c98a4a"/><circle cx="308" cy="292" r="3" fill="#7a4a21"/>
    <circle cx="338" cy="306" r="13" fill="#d99a55"/><circle cx="338" cy="306" r="3" fill="#7a4a21"/>
    <circle cx="326" cy="272" r="12" fill="#c98a4a"/><circle cx="326" cy="272" r="3" fill="#7a4a21"/>
    ${jarOpen ? `<ellipse cx="330" cy="240" rx="48" ry="10" fill="#8a5a2a" transform="rotate(-24 378 226)"/><ellipse cx="384" cy="222" rx="48" ry="10" fill="#a5763f" transform="rotate(-24 378 226)"/>`
               : `<ellipse cx="330" cy="240" rx="48" ry="10" fill="#a5763f"/><circle cx="330" cy="232" r="9" fill="#8a5a2a"/>`}
    <rect x="286" y="298" width="88" height="20" rx="6" fill="#fff3d6"/>
    <text x="330" y="313" font-size="14.5" text-anchor="middle" fill="#7a4a21" font-weight="bold">FISH COOKIES</text>
  </g>
  <g class="hotspot" data-id="jar">${hitRect(272, 210, 130, 124)}${glowEllipse(330, 344, 70, 9)}</g>

  <!-- hanging pans and shelf -->
  <rect x="790" y="86" width="200" height="10" fill="#6e4f2e"/>
  <circle cx="836" cy="140" r="30" fill="#9aa3ad"/><circle cx="836" cy="140" r="22" fill="#c3ccd4"/>
  <circle cx="916" cy="132" r="24" fill="#8a5a2a"/><circle cx="916" cy="132" r="17" fill="#c98a4a"/>
  <rect x="1040" y="70" width="180" height="96" fill="#8a6844"/>
  <rect x="1056" y="84" width="44" height="66" fill="#c0524a"/><rect x="1110" y="84" width="44" height="66" fill="#3f7a4e"/><rect x="1164" y="84" width="44" height="66" fill="#d9a441"/>

  <!-- stove with kettle -->
  <g>
    <rect x="880" y="330" width="330" height="136" fill="#3c3f45"/>
    <rect x="880" y="330" width="330" height="22" fill="#2c2e33"/>
    <circle cx="950" cy="341" r="7" fill="#c0524a"/><circle cx="1000" cy="341" r="7" fill="#c0524a"/>
    <rect x="1006" y="376" width="150" height="66" rx="8" fill="#24262a"/>
    <rect x="1020" y="388" width="122" height="42" rx="6" fill="#f2762e" opacity="0.85"/>
    <g>
      <path d="M902 330 q4 -34 34 -38 l64 0 q30 4 34 38 Z" fill="#7d8894"/>
      <path d="M1034 306 q30 -8 34 12 q-16 10 -34 2 Z" fill="#7d8894"/>
      <rect x="940" y="282" width="52" height="12" rx="6" fill="#5b636d"/>
      <path d="M902 312 q-20 -6 -16 -22" stroke="#7d8894" stroke-width="9" fill="none"/>
      <g fill="#ffffff">
        <circle class="steam" cx="1050" cy="286" r="6"/>
        <circle class="steam" cx="1060" cy="282" r="4.5" style="animation-delay:.7s"/>
        <circle class="steam" cx="1042" cy="280" r="4" style="animation-delay:1.4s"/>
      </g>
    </g>
  </g>
  <g class="hotspot" data-id="kettle">${hitRect(880, 260, 190, 110)}${glowEllipse(966, 344, 84, 9)}</g>
  <g class="hotspot" data-id="stove">${hitRect(1000, 360, 210, 106)}${glowEllipse(1100, 480, 90, 9)}</g>

  <!-- table with a mug and a note -->
  <g>
    <rect x="470" y="486" width="330" height="20" rx="8" fill="#7a5230"/>
    <rect x="500" y="506" width="18" height="80" fill="#654325"/><rect x="752" y="506" width="18" height="80" fill="#654325"/>
    <rect x="560" y="446" width="46" height="40" rx="6" fill="#c0524a"/>
    <path d="M606 456 q20 8 0 22" stroke="#c0524a" stroke-width="6" fill="none"/>
    <rect x="664" y="452" width="86" height="34" rx="4" fill="#fff3d6" transform="rotate(-4 707 469)"/>
    <text x="707" y="474" font-size="13.5" text-anchor="middle" fill="#7a4a21" transform="rotate(-4 707 469)">warm drinks for kind guests</text>
  </g>
  <g class="hotspot" data-id="table">${hitRect(460, 440, 350, 150)}${glowEllipse(635, 600, 150, 10)}</g>

  <!-- door back to the living room -->
  <g>
    <rect x="0" y="170" width="66" height="330" fill="#4a2f1a"/>
    <rect x="10" y="186" width="46" height="140" fill="#5f3d22"/><rect x="10" y="342" width="46" height="140" fill="#5f3d22"/>
    <rect x="2" y="120" width="170" height="34" rx="6" fill="#2f4a5e"/>
    <text x="87" y="143" font-size="17" fill="#ffe9a8" text-anchor="middle" font-weight="bold">← LIVING ROOM</text>
  </g>
  <g class="hotspot" data-id="door-living">${hitRect(0, 120, 180, 390)}${glowEllipse(40, 520, 44, 10)}</g>
</svg>`;
  },
  hotspots: [
    { id: "k-window", name: "Look: kitchen window", x: 635, y: 420 },
    { id: "jar", name: "Open: cookie jar", x: 330, y: 420 },
    { id: "kettle", name: "Take: kettle", x: 950, y: 480 },
    { id: "stove", name: "Look: stove", x: 1100, y: 500 },
    { id: "table", name: "Look: kitchen table", x: 635, y: 592 },
    { id: "door-living", name: "Go: to the living room", x: 120, y: 560 },
  ],
},

porch: {
  name: "The Porch at Dusk",
  walkY: 592,
  start: { x: 200, y: 592 },
  svg(S) {
    const iceThere = !S.blueMelted;
    const pipMittens = (S.gaveRed ? 1 : 0) + (S.gaveBlue ? 1 : 0);
    const lit = S.won;
    return `
<svg viewBox="0 0 1280 640" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="po-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a4a7a"/><stop offset="0.6" stop-color="#7a5a8c"/><stop offset="1" stop-color="#c97b6a"/>
    </linearGradient>
    <linearGradient id="po-snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#dfe9f5"/><stop offset="1" stop-color="#b9cadd"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="430" fill="url(#po-sky)"/>
  <circle cx="1130" cy="86" r="34" fill="#f5eeda"/><circle cx="1118" cy="78" r="30" fill="url(#po-sky)" opacity="0.55"/>
  <rect y="420" width="1280" height="220" fill="url(#po-snow)"/>
  <path d="M0 430 Q 320 408 640 428 T 1280 424 L1280 640 L0 640 Z" fill="#e8f0f8"/>
  <g fill="#2f4460">
    <path d="M620 428 l26 -120 l26 120 Z"/><path d="M690 428 l22 -96 l22 96 Z"/>
    <path d="M1060 428 l24 -110 l24 110 Z"/><path d="M540 428 l20 -84 l20 84 Z"/>
  </g>
  <g class="snowfall" fill="#ffffff">
    <circle cx="300" cy="80" r="3.5" style="animation-duration:3s"/><circle cx="520" cy="50" r="3" style="animation-duration:2.5s"/>
    <circle cx="760" cy="100" r="4" style="animation-duration:3.6s"/><circle cx="980" cy="60" r="3" style="animation-duration:2.9s"/>
    <circle cx="180" cy="150" r="3" style="animation-duration:3.2s"/><circle cx="880" cy="170" r="3.5" style="animation-duration:2.7s"/>
  </g>

  <!-- house wall and door -->
  <g>
    <rect x="0" y="90" width="240" height="420" fill="#6f4526"/>
    <rect x="30" y="150" width="110" height="290" fill="#4a2f1a"/>
    <rect x="44" y="166" width="82" height="120" fill="#5f3d22"/><rect x="44" y="300" width="82" height="120" fill="#5f3d22"/>
    <circle cx="118" cy="300" r="6" fill="#d9a441"/>
    <rect x="160" y="120" width="66" height="90" fill="#ffe9a8" stroke="#4a2f1a" stroke-width="6"/>
    <rect x="190" y="120" width="6" height="90" fill="#4a2f1a"/><rect x="160" y="160" width="66" height="6" fill="#4a2f1a"/>
    <path d="M0 96 L260 96 L240 60 L20 60 Z" fill="#e8f0f8"/>
    <!-- mitten hook -->
    <path d="M196 250 q16 2 14 16 q-2 10 -12 10" stroke="#d9a441" stroke-width="6" fill="none" stroke-linecap="round"/>
    <text x="150" y="316" font-size="14" fill="#ffe9a8" font-weight="bold">mitten hook</text>
  </g>
  <g class="hotspot" data-id="door-inside">${hitRect(20, 130, 140, 330)}${glowEllipse(85, 470, 60, 10)}</g>
  <g class="hotspot" data-id="hook">${hitRect(150, 230, 90, 90)}${glowEllipse(196, 330, 40, 8)}</g>

  <!-- lantern posts -->
  ${[430, 700, 1150].map((x, i) => `
  <g class="${lit ? "lantern-lit" : ""}">
    <rect x="${x - 5}" y="330" width="10" height="150" fill="#3a2c20"/>
    <rect x="${x - 20}" y="296" width="40" height="44" rx="6" fill="${lit ? "#ffca6a" : "#5a6a7d"}"/>
    <path d="M${x - 26} 296 L${x} 276 L${x + 26} 296 Z" fill="#3a2c20"/>
    ${lit ? `<circle cx="${x}" cy="318" r="10" fill="#ffe9a8"/>` : ""}
  </g>`).join("")}
  <g class="hotspot" data-id="lanterns">${hitRect(400, 270, 800, 220)}${glowEllipse(700, 500, 300, 10)}</g>

  <!-- fence -->
  <g fill="#7a5a3a">
    ${[0,1,2,3,4,5,6,7,8,9].map(i => `<rect x="${300 + i*104}" y="392" width="16" height="66"/>`).join("")}
    <rect x="290" y="404" width="990" height="12"/><rect x="290" y="430" width="990" height="12"/>
  </g>

  <!-- ice block with the blue mitten -->
  ${iceThere ? `
  <g>
    <path d="M300 580 L316 486 Q370 462 424 486 L438 580 Z" fill="#a8d4f0" opacity="0.85"/>
    <path d="M316 486 Q370 462 424 486 L420 520 Q368 500 320 520 Z" fill="#cfe9fa" opacity="0.9"/>
    <g transform="rotate(12 368 528)"><rect x="350" y="500" width="36" height="46" rx="14" fill="#3f6fb5"/><rect x="350" y="534" width="36" height="12" fill="#2f558c"/><circle cx="390" cy="516" r="11" fill="#3f6fb5"/></g>
    <path d="M330 500 l18 22 M404 496 l-14 26" stroke="#eaf6ff" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g class="hotspot" data-id="ice">${hitRect(292, 456, 156, 130)}${glowEllipse(368, 596, 76, 10)}</g>` : `
  <g>
    <ellipse cx="368" cy="586" rx="70" ry="10" fill="#9db8d2"/>
    <path d="M318 580 q10 -8 20 0 M392 578 q10 -8 20 0" stroke="#cfe9fa" stroke-width="5" fill="none"/>
  </g>`}

  <!-- Pip the snowman -->
  <g>
    <ellipse cx="920" cy="586" rx="110" ry="14" fill="#b9cadd"/>
    <circle cx="920" cy="512" r="66" fill="#ffffff"/>
    <circle cx="920" cy="404" r="50" fill="#ffffff"/>
    <circle cx="920" cy="318" r="38" fill="#ffffff"/>
    <circle cx="907" cy="310" r="4.6" fill="#26221f"/><circle cx="933" cy="310" r="4.6" fill="#26221f"/>
    <path d="M920 318 L946 326 L920 330 Z" fill="#f2762e"/>
    <path d="M906 344 Q920 350 934 344" stroke="#26221f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="920" cy="392" r="5" fill="#26221f"/><circle cx="920" cy="418" r="5" fill="#26221f"/>
    <circle cx="920" cy="496" r="5.5" fill="#26221f"/><circle cx="920" cy="526" r="5.5" fill="#26221f"/>
    <rect x="884" y="272" width="72" height="14" fill="#3a2c20"/><rect x="894" y="232" width="52" height="42" fill="#3a2c20"/>
    <rect x="884" y="352" width="72" height="10" fill="#c0392b"/>
    <path d="M874 396 L806 356" stroke="#7a5230" stroke-width="8" stroke-linecap="round"/>
    <path d="M966 396 L1036 362" stroke="#7a5230" stroke-width="8" stroke-linecap="round"/>
    ${pipMittens >= 1 ? `<g transform="rotate(-18 800 350)"><rect x="784" y="322" width="32" height="40" rx="13" fill="#c0392b"/><rect x="784" y="352" width="32" height="11" fill="#922b21"/><circle cx="820" cy="338" r="10" fill="#c0392b"/></g>` : ""}
    ${pipMittens >= 2 ? `<g transform="rotate(16 1042 356)"><rect x="1026" y="328" width="32" height="40" rx="13" fill="#3f6fb5"/><rect x="1026" y="358" width="32" height="11" fill="#2f558c"/><circle cx="1022" cy="344" r="10" fill="#3f6fb5"/></g>` : ""}
  </g>
  <g class="hotspot" data-id="pip">${hitCircle(920, 430, 130)}${glowEllipse(920, 606, 120, 11)}</g>
</svg>`;
  },
  hotspots: [
    { id: "door-inside", name: "Go: back inside", x: 200, y: 560 },
    { id: "hook", name: "Look: mitten hook", x: 240, y: 470 },
    { id: "lanterns", name: "Look: festival lanterns", x: 700, y: 540 },
    { id: "ice", name: "Look: block of ice", x: 420, y: 592 },
    { id: "pip", name: "Talk: Pip the snowman", x: 800, y: 592 },
  ],
},
};
