---
title: "Blood XR"
summary: "An engine for making VR and AR worlds that open from a link. No headset? A mouse or a finger will do."
role: "Creator"
createdAt: "2026-12-23T15:34:14Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebXR", "WebGL2", "WebGPU", "JavaScript", "Node.js"]
link: "https://bloodxr.com"
githubLink: "https://github.com/nearbycoder/blood-xr"
featured: false
accent: "red"
draft: false
image: "/images/projects/blood-xr-atrium-2.webp"
imageAlt: "A grand hall of dark red marble and gold arches with Blood XR written across the ceiling. A glowing red tree stands in front of a tall window, reflected in a long pool."
imageCaption: "The Atrium. It's a building about the engine."
---

Getting somebody to try a thing in VR usually starts with an app store, an account and a download. I'd like it to start with a link.

**Blood XR** is an engine for that. You write a world once. On a headset you're standing in it. On a phone or a laptop you're looking into it, and a pinch, a trigger, a click and a fingertip all count as the same grab.

[Go and poke at some worlds](https://bloodxr.com).

## Things to put your hands in

There are twenty on the site. You can pick one from a list, or start in the hall, where each has a small model on a shelf and you walk up to the one you want.

<figure>
  <img src="/images/projects/blood-xr-court.webp" alt="The dark red hall with curved shelves of small models in front of the glowing tree. One shelf is labeled Play and one Wander, with names such as Nine Pints, Noctule and Heart." width="1280" height="720" loading="lazy" />
  <figcaption>Games on the left. Birds on the right.</figcaption>
</figure>

<div class="project-media-gallery">
  <figure><img src="/images/projects/blood-xr-murmuration-2.webp" alt="A flock of starlings turns in a pink sky at sunset over the frame of an old pier. Words over the water say Move to lead them, press to scatter them." width="1280" height="720" loading="lazy" /><figcaption>Murmuration. Point, and the birds follow.</figcaption></figure>
  <figure><img src="/images/projects/blood-xr-heart-2.webp" alt="A model heart cut open to show the inside, floating over a panel that reads 66 beats a minute and has switches to slice it and take it apart." width="1280" height="720" loading="lazy" /><figcaption>Heart. Tap it in rhythm and it keeps your pace.</figcaption></figure>
</div>
<div class="project-media-gallery">
  <figure><img src="/images/projects/blood-xr-noctule-2.webp" alt="A clock tower over a town at night between two red bat wings, with rings of sound spreading from it and glowing blue outlines on the nearest roofs." width="1280" height="720" loading="lazy" /><figcaption>Noctule. You're the bat.</figcaption></figure>
  <figure><img src="/images/projects/blood-xr-workbench-2.webp" alt="A wooden workbench with a winding line of dominoes that have started to fall, a ramp, and a tower of blocks on a brass ring." width="1280" height="720" loading="lazy" /><figcaption>Workbench. Dominoes.</figcaption></figure>
</div>

You can also scoop blood out of a basin and pour it back, or draw veins in the air that carry on growing after you stop.

Thirteen of them are games, and [they have a page of their own](/games/blood-xr-games). You can play mini golf through a sleeping giant, or run a ghost train. They have music now, and somebody in each one who talks to you.

I've made some whole games with it too. In [Interior Designer VR](/games/interior-designer-vr) and [Velour Hair Studio](/games/stylist-vr) you make things nicer. In [Forklift Uncertified](/games/forklift-uncertified), [Hold My Beer](/games/hold-my-beer) and [Vital Error](/games/surgeon-vr) you don't. You can go to work in [Mechanic VR](/games/mechanic-vr), [Be Kind, Rewind](/games/rewind-vr), [Bloodmart](/games/bloodmart) or [IT Department From Hell](/games/it-department-from-hell), or get out of the house with [Blood Hunt](/games/blood-hunt), [Veinshot](/games/veinshot) and [Shrunk VR](/games/shrunk-vr).

## Your first one

Once the tools are installed, two commands get you a fairground stall with a stack of blocks and something to throw at it.

<figure>
  <img src="/images/projects/blood-xr-stall-2.webp" alt="A fairground stall with a red and white awning. A ball is about to hit a pyramid of colored blocks on a wooden table, under the words Knock them all off." width="1280" height="720" loading="lazy" />
  <figcaption>The game you get for free.</figcaption>
</figure>

Then you [change something and save](https://github.com/nearbycoder/blood-xr/blob/main/docs/GUIDE.md). About a second later it's changed in the world too. The page doesn't reload, and things stay where you left them. If you're wearing the headset at the time, you don't have to take it off. If you make a mistake, the last version that worked keeps running.

You can also bring your own coding agent in with you. Point at something, say "put a hat on this one," and it knows which one you mean.

## It doesn't know what a browser is

Each world is a single file. The smallest one on the site is about 200 KB.

That file never talks to the headset, or to the web page. The page puts some numbers in a shared bit of memory: where your head is, where your hands are. The world reads them, thinks, and leaves other numbers behind that say what to draw. Those are [already laid out the way the graphics chip wants them](https://github.com/nearbycoder/blood-xr/blob/main/docs/ARCHITECTURE.md#the-contract), so nothing has to be converted on the way.

It's a strict arrangement, and it's on purpose. The world has no idea it's in a browser, so one day it won't have to be.

The other rule I hold it to is that a world that's up and running [doesn't ask for any more memory](https://github.com/nearbycoder/blood-xr/blob/main/docs/ARCHITECTURE.md#rules-for-speed). Tidying up memory is what makes things stutter, and a stutter inside a headset goes straight to your stomach.

## How finished is it?

Early. The way you write for it will change.

Nearly all the testing so far has been in Chrome on a Mac, with a pretend headset for the VR parts. It has been used on one real Quest 3, and I haven't measured how smoothly it runs there. I haven't tried the tools on Linux. [There's a list](https://github.com/nearbycoder/blood-xr/blob/main/docs/HEADSETS.md) of what's known about each headset and what isn't.

Worlds are written in [Blood](https://blood-lang.org/), a new programming language. That one's by other people. Only the XR is mine.
