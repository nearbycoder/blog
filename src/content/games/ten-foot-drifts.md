---
title: "Ten Foot Drifts"
summary: "It snowed for ninety days. You've got the only working snowplough in the County of Mithering. Here's the traffic news. There is some."
role: "Creator"
genre: "Open-world snowploughing"
platforms: ["Web", "Windows", "macOS", "Linux", "Android"]
engine: "Unity 7"
createdAt: "2026-12-29T16:19:09Z"
year: "2026"
stack: ["Unity", "C#", "Bloodshot", "Universal Render Pipeline", "WebGL", "GitHub Pages"]
link: "https://nearbycoder.github.io/ten-foot-drifts/play/"
download: "https://github.com/nearbycoder/ten-foot-drifts/releases/tag/v1.0.1"
series: "numbers-go-up"
website: "https://nearbycoder.github.io/ten-foot-drifts/"
githubLink: "https://github.com/nearbycoder/ten-foot-drifts"
featured: false
accent: "sky"
draft: false
image: "/images/games/ten-foot-drifts.webp"
imageAlt: "An orange snowplough with a broad metal blade and its headlights on stands on a frozen lake. There are skaters in the distance and a small hut by the ice."
imageCaption: "Maureen, out on the ice."
demoVideos:
  - src: "/videos/games/ten-foot-drifts-trailer.mp4"
    title: "Bring a flask"
    caption: "The 38-second trailer has music, the sounds of the plough at work and English captions. It shows the thaw."
    captions: "/captions/ten-foot-drifts.vtt"
    poster: "/images/games/ten-foot-drifts-poster.webp"
    original: "https://nearbycoder.github.io/ten-foot-drifts/media/trailer.mp4"
---

There's an orange lorry outside the depot in Little Mither. She's called Maureen. [Get in and drive](https://nearbycoder.github.io/ten-foot-drifts/play/). The blade's already down.

Under that first lump of snow is a road. Under the next one there might be a car. A little further in there's [a phone box](https://github.com/nearbycoder/ten-foot-drifts/blob/e74e2eaf5d/unity/Assets/Core/County.Places.cs#L122-L126). It was ringing. It was for you.

<figure>
  <img src="/images/games/ten-foot-drifts-first.webp" alt="The orange plough seen from behind, pushing a curling wave of snow beside the depot. The route says Church Road and the counter shows seven pounds." width="1600" height="900" loading="lazy" />
  <figcaption>Seven quid and we've barely left the yard.</figcaption>
</figure>

## Traffic news

You get paid for the ground you clear, and again when you finish a road. Then the people who live along it can drive about. [That pays you too](https://github.com/nearbycoder/ten-foot-drifts/blob/e74e2eaf5d/unity/Assets/Core/Rules.cs#L125-L141), including while you're at the depot wondering what to put on the front next.

The first £38 will buy you a bigger blade. I'd save up for [the flask of tea](https://github.com/nearbycoder/ten-foot-drifts/blob/e74e2eaf5d/unity/Assets/Core/Upgrades.cs#L42). It's £160 and it refills every time you get somewhere warm. You can drink it with **T** or [leave it until the heater gives out](https://github.com/nearbycoder/ten-foot-drifts/blob/e74e2eaf5d/unity/Assets/Core/RulesLife.cs#L31-L38). Maureen knows where you keep it.

<figure>
  <img src="/images/games/ten-foot-drifts-pass.webp" alt="The snowplough pushes through a narrow cut between a red and white vehicle and a steep bank of snow. There's barely room for the mirrors." width="1600" height="900" loading="lazy" />
  <figcaption>It gets a bit tight in the pass.</figcaption>
</figure>

Be careful what you do with the horn. Up in the mountains [every loose slope within earshot comes down](https://github.com/nearbycoder/ten-foot-drifts/blob/e74e2eaf5d/unity/Assets/Core/RulesLife.cs#L77-L88). Sometimes that's the only way to get the road open.

## The worst driver won

Three scripts took the lorry round [the same county](https://github.com/nearbycoder/ten-foot-drifts/blob/e74e2eaf5d/docs/BALANCE.md#L3-L19). One did a very thorough job. One kept missing the corners. One spent more than a third of the time parked somewhere warm.

| Driver | Time to the credits | Times towed |
| --- | ---: | ---: |
| Careful | 2 h 40 min | 0 |
| Missed the corners | 1 h 41 min | 2 |
| Stopped for tea | 3 h 11 min | 0 |

The careful driver cleared 97% of each place. The one who needed a tow moved on as soon as the game would let it, at 60%. That's almost an hour to go back for the phone box.

<figure>
  <img src="/images/games/ten-foot-drifts-city.webp" alt="Two people wave beside the orange plough on a snowy city street. The lights in the tall windows behind them glow pink and gold." width="1600" height="900" loading="lazy" />
  <figcaption>The traffic report's got a bit longer.</figcaption>
</figure>

There are twenty-five bits of a story on the radio about why it hasn't stopped snowing. They used to come on at set times. The careful driver only heard ten. Now [the road brings them on](https://github.com/nearbycoder/ten-foot-drifts/blob/e74e2eaf5d/docs/BALANCE.md#L21-L28) and all three drivers heard the lot.

<figure>
  <img src="/images/games/ten-foot-drifts-night.webp" alt="Headlights shine across a drift below a domed building with a glowing clock face. A radio mast stands in the blue light to the right." width="1600" height="900" loading="lazy" />
  <figcaption>Last call before you head back down.</figcaption>
</figure>

## Keys to the lorry

Drive with **W A S D**, the arrows, a held mouse button, a finger or the left stick. Hold and release **Space** for a run-up once you've got it. **M** opens the map and **E** gets you into the depot. **H** is the horn. You were warned.

[Play online](https://nearbycoder.github.io/ten-foot-drifts/play/) or [take a copy](https://github.com/nearbycoder/ten-foot-drifts/releases/tag/v1.0.1) for Windows, Apple silicon Macs, Linux or Android. You can move a save between them in Settings.

[Ten Foot Drifts by nearbycoder](https://github.com/nearbycoder/ten-foot-drifts) was made with Claude in Unity 7. The [snow](https://github.com/nearbycoder/ten-foot-drifts/blob/e74e2eaf5d/unity/Assets/Core/SnowField.cs) is a field of heights in C#. [Bloodshot](https://github.com/anomalyco/bloodshot) made the models. The game's [pictures and film](https://github.com/nearbycoder/ten-foot-drifts/blob/e74e2eaf5d/CREDITS.md) have been resized and compressed and the captions added for this page. MIT licence.
