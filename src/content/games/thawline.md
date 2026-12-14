---
title: "Thawline"
summary: "Throw embers into twelve million blocks of ice to wake the sun. The kingdom you uncover is a drawing, and every line in it changes where the next ember goes."
role: "Creator"
genre: "Incremental arcade"
platforms: ["Windows", "macOS", "Linux", "Android", "Web"]
engine: "Unity 6"
createdAt: "2026-12-11T18:35:33Z"
year: "2026"
stack: ["Unity 6", "C#", "Blender", "Python", "NumPy", "WebGL2", "ElevenLabs", "GitHub Pages"]
link: "https://nearbycoder.github.io/thawline/play/"
download: "https://github.com/nearbycoder/thawline/releases/latest"
website: "https://nearbycoder.github.io/thawline/"
githubLink: "https://github.com/nearbycoder/thawline"
featured: false
accent: "sky"
draft: false
image: "/images/games/thawline.webp"
imageAlt: "A sleeping sun outlined in white in a patch of open water. A narrow tunnel stretches diagonally up through the surrounding ice."
imageCaption: "The first part of the mural to come into view."
demoVideos:
  - src: "https://nearbycoder.github.io/thawline/media/trailer.mp4"
    title: "Uncover a frozen kingdom"
    caption: "A 55-second trip out from the first patch of open water, with title cards, instrumental music and English sound captions."
    captions: "/captions/thawline.vtt"
    poster: "/images/games/thawline-poster.webp"
---

[Begin the thaw](https://nearbycoder.github.io/thawline/play/) and drag in the small circle of open water. Let go. Your first ember will keep bouncing as long as you leave it alone. A few throws in, you can already see the difference between ice that melts and ice that sends an ember right back at you.

<div class="project-media-gallery">
  <figure><img src="/images/games/thawline-start.webp" alt="One orange ember glows on the rim of a round opening in dark ice." width="1280" height="720" loading="lazy" /><figcaption>The first throw.</figcaption></figure>
  <figure><img src="/images/games/thawline-front.webp" alt="Pink embers carve ragged channels into turquoise ice beside a smooth white arc." width="1280" height="720" loading="lazy" /><figcaption>A little farther out. The white line stays put.</figcaption></figure>
</div>

## A map you can bounce off

There are twelve scenes under the ice, including a harbor, a castle and a resting whale. The white lines that describe them are part of the playfield. Leave an ember inside one of those outlines and you can watch it trace the shape of the thing you've just discovered.

<figure>
  <img src="/images/games/thawline-mural.webp" alt="A wide view shows the sleeping sun surrounded by tiny white drawings of buildings, islands, animals and towers, with glowing embers working around the edge." width="1280" height="720" loading="lazy" />
  <figcaption>Zoom out with the wheel or pinch to see how the pieces fit together.</figcaption>
</figure>

I made the mural in Blender. The [mural scripts](https://github.com/nearbycoder/thawline/tree/main/art/blender) set up the models and look at them through orthographic cameras. Blender's Freestyle renderer finds the outlines. Python and NumPy take the strokes, place the scenes and turn them into pixels the game can use.

## What to do with the meltwater

Every melted block earns a little water to spend. Buy another ember or make the ones you have more powerful. There are seven kinds. Lance cuts a long straight tunnel. Brine leaves salt behind to keep working after it goes by. Splinter breaks into sparks.

The ice gets tougher as you move outward. Aurora shards pay for stars on the Constellation. Dowsers help you find the twelve buried relics. Those open up abilities like Fusion, which lets one kind of ember borrow a trait from another.

<div class="project-media-gallery">
  <figure><img src="/images/games/thawline-relic.webp" alt="A gold key appears on the discovery card for the Lighthouse Lens, with buttons to continue or open Relics." width="1280" height="720" loading="lazy" /><figcaption>One of the twelve finds.</figcaption></figure>
  <figure><img src="/images/games/thawline-stars.webp" alt="Eight colored branches of connected stars run across a dark overlay in front of the sun." width="1280" height="720" loading="lazy" /><figcaption>The Constellation has 40 stars. Tab opens it.</figcaption></figure>
</div>

Somewhere out there is the Dawnstone. Finding it opens another set of choices for the last stretch, when the hard part is finding the ice you missed.

[Play on the web](https://nearbycoder.github.io/thawline/play/) or [download a build](https://github.com/nearbycoder/thawline/releases/latest) for desktop or Android. The game saves automatically. The screenshots here are scaled copies from [Thawline](https://github.com/nearbycoder/thawline), by Josh Hamilton, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
