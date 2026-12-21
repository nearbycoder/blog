---
title: "Backrooms: Dead Air"
summary: "You're closing the video store in 1998 when somebody returns a tape of the stockroom, filmed from inside the wall. A first-person horror game that runs in the browser."
role: "Creator"
genre: "First-person horror"
platforms: ["Web"]
engine: "Three.js"
createdAt: "2026-12-18T20:02:22Z"
year: "2026"
stack: ["TypeScript", "Three.js", "WebGL2", "GLSL", "Blender", "C++", "Web Audio API", "Web Workers", "Gamepad API", "Vite", "GitHub Pages"]
link: "https://nearbycoder.github.io/backrooms-dead-air/"
githubLink: "https://github.com/nearbycoder/backrooms-dead-air"
featured: false
accent: "red"
draft: false
image: "/images/games/backrooms-dead-air.webp"
imageAlt: "Low sunlight falls across the blue carpet of After Hours Video. Past the racks of tapes, a doorway marked Staff Only leads to a red door."
imageCaption: "After Hours Video. The door you want is at the back."
demoVideos:
  - src: "https://nearbycoder.github.io/backrooms-dead-air/media/trailer-small.mp4"
    title: "From the counter to the pools"
    caption: "Follow the tape out of the shop for 39 seconds. It gets loud, the lights flash and something chases you. English captions describe the sound."
    captions: "/captions/backrooms-dead-air.vtt"
    poster: "/images/games/backrooms-dead-air-pool.webp"
    original: "https://nearbycoder.github.io/backrooms-dead-air/media/trailer.mp4"
---

The sign over the doorway says STAFF ONLY. That's you.

It's October 14, 1998 and you're closing After Hours Video. Somebody just returned a tape of the stockroom. It was filmed from inside the wall.

## You should probably go and look

[Walk to the back of the shop](https://nearbycoder.github.io/backrooms-dead-air/) with WASD, look around with the mouse and press **E** to open the door. It isn't a stockroom.

Follow the static to a television. There's a tape beside it. Take it and it plays on the set. One of them says:

> I locked up at eleven. The return slot rattled at eleven again. It was my hand pushing the tape through.

There's one tape in each of eight districts. Once you've got all eight, listen for a ringing pay phone and answer it. Then bring everything back to the counter.

<div class="project-media-gallery">
  <figure><img src="/images/games/backrooms-dead-air-hotel.webp" alt="A hotel atrium with a red carpet, a gold chandelier and five floors of balconies. Pages lie scattered around a small wooden plinth." width="1440" height="810" loading="lazy" /><figcaption>The Grand Meridian. Plenty of vacancies.</figcaption></figure>
  <figure><img src="/images/games/backrooms-dead-air-pipes.webp" alt="A huge ribbed boiler hangs from the ceiling of a dark hall, glowing red over a wet floor." width="1440" height="810" loading="lazy" /><figcaption>Boiler Nine, in Pipe Dreams.</figcaption></figure>
</div>

The maze is different every run, but it doesn't rearrange itself while you're in it. Turn around and the door you just ran through is still there. **Q** marks a wall and **R** points your radio at the nearest signal.

## What's that ticking?

That's the Listener. It's always the first one to find you, and it's in the ceiling. Crouch with **C**, turn off your flashlight with **F** and walk away.

With nothing in the way, [it can hear you](https://github.com/nearbycoder/backrooms-dead-air/blob/dead-air/src/game/hunt.ts#L79-L89) walking from 6.5 meters and running from 16.5. Crouch and it's just under two. Everything carries farther on concrete.

The Attendant wears a mask and won't move while you're looking at it, so you leave that one backward. The Spool is low and quick. A flash of light stuns it. If you're caught, that run is over and you're back in the shop.

## Some of the doors go outside

There are eight places they can take you. You step over the sill and you're under a lighthouse, or on a platform next to a red train in the snow. There's a photograph to find at each one before you follow the signal back.

<div class="project-media-gallery">
  <figure><img src="/images/games/backrooms-dead-air-lighthouse.webp" alt="A red and gray lighthouse throws its beam across a stormy sky. A sign at the bottom of the steps reads Viewing Deck." width="792" height="594" loading="lazy" /><figcaption>Outside. Technically.</figcaption></figure>
  <figure><img src="/images/games/backrooms-dead-air-train.webp" alt="A long red train marked Northbound waits at a station platform with its lights on. There's snow on the trees behind it." width="792" height="594" loading="lazy" /><figcaption>Northbound. It doesn't say to where.</figcaption></figure>
</div>

There are smaller things to find, too. Open the tape log with **Tab** and choose **Track Channel 09**. It leads you to 64 things that move by themselves in empty rooms. Hold the camera still on one for two seconds and you get a picture with a note. For the staircase that won't stay flat, it's "I put a penny on a step. It came back a nickel."

## Is this a new room?

There are 2,048 floor plans in the game, and I'm picky about what counts. A generator will happily give you the same room turned sideways and call it another one.

Every new plan gets [flattened into a grid](https://github.com/nearbycoder/backrooms-dead-air/blob/dead-air/tools/floorprints.ts#L24-L53), 32 squares by 32, that only knows where a person has room to walk. Furniture and wallpaper don't help. That grid is [compared with every plan already accepted](https://github.com/nearbycoder/backrooms-dead-air/blob/dead-air/tools/floorprints.ts#L58-L73), turned all four ways and mirrored. If the two are more than 75% alike, the new one's thrown out and [the generator tries again](https://github.com/nearbycoder/backrooms-dead-air/blob/dead-air/tools/curate.ts#L59-L83).

You'll see a familiar plan again if you walk far enough. You just won't see one of the 2,048 twice in the same 16 × 16 block of rooms.

## Press G

A lot of what you're looking at in here is light that already hit something else. **G** takes it away.

<div class="project-media-gallery">
  <figure><img src="/images/games/backrooms-dead-air-bounce-off.webp" alt="A column of tangled chairs in a yellow room. The ceiling is black apart from its lights and the walls fade into shadow." width="1440" height="810" loading="lazy" /><figcaption>Only the light that comes straight from the lamps.</figcaption></figure>
  <figure><img src="/images/games/backrooms-dead-air-bounce-on.webp" alt="The same yellow room with every ceiling tile visible. The chairs reach up into a square hole in the ceiling." width="1440" height="810" loading="lazy" /><figcaption>And with everything that bounced off the carpet.</figcaption></figure>
</div>

A [ray tracer written in C++](https://github.com/nearbycoder/backrooms-dead-air/blob/dead-air/tools/bake/tracer.cpp) works it out ahead of time, following the light for up to five bounces. The browser gets the result as a texture. I followed OpenAI's [Building Afterlight with Astra](https://developers.openai.com/blog/building-afterlight-with-astra) for the approach. You can [compare six lighting effects](https://nearbycoder.github.io/backrooms-dead-air/lighting/) with a slider, no monsters included.

The staff door needed more work, because opening it changes the light on both sides. It has [its own light](https://github.com/nearbycoder/backrooms-dead-air/blob/dead-air/tools/bake/swing.ts) for thirteen different angles. Watch the carpet when you push it.

[Play Dead Air in your browser](https://nearbycoder.github.io/backrooms-dead-air/) with a keyboard, a controller or a touchscreen. It needs WebGL 2 and hardware acceleration helps a lot. If it's slow, try **Settings → GPU quality**. There are sudden noises, chases and flashing lights. You can switch the flashes off in Settings.

This is an independent game inspired by the Backrooms legend. I made [another one](/games/backrooms/) in November. That one doesn't have a way out. This one at least has a shop to get back to.
