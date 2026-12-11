---
title: "Burrowbay"
summary: "A first-person digging game set in a seaside town. You inherit your Nana's fenced patch of beach and her dig-gun, then dig 1,000 meters straight down through ten strata, haul what you find back up, earn money four ways and upgrade everything to go deeper."
role: "Creator"
genre: "First-person digging"
platforms: ["Windows", "macOS", "Linux", "Android", "Web"]
engine: "Unity 6 (URP)"
year: "2026"
createdAt: "2026-12-10T18:57:59Z"
stack:
  [
    "Unity 6",
    "C#",
    "HLSL",
    "Blender",
    "Python",
    "NumPy",
    "SciPy",
    "Pillow",
    "librosa",
    "FFmpeg",
    "GitHub Actions",
    "GitHub Pages",
  ]
link: "https://nearbycoder.github.io/burrowbay/play/"
download: "https://github.com/nearbycoder/burrowbay/releases/latest"
website: "https://nearbycoder.github.io/burrowbay/"
githubLink: "https://github.com/nearbycoder/burrowbay"
featured: false
accent: "blue"
draft: false
image: "/images/games/burrowbay.webp"
imageAlt: "The boardwalk in Burrowbay on a sunny day, seen through the player's eyes, with Old Bess, a red, cream and brass dig-gun, in hand. On the left are a hut with a teal roof and Marge's Shell & Sell stall, with Marge in front. Ahead, past a bench and a flower bed, stands the Curio Museum, a cream building with a clock tower and a teal dome, with Professor Finch by the steps. Palm trees and strings of colored flags line the boardwalk, and the HUD shows $2,605 and Museum +$216/min."
imageCaption: "The boardwalk, with the Curio Museum at the end."
demoVideos:
  - src: "https://nearbycoder.github.io/burrowbay/media/trailer.mp4"
    title: "Trailer"
    caption: "The game's 95-second trailer, in 1080p with sound. After the title screen, Captain Pike welcomes you on the boardwalk, you dig your first hole on Lot Nine and visit Marge's and Dex's shops, and then the trailer drops through the strata from Smuggler's Loam to the Heartstone before it returns to the town and the title screen. It was recorded inside the game by a script, and the video is served from the game's website."
    poster: "/images/games/burrowbay-trailer-poster.webp"
---

In Burrowbay, your late Nana has left you Lot Nine, a fenced patch of beach in a boardwalk town, along with her dig-gun, Old Bess. Something under the island is humming. To find out what, you dig straight down, 1,000 meters through ten strata, carry what you find back up, turn it into money and spend it on better gear, so you can dig deeper.

The game's design document says it's in the same genre as _A Game About Digging A Hole_ and shares its basic loop (dig, carry, sell, upgrade, go deeper), but takes no names, characters, art, text, music or layout from it. The README says it has no connection to the makers of any other game. It's free to play in a browser, or on Windows, macOS, Linux and Android.

## Dig a hole

You hold the trigger, and Old Bess carves away the ground in front of you. Ore and relics fly into your pack, and ore picked up in quick succession plays notes that climb a major scale. When the pack is full, you head back up to sell. Your first head for Old Bess is Nana's old trowel, which digs sand and clay only, down to 100 meters. The lot is 32 meters on a side, and the ground around it is solid rock below the beach.

Ten gadgets help on the way: lamps that stick to any wall, rope ladders that hang 8 meters from the top of the wall you point at, flares, med kits, dynamite, sonar pings that show the ore nearby, magnet bombs, coolant pops for the heat, a Lucky Clam that doubles ore for 60 seconds and a Recall Shell that wakes you up at the surface.

<figure>
  <img src="/images/games/burrowbay-dig.webp" alt="Sand sprays up in a cloud of flying chunks from a hole in pale, rippled sand as Old Bess, a red, cream and brass dig-gun with a round gauge, digs into Lot Nine, with a yellow dig meter under the crosshair. Captain Pike, an old sea captain with a white beard and a pipe, says: Fill your pack, then take it to Marge. Up the boardwalk. Smells of vinegar. The HUD shows $0, 0 m, LOT 9, PACK 0/8, HEALTH 100 and Trowel, SIZE 1 SPEED 1." width="1440" height="810" loading="lazy" />
  <figcaption>The first dig on Lot Nine.</figcaption>
</figure>

## Ten strata and four seals

Each stratum has its own rock, ore, relics and music: Sugar Sand down to 40 meters, Driftclay to 100, Smuggler's Loam to 180, Fossil Reef to 270, Basalt Vents to 370, Glowmoss Caverns to 480, Sunken Fleet to 600, Crystal Hollow to 720, Old Machine to 850 and the Heartstone to 1,000. There are 24 ores and 60 relics to find, and below 100 meters, tunnels and caves wind through the rock.

Four stone seals block the way, at 180, 370, 600 and 850 meters. Dig into one and the game says "A sealed gate. It wants three sigil shards." The game tells you to look for each seal's three shards above it.

The rock gets harder as you go, and each of the six heads for Old Bess digs one tier harder: after the Trowel come the Spade, down to 180 meters, the Pickaxe to 370, the Auger to 600, the Thermal Lance to 850 and the Quake Bore to the bottom. Before a charm or a knack makes upgrades cheaper, they cost $240, $2,900, $73,000, $920,000 and $6 million. Each has ten size and ten speed levels, and a new head keeps your best one's levels, less 4.

<div class="project-media-gallery">
  <figure><img src="/images/games/burrowbay-fossil-reef.webp" alt="Inside the skeleton of a huge whale in the Fossil Reef: curved white and tan ribs arch over a tunnel of cracked gray stone set with spiral fossils, with a big spiral shell on the left. Old Bess, fitted with an auger, glows in the player's hand, and the ore radar's small rings sit around the crosshair. The HUD shows $2,600, 226 m, FOSSIL REEF, PACK 0/8, HEALTH 100 and Auger, SIZE 1 SPEED 1." width="1440" height="810" loading="lazy" /><figcaption>Whale ribs in the Fossil Reef at 226 meters.</figcaption></figure>
  <figure><img src="/images/games/burrowbay-basalt-vents.webp" alt="A pool of glowing yellow lava in the Basalt Vents, beside a black basalt column with a glowing seam, under walls of dark hexagonal stone with glowing orange cracks. The player holds Old Bess, fitted with the Quake Bore. In this maxed-out run, the HUD shows $987.7M, level 99, 322 m, BASALT VENTS, PACK 0/64, HEALTH 363, HEAT 0%, JETPACK 20.0s and Quake Bore, SIZE 10 SPEED 9, over a bar of ten gadgets with the Lamp selected." width="1440" height="810" loading="lazy" /><figcaption>The lava hall in the Basalt Vents at 322 meters, during the game's benchmark tour, which starts with everything bought and maxed out.</figcaption></figure>
  <figure><img src="/images/games/burrowbay-crystal-hollow.webp" alt="A giant geode split open in Crystal Hollow: a dark stone arch lined with violet and pale blue crystals, with a cluster of tall blue, white and violet crystal spires on the left and a smaller one on the right, against black rock veined with glowing blue cracks. The player holds Old Bess, fitted with an auger. The HUD shows $2,600, 661 m, CRYSTAL HOLLOW, PACK 0/8, HEALTH 100, HEAT 0% and Auger, SIZE 1 SPEED 1." width="1440" height="810" loading="lazy" /><figcaption>A split geode in Crystal Hollow at 661 meters.</figcaption></figure>
</div>

## Four ways to earn

Everything you dig up is worth something to someone in town:

- **Marge** buys every ore at her Shell & Sell, plus any ingots Juni doesn't need for a commission. Three Hot Picks, or four once the Market Stall is built, sell for 1.5 to 2.6 times the price and change every 8 minutes of play.
- **Captain Pike** pins up bounties: bring him some ore, sell to Marge, open buried chests, smash gull banks, place lamps deep down, reach a depth or find a relic from one of the museum's sets. He has three at a time, or four with Bounty Board II.
- **Professor Finch** fills the Curio Museum with the 60 relics, in 12 sets of five. Each relic you donate earns ticket money every minute while you play, and for up to 2 hours while you're away. A finished set doubles its takings and gives a perk, such as bounties that pay 12% more.
- **Juni** smelts metal ore into ingots worth 1.65 times as much at the Ember & Anvil forge, and crafts 17 commissions for the townsfolk, which pay 2.4 times what goes into them. The forge works while you dig.

Buried chests, from a plain crate to a vault, and ceramic gull banks pay too.

<div class="project-media-gallery">
  <figure><img src="/images/games/burrowbay-marge.webp" alt="Marge's Cash Shack menu, with a portrait of Marge and $2,600. Marge says: Ore in, money out, hon. Hot Picks pay extra. Under Your pack: Your pack is empty. Go dig something up! Under Hot Picks, new picks in 7m 25s, a note says: These sell for more today. Marge's customers are fickle. The picks are Coal ×2.6, $13 each, 14–150 m; Sea Glass ×2.4, $7 each, 0–60 m; and Copper ×1.8, $16 each, 38–150 m. Under Price list: 24 more ores are still down there somewhere." width="1440" height="872" loading="lazy" /><figcaption>Marge's Cash Shack, the menu at her Shell & Sell, early in a new game.</figcaption></figure>
  <figure><img src="/images/games/burrowbay-dex.webp" alt="Dex's Gearworks menu, with a portrait of Dex and $2,600, open on the Dig Heads tab next to Gear, Supplies and Charms. Dex says: Safety third! A note says: Each head digs one tier harder rock. Level size and speed up to 10: a new head keeps your best one's levels, less 4. The equipped Trowel offers Size +1 and Speed +1 for $20 each. The Spade, marked Next, costs $240, the Pickaxe $2,900, the Auger $73.0K, the Thermal Lance $920K and the Quake Bore $6.00M." width="1440" height="872" loading="lazy" /><figcaption>Dex's Gearworks, on the Dig Heads tab.</figcaption></figure>
</div>

## Upgrades and the town

Dex's Gearworks sells the heads, the gadgets, charms and eight lines of gear with ten levels each: pack, coolant, hull, jetpack, boots, lantern, radar and magnet. There are 24 charms, with one slot at first and up to four later. Knack points go into 24 knacks in three trees: Digger, Prospector and Merchant.

Mayor Pudge takes your money for 15 town projects: five lift stations, at 100, 270, 480, 720 and 845 meters, plus museum wings, more forge and charm slots, the Market Stall, Bounty Board II and a shop in Pebble's burrow.

The game has 449 lines of dialogue, all voiced. The cast is Marge, Dex, Finch, Juni, Mayor Pudge, Captain Pike, Pebble and Nana. Nana's journal has twelve pages, buried on the way down, and Dex rings you on the Conch-Phone when you're underground. After an ending, New Tide starts the island over: the ore moves around, your money, gear and relics start over, you keep your level, charms and knacks, and Tide Pearls make every run richer.

<figure>
  <img src="/images/games/burrowbay-town.webp" alt="The boardwalk on a sunny day, seen through the player's eyes with Old Bess in hand. On the left is Marge's Shell & Sell stall under a striped awning, with Marge in front. In the middle stands the Curio Museum, with Professor Finch outside, and on the right is the red-and-white striped Town Projects booth, signed Mayor B. Pudge, with the Mayor in a top hat and sash in front of it. Benches and a flower bed line the boardwalk. The HUD shows $2,611, Museum +$216/min, 0 m and BURROWBAY." width="1440" height="810" loading="lazy" />
  <figcaption>The Shell & Sell, the Curio Museum and the Town Projects booth.</figcaption>
</figure>

The repository has a play-test bot that plays the real game to check its pacing. It aims the dig-gun, digs toward ore it hears on the radar, sets sigil shards, sells, takes bounties, donates relics, runs the forge and spends its money. It skips the walks up and down the hole, but adds the time they would take to its clock. In a run for this page, it bought the Spade after 10 minutes, opened the first seal after 81 and reached the Heartstone after 239, a little under four hours.

## A density field under the lot

The ground under Lot Nine is a density field: a number for every point, positive in rock and negative in air, sampled every 0.25 meters and kept in 4-meter chunks. A chunk is made from the world's seed the first time it's needed, in a job compiled with Unity's Burst compiler, and a save keeps only the chunks that were dug into, packed and compressed. This method works out the density at any point before anyone digs.

<figure>
  <picture><source srcset="/images/games/burrowbay-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/burrowbay-code.webp" alt="C# source, lines 68 to 94 of Voxels.cs. The Density method takes a point, the seed, a list of caverns and the depths of the gates. It starts from the height of the beach, returns solid rock past the bottom and outside the lot below 0.6 m, and finds how far the point is from the nearest seal. Between 100 and 856 m, and more than 8 m from a seal, it carves winding tunnels where two ridged noises are both near zero, and from 370 to 480 m it adds big open Glowmoss caverns." width="1710" height="1013" loading="lazy" /></picture>
  <figcaption>The method in <code>Voxels.cs</code> that shapes the ground before you dig.</figcaption>
</figure>

Outside the lot, everything more than 0.6 meters down is solid, which makes the walls of the hole. Inside it, from 100 meters down, winding tunnels run wherever two noise fields are both close to zero, and the Glowmoss band from 370 to 480 meters adds big open caverns. No tunnel comes within 8 meters of a seal, and none are carved below the last one. A mesher turns the field into smooth walls with a method called surface nets, which a comment says "Looks carved, never blocky."

## How it was made

The repository has 58 commits, from December 9 to 11, 2026, and 57 of them list Claude Opus 5.5 as a co-author. A design document, the Unity groundwork and a Blender toolkit came first, on December 9. Early on December 10, one commit added the whole game, its art and audio, the play-test bot and the website. Then came rounds of performance, quality and polish work (one cut the browser download from 165 MB to 95 MB), an in-game video recorder and a redesign of the website. The last two, from December 11, are fixes: the browser version had been drawing the island's shadows but not the island, and you could fall through ground you came back to, such as the lot after coming down off the boardwalk. The browser version was rebuilt with both fixes the same day.

Every model is made by a Python script for Blender 5, and the `art/blender` folder holds 54 scripts, including a few shared toolkits. An editor command in Unity then builds the whole scene again. The voices, the music and most sound effects were made with [ElevenLabs](https://elevenlabs.io/) by scripts in `art/audio`, and a few interface clicks, beeps and pings are made by a script there instead. The voice script records takes of every line, picks the best one and gives each character their own sound, and the sound-effect script keeps the take that CLAP, a model that scores how well audio matches text, finds closest to its description. The recorded soundtrack isn't in the repository, because ElevenLabs allows it in the game but not as separate files.

The trailer was recorded inside the running game. A script plays through the title, the first dig, the shops, the deep caverns and the town, locks the clock to 30 frames a second, and saves every frame and the game's own audio mix for FFmpeg.

## Play it

[Play it in your browser](https://nearbycoder.github.io/burrowbay/play/) with a keyboard and mouse, a controller or touch. It downloaded about 97 MB in a test for this page. The game saves by itself about every 25 seconds, and the website notes that a browser keeps its save, so you need to come back in the same one.

On a keyboard, WASD or the arrow keys walk, Space jumps and Shift runs. The left mouse button digs and the right one uses the selected gadget. E talks, opens and uses things, Ctrl or C crouches, 1 to 9 and 0 or the mouse wheel pick a gadget, Tab opens the Field Book with your pack, knacks, charms and journal, and Esc pauses. On a controller, the right trigger digs and the left one uses the gadget.

The [latest release](https://github.com/nearbycoder/burrowbay/releases/latest) has downloads for Windows (151 MB), macOS (a 172 MB disk image or a 160 MB zip, for Apple silicon and Intel), Linux (a 149 MB archive or a 151 MB AppImage) and Android 7.1 or newer (a 125 MB APK). The release notes say the Mac version is signed and notarized, so it opens like any other app, and that if Windows warns you, you can choose More info, then Run anyway. They also say iPhone and iPad versions are coming to TestFlight.

The settings have five graphics presets, from Low to Ultimate. The browser version starts on Medium (Low on phones) and the desktop versions on High. There are also options for resolution scale, field of view, brightness, a frame-rate limit, separate volumes for music, sound effects and voices, look sensitivity, controller rumble, interface size, screen shake and head bob.

[Browse the source on GitHub](https://github.com/nearbycoder/burrowbay). The creation date shown here is the GitHub repository's UTC creation date. The trailer's still image comes from the game's website. The other pictures were captured for this page from the 1.0 Linux release on the Ultimate graphics setting, running at 2560 × 1440 on an AMD Radeon 8060S in a virtual display with no window, then scaled down, and the menus were cropped to the panel. All but the lava hall are frames saved by the game's own trailer recorder, which starts a new game, places the camera and stages each shot: it hands over $2,600 before the shops and the Auger before the caverns, and it builds every town project and donates eight relics before the boardwalk shots. The lava hall was captured during the game's benchmark tour, which starts a run with everything bought and maxed out.
