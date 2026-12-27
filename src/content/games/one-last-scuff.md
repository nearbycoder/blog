---
title: "One Last Scuff"
summary: "June's worked 31 proms at Marlow High. Tonight she wore her good shoes. They're also the brakes on her floor buffer."
role: "Creator"
genre: "Physics arcade"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T09:31:34Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/one-last-scuff/play/"
website: "https://nearbycoder.github.io/one-last-scuff/"
githubLink: "https://github.com/nearbycoder/one-last-scuff"
featured: false
accent: "orange"
draft: false
image: "/images/games/one-last-scuff.webp"
imageAlt: "June leans into a turn on a red twin-pad floor buffer, one black dress shoe in the air. Two curved tracks cross a gym floor full of reflected dancers."
imageCaption: "Marlow High School. Spring formal, 1978."
demoVideos:
  - src: "/videos/games/one-last-scuff-trailer.mp4"
    title: "Save me a dance"
    caption: "June takes the buffer out for 64 seconds of gameplay. English captions include the motor, the band and both heels hitting the floor."
    captions: "/captions/one-last-scuff.vtt"
    poster: "/images/games/one-last-scuff-poster.webp"
    original: "https://nearbycoder.github.io/one-last-scuff/media/one-last-scuff.mp4"
listen:
  src: "/audio/games/one-last-scuff-83f25e1085.mp3"
  caption: "Miss June, on the problem with doing a good job."
  transcript: "Well, I polished away the brakes."
---

June can tell who came to prom alone by the two little scuffs they leave under the bleachers.

She's worked thirty-one of these things. Every year she gets the gym ready and goes home through the supply closet before the first song.

Tonight she wore her good shoes. Just in case.

<figure>
  <img src="/images/games/one-last-scuff-first-pass.webp" alt="Seen from above, June drives a red buffer across a basketball court. A row of couples and a mirror ball appear in the polished wood. The dull panels still have little dots in the middle." width="1920" height="1080" loading="lazy" />
  <figcaption>There isn't anybody else in the gym yet. Look at the floor.</figcaption>
</figure>

## Take a lap

[Clock in](https://nearbycoder.github.io/one-last-scuff/play/) and put a finger on **A** and another on **D**. Each one runs a pad on the buffer. Hold both and June takes off down the court. Lift one finger and she'll pivot around the pad you just switched off. Lift both and see how far she coasts.

Now come back down the same strip and let go in the same spot.

<figure>
  <img src="/images/games/one-last-scuff-bleachers.webp" alt="June slides along the right edge of the court near the closet. A path of shining panels winds between two round red bumpers and the folded bleachers." width="1920" height="1080" loading="lazy" />
  <figcaption>Leave a strip of dull wood at the end of a row. You'll need it to turn around.</figcaption>
</figure>

There's a little [delay in the wax](https://github.com/nearbycoder/one-last-scuff/blob/ae24db9/game/scuff.blood#L78-L91). When a brush reaches the dot in the middle of a panel, the reflection shows up right away. The panel gets slick four tenths of a second later. Long enough to get the buffer off it. Plenty of time for it to set before you come back.

The [Blood simulation checks under each pad](https://github.com/nearbycoder/one-last-scuff/blob/ae24db9/game/scuff.blood#L277-L326). Straddle the edge of that strip and you've still got half the machine on wood you can steer on.

**Space** puts both heels down. It'll stop you. It'll also give you some more floor to do.

## How much trouble can you get into at 100%?

<figure>
  <img src="/images/games/one-last-scuff-mirror-ball.webp" alt="The dance fills the reflection from one end of the court to the other. All 76 panels are polished. The open supply closet is on the right." width="1920" height="1080" loading="lazy" />
  <figcaption>50 seconds in. All 76 panels done. Just put the machine away.</figcaption>
</figure>

<div class="project-media-gallery">
  <figure><img src="/images/games/one-last-scuff-jamb.webp" alt="The buffer has clipped the upper door frame. June spins in a tight curve beside the mat, marking five finished panels red." width="1920" height="1080" loading="lazy" /><figcaption>51 seconds. Caught the door frame. Down to 71.</figcaption></figure>
  <figure><img src="/images/games/one-last-scuff-skid.webp" alt="Two long black heel marks run back across the mirror ball at center court. A dozen panels are red and the score has dropped to 84 percent." width="1920" height="1080" loading="lazy" /><figcaption>54 seconds. Stopped it. Down to 64.</figcaption></figure>
</div>

Those two black lines point straight at the part of the door you'd like to miss this time.

Lift your heels, swing the buffer around and run both pads back up the tracks. Watch the dots. You can get the edge of a brush over a red square and leave the middle of it untouched.

<figure>
  <img src="/images/games/one-last-scuff-repair.webp" alt="June has driven back over the parallel marks. The dance is visible again at center court, with four red panels left beside the closet." width="1920" height="1080" loading="lazy" />
  <figcaption>57 seconds. Back to 72. Those last four are awfully close to the door.</figcaption>
</figure>

Come at the striped mat straight on and let the rubber slow you down. Both pads have to clear the doorway. So do both shoes. You can even pull in early, turn around in the closet and come back out for a dot you missed.

On a phone, slide your thumb from **Drive** onto either side pedal to turn. With a mouse you can also work the two pads with the left and right buttons. The middle button plants your heels. On a controller, squeeze both bumpers to go and release one to turn. The bottom face button brakes.

## They put the chairs back out

<figure>
  <img src="/images/games/one-last-scuff-second-shift.webp" alt="Green folding chairs sit in the path of the buffer on Second Shift. June is turning between the bleachers and a red bumper with 59 of 71 panels polished." width="1920" height="1080" loading="lazy" />
  <figcaption>There are only 71 panels to do on Second Shift. Very considerate.</figcaption>
</figure>

If you're playing on a stream, try for **Clean shoes**. Stay off the brake and take the corners wide. A hard enough hit will spin June and drag her heels for her. Pick **Keep my drawing** after a full court and you've got a dance card with your own skid marks on it.

There's a [25-cent photo booth by the dance](https://nearbycoder.github.io/one-last-scuff/#booth-button). Try another pose. Somebody in there is still trying to get [both ears in the picture](/games/both-ears-visible/).

One Last Scuff was built with Codex. The buffer runs on [Blood](https://blood-lang.org/) compiled to WebAssembly. Canvas 2D reveals the OpenAI ImageGen painting of the prom a panel at a time. OpenAI Sound made June's voice, the motor, the shoes and the music. Listen to the band as the floor fills in. [The sound gets clearer too](https://github.com/nearbycoder/one-last-scuff/blob/ae24db9/site/play/sound.js#L197-L218).

The [720p cut](https://nearbycoder.github.io/one-last-scuff/media/one-last-scuff-web.mp4) is under 10 MB. [One Last Scuff by nearbycoder](https://github.com/nearbycoder/one-last-scuff) has MIT-licensed code. The original media is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and embedded film are compressed for this page. [Cast and credits](https://github.com/nearbycoder/one-last-scuff/blob/ae24db9/ASSETS.md).
