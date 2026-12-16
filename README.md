# spot-the-difference-game-2

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Serendipity9093/spot-the-difference-game-2/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Serendipity9093/spot-the-difference-game-2/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Postcard Twins** — a spot-the-difference trip across six hand-painted
postcards: a sunflower farm at noon, hot-air balloons over a vineyard, a
rainy-day bakery, a clock-tower square at dusk, a jungle waterfall railway,
and a fireworks fairground. 45 differences in all, every scene drawn in code
on canvas — no image assets, no network requests, sound synthesised with
WebAudio.

Two near-identical cards sit side by side; click a difference on either one
and both get stamped with a numbered ring while the big counter between the
cards ticks down. Three ways to travel: **Journey** (a clock per card, hints
refill as you go), **Rush** (one six-minute clock for the whole trip), and
**Zen** (no clock, endless hints). Quick finds build a combo multiplier,
every third combo step earns a **time-freeze token**, and the **magnifier
lens** zooms both cards at the same spot simultaneously so tiny changes
can't hide. Hints arrive as a shrinking postmark ring; finishing a card
earns its stamp in the strip along the bottom, and the trip ends with a
grade, per-card scores, and all six stamps collected.

Fully keyboard-playable (arrows/WASD move the ring, Tab swaps card, Enter
marks, H hint, F freeze, L lens, P pause, M mute), with a mirrored hover
marker on the twin card, wrong-tap penalties, time-up retry, unlocked-card
replay from the title itinerary, and a saved best score.

## Run it

Open `game/index.html` in a desktop browser — that's the whole game.

To produce the hand-in bundle (copies `game/` and `screenshots/` out and
writes `dossier.json` with the vendored make.fun library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real renders of the game's own frozen `?shot=` scenes
(`shots.json` lists them): the farm mid-hunt, the balloon vineyard under the
magnifier, the bakery with a hint postmark circling, and the fairground
finale.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
