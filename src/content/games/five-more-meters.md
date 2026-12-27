---
title: "Five More Meters"
summary: "Kit moves out at seven. His mom wants five more minutes. She's got a five-meter tape measure and the snooze button is 4.80 meters away."
role: "Creator"
genre: "Physics puzzle"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T09:20:51Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/five-more-meters/play/"
website: "https://nearbycoder.github.io/five-more-meters/"
githubLink: "https://github.com/nearbycoder/five-more-meters"
featured: false
accent: "amber"
draft: false
image: "/images/games/five-more-meters.webp"
imageAlt: "A hand in starry pajamas holds a tape measure on a striped pillow. The yellow tape arches over a mug toward the red button on a clock that reads 6:00."
imageCaption: "If you're going to put the alarm across the room so you have to get up, put the tape measure over there too."
demoVideos:
  - src: "/videos/games/five-more-meters-trailer.mp4"
    title: "Twenty centimeters to spare"
    caption: "Kit’s mom talks you across the bedroom in 48 seconds of gameplay. English captions include the mug, the brake and the alarm."
    captions: "/captions/five-more-meters.vtt"
    poster: "/images/games/five-more-meters-poster.webp"
    original: "https://nearbycoder.github.io/five-more-meters/media/trailer.mp4"
listen:
  src: "/audio/games/five-more-meters-2fcb44f3c1.mp3"
  caption: "Kit’s mom has a plan. Her voice is an original AI performance made with OpenAI Sound."
  transcript: "My son moves out at seven. So I’ve decided to stop time."
---

It's six in the morning. Kit moves out at seven.

His mom would like another five minutes. She knows exactly how far it is from her pillow to the snooze button. Four meters eighty. She's got five meters of tape.

So how come this is as far as it'll go?

<figure>
  <img src="/images/games/five-more-meters-short.webp" alt="The whole 5.00 m of tape is out. The hook hangs above the left edge of the clock, 0.10 m short of the snooze bar." width="1600" height="900" loading="lazy" />
  <figcaption>Five meters of tape. Four meters seventy of bedroom.</figcaption>
</figure>

## Look at the mug

Kit painted the swallow on it when he was eight. There's just enough room in the handle for the little metal hook on the end of the tape.

[Hold the left mouse button](https://nearbycoder.github.io/five-more-meters/play/) to feed the tape out. Move the mouse up slowly to clear the books. A quick flick sends a wave down the steel. Keep feeding with the hook stuck against the mug and look what happens to the numbers.

<div class="project-media-gallery">
  <figure><img src="/images/games/five-more-meters-nightstand.webp" alt="A smooth curve of yellow tape clears a stack of books, with 0.89 m out and 3.93 m to go." width="1600" height="900" loading="lazy" /><figcaption>89 centimeters out. 3.93 meters to go.</figcaption></figure>
  <figure><img src="/images/games/five-more-meters-crease.webp" alt="The hook is against the handle. A sharp white fold rises above the books and the counter reads 1.02 m out." width="1600" height="900" loading="lazy" /><figcaption>Another 13 centimeters out. Still 3.93 meters to go.</figcaption></figure>
</div>

When the steel starts ticking, hold the right button down **before** you lift your finger off the left one. That's the brake. Now you can work the hook loose. Let go of both and the whole thing comes zipping back.

Going through the handle works. The trouble is you can get all the way past the laundry before you find out what it cost.

<figure>
  <img src="/images/games/five-more-meters-laundry.webp" alt="The tape dips under a striped sock above a spinning fan. Its hook has caught the cuff of a blue checked shirt with a yellow swallow on the pocket." width="1600" height="900" loading="lazy" />
  <figcaption>Wait for the fan to lift the cuff. There's that bird again.</figcaption>
</figure>

## Where it went

Pause and pick **cm in bends**. Here's the bill for that first picture.

<figure>
  <img src="/images/games/five-more-meters-bends.webp" alt="The tape diagram shows 4.70 m of reach. Of the 30.1 cm spent on bends, 28 went into the nightstand, 1.7 into the laundry gap and 0.4 into the clock." width="1600" height="900" loading="lazy" />
  <figcaption>Of the <a href="/images/games/five-more-meters-bends.webp">30.1 centimeters in bends</a>, the nightstand used 28. We only had 20 to spare.</figcaption>
</figure>

The [Blood code that measures the tape](https://github.com/nearbycoder/five-more-meters/blob/516f953/game/beam.blood#L78-L112) walks across the room in steps of two and a half centimeters. It adds up the length of each little diagonal. At the mug, the tape also goes 15 centimeters **into the screen** and comes back out. From the pillow that part looks straight.

Leave all five meters out. Put the brake on and tilt the case way up for about a third of a second. There's a little pop as the loop slips free, and the hook sails right over the button. Keep the brake on and lower your hand.

The beeping stops.

**Keep holding.**

<figure>
  <img src="/images/games/five-more-meters-clock.webp" alt="The hook presses against the top of the red snooze button. A sliver of red is still visible underneath and the Snooze gauge is only partly full." width="1600" height="900" loading="lazy" />
  <figcaption>Touching the button buys a little silence. You want the click.</figcaption>
</figure>

On a keyboard, tilt with **W** and **S**, feed with **Space** and brake with **Shift**. **B** latches the brake if you're playing one-handed. On a phone, slide the dial with one thumb and tap **Brake** with the other. The next press of **Feed** releases it. On a controller, use the left stick, right trigger to feed and left trigger to brake.

If you're streaming, give chat one thing to listen for. Can you snooze the alarm without ringing the mug? It's easy to forget about the trip back. If you hear a clink, hit **Retry**. Reeling in won't clear it.

You can [ring the mug on the website](https://nearbycoder.github.io/five-more-meters/#bedroom) as much as you like.

Five More Meters was built with Codex. OpenAI ImageGen made the bedroom art. The [Blood](https://blood-lang.org/) simulation runs as WebAssembly, and Canvas 2D draws the moving tape down to the little marks on the steel. OpenAI Sound made the voice, music and effects, including two different ways to hit a mug.

[Five More Meters by nearbycoder](https://github.com/nearbycoder/five-more-meters) has MIT-licensed code. The original media is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The screenshots, poster and trailer are compressed for this page. [Full credits](https://github.com/nearbycoder/five-more-meters/blob/516f953/notes/CREDITS.md).
