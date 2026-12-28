---
title: "Hemogoblin"
summary: "Gary is a heart and he'd rather you didn't click him. A goblin in a top hat would like you to click him until the entire universe is full of blood. It's a cartoon, but there's a lot of it."
role: "Creator"
genre: "Idle clicker"
platforms: ["Web"]
engine: "Blood and WebGL2"
createdAt: "2026-12-28T02:21:58Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGL2", "JavaScript", "Web Audio API", "Service Workers", "GitHub Pages"]
link: "https://nearbycoder.github.io/hemogoblin/play/"
website: "https://nearbycoder.github.io/hemogoblin/"
githubLink: "https://github.com/nearbycoder/hemogoblin"
featured: false
accent: "rose"
draft: false
image: "/images/games/hemogoblin.webp"
imageAlt: "Gary, a big red cartoon heart with white gloves, waves his arms in a tiled green cellar. His eyes have gone to black and white spirals and blood is flying everywhere. A speech bubble says: I'm gonna blow! I'm gonna blow! The shop beside him sells Leaky Syringes, Mosquito Interns and Papercut Clerks."
imageCaption: "He did ask nicely."
demoVideos:
  - src: "/videos/games/hemogoblin-play.mp4"
    title: "Thirty-seven seconds of Gary having a bad day"
    caption: "Real play with sound and English captions. The first part's a brand new game. The rest starts from made-up saves, with the zit hurried along so you don't have to wait for it."
    kind: "gameplay"
    captions: "/captions/hemogoblin.vtt"
    poster: "/images/games/hemogoblin-poster.webp"
listen:
  src: "/audio/games/hemogoblin-d0ebcaa631.mp3"
  caption: "Gary, introducing himself."
  transcript: "Hi. I'm Gary. Please don't click me."
---

This is Gary. He's a heart. [Click him](https://nearbycoder.github.io/hemogoblin/play/) and some blood comes out, and with the blood you can buy a syringe that clicks him for you. You can see where this is going and so can he.

<figure>
  <img src="/images/games/hemogoblin-first.webp" alt="Gary early on, hands up and gappy teeth showing, with splashes of red on the green tiles behind him. The counter says 126 drops of blood. The shop only has a Leaky Syringe and a Mosquito Intern in it so far, with two mystery rows greyed out underneath." width="1600" height="900" loading="lazy" />
  <figcaption>About forty-five pokes in. He's coping.</figcaption>
</figure>

If you click quickly his pulse goes up, and [every click's worth more while it's up](https://github.com/nearbycoder/hemogoblin/blob/ec91532/core/game.blood#L227-L228). Keep at it and he goes off like a garden sprinkler. That's an Arterial Spray and the goblin's thrilled about it.

There are twenty businesses, and none of them sound like somewhere you'd want to work. The Mosquito Intern is unpaid. The Clown Hospital has forty surgeons and one tiny ambulance. You get a shelf for each one and they crowd onto it.

<figure>
  <img src="/images/games/hemogoblin-works.webp" alt="The Works tab is open beside Gary. Each business has its own shelf crowded with tiny drawings: syringes, mosquitoes, clerks, children with nosebleeds, yellow leech daycares, blood banks and vampire dentists. The goblin peers over the edge of the pool in a top hat." width="1600" height="900" loading="lazy" />
  <figcaption>Forty syringes, thirty-five interns and a very small HR department.</figcaption>
</figure>

## Don't touch it

Every so often Gary gets a zit. You'll want to deal with it straight away. Don't. [It's worth more the longer you leave it](https://github.com/nearbycoder/hemogoblin/blob/ec91532/core/game.blood#L345-L366), and it goes up with the square, so half ripe is only a quarter as good.

Here's one zit on one Gary, left for three different lengths of time.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/hemogoblin-zit-5.webp" alt="Close-up of Gary's worried face with a small pale yellow lump on his cheek." width="720" height="420" loading="lazy" />
    <figcaption>5 seconds: 2,675 drops.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/hemogoblin-zit-15.webp" alt="The same face. The lump is bigger and yellower and the skin around it has gone pink." width="720" height="420" loading="lazy" />
    <figcaption>15 seconds: 11,876.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/hemogoblin-zit-30.webp" alt="The same face. The lump is about as big as one of his eyes, bright yellow and shiny." width="720" height="420" loading="lazy" />
    <figcaption>30 seconds, fully ripe: 38,002. PUS!</figcaption>
  </figure>
</div>

This Gary was making 253 drops a second, so the patient one got two and a half minutes of blood out of a single pimple. It takes seven pokes to pop. To begin with, 30 seconds is as ripe as they get and waiting longer won't help, which is the only good news Gary gets on this page.

Leeches are the same sort of deal. Each one [drinks a twentieth of what you make](https://github.com/nearbycoder/hemogoblin/blob/ec91532/core/game.blood#L435-L441), and when you pop it you get [all of that back and a fifth more](https://github.com/nearbycoder/hemogoblin/blob/ec91532/core/game.blood#L329-L340). So you're supposed to let him get covered in them.

<figure>
  <img src="/images/games/hemogoblin-leech.webp" alt="Gary stands with several striped purple leeches hanging off his sides and underneath. He isn't enjoying it. The goblin's telling him about the family business. The counter reads more than twelve billion drops of blood." width="1600" height="900" loading="lazy" />
  <figcaption>“Something's hugging me. Why is it hugging me with teeth?”</figcaption>
</figure>

## How much is too much?

The observable universe holds about 7.1 × 10⁸⁷ drops. That's the finish line. On the way there you'll fill a thimble, a bathtub, Loch Ness and the Moon, and the astronauts are furious.

When a Gary's been squeezed enough you can pull the plug. [He loses everything](https://github.com/nearbycoder/hemogoblin/blob/ec91532/core/game.blood#L380-L402) and you keep the iron, which makes the next Gary bleed faster. The next Gary isn't pleased to be here either.

It can be finished, and there are [three robot players](https://github.com/nearbycoder/hemogoblin#maximum-blood) to prove it. The one who pops in three times a day gets there on day 238. The keen one takes 52 days. The one that plays 16 hours a day takes 34, and somebody should ring it.

## He isn't in there

There's no model of Gary in the download. [He's made of equations](https://github.com/nearbycoder/hemogoblin/blob/ec91532/core/sculpt.blood), and the page sculpts him while it loads. The goblin's the same, and the leeches, and the rubber duck. Blood runs down the walls, soaks in and drips into a pool with real waves on it. You can slap the pool.

## Before you wash your hands

Click him, tap him or press **Space**. If your finger gets tired, hold it down and he's poked slowly for you.

If blood's not your thing, there's a Ketchup Mode in the settings. You can also turn off the screen shake, and there are separate volumes for the music, the squelching and the talking.

It saves in your browser, it works offline and you can install it on a phone. “Put me in your pocket,” says the goblin. “It's warm in there.”

The game's been checked in Chrome and Firefox on a computer. If your Gary looks wrong, [tell me](https://github.com/nearbycoder/hemogoblin/issues). Wronger than usual, I mean.

Hemogoblin was built with Claude Code. The rules, the splashing and the sculpting are written in [Blood](https://blood-lang.org/), which is a programming language and not a cry for help. This is a fan project and isn't connected to the people who make it. The voices came from Qwen3-TTS, the squelches from MOSS and the music from ACE-Step, all on one computer. The lettering is [Rubik Wet Paint](https://fonts.google.com/specimen/Rubik+Wet+Paint) and [Grandstander](https://fonts.google.com/specimen/Grandstander).

[Hemogoblin by nearbycoder](https://github.com/nearbycoder/hemogoblin) is under the MIT licence. The stills and the film were made for this page.
