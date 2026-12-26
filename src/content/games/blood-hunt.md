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
image: "/images/games/blood-hunt-harvest.webp"
imageAlt: "Four ducks fly over a bright lake with a red barn, a windmill and golden fields behind it. A pump shotgun points up from a wooden dock where a fox in flying goggles and a green scarf is watching."
imageCaption: "Your spotter. Don't embarrass yourself."
demoVideos:
  - src: "/videos/games/blood-hunt-trailer.mp4"
    title: "The trailer"
    caption: "Forty-three seconds of ducks, eighteen lakes to find them on and three birds that are too big. Music and gunshots, no talking."
    poster: "/images/games/blood-hunt-flock.webp"
    original: "https://nearbycoder.github.io/blood-hunt/assets/trailer.mp4"
listen:
  src: "/audio/games/blood-hunt-a22975145f.mp3"
  caption: "The field guide talks you through loading and a wooden duck. A shell clicks home and something flies past."
  transcript: "Follow the gold ring. Aim for the wooden duck."
---

There's a marsh, a sunset and a shotgun. There's also a fox, sitting on the dock, watching to see if you're any good.

**Blood Hunt** is an arcade duck shooter. Hit one and the fox wags its tail. It's surprising how much you want that.

## Two shells

[Start shooting](https://nearbycoder.github.io/blood-hunt/). Point and click. Your first gun is Old Faithful, and it holds two shells.

Hitting the target number clears the hunt and gets you a star. The other two are for good aim and for a streak of five. Every three in a row raises your multiplier, and a miss or a bird that gets away breaks it. Hold **Shift** to focus, and everything slows down for a moment.

There are 108 hunts over 18 lakes, and they get stranger as you go.

<div class="project-media-gallery">
  <figure><img src="/images/games/blood-hunt-flock.webp" alt="A tight flock of ducks, one of them gold, crosses a purple evening sky with a green aurora over snowy mountains." width="1280" height="720" loading="lazy" /><figcaption>They do come in bulk.</figcaption></figure>
  <figure><img src="/images/games/blood-hunt-crystal.webp" alt="Ducks, one of them wearing a crown, fly through a cavern of violet and blue crystals over glowing water." width="1360" height="765" loading="lazy" /><figcaption>Mirror Caverns. There are ducks in the cave.</figcaption></figure>
</div>

The weather joins in too. Some hunts have fog, some have gusts, and some ducks have heard about you and dodge. Most of them come with a dare from the fox, like getting two birds with one shot. Do it and you get paid. Don't, and the fox saw.

Gold ducks pay extra. Crowned ones take two hits. Later there are phoenixes, which refill your gun, and it's best not to think about why.

## Three birds with hats

Finish an act and something bigger turns up. **Cinderwing** throws embers and dives at the dock. The **Sun King** hides behind a ring of little suns. The **Moon Reaver** wears the moon, and almost at once it turns into three of itself. Two are reflections. The real one has a ruby.

<figure>
  <img src="/images/games/blood-hunt-legend.webp" alt="Three dark birds with pale crescents on their heads fly over a red lake under a huge red moon. A caption reads Moon Reaver, two are reflections, find the ruby." width="1280" height="720" loading="lazy" />
  <figcaption>Take your time. They won't.</figcaption>
</figure>

You can practice against any of them straight away, and try every gun for free before you've earned it. There are 12 guns and 144 upgrades.

The fox can earn hats too. Nine stars gets it a ranger cap, and there are flying goggles after that. All 324 stars gets it a crown. You don't get anything. It's the fox's crown.

## You can do it all from a chair

It also runs in a headset, where spinning around on a dock that isn't there is a bad idea. So the promise is that you can finish every hunt without standing up or turning around.

You load the guns yourself in there. Drop two shells in the breech and flick it shut. The pump gun wants them one at a time from underneath. The stranger guns are fussier: one has to be shaken, one has to be pointed at the sky, and one likes to be dipped toward the lake. If that sounds like work, there's a switch and they'll load themselves.

<figure>
  <img src="/images/games/blood-hunt-load.webp" alt="The view through an emulated headset. A gloved hand holds two red shells over a tray of them, next to an open double-barreled shotgun with a gold ring around the breech. A sign reads Drop them in the breech, and the fox watches from the dock." width="1280" height="720" loading="lazy" />
  <figcaption>Follow the gold ring. The fox did, once, and look at it now.</figcaption>
</figure>

[A test keeps that promise](https://github.com/nearbycoder/blood-hunt/blob/09f0593/tests/seated.test.mjs#L48-L88). It sits a pretend player down, holds their head still, and plays all 108 hunts, swapping hands after each one. It has to get all three stars every time. It also measures how far the aim ever strays, and fails if that's more than 42 degrees to a side.

The birds help a little. When two are about to cross, one [gently rises and the other dips](https://github.com/nearbycoder/blood-hunt/blob/09f0593/game/flights.blood#L256-L286), so a far one doesn't hide behind a near one. They've clearly practiced.

## Go

[Play it in your browser](https://nearbycoder.github.io/blood-hunt/) on a computer or a phone. On a Quest 3, open the same page and choose **Enter VR**. Controllers and bare hands both work there, going by the emulator. I haven't measured how smoothly it runs or how comfortable it is on a real headset.

You can download the whole thing, about 16 MB, and play with no internet. Your save lives in your browser, and a link carries it to your other devices.

If you've never held a pretend shotgun, start with **First steps**. It waits for you, and nothing is timed. There's a guide who talks you through it and gives you a warning when something large is coming. The voice, the music, the recorded sounds and the painted lakes were made with AI tools, and you can switch off each kind of sound.

It's written in [Blood](https://blood-lang.org/) on top of [Blood XR](/projects/blood-xr), my engine for this sort of thing.
