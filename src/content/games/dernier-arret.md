---
title: "Dernier Arrêt"
summary: "The last train has gone and something stayed on the platform. A zombie shooter in an abandoned Paris métro station, running in a browser tab."
role: "Creator"
genre: "First-person survival shooter"
platforms: ["Web"]
engine: "Custom WebGPU"
createdAt: "2026-12-22T23:39:11Z"
year: "2026"
stack: ["Blood", "TypeScript", "WebAssembly", "WebGPU", "Blender", "Python", "GitHub Pages"]
link: "https://nearbycoder.github.io/dernier-arret/play.html"
website: "https://nearbycoder.github.io/dernier-arret/"
githubLink: "https://github.com/nearbycoder/dernier-arret"
featured: false
accent: "blue"
draft: false
image: "/images/games/dernier-arret.webp"
imageAlt: "First-person view of a rifle pointed at zombies on burning métro tracks. A blue station sign reads Station 8, Fontaine-Rouge, delay undetermined. A ticket for a triple kill gives 500 points."
imageCaption: "Delay undetermined."
demoVideos:
  - src: "/videos/games/dernier-arret-fight.mp4"
    title: "On the platforms"
    caption: "Thirteen seconds filmed in the game on Ultra. No sound. It has blood, dismemberment and rapid flashes from gunfire."
    poster: "/images/games/dernier-arret-corridor.webp"
    original: "https://nearbycoder.github.io/dernier-arret/"
---

You've missed the last train. So has everybody else, and they've been down here longer than you.

**Dernier Arrêt** means "last stop." It's a zombie shooter in Croix-Noire, a closed station on Line 0 of the Paris métro. Neither one exists, so nobody can complain about the hole I put in the roof.

This one has blood, dismemberment and jump scares in it.

## Next stop, more of them

[Go down the stairs](https://nearbycoder.github.io/dernier-arret/play.html). Every wave is a stop on the line. Clear the platform and you travel on. Every fifth stop is an interchange, where something bigger gets off.

<div class="project-media-gallery">
  <figure><img src="/images/games/dernier-arret-train.webp" alt="Zombies in work clothes walk along the tracks and platform in front of a stopped train. A wheelchair and covered beds stand on the right." width="1280" height="720" loading="lazy" /><figcaption>The train is also not going anywhere.</figcaption></figure>
  <figure><img src="/images/games/dernier-arret-corridor.webp" alt="Four zombies in a tiled corridor under red emergency lamps, lit by the player's torch." width="1360" height="765" loading="lazy" /><figcaption>Correspondance.</figcaption></figure>
</div>

Kills chain into a combo that multiplies everything, up to 25 times. Headshots, melee and mixing it up build it faster. Getting hurt drops it a step, and standing around ends it. For the clever ones you get a punched ticket, because it's still public transport.

The station is all one place. There are platforms, tracks, a gutted train and a field hospital, and they come in through all of it. Wear headphones and you can hear where from.

<figure>
  <img src="/images/games/dernier-arret-collapse.webp" alt="Daylight falls through a hole in the station's vaulted roof onto rubble as zombies approach along the platform." width="1360" height="765" loading="lazy" />
  <figcaption>The hole in the roof.</figcaption>
</figure>

## I built it twice

There's no Three.js and no Unity here. The renderer, physics, animation and sound were written for this one station.

The first version was in TypeScript, and it was finished. Then I moved the whole game to [Blood](https://blood-lang.org/), a new programming language somebody else made.

The rule for the move was that [the TypeScript is the specification](https://github.com/nearbycoder/dernier-arret/blob/main/blood/PORTING.md). It had to look, sound and play the same, with no redesigning on the way and no quiet improvements. So the old game stayed, and [the tests run both](https://github.com/nearbycoder/dernier-arret/tree/main/blood/parity). They ask the two versions the same questions and compare the numbers, the sounds and the pictures. The [physics test](https://github.com/nearbycoder/dernier-arret/blob/main/blood/parity/physics/run.mjs) fires 20,000 rays through the real level in both and complains about any that disagree.

Even the dice match. Both versions draw their random numbers in the same order, so one seed gives you the same run twice.

<figure>
  <img src="/images/games/dernier-arret-fire.webp" alt="A fire burns in the mouth of a tunnel. On the left is a tiled field hospital with a covered bed, and zombies come around the pillar between them." width="1360" height="765" loading="lazy" />
  <figcaption>The hospital on the left, the fire on the right. Mind the gap.</figcaption>
</figure>

## Before you board

[Play it in your browser](https://nearbycoder.github.io/dernier-arret/play.html), as long as that browser is a current Chrome or Edge on a computer with a mouse. Gamepads work too. Phones and tablets don't.

It's a big one. The first visit downloads about 510 MB, and you want a fairly recent graphics card with around 2 GB of free video memory. On a slower machine the game lowers its own quality, and your browser keeps the files for next time.

Many of the models, textures, sounds and fonts come from other people under open licenses, and [every one of them is credited](https://github.com/nearbycoder/dernier-arret/blob/main/ASSETS-LICENSE.md). The station itself, its posters and the music were made for the game. The line and every brand on the walls are made up, and the game isn't connected to any transport company.
