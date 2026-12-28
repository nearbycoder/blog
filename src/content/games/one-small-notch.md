---
title: "One Small Notch"
summary: "You've got a spade, a dam and a very long hill with no water on it. Cut one small notch and the water does the rest, including the goat. It's an incremental game about not digging very much."
role: "Creator"
genre: "Incremental digging"
platforms: ["Web"]
engine: "Blood and Three.js"
createdAt: "2026-12-28T02:57:25Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Three.js", "WebGL2", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/one-small-notch/play/"
website: "https://nearbycoder.github.io/one-small-notch/"
githubLink: "https://github.com/nearbycoder/one-small-notch"
featured: false
accent: "orange"
draft: false
image: "/images/games/one-small-notch.webp"
imageAlt: "A girl in a straw hat and red poncho throws a long spade up in the air as water bursts through a gap in the tall earth dam beside her. A little house with a washing line sits on the red striped hill behind."
imageCaption: "She barely touched it."
demoVideos:
  - src: "/videos/games/one-small-notch-trailer.mp4"
    title: "One notch, all the way down"
    caption: "A 64-second film with a narrator and English captions. It goes as far as the lighthouse and doesn't show the ending."
    captions: "/captions/one-small-notch.vtt"
    poster: "/images/games/one-small-notch-poster.webp"
    original: "https://nearbycoder.github.io/one-small-notch/media/trailer-1080.mp4"
listen:
  src: "/audio/games/one-small-notch-4f9fc9381e.mp3"
  caption: "Hob, down the pipe, when you've stopped digging for a bit."
  transcript: "Take your time. I've nowhere to be."
---

The sea left ninety years ago and nobody's had a proper bath since. Tamsin Oke has a spring at the top of the hill, her grandmother's spade and a voice in a pipe that tells her where to dig. [You do the digging](https://nearbycoder.github.io/one-small-notch/play/).

<figure>
  <img src="/images/games/one-small-notch-first.webp" alt="Tamsin stands on the rim of a long green pool beside a small house. Dry red terraces run away down the hill behind her. A bearded man listening at a brass horn says: Hello? If that's a spade I hear, put it to the dam. One small notch. The hint above him says to hold the button and drag the spade across the dam." width="1600" height="900" loading="lazy" />
  <figcaption>That's Hob. He's in the pipe.</figcaption>
</figure>

Drag the spade across the dam and a trickle gets out. That's your bit done. [Even a trickle carries a bit of earth away](https://github.com/nearbycoder/one-small-notch/blob/4d5a477/src/water.blood#L264-L271), so the gap gets wider and more water comes through, and then [the sides fall in](https://github.com/nearbycoder/one-small-notch/blob/4d5a477/src/water.blood#L313-L334). A moment later the whole bank's gone and you're standing there with a spade looking innocent.

## Don't dig so much

You're paid for what the water does: ground it wets, basins it fills, wheels it turns. Each thing it sets off makes [the next one pay more](https://github.com/nearbycoder/one-small-notch/blob/4d5a477/src/flood.blood#L35-L42).

And you're paid extra for being lazy. [The less you dig, the more the flood's worth](https://github.com/nearbycoder/one-small-notch/blob/4d5a477/src/flood.blood#L80-L82), up to double at the start.

Here's the very first dam cut three ways, 11 seconds after each one.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/one-small-notch-notch.webp" alt="Water pours through the middle of the dam and spreads into two dry basins at once, one on each side of Tamsin." width="720" height="420" loading="lazy" />
    <figcaption>One small notch in the middle: 209 marks.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/one-small-notch-left.webp" alt="The same dam cut further to the left. The two basins on the left are filling and the big one on the right is still completely dry." width="720" height="420" loading="lazy" />
    <figcaption>One on the left: 144.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/one-small-notch-gouge.webp" alt="The same dam with a long stretch of its top gone. The same two middle basins are full, and the pool behind the dam is already low and muddy." width="720" height="420" loading="lazy" />
    <figcaption>A good long scrape along the top: 101.</figcaption>
  </figure>
</div>

A script held the spade. It made each cut in six brand new games and those are the averages. The scrape shifted eleven times as much earth as the notch and got half the money, which is a horrible thing to find out about hard work.

## It remembers

The dam heaps itself back up, so you can have another go. The hill doesn't start again, though. Ground you've wetted stays damp for a while and turns green. Later on the floods [cut channels in the clay](https://github.com/nearbycoder/one-small-notch/blob/4d5a477/src/world.blood#L305), and the next one goes down them. If you've sent it the wrong way for ten minutes it'll have got quite attached to that.

By then you'll have some things in the way of it. There are wheels, gates you shut and buckets that fill up and tip over onto the next thing.

<figure>
  <img src="/images/games/one-small-notch-works.webp" alt="A muddy flood spreads across a terrace towards a water wheel, a wooden gate and some tipping buckets. A row of ducks floats across the middle and a white goat is coming along in a tub. Blue-domed towers and a striped lighthouse stand further down the hill." width="1600" height="900" loading="lazy" />
  <figcaption>There's a plan. The ducks aren't in it.</figcaption>
</figure>

There are 96 upgrades on Grandmother's map. Siphons send water up the hill instead of down it, and beavers build you another dam so you can break that one as well.

## Are you in a hurry?

Sooner or later you swear an oath, and [each one shuts the other's door](https://github.com/nearbycoder/one-small-notch/blob/4d5a477/src/stats.blood#L107-L108).

The Torrent pays you [more than double for anything the water breaks, turns or tips](https://github.com/nearbycoder/one-small-notch/blob/4d5a477/src/stats.blood#L78-L87). Patience pays six times as much for full basins and wet grass, and then you mostly leave it alone. One of them brings boulders. The other one brings lilies.

<figure>
  <img src="/images/games/one-small-notch-goat.webp" alt="A white goat with a red collar sits upright in a wooden tub, floating across a clear pool. There's thick green grass, white and yellow flowers and a pink blossom tree all round it, with red cliffs behind." width="1600" height="900" loading="lazy" />
  <figcaption>Biscuit chose Patience.</figcaption>
</figure>

Biscuit lives below the dam. When the flood comes he [gets washed down the hill in a tub, then walks back up](https://github.com/nearbycoder/one-small-notch/blob/4d5a477/src/life.blood#L219-L245) and stands in the same place. You get paid for that too.

The music's listening to all this. There's one guitar to begin with, and [the others come in as the water gets further down](https://github.com/nearbycoder/one-small-notch/blob/4d5a477/docs/play/js/audio.js#L1-L3). They're recordings of single notes, and the game plays them live from a written score, so a rubbish flood gets a very quiet song.

## It's a long way down

Under the terraces there's a city with ninety tanks and nothing in any of them. Under that there's a lighthouse.

<figure>
  <img src="/images/games/one-small-notch-seabed.webp" alt="A tall red and white striped lighthouse stands among round boulders on dry cracked ground. An empty desert runs all the way to the clouds, and an old boat is stranded on the sand. Tamsin looks at it from the edge of a small pool." width="1600" height="900" loading="lazy" />
  <figcaption>Mind the lighthouse. Nobody else has had to for a while.</figcaption>
</figure>

The end's a secret. After it there are twelve more valleys, with one notch each. Scripts that play the whole story get to the credits in 52 to 78 minutes, and scripts don't stop to read anything, so call it one or two hours. No person's timed it yet.

## Twenty-five minutes of saving up

One of those scripts got stuck in the city. It wanted siphons, and siphons cost 30 million. So it saved up, and [for 25 minutes nothing new happened at all](https://github.com/nearbycoder/one-small-notch/commit/a77eb3e).

You can also let the spring go dry, which gives you a fresh start and some better upgrades but washes away your money and most of what you bought. That took the siphons as well. The script did all its saving twice.

They're half a million now, which is a sixtieth of that, and they stay when the spring goes dry. Then a script [dried the spring when it was about 60,000 short of them](https://github.com/nearbycoder/one-small-notch/commit/d8ad5db), and lost nearly all of it. Plenty of people would. So now, if you're more than halfway to the next big thing, [the game tells you how close you are](https://github.com/nearbycoder/one-small-notch/blob/4d5a477/docs/play/js/ui.js#L101-L103) before you do anything silly.

## Pick up the spade

With a mouse, drag across the dam to dig and drag anywhere else to look around. The wheel zooms. On a touchscreen it's one finger for both, and two to zoom. On a keyboard the arrows move the spade, **Space** digs, **W A S D** looks around and **M** opens the map. On a controller it's the left stick and **A**, with **Y** for the map.

In the settings you can dig by tapping once instead of holding, turn down the motion and make the writing bigger.

Touch and controllers have only been tested with simulated ones so far. If yours does something odd, [tell me](https://github.com/nearbycoder/one-small-notch/issues).

One Small Notch was built with Claude Code, and it's the eighth and last game in a set called Idle Hands. The others are [Sweet Tether](/games/sweet-tether/), [Every Color Overboard](/games/every-color-overboard/), [Open Late](/games/open-late/), [No Stuffing Left Behind](/games/no-stuffing-left-behind/), [Hurry Hard](/games/hurry-hard/), [Short Wick, Long Night](/games/short-wick-long-night/) and [Mind the Varnish](/games/mind-the-varnish/). [Blood](https://blood-lang.org/) runs the water in WebAssembly and [Three.js](https://threejs.org/) draws it.

ElevenLabs made the voices, the noises, the single notes and the trailer's music. The voices are synthetic and nobody's was cloned. OpenAI's image tools painted the little portraits of Tamsin, Hob and Grandmother. The lettering is [Federo](https://fonts.google.com/specimen/Federo) by Cyreal and [Alegreya Sans](https://fonts.google.com/specimen/Alegreya+Sans) by Juan Pablo del Peral.

[One Small Notch by nearbycoder](https://github.com/nearbycoder/one-small-notch) has MIT-licensed code. Its pictures, voices, sound, story and film are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped, resized or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/one-small-notch/media/trailer.txt).
