# Keyboard redesign

An experiment on the `redesign-playground` branch. The homepage is a working
keyboard, and the rest of the site is made of the same keycaps.

- **Letters** launch builds. The number on the front of a key is how many start
  with it. After the first letter, the keys that would keep narrowing light up.
- **Numbers** are the ten jobs in `site.work`, newest first.
- **The top row** is one key per year, 2015 to 2026, colored by how much shipped.
- **Everything else** does something too. `src/data/keyboard.ts` is the layout and
  `src/scripts/keyboard.ts` is the behavior.
- **The wall** below it has one key per build (`src/scripts/build-wall.ts`).

Both read `/keyboard.json`, fetched once the page is idle or the board is touched.
Switch sounds are synthesized and start silent. Colors live in
`src/styles/keys.css`; `data-theme` sets light or dark and `data-caps` the keycap
set. `/desktop` keeps its own tokens from `base.css`.

When adding a year or a job, update `years` and `jobLegends`. Twelve years and ten
jobs fill their rows exactly, so the next one needs a layout decision.
