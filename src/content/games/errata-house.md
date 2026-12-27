---
title: "Errata House"
summary: "You're a footnote that got crossed out and ran off. Fold the pages of a book to get across the gaps, and don't let the red pencil catch up."
role: "Creator"
genre: "Folding puzzle"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T19:34:06Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/errata-house/play/"
website: "https://nearbycoder.github.io/errata-house/"
githubLink: "https://github.com/nearbycoder/errata-house"
featured: false
accent: "orange"
series: "eight-ways-home"
draft: false
image: "/images/games/errata-house.webp"
imageAlt: "A small black ink blob with big eyes and a long red scarf runs across an open book. A giant red pencil scribbles right behind. There's a spooky house on the hill and letters are flying about."
imageCaption: "Run. That pencil's got an editor."
demoVideos:
  - src: "/videos/games/errata-house-trailer.mp4"
    title: "Then a footnote grew legs"
    caption: "The Editor complains about you for 56 seconds. English captions include the paper, the press and the ink."
    captions: "/captions/errata-house.vtt"
    poster: "/images/games/errata-house-poster.webp"
    original: "https://nearbycoder.github.io/errata-house/media/trailer-720.mp4"
listen:
  src: "/audio/games/errata-house-8995cec626.mp3"
  caption: "The Editor, seeing you again."
  transcript: "I distinctly remember deleting you."
---

"I distinctly remember deleting you." That's the first thing anybody says to you in this game.

You're a footnote. You've got legs, a scarf and no sentence to go back to, because somebody cut a whole family out of this book and you fell out with them. [Go and find out who did it](https://nearbycoder.github.io/errata-house/play/).

<figure>
  <img src="/images/games/errata-house-aboard.webp" alt="A puzzle made of paper tiles in front of dark bookshelves. The footnote stands on an orange strip on the left. A dotted outline shows where it will land on the other side of a gap, next to a letter M with wings. The hint says you'll ride the strip." width="1600" height="900" loading="lazy" />
  <figcaption>Stay on the orange bit. Trust me.</figcaption>
</figure>

There's a gap in the first page and the letter M is on the other side. Walk onto the orange strip with the arrow keys. Now press **1**.

<figure>
  <img src="/images/games/errata-house-flip.webp" alt="The orange strip is standing on its edge halfway over the fold. The footnote is up in the air above it with only its head and scarf showing." width="1600" height="900" loading="lazy" />
  <figcaption>Wheeeee.</figcaption>
</figure>

The paper lifts up, flips over the fold and lands on the far side. [Whoever's standing on it goes too](https://github.com/nearbycoder/errata-house/blob/3cd9def/engine/src/geometry.blood#L74-L76).

You could fold it first and walk over the top like a normal person. The quickest you can finish that page on foot is eleven turns. If you ride the paper it's six. I'll let you work out the rest.

If you're not sure where a strip's going to land, press **V** and it'll show you.

## The red pencil

Everything's nice and calm for three pages. Then the Editor sends the **Redactor**.

<figure>
  <img src="/images/games/errata-house-redactor.webp" alt="Page four, The Red Pencil. A stubby red pencil with legs stands in the middle of the paper. The footnote is on the left. There's a letter A at the top, a door on the right and two blue circles with a section mark on them." width="1600" height="900" loading="lazy" />
  <figcaption>It's got six legs and it's looking for you.</figcaption>
</figure>

It takes a step every other turn and it [always takes the shortest way](https://github.com/nearbycoder/errata-house/blob/3cd9def/engine/src/geometry.blood#L96-L98) to you. Nothing moves until you do, so you can sit there and think for as long as you like. If you just press wait over and over, it gets you on turn 20.

It has to walk on the same paper as you, though. Fold a strip away and it can't get across. The blue circles are in the margin, and it isn't allowed in the margin. You can also slip from one blue circle to the other.

## Mind the ink

Then there's a spout.

<figure>
  <img src="/images/games/errata-house-spout.webp" alt="Page five, A Spill in the Hall. The footnote stands on an orange strip next to a small spout that squirts blue ink to the left. The footnote says these are my good shoes." width="1600" height="900" loading="lazy" />
  <figcaption>Stand on the spout. Never stand in front of it.</figcaption>
</figure>

It's stuck to one of the strips, so when you fold the strip the ink goes the other way. It'll blot you if you're in it. It'll blot the pencil too, so have a think about that.

## You can always undo

Press **Z** and you go back one turn. It's free and you can keep pressing it. If the pencil gets you, press it anyway and you haven't been got.

So try the silly idea first. It's a good one to play with other people watching for the same reason. Somebody always says "no, fold B" and you can just go and see.

## Put the letters to work

Every letter you save gets a job at the **Vale Press**. They print ink, two drops a minute each, and they keep going for up to two hours while you're away.

<figure>
  <img src="/images/games/errata-house-press.webp" alt="The Vale Press with 70 ink and 7 letters making 14 ink a minute. Dash is already printed. Comma costs 12, Ampersand 18, Twin rollers 25, Ditto 38, Exclamation 48, River silk 60 and Damson silk 90." width="792" height="836" loading="lazy" />
  <figcaption>The comma makes the pencil pause. Of course it does.</figcaption>
</figure>

Get the flower as well as the door on page one and you've got nine drops. **Dash** costs five. It lets you jump two squares once on every page.

After that, get the **Ampersand**. It prints gold bridges, and some of them are on pages you've already finished. **Exclamation** lets you get caught once and stuns the pencil.

Undo doesn't touch any of this. [Your turn goes back and your upgrades stay](https://github.com/nearbycoder/errata-house/blob/3cd9def/engine/src/press.blood#L3-L4).

## How much book is there

The story's twelve pages. There are four more in the margins when you've finished it, and sixteen **Night proofs** that you print yourself with ink. Each one's got a flower and a number of turns to beat.

I won't say what happened to the family. Read the notes at the end of each page. Somebody keeps leaving wet boots about.

If you're stuck, the **Hint** button will give you one safe step. You can make the pencil slower in Settings, or have it only move when you wait. There's high contrast, reduced motion and captions, and every room can be read out as words. It works with a keyboard, a mouse, touch or a controller.

[The game's homepage](https://nearbycoder.github.io/errata-house/) has footnotes too. Try moving them.

Errata House was built with Codex. [Blood](https://blood-lang.org/) works out every fold, the pencil and the ink in WebAssembly, and Canvas 2D draws the paper. OpenAI ImageGen made the [cover, the rooms and the pictures in the notes](https://github.com/nearbycoder/errata-house/blob/3cd9def/docs/art.md), and OpenAI Sound made the [music, the paper noises and the Editor](https://github.com/nearbycoder/errata-house/blob/3cd9def/docs/production.md).

[Errata House by nearbycoder](https://github.com/nearbycoder/errata-house) has MIT-licensed code and [original media](https://github.com/nearbycoder/errata-house/blob/3cd9def/CREDITS.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page.
