---
title: "The Bellfounder's Debt"
summary: "Catch a giant's hammer on the beat and hit him back with it. Then melt the blow down into a bell that fights next to you."
role: "Creator"
genre: "Rhythm duels"
platforms: ["Web"]
engine: "Blood and Three.js"
createdAt: "2026-12-27T19:24:08Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Three.js", "WebGL2", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/the-bellfounders-debt/play/"
website: "https://nearbycoder.github.io/the-bellfounders-debt/"
githubLink: "https://github.com/nearbycoder/the-bellfounders-debt"
featured: false
accent: "red"
series: "eight-ways-home"
draft: false
image: "/images/games/the-bellfounders-debt.webp"
imageAlt: "Iona, a small figure in a torn red cape with a giant tuning fork, faces an enormous bronze giant. The giant wears a bell for a helmet, holds a hammer and has molten metal pouring from its chest."
imageCaption: "He's here about the money."
demoVideos:
  - src: "/videos/games/the-bellfounders-debt-trailer.mp4"
    title: "One shift. That's all the city owed"
    caption: "Forty years of overtime in 48 seconds. English captions include the hammers and the bells."
    captions: "/captions/the-bellfounders-debt.vtt"
    poster: "/images/games/the-bellfounders-debt-poster.webp"
    original: "https://nearbycoder.github.io/the-bellfounders-debt/media/trailer-720.mp4"
listen:
  src: "/audio/games/the-bellfounders-debt-0a808b6123.mp3"
  caption: "Iona, the bellfounder."
  transcript: "You can take my wages. You can't have my time."
---

Forty years ago the city borrowed one shift to build a flood wall. The court's been collecting it every morning since. They took the song that means you can go home, so nobody's gone home.

You're Iona. You've got a tuning fork as big as you are. [Go and see the first one](https://nearbycoder.github.io/the-bellfounders-debt/play/).

<figure>
  <img src="/images/games/the-bellfounders-debt-release.webp" alt="Iona stands on a round bronze floor in front of a green giant called the Usher and holds up a glowing fork. The giant's hammer is raised. The screen says Release, let go for a riposte." width="1600" height="900" loading="lazy" />
  <figcaption>That was his. You're about to give it back.</figcaption>
</figure>

He swings a hammer at you. Two gold points slide together at the bottom of the screen, and when they meet you press **Space** and keep holding. That's you catching it. They'll slide together again one beat later. Let go then, and he gets it back in the face.

You've also got to be on the right ring. There are three, on **1**, **2** and **3**, and the one you want is marked.

## Hold on to it

You can just tap. You'll still catch the hammer, but [letting go early hits for 2 or 4 and letting go on the beat hits for 8](https://github.com/nearbycoder/the-bellfounders-debt/blob/0e41d2d/court/duel.blood#L143-L148).

A pretend player with perfect timing beat the Usher both ways. Holding took five catches and twelve and a half seconds. Tapping took eight catches and eighteen seconds.

Don't mash it, either. Swing too early twice on the same hammer and the fork jams.

## Make a bell out of him

Win and you get to melt down his hammer. The first bell's called **Anvil** and it's free.

<figure>
  <img src="/images/games/the-bellfounders-debt-forge.webp" alt="The Shield Choir screen. A green bell called Anvil hangs from a rail and is set to beat 5 out of 8. It's level 2 and deals 4 damage. Below it are the Bailiff's first eight beats. Three more bells are sealed." width="1600" height="900" loading="lazy" />
  <figcaption>Pick a number from one to eight.</figcaption>
</figure>

You choose which beat it rings on, and in the next fight it rings on that beat by itself and hurts whoever's in front of you.

A clean go at the Usher, with five perfect catches and four full returns, pays 22 metal. Spend 14 of it on **Temper** straight away. Your bell hits harder and you can swap what it does.

## Then ring it together

Look at the little row under the numbers. Those are the first eight things the next giant's going to do.

<figure>
  <img src="/images/games/the-bellfounders-debt-unison.webp" alt="The Bailiff, a horned giant with a cleaver, glows as Iona hits back. The word Unison is on the left and the hit is for 17. The Bailiff has only a bit of armor left." width="1600" height="900" loading="lazy" />
  <figcaption>Seventeen. A normal one's about eight.</figcaption>
</figure>

If you do something right on the same beat as your bell, you get a mark. Three marks and your next full return is a big one.

So the number matters. The same pretend player tried Anvil on every beat against the second giant. On 2, 3, 5 or 8 they got a **Unison** out of it nearly every time. On 1, 4 or 6 they had a hundred goes each and never got one.

The bells can't finish anybody off for you. They [always leave one bit of armor](https://github.com/nearbycoder/the-bellfounders-debt/blob/0e41d2d/court/forge.blood#L140-L145), and you have to do that yourself.

## It gets worse

The Bailiff has a cleaver, and you can't catch a cleaver.

<figure>
  <img src="/images/games/the-bellfounders-debt-sweep.webp" alt="The Bailiff raises a cleaver over the rings. The middle and outer rings are red. Iona stands on the inner ring, which is lit up in teal, and the screen says Sweep, safe." width="1600" height="900" loading="lazy" />
  <figcaption>Two of these rings are a bad idea.</figcaption>
</figure>

Two rings go red and you get on the other one. That's all you do. Leave the fork alone.

The one after that has two hammers.

<figure>
  <img src="/images/games/the-bellfounders-debt-pair.webp" alt="The Assayer, a gold giant with scales on its helmet and a hammer in each hand, gets hit for 11. Behind it a feather and a pile of coins hang in two pans. The screen says Pair, outer 3, tap once then outer." width="1600" height="900" loading="lazy" />
  <figcaption>Of course he has.</figcaption>
</figure>

Tap the first and hold the second. By now you've got a few bells going, and it starts to sound like a tune. That's the idea.

There are six giants to begin with. Beat them all and there are two more ways to fight all six, so that's 18 duels. Later on you can save three different sets of bells, put inlays in them and let the crew vote on what helps you next. I'm not telling you about the last performance.

If you've got people watching, turn the sound up and make them clap the beat. You'll find out who can't.

## If you've got no rhythm

Go to Settings and put **Timing grace** on **Relaxed**. You can slow the whole thing down to 60%, turn on **Automatic steps** so you're always on the right ring, or turn on **Infinite life**. If your headphones are a bit behind, there's a tap test to fix that.

It has captions and reduced motion, and it plays with a keyboard, a mouse, touch or a controller. If your computer can't do the 3D, **Light** mode draws it flat. Your bells make metal while you're away, up to 48.

You can play the four bells on [the game's homepage](https://nearbycoder.github.io/the-bellfounders-debt/) too. Somebody's left a mark in the margin.

The Bellfounder's Debt was built with Codex. [Blood](https://blood-lang.org/) decides every catch, every bell and every bit of armor in WebAssembly, and [Three.js](https://threejs.org/) builds the giants. OpenAI ImageGen painted the [court and the people in it](https://github.com/nearbycoder/the-bellfounders-debt/blob/0e41d2d/docs/prompts.md), and OpenAI Sound made the [music, the hammers and the voices](https://github.com/nearbycoder/the-bellfounders-debt/blob/0e41d2d/docs/audio-prompts.json).

[The Bellfounder's Debt by nearbycoder](https://github.com/nearbycoder/the-bellfounders-debt) has MIT-licensed code and [original media](https://github.com/nearbycoder/the-bellfounders-debt/blob/0e41d2d/CREDITS.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page.
