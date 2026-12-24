---
title: "Blood of Duty"
summary: "A five-a-side shooter where everyone is made of blood and the guns are loaded with body parts. Finger bones, eyeballs and hearts, in that order."
role: "Creator"
genre: "First-person shooter"
platforms: ["Web"]
engine: "Custom WebGPU"
createdAt: "2026-12-23T03:56:15Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGPU", "WGSL", "JavaScript", "GitHub Pages"]
link: "https://nearbycoder.github.io/blood-of-duty/play/"
website: "https://nearbycoder.github.io/blood-of-duty/"
githubLink: "https://github.com/nearbycoder/blood-of-duty"
featured: false
accent: "red"
draft: false
image: "/images/games/blood-of-duty.webp"
imageAlt: "First-person view of a rifle fed with bones, firing at a soldier across a yard. The sky is red, blood runs down the walls and drips on the visor, and city blocks stand behind."
imageCaption: "It's raining again."
---

Ward 9 needs donors.

**Blood of Duty** is a five-a-side shooter against bots. Everybody in it is made of blood, and there's a limited amount of that. You're on Arterial, in the dark kit. The other side is Venous. First to sixty wins, or whoever's ahead after eight minutes.

You'll have worked out from the title that it's very gory.

<div class="project-media-gallery">
  <figure><img src="/images/games/blood-of-duty-arterial.webp" alt="A soldier in a dark helmet aims a rifle. Half the skin of the face is gone, down to the muscle and one round eye." width="1360" height="765" loading="lazy" /><figcaption>Arterial. That's us.</figcaption></figure>
  <figure><img src="/images/games/blood-of-duty-venous.webp" alt="A soldier with gray skin and a pale helmet aims a rifle, with one side of the face torn open." width="1360" height="765" loading="lazy" /><figcaption>Venous. That's them. It's hard to be sure.</figcaption></figure>
</div>

## Loaded with people

[Report for duty](https://nearbycoder.github.io/blood-of-duty/play/). You get three guns.

The **Knuckler** is a rifle that fires finger bones. The **Optic Nerve** is a scattergun full of eyeballs, and they bounce. The **Aorta Cannon** lobs a heart, which lands and then bursts.

<div class="project-media-gallery">
  <figure><img src="/images/games/blood-of-duty-optic.webp" alt="First-person view of a scattergun with eyeballs racked along its side, firing a cluster of eyeballs across the yard." width="1360" height="765" loading="lazy" /><figcaption>They can't see you if you've already shot them.</figcaption></figure>
  <figure><img src="/images/games/blood-of-duty-aorta.webp" alt="First-person view of a revolving launcher firing a large wet heart past tiled steps under a red sky." width="1360" height="765" loading="lazy" /><figcaption>From the bottom of mine.</figcaption></figure>
</div>

When you run out of parts, there's the blood bag. **V** slaps somebody with it and **G** throws it. Run over a loose one and you drink it, which is how you heal. Take five people out in one life and you can press **F** to have sixteen of them dropped from the sky.

About once a minute the weather turns and it rains blood. You'll want to wipe your visor.

<figure>
  <img src="/images/games/blood-of-duty-storm.webp" alt="The arena under a red sky. A glass tank of blood stands on a tiled block among stained sandbags, and blood pools across the yard." width="1360" height="765" loading="lazy" />
  <figcaption>Ward 9, partly cloudy.</figcaption>
</figure>

## Holes don't stay small

Soldiers come with skin on. Every hit [tears a hole in it](https://github.com/nearbycoder/blood-of-duty/blob/main/src/game.blood#L551-L570), roughly where the shot went in, and two scraps of it flap off.

The hole isn't stored as a point in space, because the soldier will have moved by the next frame. It's stored as directions: which part of the body, how far along it, how far around, and how wide it is so far. That way a hole in a forearm stays in the forearm wherever the arm goes.

Then it [spreads](https://github.com/nearbycoder/blood-of-duty/blob/main/src/carnage.blood#L205-L209). It starts about four centimeters wide and eases outward, quickly at first, until you can see what's underneath. Each soldier keeps eight. If you see one of them walking around with a full set, somebody's been wasting ammunition.

There are no model, texture or audio files in the game. It works out the concrete, the skin and the sound for itself. Before you walk in, it takes a picture of the arena, dry and then raining, and uses that to light everything.

## Donate

[Play it in your browser](https://nearbycoder.github.io/blood-of-duty/play/). You need a computer with WebGPU and either a controller or a mouse and keyboard. There's no phone version. It times a few frames while it loads, picks how pretty to be, and keeps adjusting. There's a slider if you disagree.

Everything that makes it a game is written in [Blood](https://blood-lang.org/), which is a real programming language and which somebody else made.

The title is a joke about *Call of Duty*. This game has no connection to Activision or the makers of that one, and uses none of their work.
