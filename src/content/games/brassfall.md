---
title: "Brassfall"
summary: "A concrete yard, a vending machine and 102 increasingly large cubes. Earn upgrades as the yard changes from first light to the end of the sixth shift."
role: "Creator"
genre: "Incremental first-person shooter"
platforms: ["Windows", "macOS", "Linux", "Android", "Web"]
engine: "Unity 6"
createdAt: "2026-12-12T08:20:03Z"
year: "2026"
stack: ["Unity 6", "C#", "Blender", "WebGL2", "Node.js", "GitHub Pages"]
link: "https://nearbycoder.github.io/brassfall/play/"
download: "https://github.com/nearbycoder/brassfall/releases/latest"
website: "https://nearbycoder.github.io/brassfall/"
githubLink: "https://github.com/nearbycoder/brassfall"
featured: false
accent: "amber"
draft: false
image: "/images/games/brassfall.webp"
imageAlt: "The hundredth cube towers over a concrete yard, with a bright orange circle high on its face against a dark sky."
imageCaption: "Cube 100. Two to go."
demoVideos:
  - src: "https://nearbycoder.github.io/brassfall/media/gameplay.mp4?v=1.8.0"
    title: "From the first cube to the last shift"
    caption: "24 seconds of gameplay from Reforge, with electronic music, impact sounds and English captions."
    captions: "/captions/brassfall.vtt"
    poster: "/images/games/brassfall.webp"
---

You never leave the yard in [Brassfall](https://nearbycoder.github.io/brassfall/play/). The orange vending machine is a useful landmark. At the start it towers over the 86-centimeter cube on the pad. The last cube stands 38.8 meters tall. By then, the machine is a useful little orange speck.

<figure>
  <img src="/images/games/brassfall-start.webp" alt="A small cube floats above a glowing pad in the morning light. The orange upgrade machine stands to the left." width="1440" height="810" loading="lazy" />
  <figcaption>The same yard, 99 cubes earlier.</figcaption>
</figure>

## Three layers and a trip to the machine

Each cube sheds a layer at two-thirds health and another at one-third. The smaller shell underneath has a different color. Break the core and the next cube assembles on the pad.

Impacts earn cash. Each layer that comes off pays a chip. The machine takes cash for ranks and chips for mods. Press Tab to face the counter and follow the lights across the yard. You can pick one of the three cards on offer or go through the [full catalog](https://nearbycoder.github.io/brassfall/#exchange).

<div class="project-media-gallery">
  <figure><img src="/images/games/brassfall-impact.webp" alt="Bright fragments break away from the corner of a rusty cube over an orange circle on the pavement." width="1440" height="810" loading="lazy" /><figcaption>A close look at the outer layer.</figcaption></figure>
  <figure><img src="/images/games/brassfall-exchange.webp" alt="Three cards at the Exchange, labeled Wingtip, Fast Lane and Long Chain, each cost one chip." width="1440" height="810" loading="lazy" /><figcaption>The Exchange. Each visit gives you a choice.</figcaption></figure>
</div>

## Six shifts

Every 17 cubes the light, weather and music change. Each of the first five shifts also leaves a free choice of three permanent perks waiting at the counter. In Settings you can turn down camera shake, stop the cube's rotation and use the Focus layout to cut back on the numbers on screen.

<figure>
  <img src="/images/games/brassfall-growth.webp" alt="The Growth Log has six named shifts down the left. Afterburn is selected, with a sunset over an industrial yard and a row of 17 progress bars." width="1440" height="810" loading="lazy" />
  <figcaption>Afterburn, shift five. The Growth Log shows how far the next change of scenery is.</figcaption>
</figure>

## How long before there's a choice?

Walking to the vending machine takes time. A test that buys upgrades the instant they're affordable misses that part of the game. In the [1.8 playtest](https://github.com/nearbycoder/brassfall/blob/main/Docs/Testing.md), 30 simulated touch players walked to the counter, shopped and walked back. The first trip was scheduled between five and twelve seconds into play. The median first purchase, including the walk, came at 8.4 seconds.

The game also saves an input log. The test can finish a run, play the log back and check that it reached the same place. That's especially useful when changing how older saves fit into a longer campaign.

The pictures and video come from the Unity game. [Download Brassfall](https://github.com/nearbycoder/brassfall/releases/latest) for Windows, Mac, Linux or Android, or [play in your browser](https://nearbycoder.github.io/brassfall/play/).
