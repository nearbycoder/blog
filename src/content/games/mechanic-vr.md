---
title: "Mechanic VR"
summary: "A car comes in, the lights dim when the starter clicks, and now it's your problem. A repair shop with 18 made-up vehicles, a lot of bolts and a dyno."
role: "Creator"
genre: "Repair simulation"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T02:14:08Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebGL2", "WebXR", "JavaScript", "GitHub Pages"]
link: "https://nearbycoder.github.io/mechanic-vr/play.html?mode=0"
website: "https://nearbycoder.github.io/mechanic-vr/"
githubLink: "https://github.com/nearbycoder/mechanic-vr"
featured: false
accent: "red"
draft: false
image: "/images/games/mechanic-vr-raven-open.webp"
imageAlt: "A red muscle car with its hood up and its headlights on, in a dark garage with red tool drawers and a big Mechanic VR sign."
imageCaption: "It was like that when it got here."
demoVideos:
  - src: "/videos/games/mechanic-vr-workshop-2.mp4"
    title: "A day at the shop"
    caption: "Forty-seven seconds, from a car that only clicks to the road test. Mack talks a little. English captions cover that and the sounds."
    captions: "/captions/mechanic-vr-2.vtt"
    poster: "/images/games/mechanic-vr-cassini.webp"
    original: "https://nearbycoder.github.io/mechanic-vr/media/workshop.mp4"
listen:
  src: "/audio/games/mechanic-vr-577dd13614.mp3"
  caption: "The pit engineer has thoughts about your starter. A ratchet turns and the wrench clicks at the right torque."
  transcript: "Bay one. The Raven clicks, but it won't crank. See those lights fade? Check the battery voltage. I'll sign the invoice. Nice work."
---

Somebody's brought in a 1971 Morrow Raven 440. The lights dim when the starter clicks. They'd like to know how much.

**Mechanic VR** is a repair shop. You've got $850, a lift, some tools and a customer who's looking at you.

## Find out what's wrong

[Open the shop](https://nearbycoder.github.io/mechanic-vr/play.html?mode=0). Turn the key and listen. It clicks, it won't crank, and the headlights fade while it's trying. Scan it and put a tester on it. It's the battery. It's nice when it's the battery. Later jobs give you three suspects, and you have to pick one and then prove it.

Then loosen the bolts, pull it out, and decide whether to buy a new one or spend the time saving this one. Put it all back in the right order, tighten it until the wrench clicks, and run the car on the dyno to prove it works. The receipt tells you how you did.

<div class="project-media-gallery">
  <figure><img src="/images/games/mechanic-vr-raven-tester.webp" alt="A multimeter reads 10.38 volts beside a circuit test board with labeled points for the battery, fuse, harness and starter motor. A red lead is plugged in at the battery." width="1280" height="720" loading="lazy" /><figcaption>It's the battery.</figcaption></figure>
  <figure><img src="/images/games/mechanic-vr-wheel.webp" alt="An impact wrench on the center of a wheel of a yellow sports car raised on a lift." width="1280" height="720" loading="lazy" /><figcaption>The good part.</figcaption></figure>
</div>

There are 18 vehicles, all made up, from a 1956 farm truck to an electric grand tourer. If you'd like to see what's in one before you touch it, you can pull the whole thing apart in the air.

<figure>
  <img src="/images/games/mechanic-vr-exploded.webp" alt="An exploded view of a car hanging in the garage, with its frame, wheels, brakes, springs, gears and engine parts floating apart." width="1280" height="720" loading="lazy" />
  <figcaption>There are always a few left over.</figcaption>
</figure>

## Eight ways to get dirty

Career is the proper one, where you take jobs, buy equipment and hire people. In Sandbox the parts are free. There's also restoration, where you weld, paint and polish something back to life, and a junkyard where you go looking for something to restore.

<div class="project-media-gallery">
  <figure><img src="/images/games/mechanic-vr-bike.webp" alt="An orange motorcycle with a big chrome headlight stands in the garage." width="1280" height="720" loading="lazy" /><figcaption>It does bikes.</figcaption></figure>
  <figure><img src="/images/games/mechanic-vr-yard.webp" alt="An old brown sedan in a dusty salvage yard beside a tall rack of boxes and stacks of tires." width="1280" height="720" loading="lazy" /><figcaption>One careful owner.</figcaption></figure>
</div>

When it's fixed, you can take it out on the road. Worn brakes and tired shocks still feel worn and tired, so you'll know if you cut a corner. You also race a ghost of the same car from before you fixed it. It's a good way to feel better about your work.

<figure>
  <img src="/images/games/mechanic-vr-cassini.webp" alt="The view from the driver's seat on a road through a port at sunset, with cranes on the skyline. The dash reads gear 6 and 220 kilometers an hour." width="1280" height="720" loading="lazy" />
  <figcaption>Testing the brakes later.</figcaption>
</figure>

## An honest multimeter

Faults in a repair game are usually a flag: this part is bad, go and find it. The electrical jobs here can actually be worked out.

So the tester has [a small working circuit](https://github.com/nearbycoder/mechanic-vr/blob/a1d6df6/game/circuit.blood#L1-L4) behind it, with a battery, a fuse, a wiring harness and whatever's plugged in at the end. Each part has its own resistance. Touch the probes to any two of the eight points and you get [the voltage that would really be there](https://github.com/nearbycoder/mechanic-vr/blob/a1d6df6/game/circuit.blood#L70-L92).

That means a tired battery reads a bit low, and then sags a lot further when you put a load on it. It's how you'd catch one in your driveway. The Raven's comes up as 10.38 volts, and the fading headlights are the same fault, seen from the front. And if something is broken anywhere in the line, no current flows at all, and you go along the wire testing until the reading disappears.

The numbers and procedures are simplified and made up. Please don't fix a real car with this.

## We're open

[Play it in your browser](https://nearbycoder.github.io/mechanic-vr/play.html?mode=0). On a computer, drag to look around. On a phone, drag, pinch and tap. Every job has a guided version if you don't want to chase bolts, and once it's finished loading it can work with no connection.

In a Quest 3 or Android XR headset, open the same page and choose **Enter VR**. You take the tools off a cart, pull the parts out by hand and swing the wrench yourself, and somebody called Mack talks you through the first repair. That's been tested with simulated headsets, and I still need to measure how it holds up on a real one.

<div class="project-media-gallery">
  <figure><img src="/images/games/mechanic-vr-raven-torque.webp" alt="The view through an emulated headset. A gloved hand swings a torque wrench on a 12-volt battery bolt. A card reads Tighten bolt 2 of 2, swing clockwise until it clicks at 8 newton meters." width="1280" height="720" loading="lazy" /><figcaption>Eight newton meters. The wrench decides when you're done.</figcaption></figure>
  <figure><img src="/images/games/mechanic-vr-hands-wheel.webp" alt="The same glove turns a ratchet on a wheel of the red car. A small readout says Bolt 3 of 5, counterclockwise, and the tool cart is close by." width="1280" height="720" loading="lazy" /><figcaption>Three of five. Don't lose them.</figcaption></figure>
</div>

Sanding, spraying and pouring the coolant are done by hand in there too. The recorded music, the voices and most of the workshop sounds were made with AI tools, and there are separate volumes for each.

It's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr).
