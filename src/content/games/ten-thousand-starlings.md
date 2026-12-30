---
title: "Ten Thousand Starlings"
summary: "Maud Petrie has been counting starlings off the end of the pier since 1971. It used to take two of them. Tonight she writes down a one. That's you."
role: "Creator"
genre: "Flock simulation"
platforms: ["Web", "Windows", "macOS", "Linux", "Android"]
engine: "Unity 7"
createdAt: "2026-12-29T16:11:36Z"
year: "2026"
stack: ["Unity", "C#", "Bloodshot", "Python", "Universal Render Pipeline", "WebGL", "GitHub Pages"]
link: "https://nearbycoder.github.io/ten-thousand-starlings/play/"
download: "https://github.com/nearbycoder/ten-thousand-starlings/releases/tag/v1.0.1"
series: "numbers-go-up"
website: "https://nearbycoder.github.io/ten-thousand-starlings/"
githubLink: "https://github.com/nearbycoder/ten-thousand-starlings"
featured: false
accent: "rose"
draft: false
image: "/images/games/ten-thousand-starlings.webp"
imageAlt: "A flock of starlings rises from the marsh between a cottage and a windmill. The wings, sky and golden reflections on the water look painted in oils."
imageCaption: "Give Maud something to write home about."
demoVideos:
  - src: "/videos/games/ten-thousand-starlings-trailer.mp4"
    title: "An evening on the marsh"
    caption: "Forty seconds of flight from the five places in the game, with music and English captions."
    captions: "/captions/ten-thousand-starlings.vtt"
    poster: "/images/games/ten-thousand-starlings-poster.webp"
    original: "https://nearbycoder.github.io/ten-thousand-starlings/assets/trailer.mp4"
---

[Fly to the left](https://nearbycoder.github.io/ten-thousand-starlings/play/). When you get level with the roof of the cottage, turn sharply and go back the way you came.

It'll be a while before that does anything particularly interesting. Give it a couple of evenings. The next time you try it you'll meet yourself coming the other way.

<figure>
  <img src="/images/games/ten-thousand-starlings-marsh.webp" alt="A dark curve of birds rises from a house on the marsh at sunset. A scrap of paper in the corner gives the count as 302." width="1600" height="900" loading="lazy" />
  <figcaption>A bit of company at last.</figcaption>
</figure>

## The worst falcon in the county

He hangs there, beak pointing straight at you, for [a second and six tenths](https://github.com/nearbycoder/ten-thousand-starlings/blob/7b60c36b8f/unity/Assets/Core/Game.Falcon.cs#L4-L9). Then he comes down very fast indeed.

The instinct is to get well out of his way. Try leaving it very late and pulling the flock into a tight ball instead. Watch the black wave run right through the birds. The nearer he gets, the more you earn. [He always misses](https://github.com/nearbycoder/ten-thousand-starlings/blob/7b60c36b8f/unity/Assets/Core/Game.Falcon.cs#L61-L70).

<figure>
  <img src="/images/games/ten-thousand-starlings-coast.webp" alt="A flock of 2,601 bends round the big wheel on a pier. Yellow streaks of lightning run down to the water in front of the white cliffs." width="1600" height="900" loading="lazy" />
  <figcaption>The weather's come in.</figcaption>
</figure>

There's seed for eating and something called Murmur for putting on a good show. [A good show attracts a crowd](https://github.com/nearbycoder/ten-thousand-starlings/blob/7b60c36b8f/docs/DESIGN.md#L9-L19). Some of them join in.

At dusk everybody piles into the same tree. The first 30 seed buy [Room for One More](https://github.com/nearbycoder/ten-thousand-starlings/blob/7b60c36b8f/unity/Assets/Core/Content.Upgrades.cs#L31-L38). Birds further away can join you. At the other end of that branch there's a very good impression of a falcon. It brings him back twice as often.

<figure>
  <img src="/images/games/ten-thousand-starlings-tree.webp" alt="Starlings pack the branches of a leafless tree by the water. A tower and the setting sun are visible through the gaps." width="1600" height="900" loading="lazy" />
  <figcaption>Fifty-seven upgrades. One tree.</figcaption>
</figure>

## How many neighbours has a starling got?

If every one of ten thousand birds looked at every other bird, that's 99,990,000 looks for a single change of direction.

Instead there's a [little moving map](https://github.com/nearbycoder/ten-thousand-starlings/blob/7b60c36b8f/unity/Assets/Core/FlockSim.cs#L43-L45), 96 squares across and 48 down. The birds [put their numbers and the direction they're going](https://github.com/nearbycoder/ten-thousand-starlings/blob/7b60c36b8f/unity/Assets/Core/FlockSim.Fields.cs#L13-L39) into the squares. A bird can feel a crowd coming up behind it without knowing anybody's name.

<figure>
  <img src="/images/games/ten-thousand-starlings-city.webp" alt="A pale cloud of 5,205 starlings passes a lit tower in a dark blue sky above the dock cranes. Their numbers are pencilled in at top left." width="1600" height="900" loading="lazy" />
  <figcaption>Five thousand two hundred and five. Maud's still counting.</figcaption>
</figure>

[Move the mouse or a finger](https://nearbycoder.github.io/ten-thousand-starlings/play/), use the arrows or the left stick. Hold the mouse button, **Space** or **A** to gather. On a phone, hold still or put a second finger down. Press **H** to come home early. Leave the birds to it for a little while and [they'll fly themselves](https://github.com/nearbycoder/ten-thousand-starlings/blob/7b60c36b8f/unity/Assets/Core/Game.Evening.cs#L39-L43).

[Download for Windows, Apple silicon Macs, Linux or Android](https://github.com/nearbycoder/ten-thousand-starlings/releases/tag/v1.0.1). [Ten Thousand Starlings by nearbycoder](https://github.com/nearbycoder/ten-thousand-starlings) was made with Claude in Unity 7. The scenery was modelled in [Bloodshot](https://github.com/anomalyco/bloodshot) and [painted in Python](https://github.com/nearbycoder/ten-thousand-starlings/blob/7b60c36b8f/tools/cards.py). Even [the birdsong](https://github.com/nearbycoder/ten-thousand-starlings/blob/7b60c36b8f/CREDITS.md) was made in code. Pictures and film resized and compressed, captions added. MIT licence.
