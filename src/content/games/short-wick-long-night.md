---
title: "Short Wick, Long Night"
summary: "You're a small candle in a very big, very dark cathedral, and you've got about thirty seconds. Everything you light stays lit. You don't, so you'd better think about what you're made of."
role: "Creator"
genre: "Incremental candle"
platforms: ["Web"]
engine: "Blood and WebGL2"
createdAt: "2026-12-28T02:18:54Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGL2", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/short-wick-long-night/play/"
website: "https://nearbycoder.github.io/short-wick-long-night/"
githubLink: "https://github.com/nearbycoder/short-wick-long-night"
featured: false
accent: "amber"
draft: false
image: "/images/games/short-wick-long-night.webp"
imageAlt: "A fat striped candle with round eyes, arms and legs walks across a wet stone floor, with a tall flame on its head. Its bands are orange, green, red and pale pink. Smaller candles with faces trot along behind it, and dozens of flames and a stained glass screen shine back out of the floor."
imageCaption: "Tallow, out for a walk with some friends."
demoVideos:
  - src: "/videos/games/short-wick-long-night-trailer.mp4"
    title: "You have about thirty seconds"
    caption: "A one-minute film with a narrator and English captions. It doesn't show the ending."
    captions: "/captions/short-wick-long-night.vtt"
    poster: "/images/games/short-wick-long-night-poster.webp"
    original: "https://nearbycoder.github.io/short-wick-long-night/media/trailer-1080.mp4"
listen:
  src: "/audio/games/short-wick-long-night-4228a90bad.mp3"
  caption: "Mother Chandler, when there's nothing left of you."
  transcript: "That’s all right. That’s what you’re for. Come here to me."
---

Nobody's opened the cathedral for a hundred years. It's cold and it's dark and somebody's just lit one candle. That's you. You're called Tallow and you're about as tall as a teacup.

[Walk up to a cold candle](https://nearbycoder.github.io/short-wick-long-night/play/) and it catches. It stays lit. You don't.

<figure>
  <img src="/images/games/short-wick-long-night-first.webp" alt="One tiny candle with a face stands alone on the floor of a huge dark cathedral, in a small circle of its own light. Blue moonlight falls between the pillars. The words above say: Short Wick, Long Night. You are the candle. Spend yourself well." width="1600" height="900" loading="lazy" />
  <figcaption>Mind the floor, it's cold.</figcaption>
</figure>

When you've burned right down, an old chandler called Mother Chandler fishes out your wick and dips you again. She's very nice about it. This time you can pick the wax.

## The other way up

A candle burns from the top. So whatever's on top is what you can do now, and whatever's under it is what you'll do next.

<figure>
  <img src="/images/games/short-wick-long-night-frame.webp" alt="Tallow hangs from a string over a row of copper vats, looking a bit worried. It has a honey-coloured top and a red bottom. A list at the side says Honey, 13 seconds, then Flashover: bloom, scorch, then Oxblood, 11 seconds." width="1600" height="900" loading="lazy" />
  <figcaption>Honey on top, oxblood underneath.</figcaption>
</figure>

It's the join that matters. When one wax burns through to the next, [something happens](https://github.com/nearbycoder/short-wick-long-night/blob/389d200/sim/meetings.blood#L195-L215), and it's something else if you stack them the other way up. Here's the same candle twice, once each way.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/short-wick-long-night-flashover.webp" alt="A small red candle in the middle of a huge ring of orange fire that's spreading over the floor beside a wall of skulls. A label says Flashover: bloom, scorch." width="720" height="420" loading="lazy" />
    <figcaption>Honey on top: Flashover. 13 candles lit.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/short-wick-long-night-caramel.webp" alt="A small honey-coloured candle runs along beside a wall of skulls with a strip of burning floor behind it and drops of wax flying in. A label says Caramel: dash, pull." width="720" height="420" loading="lazy" />
    <figcaption>Oxblood on top: Caramel. 7 candles lit.</figcaption>
  </figure>
</div>

Both walks started from the same save at the same door. A script did the walking, and it always went for the nearest cold candle. Both times it was all over in 14 seconds.

[Flashover sets fire to the air](https://github.com/nearbycoder/short-wick-long-night/blob/389d200/sim/recipes.blood#L56-L57), so everything near you catches at once. [Caramel](https://github.com/nearbycoder/short-wick-long-night/blob/389d200/sim/recipes.blood#L75-L76) makes you run and pulls in any loose wax. That's no use if you haven't lit much yet. Later on, when the floor's covered in wax and you're in a hurry, it might be just what you want.

There are ten waxes, so that's a hundred ways for two of them to meet. Sixteen sets of three do something extra. The game writes them all down in a recipe book as you find them, and they've got names like Hare Pie, Cough Syrup and Bread and Butter.

## You are also the clock

Most games give you a health bar, a timer and some equipment. Here they're all the same thing, and it's wax, and it's melting.

Each great candle needs a good few of its neighbours lit before it'll take your flame. Then it drinks. [Every second you stand there costs you about five more](https://github.com/nearbycoder/short-wick-long-night/blob/389d200/sim/flame.blood#L275-L280), so don't turn up with a stub.

Wander off past the last bit you've lit and [the dark burns you faster](https://github.com/nearbycoder/short-wick-long-night/blob/389d200/sim/flame.blood#L370-L383). Walk where it's already bright and you'll last longer. A walk's usually over in one to three minutes, and then you're back on the string.

You'll have picked up some wax, though. That buys things on the candelabrum. There are 128 upgrades. Some come in pairs that can't both be lit, and if you pick the wrong one you can [put it out and get all your wax back](https://github.com/nearbycoder/short-wick-long-night/blob/389d200/sim/bench.blood#L66-L72).

## Then they get up

After a while one of the candles you've lit grows legs and comes to help. Then there are more of them. They carry wax home, relight the ones that have gone out and stand guard.

They need to, because of the Snuffers. They're very tall and very quiet and they don't like all this light.

<figure>
  <img src="/images/games/short-wick-long-night-snuffer.webp" alt="A tall hooded figure bends right down over a small candle at the edge of dark water, with Tallow standing next to it. Behind them are a great candle and an enormous blue and gold window." width="1600" height="900" loading="lazy" />
  <figcaption>Excuse me. Somebody was using that.</figcaption>
</figure>

Listen while you're at it. [Every candle that's burning adds a quiet note](https://github.com/nearbycoder/short-wick-long-night/blob/389d200/docs/play/js/sound.js#L1-L4), so a room you've lit properly turns into a chord. By then it looks different as well. You started in a circle of light about as big as a dinner plate, and now you can see the ceiling.

## Mind the books

There are six wings and each one has its own rule. The flooded choir has a tide. The gallery's full of coloured light that soaks into you. The library hasn't got any doors, only shelves.

<figure>
  <img src="/images/games/short-wick-long-night-library.webp" alt="Tall flames climb the end of a long bookcase in a dark library, with Tallow standing right beside it. A line of text says: Paper burns. Walk up to the shelves." width="1600" height="900" loading="lazy" />
  <figcaption>It didn't say which way round to read them.</figcaption>
</figure>

It takes about two hours to reach the end, and you get to choose how it ends. That's from scripts playing it with a pretend mouse, finger and keyboard. No person's timed it yet, and the game's own site says two to three.

## Fifteen missing taps

Here's one for anybody who makes things for phones. If you lifted your thumb while it was still moving, Chrome thought you were flinging the page. There wasn't a page to fling, but it swallowed your next tap to stop it anyway.

So you'd burn out in the middle of a walk, let go, tap a vat and nothing would happen. In the test that found it, 15 taps out of 20 went missing. [The fix is one line](https://github.com/nearbycoder/short-wick-long-night/blob/389d200/docs/play/js/input.js#L15-L16) that tells the browser the picture's looking after its own touches. Now none do, and [there's a test](https://github.com/nearbycoder/short-wick-long-night/blob/389d200/tests/play/lift.mjs) that keeps lifting its thumb to make sure.

## Holding a candle

With a mouse, hold the button and Tallow follows. With a finger, drag anywhere. On a keyboard it's **W A S D** or the arrows, and on a controller it's the left stick. Later you learn to flare, which is right click, a second finger, **Space** or **A**. Leaping, calling and burning at both ends have buttons of their own.

In the menu you can slow the whole night down, turn off the flashes and the shaking, make the letters bigger and walk without holding anything.

Touch and controllers have only been tested with simulated ones so far. If yours does something odd, [tell me](https://github.com/nearbycoder/short-wick-long-night/issues).

Short Wick, Long Night was built with Claude Code, and it's the sixth of eight games in a set called Idle Hands. The others are [Sweet Tether](/games/sweet-tether/), [Every Color Overboard](/games/every-color-overboard/), [Open Late](/games/open-late/), [No Stuffing Left Behind](/games/no-stuffing-left-behind/), [Hurry Hard](/games/hurry-hard/), [Mind the Varnish](/games/mind-the-varnish/) and [One Small Notch](/games/one-small-notch/). [Blood](https://blood-lang.org/) runs the whole cathedral in WebAssembly. JavaScript draws it, plays it and keeps your save.

OpenAI's and ElevenLabs' audio tools made the music, the voices and the sound effects, and none of the voices copies a real person. The organ that answers each candle is made live in the page. OpenAI's image tools made the window glass and the concept art. The lettering is [Grenze and Grenze Gotisch](https://github.com/Omnibus-Type) by Omnibus-Type.

[Short Wick, Long Night by nearbycoder](https://github.com/nearbycoder/short-wick-long-night) has MIT-licensed code. Its pictures, music, voices and film are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped, resized or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/short-wick-long-night/media/trailer.txt).
