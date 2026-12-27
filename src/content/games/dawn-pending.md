---
title: "Dawn Pending"
summary: "Roll an eight-rayed brass sun up a sleeping port. Every street wakes up as you pass. Fall off a roof and the shutters start closing."
role: "Creator"
genre: "Physics platformer"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T09:28:43Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/dawn-pending/play/"
website: "https://nearbycoder.github.io/dawn-pending/"
githubLink: "https://github.com/nearbycoder/dawn-pending"
featured: false
accent: "indigo"
draft: false
image: "/images/games/dawn-pending.webp"
imageAlt: "A little brass sun with two eyes and eight long rays hangs over a hillside port. Lamplight from the waterfront shops reflects in the dark water."
imageCaption: "The sun has a 390-meter commute. Straight up."
demoVideos:
  - src: "/videos/games/dawn-pending-trailer.mp4"
    title: "The morning shift"
    caption: "A 48-second cut of one climb, narrated by the harbour light. Turn on English captions for the bells, shutters and a very short rooster solo."
    captions: "/captions/dawn-pending.vtt"
    poster: "/images/games/dawn-pending-poster.webp"
    original: "https://nearbycoder.github.io/dawn-pending/trailer.mp4"
listen:
  src: "/audio/games/dawn-pending-8f72062e8f.mp3"
  caption: "The harbour light has a pretty good view of the bakery."
  transcript: "You just undid breakfast."
---

There's a little cup next to the 13 m in the [top left corner of this picture](/images/games/dawn-pending-market.webp).

<figure>
  <img src="/images/games/dawn-pending-market.webp" alt="A round brass sun sits on the striped awning of a bakery. The shop window glows below it and a tiny cup has appeared beside the altitude in the upper left." width="1920" height="1080" loading="lazy" />
  <figcaption>First stop on the way to work. The baker's up.</figcaption>
</figure>

See the light coming across the water from the left? That's who's talking to you. She's been on all night waiting for you to get the sun up. For forty years she's watched the baker put out two cups every morning.

You can sit here a minute and listen to her. You can also roll off the awning, drop into the water and put the poor man right back to bed.

The cup goes away.

## How do you jump if you're the sun?

[Roll out onto the pier](https://nearbycoder.github.io/dawn-pending/play/) with **A** and **D**. Stop and tap **Space**. All eight rays shoot out at once. One of them hits the pier.

Which one? Look at the little brass rivets around the rim. Each one has a ray tucked behind it. Roll just a hair and try again. You can get a surprising amount of sideways travel out of a standing start.

Once you're in the air you can hold **D** all the way to the water and you won't move an inch farther right. You can still turn the wheel. That gives you the whole flight to decide which way the next kick is going to go.

<div class="project-media-gallery">
  <figure><img src="/images/games/dawn-pending-lift.webp" alt="The sun has two rays on either side of a brass peg on the vertical cargo rack. A platform waits above it." width="1920" height="1080" loading="lazy" /><figcaption>Beside the rack, hold Space and turn left. Now you're a gear.</figcaption></figure>
  <figure><img src="/images/games/dawn-pending-commute.webp" alt="With its rays tucked in, the wheel rolls along a tram cable under two low sections of bridge." width="1920" height="1080" loading="lazy" /><figcaption>Stay round under the bridge. If you kick here, the ceiling gets first dibs.</figcaption></figure>
</div>

On a phone, hold an arrow with one thumb and work the sun button with the other. With a mouse, point into the left or right third of the screen to roll, come back to the middle to coast and click to extend. A controller uses the left stick and the bottom face button.

<figure>
  <img src="/images/games/dawn-pending-orrery.webp" alt="Eight rays spread out above a narrow platform in the orrery. A much smaller ledge hangs up and to the right against pink clouds." width="1920" height="1080" loading="lazy" />
  <figcaption>The next foothold is the little gold shelf up there. It's about as wide as you are.</figcaption>
</figure>

## A very short sunrise

There's a socket at the top of the observatory. Roll into it with the rays in. Take your time lining up the rivets with the grooves. They'll light up when you've got it.

<figure>
  <img src="/images/games/dawn-pending-observatory.webp" alt="The wheel sits inside a dark circular socket in a brass arch, surrounded by eight long grooves. The altitude reads 390 m." width="1920" height="1080" loading="lazy" />
  <figcaption>One press of Space left. The rooster's already started.</figcaption>
</figure>

Press too soon and the rooster gets about half a crow out. You get to see every shutter in town close, in order, on the way down.

There's a balcony on the right.

<figure>
  <img src="/images/games/dawn-pending-hook.webp" alt="At 339 m a single ray sticks straight out to the right and catches the end of a narrow balcony. Space is held down and the little cup is still beside the altitude." width="1920" height="1080" loading="lazy" />
  <figcaption>Fifty-one meters of free fall. One ray on the very end of the balcony.</figcaption>
</figure>

Let go of Space on the way down. As the middle of the wheel slips below the lip, **press Space again and leave it down**. Once you catch, hold **D** to swing up and over the corner. Let go when you've got something underneath you.

There's a reason it doesn't work to fall with the rays out and hope for the best. The [catch in Blood](https://github.com/nearbycoder/dawn-pending/blob/161f84a/simulation/motion.blood#L35-L65) only looks for a corner during the first 13 ticks of a press. At 120 ticks a second that's about a tenth of a second. Once you're hanging there, you can take all morning.

<figure>
  <img src="/images/games/dawn-pending-saved.webp" alt="Back on top of the same balcony, the sun has retracted all eight rays. The counter reads 342 m and the cup is still there." width="1920" height="1080" loading="lazy" />
  <figcaption>Scroll back up to the bakery. Same cup.</figcaption>
</figure>

That's the bet to make on a stream. Give chat the cup to watch. You can fall hundreds of meters and still finish with **Breakfast stays served**. Drop far enough to put the baker back to bed and you can wake him up again, but [that first breakfast is gone](https://github.com/nearbycoder/dawn-pending/blob/161f84a/simulation/game.blood#L99-L109).

The little guy's [eyes look down when he's falling](https://github.com/nearbycoder/dawn-pending/blob/161f84a/public/play/art.js#L225-L254). That's Canvas 2D. The fall itself runs in WebAssembly compiled from [Blood](https://blood-lang.org/). Dawn Pending was built with Codex. OpenAI ImageGen painted the city layers, and OpenAI Sound made the harbour light's voice, the music and the sounds of the town waking up and going back to sleep.

The [trailer page](https://nearbycoder.github.io/dawn-pending/trailer/) has a descriptive transcript and a smaller download. [Dawn Pending by nearbycoder](https://github.com/nearbycoder/dawn-pending) has MIT-licensed code and [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) original media. The gameplay stills, poster and film are compressed here. [Art and sound credits](https://github.com/nearbycoder/dawn-pending/blob/161f84a/ASSETS.md).
