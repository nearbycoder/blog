---
title: "Super Beet Boy: The Wither Court"
summary: "A 2D platformer with a Metroidvania structure, played in a browser. Super Beet Boy runs east through 20 worlds to win back the Harvest Crown from the Wither Court, collecting six relics that open new paths, hunting for 19 hidden medallions and facing five bosses. A built-in bot can play the whole game."
role: "Creator"
genre: "Metroidvania platformer"
platforms: ["Web"]
engine: "Unity 6"
year: "2026"
createdAt: "2026-12-09T01:59:10Z"
stack:
  [
    "Unity 6",
    "C#",
    "WebGL",
    "WebAssembly",
    "Python",
    "Pillow",
    ".NET",
    "HLSL",
    "GitHub Pages",
  ]
link: "https://nearbycoder.github.io/super-beet-boy/play/"
website: "https://nearbycoder.github.io/super-beet-boy/"
githubLink: "https://github.com/nearbycoder/super-beet-boy"
featured: false
accent: "rose"
draft: false
image: "/images/games/super-beet-boy.webp"
imageAlt: "Super Beet Boy, a beet with leafy hair, white gloves, brown boots and a green vine whip, leaps over the sandy cliffs of the Coral Tidepool Lagoon, grabbing a coin, under a blue sky. On the right, two question blocks flank a teal block with a beet emblem, and a hermit crab and a radish with a green shell walk the beach below, with another hermit crab on the cliff top at the left. The HUD shows four hearts, World 7: Coral Tidepool Lagoon, Act II: Nectar, Sand and Tide, Coins 9/100 and Medallions 0/19."
imageCaption: "The Coral Tidepool Lagoon, the seventh world, with the Briar Whip in hand."
---

Last night, the Wither Court crept down from the Starlight Citadel and stole the Harvest Crown. Without its starlight, the gardens are turning gray, and the Crown's glow has scattered across twenty lands as Starlight Medallions. Super Beet Boy, a beet with leafy hair, wakes up in the Sunlit Garden Plains and heads east to gather every one of them and take the Crown back.

It's a 2D platformer with a Metroidvania structure, made in Unity 6 and played in a browser with a keyboard, a gamepad or touch. Its README calls it an original platformer, and it has its own world, characters, story and music.

<figure>
  <img src="/images/games/super-beet-boy-opening.webp" alt="The start of a new game in World 1: Sunlit Garden Plains, Act I: The Greying Gardens. A dialogue box with a beet's portrait says: Elder Sprout. Beet! Wake up! Last night the Wither Court crept down from the Starlight Citadel and stole the Harvest Crown. Behind it, Super Beet Boy stands on checkered dirt under a blue sky, below floating coins and a row of brick and question blocks. The HUD shows three hearts, Coins 0/100 and Medallions 0/19." width="1440" height="810" loading="lazy" />
  <figcaption>The opening, in the Sunlit Garden Plains.</figcaption>
</figure>

## Twenty worlds

The worlds run in a line from west to east, in five acts of four. Leaving a world at its east end takes you into the next one, and its west end takes you back. The first act runs from the Sunlit Garden Plains through root caverns and a bramble wood to a glowing fungal grotto. The next three visit a honeycomb hive, spice dunes, a coral lagoon and a sunken greenhouse; a glacier, a volcano, a marsh and a haunted pumpkin manor; and a clockwork conservatory, crystal mines, a maple canopy and a sky orchard. The last act climbs a thunder spire and crosses an orchard valley and temple ruins to the Starlight Citadel.

Each world has its own tiles and colors, a weather effect such as falling petals, snow or rising embers, and one of seven music loops. Many add a twist: crumbling floors in the caverns, mushroom springs in the grotto, slippery ice on the glacier, lava in the volcano, moving platforms in the conservatory, and rising wind in the canopy, the sky orchard and the spire. The Abyssal Sunken Greenhouse takes place mostly under water, and the Haunted Pumpkin Manor is dark except for a lantern glow that follows the hero.

Between them, the levels hold 1,760 coins, 50 gems worth five coins each, 181 question blocks (22 of them with a heart inside), 22 secret blocks worth 10 coins each and 332 enemies of 30 kinds, from Turnip Stompers and Peekaboo Onions to Brass Cog-Beetles and Wisp Lanterns. Every 100 coins refill your hearts.

<div class="project-media-gallery">
  <figure><img src="/images/games/super-beet-boy-greenhouse.webp" alt="Under water in World 8: Abyssal Sunken Greenhouse, Act II: Nectar, Sand and Tide. Super Beet Boy lashes a green vine whip toward a glowing green point, below a ceiling of blue tiles, with a question block, a glass case holding a beet emblem and coins floating around. The HUD shows four hearts, Coins 80/100 and Medallions 0/19." width="1440" height="810" loading="lazy" /><figcaption>Swimming through the Abyssal Sunken Greenhouse.</figcaption></figure>
  <figure><img src="/images/games/super-beet-boy-volcano.webp" alt="World 10: Chili Caldera Volcano, Act III: Fire, Frost and Phantoms. Super Beet Boy, wearing a spinning acorn drill, corkscrews through the air between pillars of cracked black rock that rise from a sea of orange lava, under a dark red sky with floating embers. On the right, a shrine's purple crystal stands beside a banner and a cluster of orange crystals. The HUD shows five hearts, Coins 60/100 and Medallions 0/19." width="1440" height="810" loading="lazy" /><figcaption>The Acorn Drill over the lava of the Chili Caldera Volcano.</figcaption></figure>
  <figure><img src="/images/games/super-beet-boy-manor.webp" alt="World 12: Haunted Pumpkin Manor, Act III: Fire, Frost and Phantoms. The scene is dark purple, lit by a soft glow around Super Beet Boy, now orange-red with a flame for hair, who jumps beside three question blocks. Below are a green gem, a shelf with three candles and a row of bricks broken by a wide gap, with coins scattered around and a faint ghost in the top right corner. The HUD shows five hearts, Coins 56/100 and Medallions 0/19." width="1440" height="810" loading="lazy" /><figcaption>The Haunted Pumpkin Manor, with the Chili Flame chosen.</figcaption></figure>
</div>

## Six relics

The Elder Sprout's advice at the start is to run east, where six old relics sleep along the road. Four of them open a new kind of sealed gate, and the other two open up deep water and rising wind:

- The **Briar Whip**, in the Bramble Thicket Woods, tears through thorn walls, green Briar gates and bricks, and latches onto glowing vine hooks to zip across gaps.
- The **Acorn Drill**, in the Amber Honeycomb Hive, corkscrews forward, or straight down from the air, through cracked rock and Iron-Root gates.
- The **Dewdrop Aqua**, in the Coral Tidepool Lagoon, is a bubble helmet for diving into deep water and swimming in any direction, and it fires bubble shots.
- The **Chili Flame**, in the Chili Caldera Volcano, throws bouncing fireballs that melt ice blocks and frozen gates.
- The **Comet Dash**, in the Clockwork Conservatory, is a burst of speed, even in mid-air, during which enemies and spikes can't hurt you. It breaks through crystal walls and Crystal gates.
- The **Maple Cape**, in the Golden Maple Canopy, glides while you fall, rides rising wind and spins to swat enemies away.

Q and E switch between the relics you've found, 1 to 6 pick one, and the action button uses the chosen relic. Super Beet Boy's look changes with it: an acorn cap with a drill point for the Acorn Drill, for example, or a head of flames for the Chili Flame. Swimming with the helmet and gliding with the cape work whichever relic is chosen.

Bumping into a sealed gate names what it needs, such as "Sealed. This gate needs the Acorn Drill. Remember it and come back later!" A gate opens only to its own relic. The Ancient Root Key, found in the Ancient Root Temple Ruins, opens the Citadel's golden seals and the medallion vaults in the last few worlds.

<figure>
  <img src="/images/games/super-beet-boy-drill.webp" alt="World 5: Amber Honeycomb Hive, Act II: Nectar, Sand and Tide, in orange and gold. Super Beet Boy stands on a ledge of dripping honeycomb in an acorn cap with a drill point, next to a beehive on the left and a tall carved door marked with an acorn drill on the right. A dialogue box with the same portrait says: Relic: Acorn Drill. Press ACTION to corkscrew forward, or hold DOWN in the air to drill straight down. Cracked rock and Iron-Root gates crumble before it." width="1440" height="810" loading="lazy" />
  <figcaption>Finding the Acorn Drill in the Amber Honeycomb Hive.</figcaption>
</figure>

## Medallions and hearts

Each of the first 19 worlds hides a Starlight Medallion that needs a relic from further east or the Root Key. Most sit behind a sealed gate or wall, and a few lie deep under water or at the top of a column of rising wind, so finding them means coming back. A sign in the first world points out the first one: "That glowing Medallion is sealed behind thorny vines. A Briar Whip could lash them open..." Every four medallions grow a new heart, and so does beating each of the first four bosses, up to ten hearts from the three you start with.

Shrines, purple crystals on stone bases, save your progress and restore your hearts. Falling into a pit or into lava costs a heart and puts you back on solid ground, and losing your last heart sends you back to the last shrine, 10 coins poorer. M opens a map of the Harvest Kingdom that lists the worlds you've found with their relics and bosses, along with your relics, medallions and key. Clicking a world you've found takes you to its first shrine.

<figure>
  <img src="/images/games/super-beet-boy-map.webp" alt="The world map, opened in World 18. Its title reads HARVEST KINGDOM 20-WORLD METROIDVANIA MAP (Click any discovered world to Fast-Travel). Twenty tiles in four rows list the worlds with their relic or boss, such as W3: Bramble Thicket Woods, Briar Whip, and W4: Bioluminescent Fungal Grotto, Boss: Thicket Titan. W18 is pink, and W19 and W20 show ???. The footer says Relics 6/6, Starlight Medallions 0/19, Root Key: No, and Select a discovered world to fast-travel to its first shrine." width="1440" height="810" loading="lazy" />
  <figcaption>The world map in World 18, with all six relics found.</figcaption>
</figure>

## Bosses

Five of the worlds have a boss. The first four are the Thicket Titan, Guardian of the Grotto; the Tidecrusher Snapper, Terror of the Sunken Greenhouse; the Phantom Shallot, Lord of Pumpkin Manor; and the Stormwing Albatross, Sovereign of the Cloudtops. Each fight opens with a short exchange. The Thicket Titan rumbles, "ROOOT... TRESPASSER... THE GROTTO SLEEPS. YOU WILL TOO." Super Beet Boy answers, "Big, slow and grumpy. Stomp it when it stumbles!" Purple barriers close the arena, and the map won't fast-travel out of it: "No escape mid-battle!" Each of the first four adds a heart when it's beaten. The fifth, the Wither Court, waits in the Starlight Citadel.

<figure>
  <img src="/images/games/super-beet-boy-albatross.webp" alt="The boss fight in World 16: Cloudtop Sky Orchard, Act IV: Gears, Gems and Golden Skies. A bar at the top reads Stormwing Albatross, Sovereign of the Cloudtops, with its health full. The albatross, a white seabird in flying goggles and a red scarf, flies above two floating cloud platforms, while Super Beet Boy, orange-red with flame hair, runs along a floor of clouds and tiles below. All six relic slots are filled, and the HUD shows six hearts." width="1440" height="810" loading="lazy" />
  <figcaption>The Stormwing Albatross, the fourth boss.</figcaption>
</figure>

## The bot

Super Beet Boy comes with a bot that can play the whole game. It plays behind the title screen, and F8 hands it the controls during a game, with the message "Autopilot ON: the bot is playing (F8 to take over)". The game's rules live in a simulation that has no Unity code in it and runs at a fixed 60 steps a second, so the game and a command-line tool run exactly the same rules.

The bot plans with a weighted A* search over copies of that simulation. From each state, it tries the moves that make sense there, such as running, jumping, using the relic, dropping through a platform or zipping to a vine hook, and plays each one for five frames on its own copy of the world. Copies in which the hero dies are thrown away. Each move costs its five frames. Getting hit adds 360 frames, worth six seconds, and falling into a pit or lava adds 2,400, so the bot would rather take a long way around than get hurt. A distance map of the level, worked out with Dijkstra's algorithm, estimates how far each state is from the goal and steers the search.

<figure>
  <picture><source srcset="/images/games/super-beet-boy-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/super-beet-boy-code.webp" alt="C# source, lines 145 to 177 of BotPlanner.cs. For each move that applies, the planner rents a copy of the world and steps it for FramesPerAction frames with that move's input, stopping early if the hero dies, leaves the world or reaches the goal. Copies that die or leave the wrong way go back to the pool. The cost adds the frames, DamagePenalty for each hit and HazardPenalty for each hazard. A reached goal ends the search with a plan; otherwise the heuristic is computed and unreachable states are dropped." width="1710" height="1214" loading="lazy" /></picture>
  <figcaption>The inner loop of the bot's search, in <code>BotPlanner.cs</code>.</figcaption>
</figure>

Copying a world is cheap, because copies share the level's tiles until one of them changes a tile, and used copies go back to a pool. In the game, the search is spread across frames, normally at most 150 search steps and 2.5 milliseconds a frame, so the bot plans ahead without stalling the game.

There are two modes. Expert plays frame-perfectly and proves that every relic, gate, medallion and boss can be reached. Casual looks less far ahead and plays with sloppy timing and slower reactions, to stand in for a real player. In the README's latest full run, Expert finished the game in 1,016 seconds of game time with every relic, boss and medallion, and Casual finished in 851 seconds without dying.

## How it was made

The repository has seven commits, from December 8 to December 11, 2026. After a README and an icon, the second commit adds the first version of the game, its 58 sprite sheets, gamepad and touch support and a website, and the third adds a 19 MB browser build to the website. The fourth rebuilds the game around the deterministic simulation and the bot, with five rounds of measured optimization, and the next two zoom the camera in and make the game feel more fluid. The seventh, from December 11, adds a Buy me a coffee link to the website. The last four list Claude Opus 5.5 as a co-author.

The levels are plain text files, each generated by a Python script for its world using a shared level kit. The sprite sheets, with the hero in seven forms, 30 enemies, the items and a set of tiles and props for each world, are AI-generated. The notes on the first batch name Nano Banana 3, and the image files carry content credentials saying they were created by Google Generative AI. A Python script using Pillow evens them out for Unity, lining up the characters' feet and making the tiles join without visible edges. There are no sound files: the game synthesizes its eight tunes and 17 sound effects in C# as it runs, and each tune has a lead, a harmony, a bass line and a kick drum.

The optimization notes record five stages. With the bot playing every world in Unity, the worst frame went from 597.8 to 13.8 milliseconds. Startup went from 173 to 28 milliseconds, and the browser download from 19.5 to 13.5 MB, with the WebAssembly code cut by about half.

## Play it

[Play it in your browser](https://nearbycoder.github.io/super-beet-boy/play/) with a keyboard, a gamepad or touch. It downloaded about 14 MB in a test for this page. On a phone or tablet, the touch controls appear by themselves, and the pause menu can turn them on anywhere.

On a keyboard, A and D or the arrow keys move, and Space, Z or K jumps; hold it to jump higher. You run unless you hold Shift to walk. J or X uses the chosen relic, Q and E switch relics, and 1 to 6 pick one. M or Tab opens the map, and Esc or P pauses. The pause menu also has a switch for the touch controls, a mute button and Save & Return to Title. The game saves in the browser whenever you light a shrine, find a relic, a medallion or the key, open a gate, beat a boss, fast-travel or leave a world, and CONTINUE SAVED QUEST on the title screen picks up from there.

<figure>
  <img src="/images/games/super-beet-boy-title.webp" alt="The title screen. SUPER BEET BOY in pink capitals above the line The Wither Court, 20 Worlds, 30 Foes, 6 Relics, 5 Bosses, and Super Beet Boy in a yellow cape and boots, smiling with hands on hips. Below is one button, START NEW ADVENTURE. Behind it, dimmed, the bot plays the first world among question blocks and enemies. A line at the bottom lists the keyboard, gamepad and multi-touch controls." width="1440" height="810" loading="lazy" />
  <figcaption>The title screen, with the bot playing behind it.</figcaption>
</figure>

[Browse the source on GitHub](https://github.com/nearbycoder/super-beet-boy). The creation date shown here is the GitHub repository's UTC creation date. The pictures of the game were captured for this page from the browser version, running at 2560 × 1440 in a browser without a window on an AMD Radeon 8060S, then scaled down. The title screen and the opening come from a fresh game. The others come from one run in which the bot played that game from the start with F8, and the map was opened in World 18 after the bot was stopped.
