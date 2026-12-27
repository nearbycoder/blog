---
title: "Both Ears Visible"
summary: "Bev needs four passport photos on one strip. She's a giraffe, the booth was built for people and the stool moves after every flash."
role: "Creator"
genre: "Physics comedy"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T09:16:48Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/both-ears-visible/play/"
website: "https://nearbycoder.github.io/both-ears-visible/"
githubLink: "https://github.com/nearbycoder/both-ears-visible"
featured: false
accent: "red"
draft: false
image: "/images/games/both-ears-visible.webp"
imageAlt: "Bev the giraffe bends her neck around a red curtain to peer into a little green camera. A red shutter bulb dangles under her chin."
imageCaption: "The booth is the standard size. So is Bev."
demoVideos:
  - src: "/videos/games/both-ears-visible-trailer.mp4"
    title: "Four little photographs"
    caption: "Officer Mabel narrates 46 seconds filmed in the booth. English captions include the shutter, the stool and the trombone."
    captions: "/captions/both-ears-visible.vtt"
    poster: "/images/games/both-ears-visible-poster.webp"
    original: "https://nearbycoder.github.io/both-ears-visible/media/trailer.mp4"
listen:
  src: "/audio/games/both-ears-visible-d92eefdf7d.mp3"
  caption: "Officer Mabel reads out the result of a very good run."
  transcript: "Three perfect photos. One ceiling tile."
---

Look at the picture in the green oval. That's a perfectly ordinary passport photo of a giraffe.

Now look to the left.

<figure>
  <img src="/images/games/both-ears-visible-countdown.webp" alt="In the viewfinder Bev sits upright and smiles. Beside it, a side view of the booth shows her neck doubled back on itself and wedged against the curtain rail. Two photos have already passed." width="1600" height="1000" loading="lazy" />
  <figcaption>All that to get her chin up a little.</figcaption>
</figure>

Bev's flying home to Bell Island to see her mum. Officer Mabel, the pigeon at passport control, needs four good pictures of her. She'll let you take as long as you like. She won't let you cut the good ones out of four different strips.

## Leave that finger down

[Get in the booth](https://nearbycoder.github.io/both-ears-visible/play/) and hold **A**. Bev takes a long bow. Her head comes down to just the right height and she's upside down.

<figure>
  <img src="/images/games/both-ears-visible-bow.webp" alt="Bev sits on the stool with her neck in a big arch. Her face is upside down in the camera and all three lights for her ears and nose are red." width="1600" height="1000" loading="lazy" />
  <figcaption>Both ears are visible. Mabel has other requirements.</figcaption>
</figure>

Keep **A** down and add **D** to tuck her chin. If you've already hit **Space**, you can still save it. The countdown starts when you let go of Space. You've got three ticks to turn her right side up, get both ears in the oval and put her nose between the little corners. Then hold still through the flash.

For the second picture the stool goes up. **S** curls the middle of her neck. Watch the little bar under Curl and let go in the green. The rail will hold that bend for you. For the third, the stool slides forward far enough to put a nostril against the glass.

With a mouse or a thumb, tap a bend once to hold it and again to let go. On a controller the left bumper bows, the right one tucks, **X** curls and **A** works the shutter.

## The fourth picture

<div class="project-media-gallery">
  <figure><img src="/images/games/both-ears-visible-loop.webp" alt="A red loop catches on the rail above Bev. The stool has dropped, leaving one ear in the oval and three approved pictures on the strip." width="1600" height="1000" loading="lazy" /><figcaption>Three down. Let go of Curl and give the loop time to come loose.</figcaption></figure>
  <figure><img src="/images/games/both-ears-visible-tile.webp" alt="A strip stamped Rejected shows three portraits of Bev scoring 100, 99 and 96 percent. The last square shows a loose ceiling tile." width="1600" height="1000" loading="lazy" /><figcaption>There's a button to save this one. It's right next to Try again.</figcaption></figure>
</div>

If you're playing on a stream, pick **Other trips** and then **First strip or bust**. Let chat call how many pictures you'll get. Hit **Save strip** before you go again and you can put the actual strip up on screen, blank squares and all. If you forgot to save a good one, **G** opens the album. It keeps the last 24 strips on that device.

There's a small cruelty in the [camera code](https://github.com/nearbycoder/both-ears-visible/blob/d69ff76/engine/booth.blood#L312-L347). A photograph takes half a second. The [Blood](https://blood-lang.org/) simulation runs 120 times a second, so that's 60 chances for an ear to slip out. Get it back in by the flash and the camera still remembers.

It even [keeps the pose where you went wrong](https://github.com/nearbycoder/both-ears-visible/blob/d69ff76/public/play/session.js#L61-L86). That's how you get a picture of a nostril when you're quite sure you were smiling.

## There's a booth on the ferry

Get Bev through the airport and you can apply for a ferry visa. Watch the dot above her head. Release the shutter as it goes through the green and the boat will come back through level about halfway through the exposure.

<figure>
  <img src="/images/games/both-ears-visible-ferry.webp" alt="Waves roll past the open curtains of the ferry booth. Both ears are green and the orange dot on the wave gauge is just right of center." width="1600" height="1000" loading="lazy" />
  <figcaption>Same stool. Now the floor moves too.</figcaption>
</figure>

There's a [practice camera on the website](https://nearbycoder.github.io/both-ears-visible/#controls). It runs the same WebAssembly as the game. You can try the first picture there without getting anything in your album.

Bev's neck, right down to the spots, is [drawn in JavaScript on a canvas](https://github.com/nearbycoder/both-ears-visible/blob/d69ff76/public/play/bev.js#L234-L309). The game was built with Codex. OpenAI ImageGen made the cover art and Mabel's portrait, and OpenAI Sound made her voice, the music and the noises in the booth.

[Both Ears Visible by nearbycoder](https://github.com/nearbycoder/both-ears-visible) has MIT-licensed code. The original media is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The cover is cropped and the pictures and trailer are compressed for this page. [Full credits](https://github.com/nearbycoder/both-ears-visible/blob/d69ff76/docs/provenance.md).
