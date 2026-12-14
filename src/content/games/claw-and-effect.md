---
title: "Claw & Effect"
summary: "Start with an 11 cm claw and a yellow duck. Time the squeeze, trade your catches for better parts and find all 300 plush toys in six arcade cabinets."
role: "Creator"
genre: "Physics arcade"
platforms: ["Windows", "macOS", "Linux", "Android", "Web"]
engine: "Unity 6"
createdAt: "2026-12-14T00:08:19Z"
year: "2026"
stack: ["Unity 6", "C#", "PhysX", "Blender", "Python", "WebGL2", "GitHub Pages"]
link: "https://nearbycoder.github.io/claw-and-effect/"
download: "https://github.com/nearbycoder/claw-and-effect/releases/latest"
githubLink: "https://github.com/nearbycoder/claw-and-effect"
featured: false
accent: "pink"
draft: false
image: "/images/games/claw-and-effect.webp"
imageAlt: "A white claw holds Capy Nap over a pile of plush toys. A tiny duck sits on the capybara’s head. The marker on a squeeze meter has reached the gold band."
imageCaption: "Capy Nap goes for a ride. The duck has a pretty good grip."
---

The duck is small. The claw is small. The pink rabbit that just rolled on top of the duck is enormous.

[Start in Cotton Cove](https://nearbycoder.github.io/claw-and-effect/). Click a prize or drag the claw into place. Press Space to drop it, then press again when the marker crosses the gold strip. If the rabbit is still in the way, give it a free nudge. Sometimes the prize you wanted rolls down the chute in the process.

<figure>
  <img src="/images/games/claw-and-effect-pile.webp" alt="The claw hangs above the yellow Puddle Duck in a cabinet crowded with much bigger plush toys. The Drop button is lit." width="1440" height="810" loading="lazy" />
  <figcaption>The first drop. Press C to check your aim from above.</figcaption>
</figure>

## You can sell the duck

A catch gets you an entry in the album. You can sell the toy and keep the stamp. That makes the first few choices a little easier. Spend coins on a wider claw, fit softer pads to hang onto an off-center catch or trade in prizes for a shower of new ones.

<div class="project-media-gallery">
  <figure><img src="/images/games/claw-and-effect-duck.webp" alt="Puddle Duck in the toy viewer, with a stamp for Classic and empty spots for Sorbet and Gilded." width="1440" height="810" loading="lazy" /><figcaption>Toy number one. Drag the model to turn it.</figcaption></figure>
  <figure><img src="/images/games/claw-and-effect-tour.webp" alt="Six illustrated cabinet cards, from Cotton Cove and Sugar Street to Starlight Station and Dream Parade." width="1440" height="810" loading="lazy" /><figcaption>To move on, catch the giant and 17 other designs in a cabinet.</figcaption></figure>
</div>

Each of the [300 plush toys](https://github.com/nearbycoder/claw-and-effect/blob/main/docs/toys/README.md) comes in Classic, Sorbet and Gilded. That's 900 stamps if you want to fill every slot. For a particular missing toy, open its album page and request it in the next refill.

<div class="project-media-gallery">
  <figure><img src="/images/games/claw-and-effect-shop.webp" alt="The portrait prize shop with a wider claw, soft pads, fast reel and lucky thread in a vertical list." width="616" height="1280" loading="lazy" /><figcaption>The counter.</figcaption></figure>
  <figure><img src="/images/games/claw-and-effect-album.webp" alt="Two columns of numbered stickers with Puddle Duck in the top left." width="616" height="1280" loading="lazy" /><figcaption>The album.</figcaption></figure>
  <figure><img src="/images/games/claw-and-effect-viewer.webp" alt="The Puddle Duck model above the three finishes and an Aim at this toy button." width="616" height="1280" loading="lazy" /><figcaption>The toy viewer.</figcaption></figure>
</div>

## A pile that moves

There are 64 prizes in play. Each toy has its own collision shape and a mass based on its volume. Unity steps the physics 60 times a second. When a prize slips from the claw, it goes back to the physics simulation and can knock its neighbors out of place.

The [build notes](https://github.com/nearbycoder/claw-and-effect/blob/main/docs/build.md) follow the models from a Blender library through an export that builds the collision shapes and checks the catalog. The screenshots here are from that project, including the three portrait layouts.

A token comes back every nine seconds of play. At zero, Refill gives you four for free. There are no purchases. Turn on grip assist for a more forgiving squeeze. You can also [download the game](https://github.com/nearbycoder/claw-and-effect/releases/latest) for Windows, Mac, Linux or Android.
