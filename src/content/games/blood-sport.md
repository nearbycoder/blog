---
title: "Blood Sport"
summary: "A boxing match fought with liquid. You're a heart with a hose, there are fifteen rounds, and everything wet pushes, burns, freezes or refills you."
role: "Creator"
genre: "Arena shooter"
platforms: ["Web"]
engine: "Custom WebGL2"
createdAt: "2026-12-22T22:56:52Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGL2", "JavaScript", "GitHub Pages"]
link: "https://nearbycoder.github.io/blood-sport/play/"
website: "https://nearbycoder.github.io/blood-sport/"
githubLink: "https://github.com/nearbycoder/blood-sport"
featured: false
accent: "red"
draft: false
image: "/images/games/blood-sport.webp"
imageAlt: "A boxing ring seen from above. The right half is flooded with glossy red blood, fire burns in the top corner, and teeth and small red foes are scattered over the pale canvas on the left."
imageCaption: "Round seven. The canvas used to be clean."
demoVideos:
  - src: "/videos/games/blood-sport-fight.mp4"
    title: "Twelve seconds in the ring"
    caption: "Fire, a blood rush and a lot of acid. There's no sound in this clip, but there is in the game."
    poster: "/images/games/blood-sport.webp"
    original: "https://nearbycoder.github.io/blood-sport/"
---

You are a heart. You have a hose. There are fifteen rounds.

**Blood Sport** is a boxing match where nobody throws a glove. You spray your own blood at whatever's walking toward you and try to have some left at the end.

## Drink the canvas

[Get in the ring](https://nearbycoder.github.io/blood-sport/play/). Move with **WASD** and hold the mouse button to spray. **Space** dashes, **E** is a body blow, and **Q** is a blood rush once you've filled the meter.

Spraying empties you. To fill back up, stop and stand in the puddle you just made. It's disgusting, and it's also the whole game: the mess you leave is where you'll be refueling in ten seconds, so be careful where you leave it.

Some of the other side know this too. A Leech drinks the canvas and swells up. A Scab has crusted over, so you slam it into something or melt it. Every fifth round has a main event, and after the third one you defend the title until you don't.

## Pick your poison

Win a round and you choose one of three cards. There are 23 upgrades, and most of them do something to the liquid.

<figure>
  <img src="/images/games/blood-sport-pick.webp" alt="A screen reads Round 1 is yours, pick one. Three cards show a flame called Boiling Point, a green skull called Bad Blood and a lightning bolt called Live Wire." width="1360" height="850" loading="lazy" />
  <figcaption>There are no healthy options.</figcaption>
</figure>

<div class="project-media-gallery">
  <figure><img src="/images/games/blood-sport-fire.webp" alt="A jet of yellow fire crosses a pool of blood and sets several foes alight." width="960" height="640" loading="lazy" /><figcaption>Fire.</figcaption></figure>
  <figure><img src="/images/games/blood-sport-frost.webp" alt="A pale blue stream spreads ice across the ring and leaves bare patches of canvas." width="960" height="640" loading="lazy" /><figcaption>Frost.</figcaption></figure>
</div>
<div class="project-media-gallery">
  <figure><img src="/images/games/blood-sport-acid.webp" alt="Thick yellow-green acid swirls over most of the ring from a small heart in the corner." width="960" height="640" loading="lazy" /><figcaption>Acid.</figcaption></figure>
  <figure><img src="/images/games/blood-sport-volt.webp" alt="White and purple lightning jumps along a streak of blood between glowing foes." width="960" height="640" loading="lazy" /><figcaption>Lightning, which prefers its customers wet.</figcaption></figure>
</div>

Five fighters are on the card, and each of the other four starts with a trick of their own. Training between bouts is permanent, and it's paid for in teeth. You'll find plenty of those lying around.

## The liquid isn't a picture of a liquid

There's one simulation, and [everything in the game reads and writes it](https://github.com/nearbycoder/blood-sport/blob/main/engine/fluid.blood#L1-L6). The fluid you see is the same fluid that shoves, burns, freezes and refills you.

So nothing in the ring needs a special rule for being sprayed. Each body [feels the liquid under it](https://github.com/nearbycoder/blood-sport/blob/main/engine/fluid.blood#L546-L568) at its center and at four points near its rim, and gets pushed whichever way the wet ones are flowing. If a jet only clips an edge, it still counts.

The trickiest part deals with explosions. A blast makes room by adding volume, and the easy mistake is that it adds blood too. So wherever volume appears, [what was already there is spread thinner](https://github.com/nearbycoder/blood-sport/blob/main/engine/fluid.blood#L242-L262). That's why a blast leaves a clean patch behind it.

The engine is written in [Blood](https://blood-lang.org/), a young programming language somebody else made, and compiled to one 99 KB file.

## Get in

[Play it in your browser](https://nearbycoder.github.io/blood-sport/play/). It works with a keyboard and mouse, a gamepad or two thumbs on a touchscreen, and you need WebGL 2. There's also an open gym with every liquid and every move, where nobody hits back.
