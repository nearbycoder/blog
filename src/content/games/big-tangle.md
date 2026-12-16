---
title: "Big Tangle"
summary: "Dot needs someone to take apart the World’s Largest Ball of Twine. Get a pair of shears, a basket and some very sticky boots. The ball has other ideas."
role: "Creator"
genre: "First-person digging"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 7"
createdAt: "2026-12-16T05:06:27Z"
year: "2026"
stack: ["Unity 7", "C#", "Blender", "Python", "Unity Burst", "HLSL", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/big-tangle/play/"
download: "https://github.com/nearbycoder/big-tangle/releases/latest"
website: "https://nearbycoder.github.io/big-tangle/"
githubLink: "https://github.com/nearbycoder/big-tangle"
featured: false
accent: "amber"
draft: false
image: "/images/games/big-tangle.webp"
imageAlt: "A giant ball of twine towers over a roadside ticket booth in the desert. A gap in the outer wrapping reveals bands of pink and purple yarn."
imageCaption: "The town has been winding since 1911. This is your first day."
demoVideos:
  - src: "https://nearbycoder.github.io/big-tangle/clips/trailer.mp4"
    title: "A help wanted sign in Big Tangle"
    caption: "A 54-second tour of the job, including a trip to the Yarn Barn and a close look at Snapback. Game sounds, music and English captions."
    captions: "/captions/big-tangle.vtt"
    poster: "/images/games/big-tangle-pull.webp"
---

The first useful thing you can do for the town of Big Tangle is ruin its only tourist attraction.

Orla Loomis started the ball in 1911. Everybody added a little. By the time it got to eighteen meters across, the highway had moved and the tourists had stopped coming. Now Orla's granddaughter Dot has a job for you.

## Pull a loose end

[Start at the fairground](https://nearbycoder.github.io/big-tangle/play/). Walk up to a strap with WASD and click a few times to cut through it. Right-click the cut end and follow the line around the ball as the strap comes off.

<figure><img src="/images/games/big-tangle-pull.webp" alt="A cut strap unwinds above a pair of open shears. A yellow tag hanging beside it reads 17 and ×1.85." width="1600" height="900" loading="lazy" /><figcaption>Seventeen pulls in a row. There's still time for another one.</figcaption></figure>

You get three seconds between pulls at the start. Here's a trick. Snip a few straps next to each other first. Then pull them off in quick succession. Listen to the note go up with each one.

Hold the right button to gather the loose yarn. The Yarn Barn buys it by the basket. Hank sells better tools out of his pickup. Eventually you can hire cats to do the unraveling and armadillos to roll up the mess.

<div class="project-media-gallery">
  <figure><img src="/images/games/big-tangle-dig.webp" alt="A rake cuts a tunnel through thick coils of purple, green and white yarn. A tag marks the depth at four meters." width="1600" height="900" loading="lazy" /><figcaption>There's solid material under the straps. You can dig a tunnel through it.</figcaption></figure>
  <figure><img src="/images/games/big-tangle-sell.webp" alt="Bright balls of yarn drop into a hopper below a pair of knitting needles at the Yarn Barn." width="1600" height="900" loading="lazy" /><figcaption>The knitting machine gets everything you sell. Keep an eye on the cacti in town.</figcaption></figure>
</div>

## Listen for the hum

The more you take off, the tighter the ball gets. You can hear the pitch climb. At 60% tension you get a better yield from digging. At 85% the bonus gets bigger. At 100% you have a problem.

<figure><img src="/images/games/big-tangle-snapback.webp" alt="Loose balls of yarn whirl out of a tunnel. A red Snapback warning appears above the ball." width="1600" height="900" loading="lazy" /><figcaption>Twelve seconds of Snapback.</figcaption></figure>

Unpinned tunnels start winding shut, straps grow back and anyone still inside gets a ride out. A giant safety pin will hold a tunnel open. You can also take a break at the Slack Shack or go pet a cat.

Once you've bought Velcro Boots, press **R** next to the ball. Now gravity pulls you toward its center. Walk all the way up and have a look at the town.

<figure><img src="/images/games/big-tangle-boots.webp" alt="A view from the top of the ball, looking past the shears toward tiny buildings and a distant water tower. Dot's chore is stamped Done." width="1600" height="900" loading="lazy" /><figcaption>The view from eighteen meters up.</figcaption></figure>

## How do you save a hole?

I wanted to be able to walk away, sell a basket of yarn and come back to the tunnel I'd just dug, right down to the odd little divot where I'd missed.

<figure><img src="/images/games/big-tangle-cut.webp" alt="A cutaway of the ball shows concentric layers of twine, multicolored cord and thick cable." width="1400" height="1400" loading="lazy" /><figcaption>A slice through the ball. Each layer calls for a different tool.</figcaption></figure>

The [ball in memory](https://github.com/nearbycoder/big-tangle/blob/main/game/Assets/Scripts/Ball/BallField.cs) is a grid 80 cells wide, high and deep. A number at each point says how far you are from the surface. Digging changes those numbers. [Unity Burst jobs](https://github.com/nearbycoder/big-tangle/blob/main/game/Assets/Scripts/Ball/BallMesh.cs) rebuild the surface and a [shader](https://github.com/nearbycoder/big-tangle/blob/main/game/Assets/Shaders/Yarn.shader) draws the strands. The shape of the hole survives even when the game has to draw a fresh surface over it.

I had a similar problem with [the ground under Lot Nine in Burrowbay](/games/burrowbay/#a-density-field-under-the-lot). There the hole can go a kilometer deep. Here the whole thing fits inside an eighteen-meter ball, and the walls can close up behind you.

Dot has 27 chores for you. There are two endings. I'll leave what's humming in the middle for you to find.

[Play with a mouse, controller or touch](https://nearbycoder.github.io/big-tangle/play/). The [release](https://github.com/nearbycoder/big-tangle/releases/latest) includes Windows, Apple silicon Mac, Linux and Android builds. On iPhone and iPad, Safari runs the whole game. The iOS project and unsigned app are available for developers.
