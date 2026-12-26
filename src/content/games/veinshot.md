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
image: "/images/games/veinshot-mirrors.webp"
imageAlt: "A violet gothic hall with two tilted blue mirrors. A thin blue line with an arrow runs from the left mirror to a shielded blue target on the far side, and a red target hangs below."
imageCaption: "The line is a suggestion. You still have to hit it."
demoVideos:
  - src: "/videos/games/veinshot-trailer-2.mp4"
    title: "The trailer"
    caption: "Forty-one seconds of ringing bells, dropped weights and banked shots. Music and no talking. English captions describe the sounds."
    captions: "/captions/veinshot-2.vtt"
    poster: "/images/games/veinshot-static.webp"
    original: "https://nearbycoder.github.io/veinshot/assets/trailer.mp4"
listen:
  src: "/audio/games/veinshot-398a291ffe.mp3"
  caption: "A spotter talks you through one mirror shot. The two ricochets go across from one ear to the other."
  transcript: "Bank it off the mirror. Clean bank. Chamber clear."
---

Saint Vey has bottled the city's blood. Six Keepers have the keys. You have six rounds and an excellent excuse to break some expensive machinery.

**Veinshot** is a shooting gallery where the gallery is the puzzle. You never have to take a step. You sit there, look at the room for a while, and then do something about it.

## Look first

[Start the campaign](https://nearbycoder.github.io/veinshot/play/?go=campaign). The first room has three red eyes in it. Shoot them. There's also a gold chalice hanging off to one side, and it'll cost you a fourth shot.

Nothing's after you until you fire. The clock and the enemies wait, so you can look as long as you like.

<div class="project-media-gallery">
  <figure><img src="/images/games/veinshot-eyes.webp" alt="A red gothic hall open to a city of spires under a red moon. Three round red targets hang in the arch, and a small gold chalice hangs on the right." width="1280" height="720" loading="lazy" /><figcaption>Room one. Three eyes and a temptation.</figcaption></figure>
  <figure><img src="/images/games/veinshot-bells.webp" alt="A blue hall with a locked black shutter. Three gold bells below it are numbered 2, 1 and 3." width="1280" height="720" loading="lazy" /><figcaption>Ring them in order. They aren't in order.</figcaption></figure>
</div>

By the time you've cleared two districts, you're dropping weights, setting off casks, breaking glass and bouncing shots off mirrors into the back of somebody's shield. Some of them shoot back, and you can shoot their shots. Later on there are prisms, which split yours. There are 36 rooms in six districts, and a Keeper waits at the end of each one. Every room also has a dare, for when clearing it isn't enough.

<div class="project-media-gallery">
  <figure><img src="/images/games/veinshot-casks.webp" alt="Four red targets hang over a row of explosive casks in a red hall, with a spiked mine marked with a pink cross in the middle." width="1280" height="720" loading="lazy" /><figcaption>The pink cross means don't.</figcaption></figure>
  <figure><img src="/images/games/veinshot-static.webp" alt="A Keeper with a white porcelain face and a large blue core hangs in a teal hall. Three orange bolts are flying out from it between red targets and two pink crosses." width="1280" height="720" loading="lazy" /><figcaption>Mother Static. The orange ones are for you.</figcaption></figure>
</div>

There are eight guns. Choir fires seven pellets at once. Stitch goes through one thing and into the next. Afterlife fires your shot again a moment later, along the same line, so you aim it at where something's about to be.

The achievement for bouncing a shot off a mirror is called Return to sender.

## The mirrors are real mirrors

A shot that hits a mirror [bounces the way light does](https://github.com/nearbycoder/veinshot/blob/4d2c8d4/game/ballistics.blood#L16-L18). The mirrors are [placed so that a shot](https://github.com/nearbycoder/veinshot/blob/4d2c8d4/game/arena.blood#L214-L218) from your chair to the middle of the glass goes to the right spot. Hit the glass anywhere else and it goes wherever it ought to go.

There's a guide to help you line it up. It uses an old trick: [fold the target through the mirror](https://github.com/nearbycoder/veinshot/blob/4d2c8d4/game/ballistics.blood#L62-L75), as if it were standing behind the glass, and then aim straight at that. It works from wherever your hand is. It only ever shows you the answer, and never bends a shot to help.

## Someone's already finished it

A small change to the art can put a pillar in front of the only good angle. So [a pretend player](https://github.com/nearbycoder/veinshot/blob/4d2c8d4/game/simulation_tests.blood#L142-L151) sits in the same chair as you and plays every room. It can only point at things it can see.

It clears [all 36 rooms with the first gun](https://github.com/nearbycoder/veinshot/blob/4d2c8d4/game/simulation_tests.blood#L302-L308) and picks up every chalice on the way. Then it goes back for all 108 stars, using only what you'd have by then. If a room beats you, it isn't the room.

## Take a seat

[Play it in your browser](https://nearbycoder.github.io/veinshot/play/) on a computer or a phone. In a WebXR headset you get an **Enter VR** button too. Besides the campaign there's a timed arcade run, endless survival, and a daily set of five rooms that's the same for everybody.

In there you load the gun yourself. There's a bowl of charges on the rail in front of you. Pick one up with your free hand and touch it to the gun. It's more satisfying than a button, and quicker too, unless you fumble it. You'll fumble it at the worst possible moment.

<figure>
  <img src="/images/games/veinshot-load.webp" alt="The view through an emulated headset. A gauntlet lifts a red charge toward an open revolver over a rail with a bowl of charges and a rack of guns. A sign reads Touch the charge to the gun." width="1280" height="720" loading="lazy" />
  <figcaption>Everything in the background is waiting politely.</figcaption>
</figure>

The rooms with mirrors get their own music, and there's a spotter who tells you when a bank shot was a good one. Both were made with AI tools, and you can turn either of them off.

I've tested the headset side with a simulated Quest 3, not a real one. The [release page](https://github.com/nearbycoder/veinshot/releases/latest) has a copy you can host yourself, and early headset apps for Quest and Android XR that are for developers. They're all older than the version in your browser and don't have the hand loading, the dares or the way it looks now. Play the browser one.

It's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr).
