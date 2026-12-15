# Bank the Pot - or Mit Takes It

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fouroneadoa/bank-the-pot-mit/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fouroneadoa/bank-the-pot-mit/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

A spot-the-difference race at Grandma Sau's market stall, entered in
[make.fun's best spot the difference game bounty](https://make.fun/c/best-spot-the-difference-game-20261215-0400).

**The priced decision:** Mit claims the easiest change every 20 seconds. Every find you make
grows an unbanked pot (200 x streak). Bank it safe, or push the streak for a bigger pot -
one wrong click halves the pot and Mit claims another. Arm a WAGER to double your next find,
but a miss lets Mit claim two. Freeze Mit (-150), buy a hint ring (-150) or a clue (-80).
First to 6 claims wins the afternoon.

- 12 rainy afternoons, each a different light: after-rain gold, returning rain, lantern dusk
- 120 changes (EASY 48 + MED 48 + HARD 24), 6 kinds: VANISHED, MOVED, RECOLOUR, GROWN, SWAPPED, LIT-OUT
- 48 memories of the stall surface as you find changes
- Click either panel; keys B bank, W wager, F freeze, H hint, C clue, P pause, R restart, M mute
- `?scene=0..11` picks an afternoon, `?shot=0..3` opens the four screenshot states

Play: serve `game/` with any static server and open `index.html` (no network needed).
Hand in: `MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` + `screenshots/` and writes `dossier.json`.

MIT licensed. All art is drawn in code; no external assets.
