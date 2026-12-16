# Lantern Lane — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/yyx5998/spot-difference-game-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/yyx5998/spot-difference-game-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

An entry for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

Four hand-drawn places hang along one dusk lane — a bakery in the morning,
a lakeside cabin, a rooftop garden at dusk and a coral reef. Each picture
hides exactly seven differences in its twin: a cat that changed colour, a
duck that swam away, a moon that filled in, a treasure chest that opened.
Find them all before the lanterns burn down.

## How to play

- Click a difference in the right-hand picture; a green ring marks the find
  on both pictures and the "still to find" counter drops.
- Wrong clicks cost one of three hearts. Three wrong clicks end the scene.
- The clock counts down (3:00 in the bakery, less in later scenes); the
  last ten seconds tick.
- Hints (3 per scene) ring one unfound difference in gold for a few
  seconds and cost 40 points.
- The magnifier zooms into the changed picture under your cursor.
- Scoring: 100 points a find, +25 for each combo step, plus time and
  hearts bonuses for clearing a scene, and up to three stars a scene.
- Keys: `1`–`4` choose a scene, `H` hint, `M` magnifier, `R` restart.

## Running it

The game is plain static files with no build step and no network requests:
every scene is drawn with canvas paths and every sound is synthesized with
WebAudio, so there are no image or audio assets at all.

```sh
node serve.ts        # then open http://localhost:8080
```

Or serve `game/` with any static HTTP server and open `game/index.html`.

## Layout

- `game/index.html`, `game/style.css` — the page and its dusk-lane theme.
- `game/src/scenes.js` — the four scenes and their seven differences each.
- `game/src/paint.js` — all artwork, drawn with canvas paths.
- `game/src/game.js` — state, clicking, timer, hints, magnifier, overlay.
- `game/src/sound.js` — synthesized WebAudio chimes.
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes
  the dossier with the vendored make.fun library in `vendor/`.
- `screenshots/` — renders of the game itself; the first is the cover.

## License

MIT — see [LICENSE](LICENSE).
