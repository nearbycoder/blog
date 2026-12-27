---
title: "We’re Not Live Yet"
summary: "Vera Bell needs all 328 dominoes to fall for Channel 18's last broadcast. She'd appreciate it if you'd wait until she's on the air."
role: "Creator"
genre: "Physics puzzle"
platforms: ["Web"]
engine: "Blood and Three.js"
createdAt: "2026-12-27T09:38:39Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Three.js", "WebGL2", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/were-not-live-yet/play/"
website: "https://nearbycoder.github.io/were-not-live-yet/"
githubLink: "https://github.com/nearbycoder/were-not-live-yet"
featured: false
accent: "teal"
draft: false
image: "/images/games/were-not-live-yet.webp"
imageAlt: "A pair of tweezers lifts a tiny striped barrier between two dominoes on a wooden desk. A red tile is already tipping over. The clock on the model station is lit up behind it."
imageCaption: "They cut the phones at Channel 18 this morning. Vera has one more show to do."
demoVideos:
  - src: "/videos/games/were-not-live-yet-trailer.mp4"
    title: "One more take, Vera"
    caption: "A 48-second cut from rehearsal through airtime, filmed on the game board. English captions follow Vera Bell, the dominoes and the studio audience."
    captions: "/captions/were-not-live-yet.vtt"
    poster: "/images/games/were-not-live-yet-poster.webp"
    original: "https://nearbycoder.github.io/were-not-live-yet/media/trailer.mp4"
listen:
  src: "/audio/games/were-not-live-yet-82d1e065c3.mp3"
  caption: "Vera Bell, after at least 48 dominoes have fallen in rehearsal."
  transcript: "That was the most beautiful disaster."
---

Look at the clock over the trains. Vera Bell's first job at Channel 18 was to wind that little clock before the weather.

<figure>
  <img src="/images/games/were-not-live-yet-station.webp" alt="Tweezers hold the first gate beside the clock at Central Station. A red locomotive sits between two rows of standing dominoes. The desk reads 00 out of 18 gates out and 18 if lifted." width="1600" height="900" loading="lazy" />
  <figcaption>Gate 01. Straight up. See the little 18 under If lifted?</figcaption>
</figure>

Forty years of local television end tonight. The crew's built the whole city on Vera's desk. There's a ferry going under the bridge, a camera down by the water and a run of dominoes right through the middle of the station.

When Vera gives you the cue, you're going to knock the whole thing over. First you've got to get 18 striped gates out from between the dominoes.

[Take the first one out](https://nearbycoder.github.io/were-not-live-yet/play/). Hold the left mouse button on **01** and pull up. Your hand will get to the end of the guide a little before the tips of the tweezers do. Wait for green. Let go.

Do that again by the engine at **02**.

Now bump a domino in front of the train.

## You've got one finger

<figure>
  <img src="/images/games/were-not-live-yet-ahead.webp" alt="Five tiles have fallen in front of the train. The line is tipping in both directions. A white glove is down in the opening at 02, several standing dominoes to the right of the spill." width="1600" height="900" loading="lazy" />
  <figcaption>That gap you just spent all that time getting the gate out of? Put your finger in it.</figcaption>
</figure>

Get ahead of the noise and hold **Space** over the green ring at **02**. On a phone, put your finger right on the ring and leave it there. Try to catch a standing domino and you'll start another run.

<figure>
  <img src="/images/games/were-not-live-yet-blocked.webp" alt="The fallen tiles reach the white glove. Everything to its right is standing. The message at the top reads Blocked at 02 and the counter shows 18 fallen." width="1600" height="900" loading="lazy" />
  <figcaption>Eighteen down. One gate to do over. It's 01.</figcaption>
</figure>

The wave went right through the first opening on its way back to the gold tile. That's the one the crew has to put back. Leave it there for a while.

Those green rings are a neat little problem. The dominoes can fall either way. Down by the river the track forks. You can have two accidents going at once.

The [forecast in Blood](https://github.com/nearbycoder/were-not-live-yet/blob/0361ca1/sim/lookahead.blood#L8-L56) starts at every tile that's still tipping and works its way down each open line at 12 dominoes a second. That's how the desk knows which holes you can still get a finger into. The [actual domino](https://github.com/nearbycoder/were-not-live-yet/blob/0361ca1/sim/machine.blood#L103-L133) checks for your finger exactly once, when it gets there.

## Take camera two

<div class="project-media-gallery">
  <figure><img src="/images/games/were-not-live-yet-river.webp" alt="At Ferry Reach the guide turns right above the boat and red arch bridge. The map on the desk splits into two lines." width="1600" height="900" loading="lazy" /><figcaption>Ferry Reach. Keep the left button down and add the right one to turn your wrist.</figcaption></figure>
  <figure><img src="/images/games/were-not-live-yet-skyline.webp" alt="The tweezers have reached the first corner of a stair-shaped guide among the buildings on Beacon Hill. The studio has a red 18 over the door." width="1600" height="900" loading="lazy" /><figcaption>Beacon Hill. Two turns. Give the tips a chance to catch up at each corner.</figcaption></figure>
</div>

One finger can trace the whole path on a touchscreen. With a keyboard, **1**, **2** and **3** switch cameras. Pick a gate with the arrows, hold **Enter** and follow the arrows on the guide. Add **Shift** for the sideways bits. On a controller, use the D-pad and **A**, add **X** to turn and hold **B** on an empty slot for the glove.

Back to the station.

<figure>
  <img src="/images/games/were-not-live-yet-last-gate.webp" alt="The tweezers hold gate 01 over the same stretch of track. The desk now shows 17 gates out and 328 if lifted. The other slots are empty." width="1600" height="900" loading="lazy" />
  <figcaption>Same gate. Same straight pull. That 18 is a 328 now.</figcaption>
</figure>

For a stream, let chat direct. Give them the [three camera views](https://nearbycoder.github.io/were-not-live-yet/#table) and have them pick which gate to save for last. Then try it with **No emergency finger** turned on. One tile falls early and the take's over.

When the desk says **18/18**, put the tweezers in the rack. Hit **LIVE**. Push the gold one.

<figure>
  <img src="/images/games/were-not-live-yet-on-air.webp" alt="The red LIVE light is on. A trail of fallen dominoes runs past lit windows on Beacon Hill. The broadcast counter reads 302 out of 328." width="1920" height="1080" loading="lazy" />
  <figcaption>All that work for the privilege of doing it on purpose.</figcaption>
</figure>

Stick around for Vera to say good night. She's figured out a way around the phones.

We’re Not Live Yet was built with Codex. [Blood](https://blood-lang.org/) runs the table in WebAssembly. The [crew, trains and buildings](https://github.com/nearbycoder/were-not-live-yet/tree/0361ca1/src/scene) are built in Three.js. The glove and tweezers are drawn over them in Canvas 2D. OpenAI ImageGen made the two studio illustrations. Vera's voice, the music and the individual clicks of the dominoes came from OpenAI Sound.

[We’re Not Live Yet by nearbycoder](https://github.com/nearbycoder/were-not-live-yet) has MIT-licensed code and [original media](https://github.com/nearbycoder/were-not-live-yet/blob/0361ca1/CREDITS.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The gameplay stills, poster and trailer are compressed for this page.
