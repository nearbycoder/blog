---
title: "Sky Relay"
summary: "Make a delivery across a string of floating islands. A little yellow courier will do the whole trip again, just the way you did it. You might want to show it a better way."
role: "Creator"
genre: "Platforming and automation"
platforms: ["Web"]
engine: "Three.js, Blood, WebGPU and WebGL 2"
createdAt: "2026-12-28T23:19:59Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Bloodshot", "Three.js", "TypeScript", "WebGPU", "WebGL 2", "Vite", "GitHub Pages"]
link: "https://nearbycoder.github.io/sky-relay/play/"
website: "https://nearbycoder.github.io/sky-relay/"
githubLink: "https://github.com/nearbycoder/sky-relay"
featured: false
accent: "cyan"
draft: false
image: "/images/games/sky-relay.webp"
imageAlt: "Mica jumps between white platforms towards a glowing blue ring. Towers and little green islands rise from the water on either side."
imageCaption: "The last gap at Sunrise Steps."
demoVideos:
  - src: "/videos/games/sky-relay-trailer.mp4"
    title: "Find your line"
    caption: "The 33-second trailer opens with Mica and a courier, then follows the route out of the basin. Music and English captions."
    captions: "/captions/sky-relay.vtt"
    poster: "/images/games/sky-relay-poster.webp"
    original: "https://nearbycoder.github.io/sky-relay/media/trailer.mp4"
---

[Go straight ahead](https://nearbycoder.github.io/sky-relay/play/). Hold jump over each gap and let go on the way down. Pick up the three gold diamonds and run right through the blue ring.

Buy **Double jump** for 24 Energy. Spend another 18 on a Runner. Turn round.

<figure>
  <img src="/images/games/sky-relay-runner.webp" alt="A small yellow courier with a bright trail flies over a gold crystal on the way to the ring. Its name and the word Outbound appear at the bottom." width="1440" height="900" loading="lazy" />
  <figcaption>There goes your first attempt.</figcaption>
</figure>

The little yellow thing is doing your jumps. It even goes up as high as you did. When it gets to the other end it comes back in a capsule and does them again.

## A second off the morning commute

I ran [the opening demonstration](https://github.com/nearbycoder/sky-relay/blob/061463374d/game/automation/demonstration.ts) three times against the browser game's rules. Same station, same courier. The first time Mica went straight up the middle. The second time the script went left, jumped again at the top of the first jump and hit the launch pad.

| Trip | Mica's time | Runner earns |
| --- | ---: | ---: |
| Up the middle | 4.20 s | 3.39 Energy/s |
| Left at the pad | 3.01 s | 4.31 Energy/s |
| Up the middle again | 4.20 s | 4.31 Energy/s |

That last row's the bit I like. You can spend all afternoon trying increasingly silly jumps without making the post any later.

<figure>
  <img src="/images/games/sky-relay-overhead.webp" alt="The wide courier camera looks down on two paths through Sunrise Steps. One passes a round launch pad and the other heads straight for the ring." width="1440" height="900" loading="lazy" />
  <figcaption>Watch one Runner in Courier cam. Pull back to Wide for this view.</figcaption>
</figure>

The game [takes a sample every eight ticks](https://github.com/nearbycoder/sky-relay/blob/061463374d/docs/automation.md#L17-L22). That's 64 points on the first trip and 47 on the second. A faster recording takes over if all the couriers on the line can do the moves. [The slower one stays on file](https://github.com/nearbycoder/sky-relay/blob/061463374d/tests/core.test.ts#L22-L31).

## Now go right

From the second platform after the station, double jump towards the waterfall. See that little bit of purple light?

<figure>
  <img src="/images/games/sky-relay-workshop.webp" alt="A gold and white device stands in a pool of violet light in a recess in the rock. A thin waterfall drops past the edge." width="1600" height="900" loading="lazy" />
  <figcaption>There's something here you get to keep.</figcaption>
</figure>

There are eighty routes and eighty hidden workshops. [What you find in a workshop](https://github.com/nearbycoder/sky-relay/blob/061463374d/docs/controls.md#L11-L14) survives starting the network over. At a junction you can just keep running.

<figure>
  <img src="/images/games/sky-relay-junction.webp" alt="Two glowing rings lead away from a station in different directions. Mica stands on a round platform by a little electronic sign." width="1440" height="900" loading="lazy" />
  <figcaption>Take your pick. The Runner's got this end covered.</figcaption>
</figure>

[Play Sky Relay](https://nearbycoder.github.io/sky-relay/play/) with **W A S D** and **Space**, the left stick and **A**, or the touch stick and the gold arrow. Drag to look round. **Z** puts the camera back behind you. The speaker button turns the sound on.

[Sky Relay contributors, 2026](https://github.com/nearbycoder/sky-relay). Blood runs the [simulation in WebAssembly](https://github.com/nearbycoder/sky-relay/blob/061463374d/engine/core/src/production.blood), [Bloodshot](https://github.com/anomalyco/bloodshot) made the models and [Three.js draws the islands](https://github.com/nearbycoder/sky-relay/blob/061463374d/docs/architecture.md#L46) with WebGPU or WebGL 2. [The score was made with Sound](https://github.com/nearbycoder/sky-relay/blob/061463374d/docs/art-direction.md#L11-L15). MIT code. [Game images and film](https://github.com/nearbycoder/sky-relay/blob/061463374d/ASSETS.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), resized and compressed, with frames taken from the film and captions added.
