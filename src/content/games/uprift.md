---
title: "UPRIFT"
summary: "The Lift tore the neighbourhood to pieces. The post offices stayed open. Iri's got one letter left and the address is 3,134 metres up."
role: "Creator"
genre: "Vertical parkour"
platforms: ["Web"]
engine: "Three.js, Blood, WebGPU and WebGL 2"
createdAt: "2026-12-28T22:48:22Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Bloodshot", "Three.js", "TypeScript", "WebGPU", "WebGL 2", "Vite", "GitHub Pages"]
link: "https://nearbycoder.github.io/uprift/play/"
website: "https://nearbycoder.github.io/uprift/"
githubLink: "https://github.com/nearbycoder/uprift"
featured: false
accent: "sky"
draft: false
image: "/images/games/uprift.webp"
imageAlt: "A courier in an orange jacket and a long red scarf leaps towards a green platform. A line of orange train carriages hangs in the evening sky."
imageCaption: "The trains are still running."
demoVideos:
  - src: "/videos/games/uprift-trailer.mp4"
    title: "From Signal Yard to the open sky"
    caption: "The 30-second gameplay film follows Iri up the city and quite a long way back down. Music and the original English captions."
    captions: "/captions/uprift.vtt"
    poster: "/images/games/uprift-poster.webp"
    original: "https://nearbycoder.github.io/uprift/reel/trailer.mp4"
---

[Start halfway through a jump](https://nearbycoder.github.io/uprift/play/?demo=lift). Drag the slider until the last foot's just about to leave the roof. Choose **Try here**.

Now it's your jump.

<figure>
  <img src="/images/games/uprift-ledge.webp" alt="Iri hangs from the corner of a roof beside a yellow ladder. A crane holds another platform over the street behind her." width="1600" height="900" loading="lazy" />
  <figcaption>Close enough. Keep holding Grab.</figcaption>
</figure>

If it goes badly, **R** takes you back to the exact same take-off. **L** puts the film back on. [The game remembers](https://github.com/nearbycoder/uprift/blob/28d8cae426/docs/controls.md#L45-L47) how fast you were going, what was under your feet and what you were hanging on to. It works on your own instant replays too.

## What difference does holding Jump make?

I took [the game's jump test](https://github.com/nearbycoder/uprift/blob/28d8cae426/tests/movement.test.ts#L8-L27) and ran it four times with the web build. Same flat roof, same half-second run-up, same 8.85 metres a second at take-off. All I changed was how long the button stayed down.

| Jump held for | Height | Distance |
| --- | ---: | ---: |
| One tick | 1.12 m | 5.19 m |
| A tenth of a second | 1.34 m | 5.71 m |
| Two tenths | 1.50 m | 6.23 m |
| All the way | 1.63 m | 6.82 m |

A metre and sixty-three centimetres further. Quite a lot when you're trying to land on this.

<figure>
  <img src="/images/games/uprift-beam.webp" alt="The camera looks almost straight down at Iri balancing on a narrow yellow beam between two tower blocks. The street below disappears into mist." width="1600" height="900" loading="lazy" />
  <figcaption>Press Q to slow down before a narrow landing.</figcaption>
</figure>

The game runs [120 ticks a second](https://github.com/nearbycoder/uprift/blob/28d8cae426/docs/engine.md#L7-L11). There's a [little bit of time either side of the edge](https://github.com/nearbycoder/uprift/blob/28d8cae426/engine/src/contract.blood#L144-L153). A jump pressed early waits up to 160 milliseconds. A jump pressed late can still work 115 milliseconds after you run out of roof.

<figure>
  <img src="/images/games/uprift-bar.webp" alt="Iri swings by both hands from a yellow bar above a gap. There are red caps at the ends of the bar and a ladder on the opposite wall." width="1600" height="900" loading="lazy" />
  <figcaption>Let go on the way up. There's a longer route round the outside.</figcaption>
</figure>

## The first fourteen metres

[Signal Yard](https://nearbycoder.github.io/uprift/play/?mode=yard&training) has crates to vault, a bar, a ladder and a few moving platforms. Get to the relay at the top and you've finished the training yard.

Get to the same relay in [The Ascent](https://nearbycoder.github.io/uprift/play/) and you've got 120 more stretches of 26 metres each. The ten districts join up. This is particularly noticeable if you fall.

<figure>
  <img src="/images/games/uprift-drop.webp" alt="Iri falls backwards through pale clouds with her scarf streaming upwards. A long crooked line of roofs winds away far below." width="1600" height="900" loading="lazy" />
  <figcaption>Some of those roofs might look familiar.</figcaption>
</figure>

Move with **W A S D**, sprint with **Shift**, jump with **Space** and grab with **E**. Tap **C** just before landing to roll. **Z** points you at the next roof. There are [controller and touch layouts](https://github.com/nearbycoder/uprift/blob/28d8cae426/docs/controls.md) too. Try [the archive shortcut](https://nearbycoder.github.io/uprift/play/?demo=archive) or [a drop from the rooftops](https://nearbycoder.github.io/uprift/play/?demo=signal-10).

[UPRIFT by nearbycoder and contributors](https://github.com/nearbycoder/uprift) uses Blood in WebAssembly, [Bloodshot](https://github.com/anomalyco/bloodshot) models and [Three.js with WebGPU or WebGL 2](https://github.com/nearbycoder/uprift/blob/28d8cae426/docs/engine.md#L35). The [credits](https://github.com/nearbycoder/uprift/blob/28d8cae426/ASSETS.md) cover the twenty cues made with Sound. MIT code. Game captures under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), resized and compressed for this page.
