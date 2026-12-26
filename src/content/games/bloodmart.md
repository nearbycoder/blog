---
title: "Bloodmart"
summary: "The late shift at a convenience store. Scan the snacks, count the change, and give the raccoon what he wants."
role: "Creator"
genre: "Shop simulation"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T17:47:05Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebXR", "WebGL2", "JavaScript", "Node.js", "GitHub Pages"]
link: "https://nearbycoder.github.io/bloodmart/play.html"
website: "https://nearbycoder.github.io/bloodmart/"
githubLink: "https://github.com/nearbycoder/bloodmart"
featured: false
accent: "red"
draft: false
image: "/images/games/bloodmart-night-checkout.webp"
imageAlt: "The view from behind a convenience store counter at night. A gloved hand points a red scanner at a can of orange soda, three customers are lined up, and the register reads $14.49."
imageCaption: "Three in line. You've got this."
demoVideos:
  - src: "/videos/games/bloodmart-trailer.mp4"
    title: "Night shift"
    caption: "Forty-three seconds behind the counter, filmed in the game. Music, beeps and no talking."
    poster: "/images/games/bloodmart-neon-junction-rain.webp"
    original: "https://nearbycoder.github.io/bloodmart/media/trailer.mp4"
listen:
  src: "/audio/games/bloodmart-91d4c98a99.mp3"
  caption: "The night manager hands over the scanner and spots somebody familiar. Two beeps, a receipt and a coin in the tip jar."
  transcript: "I saved you the good scanner. Deputy Crumbs again. Give him a snack."
---

It's ten at night, it's raining, and there's a raccoon on the counter. His name is Deputy Crumbs. He'd like a bag of chips.

**Bloodmart** is a game about working in a convenience store. Nobody's bleeding. It's just called that.

## Clock in

[Start your shift](https://nearbycoder.github.io/bloodmart/play.html). Somebody puts their shopping on the belt. You scan it, bag it, take the money and count out the change. It sounds easy, and it is, until there are three of them and one is paying in pennies out of a sock.

<figure>
  <img src="/images/games/bloodmart-raccoon-at-the-till.webp" alt="A raccoon sits on a store counter behind an Open sign, next to a customer in a red beanie and a Dad Club shirt with their hands on their hips." width="1280" height="720" loading="lazy" />
  <figcaption>One of these is a customer.</figcaption>
</figure>

There are 24 regulars. Rita has laminated her coupons. Art's coupons have expired, but he'd like you to know it doesn't say *which* March. Ned wants to return some ice, because it's water now. Get somebody's order exactly right and they'll come around to you, and leave a photo for the board behind the counter.

After your first night, every shift has a twist. It could be payday, when everybody tips double, or a full moon, or the card machine's down and you're counting cash all night. You also get three goals on a clipboard, and a tip jar.

<div class="project-media-gallery">
  <figure><img src="/images/games/bloodmart-counting-change.webp" alt="A gloved hand holds a five dollar bill above the counter, next to an open cash drawer with bills and coins sorted into slots. The register says $6.80 change is due." width="1280" height="720" loading="lazy" /><figcaption>Six eighty. Take your time. They will.</figcaption></figure>
  <figure><img src="/images/games/bloodmart-neon-junction-rain.webp" alt="A brightly lit Bloodmart on a wet street at night, with two people walking to the door and colored light on the puddles." width="1280" height="720" loading="lazy" /><figcaption>Neon Junction. Open late. Open always.</figcaption></figure>
</div>

## Do you know why you're here

The store carries 360 products from 36 brands, and none of them exist. You can work your way up from cashier to owning twelve stores, including one at an airport and one called Exit Zero, which has no address.

There are 13 modes. Stocking Simulator is just shelves. ASMR has no clock and nothing goes wrong. In Retail Horror somebody keeps buying the same can in aisle thirteen, and the freezer is knocking from the inside. You're supposed to knock back.

## They all have a voice

Twenty-four customers, and they all talk. They don't use words. They mumble, and the words come up in a bubble.

Each mumble is made one syllable at a time. The game [gives everybody their own pitch](https://github.com/nearbycoder/bloodmart/blob/138e443/game/acting.blood#L58-L63) and keeps it, so the same person always sounds like themselves, and taller people come out a bit lower. Then there's a tune on top. An ordinary sentence [drifts down and lifts at the end](https://github.com/nearbycoder/bloodmart/blob/138e443/game/acting.blood#L76-L78). A complaint only goes down. You can tell how it's going without looking up.

The hints work in a similar spirit. There's a coach who shows you what to do next, and the usual way to build one is a list: do this, tick it off, do that. Then the player does step five first and the whole thing falls over. So this one [looks at the store](https://github.com/nearbycoder/bloodmart/blob/138e443/game/coach.blood#L1-L4) and works out what needs doing. If you've made a mess, it'll point at the mop.

## Help wanted

[Play it in your browser](https://nearbycoder.github.io/bloodmart/play.html) on a computer or a phone. It's saved on your device.

In a headset you pick up the chips, sweep them over the scanner and drop them in the bag. With bare hands, you swing your arms to walk down the aisles. With controllers, it's the left stick. If the counter's too high, grab the yellow knob and move it. The first shift teaches you everything by hand. I've tested it with a pretend headset, with controllers and bare hands, and not on a real one yet.

There's a radio with three stations. The night manager's voice, the slow song on Night Drip and the recorded sounds were made with AI tools. Music, voices and effects have separate volumes, and the manager is captioned.

The code is [on GitHub](https://github.com/nearbycoder/bloodmart) under the MIT license, and it's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr).

Your break was an hour ago.
