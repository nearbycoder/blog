---
title: "Aura Tabletop"
summary: "There's a chessboard floating just under a metre off the floor. Pick up a pawn and try putting it down in slightly the wrong place."
role: "Creator"
genre: "Local chess and checkers"
platforms: ["Web"]
engine: "Blood XR and WebGL 2"
createdAt: "2026-12-27T03:50:13Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebGL 2", "JavaScript", "GitHub Pages"]
link: "/games/aura-tabletop/play/"
website: "https://nearbycoder.github.io/blood-aura/arcade.html?world=aura-tabletop#live-wasm-stage"
githubLink: "https://github.com/nearbycoder/blood-aura/tree/main/xr-engine/tabletop"
featured: false
accent: "cyan"
draft: false
image: "/images/games/aura-tabletop.webp"
imageAlt: "A low view across a floating chessboard with two ranks of glowing blue pieces in front and orange pieces at the far end."
imageCaption: "Cyan to move."
demoVideos:
  - src: "/videos/games/aura-tabletop-play.mp4"
    title: "A pawn for a pawn"
    caption: "Twenty seconds at the board, including two captures at chess and a jump at checkers. Scripted drags in the WebGL build. Silent, with English captions."
    kind: "gameplay"
    captions: "/captions/aura-tabletop.vtt"
    poster: "/images/games/aura-tabletop-poster.webp"
---

[Take the pawn in front of the king](/games/aura-tabletop/play/). It's the fifth one from the left. Move it up two squares to **e4**.

Now, before you put it down, move your hand a little to the right. Keep going until you're well into the next square.

<figure>
  <img src="/images/games/aura-tabletop-off-centre.webp" alt="The cyan pawn is hanging above the f file. A pale ring still marks the empty square e4 to its left." width="1600" height="900" loading="lazy" />
  <figcaption>The ring's got a better idea.</figcaption>
</figure>

Let go. It'll play e4 for you.

## Two millimetres

I had a script make that opening move four times in the browser build. Each time it picked up the same pawn and took it the same distance up the board. I changed how far to the right it drifted.

| From the centre of e4 | Where the pawn ended up |
| --- | --- |
| Dead centre | e4 |
| 67 mm right | e4 |
| 69 mm right | Back on e2 |
| 80 mm right | Back on e2 |

Those are distances on the [virtual board](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/xr-engine/tabletop/tabletop.blood#L33-L44). A square is 80 mm wide. At 67 mm you're most of the way to **f4**.

While you're holding a piece the game [tries all 64 squares](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/xr-engine/tabletop/tabletop.blood#L853-L873). It puts the ring round the nearest one you're allowed to move to. When you let go there's a [second, much cheaper question](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/xr-engine/tabletop/tabletop.blood#L880-L902). Are you within 68 mm of the ring's centre?

<figure>
  <img src="/images/games/aura-tabletop-gold.webp" alt="The cyan pawn hangs over a crimson pawn on d5. A gold circle surrounds the crimson piece." width="1600" height="900" loading="lazy" />
  <figcaption>If the ring turns gold somebody's about to lose a piece.</figcaption>
</figure>

<figure>
  <img src="/images/games/aura-tabletop-trays.webp" alt="The crimson queen has come out to d5. A little cyan pawn sits in the left tray and a crimson one in the right." width="1600" height="900" loading="lazy" />
  <figcaption>The queen took the pawn that took the pawn.</figcaption>
</figure>

## An exceptionally short evening

Try **f3, e5, g4, Qh4**. The queen's got a clear run down the diagonal to the king. [Checkmate in four moves](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/tests/aura-tabletop.test.mjs#L313-L330), counting both players.

<figure>
  <img src="/images/games/aura-tabletop-mate.webp" alt="The crimson queen sits out on the right edge beside the advanced cyan pawn. The diagonal to the cyan king is wide open." width="1600" height="900" loading="lazy" />
  <figcaption>Nobody's even lost a pawn.</figcaption>
</figure>

The [chess rules here](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/xr-engine/tabletop/README.md#L8-L18) leave out castling and en passant. A pawn that gets across becomes a queen. If you fancy a rematch on rather different terms, press **Checkers**.

<figure>
  <img src="/images/games/aura-tabletop-jump.webp" alt="Flat blue and orange discs on the dark squares of the same board. A single blue disc has reached the far side of the gap and an orange one sits in the tray." width="1600" height="900" loading="lazy" />
  <figcaption>Three turns in. Try b3 to a4, c6 to b5, then jump to c6.</figcaption>
</figure>

[Play Aura Tabletop](/games/aura-tabletop/play/) with somebody at the same screen. Drag from the base of a piece or move with the arrows and use **Space** to pick up and put down.

This is the [Blood Aura](https://nearbycoder.github.io/blood-aura/arcade.html?world=aura-tabletop#live-wasm-stage) board running in WebAssembly. I used the [Blood XR renderer](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/site/xr/host/gl/renderer.js) with a fixed camera for play and a moving one for the film. The player here is silent. [MIT licence](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/LICENSE). The other game from the same pair of glasses is [Aura Pulse](/games/aura-pulse/).
