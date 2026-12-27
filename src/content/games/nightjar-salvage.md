---
title: "Nightjar Salvage"
summary: "You fly a little tug with a big winch. Grab a bit of dead spaceship, swing it round and let go at something. Then somebody calls for help."
role: "Creator"
genre: "Space salvage shooter"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T16:50:54Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/nightjar-salvage/play/"
website: "https://nearbycoder.github.io/nightjar-salvage/"
githubLink: "https://github.com/nearbycoder/nightjar-salvage"
featured: false
accent: "lime"
series: "eight-ways-home"
draft: false
image: "/images/games/nightjar-salvage.webp"
imageAlt: "A chunky white and orange space tug with two big claws swings a broken rocket engine on a bright green cable. Sparks fly off it. There's an orange planet below and a wrecked space station behind."
imageCaption: "It's not littering if you hit something."
demoVideos:
  - src: "/videos/games/nightjar-salvage-trailer.mp4"
    title: "They paid us by the ton"
    caption: "One of the breakers tells you about the job in 42 seconds. It gives away a bit more of the story than I do. English captions include the engines, the radio and the metal tearing."
    captions: "/captions/nightjar-salvage.vtt"
    poster: "/images/games/nightjar-salvage-poster.webp"
    original: "https://nearbycoder.github.io/nightjar-salvage/media/trailer-720.mp4"
listen:
  src: "/audio/games/nightjar-salvage-f9a711d155.mp3"
  caption: "Mara, as soon as you pick her up."
  transcript: "I can still fly. Give me a seat."
---

There's half an engine floating next to your ship and two robots with cutters that don't like you. You haven't got a gun. [Off you go](https://nearbycoder.github.io/nightjar-salvage/play/).

Hold **Space**. Your winch grabs the nearest bit of wreckage and starts swinging it round you.

<figure>
  <img src="/images/games/nightjar-salvage-swing.webp" alt="A small tug above an orange planet has a broken engine on a green cable. A line of white dots runs from the engine to a red machine with brackets round it. The label on the engine says swing." width="1599" height="900" loading="lazy" />
  <figcaption>Don't let go yet.</figcaption>
</figure>

The dots show you where it'll go. Keep holding for about two seconds, until it all turns green.

<figure>
  <img src="/images/games/nightjar-salvage-green.webp" alt="The engine has swung round underneath the tug. The cable, the dots and the brackets on the red machine are bright green now and the label says release." width="1599" height="900" loading="lazy" />
  <figcaption>Now.</figcaption>
</figure>

Let go. Bye, robot.

You've got just over half a second of green. If you miss it, keep holding and it'll come round again.

## Why bother waiting

You can throw it early. These first two only need one hit, so it still works.

But a green throw is a **hot cast**. It [goes through the first thing it hits](https://github.com/nearbycoder/nightjar-salvage/blob/a208a47/nightjar/combat.blood#L302-L312) and keeps going, and it makes a bang that hurts anything close by. Later on there are things with armour on the front, and power sockets that won't do anything unless it's hot.

If you get both robots in two throws and one of them's hot, you get three extra alloy. That's more than the job pays.

If you're flying at the thing when you let go, it says **DRIVE**. That does triple damage. You're also flying at the thing.

Hang on to a wreck if they're shooting at you. It blocks shots. You do have to throw it in the end, though.

## Get the green box

The first robot you break drops a green box.

<figure>
  <img src="/images/games/nightjar-salvage-core.webp" alt="A green box marked Core, 32 seconds, floats where the red machine was. A dotted blue line runs to it from the tug. Fenn on the radio says see the green box, pick it up before we lose it." width="1599" height="900" loading="lazy" />
  <figcaption>Press E and the tug goes and gets it.</figcaption>
</figure>

It's only there for 32 seconds. Once you've got the other robot too, you've got 12 at most. So go and get it, because this is the good bit.

<figure>
  <img src="/images/games/nightjar-salvage-choice.webp" alt="A screen called Route the flux coil with two cards. Bolt to tug gives a magnetic scoop that pulls drifting cargo from 55 metres farther away. Send to caravan gives a salvage skiff that brings cores, alloy and patches back to the tug. Both are permanent." width="1206" height="928" loading="lazy" />
  <figcaption>You can't have both. Sorry.</figcaption>
</figure>

You can bolt it onto your own ship, or [give it away and get a little friend](https://github.com/nearbycoder/nightjar-salvage/blob/a208a47/nightjar/fleet.blood#L87-L101).

I'd get the friend. It flies off and picks things up while you're busy throwing engines about. There are four kinds of box, and the other friends rescue people, stop bullets and shoot back. You can have twelve little ships following you round by the end, and it looks brilliant.

<figure>
  <img src="/images/games/nightjar-salvage-friends.webp" alt="Job seven, above a grey moon. Ten little ships fly around the tug. It's holding a wreck that's gone green and aiming at a machine with a long red laser." width="1599" height="900" loading="lazy" />
  <figcaption>Ten friends. One laser.</figcaption>
</figure>

## Now pull a ferry

Some jobs have a ferry full of people. Fly up to it and it hooks on behind you, and your winch is still free.

<figure>
  <img src="/images/games/nightjar-salvage-tow.webp" alt="The tug has just caught a ferry and a label says tow linked. Four little ships fly behind. There's a blue ring marked gate 01 up ahead, and red machines in the way. Fenn says ease up to that ferry, let the tow line take the weight." width="1599" height="900" loading="lazy" />
  <figcaption>Drive carefully. There are people in that.</figcaption>
</figure>

You've got to get it through the blue rings. It's [the ferry that has to go through](https://github.com/nearbycoder/nightjar-salvage/blob/a208a47/nightjar/fleet.blood#L145-L162), not you. So aim past the ring and let it swing in after you.

Some of the later jobs have gravity as well. Your throws bend. The dots know about it, so trust the dots.

## Get another ship

You can print three more tugs with the alloy you've earned.

<figure>
  <img src="/images/games/nightjar-salvage-yard.webp" alt="The shipyard. Nightjar is in service. Kite costs 6, Atlas costs 18 and Daybreak costs 34. Each one has a little picture and a note about what it's good at." width="1206" height="1104" loading="lazy" />
  <figcaption>Save up for the blue one.</figcaption>
</figure>

**Kite** is quick but it breaks sooner. **Atlas** is slow and throws really hard. **Daybreak** makes anything you're holding go hot after 1.1 seconds, so you don't have to wait for the swing.

If you blow up, you only lose what you picked up on that job. You keep your ships, your friends and your upgrades.

## Somebody's on the radio

On the third job a voice says "This is Mara, lifeboat nine. Can anyone hear me?"

I'm not telling you any more than that. There are fifteen jobs, and you should go and find out.

When you've done them all you can take contracts for as long as you like. **Redline** contracts pay double, but there's a lock you can only break with a DRIVE throw. Good luck.

If it's too fast, put **Harbor** on in Settings. The robots slow down and your throws go hot if you just keep holding. There's also a setting to tap twice so you don't have to hold anything. It works with a keyboard, a mouse, touch or a controller, and there are captions and reduced motion.

[The game's homepage](https://nearbycoder.github.io/nightjar-salvage/) has a winch you can practise on, and nobody shoots at you there.

Nightjar Salvage was built with Codex. [Blood](https://blood-lang.org/) works out the swinging, the gravity and the robots in WebAssembly, and Canvas 2D draws them. OpenAI ImageGen painted [the cover](https://github.com/nearbycoder/nightjar-salvage/blob/a208a47/art/cover-prompt.md), and OpenAI Sound made the [music, the noises and the voices](https://github.com/nearbycoder/nightjar-salvage/blob/a208a47/art/sound-direction.md).

[Nightjar Salvage by nearbycoder](https://github.com/nearbycoder/nightjar-salvage) has MIT-licensed code and [original media](https://github.com/nearbycoder/nightjar-salvage/blob/a208a47/MEDIA.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page.
