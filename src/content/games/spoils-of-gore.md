---
title: "Spoils of Gore"
summary: "Dig through 111 million artillery shells with somebody else's hands. Fire them back over the river, get paid by the round and have better elbows sewn on."
role: "Creator"
genre: "First-person incremental"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 6 (URP)"
createdAt: "2026-12-21T21:56:53Z"
year: "2026"
stack: ["Unity 6", "C#", "Angelo", "Python", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/spoils-of-gore/play/"
download: "https://github.com/nearbycoder/spoils-of-gore/releases/latest"
website: "https://nearbycoder.github.io/spoils-of-gore/"
githubLink: "https://github.com/nearbycoder/spoils-of-gore"
featured: false
accent: "red"
draft: false
image: "/images/games/spoils-of-gore.webp"
imageAlt: "Two gray, stitched-up hands reach toward a field gun as shells fly out of it past a huge moon. A crow crosses the moon, a van is parked on the left and a hill of brass shells rises on the right."
imageCaption: "Return to sender."
---

On Tuesday, at lunchtime, 111,000,000 shells came down on the city and hardly any of them went off. It was the weight that ended the war.

In **Spoils of Gore** you're Private Parts, sewn together from whoever was nearest. The widows across the river want their brass back. You've got two hands. They came with you, mostly.

This one isn't for children. It's cartoon gore, but there's a lot of it.

## Dig, fire, get paid, get sewn

[Start digging](https://nearbycoder.github.io/spoils-of-gore/play/). Hold the left mouse button to fill your pockets, load the field gun with **E** and send the lot over the river. They pay by the round.

<figure>
  <img src="/images/games/spoils-of-gore-fire.webp" alt="The field gun fires over a hill of shells called The Mint. The readout says 435 dollars, 999,940 shells left and 7 stitches. The order on the left is to have Juno sew something on, and an odd sock is on sale for 420 dollars." width="1280" height="720" loading="lazy" />
  <figcaption>Sixty down. 999,940 to go.</figcaption>
</figure>

When your pockets are full and the gun's a long way off, press **Q** to step on a landmine. It throws you straight back.

Three people are around to help. **Colonel Pike** gives the orders, and he's only a head. **Dray** sells surplus out of a van, including an odd sock ("The foot's extra"). **Juno** is the surgeon. Bring her stitches and she'll sew on better parts. There are 214 grafts across 19 organs, so you can end up with quite a lot of somebody else.

The whole run takes about an hour and a half and has 360 upgrades in it. Along the way, crows, dredgers and wind-up airplanes come to dig alongside you.

## Three piles

**The Mint** has a million shells. **The Dry Dock** has ten million. **No Man's Land** has a hundred million, because both armies came for that one. You can empty all three.

<div class="project-media-gallery">
  <figure><img src="/images/games/spoils-of-gore-dock.webp" alt="A net mortar has just fired into a hill of mostly green shells under a broken dome. The Dry Dock has 9,983,555 shells left and the bag holds 12.1 thousand of 864 thousand." width="1280" height="720" loading="lazy" /><figcaption>The Dry Dock. The shells are green to match the seasickness.</figcaption></figure>
  <figure><img src="/images/games/spoils-of-gore-land.webp" alt="A flare pistol lights up a spot on an enormous teal and orange hill of shells while small aircraft circle under a red sky. No Man's Land has 99,755,769 shells left." width="1280" height="720" loading="lazy" /><figcaption>No Man's Land. Point the flare and the airplanes do the rest.</figcaption></figure>
</div>

## The confetti switch

The dead have letters in their pockets, and opening one gets messy. If that's not for you, there's a switch in Settings that turns all of the gore into confetti.

<div class="project-media-gallery">
  <figure><img src="/images/games/spoils-of-gore-gore.webp" alt="Red chunks burst from a red patch in the pile. A typed letter reads: Dear Mum, I have lost my foot. Not badly. I know roughly where it is." width="1280" height="720" loading="lazy" /><figcaption>Gore.</figcaption></figure>
  <figure><img src="/images/games/spoils-of-gore-confetti.webp" alt="The same letter at the same moment, but the pile is clean and pink, blue, yellow and white confetti bursts into the sky." width="1280" height="720" loading="lazy" /><figcaption>Party. He still can't find the foot.</figcaption></figure>
</div>

## Nobody is simulating 100 million shells

The pile is [a height field](https://github.com/nearbycoder/spoils-of-gore/blob/main/game/Assets/Scripts/Core/PileField.cs#L5-L12). That's a grid that remembers how high the shells are stacked at each spot, and it's enough to make two hard problems go away.

The first is knowing which shell you picked up. Each kind mostly sits in its own layer, so the game works it out from where you dug. Shells never move around inside the pile. They only leave.

The second is the shape. Digging cuts a cone into the pile, and the cone's sides are as steep as the pile is allowed to be. The result can't be steeper than that either, so the hole always looks like the shells slid into it. Nothing slid.

Then there's the rounding. A scoop can work out to a fraction of a shell, so the leftover fraction carries into the next one. When fewer than about 40 shells' worth of pile is left, [one last sweep](https://github.com/nearbycoder/spoils-of-gore/blob/main/game/Assets/Scripts/Core/PileField.cs#L230-L235) hands you whatever is still owed. If the sign says a million, you dug a million.

[A small program](https://github.com/nearbycoder/spoils-of-gore/blob/main/tools/sim/Program.cs) plays the whole game in a few seconds and reports how long you'd wait between upgrades. In its runs, something new usually turned up every 12 to 20 seconds.

## Enlist

[Play in your browser](https://nearbycoder.github.io/spoils-of-gore/play/). It's about 26 MB and it saves there too. Mouse and keyboard, controllers and touch all work, and on a phone you should turn it sideways.

The [downloads](https://github.com/nearbycoder/spoils-of-gore/releases/latest) cover Windows, Macs with Apple silicon or Intel, Linux with Vulkan and Android 8 or newer. The Mac app isn't notarized, so you'll have to allow it in Privacy & Security the first time. For an iPhone app there's only an Xcode project, but the browser version runs in Safari.

The idea of emptying one enormous pile came from a video of somebody playing *Steal 100 Million Gems*. Spoils of Gore has no connection to its makers. The war is my fault.
