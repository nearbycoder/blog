---
title: "Be Kind, Rewind"
summary: "Run a video store in 1998. Find the movie the customer half remembers, fix the tape the last one chewed up and rewind it, because nobody else is going to."
role: "Creator"
genre: "Shop simulation"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T04:13:22Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebXR", "WebGL2", "JavaScript", "Node.js", "GitHub Pages"]
link: "https://nearbycoder.github.io/rewind-vr/play.html"
website: "https://nearbycoder.github.io/rewind-vr/"
githubLink: "https://github.com/nearbycoder/rewind-vr"
featured: false
accent: "blue"
draft: false
image: "/images/games/rewind-vr-first-try.webp"
imageAlt: "A smiling customer with a curly bun and gold hoops at a video store counter. A gloved hand holds up a green case called My Dad Is a Robot, and the register shows $2.99."
imageCaption: "The one where a little girl takes her father apart. It's a family movie."
demoVideos:
  - src: "/videos/games/rewind-vr-trailer-2.mp4"
    title: "Friday night, 1998"
    caption: "Forty-one seconds at the counter, in the aisles and on the arcade machine, played in an emulated headset. Shop sounds and no talking."
    poster: "/images/games/rewind-vr-new-releases.webp"
    original: "https://nearbycoder.github.io/rewind-vr/trailer.mp4"
listen:
  src: "/audio/games/be-kind-rewind-da0abebd37.mp3"
  caption: "Eva trains the new hire. A case scans, a tape winds back and slows to a stop, and the lid snaps shut."
  transcript: "Welcome to nights. The coffee’s from Tuesday. Rewind that one. They’ve seen the ending. Back on the shelf. Beautiful."
---

It's Friday night, it's raining and somebody at the counter wants the movie where "the big lizard knows which level they left the car on."

That's *Jurassic Parking*. It's under Adventure.

**Be Kind, Rewind** puts you behind the counter of a neighborhood video store. You find the movie, scan the case, sell them a snack and take in whatever they brought back. It works on a computer, on a phone or in a headset.

## Now showing

The catalog has 384 movies and games, and none of them are real. Each one has a cover, a plot, a cast, a thing a customer half remembers about it and a note from the staff. *Remote Control Weather* is about an exiled weatherman with a remote that changes the sky. In *Mummy's Last Roll* your bandages unwind as you run.

<figure>
  <img src="/images/games/rewind-vr-new-releases.webp" alt="A gloved hand reaches for a case on a wall of colorful movie covers under a yellow New Releases sign, with a dinosaur head sticking out of the corner." width="1280" height="720" loading="lazy" />
  <figcaption>Judge them by the covers. That's what the covers are for.</figcaption>
</figure>

Customers can tell you what happens, who was in it, what color it was or which section it's in. Pick the wrong one three times and they leave.

The regulars keep coming back. Bea needs something the twins will sit still for, and over a few Fridays you'll hear how the twins are getting on. Each of the twelve has a story like that, and gives you something for the shelf behind you.

## Open late

There are eleven modes. **Career** starts in 1998, and each shift is one Friday out of a year. DVDs show up. Then movies come in the mail. If you make it to 2012, you did better than most video stores.

**Friday Night Rush** is three minutes and a very long line. **ASMR** has no customers at all, just rain and a pile of tapes to put away. **Analog Nightmare** is the scary one, with three tapes that have no catalog number. The lights go out in that one, and the shop isn't always as empty as it should be.

<div class="project-media-gallery">
  <figure><img src="/images/games/rewind-vr-marlow.webp" alt="A stranger in a wide purple hat and a high collar holds a sealed letter at the counter. Marlow says: I dropped this off tomorrow. Can you check the last five seconds?" width="1360" height="765" loading="lazy" /><figcaption>The late fee is going to be complicated.</figcaption></figure>
  <figure><img src="/images/games/rewind-vr-free-play.webp" alt="Two gloved hands work the joystick and buttons of an arcade cabinet beside a gumball machine. On the screen a shopping cart crosses a mall seen from above." width="1280" height="720" loading="lazy" /><figcaption>Grand Theft Shopping Cart. You can rent it, or play it next to the gumballs.</figcaption></figure>
</div>

The arcade cabinets work too. There are four games on them, and a round lasts up to a minute.

## Denny does not rewind

There are twelve regulars, and one of them is Denny. He'll look you in the eye and say, "I'll rewind this one. You have my word. Again."

He won't. When a tape comes back, the game rolls a die to see if it's been rewound, and about one time in four it has. [Denny skips the die](https://github.com/nearbycoder/rewind-vr/blob/05887cd/game/regulars-sim.blood#L61-L64). When he hands you a tape, it always needs rewinding and it's always broken. He does have a reason. It takes him a couple of visits to tell you, and then you'll feel bad about the fees.

<figure>
  <img src="/images/games/rewind-vr-denny.webp" alt="Denny smiles across the counter with an open case and a tape in front of him. A message reads Damage found. Use the repair kit. The buttons offer Free jammed reel and Pack tape." width="1360" height="765" loading="lazy" />
  <figcaption>Look at that face.</figcaption>
</figure>

On a screen, you free the reel if it's jammed, splice the tape and put it in the rewinder. You can waive the late fee if you're feeling generous.

Walter has [a few lines of his own](https://github.com/nearbycoder/rewind-vr/blob/05887cd/game/regulars-sim.blood#L55-L59) in there. Some nights he turns up with a tape that's 782 days late. At 75 cents a day that's $586.50, but the store won't charge more than $49.95. He says it was behind a radiator. After that he pays like anyone else.

## Use your hands

In a headset there's no menu floating in front of you. You hold the case over the scanner, put the cash in the drawer and hand the movie across the counter.

For a return, you hold the case in one hand and open it with the other, then lift the tape out and look it over. Dirt comes off with a swab. A jam needs a pencil, which is how everybody did it.

<div class="project-media-gallery">
  <figure><img src="/images/games/rewind-vr-please-rewind.webp" alt="The view through an emulated headset. One gloved hand holds an open case with a Please Rewind sticker and the other holds up a tape, while Denny watches from across the counter. He says, I left it at the credits so you'd know the ending works." width="1280" height="720" loading="lazy" /><figcaption>He left it at the credits. As a favor.</figcaption></figure>
  <figure><img src="/images/games/rewind-vr-hands-aisles.webp" alt="Looking down the store toward the glass front doors on a rainy night, with shelves of cases on both sides and a mat that says Thank You." width="1280" height="720" loading="lazy" /><figcaption>You can walk around. Somebody has to put the tapes back.</figcaption></figure>
</div>

Then you put the tape in the rewinder and press the button. Hand over a movie and the next customer walks in. There's a bell too, for when it's closing time and you'd rather stay open.

## We're open

[Take the late shift](https://nearbycoder.github.io/rewind-vr/play.html), or [walk around the store](https://nearbycoder.github.io/rewind-vr/play.html?tour=1) first. It's free, it needs WebGL 2, and your shop is saved on your device. The headset version is for a Quest 3, a Quest 3S or Android XR. The tests run it with a pretend headset, so if you try it in a real one, tell me how it went.

Eva is the voice that shows you around. She has a line for most of the job, and she's captioned. Her voice, the shop's theme tune and the recorded sounds were made with AI tools, and the sound menu has a separate switch for each.

The code is [on GitHub](https://github.com/nearbycoder/rewind-vr) under the MIT license. It's written in [Blood](https://blood-lang.org/), a programming language somebody else made, and runs on [Blood XR](/projects/blood-xr), an engine I did make.

Please rewind.
