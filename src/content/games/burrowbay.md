---
title: "Burrowbay"
summary: "Dig a kilometer under Nana's beach, bring relics back to the boardwalk and find out what's humming below the island. In 1.1 you can climb any wall you dig."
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

Nana left you Lot Nine, a fenced patch of beach in the seaside town of Burrowbay, and her old dig-gun, Old Bess. Something under the island is humming. There are a thousand meters of rock between you and whatever's making that noise.

There's a question you tend to forget until your pack is full and the sky is a little blue dot. How are you going to get back out?

## Your first trip down

[Start on the boardwalk](https://nearbycoder.github.io/burrowbay/play/). Captain Pike will point you down the stairs and through a gap in the rope. Aim at **Dig here** and hold the left mouse button until the sea glass lands in your pack. Each quick pickup plays the next note up a scale.

Take it back up the steps and turn left. That's Marge at the Shell & Sell. Press **E** and choose **Sell everything**. In [version 1.1](https://nearbycoder.github.io/burrowbay/#new) Marge puts aside the ore you need for Captain Pike's bounties, so you can use that button without losing half a job.

Your first pack holds 12 finds. Nana's trowel will take you through the sand and clay as far as 100 meters down. An outline on the ground shows you how much will come away with the next scoop.

<figure>
  <img src="/images/games/burrowbay-dig.webp" alt="Sand sprays up in a cloud of flying chunks from a hole in pale, rippled sand as Old Bess, a red, cream and brass dig-gun with a round gauge, digs into Lot Nine, with a yellow dig meter under the crosshair. Captain Pike, an old sea captain with a white beard and a pipe, says: Fill your pack, then take it to Marge. Up the boardwalk. Smells of vinegar. The HUD shows $0, 0 m, LOT 9, PACK 0/8, HEALTH 100 and Trowel, SIZE 1 SPEED 1." width="1440" height="810" loading="lazy" />
  <figcaption>The first dig on Lot Nine in the original 1.0 release, when a pack held eight finds.</figcaption>
</figure>

## Getting back out in 1.1

Walk against any wall you've dug and **hold jump**. That's it. You can climb all the way back up, even if you forgot to bring a ladder.

Once you reach 12 meters, Dex will sell you a jetpack for $140. Now you can fly across gaps too. Let go of jump to refuel. Later, once you've paid for lift stations, the cage comes to the station nearest you and waits.

<div class="project-media-gallery">
  <figure><img src="/images/games/burrowbay-11-radar.webp" alt="Looking down a shaft at rings on the rock. A message says Shard 2 of 3 and points to the radar for the last shard." width="800" height="450" loading="lazy" /><figcaption>Two shards down. Follow the rings for the third.</figcaption></figure>
  <figure><img src="/images/games/burrowbay-11-lift.webp" alt="A lever and yellow railing in the lift cage face a wall full of spiral fossils." width="800" height="450" loading="lazy" /><figcaption>A ride past the fossils.</figcaption></figure>
</div>

## Ten strata and four seals

The first 40 meters are Sugar Sand. Below that you'll hit Driftclay, Smuggler's Loam, Fossil Reef, Basalt Vents, Glowmoss Caverns, Sunken Fleet, Crystal Hollow, Old Machine and finally the Heartstone. Each layer has its own rock, ore, relics and music. There are 24 ores and 60 relics to find. Below 100 meters, tunnels and caves wind through the rock.

Four stone seals block the way at 180, 370, 600 and 850 meters. Each needs three sigil shards. The rings on your radar show you where to dig for the shards above each seal, as well as where the ore is hiding.

Each new head for Old Bess cuts a wider hole and has [a trick of its own](https://github.com/nearbycoder/burrowbay/blob/main/game/Assets/Scripts/Core/Content.cs). Every fourth scoop with the Spade takes a huge bite. One hit in three with the Pickaxe cracks the rock behind the one you hit. The Auger drills deeper, the Thermal Lance melts rock from nine meters away and every tenth bite from the Quake Bore shakes loose the ore around you.

<div class="project-media-gallery">
  <figure><img src="/images/games/burrowbay-fossil-reef.webp" alt="Inside the skeleton of a huge whale in the Fossil Reef: curved white and tan ribs arch over a tunnel of cracked gray stone set with spiral fossils, with a big spiral shell on the left. Old Bess, fitted with an auger, glows in the player's hand, and the ore radar's small rings sit around the crosshair. The HUD shows $2,600, 226 m, FOSSIL REEF, PACK 0/8, HEALTH 100 and Auger, SIZE 1 SPEED 1." width="1440" height="810" loading="lazy" /><figcaption>Whale ribs in the Fossil Reef at 226 meters.</figcaption></figure>
  <figure><img src="/images/games/burrowbay-basalt-vents.webp" alt="A pool of glowing yellow lava in the Basalt Vents, beside a black basalt column with a glowing seam, under walls of dark hexagonal stone with glowing orange cracks. The player holds Old Bess, fitted with the Quake Bore. In this maxed-out run, the HUD shows $987.7M, level 99, 322 m, BASALT VENTS, PACK 0/64, HEALTH 363, HEAT 0%, JETPACK 20.0s and Quake Bore, SIZE 10 SPEED 9, over a bar of ten gadgets with the Lamp selected." width="1440" height="810" loading="lazy" /><figcaption>The lava hall in the Basalt Vents at 322 meters, during the game's benchmark tour, which starts with everything bought and maxed out.</figcaption></figure>
  <figure><img src="/images/games/burrowbay-crystal-hollow.webp" alt="A giant geode split open in Crystal Hollow: a dark stone arch lined with violet and pale blue crystals, with a cluster of tall blue, white and violet crystal spires on the left and a smaller one on the right, against black rock veined with glowing blue cracks. The player holds Old Bess, fitted with an auger. The HUD shows $2,600, 661 m, CRYSTAL HOLLOW, PACK 0/8, HEALTH 100, HEAT 0% and Auger, SIZE 1 SPEED 1." width="1440" height="810" loading="lazy" /><figcaption>A split geode in Crystal Hollow at 661 meters.</figcaption></figure>
</div>

## Four ways to earn

There are four people worth getting to know on the boardwalk.

- **Marge** buys every ore at her Shell & Sell, plus any ingots Juni doesn't need for a commission. Three Hot Picks, or four once the Market Stall is built, sell for 1.5 to 2.6 times the price and change every 8 minutes of play.
- **Captain Pike** pins up three bounties at a time, or four with Bounty Board II. He might ask you to bring him ore, open buried chests, put up lamps underground or track down a particular relic.
- **Professor Finch** fills the Curio Museum with the 60 relics, in 12 sets of five. Each relic you donate earns ticket money every minute while you play, and for up to 2 hours while you're away. A finished set doubles its takings and gives a perk, such as bounties that pay 12% more.
- **Juni** smelts metal ore into ingots worth 1.65 times as much at the Ember & Anvil forge, and crafts 17 commissions for the townsfolk, which pay 2.4 times what goes into them. The forge works while you dig.

Buried chests, from a plain crate to a vault, and ceramic gull banks pay too.

<div class="project-media-gallery">
  <figure><img src="/images/games/burrowbay-marge.webp" alt="Marge's Cash Shack menu, with a portrait of Marge and $2,600. Marge says: Ore in, money out, hon. Hot Picks pay extra. Under Your pack: Your pack is empty. Go dig something up! Under Hot Picks, new picks in 7m 25s, a note says: These sell for more today. Marge's customers are fickle. The picks are Coal ×2.6, $13 each, 14–150 m; Sea Glass ×2.4, $7 each, 0–60 m; and Copper ×1.8, $16 each, 38–150 m. Under Price list: 24 more ores are still down there somewhere." width="1440" height="872" loading="lazy" /><figcaption>Marge's Cash Shack, the menu at her Shell & Sell, early in a new game.</figcaption></figure>
  <figure><img src="/images/games/burrowbay-11-shop.webp" alt="Dex's Gearworks in 1.1 with the Motor and five digging heads on screen. The Spade is in use and a yellow outline marks the Pickaxe." width="800" height="450" loading="lazy" /><figcaption>Pick something at Dex's and watch the savings bar fill up while you dig.</figcaption></figure>
</div>

## Upgrades and the town

In 1.1 there's one ten-level Motor for all six heads. Every time you speed it up, even Nana's trowel gets a little faster. Each head comes in five sizes.

Your gear picks up new abilities at levels 5 and 10. Take the pack. At level 5 a better find can bump the cheapest item out of a full pack. By level 10 you have room for 240 finds, and a gull will fly a full load to Marge for a cut of the proceeds.

Dex also sells ten gadgets and 24 charms. You start with one charm slot and can unlock three more. You can spend knack points on 24 skills across the Digger, Prospector and Merchant trees.

Mayor Pudge oversees 15 town projects. You can fund five lift stations at 100, 270, 480, 720 and 845 meters, expand the museum and forge, add charm slots or pay for the Market Stall, Bounty Board II and a shop in Pebble's burrow.

The whole cast is voiced, including Nana, whose twelve journal pages are buried on the way down. Dex rings you on the Conch-Phone when you're underground. After an ending, New Tide starts the island over. The ore moves around, your money, gear and relics reset, and you keep your level, charms and knacks. Tide Pearls make every run richer.

<figure>
  <img src="/images/games/burrowbay-town.webp" alt="The boardwalk on a sunny day, seen through the player's eyes with Old Bess in hand. On the left is Marge's Shell & Sell stall under a striped awning, with Marge in front. In the middle stands the Curio Museum, with Professor Finch outside, and on the right is the red-and-white striped Town Projects booth, signed Mayor B. Pudge, with the Mayor in a top hat and sash in front of it. Benches and a flower bed line the boardwalk. The HUD shows $2,611, Museum +$216/min, 0 m and BURROWBAY." width="1440" height="810" loading="lazy" />
  <figcaption>The Shell & Sell, the Curio Museum and the Town Projects booth.</figcaption>
</figure>

The repository has a play-test bot that digs toward ore it hears on the radar, sets sigil shards, sells, takes bounties, donates relics, runs the forge and spends its money. It skips the walks up and down the hole but adds the time they would take to its clock. In a run for the original 1.0 write-up, it bought the Spade after 10 minutes, opened the first seal after 81 and reached the Heartstone after 239. The bigger packs and new gear in 1.1 change that pace.

## A density field under the lot

Under Lot Nine the game samples a point every 25 centimeters. Positive numbers mean rock. Negative numbers mean air. That grid of numbers is called a density field. The game generates it in four-meter chunks from the world's seed, using jobs compiled with Unity Burst. When you save, only the chunks you've dug into need to be compressed and stored.

<figure>
  <picture><source srcset="/images/games/burrowbay-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/burrowbay-code.webp" alt="C# source, lines 68 to 94 of Voxels.cs. The Density method takes a point, the seed, a list of caverns and the depths of the gates. It starts from the height of the beach, returns solid rock past the bottom and outside the lot below 0.6 m, and finds how far the point is from the nearest seal. Between 100 and 856 m, and more than 8 m from a seal, it carves winding tunnels where two ridged noises are both near zero, and from 370 to 480 m it adds big open Glowmoss caverns." width="1710" height="1013" loading="lazy" /></picture>
  <figcaption>The method in <code>Voxels.cs</code> that shapes the ground before you dig.</figcaption>
</figure>

Outside the lot, everything more than 0.6 meters down is solid, which makes the walls of the hole. Inside it, from 100 meters down, winding tunnels run wherever two noise fields are both close to zero, and the Glowmoss band from 370 to 480 meters adds big open caverns. No tunnel comes within 8 meters of a seal, and none are carved below the last one. A mesher turns the field into smooth walls with a method called surface nets, which a comment says "Looks carved, never blocky."

In [Big Tangle](/games/big-tangle/#how-do-you-save-a-hole) you can dig through a ball of twine. It's a much smaller space, with one extra complication. The ball wants to fill the hole back in.

## How it was made

Of the first 58 commits, from December 9 to 11, 2026, 57 list Claude Opus 5.5 as a co-author. A design document, the Unity groundwork and a Blender toolkit came first. Early on December 10, one commit added the game, its art and audio, the play-test bot and the website. Then came rounds of performance work, an in-game video recorder and a redesign of the website. One especially odd bug in the browser build left the island's shadows in place while the island itself was missing. That fix went out on December 11.

Every model is made by a Python script for Blender 5, and the `art/blender` folder holds 54 scripts, including a few shared toolkits. An editor command in Unity then builds the whole scene again. The voices, the music and most sound effects were made with [ElevenLabs](https://elevenlabs.io/) by scripts in `art/audio`, and a few interface clicks, beeps and pings are made by a script there instead. The voice script records takes of every line, picks the best one and gives each character their own sound, and the sound-effect script keeps the take that CLAP, a model that scores how well audio matches text, finds closest to its description. The recorded soundtrack isn't in the repository, because ElevenLabs allows it in the game but not as separate files.

The trailer was recorded inside the running game. A script plays through the title, the first dig, the shops, the deep caverns and the town, locks the clock to 30 frames a second, and saves every frame and the game's own audio mix for FFmpeg.

## Play it

[Play it in your browser](https://nearbycoder.github.io/burrowbay/play/) with a keyboard and mouse, a controller or touch. The game saves automatically, including when you switch tabs. Come back in the same browser profile to keep digging.

On a keyboard, WASD or the arrow keys walk, Space jumps and Shift runs. The left mouse button digs and the right one uses the selected gadget. E talks, opens and uses things, Ctrl or C crouches, 1 to 9 and 0 or the mouse wheel pick a gadget, Tab opens the Field Book with your pack, knacks, charms and journal, and Esc pauses. On a controller, the right trigger digs and the left one uses the gadget.

[Download Burrowbay](https://github.com/nearbycoder/burrowbay/releases/latest) for Windows, macOS (Apple silicon and Intel), Linux or Android. If you already have a hole in progress, [version 1.1](https://github.com/nearbycoder/burrowbay/releases/tag/v1.1) can load your 1.0 save. Choose **Continue**.

The settings have five graphics presets, from Low to Ultimate. The browser version starts on Medium (Low on phones) and the desktop versions on High. There are also options for resolution scale, field of view, brightness, a frame-rate limit, separate volumes for music, sound effects and voices, look sensitivity, controller rumble, interface size, screen shake and head bob.

[Browse the source on GitHub](https://github.com/nearbycoder/burrowbay). The radar, lift and Gearworks pictures come from the [1.1 gallery](https://nearbycoder.github.io/burrowbay/#new). The trailer poster comes from the game site too. The other gameplay pictures were captured for the original write-up from the 1.0 Linux release on Ultimate at 2560 × 1440 on an AMD Radeon 8060S, then scaled down. The game's trailer recorder staged the shots, including the starting cash at Marge's and the upgraded gear in the caves. The lava hall is from the benchmark tour, which starts a run with everything bought and maxed out.
