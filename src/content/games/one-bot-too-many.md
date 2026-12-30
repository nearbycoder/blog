---
title: "One Bot Too Many"
summary: "Ten bits of scrap make a robot. The robot goes off to find ten bits of scrap. Give it a while and you're arranging the seating plan for a ring of space stations."
role: "Creator"
genre: "Incremental automation"
platforms: ["Web"]
engine: "Blood and WebGPU"
createdAt: "2026-12-29T09:05:24Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGPU", "Bloodshot", "TypeScript", "WGSL", "IndexedDB", "Vite", "GitHub Pages"]
link: "https://nearbycoder.github.io/one-bot-too-many/play/"
website: "https://nearbycoder.github.io/one-bot-too-many/"
githubLink: "https://github.com/nearbycoder/one-bot-too-many"
featured: false
accent: "orange"
draft: false
image: "/images/games/one-bot-too-many.webp"
imageAlt: "Hundreds of little robots stream past an array of blue solar panels and a wind turbine. Behind them the plain is covered in orange towers and the sky is full of flying machines."
imageCaption: "There was a very good view from here."
demoVideos:
  - src: "/videos/games/one-bot-too-many-play.mp4"
    title: "From one little yard to orbit"
    caption: "A silent 24-second tour. A script steers the first robot and builds a second. Then it jumps to a staged yard and later settlements from the game's own test saves."
    kind: "gameplay"
    captions: "/captions/one-bot-too-many.vtt"
    poster: "/images/games/one-bot-too-many-poster.webp"
---

You're the little orange one. [Go for a walk](https://nearbycoder.github.io/one-bot-too-many/play/) and the scraps on the ground will come to you. Once you've got [ten bits](https://github.com/nearbycoder/one-bot-too-many/blob/040d494c79/content/story.mjs#L469-L480), press **R**.

<figure>
  <img src="/images/games/one-bot-too-many-one.webp" alt="A single orange robot with two blue eyes stands in a puddle in front of a small building with a satellite dish. There's scrap scattered across the red dirt." width="1600" height="900" loading="lazy" />
  <figcaption>Before R.</figcaption>
</figure>
<figure>
  <img src="/images/games/one-bot-too-many-two.webp" alt="Two small robots walk across the reddish ground beside the building. Long shadows fall across a puddle." width="1280" height="720" loading="lazy" />
  <figcaption>After R.</figcaption>
</figure>

The other one goes straight to work. It'll fetch you the makings of a third. You can help if you like.

## Follow that one

When you get a few of them, follow one all the way out to the scrap heap, wait for it to load up and follow it home. Now put a Depot by the heap. The robot drops its load at the nearest store, so you've just saved it most of the walk.

You can deal with the squeaking as well. There's [a Drop of Oil](https://github.com/nearbycoder/one-bot-too-many/blob/040d494c79/content/tech.mjs#L28-L30) in Research. It makes everybody walk faster.

<figure>
  <img src="/images/games/one-bot-too-many-yard.webp" alt="Small robots queue along a paved road between a shed and a cluster of tall lattice masts in the scrapyard." width="1600" height="900" loading="lazy" />
  <figcaption>Sooner or later you have to put up a mast. The first building can only talk to fourteen robots.</figcaption>
</figure>

## When can you stop counting?

For a good while you get paid when a robot actually gets back. By default, [up to 3,000 of them](https://github.com/nearbycoder/one-bot-too-many/blob/040d494c79/engine/src/swarm.blood#L379-L391) can earn their keep that way. Above that the game [works out what they ought to bring in](https://github.com/nearbycoder/one-bot-too-many/blob/040d494c79/engine/src/colony.blood#L333-L352) from the loads they carry and how far they have to go. The ones still making the journey supply the distances.

So how close does it get? [There's a test that does it both ways](https://github.com/nearbycoder/one-bot-too-many/blob/040d494c79/tests/physical.mjs). It runs a yard for five minutes, gives everybody the first minute and a half to find their feet, then counts the scrap, iron ore and copper coming in every second.

| Robots | Delivered per second | Estimated |
| ---: | ---: | ---: |
| 8 | 0.52 | 0.52 |
| 60 | 4.47 | 4.34 |
| 300 | 8.26 | 8.40 |
| 1,500 | 24.65 | 26.20 |

Those are the three readings added up after rounding. At 1,500 the robots were nearly 6% behind the estimate. I think that's pretty good for a workforce that has to go round each other.

<figure>
  <img src="/images/games/one-bot-too-many-night.webp" alt="Hundreds of points of white and blue light come up the road towards the camera at night. A ringed planet hangs low over the masts." width="1200" height="900" loading="lazy" />
  <figcaption>Everybody's still at it.</figcaption>
</figure>

## A very long way from the heap

Keep pulling back with the mouse wheel. There's a planet under all that, with room for twelve stations round it. Each has strong feelings about [who lives next door](https://github.com/nearbycoder/one-bot-too-many/blob/040d494c79/content/sky.mjs#L4-L32). Put the Zero-G Cradle next to the Hanging Garden. The newborns like it there. Keep them well away from the Foundry Deck, which throws off sparks.

<figure>
  <img src="/images/games/one-bot-too-many-ring.webp" alt="Red, green and blue stations sit in a ring around a green planet streaked with cloud." width="1200" height="900" loading="lazy" />
  <figcaption>It's a very small gap between a nursery and a foundry when you look at it like this.</figcaption>
</figure>

Further out there's a chart of dark stars. Every time you reach one you have to answer a question. [That answer sticks](https://github.com/nearbycoder/one-bot-too-many/blob/040d494c79/docs/engine.md#L29-L36).

## Back down here

**W A S D** walks, **Shift** runs and **E** works or inspects. Drag to look around. Once you've learned how, you can select one of the workers and [become it](https://github.com/nearbycoder/one-bot-too-many/blob/040d494c79/game/ui/panels.ts#L540-L563). There's a controller layout and a touch layout too.

You'll need WebGPU. Saves live in [this browser](https://github.com/nearbycoder/one-bot-too-many/blob/040d494c79/docs/saves.md). The game's pacing simulation takes nine to ten hours on its first trip through. You may spend longer deciding who sits next to whom.

[One Bot Too Many](https://github.com/nearbycoder/one-bot-too-many) runs a Blood simulation in WebAssembly, with models built in [Bloodshot](https://github.com/anomalyco/bloodshot) and a renderer written for the game. The code is MIT licensed. Pictures and game art by the One Bot Too Many contributors, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills were resized and compressed, and the film was recorded for this page.
