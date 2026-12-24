---
title: "Blood Hunt"
summary: "An arcade duck shooter with 108 hunts, 12 guns, three legendary birds and a fox who has opinions about your aim. Play it in a browser or a headset."
role: "Creator"
genre: "Arcade shooter"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T01:34:36Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebGL2", "WebXR", "JavaScript", "GitHub Pages"]
link: "https://nearbycoder.github.io/blood-hunt/"
githubLink: "https://github.com/nearbycoder/blood-hunt"
featured: false
accent: "orange"
draft: false
image: "/images/games/blood-hunt.webp"
imageAlt: "Two mallards fly over a marsh at sunset. A double-barreled shotgun points at them from the right, and a fox in a teal scarf watches from the dock."
imageCaption: "Your spotter. Don't embarrass yourself."
---

There's a marsh, a sunset and a shotgun. There's also a fox, sitting on the dock, watching to see if you're any good.

**Blood Hunt** is an arcade duck shooter. Hit one and the fox wags its tail. It's surprising how much you want that.

## Two shells

[Start shooting](https://nearbycoder.github.io/blood-hunt/). Point and click. Your first gun is Old Faithful, and it holds two shells.

Hitting the target number clears the hunt and gets you a star. The other two are for good aim and for a streak of five. Every three in a row raises your multiplier, and a miss or a bird that gets away breaks it. Hold **Shift** to focus, and everything slows down for a moment.

There are 108 hunts over 18 lakes, and they get stranger as you go.

<div class="project-media-gallery">
  <figure><img src="/images/games/blood-hunt-farm.webp" alt="Ducks fly over a bright blue lake with a red barn, a windmill and sunflower fields behind it. A sign says Flew away." width="1360" height="765" loading="lazy" /><figcaption>Sunflower Basin. That one flew away.</figcaption></figure>
  <figure><img src="/images/games/blood-hunt-crystal.webp" alt="Ducks, one of them wearing a crown, fly through a cavern of violet and blue crystals over glowing water." width="1360" height="765" loading="lazy" /><figcaption>Mirror Caverns. There are ducks in the cave.</figcaption></figure>
</div>

Gold ducks pay extra. Crowned ones take two hits. Later there are phoenixes, which refill your gun, and it's best not to think about why.

## Three birds with hats

Finish an act and something bigger turns up. **Cinderwing** dives, the **Sun King** loops, and the **Moon Reaver** flies a figure eight and wears the moon.

<figure>
  <img src="/images/games/blood-hunt-reaver.webp" alt="A large purple bird with a pale crescent on its head flies across a red sky past a huge moon and a castle. Its label reads Practice, Moon Reaver, with seven bars of armor." width="1360" height="765" loading="lazy" />
  <figcaption>Seven bars of armor. You have two shells.</figcaption>
</figure>

You can practice against any of them straight away, and try every gun for free before you've earned it. There are 12 guns and 144 upgrades.

The fox can earn hats too. Nine stars gets it a ranger cap, and there are flying goggles after that. All 324 stars gets it a crown. You don't get anything. It's the fox's crown.

## You can do it all from a chair

It also runs in a headset, where spinning around on a dock that isn't there is a bad idea. So the promise is that you can finish every hunt without standing up or turning around.

<figure>
  <img src="/images/games/blood-hunt-headset.webp" alt="The view through an emulated headset. A thin line runs from a double-barreled shotgun to a ring just ahead of a mallard over the marsh at sunset, while the fox sits on the dock. A panel on the dock reads Target 0 of 5, Shots 2 of 2, Focus on." width="1280" height="720" loading="lazy" />
  <figcaption>From the chair. No turning around required.</figcaption>
</figure>

[A test keeps that promise](https://github.com/nearbycoder/blood-hunt/blob/main/tests/seated.test.mjs#L48-L88). It sits a pretend player down, holds their head still, and plays all 108 hunts, swapping hands after each one. It has to get all three stars every time. It also measures how far the aim ever strays, and fails if that's more than 42 degrees to a side.

The birds help a little. When two are about to cross, one [gently rises and the other dips](https://github.com/nearbycoder/blood-hunt/blob/main/game/flights.blood#L204-L233), so a far one doesn't hide behind a near one. They've clearly practiced.

## Go

[Play it in your browser](https://nearbycoder.github.io/blood-hunt/) on a computer or a phone. On a Quest 3, open the same page and choose **Enter VR**. Controllers and bare hands both work there, going by the emulator. I haven't measured how smoothly it runs or how comfortable it is on a real headset.

You can download the whole thing, about 14 MB, and play with no internet. Your save lives in your browser, and a link carries it to your other devices.

It's written in [Blood](https://blood-lang.org/) on top of [Blood XR](/projects/blood-xr), my engine for this sort of thing.
