---
title: "Open Late"
summary: "Harrow Street has been dark for eleven years. Draw a fish in one line over a flame, hang it on a wall and see who walks up to it. A wobbly fish is fine. It might even be better."
role: "Creator"
genre: "Incremental neon sign making"
platforms: ["Web"]
engine: "Blood and Three.js"
createdAt: "2026-12-28T01:28:24Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Three.js", "WebGL2", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/open-late/play/"
website: "https://nearbycoder.github.io/open-late/"
githubLink: "https://github.com/nearbycoder/open-late"
featured: false
accent: "pink"
draft: false
image: "/images/games/open-late.webp"
imageAlt: "Dot stands behind a slate on a rooftop at night, in round glasses, a headscarf and an apron. On the slate is a glowing pink neon fish with a very wobbly outline. She doesn't look convinced."
imageCaption: "It's a fish."
demoVideos:
  - src: "/videos/games/open-late-trailer.mp4"
    title: "One fish and then a queue"
    caption: "A 65-second film with the Night Owl talking over it and English captions. It doesn't show the ending."
    captions: "/captions/open-late.vtt"
    poster: "/images/games/open-late-poster.webp"
    original: "https://nearbycoder.github.io/open-late/media/trailer-1080.mp4"
listen:
  src: "/audio/games/open-late-06614cee63.mp3"
  caption: "The Night Owl, on the radio, before you've lit anything."
  transcript: "Twenty past nine on Harrow Street. This is the Night Owl, talking to nobody. Same as every night for eleven years."
---

Dot has come to empty her late mum's sign shop. Nobody's been out on Harrow Street for eleven years, and the only voice is a man on the radio who's fairly sure he's talking to himself. There's still some glass left. She may as well use it up first.

[Drag along the chalk](https://nearbycoder.github.io/open-late/play/) and the glass follows your hand. Let go, throw the switch, and up it goes on a wall over the road.

<figure>
  <img src="/images/games/open-late-first.webp" alt="A dark, wet street seen from above. One wobbly pink neon fish glows on a brick wall over a closed shutter. Somebody with a pink umbrella and somebody without one are walking up to it." width="1600" height="900" loading="lazy" />
  <figcaption>The whole street, so far.</figcaption>
</figure>

Then somebody comes round the corner to see what it is. After three people have stopped at the door, the shutter goes up.

"I only came down to see what the noise was," says Abel. "Suppose I could put some water on."

## Draw it badly

These are three goes at the same fish. Each one went up by itself, on the same wall, for three minutes.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/open-late-neat.webp" alt="A smooth pink neon fish on the slate." width="720" height="420" loading="lazy" />
    <figcaption>Slow and neat: 178 coins.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/open-late-hurry.webp" alt="A smaller pink neon fish that has lost most of its tail." width="720" height="420" loading="lazy" />
    <figcaption>In a hurry: 166.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/open-late-wobbly.webp" alt="A pink neon fish with a crinkled outline, like the edge of a pie." width="720" height="420" loading="lazy" />
    <figcaption>Slow and wobbly: 331.</figcaption>
  </figure>
</div>

The game gave the neat one 100% and the wobbly one 53%. "Wonky," it said. "People will love it."

It isn't just being kind. All that wobbling uses more glass, and [a longer tube can be seen from further away](https://github.com/nearbycoder/open-late/blob/ba32654/sim/src/signs.blood#L46-L51). People round one more corner could see the wobbly fish. They couldn't quite see the neat one.

It won't double your money on every wall. But a bad line [never scores less than 40%](https://github.com/nearbycoder/open-late/blob/ba32654/sim/src/glass.blood#L107-L120), and if you were following the chalk fish then [a shaky fish is still a fish](https://github.com/nearbycoder/open-late/blob/ba32654/sim/src/outlines.blood#L174-L190). Or pick the squiggle and draw whatever you like. It goes up the way you drew it.

## Look at the umbrellas

<figure>
  <img src="/images/games/open-late-umbrellas.webp" alt="A wet street with a pink neon fish, a gold crown and a blue heart on the brick walls. The people underneath have plain pink umbrellas, striped gold ones and blue ones with rings." width="1600" height="900" loading="lazy" />
  <figcaption>Supper, a dance and a sit down.</figcaption>
</figure>

Pink is hungry. Gold stripes want to dance. Blue rings would like a chair, please. [The umbrella tells you what they're after](https://github.com/nearbycoder/open-late/blob/ba32654/web/render/folk.js#L1-L3), and you hang the colour that goes with it.

The wrong colour can still bring them over, but [it's only about a tenth as tempting](https://github.com/nearbycoder/open-late/blob/ba32654/sim/src/crowd.blood#L77-L92). And to begin with, nobody goes to the same sign twice. They've seen your fish. It was lovely.

So get **Gold Gas**. It's 93 coins and the wobbly fish will pay for it. Blue comes after that. Somebody who gets fed, dances and has a sit down has had a full night, and full nights are how you get regulars.

Later on some of them bring dogs. [A dog doesn't mind where it's been before](https://github.com/nearbycoder/open-late/blob/ba32654/sim/src/crowd.blood#L479-L480).

## Then the theatre lets out

When the street's awake you take your bench to the next one. The signs stay up. Your tools and your regulars come with you.

<figure>
  <img src="/images/games/open-late-theatre.webp" alt="Theatre Mile from the rooftops. A big red theatre with pillars and two searchlights stands over rows of dark houses, with pink, gold and blue neon all along the street and dozens of umbrellas." width="1600" height="900" loading="lazy" />
  <figcaption>Theatre Mile. That's Dot at the bottom, getting on with it.</figcaption>
</figure>

There are eight streets and each one's awkward in its own way. Rain makes signs harder to see. The theatre empties all at once. Fog comes in off the water and gold is the only colour that gets through it properly.

Then a company called Halcyon turns up with big white billboards. People stop in front of them and just stand there. Two bright signs close by will break one.

There are 125 upgrades. You can run a street with a few enormous signs, with long chains of signs that people run along, or with lots of little ones packed together. If you change your mind you get your regulars back.

Keep half an eye on the power bar while the street fills up. Dot thinks the meter's wrong.

Test players run by a script reached the credits in about 1.6 to 3.4 hours. You'll probably take longer. After that there are new streets to light and six kinds of night to light them on. On one of them you only get six signs. On another it doesn't stop raining.

With a mouse, drag, or click once and lead it round. On a phone, drag along the chalk or tap to be guided. On a keyboard, press **Enter** to start and again on each beat, then **B** for the bench and **T** for tools. On a controller, it's the bottom button on each beat. The menu has captions, steady lights, less movement, easier bends, bigger text and more contrast.

Touch and controllers have only been tested with simulated ones so far. If yours does something odd, [tell me](https://github.com/nearbycoder/open-late/issues).

Open Late was built with Claude Code, and it's the third of eight games in a set called Idle Hands. The others are [Sweet Tether](/games/sweet-tether/), [Every Color Overboard](/games/every-color-overboard/), [No Stuffing Left Behind](/games/no-stuffing-left-behind/), [Hurry Hard](/games/hurry-hard/), [Short Wick, Long Night](/games/short-wick-long-night/), [Mind the Varnish](/games/mind-the-varnish/) and [One Small Notch](/games/one-small-notch/). [Blood](https://blood-lang.org/) runs the street in WebAssembly and [Three.js](https://threejs.org/) draws it. The voices and noises came from ElevenLabs. So did the single notes, and a script plays the tunes with them. OpenAI's image model painted the bricks and the other surfaces. There's a [list of what made what](https://github.com/nearbycoder/open-late/blob/ba32654/CREDITS.md).

[Open Late by nearbycoder](https://github.com/nearbycoder/open-late) has MIT-licensed code and original media under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/open-late/media/trailer.txt).
