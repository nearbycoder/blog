---
title: "Bumbershooter"
summary: "One million umbrellas blew away. Knock them out of the sky with rubber boots, hire frogs to bring them back and keep an eye out for the red one that belongs to Nan."
role: "Creator"
genre: "First-person incremental"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 7"
createdAt: "2026-12-16T11:30:30Z"
year: "2026"
stack: ["Unity 7", "C#", "Blender", "Python", "HLSL", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/bumbershooter/play/"
download: "https://github.com/nearbycoder/bumbershooter/releases/latest"
website: "https://nearbycoder.github.io/bumbershooter/"
githubLink: "https://github.com/nearbycoder/bumbershooter"
featured: true
accent: "sky"
draft: false
image: "/images/games/bumbershooter.webp"
imageAlt: "Crumpet, a little green frog, wades past the windmill with a tower of folded umbrellas balanced on her back."
imageCaption: "Crumpet has a very good sense of balance."
demoVideos:
  - src: "https://nearbycoder.github.io/bumbershooter/video/Bumbershooter-Trailer.mp4"
    title: "One down, 999,999 to go"
    caption: "A minute in Mizzle, from Crumpet’s first delivery to a sky full of umbrellas. Music, rain, splashes and English captions."
    captions: "/captions/bumbershooter.vtt"
    poster: "/images/games/bumbershooter-sky.webp"
---

The first yellow umbrella is worth five buttons. A faster hop for Crumpet costs five buttons.

I like that as a first purchase. You spend everything you have, then you get to watch a frog do the same trip a little quicker.

## Give it a minute to rain

It's been raining in Mizzle for eleven years, ever since you let go of Nan's red umbrella. Last night the wind blew all the others loose too.

[Start in Soggy Bottom](https://nearbycoder.github.io/bumbershooter/play/). Move with WASD, look around with the mouse and click to send a rubber boot up into the air. A hit folds the umbrella and plants it tip first in the water. Watch Crumpet leave her lily pad.

<figure><img src="/images/games/bumbershooter-marsh.webp" alt="A yellow umbrella stands upright beside a counter reading 54. More yellow and striped umbrellas drift across a flooded meadow." width="1440" height="810" loading="lazy" /><figcaption>Soggy Bottom. The wind is doing most of the work here.</figcaption></figure>

Use **E** to take an umbrella and stow it in the stand. You can also pet the frog. Ring the bell with **R** to collect your buttons and press **Tab** to unroll the shop. On a phone, drag with your left thumb to wade, steer with your right and tap the bell to cash in.

## Where are the umbrellas piling up?

If they're sticking out of the water, a faster frog helps. So does a frog that can carry two at a time. If Crumpet's sitting on her pad with nothing to do, spend some buttons on a weather vane to bring more umbrellas through.

<div class="project-media-gallery">
  <figure><img src="/images/games/bumbershooter-kit.webp" alt="The cloth shop is open to the Frogs tab. Rows for Crumpet, Wellington, Puddle and Mildred show their hop speed and carrying capacity." width="1440" height="810" loading="lazy" /><figcaption>Each frog gets a separate line in the budget.</figcaption></figure>
  <figure><img src="/images/games/bumbershooter-frogs.webp" alt="A dozen frogs in different hats sit on lily pads around the stand in a pink sea of clouds." width="1440" height="810" loading="lazy" /><figcaption>A staff meeting in The Eye.</figcaption></figure>
</div>

The four stops take you from the meadow to Chimney Row, Gale Point and finally The Eye. Hold **Space** to open your own umbrella and float up for a better view. The [field guide](https://nearbycoder.github.io/bumbershooter/#umbrellas) starts with the Common Marigold and gets as far as an umbrella with tentacles.

<figure><img src="/images/games/bumbershooter-row.webp" alt="Hundreds of colorful umbrellas float over the flooded roofs of Chimney Row, reflected in the purple water below." width="1440" height="810" loading="lazy" /><figcaption>Chimney Row at dusk.</figcaption></figure>

## Drawing the town twice

Look down in that last picture. There's another town in the water.

On the higher graphics settings a second camera draws the reflection. One way to save time is to draw it every other frame. That creates a new problem when you move. If the game uses the camera's new position to look up an old picture, the town slides around on the water. So it remembers where the camera was when it took the picture.

On the lowest setting, Puddle, it takes a picture in every direction once. The [performance notes](https://github.com/nearbycoder/bumbershooter/blob/main/docs/PERFORMANCE.md) cover that tradeoff and why drawing all those frogs in batches helped the browser version. The [prices for that first hop](https://github.com/nearbycoder/bumbershooter/blob/main/game/Assets/Scripts/Core/Economy.cs) are in the source too.

[Play in the browser](https://nearbycoder.github.io/bumbershooter/play/) or [download a copy](https://github.com/nearbycoder/bumbershooter/releases/latest) for Windows, Apple silicon Macs, Linux or Android. The iOS build is unsigned. On an iPhone or iPad you can play directly in Safari.
