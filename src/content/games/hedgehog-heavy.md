---
title: "Hedgehog Heavy"
summary: "A third-person swarm shooter for the browser. Space jellies have crashed into the garden in a meteor, and Bristle, a grumpy old hedgehog with a heavy gun from Grandpa's shed, fights them through five areas of ten waves, each ending with a giant boss jelly."
role: "Creator"
genre: "Third-person swarm shooter"
platforms: ["Web"]
engine: "Three.js"
year: "2026"
createdAt: "2026-12-10T16:12:23Z"
stack:
  [
    "Three.js",
    "JavaScript",
    "WebGL2",
    "GLSL",
    "Canvas2D",
    "Web Audio API",
    "Gamepad API",
    "Vite",
    "GitHub Actions",
    "GitHub Pages",
  ]
link: "https://nearbycoder.github.io/hedgehog-heavy/play/"
website: "https://nearbycoder.github.io/hedgehog-heavy/"
githubLink: "https://github.com/nearbycoder/hedgehog-heavy"
featured: false
accent: "green"
draft: false
image: "/images/games/hedgehog-heavy.webp"
imageAlt: "Bristle, a brown hedgehog seen from behind, stands on the orange tiles of the Greenhouse, between potted plants on wooden tables, glass walls and a tall vine with red fruit. Just ahead, a pinecone bursts in a crowd of jellies with a FWOOMP!, throwing out orange sparks, berries and damage numbers, and green jellies hop on the right. The HUD shows The Greenhouse, WAVE 8 / 10, 68 POPS and the Pinecone Lobber with 6/8."
imageCaption: "Wave 8 in the Greenhouse, with the Pinecone Lobber."
demoVideos:
  - src: "https://nearbycoder.github.io/hedgehog-heavy/media/video/trailer.mp4"
    title: "Trailer"
    caption: "The game's 45-second trailer, in 1600 × 900 with sound. Title cards set up the story and bring in Bristle in the Veggie Patch. Then come fights in all five areas, a look at each of the five bosses, fights with the Mothergel and Rustbucket, and the Thornqueen and Big Wobbles going down, before an end card with the game's name. The footage was recorded in the game, and the video is served from the game's website."
    poster: "/images/games/hedgehog-heavy-trailer-poster.webp"
---

One summer night, a glowing meteor lands in the garden, and out wobble thousands of jellies that eat every leaf, bean and berry in sight. In Hedgehog Heavy, you play Bristle, a grumpy old hedgehog with exactly one rule: nobody messes with the garden. Bristle blows the dust off something heavy in Grandpa's old shed, and your goal is to clear the jellies out of all five corners of the garden, ten waves at a time.

It's a third-person shooter for the browser, played with a mouse and keyboard, a controller or touch. It's free to play, and it's built with Three.js, with every character, gun and prop made in code.

## Five corners of the garden

The five areas are the Veggie Patch, the Greenhouse, the Lily Pond, the Old Shed and the Crater, where the meteor came down. Each is a round arena 52 meters across, and each run takes on one area: ten waves, with a boss on the tenth. Beating the boss unlocks the next area. The areas get harder in turn: a jelly in the Crater has eight times the health of the same jelly in the Veggie Patch and hits 1.8 times as hard, but it drops 8.5 times the berries.

There are six kinds of jelly. Blobbies hop, Zoomers fly in a weave, and Spitters keep their distance and aim their goo where Bristle is heading. Splitters burst into three Blobbies, Bombers light a short fuse when they get close and then blow up, and Bruisers wear buckets on their heads and take the most hits to pop. Waves 5, 7 and 9 each add an elite: a bigger, darker jelly with six times the health, which drops eight times the berries.

Bristle heals 10% after each wave, and popped jellies sometimes drop a heart worth another 15%. Pops less than 2.2 seconds apart build a combo, and from 12 in a row a banner calls it out.

<div class="project-media-gallery">
  <figure><img src="/images/games/hedgehog-heavy-combo.webp" alt="Bristle, seen from behind, stands in the grass of the Veggie Patch holding a gun, facing a line of pink Spitter jellies by a flowerpot, with THRRRRRT! floating over Bristle and pink balls of goo in the air. A white picket fence, sunflowers, round trees, pumpkins, a gray rock and the edge of a giant pumpkin fill the scene. A banner says 19 POP COMBO! Nice popping!, and the HUD shows The Veggie Patch, WAVE 9 / 10 and the Thistle Thrasher with 26/55." width="1440" height="810" loading="lazy" /><figcaption>A 19-pop combo in the Veggie Patch.</figcaption></figure>
  <figure><img src="/images/games/hedgehog-heavy-crater.webp" alt="Bristle stands on purple ground in the Crater, under a violet night sky with dark clouds, rocky ridges and glowing crystals of teal and pink. A yellow bolt from the Firefly Zapper hits a row of teal Bruisers with buckets on their heads, under BZZZAP! and a pile of damage numbers. Red berries lie on a blue splat on the left. The HUD shows The Crater, WAVE 6 / 10 and the Firefly Zapper with 33/46." width="1440" height="810" loading="lazy" /><figcaption>The Firefly Zapper against Bruisers in the Crater.</figcaption></figure>
</div>

## Bristle

Bristle carries two guns and swaps between them. The roll curls Bristle into a spiky ball for 0.4 seconds, and nothing can hurt Bristle mid-roll. It's ready again after 1.25 seconds, or sooner with upgrades.

Aiming has a soft assist. Shots go to the jelly under the crosshair, and if there isn't one, the game aims at a jelly inside a narrow wedge around the crosshair, preferring ones that are close and near the middle. It measures that wedge flat along the ground, because, as a comment in the code puts it, the swarm lives on the lawn. A controller or touch gets a wider wedge than a mouse.

<figure>
  <img src="/images/games/hedgehog-heavy-roll.webp" alt="Bristle, curled into a spiky ball, rolls along a dirt path in the Veggie Patch through a cloud of pink balls of goo. Pink Spitters crowd the grass on the right by a pumpkin and a flowerpot, and a blue winged Zoomer and a green Blobby are ahead, under THRRRRRT! and damage numbers. Sunflowers, round trees and a white picket fence are behind. The HUD shows WAVE 9 / 10, 11 POPS and the Acorn Scattergun with 7/7." width="1440" height="810" loading="lazy" />
  <figcaption>Rolling through the Spitters' goo.</figcaption>
</figure>

## Five giant jellies

Every area ends with a boss: Big Wobbles, King of the Veggie Patch; the Thornqueen, Bloom of Doom; Admiral Squelch, Terror of the Lily Pond; Rustbucket, the Tin Can Tyrant; and the Mothergel, Mother of All Jellies. As each one arrives, the camera flies over to it for three seconds, with letterbox bars and a card with its name.

Bosses take turns with six kinds of attack: slams that leap onto a marked circle and send out a ring of shots, rings of shots, sprays, spirals, charges along a marked line, and calls for minions. Big Wobbles uses three of them and the Mothergel all six. Below half health, a boss is enraged, and its attacks grow: more shots, more volleys, more arms on a spiral and more minions. When a boss pops, the game drops to a fifth of its speed and eases back over 1.8 seconds as blasts ripple across it, and every jelly left in the arena pops too.

<div class="project-media-gallery">
  <figure><img src="/images/games/hedgehog-heavy-boss.webp" alt="A letterboxed close-up of Admiral Squelch, a big blue jelly with a small black hat, wide eyes and long blue tentacle legs, on the sandy shore of the Lily Pond, with cattails, lily pads with pink flowers, round trees and a gray rock under a dusky sky. A card at the bottom reads BOSS, Admiral Squelch, TERROR OF THE LILY POND." width="1440" height="810" loading="lazy" /><figcaption>Admiral Squelch arrives at the Lily Pond.</figcaption></figure>
  <figure><img src="/images/games/hedgehog-heavy-rustbucket.webp" alt="Bristle faces Rustbucket in the Old Shed: a huge silver jelly wearing a tin can, with a red light on top and angry eyes. A honey puddle spreads under it, with SPLORT! and damage numbers, and a cardboard box fills the left of the picture. Shelves of cans line the wooden walls. The HUD shows The Old Shed, BOSS WAVE, Rustbucket's health bar more than three-quarters full and the Honey Hurler with 9/17." width="1440" height="810" loading="lazy" /><figcaption>Rustbucket, with a honey puddle at its feet.</figcaption></figure>
</div>

## Berries, guns and perks

Jellies drop berries, which you spend in the Burrow between runs. You keep what you collect whether the run ends in victory, with Bristle knocked out, or with a retreat from the pause menu.

The Armory has eight guns, from the Pea Popper, "Grandpa's old reliable", which Bristle starts with, to the Big Thorn for 15,000 berries: "A rose thorn on a rail." In between are the Thistle Thrasher, the Acorn Scattergun with eight acorns a shot, the Pinecone Lobber, the Dewdrop Laser, which goes through three jellies at once, the Firefly Zapper, whose zaps jump from jelly to jelly, and the Honey Hurler, whose puddles sting the jellies that walk through them and slow them to half speed. Each gun has four upgrades of ten levels: damage, fire rate, magazine and reload. The Bristle tab sells five more, such as Thick Hide, which adds 20 health a level.

After waves 2, 4, 6, 8 and 9, the game stops and offers three of its 17 perk cards, and the one you pick lasts for the rest of the run. Common cards, such as +20% damage, come up most often, and the four epic cards least: Quill Nova fires a ring of quills every three seconds, Jelly Burst makes jellies explode when they pop, Acorn Shield blocks one hit every eight seconds, and Heavy Hitter trades 10% of fire rate for 50% more damage.

<div class="project-media-gallery">
  <figure><img src="/images/games/hedgehog-heavy-armory.webp" alt="The Burrow, over a sandy clearing where Bristle holds the Firefly Zapper, a glass jar of fireflies with a dark lid and a green barrel, while jellies hop in the background. The Armory panel says Buy guns, upgrade them, and pick two to carry. Swap between them in battle. It lists the Pea Popper (DMG 32 · RATE 5.4/s · MAG 18 · RELOAD 0.85s), the Thistle Thrasher and the Acorn Scattergun, each with Slot 1 and Slot 2 buttons and prices for Damage, Fire rate, Magazine and Reload upgrades. The top right shows 6,240 berries, and the tabs are Armory, Bristle, Battle and Settings." width="1440" height="810" loading="lazy" /><figcaption>The Armory, with a few upgrades bought.</figcaption></figure>
  <figure><img src="/images/games/hedgehog-heavy-perks.webp" alt="The PERK UP! screen over wave 6 in the Old Shed says Pick one (1 / 2 / 3) and shows three cards: Thick Skin, common, +25 max health, full heal; Snack Break, rare, Heal 2 health per kill; and Acorn Shield, epic, Block one hit every 8 seconds. Behind them are the shed's plank floor, shelves of jars, a cardboard box and scattered berries. The HUD shows 245 / 245 health, two perk icons, 2,951 berries, 205 popped and the Firefly Zapper with 31/31." width="1440" height="810" loading="lazy" /><figcaption>The perk cards, opened during wave 6 in the Old Shed.</figcaption></figure>
</div>

## How a wave is planned

Each normal wave is planned in full the moment it starts. Every wave after the first adds 11% to the jellies' health and 4% to their damage, on top of the area's own multipliers. A normal wave has 7 jellies plus 4.5 per wave number, and 12% more for each area after the first, so the first wave in the Veggie Patch has 12 and the ninth in the Crater has 70. They come in groups of three to five in the first wave, and of up to nine by wave 9. Groups are 1.4 to 2.6 seconds apart, less 4% for each wave number, so about a third less on wave 9. From wave 4, Bruisers join in, or turn up more often where they already do.

<figure>
  <picture><source srcset="/images/games/hedgehog-heavy-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/hedgehog-heavy-code.webp" alt="JavaScript source, lines 23 to 47 of waves.js. The startWave function multiplies the area's health and damage multipliers by 1 + 0.11 and 1 + 0.04 for each wave after the first. A boss wave queues six pairs of minions, the first at 6 seconds and then every 4, and returns. Otherwise the count is (7 + 4.5 × wave) × (1 + 0.12 × area index), split into groups of 3 up to 5 + half the wave number. Each group is a weighted pick from the area's jellies, plus its late ones from wave 4, and groups are 1.4 to 2.6 seconds apart, times 1 − 0.04 × wave." width="1710" height="945" loading="lazy" /></picture>
  <figcaption>The start of the function in <code>src/waves.js</code> that plans each wave.</figcaption>
</figure>

Each group appears in the outer part of the arena, at least 12 meters from Bristle when there's room, and new groups wait while more than 70 jellies are alive. On a boss wave, each pair of minions that arrives while the boss is alive queues another 6 to 10 seconds later. The wave's progress bar counts a Splitter as four jellies, itself and the three Blobbies it pops into, which a comment says keeps the bar from running backwards.

## How it was made

The repository has eight commits, from December 10 to December 11, 2026. The first adds a README and an icon, and the second adds the whole game, its ElevenLabs audio and its website at once. The next five rebuild the website around footage and art from the game, add graphics quality tiers and a leaner render pipeline, make the third-person camera calmer and pull it in when a prop is in the way, and re-record the website's footage with the new renderer and camera. The eighth, from December 11, adds a Buy me a coffee link to the website. The last seven list Claude Opus 5.5 as a co-author.

The 34 sound effects and seven music tracks were generated with [ElevenLabs](https://elevenlabs.io/), each from a text prompt kept in the code, such as "single shot from a cartoon toy blaster, loud punchy springy pop, like a cork gun firing a pea". Most sounds have several takes, 70 files in all, and the game picks one at random each time. A script in the repository generates any that are missing.

Bristle, the jellies, the guns and the scenery are built in code from simple shapes. Bristle's 100 quills, for example, are small cones placed along a golden-angle spiral over the back and head. A play-testing bot can play the whole game in fast-forward, from shopping to picking perks, to check progression and pacing. The website's videos were recorded in the game: a capture mode stops it from running by itself, so a recorder can step it one frame at a time while the bot plays. Its character art comes from a page in the repository that renders the real models on a transparent background.

## Play it

[Play it in your browser](https://nearbycoder.github.io/hedgehog-heavy/play/) with a mouse and keyboard, a controller or touch. The game switches to whatever you last touched, and the on-screen hints follow. In a test for this page, it downloaded about 4 MB by the start of the first wave: 0.3 MB for the title screen, then the sound effects and music, which load after the first click. Each area's music and the boss theme load the first time they play, about 1.2 to 1.4 MB each.

On a keyboard, WASD or the arrow keys move, the mouse aims and the left button shoots. Space or the left Shift key rolls, R reloads, and Q, 1, 2 or the mouse wheel switch guns. Esc or P pauses, and the game also pauses when you switch to another tab. Progress is saved in the browser.

<figure>
  <img src="/images/games/hedgehog-heavy-title.webp" alt="The title screen, in the Veggie Patch. Bristle stands on a dirt clearing holding a green gun, in front of a white picket fence, sunflowers, a watering can and a house with a red door, with a pink, a green, a blue and an orange jelly behind. On the right, the logo HEDGEHOG HEAVY sits above One hedgehog. One heavy gun., a yellow PLAY button and the line Mouse & keyboard, controller or touch · Headphones recommended." width="1440" height="810" loading="lazy" />
  <figcaption>The title screen.</figcaption>
</figure>

The settings cover mouse sensitivity, sound and music volume, screen shake, glow effects, graphics quality and an FPS counter. Graphics quality can be Auto, Low, Medium, High or Ultra. Auto picks a tier from the name of the graphics card, measures the screen's refresh rate, and then lowers or raises the render resolution, or the whole tier, to keep up with it. The game's [website](https://nearbycoder.github.io/hedgehog-heavy/) has the trailer, more clips, and turntables of Bristle and the bosses that you can drag to spin.

[Browse the source on GitHub](https://github.com/nearbycoder/hedgehog-heavy). The creation date shown here is the GitHub repository's UTC creation date. The trailer's still image comes from the game's website. The other pictures were captured for this page from the browser version, built from the repository and run at 2560 × 1440 (the Armory and the perk cards at 1920 × 1080) in a browser without a window on an AMD Radeon 8060S, then scaled down. The title screen comes from a fresh game. The others start from a copy of a save edited to unlock every area and add berries, guns and upgrades. The game's bot played the fights in its capture mode, each started partway through an area, and Bristle was kept from taking damage. For the perk cards, the bot was switched off near the end of wave 6, the cards were opened by hand, and the draw was repeated until it showed a rare and an epic card.
