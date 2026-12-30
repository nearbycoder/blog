---
title: "Deliver or Die"
summary: "The job board has an upright piano, a haunted piano and eight kilos of soup without a lid. You've got a bicycle. There's good money in the soup."
role: "Creator"
genre: "Open-world courier"
platforms: ["Web"]
engine: "Blood and WebGPU"
createdAt: "2026-12-29T09:55:50Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGPU", "Bloodshot", "TypeScript", "WGSL", "Web Audio API", "GitHub Pages"]
link: "https://nearbycoder.github.io/deliver-or-die/play/"
website: "https://nearbycoder.github.io/deliver-or-die/"
githubLink: "https://github.com/nearbycoder/deliver-or-die"
featured: false
accent: "orange"
draft: false
image: "/images/games/deliver-or-die.webp"
imageAlt: "A courier in an orange cap leans backwards under a stack of brown boxes and a pink present. A van is coming up the road behind them."
imageCaption: "You can fit one more on there."
demoVideos:
  - src: "/videos/games/deliver-or-die-trailer.mp4"
    title: "Drive carefully"
    caption: "The 31-second trailer, with music and English captions. Watch the hedge."
    captions: "/captions/deliver-or-die.vtt"
    poster: "/images/games/deliver-or-die-poster.webp"
    original: "https://nearbycoder.github.io/deliver-or-die/media/trailer.mp4"
---

There are two vases on [the list of things you can deliver](https://github.com/nearbycoder/deliver-or-die/blob/3c377783f8/content/packages.txt). One's called Ming-ish Vase. The other is called Actually Ming Vase. The second one pays 520, double if it gets there in perfect condition.

I dropped it.

<figure>
  <img src="/images/games/deliver-or-die-depot.webp" alt="The orange courier stands in front of a yellow depot holding a thin flat box. There are two white loading doors behind them." width="1280" height="720" loading="lazy" />
  <figcaption>All parcels leave our premises in good order.</figcaption>
</figure>

## A small enquiry into the packing

There's [a test in the game](https://github.com/nearbycoder/deliver-or-die/blob/3c377783f8/tests/packages.test.mjs#L6) that picks up a vase, moves the courier high into the air and lets go. Then it does the same with a teddy bear.

I ran it at three heights on the same bit of road. I added [Soup, Unlidded](https://github.com/nearbycoder/deliver-or-die/blob/3c377783f8/content/packages.txt#L151). These are the condition readings after 200 ticks on each drop, rounded to the nearest per cent.

| Courier height in the test | Actually Ming | Teddy | Soup tin |
| --- | ---: | ---: | ---: |
| 2 | 54% | 100% | 93% |
| 6 | 45% | 100% | 79% |
| 14 | 33% | 95% | 62% |

I thought the soup had done quite well. Then I looked inside the tin.

**There was 20% of the soup left.**

<figure>
  <img src="/images/games/deliver-or-die-bike.webp" alt="A courier on a cargo bicycle crosses a suburban junction with a large box between the front wheels. A blue car passes on the right." width="1280" height="720" loading="lazy" />
  <figcaption>Something with a nice low centre of gravity.</figcaption>
</figure>

The game keeps [a separate figure for how full the tin is](https://github.com/nearbycoder/deliver-or-die/blob/3c377783f8/core/game/cargo.blood#L157-L168). The surface tilts as you turn. When you straighten up it carries on going. You can lose half somebody's lunch braking for the lights without doing any harm to the tin.

It works the other way round too. At the middle height the tin had a fair old dent in it and all the soup was still there.

<figure>
  <img src="/images/games/deliver-or-die-hedge.webp" alt="A courier and a motorbike carrying an enormous iced ring lean hard towards the pavement. Dust hangs in the road behind the back wheel." width="1280" height="720" loading="lazy" />
  <figcaption>Brake a little earlier than this.</figcaption>
</figure>

## A company vehicle

[Start delivering](https://nearbycoder.github.io/deliver-or-die/play/) with **W A S D** to move, **Space** to jump or climb and **E** to pick up, stack and put down. **F** hands a parcel over or gets you on a bike. Hold the left mouse button to throw. **B** gets the tape out.

There are ten districts, 150 kinds of parcel and 52 vehicles. Eventually you can hire staff and open depots. Or you can save up 38,000 and buy [the Jet Bathtub](https://github.com/nearbycoder/deliver-or-die/blob/3c377783f8/content/rides.txt#L49).

<figure>
  <img src="/images/games/deliver-or-die-bath.webp" alt="The courier stands in a white bathtub skating across a wet road beside a cargo ship. Spray comes over the rim." width="1280" height="720" loading="lazy" />
  <figcaption>A lid. All I ask is a lid.</figcaption>
</figure>

You'll need a browser with WebGPU. There's support for touch and gamepads. [Deliver or Die by nearbycoder and contributors](https://github.com/nearbycoder/deliver-or-die) runs the [city in Blood and WebAssembly](https://github.com/nearbycoder/deliver-or-die/blob/3c377783f8/docs/architecture.md), with a TypeScript renderer and [Bloodshot](https://github.com/anomalyco/bloodshot) models. Code under MIT. [Pictures and trailer](https://github.com/nearbycoder/deliver-or-die/blob/3c377783f8/CREDITS.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), resized and compressed with captions added.
