---
title: "I Packed Myself"
summary: "The Great Merlo tried to disappear at check-in. The airline has accepted him as one piece of luggage. His matinee is 130.4 metres upstairs."
role: "Creator"
genre: "3D physics comedy"
platforms: ["Web"]
engine: "Blood and Three.js"
createdAt: "2026-12-27T22:27:38Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Three.js", "WebGL2", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/i-packed-myself/play/"
website: "https://nearbycoder.github.io/i-packed-myself/"
githubLink: "https://github.com/nearbycoder/i-packed-myself"
featured: false
accent: "teal"
draft: false
image: "/images/games/i-packed-myself-check-in.webp"
imageAlt: "A rabbit in a top hat looks out of a blue suitcase at the airport. A red scarf trails out of the left end and a white glove sticks out of the right. A yellow EA 001 tag hangs from the handle."
imageCaption: "Keep an eye on the luggage tag."
demoVideos:
  - src: "/videos/games/i-packed-myself-trailer.mp4"
    title: "Would the gentleman inside the blue suitcase please proceed to arrivals?"
    caption: "The baggage agent makes one last attempt to get Merlo on his way. The film runs for 52 seconds and rewinds the fall from belt 37 to show you the catch in slow motion. English captions include the whistle on the way down."
    captions: "/captions/i-packed-myself.vtt"
    poster: "/images/games/i-packed-myself.webp"
    original: "https://nearbycoder.github.io/i-packed-myself/media/trailer.mp4"
listen:
  src: "/audio/games/i-packed-myself-a803121cc7.mp3"
  caption: "The baggage agent at Elsewhere International begins taking inventory."
  transcript: "Sir, when I asked if you packed the bag yourself… That's quite a literal yes. One disappearing magician. One rabbit, visible from space."
---

Here's the same suitcase half a turn later.

<figure>
  <img src="/images/games/i-packed-myself-upside-down.webp" alt="The suitcase has rolled over. The little yellow tag points up, the latches are down by the floor and the glove is on the left. The rabbit is still sitting up with both paws on top of the case." width="896" height="504" loading="lazy" />
  <figcaption>Still got his hat on.</figcaption>
</figure>

Roll the case slowly with **A** or **D** and you can see how he does it. Just as the bag gets up on end, [the rabbit ducks inside and comes out through the bottom](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/src/game/case.js#L526-L536).

So far he's the only one who's got both halves of the trick to work.

The other one's got a hand sticking out of the zip and a show to get to.

## Miss the first belt

On a fresh [trip through check-in](https://nearbycoder.github.io/i-packed-myself/play/), hold **Space** and **D** together. The suitcase rocks onto one corner and the hinge winds up. Let go of both at **FULL** and you'll land on belt **01**.

For a bit of practice, let go halfway instead.

<figure>
  <img src="/images/games/i-packed-myself-half.webp" alt="The hinge gauge is half full. A dotted arc from the corner of the suitcase stops short of the first conveyor. The yellow landing ring is on the floor underneath its brass end." width="1360" height="765" loading="lazy" />
  <figcaption>Those dots are right. You're going to land on the floor.</figcaption>
</figure>

As you draw level with the round brass end, press **Shift** and keep it down. You'll hear a little ding.

<figure>
  <img src="/images/games/i-packed-myself-snap.webp" alt="Playing cards are flying out of the case. One corner has bitten down on the left end of belt 01. The gauge above the rabbit now says Lip Lock." width="1152" height="648" loading="lazy" />
  <figcaption>1.8 metres up. One save already.</figcaption>
</figure>

That's **Snap**. Hold it on a belt and it'll brake a roll. In the air, a [fresh press gives you 0.52 seconds](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/src/sim/lib.blood#L383-L387) to bite an edge [on the way down](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/src/sim/lib.blood#L235-L244). If you've had the brake on all the way down, let go and press it again.

Once you've got a bite you can hang there as long as you hold **Shift**. Start winding to the right again with **Space** and **D**, then let go of **Shift**. Watch the handle. [Winding pulls the whole bag up another 68 centimetres](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/src/sim/lib.blood#L265-L279) before you've even jumped.

At **FULL**, let go of both. That'll put you on the near end of **02**. Go left from there.

On a phone, hold **Wind** and an arrow together, lift both fingers and tap **Snap** to catch. With a mouse, hold the left button and drag to aim, release to jump and use the right button to bite. On a gamepad, lean with the stick or D-pad, wind with **A** and catch with **B**.

## Something to declare

The baggage agent's trying to get a list of everything Merlo packed. This gets harder with every jump. [Seven playing cards come out on the first one. A carrot comes out on the second.](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/src/sim/pockets.blood#L22-L34)

<figure>
  <img src="/images/games/i-packed-myself-security.webp" alt="At Security the case is tipping past an X-ray of an extra hand. Belt 16 is on the right. Across the gap on the left there's a little shelf marked Ace with the ace of diamonds above it." width="1920" height="1080" loading="lazy" />
  <figcaption>That one's worth going back for.</figcaption>
</figure>

Land on the shelf and you keep the ace, even if you fall all the way back to check-in. There are four. If you're streaming, let chat decide whether to go after the next one.

There's a little moving service vent in Security too. Ride it up and catch the brass end of **21** and they'll put a [Priority Baggage sticker](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/src/sim/lib.blood#L147-L152) on the case. You can get [all four aces and priority on the same claim tag](/images/games/i-packed-myself-priority.webp). That one came from a scripted test run. It took 44 jumps.

## The return flight takes five seconds

Here's a good one to put to chat. Roll off the right end of belt 37. Which belt do you land on?

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/i-packed-myself-drop-chart.webp" alt="A minute of climbing drawn on an Encore Air flight chart. The line gets to 125.2 metres, turns red and goes almost straight down to zero. Biggest drop 124.2 metres. No saves." width="1600" height="900" loading="lazy" />
    <figcaption>None of them. <a href="/images/games/i-packed-myself-drop-chart.webp">124.2 m back to check-in.</a></figcaption>
  </figure>
  <figure>
    <img src="/images/games/i-packed-myself-save-chart.webp" alt="The second chart follows the same climb. A yellow dot marks a save near the top. The bag is still 123.3 metres up. Biggest drop 0.1 metres." width="1600" height="900" loading="lazy" />
    <figcaption>37 again. <a href="/images/games/i-packed-myself-save-chart.webp">A drop of 0.1 m.</a></figcaption>
  </figure>
</div>

Those are [two keyboard recordings](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/tests/simulation.test.mjs#L84-L102) played through the [flight recorder](https://nearbycoder.github.io/i-packed-myself/stream/). On the first trip it takes 4.9 seconds to get back to the airport floor. You can pause and get [a receipt for the fall](/images/games/i-packed-myself-claim.webp).

On the second trip you press **Shift**.

<figure>
  <img src="/images/games/i-packed-myself-stream.webp" alt="The suitcase dangles off the right end of 37 in front of a huge airport clock. Beside the game the flight recorder shows one emergency save, a graph and a Scan to play boarding pass." width="1920" height="1080" loading="lazy" />
  <figcaption>Why does that still count as a ten-centimetre drop?</figcaption>
</figure>

[The belt moves up and down](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/src/sim/airport.blood#L78-L82). Blood measures [the difference between the surface you left and the one you landed on](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/src/sim/lib.blood#L154-L163). In the time it took Merlo to catch his own belt, it went down a bit.

Press **P** to pause, open **Instant replay** and drag the slider back to the brass end. You can slow it down to **0.35×**. Close the replay and the bag's right where you left it. The graph holds still too.

**Claim tag** saves a PNG from the pause menu. **Save chart** on the recorder gives you the last minute of active play to print. Put your camera over the boarding pass or leave the QR code there so people can try it themselves.

For a break, unzip the [illustrated stream kit](https://nearbycoder.github.io/i-packed-myself/media/stream-kit.zip) and open **Studio.html**. Press **2** for a short layover and **5** for a five-minute countdown. Pause the game first.

Five minutes is a long time to leave a suitcase on a conveyor.

[I Packed Myself by nearbycoder](https://nearbycoder.github.io/i-packed-myself/) was built with Codex. [Blood](https://blood-lang.org/) runs the simulation in WebAssembly and [Three.js](https://threejs.org/) draws the airport. OpenAI ImageGen made [the cover and illustrations](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/reference/ART.md). OpenAI Sound made [the voices, music and effects](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/NOTICE.md#how-the-work-was-made).

The [code](https://github.com/nearbycoder/i-packed-myself) is MIT licensed. The [original media](https://github.com/nearbycoder/i-packed-myself/blob/35bcaf72b400ba7efbc6d18eb9eab047570ddcde/NOTICE.md#permissions) is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Some screenshots are cropped for detail. The pictures and film are compressed for this page.
