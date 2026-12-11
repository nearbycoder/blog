---
title: "SHATTERDAY"
summary: "A third-person game about digging away the Big Grumble, a grumpy talking asteroid on course for Hollyhock. You play Pip the bunny and have 90 days to shatter it. Each day you ride the Teacup down, dig until your air runs low, bungee home with a pouch of ore, sell it and upgrade."
role: "Creator"
genre: "Third-person digging"
platforms: ["Windows", "macOS", "Linux", "Android"]
engine: "Unity 6 (URP)"
year: "2026"
createdAt: "2026-12-10T04:35:09Z"
stack:
  [
    "Unity 6",
    "C#",
    "HLSL",
    "Sculta",
    "Hullyeah",
    "BoneDry",
    "Python",
    "FFmpeg",
    "GitHub Pages",
  ]
download: "https://github.com/nearbycoder/shatterday/releases/latest"
website: "https://nearbycoder.github.io/shatterday/"
githubLink: "https://github.com/nearbycoder/shatterday"
featured: false
accent: "violet"
draft: false
image: "/images/games/shatterday.webp"
imageAlt: "Pip, a bunny in a cream spacesuit with orange and teal trim, stands on a lilac low-poly peak beside the Teacup, a white lander with orange bands, a teal door and a striped handle. A striped beacon pole with an orange flag stands on the right. A banner says SUN SNEEZE COMING, Hide in shadow or dig 4 m down! 3, EXPOSED, and the Big Grumble's portrait says: Ooh, the sun's got the sniffles! Better hide, fuzzball! The HUD shows 0.034% and DAY 2 · 89 DAYS UNTIL SHATTERDAY."
imageCaption: "A Sun Sneeze is coming, and Pip is out in the open beside the Teacup."
---

The Big Grumble is a very large, very grumpy asteroid, and in 90 days it will hit Hollyhock, a tiny garden planet, on the morning of its festival. In SHATTERDAY, you play Pip, a bunny miner who lives aboard the Turnip, a turnip-shaped station in orbit. Every day, Pip rides a lander called the Teacup down to the Grumble and digs. The goal is to shatter the whole rock before Shatterday, the day it arrives.

Grandma Clover, a retired miner, is mission control on the radio, and Mossby buys everything Pip digs. The Grumble talks back. It's a free, open-source game for Windows, macOS, Linux and Android, made in Unity 6. Its design document says it's inspired by the genre and loop of asteroid-mining incremental games: timed dig shifts, then sell, upgrade and dig deeper.

## A day on the Grumble

Each morning starts on the Turnip. Clover offers three requests, one easy, one medium and one hard, such as digging out 30 m³ or bringing back 30 Frostcandy, and you pick one for a bonus of at least $60. Three free daily rituals add a little to the day's shift: Clover's Tea gives 10 seconds more air, the Cookie Tin keeps an emergency puff of 15 seconds for when your air runs out, and Water the Leaf adds 1%.

Then you launch. The Teacup lands on a pad that can't be dug, and Pip's air starts to run down from 60 seconds. You hold the left mouse button to dig, press C to scan for ore and G to throw a popper. Ore goes into a pouch that holds 40 units at first. If you keep digging without a break, your groove builds up over six seconds to ×1.5, and you bring back half as much ore again.

When the air runs low, you hold R to bungee back to the Teacup, or walk back and press E to board it. If the air runs out, Pip blacks out and loses half the pouch. At the end of the shift, Mossby buys all the rock you dug as rubble, by the cubic meter, and you sell your ore at Mossby's Trade Post. Prices drop as you sell a lot of one ore and recover a little each night, and they also swing up and down from day to day.

<div class="project-media-gallery">
  <figure><img src="/images/games/shatterday-hub.webp" alt="Inside the Turnip: a round room with a big window, a desk with scales on the left, a control desk in the middle, a telescope and Pip, while the Big Grumble, a lilac rock with two big teal eyes, looms over the back wall. Clover's Requests offer Dig out 30 m³ today, Reach 10 m below the pad and Bring back 30 Frostcandy, and Daily Rituals offer Clover's Tea, Cookie Tin and Water the Leaf. Clover says: Good morning, sprout! Tea's brewed, cookies are counted, and the Grumble still looks grumpy. Lovely day for digging!" width="1440" height="810" loading="lazy" /><figcaption>The first morning on the Turnip, with the Big Grumble looming behind it.</figcaption></figure>
  <figure><img src="/images/games/shatterday-dig.webp" alt="Pip, seen from behind, digs into a lilac slope. A label says Grumblestone, an orange GROOVE ×1.5 floats beside the crosshair, and BONK! −3 s air shows in red on the left. A banner says PEBBLE SHOWER!, Take cover! 8, EXPOSED, and a toast says Achievement! In the Groove. Clover's request, Dig out 30 m³ today, is almost done, the air counter reads 61 and the sun glows at the top left." width="1440" height="810" loading="lazy" /><figcaption>Digging through a Pebble Shower.</figcaption></figure>
</div>

## Tools and upgrades

Six tools take you deeper. The Pebble Pick, Grandma Clover's old pick, is free, and the Thumper Hammer costs $400. Then come the Twirly Drill for $2,000, the Sunbeam Laser for $42,000, the Plasma Whisk for $125,000 and the Bumblebee Swarm, a hive of tiny rockets, for $600,000. The rock gets harder toward the core, and each tool can only dig rock up to its own tier. When you hit something harder, the game tells you which tool you need.

There are 36 upgrades on top of that. Tools get more damage, faster hits, a wider radius and a chance of a triple hit. Pip's suit gets more air, more jetpack fuel, bouncier boots, a faster bungee and a scanner that learns to name ores and find curios. The Teacup gets a bigger pouch and can learn to land where you choose, and ore can fetch better prices. Poppers come in five kinds, from a Popper that blasts a round pit to a Burrow Rocket that burns a long tunnel, a Mole Machine that bores straight down and a Gulp Seed, a pocket black hole.

<figure>
  <img src="/images/games/shatterday-workbench.webp" alt="The Workbench menu, with $2,760 and three tabs: Tools, Tool upgrades and Poppers. It lists the Pebble Pick, tier 1 (Grandma Clover's old pick. Tap tap tap.), with an Equip button; the Thumper Hammer, tier 1 (Bigger thumps, bigger holes.), Equipped; the Twirly Drill, tier 2 (Spins through Bramblerock and Starjam.), for $2,000; and the Sunbeam Laser, tier 3. On the left is a workbench with tools on a red pegboard, and the top bar says Next tool: Twirly Drill, Ready! Tap to buy it." width="1440" height="810" loading="lazy" />
  <figcaption>The Workbench, after the test tour bought the Thumper Hammer.</figcaption>
</figure>

Some of the digging happens without you. The Turnip's Garden Deck has six slots for cannons that fire at the Grumble from orbit, in nine kinds, from the Pea Shooter for $1,500 to the Seed of Night, which plants a tiny black hole, for $1.2 million. The Buddy Hutch has four helpers: a Digger Buddy that carves rock around you, a Prospector Buddy that mines ore near you even through rock, a Puff Buddy that tops up your air, and a Boomer Buddy that lobs a popper every 10 seconds. Cannons and buddies only work during a shift, so more air gives them more time too.

## Trouble and treasure

From day 3, a shift can bring trouble. In a Pebble Shower, pebbles rain down for 12 seconds, and a hit in the open costs Pip 3 seconds of air, so you get under an overhang or dig in. Half the craters they leave hold a little Pebblite. In a Sun Sneeze, the sun flares for 7 seconds, and out of the shade, your air drains four times as fast. You're safe in a shadow or 4 meters down. The third event drops Sprout-1, Hollyhock's first satellite, 18 to 32 meters from you.

There are 37 curios to find: 36 in seven sets, and one more at the very center of the Grumble. Some lie on the surface, some are buried at a given depth, and some drop while you mine their ore. Clover's cabinet on the Turnip gives a hint for each one you're missing, like "Under Frown Crater, 10 m down." Each finished set gives a permanent bonus, from 10 more seconds of air to 10% more tool damage. There are also 42 achievements.

<div class="project-media-gallery">
  <figure><img src="/images/games/shatterday-sprout.webp" alt="Pip stands on a lilac peak, with the edge of a lander with a blue door and an orange ramp on the right. A banner says SPROUT-1 HAS LANDED, and a yellow marker on the left reads SPROUT-1 28m. A label over Pip says Frostcandy · $2. Clover's request is Bring back 10 Pebblite, and the HUD shows 0.032%, DAY 3 · 88 DAYS UNTIL SHATTERDAY and an empty pouch, 0 / 40." width="1440" height="810" loading="lazy" /><figcaption>Sprout-1 has just landed 28 meters away.</figcaption></figure>
  <figure><img src="/images/games/shatterday-curios.webp" alt="The Curios menu, next to a wooden cabinet with a tiny satellite on a low shelf, says 2 of 37 curios found. The Lost Luggage set, 1/4, has a set bonus of +10 s of air and lists the Holey Sock (One sock. The other one is still in the dryer of the universe.) and three missing curios with hints, such as Under Frown Crater, 10 m down. Hollyhock History, 1/6, has a set bonus of +15% jetpack fuel and lists the Sprout-1 Satellite (Hollyhock's first satellite. It only ever said 'beep'.) among hints for the others." width="1440" height="810" loading="lazy" /><figcaption>Clover's curio cabinet after three shifts.</figcaption></figure>
</div>

## The Big Grumble

The Grumble has a face on Nose Ridge, one of its six landing sites: two huge rock eyes that follow Pip, a pair of brows and four mouths that change with its mood. As more of it is dug away, its smug squint opens wide and its brows slide from smug to worried. The features sink into the rock when Pip gets close, and they're set back on the surface each morning, so craters slowly pull the face apart. It talks, too: 30 of the game's 96 voice lines are the Grumble's, and the rest are Clover's, Mossby's and Pip's.

The asteroid itself is a grid of 160 × 160 × 160 voxels, each a meter across, with a radius of 56 meters. Under a crust of Fluffstone come Grumblestone, Bramblerock, Sulkstone and the Heartshell around the core, and the ore gets richer with depth, from Frostcandy at $3 a unit near the surface to Grumbleheart at $200 deep inside. Each new game also carves 9 craters, 7 Sugarglass geodes big enough to stand in, 5 pockets of Starjam and a pocket of Grumbleheart at the core. In four runs for this page, the asteroid held between 724,754 and 762,062 m³ of rock, depending on the seed.

<figure>
  <img src="/images/games/shatterday-tunnel.webp" alt="Pip, seen from behind, stands in a tunnel 8 m down, between walls of purple rock and a slope of bright orange rock on the right, with a strip of teal sky at the top. A label says Pebblite · $4, a toast says Found a curio! Sprout-1 Satellite, and the pouch panel says Depth 8 m · Travelled 3 m. Clover's request is Travel 75 m in one shift." width="1440" height="810" loading="lazy" />
  <figcaption>A tunnel the test tour dug 8 meters down. The camera dissolves the rock between itself and Pip.</figcaption>
</figure>

## Digging a sphere

The game turns the voxels into a faceted mesh with surface nets, in Burst-compiled jobs that work on chunks of 16 × 16 × 16 voxels, and it bakes the colliders off the main thread. Every kind of digging, by Pip's tools, poppers, cannons, buddies or falling pebbles, goes through one method, `DigSphere`.

<figure>
  <picture><source srcset="/images/games/shatterday-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/shatterday-code.webp" alt="C# source, lines 176 to 210 of VoxelWorld.cs. The loop visits every voxel inside the sphere and skips empty ones. A voxel whose material is harder than the tool's tier is skipped and counted, and the hardest such material is kept. Otherwise it removes density, scaled from full at the center to 35% at the edge and by the material's dig speed, and clears a voxel left below the surface threshold. The removed volume is added up per material, then the remaining volume goes down and the chunks around the sphere are marked for meshing." width="1710" height="1281" loading="lazy" /></picture>
  <figcaption>The heart of <code>DigSphere</code>, in <code>VoxelWorld.cs</code>.</figcaption>
</figure>

For each voxel inside the sphere, it first compares the material's hardness with the tool's tier. Rock that's too hard is left alone, and the hardest one is remembered for the message that names the tool you need. Otherwise, it takes away density: the most at the center and 35% of that at the edge, scaled by how fast that material digs. Density below the surface threshold would be invisible, so a voxel left under it is cleared completely.

The removed volume is added up per material, which is how the game counts the ore you dig. Then the remaining volume goes down, and the chunks around the sphere are marked to be meshed again.

## How it was made

The repository has four commits, from December 9 to December 11, 2026. The first adds a short README and an icon. The second adds the whole game, its tools, its docs and its website at once, and lists Claude Opus 5.5 as a co-author. The third merges it from a pull request, and the fourth, from December 11, adds a Buy me a coffee link to the website, again with Claude Opus 5.5 as a co-author. The dev log in `docs/iterations` covers ten iterations, from the core loop and the economy bot to the Turnip's set dressing, shift events and curios, a coach for new players, readable screens and the release.

The 86 props and the characters are written as code in Sculta. Hullyeah repairs them, keeps them under a triangle budget, packs UVs for the static props and builds the Teacup's collision hulls, and BoneDry rigs and animates the characters and the props with moving parts. Python build scripts drive it all, and the notes on the characters say no Blender was used. The concept art, logo and icon were generated with Google Gemini. The concept art was the reference for the models, and the game itself uses the Gemini logo and icon, plus character portraits cropped from the concept art for its dialogue boxes. The music, the sound effects and all 96 voice lines were generated with [ElevenLabs](https://elevenlabs.io/), then processed with scripts that use FFmpeg, and they're all in the repository.

Two bots test the game. A smoke tour plays several shifts without a window and saves screenshots, and an economy bot plays all 90 days at several skill levels. In the numbers the dev log gives for the release, its balanced player shatters the Grumble on day 58 of a Classic game, and its casual and novice players between days 70 and 77. Those figures come from the bot, not from playtests.

## Play it

SHATTERDAY is free to download from the [latest release](https://github.com/nearbycoder/shatterday/releases/latest) for Windows (about 69 MB), macOS (about 78 MB), Linux (about 66 MB) and Android 8.0 or later (about 61 MB). The Windows build isn't code-signed, so SmartScreen may ask before running it. The Mac app isn't notarized, so macOS blocks it the first time you open it. You can allow it under Privacy & Security in System Settings. The Android APK is signed with a debug key, and the release notes warn that a later release signed with another key may need you to uninstall first, which deletes your save.

For iPhone and iPad, there's an Xcode project (about 288 MB) instead of an app: you sign it with your own Apple ID and run it on your device.

On a keyboard, WASD or the arrow keys move, Space jumps, and holding it fires the jetpack. The left mouse button digs. Hold R to bungee home, and press E to board the Teacup, C to scan, G to throw a popper, V to switch poppers and Esc to pause. The right mouse button switches the Bumblebee Swarm between a spray and a tight line. Controllers and touch screens work too.

You pick Cozy, Classic or Tough when you start a new game. Cozy has no deadline, and on Tough, ore is worth 25% less. The game saves when you launch a shift and when it ends, and quitting halfway through a shift loses that day's digging. Each save keeps a compressed copy of the whole voxel grid, so every hole you dig is still there next time.

<figure>
  <img src="/images/games/shatterday-title.webp" alt="The title screen. The SHATTERDAY logo, in cracked stone letters studded with orange and teal crystals, sits above the tagline The Big Grumble lands in 90 days. Dig it to pebbles first! and three buttons: New Game, Settings and Quit. On the right is the Big Grumble, a lumpy lilac asteroid with big teal eyes, brows and a small mouth. Small print in the corner says v0.1 · open source · made with love for small diggers." width="1440" height="810" loading="lazy" />
  <figcaption>The title screen.</figcaption>
</figure>

The settings cover music, sound and voice volumes, look sensitivity, text size, touch button size, subtitles, an inverted camera, aim assist, camera shake, reduced flashing, tapping to mine instead of holding, tips, and Auto, Low, Medium or High graphics. The game's [website](https://nearbycoder.github.io/shatterday/) has all the downloads.

[Browse the source on GitHub](https://github.com/nearbycoder/shatterday). The creation date shown here is the GitHub repository's UTC creation date. The pictures were captured for this page from the Linux release, running without a window on an AMD Radeon 8060S at 1600 × 900, then scaled down. They were taken by the game's own smoke tour, in three runs with different seeds. The tour starts a new Classic game, gives Pip $5,000 for a Thumper Hammer, Bubble Tanks, a pack of poppers and a Pea Shooter, plays three shifts and forces a shift event in each, so the events show up earlier than they would in a normal game.
