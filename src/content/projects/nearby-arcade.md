---
title: "Nearby Arcade"
summary: "Play 120 free browser games. Pick a genre, save your favorites or let the arcade surprise you."
role: "Creator"
createdAt: "2026-12-13T22:05:39Z"
year: "2026"
stack: ["JavaScript", "HTML", "CSS", "Web Audio", "GitHub Pages", "Node.js"]
link: "https://games.nearbycoder.com/"
githubLink: "https://github.com/nearbycoder/games"
featured: false
accent: "violet"
draft: false
image: "/images/projects/nearby-arcade-120.webp"
imageAlt: "Nearby Arcade in gold and pink above a pixel-art Tulsa skyline. The first three covers are EBBFALL, Bumbershooter and Hot Mitts."
imageCaption: "The arcade’s share image. The skyline is Tulsa, after dark."
---

If you want to know how I made a game, open the [game archive](/games/). If you have ten minutes and want to play one, [Nearby Arcade](https://games.nearbycoder.com/) takes you straight to the game.

## Six games in Unity 7

Open [the Unity 7 shelf](https://games.nearbycoder.com/?q=Unity+7) to play all six. If you want a little help picking one, here's what you'll be doing in the first minute.

- In [EBBFALL](/games/ebbfall/), take a scout buggy out onto the seabed or try to keep a lighthouse standing through the night.
- [Bumbershooter](/games/bumbershooter/) gives you a sky full of umbrellas, a pile of rubber boots and a frog named Crumpet.
- In [Hot Mitts](/games/hot-mitts/), punch a heap of ice and take the chips home before your little stove freezes.
- Run a lap in [The Hills Are Snoring](/games/the-hills-are-snoring/) and watch a tiny copy of you repeat every jump.
- Snip a strap on the world's largest ball of twine in [Big Tangle](/games/big-tangle/). See how far you can unwind it in one go.
- Press the crosswalk button in [There Was Traffic](/games/there-was-traffic/). Otto's date is waiting just across the street.

## How 70 repositories became 120 games

Some repositories hold a whole collection. [Toybox Games](/games/toybox-games/) has 11 games in a single repository. [Ferravex](/projects/ferravex/) contributes another 39. The [Slick collection](https://games.nearbycoder.com/?collection=slick) lets you launch Clover Run, Windmill Heights and Comet Courier individually from [one game engine](/projects/slick/).

<figure>
  <img src="/images/projects/nearby-arcade-toybox-120.webp" alt="Nearby Arcade filtered to the 11 Toybox games, with Stud Logic, Gear Garden and Fishbowl Express across the first row." width="1440" height="920" loading="lazy" />
  <figcaption>The Toybox collection. Pick a cover to open that game.</figcaption>
</figure>

## A link to a shelf

Press `/` to search, or filter the games by genre, collection and video. Each choice goes into the address bar. You can bookmark [just Toybox](https://games.nearbycoder.com/?collection=toybox) or send someone [the games with trailers](https://games.nearbycoder.com/?media=trailer). Hearts save favorites in this browser. The sound switch lives there too.

The information button on each card opens a panel with a bigger cover, the source and a link to the game or engine write-up. There are 41 trailers and 53 shorter previews. The player waits until you choose one to load the video.

<figure>
  <img src="/images/projects/nearby-arcade-ebbfall.webp" alt="The EBBFALL panel over the dimmed game shelf. A stranded ferry fills the picture above Play, Preview, Source and Game notes links." width="1440" height="920" loading="lazy" />
  <figcaption>In <a href="https://games.nearbycoder.com/?q=EBBFALL">EBBFALL</a>, choose Preview to see the flooded crossing or Game notes to read <a href="/games/ebbfall/#how-much-road-is-left">how the tide works</a>.</figcaption>
</figure>

## How it was made

The catalog is [one JavaScript file](https://github.com/nearbycoder/games/blob/main/games.js). Each entry has a title, a cover ID, a repository, a playable URL and some search terms. The [checker](https://github.com/nearbycoder/games/blob/main/scripts/check.mjs) catches reused IDs, duplicate play links, missing covers and covers without a game. It counted 22 videos with captions on December 17, including the EBBFALL preview and all five Unity 7 trailers.

The site is plain HTML, CSS and JavaScript, served by GitHub Pages. You can open `index.html` from a checkout. The filters still work from a file, though the address bar only changes on a website. The two screenshots above came from running that checkout in Chromium.
