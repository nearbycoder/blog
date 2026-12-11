---
title: "Cloudroot"
summary: "A cozy crafting game set on paper islands floating above the clouds. You play Sprig, a tiny sprout-spirit who chops, mines and crafts, presses gold into Glims and spends them to raise 24 more islands in five biomes."
role: "Creator"
genre: "Cozy crafting"
platforms: ["Windows", "macOS", "Linux", "Android"]
engine: "Unity 6 (URP)"
year: "2026"
createdAt: "2026-12-10T19:40:52Z"
stack:
  [
    "Unity 6",
    "C#",
    "HLSL",
    "Blender",
    "Python",
    "NumPy",
    "GitHub Actions",
    "GitHub Pages",
  ]
download: "https://github.com/nearbycoder/cloudroot/releases/latest"
website: "https://nearbycoder.github.io/cloudroot/"
githubLink: "https://github.com/nearbycoder/cloudroot"
featured: false
accent: "sky"
draft: false
image: "/images/games/cloudroot.webp"
imageAlt: "Sprig, a round cream-colored sprout with two leaves on its head and a pick in its hand, stands where the paths cross on the home island, next to the prompt E Use Workbench. Around it are two red Mints with gold coins on their roofs, two stepped brick Kilns, a black Cookpot over a fire, a Loom with striped cloth, a Workbench hung with tools, a Market stall with a striped awning and a Drone Hut, and a small drone with propeller leaves flies below the Workbench. Rope bridges lead to green islands on both sides over pale blue paper clouds. The HUD shows four hearts, level 18, 662 Glims, Day 14 · Day and the goal Raise 16 islands 10/16."
imageCaption: "The home island 80 minutes into a game played by Cloudroot's own bot."
---

Cloudroot starts on the last floating island above an endless sea of clouds. You're Sprig, a tiny sprout-spirit with a twig for a pick. You chop trees and crack rocks, turn what you gather into bricks and ingots, and press gold into Glims, the sky's coins. Glims raise new islands up out of the clouds, and the goal is to bring back the whole archipelago and build the Skyheart Beacon to relight the sky.

The README says it's an original game inspired by the loop of _Forager_ (harvest, craft, buy land, level up, unlock), with its own world, characters, art, audio and code, and its website says it has no connection to the makers of any other game. It's free and open source under the MIT license, for Windows, macOS, Linux and Android. There's no browser version, and the [website](https://nearbycoder.github.io/cloudroot/) says an iPhone and iPad version is on its way through TestFlight.

## Gather and craft

You hold Space or the left mouse button to swing at the tree, rock or bush in front of you. Every swing uses a little energy, and the bar only refills by itself up to 30%, so you eat as you go: berries, mushrooms and sunfruit, and later Berry Jam and Mire Stew from a Cookpot. When the bar is empty, your swings take twice as long.

What you gather goes into buildings. A Kiln fires stone into bricks, smelts iron and gold ore into ingots with a lump of coal each and bakes sand into glass. A Mint presses each gold ingot into six Glims. You can queue up to 99 jobs at a building and go back to gathering while it works. A chain of 20 goals shows the next step, starting with "Chop a tree" and "Gather 10 Stone", and each one pays a small reward.

<figure>
  <img src="/images/games/cloudroot-kiln.webp" alt="The Kiln panel over the dimmed home island, titled Kiln with the line Smelts ore, fires bricks and bakes glass. At the top, a progress bar reads Making Gold Ingot… (2 queued), next to a red Cancel all button. Below are six recipes, each with its ingredients, a time and +1, +5 and Max buttons: Coal, Brick, Gold Ingot, Iron Ingot, Glass and Brick x2. The pickup list on the left reads +8 Wood (28), +2 Iron Ingot (5), +3 Gold Ore (4) and +1 Stone (35)." width="1440" height="810" loading="lazy" />
  <figcaption>A Kiln smelting gold, 69 minutes into the bot's game.</figcaption>
</figure>

## Raising the sky

The sky is a five-by-five grid of island slots with your home island in the middle. Every island is a square of 11 by 11 tiles with its corners cut off and a path along its middle row and column. You can raise any slot next to an island you own by paying the price on its tag, which floats in the clouds and shows on the Sky Map. The first island costs 15 Glims, the second 50 and the third 95, and the price keeps climbing with every island you raise. Islands in the outer ring cost 20% more.

When you pay, the island rises out of the clouds and unfolds like a pop-up book, and rope bridges join it to its neighbors. A new island starts with nine things to harvest, and more grow back over time.

<div class="project-media-gallery">
  <figure><img src="/images/games/cloudroot-raise.webp" alt="Sprig swings a pick at the west edge of a green island. Below and to the left, a dark gray island with glowing orange cracks and a brown path rises out of the clouds, still half folded, with paper cloud puffs around its base. The HUD shows 0 Glims, Day 1 · Day and the goal Gather 10 Stone 9/10." width="1440" height="810" loading="lazy" /><figcaption>An Emberfall island rising, from an edited save.</figcaption></figure>
  <figure><img src="/images/games/cloudroot-sky-map.webp" alt="The Sky Map panel, with the line Raise islands next to the ones you own. Each biome holds new treasures. It is a five-by-five grid of cards. Owned islands show a small island and a name: Frostpeak at the top, Emberfall on the left, Sunscorch * on the right, Glowshroom at the bottom and Meadow around the middle, where Meadow *** is outlined in green. Slots next to them show faded islands and price buttons of 750 or 900 Glims, and the four corners show question marks." width="1440" height="810" loading="lazy" /><figcaption>The Sky Map 79 minutes in. Stars count bloom levels, and the green card is where Sprig is.</figcaption></figure>
</div>

## Five biomes

The eight islands around home are Meadow, like home itself. The outer 16 are split by direction:

- **Frostpeak** (five islands, to the north): frost pines, ice rocks, frost crystals and plenty of iron.
- **Sunscorch Dunes** (three, to the east): cactuses, gold rocks, sandstone that gives sand for glass, and sunblooms that grow sunfruit.
- **Glowshroom Mire** (five, to the south): giant mushrooms, clay mounds, bog reeds and glowshrooms.
- **Emberfall** (three, to the west): charred trees, obsidian and ember vents, whose ember cores go into steel.

Glim crystals can sprout on any island, and a treasure chest turns up somewhere every few minutes.

<div class="project-media-gallery">
  <figure><img src="/images/games/cloudroot-frostpeak.webp" alt="A snowy island with pale blue paths, dark green frost pines, blue frost crystals, gray rocks flecked with orange and a lantern on a post. Sprig stands at the crossing next to the prompt E Use Lantern, a small blue wisp floats near the top, and a toast at the bottom reads A wisp on Frostpeak wishes for 3 Berry Jam. A wooden bridge leads off the bottom edge." width="1440" height="810" loading="lazy" /><figcaption>Frostpeak on day 5.</figcaption></figure>
  <figure><img src="/images/games/cloudroot-mire.webp" alt="A dark green island with purple paths, giant mushrooms with spotted pink caps, brown clay mounds and bog reeds. Sprig swings at a cluster of glowing teal mushrooms, and the pickup list reads +1 Glowcap (1). A wooden bridge runs up to the island above, and a price tag reading 235 floats in the clouds on the left." width="1440" height="810" loading="lazy" /><figcaption>Glowshroom Mire on day 4.</figcaption></figure>
  <figure><img src="/images/games/cloudroot-dunes.webp" alt="A sandy island with red-brown paths, green cactuses with pink flowers, stepped sandstone rocks, a gold rock and a lantern. Sprig has just crossed a rope bridge from a green Meadow island on the left. Below the lantern, a wisp has a bubble showing a dark crystal and 1/6." width="1440" height="810" loading="lazy" /><figcaption>Sunscorch Dunes on day 8.</figcaption></figure>
</div>

Harvesting, crafting and building on an island make it bloom. Each of its three bloom levels pays out Glims and experience and makes room for two more things to grow, and the third also gives a Star Shard.

## Buildings, skills and picks

There are 11 buildings, counting the Beacon. You can build a Kiln and a Mint from the start, and skills unlock a Workbench for gears, steel and better picks, a Cookpot, a Loom that spins thread, a Market that buys anything in your bag, Lanterns, a Drone Hut, a Vault and a Star Shrine. A Drone Hut's little propeller drone harvests nearby and sends the loot straight to your bag. A Vault pays 6 Glims a minute plus 1.2% of the Glims you're carrying, up to 250 a minute, and the Star Shrine turns Star Shards into skill points.

Every level brings a skill point. The skill tree has four branches, Gathering, Industry, Commerce and Arcana, and each is a line of six skills learned in order. Gathering starts with Sturdy Swing, one more damage per hit, and Arcana ends with Skyheart Lore, which reveals the Skyheart Beacon's blueprint.

<figure>
  <img src="/images/games/cloudroot-skills.webp" alt="The Skills panel, with Skill points: 0 under the title. Four columns, Gathering in green, Industry in orange, Commerce in yellow and Arcana in purple, each hold six round icons joined by a line. Five Gathering, four Industry, five Commerce and three Arcana icons are filled in, and the rest are gray. A note at the bottom reads Tap a skill to see what it does. Level up to earn skill points!" width="1440" height="810" loading="lazy" />
  <figcaption>The skill tree after 87 minutes, with 17 of its 24 skills learned.</figcaption>
</figure>

You start with a Twig Pick that does 1 damage. The Workbench forges four more: the Iron Pick (2), the Frost Pick (3), the Obsidian Pick (5) and the Star Pick (8), the last from three Star Shards, four steel and six gold ingots.

## When the sky goes dark

A day lasts six minutes, and about a minute and a half of it is night. Then gloomlings appear on the islands you've raised, but never on home or in a lantern's light, and they back away from lanterns. One that's chasing Sprig can still follow it across a bridge onto home. Each bite costs half a heart, and if your hearts run out, you faint and wake up at home. You can also fight back with your pick, and a beaten gloomling leaves Gloom behind, which the Market buys.

Wisps start to drift in once you've raised an island. Each one wishes for something, such as a stack of wood or a few jars of jam, and pays Glims and experience when you bring it, with a 40% chance of a Star Shard on top.

<figure>
  <img src="/images/games/cloudroot-night.webp" alt="The home island and the island west of it at night, in dark blue and green. Four purple gloomlings with pointed ears and glowing pink eyes prowl the west island. On the home island, Sprig stands by a Kiln next to the prompt E Use Kiln, and a glowing wisp with a bubble reading 9/27 floats nearby. A toast at the bottom reads You fainted! Waking up at home…" width="1440" height="810" loading="lazy" />
  <figcaption>The first night of the bot's game, soon after gloomlings made Sprig faint.</figcaption>
</figure>

## Paper cut by a shader

Cloudroot looks flat, but its world is laid out in 3D. The ground is a plane, and trees, rocks and buildings are flat sprites standing upright on it. The camera looks straight down, and its projection is sheared so that height shows as distance up the screen. That keeps the tiles square while the upright sprites show at full size.

Each island is one simple mesh, a flat octagon with eight walls hanging from its edges, and a shader cuts the paper out pixel by pixel. On the top, it draws torn scraps of lighter paper and the paths. On the walls, it draws the clay cliff and the keel below it.

<figure>
  <picture><source srcset="/images/games/cloudroot-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/cloudroot-code.webp" alt="HLSL source, lines 128 to 161 of Ground2D.shader. For a pixel on an island's wall, it sets d to how far down the wall the pixel is. Within the cliff's height, it draws two bands of clay split by a jagged CR_CutJitter line, a zigzag hem from CR_Zig over the top, a shadow under each, and slightly darker side faces. Below the cliff, it cuts the keel from a wide, shallow CR_Keel sheet and a narrow, deep one on top of it, with a shadow, darkens the keel just under the cliff, and finishes with a paper grain." width="1710" height="1248" loading="lazy" /></picture>
  <figcaption>The part of the island shader in <code>Ground2D.shader</code> that draws an island's sides.</figcaption>
</figure>

Here, `d` is how far down the wall a pixel is. The cliff is two bands of clay, and the line between them is made of short, straight scissor snips. A zigzag hem, like an edge cut with pinking shears, hangs over the top of the cliff. Below it, the keel is two paper shapes stacked on each other, each cut with seven straight snips and deepest near the middle. Each shadow is the same shape again, moved a little and drawn darker. The snips follow a seed worked out from each island's position, so the islands aren't all cut alike.

## How it was made

The repository has 15 commits, all from December 10, 2026. The first adds a README and an icon, and the second adds the whole game at once. The third switches it to the cut-paper look and redraws every sprite. The rest teach the bot to finish the game, add a release script, fix details in the menus, add screenshots to the README and, last, add the website. Two of them merge branches, and the other 12 after the first list Claude Opus 5.5 as a co-author.

An iteration log in the repository describes 14 rounds of changing the game, rebuilding it and reading the report of a bot playthrough. The first build was 3D, and the third round rebuilt it in 2D. In the tenth, three art styles were drawn in Blender with the same subjects (ink and woodcut, cut paper and risograph), and cut paper was chosen.

All 122 sprites come from Python scripts for Blender. Blender renders each sprite's paper pieces as a map of numbered shapes, and NumPy turns that map into paper: every piece gets a slightly different tint, a soft shadow down and to the right and a sliver of light along its upper-left edges. A script made all 67 sound clips with the [ElevenLabs](https://elevenlabs.io/) sound-effects and music APIs, including three 75-second music tracks, and they're all in the repository.

The bot from the log is part of the game itself. Started with a command-line flag, it plays through the same input and commands as a player, takes screenshots as it goes and writes a report. The log says its last long run raised all 24 islands after 6,116 seconds of play and built the Beacon after 6,378, about an hour and 46 minutes, with no errors. Eleven EditMode tests check the game's data and rules, such as that everything the Beacon needs can be gathered or crafted and that nothing bought with Glims sells back at a profit.

## Play it

Download it from the [latest release](https://github.com/nearbycoder/cloudroot/releases/latest): a zip for Windows (about 43 MB), macOS (about 52 MB, for Apple silicon and Intel Macs on macOS 12 or later) or Linux (about 41 MB), or an APK for Android 8.0 or later on 64-bit ARM (about 38 MB). None of them is signed by a verified developer, and the release notes explain how to get past the warnings on macOS, Windows and Android.

On a keyboard, WASD or the arrow keys move, and Space or the left mouse button harvests and attacks. E or the right mouse button uses a building or talks to a wisp, F or Q eats, and Shift dashes once you've learned Sky Dash. B, K, I and M open Build, Skills, the bag and the Sky Map, and the mouse wheel zooms. It also plays with a controller, and on Android with an on-screen joystick and buttons.

The game saves by itself every minute and when you quit, and starting a new game replaces your save. The settings have volumes for everything, the music and the sound effects, plus screen shake, three graphics levels and full screen.

[Browse the source on GitHub](https://github.com/nearbycoder/cloudroot). The creation date shown here is the GitHub repository's UTC creation date. The pictures of the game were captured for this page from the Linux release, running at 2560 × 1440 on an AMD Radeon 8060S in a virtual display with no window, then scaled down. The game's bot played a new game for 90 minutes at eight times speed and took screenshots as it went. It reached level 18 and raised 11 of the 24 islands, with no errors. The rising island comes from a short run of the bot on an edited copy of that game's first save, with a second island, four boulders at its west edge, 42 Glims and a Mint at work on 18 more.
