---
title: "Veinshot"
summary: "Saint Vey has bottled the city's blood. You've got six rounds and a room full of mirrors. A gothic puzzle shooter you can play sitting down."
role: "Creator"
genre: "Puzzle shooter"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T02:04:28Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebGL2", "WebXR", "OpenXR", "C", "GitHub Pages"]
link: "https://nearbycoder.github.io/veinshot/play/"
website: "https://nearbycoder.github.io/veinshot/"
download: "https://github.com/nearbycoder/veinshot/releases/latest"
githubLink: "https://github.com/nearbycoder/veinshot"
featured: false
accent: "purple"
draft: false
image: "/images/games/veinshot.webp"
imageAlt: "A red gothic hall with two tilted mirrors, two blue shielded targets, a large red target in the middle, exploding casks and a wooden shutter. An ornate gun points in from the lower right."
imageCaption: "Everything in here is a target or a way to hit one."
demoVideos:
  - src: "/videos/games/veinshot-trailer.mp4"
    title: "The trailer"
    caption: "Thirty-seven seconds of ringing bells, dropped weights and banked shots. Music and no talking. English captions describe the sounds."
    captions: "/captions/veinshot.vtt"
    poster: "/images/games/veinshot-keeper.webp"
    original: "https://nearbycoder.github.io/veinshot/assets/trailer.mp4"
---

Saint Vey has bottled the city's blood. Six Keepers have the keys. You have six rounds and an excellent excuse to break some expensive machinery.

**Veinshot** is a shooting gallery where the gallery is the puzzle. You never have to take a step. You sit there, look at the room for a while, and then do something about it.

## Look first

[Start the campaign](https://nearbycoder.github.io/veinshot/play/?go=campaign). The first room has three red eyes in it. Shoot them. There's also a gold chalice hanging off to one side, and it'll cost you a fourth shot.

Nothing's after you until you fire. The clock and the enemies wait, so you can look as long as you like.

<div class="project-media-gallery">
  <figure><img src="/images/games/veinshot-first.webp" alt="A red hall with an open arch and a city of spires beyond it. Three round red targets hang in the arch, and a small gold chalice hangs on the right." width="1280" height="720" loading="lazy" /><figcaption>Room one. Three eyes and a temptation.</figcaption></figure>
  <figure><img src="/images/games/veinshot-weights.webp" alt="A blue hall with a locked black gate. Three gold bells below it are numbered 2, 1 and 3." width="1280" height="720" loading="lazy" /><figcaption>Ring them in order. They aren't in order.</figcaption></figure>
</div>

By the time you've cleared two districts, you're dropping weights, setting off casks, breaking glass and bouncing shots off mirrors into the back of somebody's shield. There are 36 rooms in six districts, and a Keeper waits at the end of each one.

<div class="project-media-gallery">
  <figure><img src="/images/games/veinshot-glass.webp" alt="Targets, a cask and a spiked mine marked with a pink cross hang behind a tall pane of glass in a violet hall." width="1280" height="720" loading="lazy" /><figcaption>The pink cross means don't.</figcaption></figure>
  <figure><img src="/images/games/veinshot-keeper.webp" alt="A Keeper with a silver mask and a large round blue core marked with a white drop faces the player, with casks and shielded targets at its sides and two mirrors in front." width="1280" height="720" loading="lazy" /><figcaption>A Keeper. Bring a mirror.</figcaption></figure>
</div>

There are eight guns. Choir fires seven pellets at once. Stitch goes through one thing and into the next. Afterlife fires your shot again a moment later, along the same line, so you aim it at where something's about to be.

The achievement for bouncing a shot off a mirror is called Return to sender.

## The mirrors are real mirrors

A shot that hits a mirror [bounces the way light does](https://github.com/nearbycoder/veinshot/blob/main/game/ballistics.blood#L16-L18). The mirrors are [placed so that a shot](https://github.com/nearbycoder/veinshot/blob/main/game/arena.blood#L193-L197) from your chair to the middle of the glass goes to the right spot. Hit the glass anywhere else and it goes wherever it ought to go.

There's a guide to help you line it up. It uses an old trick: [fold the target through the mirror](https://github.com/nearbycoder/veinshot/blob/main/game/ballistics.blood#L51-L64), as if it were standing behind the glass, and then aim straight at that. It works from wherever your hand is. It only ever shows you the answer, and never bends a shot to help.

## Someone's already finished it

A small change to the art can put a pillar in front of the only good angle. So [a pretend player](https://github.com/nearbycoder/veinshot/blob/main/game/simulation_tests.blood#L142-L149) sits in the same chair as you and plays every room. It can only point at things it can see.

It clears [all 36 rooms with the first gun](https://github.com/nearbycoder/veinshot/blob/main/game/simulation_tests.blood#L294-L300) and picks up every chalice on the way. Then it goes back for all 108 stars, using only what you'd have by then. If a room beats you, it isn't the room.

## Take a seat

[Play it in your browser](https://nearbycoder.github.io/veinshot/play/) on a computer or a phone. In a WebXR headset you get an **Enter VR** button too. Besides the campaign there's a timed arcade run, endless survival, and a daily set of five rooms that's the same for everybody.

<figure>
  <img src="/images/games/veinshot-headset.webp" alt="The view through an emulated headset. A long, ornate gun flashes and its red beam breaks a target in the middle of a gothic arch. One red target and a gold chalice are left, and a desk in front reads HP 5, Ammo 4, Left 1." width="1280" height="720" loading="lazy" />
  <figcaption>Two down, one to go. Leave the chalice. Or don't.</figcaption>
</figure>

I've tested the headset side with a simulated Quest 3, not a real one. The [release page](https://github.com/nearbycoder/veinshot/releases/latest) has a copy you can host yourself, and early headset apps for Quest and Android XR that are for developers for now.

It's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr).
