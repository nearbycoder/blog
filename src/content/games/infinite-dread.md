---
title: "Infinite Dread"
summary: "You can go anywhere you like. Unfortunately, so can the castle. Keep moving for twenty minutes while your spells get better and the countryside fills up with skeletons."
role: "Creator"
genre: "Horde survival"
platforms: ["Web"]
engine: "Blood and WebGPU"
createdAt: "2026-12-29T15:47:55Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGPU", "Bloodshot", "JavaScript", "WGSL", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/infinite-dread/play/"
website: "https://nearbycoder.github.io/infinite-dread/"
githubLink: "https://github.com/nearbycoder/infinite-dread"
featured: false
accent: "violet"
draft: false
image: "/images/games/infinite-dread.webp"
imageAlt: "A castle with lit windows sits on a huge skull, walking on long bony legs over a green valley full of skeletons."
imageCaption: "The Ossuary. It's looking for its king."
demoVideos:
  - src: "/videos/games/infinite-dread-play.mp4"
    title: "A short walk in the country"
    caption: "Twenty-one seconds of silent gameplay. The game's test tools set up the crowds, equipment and camera, kept the hero alive and hid the controls. Watch for the feet. There are flashes in the last few seconds."
    kind: "gameplay"
    captions: "/captions/infinite-dread.vtt"
    poster: "/images/games/infinite-dread-poster.webp"
---

[Set off down the road](https://nearbycoder.github.io/infinite-dread/play/) and you'll meet a few skeletons. You can steer round them. You don't even need to press anything to hit them. Give it a minute and the useful question is which bit of the road you can still see.

Survival lasts [twenty minutes](https://github.com/nearbycoder/infinite-dread/blob/91ffaf661d/web/src/main.js#L118-L123). A long time to be out for a walk.

## Four pictures of the same afternoon

The program that [takes the game's publicity pictures](https://github.com/nearbycoder/infinite-dread/blob/91ffaf661d/tools/press.mjs) plays a run, chooses upgrades and waits for a good view. It also keeps the hero alive, which is a considerable advantage. Just before it saves each picture it writes down [the figures on the screen](https://github.com/nearbycoder/infinite-dread/blob/91ffaf661d/web/assets/press/run.json).

<figure>
  <img src="/images/games/infinite-dread-forty-one.webp" alt="A lone figure facing skeletons in a sunny field. The clock reads 0:41 and there are glowing drops on the road." width="1600" height="900" loading="lazy" />
  <figcaption>41 seconds in. Level 4. There are 47 enemies about.</figcaption>
</figure>
<figure>
  <img src="/images/games/infinite-dread-four.webp" alt="Blue and violet light on a crowded patch of grass. A long bar for the Ossuary has appeared under the clock." width="1600" height="900" loading="lazy" />
  <figcaption>4 minutes 32 seconds. Level 18. Now there are 815.</figcaption>
</figure>
<figure>
  <img src="/images/games/infinite-dread-nine.webp" alt="A ring of dark violet blades surrounds the hero among gold chests and purple grass under a red sky." width="1600" height="900" loading="lazy" />
  <figcaption>9 minutes 28 seconds. Level 39. There are 6,087.</figcaption>
</figure>
<figure>
  <img src="/images/games/infinite-dread-thirteen.webp" alt="A huge gold toothed wheel with a purple ring on top fills most of the picture. The counter is at 13:58." width="1600" height="900" loading="lazy" />
  <figcaption>13 minutes 58 seconds. Level 76. Back down to 346.</figcaption>
</figure>

What happened to the others? Look at the number under the clock in that last one. It's **745,290**. That's how many have been killed since the walk began.

## A recipe for the Unmaking Sun

You can [combine two abilities](https://github.com/nearbycoder/infinite-dread/blob/91ffaf661d/sim/game/progress.blood#L124-L134) once you've got both of them up to level five. Some of the results will combine again. Try this one.

1. Take **Cinder Halo** and **Gravity Well** to level five. Put them together to get Solar Collapse.
2. Do the same with **Meteorfall** and **Arc Lash** for Celestial Cataclysm.
3. You need those two at level three. The nice thing about [the way it does the sums](https://github.com/nearbycoder/infinite-dread/blob/91ffaf661d/sim/game/progress.blood#L269-L281) is that two level fives make a level four. You're already there.

That's one of [four ways to finish a pair of pairs](https://github.com/nearbycoder/infinite-dread/blob/91ffaf661d/sim/content/abilities.blood#L244-L267). The Codex keeps track of the ones you've found.

<figure>
  <img src="/images/games/infinite-dread-eye.webp" alt="A giant purple eye floats inside a set of tilted metal rings. A blue and purple crowd stretches up the hill beside it." width="1600" height="900" loading="lazy" />
  <figcaption>Something's seen you.</figcaption>
</figure>

## Keep moving

With a keyboard, **W A S D** walks, **Shift** dashes and **Space** jumps. Hold it to glide. The spells fire on their own. Hold the right mouse button to take aim yourself. **M** opens the map, which is handy because the ten regions are all joined together.

You need a browser with WebGPU. There are controls for touch and controllers too. This is the [first playable version](https://github.com/nearbycoder/infinite-dread/blob/91ffaf661d/docs/status.md), with eight heroes, eight colossi and six modes. You take embers home when a run ends, so the next one can start a little better equipped.

[Infinite Dread by nearbycoder](https://github.com/nearbycoder/infinite-dread) is under the MIT licence. Blood runs the fight in WebAssembly. [Bloodshot](https://github.com/anomalyco/bloodshot) builds the models, and a WebGPU renderer draws the crowd. The pictures are from the game's press kit. The film was made for this page with [the game's camera tools](https://github.com/nearbycoder/infinite-dread/blob/91ffaf661d/bench/film.mjs).
