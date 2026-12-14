---
title: "Windwick"
summary: "Mow wild meadows, press the clippings into fuel and pilot a motorboat between 54 islands. A ferry is waiting for you to turn the lights back on."
role: "Creator"
genre: "Mowing and boating simulation"
platforms: ["Windows", "macOS", "Linux", "Android", "Web"]
engine: "Unity 6"
createdAt: "2026-12-11T22:10:10Z"
year: "2026"
stack: ["Unity 6", "C#", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/windwick/"
download: "https://github.com/nearbycoder/windwick/releases/latest"
githubLink: "https://github.com/nearbycoder/windwick"
featured: false
accent: "emerald"
draft: false
image: "/images/games/windwick.webp"
imageAlt: "A pair of gloved hands on a teal mower face a thick stand of grass, the lighthouse and a windmill on Kitehaven."
imageCaption: "Kitehaven. The needle on the right handle shows how much more grass the catcher can hold."
---

The ferry needs a line of working lights. A storm took out the cable, each island has a backup generator and you're standing in a field with a lawn mower. The grass is the fuel.

[Play Windwick](https://nearbycoder.github.io/windwick/) and try one pass with just the left mouse button held down. Turn around. The row you cut is still covered in clippings. Hold the right button on your way back to collect them. Now try a row with both buttons held down.

<div class="project-media-gallery">
  <figure><img src="/images/games/windwick-cuttings.webp" alt="From behind the groundskeeper, a yellow trail of loose clippings is visible in a strip of short green grass." width="1440" height="900" loading="lazy" /><figcaption>Cut.</figcaption></figure>
  <figure><img src="/images/games/windwick-mown.webp" alt="The same strip behind the mower is clear, with dark stubble between the tall grass on either side." width="1440" height="900" loading="lazy" /><figcaption>Collected.</figcaption></figure>
</div>

## Getting the first light on

Follow the path to the teal press by the pier. It turns your load into lamp fuel and pays you in tokens. A full bag earns 20 percent more. Tab opens the workshop, where you can see the parts the local relay needs and pick the upgrades you want.

<div class="project-media-gallery">
  <figure><img src="/images/games/windwick-press.webp" alt="A teal machine with yellow rollers beside the path to a wooden pier." width="1440" height="900" loading="lazy" /><figcaption>The press at the landing.</figcaption></figure>
  <figure><img src="/images/games/windwick-workshop.webp" alt="A three-section rotary mower in harbor teal on a turntable in the workshop." width="1440" height="900" loading="lazy" /><figcaption>A wider pass. You can preview a part before you buy it.</figcaption></figure>
</div>

M opens the map. Find the brass contacts by mowing and collecting under the floating rings. When the lamp has fuel, the contacts are back and the mower meets the requirements, press E at the relay.

## Two blades short

Here's my favorite bit of arithmetic in the game. The lamp on Carp Crossing needs 664 gold cuttings. You've delivered 589. That sounds like another 75, but 73 are already sitting in the bag.

<figure>
  <img src="/images/games/windwick-map.webp" alt="The island map shows Carp Crossing ringed with pink trees. The Crop panel lists 589 of 664 gold grass delivered, 73 packed and two to collect." width="1440" height="900" loading="lazy" />
  <figcaption>Track gold grass takes you to the last two. Then you can go straight to the press.</figcaption>
</figure>

The [field tests for 0.5.1](https://github.com/nearbycoder/windwick/blob/main/Docs/Performance.md) include that trip. An earlier version of the map could blend standing grass and stubble into little yellow patches that looked like loose cuttings. The map now checks what's growing at the edge of a row.

## The boat's yours too

You can leave before the light is on. If you finish Kitehaven first, the mill has flour to take to Thistle Sound. Press E to board, chart a course with M and steer between the buoys. P lets the boat follow the route while you look over the side.

<figure>
  <img src="/images/games/windwick-sea.webp" alt="A small teal motorboat leaves a white wake on the way to Thistle Sound. Dolphins surface just to starboard." width="1440" height="900" loading="lazy" />
  <figcaption>On the flour run.</figcaption>
</figure>

There are nine regions. The 54 lights can go on in any order. The [game guide](https://github.com/nearbycoder/windwick#freight-and-ferry-tickets) has the freight routes, missing ferry tickets and the rest of the controls. The pictures come from the project's field and workshop captures. [Downloads](https://github.com/nearbycoder/windwick/releases/latest) are available for Windows, Mac, Linux and Android.
