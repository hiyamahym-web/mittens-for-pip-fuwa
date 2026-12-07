// Mittens for Pip — game engine: walking, hotspots, dialogue, inventory,
// and the whole interaction script. State lives in S; scenes.js paints.

const ITEMS = {
  cookie:     { emoji: "🍪", name: "Fish Cookie",        color: "#d99a55" },
  kettle:     { emoji: "🫖", name: "Kettle of Hot Water", color: "#7d8894" },
  redMitten:  { emoji: "🧤", name: "Red Mitten",          color: "#c0392b" },
  blueMitten: { emoji: "🧤", name: "Blue Mitten",         color: "#3f6fb5" },
};

const S = {
  started: false, won: false, scene: "living",
  jarOpened: false, hasCookie: false,
  mochiMoved: false, hasRedMitten: false, gaveRed: false,
  hasKettle: false, blueMelted: false, hasBlueMitten: false, gaveBlue: false,
  metPip: false, clicks: 0, startedAt: 0,
};
let inventory = [];
let selectedItem = null;
let fuwaPos = { x: 640, y: 592 };
let walkTimer = null;
let dialogueQueue = [];
let dialogueDone = null;

const $ = (id) => document.getElementById(id);
const stageEl = $("stage"), sceneEl = $("scene"), fuwaEl = $("fuwa");
const tooltipEl = $("tooltip"), dialogueEl = $("dialogue");
const speakerEl = $("speaker"), lineEl = $("line"), slotsEl = $("slots");
const objectiveEl = $("objective");

function render() {
  sceneEl.innerHTML = SCENES[S.scene].svg(S);
  bindHotspots();
  placeFuwa(fuwaPos.x, fuwaPos.y, true);
  renderInventory();
  updateObjective();
}

function placeFuwa(x, y, instant) {
  fuwaPos = { x, y };
  fuwaEl.style.left = (x / 1280 * 100) + "%";
  fuwaEl.style.top = (y / 640 * 100) + "%";
}

function bindHotspots() {
  const defs = Object.fromEntries(SCENES[S.scene].hotspots.map(h => [h.id, h]));
  sceneEl.querySelectorAll(".hotspot").forEach(g => {
    const def = defs[g.dataset.id];
    if (!def) return;
    g.addEventListener("mouseenter", () => {
      tooltipEl.textContent = selectedItem && canUseOn(selectedItem, def.id)
        ? `Use ${ITEMS[selectedItem].name}: ${def.name.split(": ").pop()}`
        : def.name;
      tooltipEl.classList.add("show");
    });
    g.addEventListener("mouseleave", () => tooltipEl.classList.remove("show"));
    g.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (!S.started || S.won || dialogueQueue.length) return;
      S.clicks++;
      walkTo(def, () => interact(def.id));
    });
  });
}

stageEl.addEventListener("mousemove", (ev) => {
  const r = stageEl.getBoundingClientRect();
  tooltipEl.style.left = ((ev.clientX - r.left) / r.width * 100) + "%";
  tooltipEl.style.top = ((ev.clientY - r.top) / r.height * 100) + "%";
});
stageEl.addEventListener("click", () => { if (dialogueQueue.length) advanceDialogue(); });
dialogueEl.addEventListener("click", () => { if (dialogueQueue.length) advanceDialogue(); });

function walkTo(def, onArrive) {
  const from = { ...fuwaPos };
  const to = { x: def.x, y: def.y };
  const dist = Math.hypot(to.x - from.x, to.y - from.y);
  const duration = Math.max(180, Math.min(900, dist * 0.9));
  fuwaEl.classList.add("walking");
  fuwaEl.style.transform = `translate(-50%, -100%) scaleX(${to.x < from.x ? -1 : 1})`;
  if (walkTimer) cancelAnimationFrame(walkTimer);
  const t0 = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - t0) / duration);
    placeFuwa(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t);
    if (t < 1) { walkTimer = requestAnimationFrame(step); }
    else { fuwaEl.classList.remove("walking"); onArrive && onArrive(); }
  };
  walkTimer = requestAnimationFrame(step);
}

function say(lines, onDone) {
  dialogueQueue = [...lines];
  dialogueDone = onDone || null;
  showCurrentLine();
}
function showCurrentLine() {
  if (!dialogueQueue.length) { endDialogue(); return; }
  const [speaker, text] = dialogueQueue[0];
  speakerEl.textContent = speaker;
  lineEl.textContent = text;
  dialogueEl.classList.remove("hidden");
}
function advanceDialogue() {
  dialogueQueue.shift();
  if (dialogueQueue.length) showCurrentLine(); else endDialogue();
}
function endDialogue() {
  dialogueEl.classList.add("hidden");
  const done = dialogueDone; dialogueDone = null;
  if (done) done();
}

function addItem(id) { if (!inventory.includes(id)) inventory.push(id); renderInventory(); }
function removeItem(id) {
  inventory = inventory.filter(i => i !== id);
  if (selectedItem === id) selectedItem = null;
  renderInventory();
}
function renderInventory() {
  slotsEl.innerHTML = "";
  inventory.forEach(id => {
    const item = ITEMS[id];
    const d = document.createElement("div");
    d.className = "slot" + (selectedItem === id ? " selected" : "");
    d.style.borderColor = selectedItem === id ? "#ffd166" : item.color;
    d.innerHTML = `${item.emoji}<span class="tip">${item.name}</span>`;
    d.addEventListener("click", () => {
      selectedItem = selectedItem === id ? null : id;
      renderInventory();
    });
    slotsEl.appendChild(d);
  });
}

function updateObjective() {
  const found = (S.hasRedMitten || S.gaveRed ? 1 : 0) + (S.hasBlueMitten || S.gaveBlue ? 1 : 0);
  const given = (S.gaveRed ? 1 : 0) + (S.gaveBlue ? 1 : 0);
  objectiveEl.textContent = S.won
    ? "Objective complete — happy festival!"
    : given > 0
      ? `Objective: ${given} of Pip's mittens delivered — one to go!`
      : `Objective: find Pip's two lost mittens (${found}/2 found)`;
}

function goScene(name, entryX) {
  S.scene = name;
  fuwaPos = { x: entryX, y: SCENES[name].walkY };
  sceneEl.style.opacity = "0";
  setTimeout(() => { render(); sceneEl.style.opacity = "1"; }, 160);
}
sceneEl.style.transition = "opacity .16s";

function canUseOn(item, hotspotId) {
  return (item === "cookie" && hotspotId === "mochi")
      || (item === "kettle" && hotspotId === "ice")
      || ((item === "redMitten" || item === "blueMitten") && hotspotId === "pip");
}

// ---- interaction script -------------------------------------------------

function interact(id) {
  if (selectedItem) { if (useItemOn(selectedItem, id)) return; }
  const fn = INTERACTIONS[S.scene] && INTERACTIONS[S.scene][id];
  if (fn) fn();
}

function useItemOn(item, id) {
  if (item === "cookie" && id === "mochi" && !S.mochiMoved) { giveCookieToMochi(); return true; }
  if (item === "kettle" && id === "ice" && !S.blueMelted) { meltIce(); return true; }
  if ((item === "redMitten" || item === "blueMitten") && id === "pip") { giveMitten(item); return true; }
  if (item === "cookie") say([["Fuwa", "I shouldn't offer that to just anyone. This is Mochi-grade diplomacy."]]);
  else if (item === "kettle") say([["Fuwa", "Pouring hot water there would be a whole different story."]]);
  else say([["Fuwa", "Pip is the one with cold hands, not this."]]);
  selectedItem = null; renderInventory();
  return true;
}

function giveCookieToMochi() {
  removeItem("cookie"); S.hasCookie = false; S.mochiMoved = true;
  say([
    ["Mochi", "…mrrp? A fish cookie?! For me?"],
    ["Fuwa", "All yours, Mochi. I just need the laundry basket for one minute."],
    ["Mochi", "Take it. Take the whole house. This cookie is perfect."],
  ], render);
}

function meltIce() {
  removeItem("kettle"); S.hasKettle = false; S.blueMelted = true;
  S.hasBlueMitten = true; addItem("blueMitten");
  say([
    ["Fuwa", "Sssss… the ice is giving up. Steam everywhere!"],
    ["Fuwa", "The blue mitten! Slightly damp, entirely wonderful."],
  ], render);
}

function giveMitten(item) {
  removeItem(item);
  if (item === "redMitten") { S.hasRedMitten = false; S.gaveRed = true; }
  else { S.hasBlueMitten = false; S.gaveBlue = true; }
  const both = S.gaveRed && S.gaveBlue;
  const lines = item === "redMitten"
    ? [["Pip", "The red one! Oh, warmth. Beautiful, beautiful warmth."]]
    : [["Pip", "The blue one! A little damp, and absolutely perfect."]];
  if (!both) lines.push(["Pip", "One mitten on, one to go. My other hand is doing a brave face."]);
  say(lines, () => { render(); if (both) winGame(); });
}

function winGame() {
  S.won = true;
  say([
    ["Pip", "BOTH mittens! Everybody look — I can wave properly!"],
    ["Fuwa", "Happy festival, Pip. A promise is a promise."],
  ], () => {
    render();
    const mins = Math.max(1, Math.round((Date.now() - S.startedAt) / 60000));
    $("end-stats").textContent = `Finished with ${S.clicks} clicks in about ${mins} minute${mins > 1 ? "s" : ""}. Pip rates this rescue: 10/10.`;
    $("end-screen").classList.remove("hidden");
  });
}

const INTERACTIONS = {
living: {
  window() { say([["Fuwa", "Snow, snow and more snow. Pip must be freezing out there — all the more reason to hurry."]]); },
  fireplace() { say([["Fuwa", S.mochiMoved ? "Warm paws, warm heart. Back to the search." : "The fire is doing its best. If only mittens could be knitted in one morning…"]]); },
  bookshelf() {
    const lines = [
      "\"The Care and Keeping of Snowmen\", chapter one: a snowman without mittens is a snowman waiting to wave.",
      "\"One Hundred Sock Mysteries\". The dryer did it. It is always the dryer.",
      "Grandma Hoot's cookbook. The fish cookie recipe is bookmarked with three feathers.",
    ];
    say([["Fuwa", lines[Math.floor(S.clicks / 3) % lines.length]]]);
  },
  hoot() {
    if (!S.mochiMoved && !S.hasCookie) say([
      ["Grandma Hoot", "Good morning, Fuwa. Pip's mittens again? The red one went into the wash yesterday…"],
      ["Fuwa", "The laundry basket! But Mochi is asleep right on top of it."],
      ["Grandma Hoot", "Then bring Mochi a reason to move, dear. Cats dream of fish. The kitchen jar, perhaps."],
    ]);
    else if (!S.mochiMoved && S.hasCookie) say([
      ["Grandma Hoot", "Is that a fish cookie I smell? Mochi will trade you the whole basket for that."],
    ]);
    else if (S.mochiMoved && !S.hasRedMitten && !S.gaveRed) say([
      ["Grandma Hoot", "There he goes, happy as can be. Quick paws now — the red mitten is in the basket."],
    ]);
    else if (!S.hasBlueMitten && !S.gaveBlue) say([
      ["Grandma Hoot", "One mitten found. The blue one slipped off its hook by the porch door and froze solid, poor thing. Something hot might persuade it."],
    ]);
    else if (!(S.gaveRed && S.gaveBlue)) say([
      ["Grandma Hoot", S.gaveRed || S.gaveBlue ? "One mitten delivered already. One to go, little one." : "Both mittens! Off you go — Pip's hands are waiting, and so is the festival."],
    ]);
  },
  basket() {
    if (!S.mochiMoved) say([["Fuwa", "The laundry basket. Mochi is using it as a boat in a sea of dreams. I can't reach anything under him."]]);
    else if (!S.hasRedMitten && !S.gaveRed) {
      S.hasRedMitten = true; addItem("redMitten");
      say([["Fuwa", "The red mitten! Still warm from the wash. One down, one to go."]], render);
    } else say([["Fuwa", "Just socks now. So many single socks."]]);
  },
  mochi() {
    if (!S.mochiMoved) say([["Fuwa", "Mochi is fast asleep. I could never just move him… unless snacks were involved."]]);
    else say([["Mochi", "Busy. I am writing a poem about the cookie. It rhymes 'fish' with 'fish'."]]);
  },
  "door-porch"() { goScene("porch", 200); },
  "door-kitchen"() { goScene("kitchen", 240); },
},
kitchen: {
  "k-window"() { say([["Fuwa", "The porch is right outside. Pip is out there, waving with bare twig hands."]]); },
  jar() {
    if (!S.jarOpened) {
      S.jarOpened = true; S.hasCookie = true; addItem("cookie");
      say([
        ["Fuwa", "The lid pops off. Fish cookies! Mochi's one true weakness."],
        ["Fuwa", "I'll take one. For diplomacy."],
      ], render);
    } else if (S.hasCookie) say([["Fuwa", "One fish cookie is enough. Diplomacy has limits."]]);
    else say([["Fuwa", "The jar is empty. Somewhere, a cat sends his regards."]]);
  },
  kettle() {
    if (!S.hasKettle && !S.blueMelted) {
      S.hasKettle = true; addItem("kettle");
      say([["Fuwa", "A kettle of hot water, fresh off the stove. Careful now — wobbly paws."]], render);
    } else if (S.blueMelted) say([["Fuwa", "The kettle is empty now. It did its duty beautifully."]]);
    else say([["Fuwa", "One kettle is all my paws can carry."]]);
  },
  stove() { say([["Fuwa", S.blueMelted ? "The stove hums a warm little song, proud of itself." : "The stove hums a warm little song. Hot water melts ice — even I know that one."]]); },
  table() { say([["Fuwa", "A note on the table: \"warm drinks for kind guests\". Grandma Hoot leaves the kindest notes."]]); },
  "door-living"() { goScene("living", 1100); },
},
porch: {
  "door-inside"() { goScene("living", 240); },
  hook() { say([["Fuwa", "Pip's mitten hook. The blue mitten hung here… until it slipped off and froze into that block of ice."]]); },
  lanterns() { say([["Fuwa", S.won ? "Look at them glow. Worth every chilly minute." : "The festival lanterns. They light up at dusk — the moment Pip gets his mittens back."]]); },
  ice() {
    if (S.blueMelted) say([["Fuwa", "Just a puddle with big dreams now."]]);
    else if (S.hasKettle) say([["Fuwa", "The blue mitten is frozen inside! My kettle could melt this. (Click the kettle in my bag, then click the ice.)"]]);
    else say([["Fuwa", "A block of ice — and inside it, the blue mitten! I need something hot to melt it free."]]);
  },
  pip() {
    if (!S.metPip) {
      S.metPip = true;
      say([
        ["Pip", "Fuwa! You came! My twig hands are so cold, I waved at a bird and it fainted."],
        ["Fuwa", "I promised, didn't I? Two mittens, coming right up."],
        ["Pip", "One is red, one is blue. The blue one fell off its hook and froze solid. It is having a very quiet day."],
      ]);
    } else if (S.gaveRed && !S.gaveBlue) say([["Pip", "The red mitten is toasty. The other hand believes in you. It told me so."]]);
    else if (S.gaveBlue && !S.gaveRed) say([["Pip", "The blue mitten fits like a song. The other hand is humming along, waiting."]]);
    else if (S.hasRedMitten || S.hasBlueMitten) say([["Pip", "You found one! I can feel my fingers coming back already. Well. One set of fingers. (Click a mitten in your bag, then click me!)"]]);
    else say([["Pip", "Any luck, Fuwa? My hands are doing their best impression of icicles."]]);
  },
},
};

// ---- start, restart, and screenshot staging ------------------------------

function startGame() {
  S.started = true; S.startedAt = Date.now();
  $("title-screen").style.display = "none";
  say([
    ["Fuwa", "Morning already! Today I promised Pip the snowman: before the festival lanterns light up, I will bring back his two lost mittens."],
    ["Fuwa", "The red one was in yesterday's wash, and the blue one… was somewhere by the porch. Let's look around. (Click glowing spots to walk and explore.)"],
  ]);
}
$("start-btn").addEventListener("click", startGame);
$("again-btn").addEventListener("click", () => location.reload());

function stageShot(kind) {
  S.started = true; S.startedAt = Date.now() - 120000; S.clicks = 24;
  $("title-screen").style.display = "none";
  if (kind === "living") {
    S.jarOpened = true; S.hasCookie = true; inventory = ["cookie"];
    S.scene = "living"; fuwaPos = { x: 900, y: 592 };
    render();
    say([["Grandma Hoot", "Is that a fish cookie I smell? Mochi will trade you the whole basket for that."]]);
  } else if (kind === "porch") {
    S.jarOpened = true; S.mochiMoved = true; S.metPip = true;
    S.hasRedMitten = true; S.hasBlueMitten = true; S.blueMelted = true;
    inventory = ["redMitten", "blueMitten"];
    S.scene = "porch"; fuwaPos = { x: 660, y: 592 };
    render();
    say([["Pip", "You found BOTH of them? Oh, Fuwa. My hands remember what hope feels like."]]);
  } else if (kind === "end") {
    S.jarOpened = true; S.mochiMoved = true; S.metPip = true; S.blueMelted = true;
    S.gaveRed = true; S.gaveBlue = true; S.won = true;
    S.scene = "porch"; fuwaPos = { x: 660, y: 592 };
    render();
    $("end-stats").textContent = "Finished with 31 clicks in about 3 minutes. Pip rates this rescue: 10/10.";
    $("end-screen").classList.remove("hidden");
  }
}

const shotKind = new URLSearchParams(location.search).get("shot");
render();
if (shotKind && shotKind !== "title") stageShot(shotKind);
