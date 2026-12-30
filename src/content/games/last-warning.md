---
title: "Last Warning"
summary: "There's a velvet rope, a dress code and a room full of people who'd like you to leave. Vale brought a pistol. When it's empty, you can throw that too."
role: "Creator"
genre: "Top-down action"
platforms: ["Web"]
engine: "Blood and WebGPU"
createdAt: "2026-12-29T18:28:59Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGPU", "Bloodshot", "JavaScript", "WGSL", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/last-warning/play/"
website: "https://nearbycoder.github.io/last-warning/"
githubLink: "https://github.com/nearbycoder/last-warning"
featured: false
accent: "rose"
draft: false
image: "/images/games/last-warning.webp"
imageAlt: "White-haired Vale kicks out over a fallen gunman in a mirrored nightclub. A chandelier hangs over the dance floor and thin red lines cross the room at waist height."
imageCaption: "The Maître cleared the floor for you."
demoVideos:
  - src: "/videos/games/last-warning-trailer.mp4"
    title: "One night at the Velvet Room"
    caption: "A 31-second trailer cut from replays, with music, gunfire, bright flashes and close-up fights. The game normally looks down from above."
    captions: "/captions/last-warning.vtt"
    poster: "/images/games/last-warning-poster.webp"
    original: "https://nearbycoder.github.io/last-warning/media/trailer.mp4"
---

[Walk up to the Velvet Room](https://nearbycoder.github.io/last-warning/play/) and try the left mouse button. Vale fires. Keep it down and, when the gun runs dry, Vale puts in another magazine. Keep going until there aren't any more magazines.

Now let go and click once.

[Vale throws the gun.](https://github.com/nearbycoder/last-warning/blob/9ce11c8c3b/game/movement/vale.blood#L297-L319)

<figure>
  <img src="/images/games/last-warning-floor.webp" alt="The overhead view of the club. Vale stands inside a white circle on the edge of a glass dance floor. Red lines from several directions converge on the circle." width="1400" height="788" loading="lazy" />
  <figcaption>Most of the evening is spent trying to be somewhere else when those lines go off.</figcaption>
</figure>

## The same button again

Right-click on the way past somebody and you can give them a clout with the butt of the gun. Right-click while sliding and you take their legs out. Do it in the air just after a vault and you lead with a knee.

There's a little list of [what takes precedence](https://github.com/nearbycoder/last-warning/blob/9ce11c8c3b/game/combat/strikes.blood#L64-L85). If someone's already winding up to hit you, countering them comes first. Then there's anybody standing about in a daze. After that Vale can get on with whatever it was you had planned.

<div class="project-media-gallery">
<figure>
  <img src="/images/games/last-warning-grab.webp" alt="Vale and a guard face each other at arm's length on the blue edge of the dance floor." width="900" height="750" loading="lazy" />
  <figcaption>Close enough.</figcaption>
</figure>
<figure>
  <img src="/images/games/last-warning-slide.webp" alt="Vale slides on one knee towards an armoured guard in front of the illuminated bar." width="900" height="750" loading="lazy" />
  <figcaption>A bit lower.</figcaption>
</figure>
<figure>
  <img src="/images/games/last-warning-reel.webp" alt="The guard reels back. Vale is down low on the left beside a marble column." width="900" height="750" loading="lazy" />
  <figcaption>Mind the furniture.</figcaption>
</figure>
</div>

## The club has a very short memory

The scorekeeper can remember [the last six things you did](https://github.com/nearbycoder/last-warning/blob/9ce11c8c3b/game/combat/flow.blood#L70-L85). Give it a finisher it hasn't seen lately and you get full credit. Give it another straight away and it's worth about 43%. A third gets 28%. That's before [the multiplier for your rank](https://github.com/nearbycoder/last-warning/blob/9ce11c8c3b/game/combat/flow.blood#L89-L104).

Put six other moves between them and the same finisher looks terribly clever again. Accuracy only counts for [a tenth of the final grade](https://github.com/nearbycoder/last-warning/blob/9ce11c8c3b/game/combat/flow.blood#L150-L160). There's an excellent case for throwing the gun.

<figure>
  <img src="/images/games/last-warning-before.webp" alt="An empty chequered floor ringed with blue glass, four polished columns, a mirror ball and red seats along the walls." width="1600" height="902" loading="lazy" />
  <figcaption>Before the guests arrive.</figcaption>
</figure>
<figure>
  <img src="/images/games/last-warning-after.webp" alt="The same room from the same corner. The column nearest the camera has gone, the floor is littered with debris and a red sight line stretches across the tiles." width="1600" height="902" loading="lazy" />
  <figcaption>After. That column was in the way.</figcaption>
</figure>

## See it from the bar

You play from above. Afterwards the Director lets you come down to eye level, move a camera round the room and record a clip.

What's saved is [a starting number and the buttons you pressed](https://github.com/nearbycoder/last-warning/blob/9ce11c8c3b/docs/architecture.md#L13-L30). The game has to do the fight over again for the camera. Once, just listening to the sound effects could change the result. There's now [a test](https://github.com/nearbycoder/last-warning/blob/9ce11c8c3b/tools/replay-check.mjs) that runs a fight twice, once with everything going and once without, and checks that everybody ends up in the same trouble.

## Getting in

This is [one complete encounter](https://github.com/nearbycoder/last-warning/blob/9ce11c8c3b/ROADMAP.md), from the street through the foyer, three waves on the floor and a personal visit from the Maître. There's also a daily contract, an endless mode and a sandbox.

You need WebGPU. **W A S D** moves, **Shift** slides, **Space** dodges and **F** takes something off somebody or throws it. Hold **Q** to slow things down. There's controller support and you can turn down the blood, flashes and shake in Settings.

[Last Warning](https://github.com/nearbycoder/last-warning) runs the fight, animation and sound in Blood compiled to WebAssembly. [Bloodshot](https://github.com/anomalyco/bloodshot) makes the models. The code is MIT licensed. The pictures and film are by the Last Warning authors, 2026, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). They've been resized and compressed for this page, with English captions added.
