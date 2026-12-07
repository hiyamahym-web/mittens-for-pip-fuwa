# Mittens for Pip

A tiny point & click adventure game for make.fun's "Make the best point and click game" bounty.

[![bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/hiyamahym-web/mittens-for-pip-fuwa/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/hiyamahym-web/mittens-for-pip-fuwa/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

Fuwa, a fluffy pink helper, promised Pip the snowman his two lost mittens before
the Winter Festival lanterns light up at dusk. The red mitten is underneath a
sleeping cat (diplomacy: one fish cookie), and the blue one is frozen in a block
of ice (a kettle of hot water). Three hand-painted SVG scenes — a living room, a
kitchen and the porch at dusk — NPCs who remember what you have done, click-to-walk,
a cursor that names what answers back, and an inventory bag.

## Play

Open `game/index.html` in a desktop browser (or serve the folder with any static
server, e.g. `node serve.ts` from this repository root). Mouse only, no network,
about three minutes from promise to lanterns.

## Layout

- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to the output
  and writes the dossier with the vendored library.
- `vendor/makefun-game.ts` — the make.fun dossier library, unmodified.
- `game/index.html`, `game/style.css` — the frame: stage, dialogue bar, inventory.
- `game/scenes.js` — the three painted scenes and their hotspots.
- `game/game.js` — the engine and the whole interaction script.
- `screenshots/` — four real renders of the game (title, living room, porch, ending).

MIT licensed.
