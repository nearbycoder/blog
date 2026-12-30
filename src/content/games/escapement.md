---
title: "Escapement"
summary: "The Moon's coming down. It took the sea first. You're standing on the bottom with an empty pack and a rather long list of things you need to build a spaceship."
role: "Creator"
genre: "Factory building"
platforms: ["Web"]
engine: "Blood and WebGL 2"
createdAt: "2026-12-29T07:28:13Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Bloodshot", "WebGL 2", "JavaScript", "GitHub Pages"]
link: "https://nearbycoder.github.io/escapement/play/"
website: "https://nearbycoder.github.io/escapement/"
githubLink: "https://github.com/nearbycoder/escapement"
featured: false
accent: "amber"
draft: false
image: "/images/games/escapement.webp"
imageAlt: "Rows of hot furnaces and open clockwork machines on pale sand. Little arms pass parts from one machine to the next across two belts."
imageCaption: "Ore in at the top. Research out at the bottom."
demoVideos:
  - src: "/videos/games/escapement-trailer.mp4"
    title: "Off the bottom"
    caption: "The 26-second trailer was rendered in Bloodshot. It takes the camera down to the height of a conveyor belt and shows the launch. Music, engine noise and English captions."
    captions: "/captions/escapement.vtt"
    poster: "/images/games/escapement-poster.webp"
    original: "https://nearbycoder.github.io/escapement/assets/trailer.mp4"
---

If you want to see where the next few evenings might go, [walk round a finished factory](https://nearbycoder.github.io/escapement/play/?works). Stand between two rows of machines. Pick something on the belt and follow it until somebody takes it off.

Now [start with an empty pack](https://nearbycoder.github.io/escapement/play/).

<figure>
  <img src="/images/games/escapement-hands.webp" alt="A little diver stands on the dry seabed among dark rocks. The instructions say to gather driftwood. There are ten empty spaces at the bottom of the screen." width="1600" height="1000" loading="lazy" />
  <figcaption>Quite a long way from a rocket.</figcaption>
</figure>

Hold the mouse button down on a bit of dead kelp. If it's a long way off the diver will walk over. Do the same with the stone. Make a furnace, put iron nodules in it and burn the driftwood. That's your first plate.

## The first ten dials

An observatory does research by eating dials. A [red one](https://github.com/nearbycoder/escapement/blob/1fc2e7f2f4/sim/src/data.blood#L331) takes one copper plate and one gear. You can make the first ten by hand. The next hundred would be a good job for somebody else.

<figure>
  <img src="/images/games/escapement-arm.webp" alt="A little red mechanical arm reaches over two brass gears towards a black belt with yellow arrows on both edges." width="720" height="405" loading="lazy" />
  <figcaption>Somebody else.</figcaption>
</figure>

[An arm puts things down on the far side of a belt](https://github.com/nearbycoder/escapement/blob/1fc2e7f2f4/site/play/js/building.js#L145-L147). A second belt coming in at right angles puts things on the near side. So let the arms put the gears on, run a belt of copper into the same side and watch the two go down the line together. Now the machine making the dials only needs one belt.

<figure>
  <img src="/images/games/escapement-night.webp" alt="Seven domed observatories glow in a row under street lamps. Two long belts carry coloured dials past the doors in the dark." width="1600" height="1000" loading="lazy" />
  <figcaption>The night shift is in.</figcaption>
</figure>

## Eight minutes and eight hours

I ran [the game's opening test](https://github.com/nearbycoder/escapement/blob/1fc2e7f2f4/tools/opening.mjs) on three different maps. It starts with nothing, walks to every deposit and waits for each job. On all three it had two furnaces standing in about 36 seconds. It had the ten dials in 8.3, 8.4 and 8.6 minutes.

The [estimate for a whole game](https://github.com/nearbycoder/escapement/blob/1fc2e7f2f4/tools/pacing.mjs) came out at 8.2 hours. That's a model of how much you have to make and how long you might spend moving the belts about. It reckons you need 58 of the 191 things you can research.

<figure>
  <img src="/images/games/escapement-wreck.webp" alt="The red and white funnel of a wreck sticks out of the sand alongside its rusty wheelhouse. The diver barely comes up to the first window." width="720" height="405" loading="lazy" />
  <figcaption>There's still a use for an old ship.</figcaption>
</figure>

There are 140 recipes. Wrecks have 26 of them. One's [a way of making three red dials without a single gear](https://github.com/nearbycoder/escapement/blob/1fc2e7f2f4/sim/src/data.blood#L424). Sorry about the belt.

[Play Escapement](https://nearbycoder.github.io/escapement/play/) or [see the research tree](https://nearbycoder.github.io/escapement/). There are six stages to building the Ark and no deadline. You can take a copy of your save away with you.

[Escapement by nearbycoder](https://github.com/nearbycoder/escapement) runs [Blood compiled to WebAssembly](https://github.com/nearbycoder/escapement/blob/1fc2e7f2f4/build.sh) with a WebGL 2 view in JavaScript. [Bloodshot](https://github.com/anomalyco/bloodshot) made the models, sound and [film](https://github.com/nearbycoder/escapement/blob/1fc2e7f2f4/art/trailer.sh). Game images and film resized and compressed here, captions added. MIT licence.
