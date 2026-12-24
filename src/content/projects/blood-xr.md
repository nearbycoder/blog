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
image: "/images/projects/blood-xr.webp"
imageAlt: "A grand hall of dark red marble and gold arches with Blood XR written across the ceiling. A glowing red tree stands in front of a tall window, reflected in a long pool."
imageCaption: "The Atrium. It's a building about the engine."
---

Getting somebody to try a thing in VR usually starts with an app store, an account and a download. I'd like it to start with a link.

**Blood XR** is an engine for that. You write a world once. On a headset you're standing in it. On a phone or a laptop you're looking into it, and a pinch, a trigger, a click and a fingertip all count as the same grab.

[Go and poke at some worlds](https://bloodxr.com).

## Things to put your hands in

There are twenty on the site.

<div class="project-media-gallery">
  <figure><img src="/images/projects/blood-xr-crusher.webp" alt="A rusty red car between two yellow hydraulic arms in a dark factory, seen from behind the controls." width="1360" height="850" loading="lazy" /><figcaption>Breaker 09. Feed the car to the rollers.</figcaption></figure>
  <figure><img src="/images/projects/blood-xr-murmuration.webp" alt="A flock of starlings turns over calm water at sunset beside the frame of an old pier." width="1360" height="850" loading="lazy" /><figcaption>Murmuration. Point, and the birds follow.</figcaption></figure>
</div>
<div class="project-media-gallery">
  <figure><img src="/images/projects/blood-xr-heart.webp" alt="A model heart floats in a dark round hall over a panel that reads 66 beats a minute and has switches to slice it and take it apart." width="1360" height="850" loading="lazy" /><figcaption>Heart. Tap it in rhythm and it keeps your pace.</figcaption></figure>
  <figure><img src="/images/projects/blood-xr-workbench.webp" alt="A wooden workbench with a winding line of dominoes, colored blocks, a ramp and a white ring to build a tower on." width="1360" height="850" loading="lazy" /><figcaption>Workbench. Dominoes.</figcaption></figure>
</div>

<div class="project-media-gallery">
  <figure><img src="/images/projects/blood-xr-nine-pints.webp" alt="A fairground at sunset with green mini golf holes laid out on a striped floor, strings of lights and a giant in a red top hat asleep in the middle." width="1360" height="850" loading="lazy" /><figcaption>Nine Pints. Mini golf through a sleeping giant.</figcaption></figure>
  <figure><img src="/images/projects/blood-xr-noctule.webp" alt="A mountain town at night seen from the air, with a clock tower, lit windows and a full moon. Two red bat wings reach in from the sides." width="1360" height="850" loading="lazy" /><figcaption>Noctule. You're the bat.</figcaption></figure>
</div>

You can also scoop blood out of a basin and pour it back, draw veins in the air that carry on growing after you stop, or defend a castle with a bow.

I've made some whole games with it too: [Blood Hunt](/games/blood-hunt), [Veinshot](/games/veinshot), [Mechanic VR](/games/mechanic-vr), [Velour Hair Studio](/games/stylist-vr), [Interior Designer VR](/games/interior-designer-vr), [Be Kind, Rewind](/games/rewind-vr) and [Hold My Beer](/games/hold-my-beer).

## Your first one

Once the tools are installed, two commands get you a fairground stall with a stack of blocks and something to throw at it.

<figure>
  <img src="/images/projects/blood-xr-stall.webp" alt="A fairground stall with a red and white awning. A pile of colored blocks stands on a wooden table under the words Knock them all off." width="1280" height="720" loading="lazy" />
  <figcaption>The game you get for free.</figcaption>
</figure>

Then you [change something and save](https://github.com/nearbycoder/blood-xr/blob/main/docs/GUIDE.md). About a second later it's changed in the world too. The page doesn't reload, and things stay where you left them. If you're wearing the headset at the time, you don't have to take it off. If you make a mistake, the last version that worked keeps running.

You can also bring your own coding agent in with you. Point at something, say "put a hat on this one," and it knows which one you mean.

## It doesn't know what a browser is

Each world is a single file. The smallest one on the site is 199 KB.

That file never talks to the headset, or to the web page. The page puts some numbers in a shared bit of memory: where your head is, where your hands are. The world reads them, thinks, and leaves other numbers behind that say what to draw. Those are [already laid out the way the graphics chip wants them](https://github.com/nearbycoder/blood-xr/blob/main/docs/ARCHITECTURE.md#the-contract), so nothing has to be converted on the way.

It's a strict arrangement, and it's on purpose. The world has no idea it's in a browser, so one day it won't have to be.

The other rule I hold it to is that a world that's up and running [doesn't ask for any more memory](https://github.com/nearbycoder/blood-xr/blob/main/docs/ARCHITECTURE.md#rules-for-speed). Tidying up memory is what makes things stutter, and a stutter inside a headset goes straight to your stomach.

## How finished is it?

Early. The way you write for it will change.

Nearly all the testing so far has been in Chrome on a Mac, with a pretend headset for the VR parts. It has only just met a real Quest 3. I haven't tried the tools on Linux. [There's a list](https://github.com/nearbycoder/blood-xr/blob/main/docs/HEADSETS.md) of what's known about each headset and what isn't.

Worlds are written in [Blood](https://blood-lang.org/), a new programming language. That one's by other people. Only the XR is mine.
