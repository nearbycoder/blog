---
title: "Forklift Uncertified"
summary: "Your first day at the warehouse. Somebody gives you a forklift and a vase worth $2.7 million, and nobody asks if you've done this before."
role: "Creator"
genre: "Physics comedy"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T03:59:47Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebXR", "WebGL2", "JavaScript", "GitHub Pages"]
link: "https://nearbycoder.github.io/forklift-uncertified/play.html"
website: "https://nearbycoder.github.io/forklift-uncertified/"
githubLink: "https://github.com/nearbycoder/forklift-uncertified"
featured: false
accent: "yellow"
draft: false
image: "/images/games/forklift-uncertified-glassware.webp"
imageAlt: "A yellow forklift carries a tall blue and gold vase on a pallet, tipped back toward the mast. A sign behind it says 0 days without incident."
imageCaption: "Day one. Note the sign."
demoVideos:
  - src: "/videos/games/forklift-uncertified-trailer-2.mp4"
    title: "The training film"
    caption: "Forty-one seconds, filmed in the game. Engine noise, breakages and no talking."
    poster: "/images/games/forklift-uncertified-bill.webp"
    original: "https://nearbycoder.github.io/forklift-uncertified/media/trailer.mp4"
listen:
  src: "/audio/games/forklift-uncertified-8432682d31.mp3"
  caption: "The dispatcher talks you through something fragile. Forks slide in, the mast tilts and the pallet lands on two clunks."
  transcript: "Forks in. Lift slowly. Fragile load. Easy on the turns. No dents. That’s new."
---

It's your first day. Somebody gives you the keys to a forklift and points at a vase. The vase is insured for $2.7 million.

**Forklift Uncertified** is a game about moving expensive things with a machine you don't really know how to drive.

## Mind the vase

[Clock in](https://nearbycoder.github.io/forklift-uncertified/play.html). Get the forks under the pallet, lift it, carry it to the gold bay and put it down. That's the whole job.

On a keyboard, **W A S D** drives, and **E** and **Q** move the forks. On a phone you get two pads. The steering is on the back wheels, like a real one, so the rear end swings out and finds things.

<figure>
  <img src="/images/games/forklift-uncertified-pallet.webp" alt="The view from the driver's seat in an emulated headset. One yellow glove is on a steering wheel marked FU and the other is on the levers. A blue and gold vase stands on a pallet just past the forks." width="1280" height="720" loading="lazy" />
  <figcaption>No pressure.</figcaption>
</figure>

Most loads give you some warning. Take a corner too hard and the glass starts to chatter, and a lamp on the mast goes red. If you straighten out in time, you get paid for the save. If you don't, you can ask for another one. In a headset, that's a red cord that drops from the roof.

The bill arrives while the pieces are still in the air. It hangs over each one as a price tag, and the really expensive ones go by in slow motion so you can read it. On a screen you can watch the whole thing again from four camera angles.

<figure>
  <img src="/images/games/forklift-uncertified-bill.webp" alt="A yellow forklift seen from behind as racks, beams and trays of eggs come down around it. Red price tags in the air read $1,204,072, $18,600 and $472." width="1280" height="720" loading="lazy" />
  <figcaption>The $472 was avoidable.</figcaption>
</figure>

## Other things you can drop

There are 24 warehouses, and each has its own way to go wrong. One is a freezer with slippery patches on the floor. One has about half the usual gravity. In *Till Debt Do Us Part* you take a wedding cake through a gate that keeps closing, and in *Standing Ovation Props* you lead a dinosaur through the scenery.

<figure>
  <img src="/images/games/forklift-uncertified-cake.webp" alt="A teal forklift with a four-tier pink and white wedding cake leaning badly to one side on its forks, in a pink warehouse." width="1280" height="720" loading="lazy" />
  <figcaption>It was straight when I picked it up.</figcaption>
</figure>

<div class="project-media-gallery">
  <figure><img src="/images/games/forklift-uncertified-dinosaur.webp" alt="A green forklift carries a small dinosaur skeleton on a pallet between three cardboard boxes. A sign on the wall says Days without incident, 0." width="1280" height="720" loading="lazy" /><figcaption>The boxes were in the way.</figcaption></figure>
  <figure><img src="/images/games/forklift-uncertified-tower.webp" alt="A teal forklift stands against a tall tower of pale bricks and reaches for a pallet on top, which holds a stack of blue and white plates and a teapot." width="1280" height="720" loading="lazy" /><figcaption>Don't touch the tower. Or the plates.</figcaption></figure>
</div>

You get 13 forklifts, one of which has rockets on it. The sales pitch says it's "the only model with a three-second notice period."

There are 13 kinds of shift too. In the career you start as a Temporary Warehouse Associate and work up to Chief Forklift Officer. Destruction gives you ninety seconds to break as much as you can. The Forklift Olympics ends with bowling. If all that sounds stressful, ASMR has no timer and doesn't charge for breakages. You just move some tidy pallets.

<div class="project-media-gallery">
  <figure><img src="/images/games/forklift-uncertified-rocket.webp" alt="A red forklift with two burning rockets on its back drives through a collapsing rack. Beams, a big purple vase and trays of eggs hang in the air." width="1280" height="720" loading="lazy" /><figcaption>It does go faster.</figcaption></figure>
  <figure><img src="/images/games/forklift-uncertified-pins.webp" alt="A yellow forklift with its forks raised has just knocked over a set of giant bowling pins. One pin is still standing next to the truck." width="1280" height="720" loading="lazy" /><figcaption>Nearly.</figcaption></figure>
</div>

## Why it leans

The easy way to make a forklift game is to stick the box to the forks when they touch. Then it can't fall off, and that's the best part.

So nothing here is stuck to anything. A pallet is [four solid pieces with real gaps between them](https://github.com/nearbycoder/forklift-uncertified/blob/2ab8777/game/haul/loads.blood#L9-L19). The forks go in the gaps, and the only things holding your cargo on are its weight and a bit of friction. (One truck has a magnet. That's cheating, and it costs extra.)

Then I made it worse. All 288 things you can carry have [a lump hidden inside](https://github.com/nearbycoder/forklift-uncertified/blob/2ab8777/game/haul/loads.blood#L34-L47). It's half the weight of the load, it's a little off to one side, and you can't see it or bump into it. The vase looks perfectly even. It isn't.

There's a driving assist, and it's on when you start. It slows you down when you're carrying something tall, and helps you stop in the right place. But it [only works the pedals and the levers](https://github.com/nearbycoder/forklift-uncertified/blob/2ab8777/game/jobs/orders.blood#L100-L102), the same as you. It never moves the box.

## Sit in it

<figure>
  <img src="/images/games/forklift-uncertified.webp" alt="A 3D picture of a rubber duck in an orange hard hat driving a yellow forklift with its back wheels off the ground, while boxes, a pink wedding cake, a traffic cone and three more ducks fly around it." width="1280" height="720" loading="lazy" />
  <figcaption>An artist's impression. The real one has fewer ducks at the wheel.</figcaption>
</figure>

In a headset, there isn't a menu. You turn the key, smack the horn and pull the levers. When you want a job, you take a ticket and drop it in the time clock.

You can also lift the safety bar, climb out and walk around to see what you've done. Anything under about 200 pounds can be picked up, unless it's the delivery, and the heavy things sag less if you use both hands. Anything you can pick up, you can throw.

There's somebody at the desk now, so you're not on your own in there. They wave. They'll also high-five you, which feels generous given the vase.

<div class="project-media-gallery">
  <figure><img src="/images/games/forklift-uncertified-hands-ticket.webp" alt="The view through an emulated headset. A yellow glove carries a ticket marked First real job toward a red time clock. A board behind it reads Certified. Barely. A rubber duck sits by the clock." width="1280" height="720" loading="lazy" /><figcaption>That's the certificate.</figcaption></figure>
  <figure><img src="/images/games/forklift-uncertified-hands-pin.webp" alt="On foot in the warehouse, in the same emulated headset. A yellow glove holds a bowling pin, two more stand on the floor, and a sign says Throw a bowling pin." width="1280" height="720" loading="lazy" /><figcaption>This is part of the training.</figcaption></figure>
</div>

It takes controllers or bare hands. If you can't reach something, press **Seat**, hold your hands out where a wheel would feel right and squeeze. The seat moves to fit you.

I've tested that on a pretend Quest 3 and not a real one yet, and with bare hands I've only done the first few steps and replaced a load I'd dropped. So I can't tell you how smooth or how comfortable it is.

## Before you go

[Play it in your browser](https://nearbycoder.github.io/forklift-uncertified/play.html), on a computer, a phone or a headset. There's nothing to install and no account, and your career is saved on your device. I've only tested it in Chrome.

The sound effects, the music and the dispatcher's voice were made with AI tools. Each has its own volume, and the radio calls are captioned. The code is [on GitHub](https://github.com/nearbycoder/forklift-uncertified) under the MIT license, and it's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr).

It won't teach you to drive a real forklift. Please don't let it.
