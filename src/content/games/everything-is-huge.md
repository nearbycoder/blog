---
title: "Everything Is Huge"
summary: "You took a job looking after a house. You used the dryer. You're two inches tall and the house has just announced that it's time to mow the lawn."
role: "Creator"
genre: "Survival adventure"
platforms: ["Web"]
engine: "Blood and WebGPU"
createdAt: "2026-12-29T10:10:24Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Bloodshot", "WebGPU", "JavaScript", "WebRTC", "GitHub Pages"]
link: "https://nearbycoder.github.io/everything-is-huge/play/"
website: "https://nearbycoder.github.io/everything-is-huge/"
githubLink: "https://github.com/nearbycoder/everything-is-huge"
featured: false
accent: "lime"
draft: false
image: "/images/games/everything-is-huge.webp"
imageAlt: "A tiny house-sitter in red boots stands on the kitchen tiles. The legs of a green chair tower overhead and two coloured magnets are far up the fridge door."
imageCaption: "You can climb the fridge."
demoVideos:
  - src: "/videos/games/everything-is-huge-trailer.mp4"
    title: "Mind the step"
    caption: "The 67-second trailer opens with a shot rendered in Bloodshot, then uses the game's own camera. Music, sound effects and English captions. Includes a very big spider."
    captions: "/captions/everything-is-huge.vtt"
    poster: "/images/games/everything-is-huge-poster.webp"
    original: "https://nearbycoder.github.io/everything-is-huge/media/trailer.mp4"
---

At six in the morning the house opens the garden door. At seven it waters the lawn. On a dry morning, every other day at nine, you get this message.

> Robomow is out on the lawn until eleven. Please pick up any small objects.

[You are one of the small objects](https://nearbycoder.github.io/everything-is-huge/play/).

<figure>
  <img src="/images/games/everything-is-huge-mower.webp" alt="The sitter stands on the orange panel of a white robot lawnmower. A garden hose crosses the foreground and the grass is taller than the rider." width="1600" height="900" loading="lazy" />
  <figcaption>One place the blades can't reach.</figcaption>
</figure>

## Six petals and a way down

Press **E** by a blade of grass to pull off some fibre. You can drink a dewdrop. You can pick up a twig. You're going to want two of those, four bits of fibre and six petals.

That's [a glider you can make by hand](https://github.com/nearbycoder/everything-is-huge/blob/df1c88cdc9/content/recipes.txt#L122-L124). Open crafting with **V**. Now walk straight at a wall. Keep walking.

<figure>
  <img src="/images/games/everything-is-huge-fridge.webp" alt="The sitter is halfway up the cream fridge door, dangling below a sheet of paper held up with magnets." width="1600" height="900" loading="lazy" />
  <figcaption>One sheet of paper away from the top.</figcaption>
</figure>

With a glider on, hold **Space** in the air. Somewhere down there are the nine people who took the job before you. There are also fifteen bosses, one cat you can't beat and a beetle you can ride.

<figure>
  <img src="/images/games/everything-is-huge-glide.webp" alt="A figure hangs by both hands from a glider above the grass. A pond, a tree and a row of sheds stretch away below." width="1600" height="900" loading="lazy" />
  <figcaption>The puddle's quite a good landmark from up here.</figcaption>
</figure>

Look at a creature to find out what it likes. Hold some in your hand and offer it with **E**. It can take a few goes to make a friend.

<figure>
  <img src="/images/games/everything-is-huge-beetle.webp" alt="The house-sitter rides on the shiny green back of a beetle, across a path scattered with enormous crumbs." width="1600" height="900" loading="lazy" />
  <figcaption>Transport, with opinions.</figcaption>
</figure>

## It runs to a timetable

My favourite bit of [the household programme](https://github.com/nearbycoder/everything-is-huge/blob/df1c88cdc9/game/src/events.blood#L72-L91) is two in the morning. Every third day the house rearranges the dining chairs. That's quite a change to the geography when you live down at skirting-board level.

At three the dryer starts up. The house says it didn't do that.

<figure>
  <img src="/images/games/everything-is-huge-camp.webp" alt="A two-storey red house with a fenced balcony and warm yellow windows, between two lights shaped like mushrooms. A cotton reel stands outside." width="1600" height="900" loading="lazy" />
  <figcaption>You might want to make arrangements to stay.</figcaption>
</figure>

[Play Everything Is Huge](https://nearbycoder.github.io/everything-is-huge/play/) in a browser with WebGPU. Move with **W A S D**, open the bag with **Tab** and the map with **M**. There's controller and touch support. Two to four people can [swap codes to play together](https://github.com/nearbycoder/everything-is-huge/blob/df1c88cdc9/web/net.js). The [development notes](https://github.com/nearbycoder/everything-is-huge/blob/df1c88cdc9/ROADMAP.md#L7-L24) explain how far the testing went.

I ran [the simulation tests](https://github.com/nearbycoder/everything-is-huge/blob/df1c88cdc9/tests/move.test.mjs#L10-L18) against the web build. All 66 passed, including the one that tries to climb the fridge.

[Everything Is Huge by nearbycoder and contributors](https://github.com/nearbycoder/everything-is-huge). Blood runs the world in WebAssembly, [Bloodshot](https://github.com/anomalyco/bloodshot) made the models and [the trailer's first shot](https://github.com/nearbycoder/everything-is-huge/blob/df1c88cdc9/tools/film.sh). Code under MIT. [Game pictures and film](https://github.com/nearbycoder/everything-is-huge/blob/df1c88cdc9/LICENSE-ASSETS.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), resized and compressed here with English captions added.
