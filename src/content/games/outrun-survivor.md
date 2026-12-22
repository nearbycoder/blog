---
title: "Outrun Survivor"
summary: "Every cop in the state is behind you and you can't shoot. Make them hit each other. A ten-minute car chase across a real map of America."
role: "Creator"
genre: "Survivors-style driving"
platforms: ["Web"]
engine: "Three.js"
createdAt: "2026-12-22T05:04:22Z"
year: "2026"
stack: ["JavaScript", "Three.js", "Vite", "Node.js", "GitHub Pages"]
link: "https://nearbycoder.github.io/outrun-survivor/play/"
website: "https://nearbycoder.github.io/outrun-survivor/"
githubLink: "https://github.com/nearbycoder/outrun-survivor"
featured: false
accent: "amber"
draft: false
image: "/images/games/outrun-survivor.webp"
imageAlt: "Seen from above, a red and white hot rod races down a desert highway past orange mesas. Nine police cars chase close behind, and wrecks spark and tumble at the edge of the road."
imageCaption: "They're bunching up. Good."
---

You've got a supercharged V8 and every cop in the state behind you. You don't have a gun, and ramming one won't finish it off.

But there are a lot of them, and they're all trying to be in the same place. That's you.

## Let them do it

In **Outrun Survivor**, a cop car only wrecks when it hits another cop. Everything you've got is for making that happen.

[Pick a city and go](https://nearbycoder.github.io/outrun-survivor/play/). The gas is automatic. Steer with **A** and **D**, hold **Space** to drift and let go for a boost. **Shift** is nitro. Your traps go off on their own.

Swing the tail out and you'll knock a cop into the next lane, which is usually occupied. Or wait for one to lunge at you, then brake.

<figure>
  <img src="/images/games/outrun-survivor-pileup.webp" alt="A rainy night in Chicago, seen from above. Explosions and gold rings cover the highway between tall buildings. A banner says 43-car pile-up, multiplier peaked at 3.9, with 67 wrecked and 4 minutes 4 seconds until dawn." width="1360" height="765" loading="lazy" />
  <figcaption>Forty-three cars. The bot was driving, so it's technically the bot's fault.</figcaption>
</figure>

## Next exit, level 2

You start with an oil slick. Each time you level up, you choose from three signs. Green ones are traps, like a smoke screen or a scrap magnet. Blue ones are parts for the car. You can carry five of each, out of nine and nine.

<figure>
  <img src="/images/games/outrun-survivor-exit.webp" alt="Three road signs under the heading Next exit, level 2. Roll Cage gives 20 more body and 8 percent less damage. Smoke Screen makes cops drive blind into each other and evolves with Bigger Bottle. Oil Slick gets bigger slicks." width="1360" height="765" loading="lazy" />
  <figcaption>The signs tell you what goes with what.</figcaption>
</figure>

Some pairs evolve. Barrel Bomb becomes a **Fireworks Truck**, "the whole Fourth of July, out the tailgate." Decoy Flare becomes a second you that the police can't resist.

A run lasts ten minutes, from sunset to sunrise. A boss shows up every three minutes and there are helicopters later on. If you see the sun, you made it.

## It's the real map

You can start in any of 87 cities. The lower 48 states are all there at 1:100, with the interstates where they belong and their real numbers on the signs. Cross a state line and you collect the license plate. There are also loop-de-loops, which the highway department doesn't talk about.

<div class="project-media-gallery">
  <figure><img src="/images/games/outrun-survivor-map.webp" alt="The start screen, with a dark green map of the lower 48 states covered in dots and interstates. Los Angeles is selected. It says 0 of 48 states crossed, above a row of six car paint jobs." width="1360" height="765" loading="lazy" /><figcaption>Zero of 48. It's early.</figcaption></figure>
  <figure><img src="/images/games/outrun-survivor-denver.webp" alt="A red car does 114 miles an hour down Interstate 25 in Colorado at sunset. Long shadows stretch across brown fields dotted with small pine trees." width="1360" height="765" loading="lazy" /><figcaption>I-25, just outside Denver. That's the last quiet minute.</figcaption></figure>
</div>

The radio has eight stations of songs about your situation. The country one plays "My Truck Left Me for a Tow Truck." The emo one has "I Wrote This in a Drive-Thru (You Weren't There)." One station is just the police scanner. **Q** and **E** change it, even in the middle of an explosion.

## Only a cop can stop a cop

That's one rule, and a lot of code has to agree on it.

When two police cars touch, [the game checks how fast they came together](https://github.com/nearbycoder/outrun-survivor/blob/main/src/sim/world.js#L295-L309). Two cops who are still in control can bump without much happening. If one of them is spinning, blind or in the air, it takes less than half that speed. So a trap doesn't do damage. It just takes a cop who was fine and turns them into something for the others to hit.

It also has to be your doing. Two cops who bump on their way to the chase [trade paint and keep going](https://github.com/nearbycoder/outrun-survivor/blob/main/src/sim/cops.js#L28-L30). You don't get points for that.

They can drive, too. Before they reach you, they steer around wrecks. Once they're in the pack, [they judge the gaps badly](https://github.com/nearbycoder/outrun-survivor/blob/main/src/sim/cops.js#L58-L60), so one crash turns into six.

None of that needs a screen. The simulation runs on its own in Node, and bots play whole runs to tune the difficulty. [One test](https://github.com/nearbycoder/outrun-survivor/blob/main/test/sim.test.mjs#L60-L68) takes each trap at its highest level and sets it on a single cop for 12 seconds. If that cop gets wrecked, the test fails.

## Go

[Play in your browser](https://nearbycoder.github.io/outrun-survivor/play/). There's nothing to download, and a keyboard, mouse, controller or touchscreen will all work. If it stutters, the graphics settings start on Auto and step down by themselves.

[The website](https://nearbycoder.github.io/outrun-survivor/) has a car chase running behind it. Scroll down to floor it.
