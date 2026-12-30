---
title: "SUNSKIM"
summary: "Somebody put solar panels all the way round a moon. Then it got dusty. You've got a broom and a very good view of the neighbours."
role: "Creator"
genre: "Moon restoration"
platforms: ["Web", "Windows", "macOS", "Linux", "Android", "iOS"]
engine: "Three.js, WebGL 2 and Unreal Engine 5.9"
createdAt: "2026-12-29T00:59:25Z"
year: "2026"
stack: ["Three.js", "WebGL 2", "JavaScript", "Unreal Engine", "C++", "Bloodshot", "WebRTC", "GitHub Pages"]
link: "https://nearbycoder.github.io/sunskim/play/"
download: "https://nearbycoder.github.io/sunskim/#download"
website: "https://nearbycoder.github.io/sunskim/"
githubLink: "https://github.com/nearbycoder/sunskim"
featured: false
accent: "sky"
draft: false
image: "/images/games/sunskim.webp"
imageAlt: "A black and white rover with three spinning brushes reveals a strip of blue glass under pink dust. A huge ringed planet hangs over the ridge."
imageCaption: "Strata. A marked improvement on the broom."
demoVideos:
  - src: "/videos/games/sunskim-trailer.mp4"
    title: "The first shift on Vesper"
    caption: "Forty seconds of Windows gameplay, from the Whisk broom to the Plasma array. Music, sound effects and English captions."
    captions: "/captions/sunskim.vtt"
    poster: "/images/games/sunskim-poster.webp"
    original: "https://nearbycoder.github.io/sunskim/assets/sunskim-trailer.mp4"
---

[Take a few steps away from the depot](https://nearbycoder.github.io/sunskim/play/) and hold the left mouse button down. There's a line of blue under your boots. Turn round and have a look at it.

Every one of those little squares is a solar panel. They're under the dust all the way round Vesper.

<figure>
  <img src="/images/games/sunskim-trail.webp" alt="Seen from high above, a small rover leaves a winding trail of blue rectangles over a pink hillside." width="1600" height="900" loading="lazy" />
  <figcaption>You can tell where you changed your mind.</figcaption>
</figure>

## The trip back

The first tank holds 6,200. Press **H** for a lift home, **E** to send the dust up by courier, then **H** again. The shuttle puts you back where you left off. Your first load will pay for [three adjustments in the workshop](https://github.com/nearbycoder/sunskim/blob/ac649716f1/README.md#L27-L33). I'd put one into the tank.

<figure>
  <img src="/images/games/sunskim-relay.webp" alt="An astronaut stands in the dust outside Relay 01. A courier waits by the launch pad beneath a ringed planet." width="1600" height="900" loading="lazy" />
  <figcaption>There's an awful lot of sky for a cleaning job.</figcaption>
</figure>

Eventually you'll come across the other way of getting a tankful home. Find a patch of clean glass 15 to 45 metres from the depot, put down a conveyor with **G** and tip the dust into the hopper. You get paid when it arrives. You can be halfway up the next hill by then.

<figure>
  <img src="/images/games/sunskim-belt.webp" alt="An astronaut stands next to a large orange-rimmed hopper. A conveyor winds back across the plain to the depot." width="1600" height="900" loading="lazy" />
  <figcaption>A good place to empty your pockets.</figcaption>
</figure>

## Is it worth building the belt?

I sent [the same scripted pilot](https://github.com/nearbycoder/sunskim/blob/ac649716f1/Web/simulation/pilot.js#L8-L30) round the moon four times with the same starting seed. I changed [what it was allowed to take out of the garage](https://github.com/nearbycoder/sunskim/blob/ac649716f1/Web/simulation/pilot.js#L99-L106) and whether it would put down conveyors.

| Kit | Shipments | Time on the game clock |
| --- | ---: | ---: |
| Hand tools | 294 | 9 h 33 min |
| Wheeled vehicles when available | 238 | 9 h 30 min |
| Anything in the garage | 253 | 9 h 26 min |
| Anything, plus freight lines | 254 | 9 h 21 min |

That last pilot laid 54 belts and put 55 loads on them. All four finished with every one of the 2,304 tuning ranks. Those times are simulated. The reason they're so close is [the filter](https://github.com/nearbycoder/sunskim/blob/ac649716f1/Campaign/rules.js#L4-L22). Everything you drive shares it. Even running flat out, it takes at least seven minutes to process each of the 72 grades.

<figure>
  <img src="/images/games/sunskim-aurora.webp" alt="A suited pilot looks across a rise at Aurora, a low silver craft with four rotors. The rings of the planet seem to touch its wings." width="1600" height="900" loading="lazy" />
  <figcaption>I know which one I'd take for the view.</figcaption>
</figure>

## Two ways to build a moon

[Play in a browser](https://nearbycoder.github.io/sunskim/play/) with **W A S D** and a mouse, a controller or touch. Right click to keep sweeping. **Q** opens the workshop. The [field guide](https://nearbycoder.github.io/sunskim/guide/) can read a copy of your save and suggest where to go next.

[Get the current editions](https://nearbycoder.github.io/sunskim/#download). The web game and portable versions for Windows, Mac, Linux and Android use Three.js and WebGL 2. On iPhone or iPad use Safari or [sign the separate IPA yourself](https://github.com/nearbycoder/sunskim/blob/ac649716f1/Platforms/Apple/README.md). Windows also has an Unreal Engine 5.9 edition with its own terrain and saves.

Up to sixteen people can [share a local shift](https://github.com/nearbycoder/sunskim/blob/ac649716f1/README.md#L66-L71) in matching browser versions or matching Unreal versions. The portable apps are solo.

[SUNSKIM by nearbycoder](https://github.com/nearbycoder/sunskim). The two engines share [an equipment catalogue](https://github.com/nearbycoder/sunskim/blob/ac649716f1/Campaign/catalog.js) and [Bloodshot](https://github.com/anomalyco/bloodshot) art. Pictures and [gameplay](https://github.com/nearbycoder/sunskim/blob/ac649716f1/Record.ps1) resized and compressed, captions added.
