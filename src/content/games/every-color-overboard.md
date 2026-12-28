---
title: "Every Color Overboard"
summary: "A whole canal city has gone white and nobody likes to bring it up. Drop some ink on the water, comb it about and lift it off on a sheet of paper. Somebody will want it on their house."
role: "Creator"
genre: "Incremental paper marbling"
platforms: ["Web"]
engine: "Blood and Three.js"
createdAt: "2026-12-28T00:12:04Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Three.js", "WebGL2", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/every-color-overboard/play/"
website: "https://nearbycoder.github.io/every-color-overboard/"
githubLink: "https://github.com/nearbycoder/every-color-overboard"
featured: false
accent: "blue"
draft: false
image: "/images/games/every-color-overboard.webp"
imageAlt: "Neris stands at a wooden tray of water beside a canal, holding up a wet sheet of paper covered in combed red, blue, yellow, pink and green ink. Her headscarf and the houses behind her are covered in prints too, but somebody walking past is still white from neck to ankle."
imageCaption: "Mind your sleeves."
demoVideos:
  - src: "/videos/games/every-color-overboard-trailer.mp4"
    title: "One drop of blue and then the whole canal"
    caption: "A 66-second film with a narrator and English captions. It shows the rain but not the ending."
    captions: "/captions/every-color-overboard.vtt"
    poster: "/images/games/every-color-overboard-poster.webp"
    original: "https://nearbycoder.github.io/every-color-overboard/media/trailer-1080p.mp4"
listen:
  src: "/audio/games/every-color-overboard-1fc597197c.mp3"
  caption: "Osk, from his boat, before you've touched anything."
  transcript: "Morning. You'll be the niece. Go on, then. Touch the water."
---

Lacuna went white so slowly that people stopped mentioning it. The walls, the boats, the washing. Neris Vale has just inherited her aunt's marbling shop there, which is a tray of water, two pots of ink and a debt.

<figure>
  <img src="/images/games/every-color-overboard-first.webp" alt="Neris holds up her first print: eight red and blue blobs on cream paper, three of them dragged into heart shapes. The city behind her is completely white. Three cards offer 45 coins from Bettina's Bakery, 49 from Osk's Gondola and 47 from Widow Marn's House." width="1600" height="900" loading="lazy" />
  <figcaption>Eight drops and one drag. Three people want it.</figcaption>
</figure>

[Click the water](https://nearbycoder.github.io/every-color-overboard/play/) and a drop of ink spreads out. Drag and you'll pull it into a point. Press **Lift paper** and it comes off on the sheet.

Now somebody has to have it. Osk's gondola is offering the most, so give it to him.

<figure>
  <img src="/images/games/every-color-overboard-scarf.webp" alt="The same white canal a few seconds later. Osk's gondola has brown wood again and red and blue blobs all over its hull. Neris's white headscarf has turned red and blue to match." width="1600" height="900" loading="lazy" />
  <figcaption>Look at her headscarf.</figcaption>
</figure>

"Go on, what colour is it?" says Osk. "I can't tell. Never could. Is it good?"

[Neris wears whatever you hung last](https://github.com/nearbycoder/every-color-overboard/blob/f40f8ce/src/work.blood#L287-L292). People on the quay wear [whatever's hanging nearest to them](https://github.com/nearbycoder/every-color-overboard/blob/f40f8ce/docs/play/js/world/folk.js#L1-L2). So put three up and then have a look at who's walking past.

## You can put it back

Every neighbour likes something different. The bakery wants lots of colours. The bridge wants everything even, because accountants built it. Nobody ever tells you a print is bad. They just pay you less for it.

You don't have to guess, though. Lift the paper and you'll see what they'd all give you. Then press **Put it back**, which costs nothing, and carry on with the same ink.

These are the same fifteen drops all the way through. The washing line wants swirl.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/every-color-overboard-plain.webp" alt="A print of fifteen round blobs in three rows, yellow, red and blue." width="860" height="579" loading="lazy" />
    <figcaption>Left alone: 40 coins.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/every-color-overboard-comb-1.webp" alt="The same print after one stroke of the comb. The middle row has turned into leaves with little points." width="860" height="579" loading="lazy" />
    <figcaption>Combed across: 53.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/every-color-overboard-comb-2.webp" alt="The same print after two more strokes, up the sheet. The blobs have become feathers and flames that run into each other." width="860" height="579" loading="lazy" />
    <figcaption>And twice up: 66.</figcaption>
  </figure>
</div>

The comb's called **Ilaria's Comb**. It was your aunt's, it's been in the pawnshop, and it costs 12 coins. Get that before anything else.

The coins aren't the only thing on the card. Each neighbour does you a favour as well. The washing line [tells next door](https://github.com/nearbycoder/every-color-overboard/blob/f40f8ce/src/gifts.blood#L6-L13), so you get two walls out of one print. The fishmonger puts four drops in your next tray for you. You can only pick one.

## There isn't a picture

The game never saves a print as a picture. [It keeps a list of what you did](https://github.com/nearbycoder/every-color-overboard/blob/f40f8ce/src/marble.blood#L3-L14): a drop here, a comb there.

To find out what colour a bit of wall should be, it starts at the finished paper and goes back through your list. Undo the last stroke, then the one before that, until it lands inside a drop. [That's the colour](https://github.com/nearbycoder/every-color-overboard/blob/f40f8ce/src/marble.blood#L138-L182).

It means a print is just as sharp on a palace as it is on a scarf. The sums for the drops come from a paper called [*Mathematical Marbling*](https://github.com/nearbycoder/every-color-overboard/blob/f40f8ce/CREDITS.md#reading).

Real marbling is a lot older. In Turkey it's called ebru, and [UNESCO says](https://ich.unesco.org/en/RL/ebru-turkish-art-of-marbling-00644) it takes at least two years to learn the basics. The game has a book of 14 real patterns, and two more that only exist in Lacuna. It [goes by how you made the print](https://github.com/nearbycoder/every-color-overboard/blob/f40f8ce/src/patterns.blood#L3-L24) and not by what it looks like.

Those fifteen plain blobs up there? That's one of them. It's called Battal, and the trick is to leave it alone.

## Then it rains

You can get help. Pots drip by themselves and a frame over the tray repeats your last stroke. Pim is nine and will copy your print with a great many extra dots. Sabela owns a ruler.

<figure>
  <img src="/images/games/every-color-overboard-rain.webp" alt="The market canal at night in heavy rain, with confetti still falling. The windows are lit and marbled prints cover the walls, boats and mooring poles." width="1600" height="900" loading="lazy" />
  <figcaption>Carnival night. Take a good look at it.</figcaption>
</figure>

On Carnival night the rain takes every wall back to white. You keep your tools and one print, on a banner, and the next bit of canal is bigger. There are 56 places to dress and 130 upgrades, and four guilds you can leave whenever you like.

Something made the colour go. I'm not telling you what.

Test players run by a script finished the story in about one to two and a half hours. You'll probably take longer, because you'll stop to look at things. There are twelve letters to answer afterwards.

On a phone, tap to drop and drag to comb. On a keyboard, move with the arrows, then **Space** drops, **X** combs, **Enter** lifts and **Z** undoes. On a controller it's **A**, **X**, **Y** and **B**. The menu has captions, bigger text, higher contrast, less motion and a setting so you don't have to hold anything down.

Touch and controllers have only been tested with simulated ones so far. If yours does something odd, [tell me](https://github.com/nearbycoder/every-color-overboard/issues).

Every Color Overboard was built with Claude Code, and it's the second of eight games in a set called Idle Hands. The others are [Sweet Tether](/games/sweet-tether/), [Open Late](/games/open-late/), [No Stuffing Left Behind](/games/no-stuffing-left-behind/), [Hurry Hard](/games/hurry-hard/), [Short Wick, Long Night](/games/short-wick-long-night/), [Mind the Varnish](/games/mind-the-varnish/) and [One Small Notch](/games/one-small-notch/). [Blood](https://blood-lang.org/) works out the ink in WebAssembly and [Three.js](https://threejs.org/) draws it. The voices, the music and most of the noises came from OpenAI's audio tools. There's a [list of what made what](https://github.com/nearbycoder/every-color-overboard/blob/f40f8ce/CREDITS.md).

[Every Color Overboard by nearbycoder](https://github.com/nearbycoder/every-color-overboard) has MIT-licensed code and original media under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/every-color-overboard/media/trailer.txt).
