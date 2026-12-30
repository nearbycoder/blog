---
title: "New Land Smell"
summary: "You're a volcano on your first day at work. There's a lot of sea. Someone's coming in a canoe and could do with somewhere to put it."
role: "Creator"
genre: "Volcano simulation"
platforms: ["Web", "Windows", "macOS", "Linux", "Android"]
engine: "Unity 7"
createdAt: "2026-12-29T16:13:27Z"
year: "2026"
stack: ["Unity", "C#", "Bloodshot", "Universal Render Pipeline", "WebGL", "GitHub Pages"]
link: "https://nearbycoder.github.io/new-land-smell/play/"
download: "https://github.com/nearbycoder/new-land-smell/releases/tag/v1.0.1"
series: "numbers-go-up"
website: "https://nearbycoder.github.io/new-land-smell/"
githubLink: "https://github.com/nearbycoder/new-land-smell"
featured: false
accent: "teal"
draft: false
image: "/images/games/new-land-smell.webp"
imageAlt: "A ring of white surf races out from an erupting island in a turquoise sea. Green trees grow right up to the smoking vents."
imageCaption: "A small addition to the map."
demoVideos:
  - src: "/videos/games/new-land-smell-trailer.mp4"
    title: "Would evacuate again"
    caption: "The game's 38-second trailer, with music, eruptions, a guest review and the original English captions."
    captions: "/captions/new-land-smell.vtt"
    poster: "/images/games/new-land-smell-poster.webp"
    original: "https://nearbycoder.github.io/new-land-smell/media/trailer.mp4"
---

> Very warm. Floor was lava. Would evacuate again.
>
> Tavi, five stars

[Hold the button down](https://nearbycoder.github.io/new-land-smell/play/). When the rumbling gets a bit much, let go. You've made an island.

<figure>
  <img src="/images/games/new-land-smell-first.webp" alt="Arcs of orange lava and columns of white steam rise out of clear shallow water. A solitary stack of rock pokes out of the sea to the left." width="1280" height="720" loading="lazy" />
  <figcaption>Well, some of an island.</figcaption>
</figure>

Point at the water and the lava runs towards it. It sets when it cools. The next lot has to find a way round what you've just made. Give it a little time and the black rock starts to go green.

Then the canoes turn up.

## How to make a bay

[Grandmother Ona gets seasick](https://github.com/nearbycoder/new-land-smell/blob/5d93e645d3/unity/Assets/Core/Data.cs#L132). She'd like a bay on the east side before she sets foot in that canoe again.

Try two little eruptions a short way apart. Draw them out into the sea, then bend the ends in towards each other. Stop just before they meet.

<figure>
  <img src="/images/games/new-land-smell-islands.webp" alt="Three tree-covered volcanic islands sit in an orange sea at sunset. A narrow channel separates the two nearest the camera." width="1600" height="900" loading="lazy" />
  <figcaption>Leave a gap for the boat.</figcaption>
</figure>

There's [a very small surveyor in the game](https://github.com/nearbycoder/new-land-smell/blob/5d93e645d3/unity/Assets/Core/Shape.cs#L53-L75). Out in the shallows it looks in sixteen directions. Nine of those lines of sight have to meet land. At least four have to meet land you've made yourself. If all sixteen hit something, you've shut the door.

The people on shore have [quite definite ideas about what to put where](https://github.com/nearbycoder/new-land-smell/blob/5d93e645d3/unity/Assets/Core/GamePeople.cs#L81-L91). A bay gets a dock. A beach gets a deckchair and an umbrella. A warm pool gets a towel rack until you can afford a spa. Flat ground can get you a farm or a football goal.

<figure>
  <img src="/images/games/new-land-smell-inside.webp" alt="A cutaway of the volcano shows a bright river of molten rock curving round a green chamber. Small blue points mark upgrades inside it." width="1600" height="900" loading="lazy" />
  <figcaption>The other half of the game is inside you.</figcaption>
</figure>

## What about the houses?

[They take them with them](https://github.com/nearbycoder/new-land-smell/blob/5d93e645d3/unity/Assets/Core/GamePeople.cs#L96-L110).

Everybody gets clear in time, with their luggage. When the rock's cool enough they move back in. There's a guest book. I particularly like [the four-star review from someone who remembered to take the good lamp](https://github.com/nearbycoder/new-land-smell/blob/5d93e645d3/unity/Assets/Core/Data.cs#L179).

<figure>
  <img src="/images/games/new-land-smell-rain.webp" alt="Steam rises at the foot of a smoking cone in heavy rain. A town and a wall of green cliffs stand across the water." width="1600" height="900" loading="lazy" />
  <figcaption>Very warm, even in the rain.</figcaption>
</figure>

## Make a start

[Play in the browser](https://nearbycoder.github.io/new-land-smell/play/) with a mouse or a finger. Hold and release to erupt, point to steer. Turn the island with the right button or two fingers. On the keyboard use **Space**, the arrows and **Q** and **E**. On a pad it's **A** and the two sticks.

[Download for Windows, Apple silicon Macs, Linux or Android](https://github.com/nearbycoder/new-land-smell/releases/tag/v1.0.1). [New Land Smell by nearbycoder](https://github.com/nearbycoder/new-land-smell) was made with Claude in Unity 7. [The lava](https://github.com/nearbycoder/new-land-smell/blob/5d93e645d3/unity/Assets/Core/Field.cs#L1-L16) runs over a height field in C#. [Bloodshot](https://github.com/anomalyco/bloodshot) made the models. [Game pictures and film](https://github.com/nearbycoder/new-land-smell/blob/5d93e645d3/CREDITS.md) resized and compressed here. MIT licence.
