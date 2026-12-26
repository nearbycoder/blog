---
title: "Vital Error"
summary: "Bert took a bath with a rubber duck and only one of them came out. You're an unpaid intern with a scalpel. A surgery comedy for adults."
role: "Creator"
genre: "Surgery comedy"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T17:43:27Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebXR", "WebGL2", "JavaScript", "Node.js", "GitHub Pages"]
link: "https://nearbycoder.github.io/surgeon-vr/play.html"
website: "https://nearbycoder.github.io/surgeon-vr/"
githubLink: "https://github.com/nearbycoder/surgeon-vr"
featured: false
accent: "teal"
draft: false
image: "/images/games/surgeon-vr.webp"
imageAlt: "A patient with gray-blue skin and a breathing hose over its nose and a round metal socket in its forehead looks at a scalpel held in a teal glove. A ringed planet fills the window behind the operating table."
imageCaption: "Ambassador Ool would like a second opinion."
demoVideos:
  - src: "/videos/games/surgeon-vr-trailer.mp4"
    title: "The trailer"
    caption: "Forty-seven seconds in the operating room, for adults. It's a cartoon, but there's a lot of blood. The nurse and a patient talk, with English captions."
    captions: "/captions/surgeon-vr.vtt"
    poster: "/images/games/surgeon-vr-emergency-bay.webp"
    original: "https://nearbycoder.github.io/surgeon-vr/media/trailer.mp4"
listen:
  src: "/audio/games/vital-error-0767045af5.mp3"
  caption: "The nurse deals with the duck. There's a tray, two taps and some music that sounds like a clock with plans."
  transcript: "Red pan for the duck, please. Patient discharged. Duck detained."
---

Bert took a bath with a rubber duck. Only one of them came out. According to his chart, the squeaks are getting closer together.

**Vital Error** is a surgery game, and you're the surgeon. It's for adults. The blood is a cartoon, but there's plenty of it, and there's a slider that turns it down or off.

## Scrub in

[Start your shift](https://nearbycoder.github.io/surgeon-vr/play.html). You begin as an unpaid intern at St. Mercy's, a hospital that once won a grant for cleanliness. The certificate is under the stain.

Bert's first. In a headset you get to practice on him: a robot nurse hands you the scalpel and shows you how to open him up. Then you do it for real. Find the duck, put it in the red pan, clean up and sew him shut. His notes afterward say he'd like the duck back, and that the duck would like a lawyer.

<figure>
  <img src="/images/games/surgeon-vr-handoff.webp" alt="A robot nurse with a white cap holds out a scalpel over a rack of tools, and a teal glove reaches for it under the words Take this. An eye chart on the wall spells out Error is fine, do not squint." width="1280" height="720" loading="lazy" />
  <figcaption>She's very patient. The patients are less patient.</figcaption>
</figure>

There are 40 patients, and each has a chart, a face and a complaint. One keeps his spare key behind his liver. One swallowed a goldfish, which has since joined the ethics board. After a while they stop being people. You get zombies, aliens with three hearts, a printer with a paper jam, and a hospital director who's been dead since orientation.

<div class="project-media-gallery">
  <figure><img src="/images/games/surgeon-vr-automaton.webp" alt="A robot patient with glowing yellow eyes lies on the table. Two teal gloves hover over its closed panel, one of them holding a scalpel to a glowing blue line." width="1280" height="720" loading="lazy" /><figcaption>NORA-7. She's in for a calendar update.</figcaption></figure>
  <figure><img src="/images/games/surgeon-vr-emergency-bay.webp" alt="An operating room with two big round lamps over an orange horned patient. A screen beside the bed says Open the seam." width="1280" height="720" loading="lazy" /><figcaption>The emergency bay. Mind the horns.</figcaption></figure>
</div>

You have 15 instruments, and one of them is a plunger. "Disinfected every leap year," it says, "whether it needs it or not."

## It gets worse

Something always goes wrong. The power fails. Somebody from billing wants the bed back. The organs get up and wander off, and you have to put them under again. Sometimes there's a ghost in a nurse's hat, and the correct treatment is to slap it.

<figure>
  <img src="/images/games/surgeon-vr-ghost.webp" alt="A cartoon ghost in sunglasses and a nurse cap floats over an open patient while red organs drift through the air. An arrow points at the ghost and says Slap it." width="1280" height="720" loading="lazy" />
  <figcaption>I don't make the rules. I did, actually.</figcaption>
</figure>

If a patient runs out of blood, air or sleep, that isn't quite the end. You get [a few seconds to do something about it](https://github.com/nearbycoder/surgeon-vr/blob/b5c9ca2/surgery/monitor.blood#L344-L357), and the something is hitting them in the chest. If they've woken up in the middle, aim for the head.

There are 12 modes. Career takes you from intern to running the place, with 17 things to spend your money on. Sandbox has no checklist and no clock. Zombie Hospital, Alien Surgeon and Blackout Surgery are what they sound like. In the cooperative one, two people work on the same patient on one screen, and you'll find out who your friends are.

## The blood has its own dice

The slider for the blood is trickier than it looks.

A game like this rolls a lot of dice. They decide what goes wrong and when, and also where each drop lands. If all of that comes out of one cup, then more blood means more rolls, and more rolls means everything after it changes. Turn the mess up and your patient might get a power cut that they wouldn't have had. Turn it off and you've changed the daily challenge.

So [the mess has its own dice](https://github.com/nearbycoder/surgeon-vr/blob/b5c9ca2/surgery/round.blood#L183-L184), and nothing else is allowed to touch them. [Burst arteries have a set too](https://github.com/nearbycoder/surgeon-vr/blob/b5c9ca2/surgery/round.blood#L132-L133). You can play the whole thing spotless, and you'll get exactly the same bad day as everybody else.

## Use both hands

It's made for a headset. You take tools out of the nurse's hand, pull the cut open with your fingers, and put a finger on whatever's leaking. The buttons beside the bed are real buttons, and the table comes to your height. There are 18 short lessons first, and each one waits until you've really done it.

All of that's been tested with a pretend headset, using controllers and bare hands. I haven't tried it on a real one yet, so I can't tell you how it feels. It works with a mouse or on a phone too.

[Play it in your browser](https://nearbycoder.github.io/surgeon-vr/play.html). It's free and your career is saved on your device. The voices are synthetic. The nurse's newer lines, the opening tune, most of the sound effects and the patients' portraits were made with AI tools. The code is [on GitHub](https://github.com/nearbycoder/surgeon-vr) under the MIT license, and it's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr).

Nothing in it is medical advice. If you've swallowed a duck, call somebody.
