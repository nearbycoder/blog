---
title: "Blood Web Games"
summary: "Forty little games full of liquid that really slops about. There's pinball inside a heart, mini golf with a blood cell and an ambulance that runs on the stuff. You'll lose most of them, and they've each thought of something to say about it."
role: "Creator"
genre: "Arcade collection"
platforms: ["Web"]
engine: "Blood and WebGL2"
createdAt: "2026-12-28T01:57:53Z"
year: "2026"
stack: ["Blood", "blood-web", "WebAssembly", "WebGL2", "GitHub Pages"]
link: "https://nearbycoder.github.io/blood-web-games/"
githubLink: "https://github.com/nearbycoder/blood-web-games"
featured: false
accent: "red"
draft: false
image: "/images/games/blood-web-games.webp"
imageAlt: "The front page of Blood Web Games. The word BLOOD is written in fat, shiny, dark red letters like balloons on white tiles, with Web Games underneath. Below is a button that says Pick one for me and the first row of games. A red pool is rising along the bottom edge."
imageCaption: "You can stick your finger in the logo."
demoVideos:
  - src: "/videos/games/blood-web-games-play.mp4"
    title: "Eighteen of them in thirty-five seconds"
    caption: "Real play with sound, three games at a time. A script's playing and it isn't very good at some of them. There's no talking."
    kind: "gameplay"
    poster: "/images/games/blood-web-games-poster.webp"
---

Here are [forty small games](https://nearbycoder.github.io/blood-web-games/) and they're all wet. You tap, aim or steer, something bursts, and the red stuff runs down and joins the puddle at the bottom.

<figure>
  <img src="/images/games/blood-web-games-forty.webp" alt="Forty small pictures in a grid of eight by five, one for each game. They include coloured cells piling up in a jar, test tubes, a heart on a string, a stack of bone slabs, a claw machine full of organs, a pinball table, a curled-up leech, air hockey and an ambulance upside down on a hill." width="1600" height="750" loading="lazy" />
  <figcaption>All forty, being played by a script. Two of them had just been lost.</figcaption>
</figure>

They come in four sorts. Eight are for thinking, ten need one tap, ten are for aiming and twelve are for steering. If you can't choose, there's a button that says Pick one for me.

## It does pour

The liquid's made of [particles that shove each other when they're crowded and cling when they're not](https://github.com/nearbycoder/blood-web-games/blob/4294683/pkg/kit/fluid.blood#L1-L3). So it drips and pools and slops over the side, and some of the games are about nothing else.

In [Transfusion](https://nearbycoder.github.io/blood-web-games/transfusion/) you draw a line and the blood runs down it. If you draw a bad line, you get to watch it miss. [Goblet](https://nearbycoder.github.io/blood-web-games/goblet/) gives you a cup and a leaky ceiling. Whatever you don't catch [makes the flood come up](https://github.com/nearbycoder/blood-web-games/blob/4294683/pkg/arcade/goblet.blood#L69-L70), and if you hurry you'll slosh out what you did.

Even the front page has a pool on it. Scroll about and it swills.

## Sorry, you've clotted

You're going to lose these a lot, so somebody's put the effort in. Each game has its own way of telling you.

- [Clot](https://nearbycoder.github.io/blood-web-games/clot/), where you drop cells into a jar and matching ones join up: **The jar clotted**
- [Leech](https://nearbycoder.github.io/blood-web-games/leech/), where you get longer every time you drink: **Tied in a knot**
- [Skeleton](https://nearbycoder.github.io/blood-web-games/skeleton/), where you pile up bones: **Bone pile collapsed**
- [Scalpel](https://nearbycoder.github.io/blood-web-games/scalpel/), where you slice what flies up: **You cut a virus open**
- [Goblet](https://nearbycoder.github.io/blood-web-games/goblet/) again: **You are in over your head**

[Airlift](https://nearbycoder.github.io/blood-web-games/airlift/) has three, because you can land too hard, hit the building or miss the city completely.

## Where to start

Try [Chain Reaction](https://nearbycoder.github.io/blood-web-games/chain/) first. You get one tap a level. One cell bursts, and anything that touches the splat bursts too. Then you sit there willing the last one to drift into it.

[Ventricle](https://nearbycoder.github.io/blood-web-games/ventricle/) is pinball. [Snip](https://nearbycoder.github.io/blood-web-games/snip/) has a heart hanging on threads, and you cut them so it swings into a bucket. [Stretcher](https://nearbycoder.github.io/blood-web-games/stretcher/) has hearts jumping out of a building, and you bounce them along to the ambulance. Then you can drive the [ambulance](https://nearbycoder.github.io/blood-web-games/ambulance/), which goes over the hills until it runs out of blood or lands on its roof. Yes, it runs on blood.

## It's all one small file

All forty games are in [one WebAssembly module](https://github.com/nearbycoder/blood-web-games/tree/4294683/pkg/play), and the name of the page decides which one you get. Opening Leech from scratch downloaded less than 0.3 MB. There are single pictures on this blog that weigh more.

There aren't any accounts. Your best scores stay in your browser.

## How to play forty games

Use a mouse, a finger or the keyboard. The arrows aim, **Space** does the thing and **R** starts again. Each page tells you what the thing is.

All forty have been opened and played by a script in Chrome on a computer. That's not the same as being any good at them. If one's broken, [tell me which](https://github.com/nearbycoder/blood-web-games/issues).

Blood Web Games was built with Claude Code. It's written in [Blood](https://github.com/anomalyco/blood), a programming language, with [blood-web](https://github.com/anomalyco/blood-web) by Anomaly. That's why everything's red. The lettering is [Bagel Fat One](https://fonts.google.com/specimen/Bagel+Fat+One) and [Figtree](https://fonts.google.com/specimen/Figtree).

[Blood Web Games by nearbycoder](https://github.com/nearbycoder/blood-web-games) is under the MIT licence. The stills and the film were made for this page.
