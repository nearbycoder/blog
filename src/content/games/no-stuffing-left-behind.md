---
title: "No Stuffing Left Behind"
summary: "A small army of stuffed toys defends the attic every night, and they're terrible at it. You've got the needle. Draw one thread from toy to toy, pull it tight and everybody gets back up."
role: "Creator"
genre: "Idle mending"
platforms: ["Web"]
engine: "Blood and WebGL2"
createdAt: "2026-12-28T02:23:02Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGL2", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/no-stuffing-left-behind/play/"
website: "https://nearbycoder.github.io/no-stuffing-left-behind/"
githubLink: "https://github.com/nearbycoder/no-stuffing-left-behind"
featured: false
accent: "red"
draft: false
image: "/images/games/no-stuffing-left-behind.webp"
imageAlt: "A lamplit attic floor seen from above. A glowing red thread crosses over itself between a sheep, a corduroy rabbit, a sock monkey, a bear with a shield and a tomato pincushion. A crowd of beetles and caterpillars has gone white around them, and the word Star hangs in the middle."
imageCaption: "Everybody stop and look at the star."
demoVideos:
  - src: "/videos/games/no-stuffing-left-behind-trailer.mp4"
    title: "Very brave, not very good"
    caption: "A 70-second film with a narrator and English captions. It doesn't show the ending."
    captions: "/captions/no-stuffing-left-behind.vtt"
    poster: "/images/games/no-stuffing-left-behind-poster.webp"
    original: "https://nearbycoder.github.io/no-stuffing-left-behind/media/trailer-hd.mp4"
listen:
  src: "/audio/games/no-stuffing-left-behind-ebb94757f1.mp3"
  caption: "Thimble, to Sir Reginald Bearington, who thinks he's winning."
  transcript: "Reggie! You're leaking. Hold still."
---

Sir Reginald Bearington has an eyepatch, a sword and a hole in him. The moths are back. He's told everyone he's winning.

Thimble is a mouse with a needle that's taller than she is. She does the sewing, so that's you. [Drag from one toy to another](https://nearbycoder.github.io/no-stuffing-left-behind/play/), let go, and the thread pulls tight. The stuffing goes back in and the tears close up.

<figure>
  <img src="/images/games/no-stuffing-left-behind-first.webp" alt="An attic at night with a tartan pillow fort. A glowing red thread runs from a corduroy rabbit, with a white mouse beside him, across the floorboards to a teddy bear who is being bitten by a grey moth. A label says: Drag from Reggie to Corduroy, then let go." width="1600" height="900" loading="lazy" />
  <figcaption>Night one. He's fine, he says.</figcaption>
</figure>

They fight on their own, badly. Anyone lying face down in their own stuffing gets up again if the thread goes through them.

## Same toys, different knot

Here are five toys in the same second of the same night. Reginald's having a bad time and there are eight pests about. The only thing that changes is the order you join them in.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/no-stuffing-left-behind-ring.webp" alt="A red thread runs in a ring round a rabbit, a bear, a crocodile and a penguin, with a teal octopus along the way. They're all spinning, and some have their backs to us." width="720" height="420" loading="lazy" />
    <figcaption>Go round in order: a ring. 11% off the pests.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/no-stuffing-left-behind-bow.webp" alt="The same five toys with the thread crossing itself once. Pale rings of light are bursting out from under them." width="720" height="420" loading="lazy" />
    <figcaption>Swap two over: a bow. 13%.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/no-stuffing-left-behind-star.webp" alt="The same five toys with the thread criss-crossing between all of them. The bursts of light are bigger." width="720" height="420" loading="lazy" />
    <figcaption>Every other toy: a star. 26%.</figcaption>
  </figure>
</div>

That's how much of the pests' health had gone three seconds later. Leave the thread alone and it's 4%.

All three mended exactly the same. The army went from 65% full to 92% each time. So once you're going to sew five toys up anyway, you may as well make it a star.

[The game counts how often your thread crosses itself](https://github.com/nearbycoder/no-stuffing-left-behind/blob/10bbb3a/sim/thread.blood#L173-L205). None is a ring, so everybody spins and [nothing can hurt them till they stop](https://github.com/nearbycoder/no-stuffing-left-behind/blob/10bbb3a/sim/combat.blood#L191-L194). One or two is a bow and everybody goes off like a cracker. Three or more is a star, which [goes off harder and stops nearly everything in the attic for two seconds](https://github.com/nearbycoder/no-stuffing-left-behind/blob/10bbb3a/sim/thread.blood#L712-L740). For any of them, finish back at the toy you started from.

You won't know about stars for a while, and until then a tangle is just a bow. A triangle works much sooner. That's a tent, and it shields whoever's holding it up.

Two things to watch. The thread picks up any toy you drag across, so go round the ones you don't want. If you get one by mistake, go straight back to the toy before and it unpicks.

## Who goes first?

[The first toy on the thread lends its trick to all the others](https://github.com/nearbycoder/no-stuffing-left-behind/blob/10bbb3a/sim/thread.blood#L423-L440). Start on the pincushion and everybody's prickly. Start on the drummer and they all speed up.

And wait for the big wind-ups if you dare. Pull tight just before a heavy blow lands and [it doesn't land](https://github.com/nearbycoder/no-stuffing-left-behind/blob/10bbb3a/sim/thread.blood#L266-L277). It's called A Stitch in Time. It had to be.

When you'd rather not sew, don't. The stuffing still comes in, and you can hire a small mouse called Bobbin to see to whoever's worst off. The army carries on earning when the page is shut, too, for up to twelve hours.

## Wash Day

<figure>
  <img src="/images/games/no-stuffing-left-behind-wash.webp" alt="A teddy bear with an eyepatch hangs by his paws from a washing line. There's a pink rose stitched on his breastplate and an anchor on his foot. A corduroy rabbit hangs next to him with a white moth sewn over one eye. A mouse with a long needle stands in front." width="1600" height="900" loading="lazy" />
  <figcaption>Clean, and not happy about it.</figcaption>
</figure>

After a few nights you can put the whole army in the bath. You lose your stuffing and your upgrades and go back to any night you've reached. You keep the toys, and you keep the scars.

[The game remembers what made every tear you sewed up](https://github.com/nearbycoder/no-stuffing-left-behind/blob/10bbb3a/sim/thread.blood#L586-L593), and that decides what you can embroider over it. Bites can become a rose that pricks whatever bites next. Draughts can become an anchor, and then nothing blows him over. It never comes out in the wash.

## Pick a pattern

There are 146 upgrades, and the big ones come in four patterns.

- **Lifeline** is one long thread that keeps everybody up.
- **Overstuffed** means putting in far too much until they burst at whoever's nearest.
- **Tripwire** ties the thread to the furniture and lets the pests walk into it.
- **Patchwork** sews a bit of one toy onto another, so you can have a bear who bites like a crocodile.

<figure>
  <img src="/images/games/no-stuffing-left-behind-overstuffed.webp" alt="Seven toys on the attic floor with lumps of white stuffing flying off them: a giraffe, a sheep, an elephant, a frog, a rabbit, a pincushion and a bear holding off a crowd of moths at the far end." width="1600" height="900" loading="lazy" />
  <figcaption>Overstuffed, going well.</figcaption>
</figure>

You can unpick one and try another. In the tests, two finished armies only had about 43% of their upgrades in common.

Test players run by a script got to the end in about two hours. A slow one who kept getting distracted took about three hours and forty minutes. There's a [frank list of what was tested](https://github.com/nearbycoder/no-stuffing-left-behind/blob/10bbb3a/TESTING.md) and what wasn't.

With a mouse or a finger, drag and let go. Right click drops the thread. On a keyboard, hop about with the arrows, hold **Space** while you go from toy to toy and let go to pull. **B** buys the next upgrade and **E** opens the workbox. On a controller, it's the stick and hold **A**. The menu has bigger captions, less movement, less shaking and gentler nights.

Touch and controllers have only been tested with simulated ones so far. If yours does something odd, [tell me](https://github.com/nearbycoder/no-stuffing-left-behind/issues).

No Stuffing Left Behind was built with Claude Code, and it's the fourth of eight games in a set called Idle Hands. The others are [Sweet Tether](/games/sweet-tether/), [Every Color Overboard](/games/every-color-overboard/), [Open Late](/games/open-late/), [Hurry Hard](/games/hurry-hard/), [Short Wick, Long Night](/games/short-wick-long-night/), [Mind the Varnish](/games/mind-the-varnish/) and [One Small Notch](/games/one-small-notch/). [Blood](https://blood-lang.org/) runs the attic in WebAssembly. The toys and their cloth are made by code too, right down to the seams.

OpenAI's Sound tool made the music, the sound effects and most of the voices. The General, Gerald and Flutterby are ElevenLabs voices. The concept art came from OpenAI's ImageGen and isn't in the game. It isn't fully voiced: 28 lines have captions and a few notes instead. Corduroy's are plucked on a rubber band and Nell's are played on a muted horn. [They're all listed](https://github.com/nearbycoder/no-stuffing-left-behind/blob/10bbb3a/README.md#not-everything-is-voiced), but that list gives bits of the story away.

[No Stuffing Left Behind by nearbycoder](https://github.com/nearbycoder/no-stuffing-left-behind) has MIT-licensed code. Its pictures, sound and words are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/no-stuffing-left-behind/media/transcript.txt).
