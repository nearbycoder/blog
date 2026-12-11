---
title: "1 Billion Tokens"
summary: "A first-person incremental game set inside a giant arcade coin pusher. You're the size of a token, there are exactly a billion of them on six shelves, and the machine talks."
role: "Creator"
genre: "First-person incremental"
platforms: ["Windows", "macOS", "Linux", "Android", "Web"]
engine: "Unity 6 (URP)"
year: "2026"
createdAt: "2026-12-06T16:37:32Z"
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
link: "https://nearbycoder.github.io/one-billion-tokens/play/"
download: "https://github.com/nearbycoder/one-billion-tokens/releases/latest"
website: "https://nearbycoder.github.io/one-billion-tokens/"
githubLink: "https://github.com/nearbycoder/one-billion-tokens"
featured: false
accent: "yellow"
draft: false
image: "/images/games/one-billion-tokens.webp"
imageAlt: "A first-person view across a sea of gold tokens inside the machine. A teal Jackpot Capsule lies half buried under a violet beam of light, and a few tokens fall from above. Past a row of chrome pins with ball tops, the shelves step down to the far glass wall, where a colorful bonus wheel stands under a sign reading 1,000,000,000, with a small PAYOUT sign at its foot. Through the glass on every side is a huge arcade hall, with a giant teddy bear, a star sign and a joystick, under a ceiling of light panels. The player's hand, in a red fingerless glove with a gold badge and a teal cuff, is in the bottom right corner."
imageCaption: "The Coin Drop Shelf before the first scoop, with a billion tokens still on the counter over the bonus wheel."
demoVideos:
  - src: "https://nearbycoder.github.io/one-billion-tokens/trailer.mp4"
    title: "Trailer"
    caption: "The game's 90-second trailer, in 1080p with sound. A narrator introduces the Coin-Pusher Colossus, its six shelves and exactly one billion tokens, and the machine boasts that nobody has cleared it in forty years. Then you arrive, and the words Dig, Bank, Upgrade and Go Deeper cut in over the shovel, the jackhammer, the magnet, the hopper, chain lightning, the menus and the vortex, while the Colossus gets nervous. It ends with the logo. All the footage was recorded in the game, and the video is served from the game's website."
    poster: "/images/games/one-billion-tokens-trailer-poster.webp"
---

For forty years the Coin-Pusher Colossus has stood at the back of an arcade. It's a glass coin pusher the size of a warehouse, with six shelves of tokens stepping down to a single PAYOUT slot, and it holds exactly 1,000,000,000 tokens. Nobody has ever cleared it, and it will tell you so. Tonight you've been shrunk to the size of a token and dropped onto its Service Deck, with bare hands and empty pockets.

The game is about digging the tokens out, trading them for credits and buying bigger tools and machines until the Colossus is empty. The machine has a voice, and it talks to you the whole way down.

It's modeled on [_One Million Coins_](https://store.steampowered.com/app/5258340/One_Million_Coins/), with its own machine, story, art, text, sound and music, and has no connection to that game's makers. It's free to play in a browser or on Windows, macOS, Linux and Android, with nothing to buy, and its website says iPhone and iPad versions are on the way.

<figure>
  <img src="/images/games/one-billion-tokens-start.webp" alt="The start of a new game. From the Service Deck, a floor of grey metal panels marked with yellow crosses, the view runs out through a red frame lined with bulbs and hazard stripes into the machine, toward the bonus wheel on the far wall. Floating text says S2 gate, times 2 value: buy a Shelf Gate Key in Upgrades. The HUD shows the first goal, Step onto the Token Pile and scoop, goal 1 of 16; 0 CR; 1,000,000,000 tokens remaining, with the Service Deck as your location; proficiency level 1 with 0 points; five tool slots; Flow plus 0% speed; a bag of 0 of 90; and the next upgrade, Arcade Grip Gloves, at 0 of 75 CR. A subtitle says: Colossus: Well, well, WELL! A customer! ...A very, very small customer." width="1440" height="810" loading="lazy" />
  <figcaption>The start of a new game, with the first thing the Colossus says as a subtitle.</figcaption>
</figure>

## Dig, bank, upgrade

You dig by scooping tokens off the shelves into your bag. When it's full, you carry it back up to the Token Exchange on the Service Deck and hold E to bank it, and every token turns into credits. At the start your bag holds 90 tokens, and the first upgrade, a pair of grip gloves, costs 75 credits.

Every haul and deposit also earns experience, and each new proficiency level brings points to spend in a skill tree. Scooping in a steady rhythm fills the Arcade Flow meter, which makes you collect faster, and it drains if you stop for more than a few seconds. A guide in the corner of the screen sets 16 goals, starting with your first scoop.

<figure>
  <img src="/images/games/one-billion-tokens-exchange.webp" alt="The Token Exchange, a cabinet on the Service Deck with a lit marquee, a mechanical counter and a window full of gears and tokens. A prompt says: Hold E or the mouse button to bank 85 tokens. The HUD shows 240 CR, a bag of 85 of 90, and that the Arcade Grip Gloves are ready to buy for 75 CR. The walls behind are painted with neon shapes, above arcade cabinets, a pinball machine and a display case." width="1440" height="810" loading="lazy" />
  <figcaption>Banking a bag at the Token Exchange.</figcaption>
</figure>

## Six shelves

The machine is 64 meters across inside, and its six shelves step down 4.5 meters each: the Coin Drop Shelf, where a chute pours in a stream of tokens from the top, then the Pachinko Pin Shelf, the Spinner Shelf, the Pin Run Shelf, Bumper Alley and, at the bottom, the Payout Trough. Every 9 seconds, chrome pusher blocks at the back of each shelf slide forward and shove tokens toward its edge, where they spill onto the shelf below. A pusher that gets buried stalls until you dig it out.

Only the top shelf is open at the start. The rest are closed off by light curtains, and each Shelf Gate Key you buy switches off the next one down. Each shelf holds tokens of a different alloy, gold, then copper, silver, high-roller gold, cobalt and finally prismatic, and each is worth twice as much as the one above, so a token from the Payout Trough is worth 32 from the top. About a third of the billion are down there.

Carrying tokens back up takes longer the deeper you go, so the shop also sells repairs to the machine: gutter chutes along the glass that suck up tokens and bank them on their own, conveyors that feed the chutes, elevators that take you back up to the Service Deck and drains under every shelf. Hovering Sweeper Bots scoop and bank tokens for you, a Pocket Auto-Pump beams some of your bag straight to the bank on a timer, and Hover-Jet thrusters lift you out of deep holes.

Ten Arcade Relics are buried in the shelves, from the original owner's 1984 tournament joystick to token number one, and each gives a lasting bonus. Jackpot Capsules turn up as you dig, and opening one gives a short boost and two proficiency points. There are also 20 achievements.

<div class="project-media-gallery">
  <figure><img src="/images/games/one-billion-tokens-bumper-alley.webp" alt="Bumper Alley, the fifth shelf: a bed of pale blue cobalt tokens with some gold ones, and the pink and white top of a bumper on the right. Past the shelf's edge, the Payout Trough's pink tokens slope up around the PAYOUT sign and the glowing yellow slot beneath it. Toy rockets sit on shelves in the arcade hall beyond the glass." width="1440" height="810" loading="lazy" /><figcaption>Bumper Alley, with the Payout Trough below it.</figcaption></figure>
  <figure><img src="/images/games/one-billion-tokens-payout.webp" alt="Close up of the PAYOUT sign: chrome letters on a red marquee ringed with bulbs, with arrows pointing down on both sides and a sunburst crest with a star on top, between two red pillars. Below it is the glowing yellow slot, half hidden by pastel prismatic tokens in pink, mint, yellow and lilac, with rainbow rims and stars. Plush bears and toy rockets sit on shelves in the arcade beyond the glass." width="1440" height="810" loading="lazy" /><figcaption>The PAYOUT slot, at the bottom of the machine.</figcaption></figure>
</div>

## Five tools

You start with your hands, and four more tools go on sale as you go: a power shovel, a horseshoe magnet that pulls streams of tokens straight into your bag, a Pocket Hopper and a Cyclone Vortex cannon. The hopper is a small bank you can put down anywhere in the machine, so you can deposit without climbing back up. The vortex is for the late game, and drains whole canyons of tokens at a time.

Every tool but the hopper also has a special move on the right mouse button, which you learn in the skill tree: a timed two-handed grab with your hands, a jackhammer slam with the shovel, chain lightning from the magnet and an imploding grenade from the vortex.

<div class="project-media-gallery">
  <figure><img src="/images/games/one-billion-tokens-shovel.webp" alt="The power shovel, a scoop with a pressure gauge and a red coil, digging into copper tokens on the Pachinko Pin Shelf. Glowing tokens fly up out of the dig, past a chrome pin with a ball on top. The HUD shows 999,981,410 tokens remaining, the shelf's times 2 value, 16.1K CR, proficiency level 8 with 35 points, Flow plus 45% speed and a bag of 85 of 113K." width="1440" height="810" loading="lazy" /><figcaption>The shovel on the Pachinko Pin Shelf.</figcaption></figure>
  <figure><img src="/images/games/one-billion-tokens-magnet.webp" alt="The horseshoe magnet, red and blue in a teal and brass housing with copper coils, over a bed of silver tokens on the Spinner Shelf. A small spark of chain lightning flickers on the tokens ahead. Further down are the blue and pink tokens of the lower shelves and the PAYOUT sign. The HUD shows 999,961,375 tokens remaining, the shelf's times 4 value, 166K CR and 15.2K CR a second." width="1440" height="810" loading="lazy" /><figcaption>The magnet on the Spinner Shelf.</figcaption></figure>
</div>

<figure>
  <img src="/images/games/one-billion-tokens-hopper.webp" alt="The player holds the Pocket Hopper, a teal box with a copper funnel, a dial and a crank, over the gold tokens of the Coin Drop Shelf. A green hologram on the tokens shows where it will go. Sweeper Bots, round teal robots with cyan eyes, hover over the pile on the right among flying tokens. The HUD shows 999,951,923 tokens remaining, 182K CR, a bag of 85 of 113K and Auto-Pump in 10.2 seconds." width="1440" height="810" loading="lazy" />
  <figcaption>Placing a Pocket Hopper, with Sweeper Bots working the pile.</figcaption>
</figure>

<figure>
  <img src="/images/games/one-billion-tokens-vortex.webp" alt="The Cyclone Vortex cannon, a teal machine with a gold spiral coil in its round muzzle, with gold tokens flying into it. The shelves ahead have been dug down, and chrome pins stand out of the copper tokens of the Pachinko Pin Shelf, with the silver, blue and pink shelves beyond. Thin green beams of light rise from the shelves. The HUD shows 725,410,438 tokens remaining, 228K CR and 42.1K CR a second." width="1440" height="810" loading="lazy" />
  <figcaption>The vortex cannon, in a late game staged by the game's test run.</figcaption>
</figure>

The shop sells 29 upgrades, most with several levels, on five pages: Tools, Bags, Machine, Bots and Boosts. The skill tree has seven branches of 15 skills each, for your hands, the shovel, the magnet, bags, deposits, utility and the chutes, and each branch ends in a mastery.

<div class="project-media-gallery">
  <figure><img src="/images/games/one-billion-tokens-shop.webp" alt="The Upgrades menu on the Tools page, with 1.21M CR and 45 points. Down the left are the pages Tools, Bags, Machine, Bots and Boosts and a Buy All button. Twelve cards fill the page. Arcade Grip Gloves, Button-Masher Rhythm, Power Scoop Shovel, Reinforced Brass Blade, Horseshoe Magnet, Portable Pocket Hopper and Cyclone Vortex Cannon are maxed. Pneumatic Piston, at level 7 of 8, Copper Tesla Coils, Arc Condenser, Extra Relay Units and Plasma Singularity Core show their next price, from 500M to 1.80B CR. The selected card says: Arcade Grip Gloves, scoop more tokens per grab with textured palms, level 8 of 8, max level. Controller buttons are listed along the bottom." width="1440" height="810" loading="lazy" /><figcaption>The Tools page of the Upgrades menu.</figcaption></figure>
  <figure><img src="/images/games/one-billion-tokens-tree.webp" alt="The Proficiencies menu, with 951K CR and 44 points. Seven columns, Hands, Shovel, Magnet, Bags, Deposits, Utility and Chutes, each start from a root skill at the top and branch into three lines of round skills with rank counters, ending in a 4-point capstone and a 5-point mastery diamond with a trophy. A few skills are outlined in teal. The selected root skill says: Quick Fingers, rank 0 of 3. Start your bare-hand mastery: plus 35% hand grab power. Hand scoop: 176 tokens to 238 tokens. Costs 1 point, ready to learn. Buttons say Learn, Learn Max and Quick Spend." width="1440" height="810" loading="lazy" /><figcaption>The proficiency tree.</figcaption></figure>
</div>

## The Colossus

The machine is a character, written as a game-show host with a gambler's ego who hates to lose. It has 29 voiced lines. It greets you when you start, has something to say about your first scoop, deposit and purchase and about each new tool, and goes from smug to bargaining to begging as you open the shelf gates. Relics, jackpots, a full bag and the moment half the tokens are gone get a line too. The music ducks while it talks, and its lines are subtitled unless you switch that off.

The voice is a stock ElevenLabs voice, run through filters that make it sound as if it's coming out of the cabinet: a high-pass filter, a lift in the body and presence, soft saturation and 1.4 seconds of reverb. Lines play one at a time from a short queue, and your save remembers the story lines you've heard, so loading a game doesn't replay them.

## A billion tokens in a grid

The game doesn't simulate a billion coins. Inside the machine it keeps a grid of 65,536 columns, each a quarter of a meter across, and stores how many tokens are in each. When a new game starts, it adds up how deep every shelf's bed is and works out how many tokens a meter of depth holds, so that the whole machine comes to exactly 1,000,000,000, and spreads any left over across the beds. The counter on the HUD counts down as tokens leave the grid.

Coins are slippery, so the game lets loose tokens settle at about 26 degrees. After every dig, a solver compares each column with its eight neighbors and moves tokens from any column that stands too high into the lower ones, until the slope is back under the limit. It runs five passes about 20 times a second, and only on the parts of the heap that are still sliding. That's what makes a hole fill in from the sides and leave a wide, shallow funnel instead of a shaft.

Ledges are the exception. Tokens stack flat on a shelf and only tip over its edge once they pile 30 centimeters past the lip, and a few of the ones that go over become real coins and tumble down. The pushers work on the same grid: as one slides forward, it pushes the tokens below its top into the cells in front of it, and the sliding does the rest.

<figure>
  <picture><source srcset="/images/games/one-billion-tokens-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/one-billion-tokens-code.webp" alt="C# source, lines 819 to 857 of Pile.cs. For one column of the grid, the code works out how high its tokens stand and compares that with each of its eight neighbors, allowing for the longer distance to the diagonal ones. A neighbor down a ledge counts as no lower than 30 centimeters above the lip. Then the code moves a share of the extra tokens into each neighbor that's too low, and records the ones that go over a ledge." width="1440" height="1509" loading="lazy" /></picture>
  <figcaption>The inner loop of the solver in <code>Pile.cs</code> that lets tokens slide from a column to its neighbors.</figcaption>
</figure>

What you see is drawn separately. A Python script dropped 44-centimeter tokens and let them settle, and saved the result as 2-meter patches of 64 tokens. The game lays those patches over the grid's heights in a shader every time they change, and draws them with instancing and no compute shaders, so the same code runs in WebGL 2. A second pass draws the deeper tokens that show through gaps and on steep walls. Tokens you knock loose are real physics objects that bounce off the heap and each other, and sink back into it when they come to rest. The ones you collect fly into your bag, flipping and glowing.

## How it was made

The repository has nine commits. The first adds a README and an icon. The second adds the whole game, with its models, art pipeline and docs, and the third the website. The fourth adds the ElevenLabs sound, the talking Colossus, the trailer and the browser version, and the fifth makes the website redeploy when a release is published. The last four add downloads to the website: Linux with DroidDeck, then Windows, then the Mac version with the scripts that sign it, and then an Android APK, with fixes for playing on a touch screen. All but the first and the sixth list Claude Opus 5.5 as a co-author.

Python scripts build every model in Blender, from the tokens and the cabinet to the machines, the tools and the relics. Others draw the tokens' embossing, the Service Deck's black-light mural and the on-screen button icons. An image model painted the arcade hall you see through the glass, the PAYOUT sign, the bonus wheel's face, the posters and some of the textures, and drew the concept sheets the models were built from. The concept art shows how the idea changed: an earlier set imagines a sunken arcade vault, a 64-meter pit with six terraces under a lobby, before the game moved inside a coin pusher.

All the sound comes from ElevenLabs. A Python script sends every sound effect, the four music tracks, the Colossus's lines and the trailer's voice-over and score as requests, caches what comes back, trims it, finds loop points on the beat and levels it. The trailer was filmed in the game: a test command flies a camera along keyframed paths or plays as the player, renders every frame at 4K and averages it down to 1080p, and logs every sound the game plays. Another script cuts the 90-second trailer to its score, replaying those logs with the game's own sound files, and adds the title cards, captions and poster.

The game plays itself for testing. A bot moves, scoops and banks through the same controls as a player, but buys upgrades with the shop's Buy All and learns skills without opening the menus, and it scores the run out of 100 for pacing, how often there's something to buy, Flow, progress and getting around. In a run for this page, in the browser version with the camera switched off, it bought the shovel just before the 4-minute mark in game time, got to the second shelf after 7 and a half minutes and the Payout Trough after an hour and 42, and took the last token after 2 hours and 1 minute. It scored 100, and its report estimates that a person would take about 2 hours and 47 minutes. There's an achievement for doing it in under three hours.

A GitHub Actions workflow publishes the website to GitHub Pages. The browser version and the trailer are too big to keep in git, so they're attached to a GitHub release, and the workflow adds them to the site when it deploys. The downloads for Windows, macOS, Linux and Android are attached to the same release. The code is under the MIT license.

## Play it

[Play it in your browser](https://nearbycoder.github.io/one-billion-tokens/play/) with a keyboard and mouse or a controller. It's a 57 MB download and needs a browser with WebGL 2, and it saves your game in the browser every 30 seconds.

On a keyboard, WASD walks, Space jumps and Shift sprints. The left mouse button scoops, pulls tokens or places a hopper, and the right one does the tool's special move. E banks tokens and uses things, 1 to 5 or the mouse wheel switch tools, Tab opens the upgrades, Q the proficiency tree and I your stats, achievements and relics. The buttons shown on screen switch as soon as you touch a controller.

There are also downloads for Windows, macOS, Linux and Android in the [latest release](https://github.com/nearbycoder/one-billion-tokens/releases/latest). The Mac app is signed and notarized. The Windows version isn't signed, so Windows may warn you the first time you open it. The Android version is an APK you install yourself, for 64-bit phones, tablets and handhelds running Android 7.1 or later, and it plays with touch controls or a controller. So far it has only been tested on an Android 16 emulator. The Linux AppImage also runs on Android through [DroidDeck](https://github.com/Droid-Deck/DroidDeck).

<figure>
  <img src="/images/games/one-billion-tokens-title.webp" alt="The title menu. A panel on the left shows the logo, a gold coin behind the words 1 Billion in gold and Tokens in chrome with a cyan glow, and the line: Six shelves of coin pushers. One billion tokens. Scoop, bank and automate your way to the bottom. Below are buttons for Start Game, Settings, Controls and Credits, and at the bottom: v1.0, Free and Open Source. Behind the panel the machine runs, with tokens falling from the chute past the bonus wheel and bands of gold, copper, silver, blue and pink tokens stepping down to the PAYOUT sign." width="1440" height="810" loading="lazy" />
  <figcaption>The title menu, over the machine.</figcaption>
</figure>

[Browse the source on GitHub](https://github.com/nearbycoder/one-billion-tokens). The creation date shown here is the GitHub repository's UTC creation date. The screenshots were captured for this page from the browser version, running in headless Chromium on an AMD Radeon 8060S at the default settings, then scaled down. The game's own test commands placed the camera and staged the later scenes. The trailer's poster comes from the game's release.
