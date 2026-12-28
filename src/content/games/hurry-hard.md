---
title: "Hurry Hard"
summary: "Slide a curling stone down eleven kilometres of frozen fjord and see how far it goes. The trick isn't the throw, it's the broom. You've also got a vicar, a goat and a stone that's a cheese."
role: "Creator"
genre: "Incremental curling"
platforms: ["Web"]
engine: "Blood and WebGL2"
createdAt: "2026-12-28T02:44:22Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGL2", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/hurry-hard/play/"
website: "https://nearbycoder.github.io/hurry-hard/"
githubLink: "https://github.com/nearbycoder/hurry-hard"
featured: false
accent: "sky"
draft: false
image: "/images/games/hurry-hard.webp"
imageAlt: "Green northern lights over a frozen fjord between snowy mountains. A red-haired girl leans over a granite curling stone and sweeps the ice in front of it, which glows turquoise. An old woman in purple, a child and a vicar in a long black coat are sweeping too, and so is a white goat with a broom in its mouth. A bell hangs from a wooden frame ahead."
imageCaption: "Everybody's got a broom. Even the goat."
demoVideos:
  - src: "/videos/games/hurry-hard-trailer.mp4"
    title: "Is that a goat?"
    caption: "A 71-second film with a narrator, two commentators and English captions. It doesn't show the ending."
    captions: "/captions/hurry-hard.vtt"
    poster: "/images/games/hurry-hard-poster.webp"
    original: "https://nearbycoder.github.io/hurry-hard/media/trailer-1080.mp4"
listen:
  src: "/audio/games/hurry-hard-d8f8fb9859.mp3"
  caption: "Morven, to the man she shares a microphone with."
  transcript: "We're not speaking, Tam. We're commentating."
---

Every winter the fjord freezes. Every winter somebody slides a curling stone down it to see how far it goes. This year it's Una Brack, who's nineteen, so it's you.

[Hold to wind up and let go on the green](https://nearbycoder.github.io/hurry-hard/play/). That's the throw done. Now run after it with a broom.

<figure>
  <img src="/images/games/hurry-hard-first.webp" alt="A red-haired girl kneels behind a curling stone on the ice, with a broom tucked under her arm. Lamplit houses and two lanterns stand on either side, and the words Hurry Hard hang over the fjord. A red and green bar at the bottom says: Let go on the green." width="1600" height="900" loading="lazy" />
  <figcaption>Eleven kilometres to go. Mind the seals.</figcaption>
</figure>

## Same throw, different broom

Here's the very first throw of a new game, three times over. The stone leaves Una's hand at the same speed each time. Only the broom changes.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/hurry-hard-still.webp" alt="The stone has stopped under a bell frame. A big number says 92 metres. There's a thin turquoise trail behind it." width="720" height="420" loading="lazy" />
    <figcaption>Hold the broom still: 92 m.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/hurry-hard-ahead.webp" alt="The stone has stopped in the middle of the ice with a wide turquoise trail behind it. The number says 124 metres and Una is waving her broom over her head." width="720" height="420" loading="lazy" />
    <figcaption>Sweep straight ahead: 124 m.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/hurry-hard-left.webp" alt="The stone has stopped hard against a snowbank on the left. The number says 101 metres. Una looks delighted anyway." width="720" height="420" loading="lazy" />
    <figcaption>Sweep the left side only: 101 m, and a snowbank.</figcaption>
  </figure>
</div>

Sweep the right side only and it's 97 metres and the other snowbank.

[Every stroke melts a little ice](https://github.com/nearbycoder/hurry-hard/blob/9078b81/src/ice.blood#L67-L89), and wet ice is fast ice. The stone [feels how wet it is on each side](https://github.com/nearbycoder/hurry-hard/blob/9078b81/src/stone.blood#L25-L43) and [drifts towards the wetter one](https://github.com/nearbycoder/hurry-hard/blob/9078b81/src/stone.blood#L70-L77). So the broom is your steering wheel, and all of your steering happens after you've let go.

Then [it freezes over again](https://github.com/nearbycoder/hurry-hard/blob/9078b81/src/ice.blood#L132-L140), so keep going. You don't have to go mad, though. Long easy strokes cost Una no breath, scrubbing does, and [steady beats fast](https://github.com/nearbycoder/hurry-hard/blob/9078b81/src/game.blood#L609-L616).

## Things to hit

Bells, lanterns stuck in the ice, barrels, snowmen, somebody's fishing hut. [Each one in a row pays more than the last](https://github.com/nearbycoder/hurry-hard/blob/9078b81/src/game.blood#L272-L289), and they pay in herring.

Spend it in the village on better stones, better brooms and better neighbours. There are 88 upgrades, nine stones and seven brooms. One of the stones is a cheese. Seals chase it up the fjord and shove it along.

<figure>
  <img src="/images/games/hurry-hard-cheese.webp" alt="A fat red and yellow cheese slides down the ice where a curling stone should be. Una runs beside it with her broom and a big spotted seal watches it go past. A line of text says: It is a cheese. Make the longest chain you can." width="1600" height="900" loading="lazy" />
  <figcaption>It is a cheese.</figcaption>
</figure>

## Everybody out

Gran Effie joins first. She sweeps dead ahead and never tires. Then come the twins, and the vicar, who [steps in once a throw when all seems lost](https://github.com/nearbycoder/hurry-hard/blob/9078b81/src/crew.blood#L146-L152).

And there's Bailiff. [Every six and a half seconds he butts the stone](https://github.com/nearbycoder/hurry-hard/blob/9078b81/src/crew.blood#L153-L158) up the fjord, because it annoys him.

Once you've got company you can shout "Hurry hard!" at them, which is what curlers really shout. [Everybody sweeps like mad](https://github.com/nearbycoder/hurry-hard/blob/9078b81/src/crew.blood#L119).

<figure>
  <img src="/images/games/hurry-hard-goat.webp" alt="Seen from behind, a shaggy white goat with a red collar, big horns and a broom in its mouth gallops into the back of the curling stone. Una and three villagers are sweeping on either side." width="1600" height="900" loading="lazy" />
  <figcaption>"Bailiff disagrees with where it was."</figcaption>
</figure>

That line is Morven's. She and Tam do the commentary. She's from Nether Skerry and he's from Over Skerry, and the two villages haven't spoken since 1926. There's only one microphone. [What they say depends on what you've just done](https://github.com/nearbycoder/hurry-hard/blob/9078b81/docs/play/js/talk.js#L83-L99), so do something daft and they'll mention it.

## The ice goes out

Each spring you can let the ice melt. Your stones sink, your herring goes and the fjord freezes again in a new shape. You pick what kind of winter it is.

<figure>
  <img src="/images/games/hurry-hard-spring.webp" alt="Una kneels behind a striped stone with the crew standing about on the ice. A knitted blue panel says: Then freeze it again as. Plain Winter: an honest freeze, nobody's idea of trouble. Skittle Winter: the children have been building snowmen, hundreds of them." width="1600" height="900" loading="lazy" />
  <figcaption>Hundreds of them, though.</figcaption>
</figure>

What you keep gets knitted into your gansey, which is a fisherman's jumper. Gran does it. There are 26 patterns.

From the second winter you can pick a way to play, too.

- **Glide** is one long, perfect line that touches nothing.
- **Carnage** is the opposite.
- **Village** is a drilled crew, and the bigger the crowd, the further the stone.

Each one opens eight upgrades, a stone and a broom of its own. [Changing your mind is free](https://github.com/nearbycoder/hurry-hard/blob/9078b81/src/village.blood#L181-L190) and you get your herring back.

## How long is it?

About two hours. That's a guess from scripts that play it, because nobody's sat there with a stopwatch.

One of those scripts took 43 minutes over the last stretch, which looked like a problem with the game. It wasn't. The script was playing with two pretend fingers, and after every shout it lifted the wrong one and steered into a snowbank. [There's a test now](https://github.com/nearbycoder/hurry-hard/blob/9078b81/tests/lamps.test.mjs) that anybody who steers at all, even badly, gets through that bit in 25 minutes. Don't read it if you don't want to know what's down there.

## Which button's the broom?

With a mouse, just move it over the ice, hold the button to scrub and right click to shout. With a finger, rub the ice in front of the stone, hold still to scrub and tap a second finger to shout. On a keyboard it's **A** and **D** or the arrows, **Space** to throw and scrub, **F** to shout and **B** for the village. On a controller it's the left stick, **A**, **X** and **Y**.

If you'd rather watch, comfort sweeping in the options does the brushing for you and pays the same. You can turn down the shaking, the flashes and the movement, and you can turn off the commentators. They won't take it personally.

Touch and controllers have only been tested with simulated ones so far. If yours does something odd, [tell me](https://github.com/nearbycoder/hurry-hard/issues).

Hurry Hard was built with Claude Code, and it's the fifth of eight games in a set called Idle Hands. The others are [Sweet Tether](/games/sweet-tether/), [Every Color Overboard](/games/every-color-overboard/), [Open Late](/games/open-late/), [No Stuffing Left Behind](/games/no-stuffing-left-behind/), [Short Wick, Long Night](/games/short-wick-long-night/), [Mind the Varnish](/games/mind-the-varnish/) and [One Small Notch](/games/one-small-notch/). [Blood](https://blood-lang.org/) runs the ice in WebAssembly. There's no game engine. The page draws everything itself, and all the models are made by code, goat included.

The Sound tool in OpenAI's Codex made the voices, the music and the recorded sound effects. The voices are invented and none of them copies a real person. The stone, the broom and the wind are made live in your browser. Codex's image tool drew the shop icons and the app icon. The lettering is Londrina Solid and Atkinson Hyperlegible Next. [It's all in the credits](https://github.com/nearbycoder/hurry-hard/blob/9078b81/CREDITS.md).

[Hurry Hard by nearbycoder](https://github.com/nearbycoder/hurry-hard) has MIT-licensed code. Its pictures, sound and story are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped, resized or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/hurry-hard/media/trailer.txt).
