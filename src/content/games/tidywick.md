---
title: "Tidywick"
summary: "Tidy a lighthouse with Fig the cat. Sort 31,320 misplaced things across 120 rooms and piece together the songs that guide the boats home."
role: "Creator"
genre: "Hidden object and sorting puzzle"
platforms: ["Web"]
engine: "Unity 6"
createdAt: "2026-12-13T22:29:39Z"
year: "2026"
stack: ["Unity 6", "C#", "WebGL2", "Node.js", "FFmpeg", "Playwright", "GitHub Pages"]
link: "https://nearbycoder.github.io/tidywick/play/?play=1"
website: "https://nearbycoder.github.io/tidywick/"
githubLink: "https://github.com/nearbycoder/tidywick"
featured: false
accent: "teal"
draft: false
image: "/images/games/tidywick.webp"
imageAlt: "Tidywick’s Front Hall has a large pile of boots, towels, shells and boats between Fig’s instructions and two illustrated packing lists."
imageCaption: "Room one. A day at the beach and a day at sea have both ended up in the hall."
demoVideos:
  - src: "https://nearbycoder.github.io/tidywick/gameplay.mp4?v=3"
    title: "From the Front Hall to the music box"
    caption: "A 59-second film recorded in the browser player, with the game’s music, sounds and English captions."
    captions: "/captions/tidywick.vtt"
    poster: "/images/games/tidywick.webp"
---

There are 216 things on the floor of the Front Hall, wet paw prints in the house and a very good reason to look under the last towel. Six singing stars went missing in the storm. The lantern boats need their song to get home. Fig the cat has some explaining to do.

## What goes in the basket?

[Open the first room](https://nearbycoder.github.io/tidywick/play/?play=1). You can work on two packing lists at once. Tap a shell for Beach day or a little boat for Set sail. If the thing you want is under a boot, put the boot in the basket. Should a list come up that needs a boot, it packs itself.

<div class="project-media-gallery">
  <figure><img src="/images/games/tidywick-before.webp" alt="The Front Hall floor and window seat covered with hats, balls, towels, clocks and boots." width="660" height="825" loading="lazy" /><figcaption>Before.</figcaption></figure>
  <figure><img src="/images/games/tidywick-after.webp" alt="Sunlight falls across a round orange rug. A clear window seat looks out to sea." width="660" height="825" loading="lazy" /><figcaption>There was a rug under there.</figcaption></figure>
</div>

You get five spaces. Even with all five full, you can still take a match, put something back or undo a move. There's no clock. Hold and slide to see the names of pieces without picking them up. On a keyboard, Tab takes you into the pile and the arrow keys move between objects. Press H for a hint.

## Six notes at a time

Clearing a room gives you a star that plays one note. The sixth room completes the tune and opens the ending for that chapter. There are 20 chapters in two storybooks, and you can start with any of them.

<div class="project-media-gallery">
  <figure><img src="/images/games/tidywick-inspect.webp" alt="A label identifies a striped towel in the crowded Front Hall and names the Beach day list." width="390" height="844" loading="lazy" /><figcaption>Inspecting a towel.</figcaption></figure>
  <figure><img src="/images/games/tidywick-atlas.webp" alt="Ten illustrated locations on the chapter map, with Tidywick Light in the top left." width="390" height="844" loading="lazy" /><figcaption>Pick a chapter.</figcaption></figure>
  <figure><img src="/images/games/tidywick-music.webp" alt="Six little keys in Fig’s music box above a story titled The first chime." width="390" height="844" loading="lazy" /><figcaption>Each note remembers its room.</figcaption></figure>
</div>

Try the [music box on the website](https://nearbycoder.github.io/tidywick/#song) or use the number keys 1 through 6 in the game's music box. Saves stay with your browser profile.

## Testing a pile of 31,320 things

The rooms use 672 object designs. Two objects can overlap in a way that leaves just enough of one showing to recognize it. That doesn't mean there's a useful place to tap it. The [touch checks](https://github.com/nearbycoder/tidywick/blob/main/docs/RELEASE.md) follow the hints, find points on the actual silhouettes and export the moves for a browser playthrough. Undo has to reverse the move you made and anything that jumped out of the basket as a result.

The [story notes](https://github.com/nearbycoder/tidywick/blob/main/docs/STORY.md) cover the packing lists and melodies. The pictures here come from the Unity project and the game's before-and-after gallery. [Play all 120 rooms free in your browser](https://nearbycoder.github.io/tidywick/play/?play=1).
