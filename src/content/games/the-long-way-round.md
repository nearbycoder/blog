---
title: "The Long Way Round"
summary: "Winifred Pell missed a comet that comes once in eleven thousand years. She was in the bath. She spent the rest of her life building a machine to throw one back."
role: "Creator"
genre: "Clockwork orrery"
platforms: ["Web", "Windows", "macOS", "Linux", "Android"]
engine: "Unity 7"
createdAt: "2026-12-29T16:11:26Z"
year: "2026"
stack: ["Unity", "C#", "Bloodshot", "Universal Render Pipeline", "WebGL", "Python", "GitHub Pages"]
link: "https://nearbycoder.github.io/the-long-way-round/play/"
download: "https://github.com/nearbycoder/the-long-way-round/releases/tag/v1.0.1"
series: "numbers-go-up"
website: "https://nearbycoder.github.io/the-long-way-round/"
githubLink: "https://github.com/nearbycoder/the-long-way-round"
featured: false
accent: "amber"
draft: false
image: "/images/games/the-long-way-round.webp"
imageAlt: "Brass wires loop around a bright sun on a circular instrument. Several arcs extend out beyond its rim into a red cloud of stars."
imageCaption: "One end of every wire is in exactly the same place."
demoVideos:
  - src: "/videos/games/the-long-way-round-trailer.mp4"
    title: "The clockmaker's table"
    caption: "The 45-second trailer starts with an empty machine. Music made with the game's instruments and English captions."
    captions: "/captions/the-long-way-round.vtt"
    poster: "/images/games/the-long-way-round-poster.webp"
    original: "https://nearbycoder.github.io/the-long-way-round/media/trailer.mp4"
---

[Pull back and let go](https://nearbycoder.github.io/the-long-way-round/play/). The little white light goes round the sun, comes back to the place you threw it from and rings a note. The machine bends a brass wire to the shape it made. Off it goes again.

There's [a letter from the clockmaker](https://github.com/nearbycoder/the-long-way-round/blob/8238300258/unity/Assets/Scripts/Core/Catalog.cs#L135-L140).

> There. It always comes back to where it was thrown from. I find that very moving, for a sum.

<figure>
  <img src="/images/games/the-long-way-round-home.webp" alt="A blue-white pair of comet tails converges on the little brass cup at the bottom of the table. A thin loop goes round the sun and back to the cup." width="1600" height="900" loading="lazy" />
  <figcaption>Home.</figcaption>
</figure>

## A small piece of cheating

Try your very first throw straight at the sun. Once it's come back, try that exact throw again.

There's [a little kindness in the aiming code](https://github.com/nearbycoder/the-long-way-round/blob/8238300258/unity/Assets/Scripts/Core/Flight.cs#L27-L30). Until you've seen a comet come home, the machine gives a throw like that a nudge to one side.

<figure>
  <img src="/images/games/the-long-way-round-wires.webp" alt="Loops of different sizes all meet at the base of the orrery. A handwritten note is pinned beside a counter showing 8,454 glint." width="1600" height="900" loading="lazy" />
  <figcaption>That little patch of light at six o'clock is getting quite busy.</figcaption>
</figure>

## Why take the long way round?

A tooth on the clock is half a second. The machine [rounds the time of a trip](https://github.com/nearbycoder/the-long-way-round/blob/8238300258/unity/Assets/Scripts/Core/Flight.cs#L79-L86) to the nearest whole tooth. Here's [what two wires earn](https://github.com/nearbycoder/the-long-way-round/blob/8238300258/unity/Assets/Scripts/Core/Sim.cs#L111-L123) at the starting speed, each on its own, with an empty basket and no extras.

| Loop | Glint each visit | Glint in 24 seconds |
| --- | ---: | ---: |
| 12 teeth | 3 | 12 |
| 48 teeth | 24 | 24 |

Four times as long away. Twice the money in the same time.

Now put both on the table. If you can get them to come home together they play a chord. There's a bonus for that too. And if you're wondering what the basket's for, open the drawer.

<figure>
  <img src="/images/games/the-long-way-round-drawer.webp" alt="The orrery shifts to the left to make room for a green baize tray. Little brass planets sit in numbered compartments. A card describes Old Bellows." width="1600" height="900" loading="lazy" />
  <figcaption>Old Bellows is for sale.</figcaption>
</figure>

A close pass by a planet picks up a present. It also plays that world's instrument. There's [glass for the inner worlds, a harp for the rings and a celesta for coming home](https://github.com/nearbycoder/the-long-way-round/blob/8238300258/docs/AUDIO.md#L10-L20). Every wire you put down changes what you'll hear for the rest of the evening.

<figure>
  <img src="/images/games/the-long-way-round-giants.webp" alt="White trails weave between brass planets and flare where they meet, against a sky full of red dust." width="1600" height="900" loading="lazy" />
  <figcaption>Well past the edge of the table now.</figcaption>
</figure>

## Mind the drawer

[Play in the browser](https://nearbycoder.github.io/the-long-way-round/play/). Drag and release, aim with the arrows and press **Space**, or use the left stick and **A**. **E** opens the drawer. **F** buys another wire. While they're all in use a new comet can still pay you a visit. It only comes the once.

[Download the game](https://github.com/nearbycoder/the-long-way-round/releases/tag/v1.0.1) for Windows, Apple silicon Macs, Linux or Android. [The Long Way Round by nearbycoder](https://github.com/nearbycoder/the-long-way-round) was made with Claude, Unity 7 and [Bloodshot](https://github.com/anomalyco/bloodshot). There's a [gallery of twelve before-and-after pairs](https://github.com/nearbycoder/the-long-way-round/blob/8238300258/docs/GRAPHICS.md) for the glass, the brass and the light. [Game pictures and film](https://github.com/nearbycoder/the-long-way-round/blob/8238300258/CREDITS.md) resized and compressed, captions added. MIT licence.
