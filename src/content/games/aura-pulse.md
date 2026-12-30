---
title: "Aura Pulse"
summary: "You can catch three of the first four lights by holding still. The other one slips past by just over a centimetre."
role: "Creator"
genre: "Spatial reflex game"
platforms: ["Web"]
engine: "Blood XR and WebGL 2"
createdAt: "2026-12-27T03:50:13Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebGL 2", "JavaScript", "GitHub Pages"]
link: "/games/aura-pulse/play/"
website: "https://nearbycoder.github.io/blood-aura/arcade.html?world=aura-pulse#live-wasm-stage"
githubLink: "https://github.com/nearbycoder/blood-aura/tree/main/xr-engine/pulse"
featured: false
accent: "rose"
draft: false
image: "/images/games/aura-pulse.webp"
imageAlt: "A cyan light on the left and a red one on the right travel towards the viewer through a red ring over a dark grid."
imageCaption: "Thirty-one in a row and counting."
demoVideos:
  - src: "/videos/games/aura-pulse-play.mp4"
    title: "Forty for forty"
    caption: "A scripted pointer follows the lights for 15 seconds in the browser build. Silent, with English captions. Contains bright flashes."
    kind: "gameplay"
    captions: "/captions/aura-pulse.vtt"
    poster: "/images/games/aura-pulse-poster.webp"
---

[Start a round](/games/aura-pulse/play/). Hold the mouse button down right in the middle of the screen. Don't move.

Blue, red, **miss**, red.

<figure>
  <img src="/images/games/aura-pulse-opening.webp" alt="Four lights are already in flight. The second blue one is low down on the left, well below the first." width="1600" height="900" loading="lazy" />
  <figcaption>That little blue one at bottom left is the problem.</figcaption>
</figure>

There are [four lights on their way to you](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/xr-engine/pulse/pulse.blood#L449-L455) before you've even touched anything. You have a little under three quarters of a second to get the lot.

The game was made for a pair of glasses. The blue lights go in your left hand and the red ones in your right. On a screen you get one pointer for both hands and [a little extra reach](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/xr-engine/pulse/pulse.blood#L27-L32). Thirty centimetres in the game's world.

That awkward third light arrives 30 centimetres to the left and eight down. It's just over 31 centimetres away.

## A nudge to the left

Try moving the pointer a little way towards that low light, then coming back to the middle. Look what happens to the score.

| Catch | Sit still | Follow the light |
| --- | ---: | ---: |
| First | 100 | 100 |
| Second | 200 | 200 |
| Third | 200 | 400 |
| Fourth | 300 | 600 |

The third one's worth double. So's everything after it, right up to the sixth, which is [already worth treble](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/xr-engine/pulse/pulse.blood#L569-L579).

<figure>
  <img src="/images/games/aura-pulse-miss.webp" alt="An amber flash spreads from the missed light, high to the right of the pointer. The big circle has gone pale." width="1600" height="900" loading="lazy" />
  <figcaption>You keep the points. There goes the multiplier.</figcaption>
</figure>

I gave three scripted players fifteen seconds apiece in the [same WebAssembly build](https://github.com/nearbycoder/blood-aura/tree/main/site/xr). The first hovered in the middle without pressing. Forty misses. The second held the button down in the same spot and caught 25 for 3,300 points. The one in the film followed the incoming lights and got all forty for 24,300.

<figure>
  <img src="/images/games/aura-pulse-eight.webp" alt="Eight red sections surround a blue light near the top left and a pink one near the bottom right." width="1600" height="900" loading="lazy" />
  <figcaption>At eight times the money you can see the whole ring.</figcaption>
</figure>

[Play Aura Pulse](/games/aura-pulse/play/) with a mouse, a finger or the arrow keys and **Space**. The round and film have bright flashes. **Escape** pauses the game.

This is one of the games in [Blood Aura](https://nearbycoder.github.io/blood-aura/arcade.html?world=aura-pulse#live-wasm-stage). The player here uses the game's [flat input mode](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/xr-engine/pulse/pulse.blood#L151-L170) and the [Blood XR WebGL renderer](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/site/xr/host/gl/renderer.js), with the exposure turned down for a monitor. The browser player is silent. [Source and licence](https://github.com/nearbycoder/blood-aura/blob/dbf5ca352f/LICENSE).

If you'd like a little more time to think, I've put [a chessboard](/games/aura-tabletop/) next door.
