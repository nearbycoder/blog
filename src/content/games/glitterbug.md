---
title: "Glitterbug"
summary: "A first-person game about sweeping glitter off Pompom, a tiny pastel planet where the universe held its birthday party. You start with a toothbrush and work up to bigger brooms, ride-on cleaners, buildings and robot helpers, until all 10,242 plots are clean."
role: "Creator"
genre: "First-person cleaning"
platforms: ["Windows", "macOS", "Linux", "Android", "Web"]
engine: "Unity 6 (URP)"
year: "2026"
createdAt: "2026-12-07T15:50:11Z"
stack:
  [
    "Unity 6",
    "C#",
    "HLSL",
    "Blender",
    "Python",
    "NumPy",
    "SciPy",
    "librosa",
    "FFmpeg",
    "GitHub Actions",
    "GitHub Pages",
  ]
link: "https://nearbycoder.github.io/glitterbug/play/"
download: "https://github.com/nearbycoder/glitterbug/releases/latest"
website: "https://nearbycoder.github.io/glitterbug/"
githubLink: "https://github.com/nearbycoder/glitterbug"
featured: false
accent: "pink"
draft: false
image: "/images/games/glitterbug.webp"
imageAlt: "Mint-green ground seen through the player's eyes, with bands of pink, blue and yellow glitter on the near horizon and a bunch of balloons in the distance. A purple glove holds a blue toothbrush with its bristles down, and the candy-striped Glitter Cannon stands on a purple platform on the right. M.O.P., a robot with a screen for a face, says: Welcome to Pompom, Technician! I'm M.O.P., your supervisor. The universe had its birthday party here, and now look at it. The HUD says Next job: Sweep up 2 kg of glitter, 0 / 2, 1.5% sparkly, 149 / 10,242 plots, $0, and Toothbrush 0.0 kg / 3.0 kg."
imageCaption: "The first minute of a new shift, next to the Glitter Cannon."
demoVideos:
  - src: "https://nearbycoder.github.io/glitterbug/trailer.mp4"
    title: "Trailer"
    caption: "The game's 95-second trailer, in 1080p with sound. A narrator introduces Pompom and the party that left it covered in glitter, and M.O.P. welcomes you. Then come sweeping, packing and firing jars, a ride on the Puff Scooter, the toothbrush, the Mega Broom and the Hoovercraft, the Bunbots and Glitterbugs, the Fuser and its disco gems, the lost balloons and party wrecks, a guest card, and the base at night. From about 72 to 88 seconds, it shows how the game ends, and at the very end M.O.P. reminds you that your toothbrush is not a bucket. The footage was recorded in the game, and the video is served from the game's website."
    poster: "/images/games/glitterbug-trailer-poster.webp"
---

The universe turned 13.8 billion and threw its birthday party on Pompom, a tiny pastel planet. The guests have gone, but the glitter hasn't. In Glitterbug, you're a temp for TidyCorp Galactic Janitorial, sent to clean the whole planet with a toothbrush. Your supervisor is M.O.P., a hovering cleaning robot with a screen for a face and a mop for hair.

It follows the loop of _Moon Sweepers_, a first-person incremental game about cleaning the Moon, with its own names, models, lines and sounds, and with fixes for what Glitterbug's design document calls that game's pain points. It has no connection to that game's makers. It's free to play in a browser, or on Windows, macOS, Linux and Android.

## Sweep, pack, fire

You hold the fire button to sweep, and the glitter goes into your tool. When the tool is full, you pack it into a glitter jar on a rack on your back. You carry the jars to a Glitter Cannon, which fires them at the Party Planet, where they pay a dollar a kilo. A jar you throw straight in counts as a swish and pays 10% more.

Pompom is divided into 10,242 plots. Once a plot is 99% clean, flowers pop up on it, confetti bursts out and you get a bounty of $4, which upgrades raise to $27. M.O.P. hands out 19 jobs along the way, starting with sweeping up 2 kilos of glitter.

<div class="project-media-gallery">
  <figure><img src="/images/games/glitterbug-sweep.webp" alt="The player looks down at a wide pink-and-yellow broom labeled Swooshmaster 9000, held in two purple gloves, which has swept a mint-green stripe through ground covered in pink, blue and yellow glitter. A present tied with a gold ribbon sits farther off. Three cards on the right say Job done: Sweep up 2 kg of glitter, Pack your toothbrush into a jar, and Fire your jar from the Glitter Cannon. The next job is Buy something at the Supply Locker. M.O.P. says: Lovely work. Look at that clean stripe. Beautiful. The HUD shows $4.80m and Mega Broom 38 kg / 209 kg." width="1440" height="810" loading="lazy" /><figcaption>The Mega Broom, with the first three jobs done.</figcaption></figure>
  <figure><img src="/images/games/glitterbug-base.webp" alt="A mint-green stripe swept through pink, blue and yellow glitter leads back to the TidyCorp base on the horizon: a dome with a sign saying TIDYCORP and, on the right, a candy-striped cannon on a purple platform. A bunch of balloons floats on the left. The player holds the Mega Broom. M.O.P. says: Now take it to the Glitter Cannon and press X. Or throw it in with B for a little bonus. Ka-pow! The buttons are shown as controller buttons, and the HUD shows Mega Broom 65 kg / 209 kg." width="1440" height="810" loading="lazy" /><figcaption>The base, with the Glitter Cannon on the right.</figcaption></figure>
</div>

## Tools, upgrades and rides

You buy new tools at the Supply Locker in the base. After the toothbrush, there's a scrub brush for $18, then a hand broom, a push broom, a wide broom and a mega broom, up to the Glitter Vac for $12,000. Each one sweeps a wider strip and holds more.

The Locker also sells 18 upgrades, such as more room on your jar rack, faster boots, a bubble jetpack, better prices at the Party Planet and a magnet that pulls jars into a cannon for you. Once you've built a garage, it sells three ride-on cleaners: the Puff Scooter, a Hoovercraft that floats on air, and Big Bertha, which has six wheels and cleans a plot in two passes.

<figure>
  <img src="/images/games/glitterbug-locker.webp" alt="The Supply Locker menu, with a pink striped header, $0 and four tabs: Tools, You, Market and Robots. The Tools tab lists the Scrub Brush for $18, 0.5 m wide, holds 6.0 kg; the Hand Broom for $95; the Push Broom for $400; the Wide Broom for $1.60k; the Mega Broom for $3.50k; the Glitter Vac for $12.0k, 2.6 m wide, holds 400 kg; the Hex Wrench, a build tool; Bigger Bins, +30%; and Fluffier Bristles, grayed out. M.O.P. says: Spend it all. TidyCorp believes in retail therapy." width="1440" height="810" loading="lazy" />
  <figcaption>The Supply Locker at the start of a shift.</figcaption>
</figure>

## Buildings and robots

The Hex Wrench builds on clean plots. There are nine buildings, and ones on neighboring plots join into a network by themselves, with glowing tubes between them. There are no conveyor belts to lay out. A network shares its storage and power, and its Launch Pads fire the goods into space every nine seconds.

A Sifter turns glitter into sequins, worth three times as much, and a Fuser turns glitter and sequins into disco gems, worth seven times as much. Both need power, which comes from Sunflowers by day and from Bulbs, which store it for the night.

Robots help too. Each Bunbot Hutch is home to a bunny robot vacuum that mows stripes across the plots up to three rings around it. While you place a hutch, the Hex Wrench shows how many dirty plots it would reach, and the first time a Bunbot has cleaned everything in reach, M.O.P. tells you to pack up its hutch for a full refund and build it again by the glitter. A Bug Hive holds two Glitterbugs, robot ladybugs that fly off to the nearest dirty plot, clean it and lob the jar into a Catcher.

## The planet

Pompom has a radius of 150 meters and is about 940 meters around, so the horizon is close. Its gravity is low, and it has four landscapes: Mint Meadow, Lilac Rocks, Peach Dunes and Butter Sands. You start at the base on the north pole, and three more stations can be reopened, each with its own cannon and a teleporter.

A day lasts 8 minutes. On the night side, the sky turns violet, the glitter glows, you get a head lamp and the buildings light up.

There are 120 bunches of lost balloons to untie, each with a present that pays out and a guest card. The cards are put together from parts, but they're the same in every game. One reads: "Doctor Yoperton, of a quasar, apparently. Brought a cake shaped like a smaller cake. Arrived fashionably late by about four thousand years." There are also 24 crashed party floats to survey for lore, and 30 medals.

<div class="project-media-gallery">
  <figure><img src="/images/games/glitterbug-balloons.webp" alt="A bunch of yellow, pink, purple, blue and green balloons floats on a curly gold string above a purple present tied with a gold ribbon. It stands on ground covered in pink, blue and yellow glitter, with a stack of pastel rocks on the left. A purple glove holds the end of the Mega Broom's handle. The HUD says Next job: Sweep up 2 kg of glitter, 0.72 / 2, $4.80m and Mega Broom 0.0 kg / 209 kg." width="1440" height="810" loading="lazy" /><figcaption>A bunch of lost balloons.</figcaption></figure>
  <figure><img src="/images/games/glitterbug-night.webp" alt="Nightfall on Pompom: the sky has turned violet, and a white sun sits on the horizon. On the left, the TidyCorp base has its lights on next to the Glitter Cannon, and a dark clean stripe runs back toward it through glowing pink, blue and yellow glitter. M.O.P. says: Night on Pompom. See how the glitter glows? Pretty. Still needs sweeping. The HUD shows Mega Broom 60 kg / 209 kg." width="1440" height="810" loading="lazy" /><figcaption>Nightfall by the base.</figcaption></figure>
</div>

The README says a shift to 100% takes about three hours, or four at a relaxed pace. Those figures come from a Python simulator in the repository that plays the game's economy from a fresh save, not from playtests. Run five times for this page, it took a median of 169 minutes to clean the planet, or 231 at a relaxed pace. After that, you can keep playing, or start an Encore shift for better pay.

## 10,242 plots

Pompom starts as an icosahedron, a shape with 20 triangular faces and 12 corners. The game splits every triangle into four, five times over, and each corner of the result becomes the middle of a plot. That gives 10,242 plots, each about 5.6 meters across: 12 pentagons where the original corners were, and hexagons everywhere else. Before splitting, the code turns the shape by a few degrees, which a comment says keeps the pentagons out from under the stations.

<figure>
  <picture><source srcset="/images/games/glitterbug-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/glitterbug-code.webp" alt="C# source, lines 133 to 164 of Planet.cs. The Build method starts from the 12 corners of an icosahedron, made with the golden ratio, and turns them by 13, 7 and 3 degrees so that a corner never sits under a station. It lists the 20 triangles by their corners, then, once for each level, splits every triangle into four, adding a point halfway along each edge and reusing the points that two triangles share. At the end it keeps the number of points and their directions." width="1710" height="1181" loading="lazy" /></picture>
  <figcaption>The start of the method in <code>Planet.cs</code> that builds Pompom's plots.</figcaption>
</figure>

Each plot has its own 32 × 32 map of how much glitter is left. When you sweep, the game updates the maps of the plots under your tool. The desktop versions copy only the changed maps to the graphics card, nearest first. A browser can't copy part of a texture, so there the game sends the whole set again, up to about eight times a second.

## How it was made

The repository has 11 commits. The first, from December 6, 2026, adds a README and an icon, and the second, from the next day, adds the whole game, its website and its tools at once. The other nine, from December 7 to 11, fix the browser version, which drew no ground at all, and controllers in the menus. They add a signed and notarized Mac installer with an easier-to-read logo and new app icons, rework the first-person arms, hold the toothbrush bristles-down and re-film the trailer. They also give Bunbots a longer reach and add a bot that play-tests the game. The last three add an AppImage for DroidDeck, the Android version with touch controls, and a Buy me a coffee link on the website. All but the first and the ninth list Claude Opus 5.5 as a co-author.

Seven Python scripts for Blender, sharing a small toolkit, make all 56 of the game's models, and two more render the app icon and the Mac installer's backdrop. The game's scene is built from code. M.O.P.'s voice, the sound effects and the four music tracks were made with [ElevenLabs](https://elevenlabs.io/), and a speech-recognition model helped pick the best take of each line. M.O.P. has 61 fixed lines. Two of them, about Bunbots, were added or changed after the recording, so they show only as text, like the handful of lines the game puts together as you play, such as what a repair costs. The music isn't in the repository, only in the release builds.

The trailer was filmed inside the running game. A script sets up 26 shots, and for each frame of video the game draws several moments and blends them, which gives real motion blur. Python scripts then cut the shots to the beat of the music and mix in the narration and the game's own sounds.

## Play it

[Play it in your browser](https://nearbycoder.github.io/glitterbug/play/) with a keyboard and mouse, a controller or touch. It downloaded about 33 MB in a test for this page. The game saves every 40 seconds and when you quit, and in a browser also when you switch to another tab or window.

On a keyboard, WASD walks, Space jumps and Shift runs. The left mouse button sweeps and the right one packs a jar. E uses things and talks to M.O.P., F throws a jar, 1 to 8 or the mouse wheel switch tools, and Tab opens the Supply Locker. M opens the map and J the journal of jobs, guests, wrecks and medals.

On a touchscreen, in the Android app or a phone's browser, a stick appears wherever your left thumb lands, and your right thumb looks around. Buttons under the right thumb sweep, pack a jar, jump, use things and throw jars, and buttons under the job card open the Locker, the map, the journal and the pause menu.

There are also downloads for Windows, macOS, Linux and Android in the [latest release](https://github.com/nearbycoder/glitterbug/releases/latest): 62 MB for Windows, 80 MB for the Mac disk image, 61 MB for Linux and 59 MB for Android. The Mac app is signed and notarized, and you drag it from the disk image into Applications. It runs on Apple silicon and Intel Macs with macOS 12 or later. The Android version is an APK you install yourself, for 64-bit devices running Android 7.1 or later, and it plays with touch controls or a controller. It isn't on the Play Store. There's also an x86_64 AppImage for Linux, which runs on Android through [DroidDeck](https://github.com/Droid-Deck/DroidDeck).

<figure>
  <img src="/images/games/glitterbug-title.webp" alt="The title screen. The logo, GLITTER in white and BUG in pink, is on the left above the tagline A tiny planet. A big party. A lot of glitter., and two buttons, Start your shift and Settings. On the right is the TidyCorp base on mint-green ground: a cream dome with a purple top and round windows, two smaller domes in pink and green, and a pink satellite dish. The candy-striped cannon stands behind it, a ring-shaped teleporter pad is on its left and the Supply Locker on its right, and pink, blue and yellow glitter covers the ground farther off. Small print at the bottom says TidyCorp Galactic Janitorial is an equal-opportunity employer of disposable technicians." width="1440" height="810" loading="lazy" />
  <figcaption>The title screen.</figcaption>
</figure>

The settings cover look sensitivity, inverted look, field of view, text size, screen shake, head bob, controller rumble, and separate volumes for sound effects, music and M.O.P.'s voice.

[Browse the source on GitHub](https://github.com/nearbycoder/glitterbug). The creation date shown here is the GitHub repository's UTC creation date. The trailer's still image is a frame from the trailer. The other pictures of the game were captured for this page from the browser version, running at 2560 × 1440 in a browser without a window on an AMD Radeon 8060S, then scaled down. The title screen, the Supply Locker and the first minute of a new shift come from a fresh game. The others were played with a virtual controller, from a copy of its save edited to own every tool and ride-on cleaner, with several upgrades and $4.8 million to spend.
