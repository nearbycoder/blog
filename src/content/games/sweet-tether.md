---
title: "Sweet Tether"
summary: "The last ferry off the Moon isn't coming. Odile has a kettle, a hook and plenty of sugar, so she's making a rope out of taffy. Earth is 384,400 kilometres away."
role: "Creator"
genre: "Incremental taffy pulling"
platforms: ["Web"]
engine: "Blood and Three.js"
createdAt: "2026-12-27T23:35:26Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Three.js", "WebGL2", "JavaScript", "Blender", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/sweet-tether/play/"
website: "https://nearbycoder.github.io/sweet-tether/"
githubLink: "https://github.com/nearbycoder/sweet-tether"
featured: false
accent: "teal"
draft: false
image: "/images/games/sweet-tether.webp"
imageAlt: "A sweet shop in a glass dome on the Moon, with a red and white striped awning. Odile stands outside in a round helmet and a red dress, pulling a lump of pink and green taffy off a brass hook. A thick twisted taffy rope climbs from a drum beside her towards the Earth."
imageCaption: "It's further than it looks."
demoVideos:
  - src: "/videos/games/sweet-tether-trailer.mp4"
    title: "One kettle, one hook and a very long way to go"
    caption: "A 66-second film with a narrator and English captions. It gives away the comet but not the ending."
    captions: "/captions/sweet-tether.vtt"
    poster: "/images/games/sweet-tether-poster.webp"
    original: "https://nearbycoder.github.io/sweet-tether/media/trailer-1080.mp4"
listen:
  src: "/audio/games/sweet-tether-8544231ce3.mp3"
  caption: "Odile breaks the news to her sister."
  transcript: "Bea? The last ferry's not coming. So I'm making a rope."
---

Odile Quince has a sweet shop on the Moon and no way home. Most people would write to the ferry company. Odile has put the kettle on.

<figure>
  <img src="/images/games/sweet-tether-first-pull.webp" alt="Odile leans back in her shop, stretching pink, cream and green taffy from a tall brass hook. The counter says 0 metres of 384,400 kilometres. Under it a note says the line above is to scale, you will need more rope." width="1568" height="882" loading="lazy" />
  <figcaption>0 metres. She's only just started.</figcaption>
</figure>

[Hold **Space**](https://nearbycoder.github.io/sweet-tether/play/) and she'll back away from the hook with the taffy. Let go and she'll throw it over. [Every fold doubles the strands](https://github.com/nearbycoder/sweet-tether/blob/b9cfc31/src/hands.blood#L378-L385), so three folds gets you eight. One more throw and the whole lot goes out of the door.

Don't let go straight away. Once the taffy's stretched, a glint runs along it. Throw when it gets to her mittens.

Catch one glint out of four and your first batch is 23 metres. Catch all four and it's 32.

All of it goes into the rope, and [you can spend all of it once as well](https://github.com/nearbycoder/sweet-tether/blob/b9cfc31/src/game.blood#L289-L298). The rope doesn't get any shorter when you buy something. As soon as you've got 45 metres, press **E** and get **Slow Sugar**. That's one more fold, and one more fold is twice as much taffy.

## Put the chilli in first

At 30 kilometres you can boil the sugar hotter. That'll be 10 to 20 minutes in. It melts any taffy you haven't spent, so have a look round the shelves before you do it.

Now you can put a stripe in. You choose the flavour, and you choose which fold it goes in on.

This is Chilli in Mint, in a batch that folds six times.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/sweet-tether-recipe-1.webp" alt="A recipe card with a round slice of mint taffy. Eight thin wavy red threads run through it. Stripe 1 is Chilli at fold 1. Fire and Ice, plus 45 percent." width="1152" height="735" loading="lazy" />
    <figcaption>Chilli at fold 1.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/sweet-tether-recipe-6.webp" alt="The same card with the chilli moved to fold 6. The slice is plain mint with one fat red band down the right side. Fire and Ice, plus 20 percent." width="1152" height="735" loading="lazy" />
    <figcaption>Chilli at fold 6.</figcaption>
  </figure>
</div>

Nobody drew those. When Odile folds the taffy, [the pattern gets laid next to its own mirror image](https://github.com/nearbycoder/sweet-tether/blob/b9cfc31/src/flavours.blood#L59-L74). A stripe that goes in at the first fold gets folded five more times. A stripe that goes in at the last one just sits there on the edge.

You can see it in the taffy too.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/sweet-tether-taffy-fold-1.webp" alt="Odile grins as she stretches a wide twist of taffy. Red, mint and cream ribbons swap places all the way along it." width="1600" height="808" loading="lazy" />
    <figcaption>Fold 1. One more throw and it's 14.9 km.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/sweet-tether-taffy-fold-6.webp" alt="The same pull with the late stripe. The taffy is nearly all mint, with one thick red band along the bottom edge." width="1600" height="808" loading="lazy" />
    <figcaption>Fold 6. One more throw and it's 12.3 km.</figcaption>
  </figure>
</div>

Mint and Chilli react with each other, and [the finer the threads, the harder they do it](https://github.com/nearbycoder/sweet-tether/blob/b9cfc31/src/flavours.blood#L113-L121). Both batches started from the same save and every throw was on the glint. The only difference is when the chilli went in.

You'll need both jars first. That's about half an hour in, or more like 45 minutes if you keep missing the glint.

What about fold 7?

<figure>
  <img src="/images/games/sweet-tether-recipe-7.webp" alt="The recipe card says Chilli at fold 7, but the slice is only mint and cream. There's no red in it. Nothing reacts yet. Try two flavours that go together." width="1152" height="735" loading="lazy" />
  <figcaption>Where's the chilli?</figcaption>
</figure>

It's still in the jar. This batch only folds six times.

Look at the row of dots over the hook. There's one for each fold, and the diamond is where your stripe goes in. If they're all round, you've set it too late.

## The Aunties have opinions

<figure>
  <img src="/images/games/sweet-tether-card.webp" alt="Three upgrades on one card, headed Swap whenever you like. Mirror Gloss is fitted. A batch thrown only on the glint turns to mirror, and triples. Reaction Pan and The Aunties both have a Swap in button. The Aunties are four more hooks, all of them with opinions." width="768" height="750" loading="lazy" />
  <figcaption>Pay for one and you get all three. You can only use one at a time.</figcaption>
</figure>

**Mirror Gloss** is for people who never miss a glint. **Reaction Pan** is for people who've been messing about with chilli. **The Aunties** are four more brass hooks for the ceiling.

The hooks pull taffy while you do, and [they copy how well you've been doing it](https://github.com/nearbycoder/sweet-tether/blob/b9cfc31/src/machines.blood#L3-L15). Your first one's called Albert. He costs 1.2 kilometres.

There are 101 upgrades and [nearly half of them share a card](https://github.com/nearbycoder/sweet-tether/blob/b9cfc31/src/catalogue.blood#L255-L279) with something else. Swapping is free, so try the one you didn't want.

## Bea's a bit late

Odile's sister is on the radio from a pier on Earth. [It takes 1.28 seconds to reach her](https://github.com/nearbycoder/sweet-tether/blob/b9cfc31/docs/play/js/main.js#L16-L17), so there's always a gap before she answers. It's terrible for knock-knock jokes.

You can go outside through the hatch and send her parcels. Meteorites nibble the rope, so you'll have to mend it now and then. There's a comet as well. I'd feed it.

It takes about two hours to get to the end and I'm not telling you what happens. There are orders to fill afterwards. If you've got a hook up, it'll carry on for up to an hour after you close the tab.

With a mouse or on a phone, drag away from the hook and let go. On a controller, hold **A**. The menu lets you tap instead of holding, makes the glint easier to catch and keeps the taffy warm. There are captions, and settings for less motion and fewer flashes.

Touch and controllers have only been tested with simulated ones so far. If yours does something daft, [tell me](https://github.com/nearbycoder/sweet-tether/issues).

Sweet Tether was built with Claude Code, and it's the first of eight games in a set called Idle Hands. The others are [Every Color Overboard](/games/every-color-overboard/), [Open Late](/games/open-late/), [No Stuffing Left Behind](/games/no-stuffing-left-behind/), [Hurry Hard](/games/hurry-hard/), [Short Wick, Long Night](/games/short-wick-long-night/), [Mind the Varnish](/games/mind-the-varnish/) and [One Small Notch](/games/one-small-notch/). [Blood](https://blood-lang.org/) works out the taffy in WebAssembly, [Three.js](https://threejs.org/) draws it and the models were made with Blender scripts. The voices, the music and nearly all the noises came from OpenAI's audio tools. The Earth is [NASA's](https://visibleearth.nasa.gov/collection/1484/blue-marble). There's a [list of what made what](https://github.com/nearbycoder/sweet-tether/blob/b9cfc31/CREDITS.md).

[Sweet Tether by nearbycoder](https://github.com/nearbycoder/sweet-tether) has MIT-licensed code and original media under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/sweet-tether/media/transcript.txt) that describes the pictures too.
