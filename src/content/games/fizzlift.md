---
title: "Fizzlift"
summary: "Run a soda factory in the sky. Catch runaway fruit monsters, mix flavors and get the crates out the door before the last call of each shift."
role: "Creator"
genre: "First-person factory action"
platforms: ["Windows", "macOS", "Linux", "Android", "Web"]
engine: "Unity 6"
createdAt: "2026-12-12T08:23:27Z"
year: "2026"
stack: ["Unity 6", "C#", "Blender", "Python", "WebGL2", "FFmpeg", "GitHub Pages"]
link: "https://nearbycoder.github.io/fizzlift/play/"
download: "https://github.com/nearbycoder/fizzlift/releases/latest"
website: "https://nearbycoder.github.io/fizzlift/"
githubLink: "https://github.com/nearbycoder/fizzlift"
featured: false
accent: "amber"
draft: false
image: "/images/games/fizzlift.webp"
imageAlt: "A one-eyed pink dragon fruit, an orange monster with a crown of peel and their crew charge out of numbered freight bays."
imageCaption: "Big Zest and the incoming shipment."
demoVideos:
  - src: "https://nearbycoder.github.io/fizzlift/art/hunt.mp4"
    title: "A shift on the factory floor"
    caption: "A 36-second trip from the arrivals bay to the presses and Dispatch. The recording and the 1.4.0 game are silent."
    poster: "/images/games/fizzlift.webp"
---

The first bottle of soda is a small logistical problem. You have to catch the fruit, get it into the rollers, run around to the other side of the machine, collect the crate and take it to Dispatch. In the time you've spent doing that, a whole new shipment has come in. It has legs.

## Eighty seconds of daylight

[Start a shift at Tangerine Pier](https://nearbycoder.github.io/fizzlift/play/). Move with WASD, hold Shift to sprint and use F to hit a monster. Hold E to pick it up. Walk it into the striped rollers or toss it with Q. With tips on, a star on the landing marker tells you when your throw will go in.

You have 80 seconds on the first day. The arrivals stop at night, but there's a 12-second last call. Grab the crate and run.

<figure>
  <img src="/images/games/fizzlift-report.webp" alt="The third shift report from Tangerine Pier shows 13 monsters down, 13 bottles sold, a best chain of three and $48 earned." width="1440" height="900" loading="lazy" />
  <figcaption>The end of shift three. Two more bottles would have finished the shipping order.</figcaption>
</figure>

## Where's the holdup?

When there's a queue at the press, faster rollers help. When the floor is full of crates, the freight belt starts to look a lot more interesting. Its third upgrade takes them straight to Dispatch. Alternate two flavors at the same press to make a blend worth twice as much.

<figure>
  <img src="/images/games/fizzlift-floor.webp" alt="A view from the high gallery across three production lines, the arrivals bays and the glowing Dispatch sign. A crowd of fruit monsters fills the near corner." width="1440" height="900" loading="lazy" />
  <figcaption>Three presses later. The gallery gives you a good look at where things are piling up.</figcaption>
</figure>

There are six stops between Tangerine Pier and Solar Summit, counting both ends. Each stop has a crew, three aces and a boss. Meet the local goals and beat the boss to earn a crown. All six crowns light the festival.

<div class="project-media-gallery">
  <figure><img src="/images/games/fizzlift-route.webp" alt="The Sky Route lists six stops with Bluebell Bluffs selected and Admiral Blue on its postcard." width="1440" height="900" loading="lazy" /><figcaption>Stop three, Bluebell Bluffs.</figcaption></figure>
  <figure><img src="/images/games/fizzlift-guide.webp" alt="The field guide shows a red, spiky, one-eyed Pitaya model against a dusk landscape." width="1440" height="900" loading="lazy" /><figcaption>Sunburst, one of the Pitaya forms. Drag to turn it.</figcaption></figure>
</div>

## Testing the night shift

Fizzlift is a Unity game with a [Blender library](https://github.com/nearbycoder/fizzlift/tree/main/Art) for the factory, machinery and fruit. A scripted player can run the factory without drawing it. For [the 1.4 playtest](https://github.com/nearbycoder/fizzlift/blob/main/PLAYTEST.md), 43 of those campaigns shipped 2,215,197 bottles between them. All made it to the festival. The median was 27 shifts.

That gives me a way to see if a new creature or a price change leaves a route impossible to finish. It can't tell me whether you'll risk one last throw with two seconds left.

These are captures from the game. [Downloads for desktop and Android](https://github.com/nearbycoder/fizzlift/releases/latest) are available alongside the browser version.
