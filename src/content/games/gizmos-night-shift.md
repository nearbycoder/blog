---
title: "Gizmo’s Night Shift"
summary: "An orange tabby, six toy slots and a city full of snacks with a grudge. Dodge dumplings and collect bells across ten rooftops while your toys do the fighting."
role: "Creator"
genre: "Rooftop survival"
platforms: ["Windows", "macOS", "Linux", "Android", "Web"]
engine: "Unity 6"
createdAt: "2026-12-14T01:45:47Z"
year: "2026"
stack: ["Unity 6", "C#", "Node.js", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/tabby/play/"
download: "https://github.com/nearbycoder/tabby/releases/latest"
website: "https://nearbycoder.github.io/tabby/"
githubLink: "https://github.com/nearbycoder/tabby"
featured: false
accent: "orange"
draft: false
image: "/images/games/gizmos-night-shift.webp"
imageAlt: "Gizmo dodges snack spirits and red warning circles on a tiled rooftop lit by rows of lanterns. Blue gems are scattered between the spirits."
imageCaption: "The second wave on Lantern Row. There's still a clear path to those gems."
demoVideos:
  - src: "https://nearbycoder.github.io/tabby/media/gameplay.mp4"
    title: "A shift on Lantern Row"
    caption: "In 27 seconds Gizmo picks an upgrade, meets Lord Ramen and visits the night market. Chiptune music and game sounds, with English captions."
    captions: "/captions/gizmos-night-shift.vtt"
    poster: "/images/games/gizmos-night-shift-boss.webp"
---

The first choice is whether it's worth running back for a gem that a dumpling is sitting on. When you've picked up eight bells and the ninth is right there, the math gets a little different. Nine starts a rush. For a few seconds Gizmo is protected, the toys speed up and all the loose loot comes to you.

[Play in your browser](https://nearbycoder.github.io/tabby/play/). Steer with WASD or the arrow keys and press Space to pounce. On a phone, drag to move and tap the double arrow. You can leave the aiming to the toys.

## Six toys out of fifty

Gizmo starts with Lucky Fish. Open the toy box before a shift and you can take any of the 50 toys instead. Blue gems earn levels, and each level brings a choice of three cards. A new toy takes a slot. A second copy makes one you already have stronger.

<figure>
  <img src="/images/games/gizmos-night-shift-toys.webp" alt="Three level-up cards offer Lucky Fish, Fire Comet and Zoomies over the dimmed rooftop." width="1280" height="720" loading="lazy" />
  <figcaption>A choice between an upgrade, a new toy and a perk. The number keys work here too.</figcaption>
</figure>

Rank four is the interesting one. Each family of toys gets a different attack pattern, and each individual toy gets a trick of its own. The Paw Mitt, for instance, starts sweeping behind you. It can also swat away two incoming orbs in a sweep. The [trick tests](https://github.com/nearbycoder/tabby/blob/main/Tests/Tricks.cs) check all 50 individually.

## Dinner is here

Every third wave brings a boss. After that, you get a breather at the night market. Spend tickets there or keep them for the next district. Bells buy outfits between shifts, including the bells you used for a rush.

<div class="project-media-gallery">
  <figure><img src="/images/games/gizmos-night-shift-boss.webp" alt="Lord Ramen fills the top of the arena as red rings spread across the roof beneath Gizmo." width="1280" height="720" loading="lazy" /><figcaption>Lord Ramen, the third wave.</figcaption></figure>
  <figure><img src="/images/games/gizmos-night-shift-market.webp" alt="The night market offers Milk Break, Snow Pea and Duck Float in exchange for tickets." width="1280" height="720" loading="lazy" /><figcaption>Shopping between rooftops.</figcaption></figure>
</div>

The city loops after the tenth district with a tougher crowd. The [field guide](https://nearbycoder.github.io/tabby/#spirits) has a portrait and a tip for each of the 120 snack spirits, bosses included. Pause and choose Save & exit if you need to go. Browser saves stay in that browser profile.

<figure>
  <img src="/images/games/gizmos-night-shift-districts.webp" alt="Ten pixel-art night scenes in two columns, including lanterns, a Ferris wheel, a waterfall, a train and a clock tower." width="1040" height="1040" loading="lazy" />
  <figcaption>The view from each of the ten districts.</figcaption>
</figure>

## How it was made

The night shift runs in Unity 6. The [art tools](https://github.com/nearbycoder/tabby/tree/main/Tools/art) draw Gizmo's frames, icons and effects on pixel grids and pack them into a sprite sheet. The [art notes](https://github.com/nearbycoder/tabby/blob/main/docs/Art.md) also show how the title illustrations were generated. These pictures come from the game's website and its gameplay recording.

The [downloads](https://github.com/nearbycoder/tabby/releases/latest) include Windows, Mac, Linux and Android builds and five music tracks. The Mac build isn't notarized. The web version works on a Mac, iPhone or iPad without installing a package.
