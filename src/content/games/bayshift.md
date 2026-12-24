---
title: "BAYSHIFT"
summary: "Six cars race around San Francisco in 2086, and their wings fold out whenever the wheels leave the road. Roll, flip and land level, or lose your speed."
role: "Creator"
genre: "Arcade racing"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 6"
createdAt: "2026-12-21T18:07:25Z"
year: "2026"
stack: ["Unity 6", "C#", "Blender", "Python", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/bayshift/play/"
download: "https://github.com/nearbycoder/bayshift/releases/latest"
website: "https://nearbycoder.github.io/bayshift/"
githubLink: "https://github.com/nearbycoder/bayshift"
featured: false
accent: "orange"
draft: false
image: "/images/games/bayshift.webp"
imageAlt: "An orange car with its wings spread flies through a giant orange and yellow ring over a red suspension bridge. A yellow car flies ahead and a pink one is right beside it. The screen reads Barrel Roll, 2nd of 6 and 218 mph."
imageCaption: "Four and a half seconds in. Already off the ground."
demoVideos:
  - src: "/videos/games/bayshift-trailer.mp4"
    title: "Over the bay"
    caption: "Thirty-four seconds of bridge jumps, a neon tunnel, split screen and a ring at Pier Six. Fast electronic music and no talking. English captions describe the sound."
    captions: "/captions/bayshift.vtt"
    poster: "/images/games/bayshift-grid.webp"
    original: "https://nearbycoder.github.io/bayshift/media/trailer.mp4"
---

Your car has wings. They only come out when the wheels leave the road, so you'll want to leave the road a lot.

**BAYSHIFT** is an arcade racer set in San Francisco in 2086. There are six cars on the grid and three models to choose from. The **Vega RS** is balanced, the **Mako 80** has the strongest acceleration and the **Kestrel XR** has the highest top speed.

If that sounds like _San Francisco Rush 2049_, good. That's the game it follows. BAYSHIFT has its own cars, tracks, art and sound, and it has no connection to that game's makers.

## Do a barrel roll

[Start a Quick Race](https://nearbycoder.github.io/bayshift/play/), hold **W** and aim for the orange ring when the ramp comes up. In the air, **Q** and **E** roll and **Space** flips.

Each trick pays. A roll is worth 500 points, a flip is 600 and the ring is 400. When you land, the game adds 100 and multiplies the total by the number of tricks you finished. Zero counts as one. You get boost for it too, so the next straight goes faster.

Land in the middle of a rotation and you get a **ROUGH LANDING**. You lose more than a third of your speed, and the screen tells you to "FINISH THE ROTATION." Thanks.

<figure>
  <img src="/images/games/bayshift-triple-air.webp" alt="An orange car lands on a teal strip, chasing a green car and a yellow one, with bridge cables on the left and tall buildings on the right. Triple Air, plus 6300 and Boost flash at the top. Touch buttons for steering, Drift and Boost sit in the bottom corners." width="1424" height="801" loading="lazy" />
  <figcaption>A ring, two rolls and a flip. (400 + 500 + 500 + 600 + 100) × 3 = 6,300.</figcaption>
</figure>

## Six ways to spend an afternoon

**Arcade Race** puts you on the grid at one of three circuits. Ember Heights crosses the bridge at sunset, Volt Harbor runs through a neon freight yard and Solar Ridge has long downhill jumps in the hills. **Bay Cup** scores all three, and winning it gets you Liquid Gold paint. **Time Trial** saves your best lap as a ghost. **Air Show** gives you 100 seconds to score in the air. **Stunt Park** turns you loose at Pier Six to find six rings in any order.

Then there's **2 Player**, which splits the screen. You can share one keyboard, so the person you're beating is sitting right next to you.

<div class="project-media-gallery">
  <figure><img src="/images/games/bayshift-split-screen.webp" alt="Split screen on the bridge at sunset. Player one is second, 5 meters back at 218 mph. Player two leads at 219 mph. Both cars have their wings out." width="1424" height="801" loading="lazy" /><figcaption>Player two is 5 meters ahead and won't shut up about it.</figcaption></figure>
  <figure><img src="/images/games/bayshift-time-trial.webp" alt="An orange car with its wings out heads for a cyan lane under a High Line sign in a purple city at night. The ghost readout says minus 1.61." width="1424" height="801" loading="lazy" /><figcaption>Negative is good. That's 1.61 seconds ahead of your ghost.</figcaption></figure>
</div>

Each circuit hides two cyan shortcuts called high lines. There are nine Bay Chips to find across the three, and six of them unlock Midnight paint.

## Instant replay

Version 1.1 added replays. Pick **Replay** on the results screen to watch your best landed jump or the last seven seconds of the race. You get three cameras, and you can slow it down to a quarter speed. In split screen you can follow either car.

The game records the cars [30 times a second and keeps seven seconds](https://github.com/nearbycoder/bayshift/blob/main/Game/Assets/Scripts/Highlights.cs#L7-L13). The comment says that's so the memory stays bounded "even when a driver spends all afternoon at the pier."

<figure>
  <img src="/images/games/bayshift-replay.webp" alt="The replay viewer on the bridge. An orange car hangs in midair on its side next to a yellow car. The timeline reads 4.36 of 7 seconds, with buttons for play, half speed, the chase camera, the finish and the results." width="1200" height="675" loading="lazy" />
  <figcaption>That car isn't crashing. It's doing a barrel roll.</figcaption>
</figure>

## Where's the finish line?

The race runs at [120 steps a second](https://github.com/nearbycoder/bayshift/blob/main/Game/Assets/Scripts/Race.cs#L62-L67). That sounds like plenty until you do the math. At 218 mph a car covers about 81 centimeters between steps, so it almost never lands exactly on the line. It's a little short, then a little past.

Version 1.0 already handled that for your finish time. It checked how far past the line the car was and worked back to the moment it crossed. Your lap time didn't get the same treatment. It used the step after the line, and so did the start of your next lap.

You can set a race to anywhere from one to five laps. In a one-lap race, your finish time and your lap record could disagree by up to 1/120 of a second. The results screen shows hundredths, so the two could show different numbers.

[Version 1.1 works out the crossing once](https://github.com/nearbycoder/bayshift/blob/main/Game/Assets/Scripts/Race.cs#L370-L388) and uses it for the lap time, the finish and the saved ghost. The comment explains why: "Otherwise a single-lap result can disagree with its own record."

<figure>
  <img src="/images/games/bayshift-results.webp" alt="The Victory screen for Ember Heights over an orange car on the finish line. The time is 1:06.40 and the best lap is 32.35. The other five drivers are listed by how far behind they were: 44, 212, 378, 567 and 629 meters." width="1424" height="801" loading="lazy" />
  <figcaption>The gaps are in meters. REX was 44 of them back.</figcaption>
</figure>

[Play BAYSHIFT in your browser](https://nearbycoder.github.io/bayshift/play/). The game is about 20 MB, it needs WebGL 2 and it's cached after the first visit. On a phone, turn it sideways. The car accelerates on its own, the arrows steer and Drift and Boost sit under your other thumb. On an iPhone or iPad, add it to your Home Screen or build the native app with Xcode.

The [downloads](https://github.com/nearbycoder/bayshift/releases/latest) cover Windows, macOS 12 or newer, Linux and Android 8 or newer. The Windows build is unsigned. The Mac app is signed, but Apple hasn't notarized it yet, so Gatekeeper may refuse to open it.

The cars were modeled in Blender. The music and every sound effect come out of one Python script.
