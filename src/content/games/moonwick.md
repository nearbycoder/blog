---
title: "Moonwick"
summary: "A third-person climbing game. You play Wick, a little tin automaton whose lantern head holds a lighthouse's last flame, and climb a spire of floating junk through twelve zones, lighting beacons on the way, to light the dark moon again. There's no fall damage, but a fall costs you all the height you lost."
role: "Creator"
genre: "Third-person climbing"
platforms: ["Windows", "macOS", "Linux", "Android", "Web"]
engine: "Unity 6 (URP)"
year: "2026"
createdAt: "2026-12-11T07:46:11Z"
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
link: "https://nearbycoder.github.io/moonwick/play/"
download: "https://github.com/nearbycoder/moonwick/releases/latest"
website: "https://nearbycoder.github.io/moonwick/"
githubLink: "https://github.com/nearbycoder/moonwick"
featured: false
accent: "indigo"
draft: false
image: "/images/games/moonwick.webp"
imageAlt: "Wick, a small tin automaton with a glowing lantern for a head, stands on a white sugar cube in Teatime Tumble. Huge teacups painted with red and blue flowers, a teapot, slices of pink-iced cake with cherries on top, saucers and biscuits float around it, high above a sea that glitters in the sun."
imageCaption: "A sugar cube in Teatime Tumble. Stand on one for about a second and it crumbles away."
demoVideos:
  - src: "https://nearbycoder.github.io/moonwick/trailer.mp4"
    title: "Trailer"
    caption: "The game's 60-second trailer, in 1080p with sound. Title cards tell how the Updraft came and the moon went dark, and the Keeper says four lines while the climb goes up through the zones: the harbor, the rooftops, the tea set, the orchard, the belfry, the library, where a beacon is lit, the carnival, Cloudwood, the foundry's lightning rods, the ice, the dark and the Starwell. It ends on the moon and a title card. The gameplay was recorded in the game, and the video is served from the game's website."
    captions: "/captions/moonwick.vtt"
    poster: "/images/games/moonwick-trailer-poster.webp"
---

The night the Updraft came, the seaside town of Saltlantern was lifted piece by piece into a spire of floating junk, and the moon went dark. In Moonwick, you play Wick, the lighthouse's little tin automaton. The last flame of the lighthouse burns in the lantern that serves as Wick's head, and the goal is to climb the spire, light the beacons on the way up and relight the moon.

There's no fall damage. A fall just costs the height you lost, which the design document calls the punishment. The Keeper, the old lighthouse keeper, rides along as a voice in a brass speaking tube on Wick's back and has opinions about your landings. Moonwick is free for Windows, macOS, Linux and Android, with an Xcode project for iPhone and iPad, and it has [its own website](https://nearbycoder.github.io/moonwick/).

The design document calls Moonwick a third-person precision climber, in "the 'one long climb, falls cost you progress' genre," and says the world, the hero, the moves, the junk and the narrator are all its own. The repository's plan for the iteration that added the swirling wall of cloud and junk around the spire names _Only Up!_: it says that wall, the debris drifting past and the motes in the air give every frame scale and depth, "the strongest 'Only Up, but bigger' image the game can have." Moonwick has no connection to that game's makers.

## The climb

Wick runs, jumps and clambers, and everything else comes from the lantern. Jump again in the air and the lantern puffs out hot air for one more lift, which recharges when you land. Hold jump while you fall and the flame holds you up: gravity drops to a quarter and you fall no faster than 3.2 meters a second, for as long as the lantern's 1.1 seconds of heat last. The heat refills on the ground. Come up a little short of a ledge and Wick grabs it and clambers up, which costs a moment. Chimneys and kettles breathe hot air. Hold jump in it and it carries you up, and just being in it refills the lantern's heat.

<div class="project-media-gallery">
  <figure><img src="/images/games/moonwick-rooftops.webp" alt="Wick, a small tin automaton with a glowing lantern for a head, stands on a red tiled roof beside a brick chimney, with more pieces of houses floating in a pale sky above a dark sea. The zone title says II · 100 m, Washday Rooftops, somebody's laundry got further than their house. A note at the top says Beacon lit, and the Keeper's subtitle says: Washing day. Somebody's sheets got further than their house did. On the left are an ember counter at × 3 and a height bar at 148 m." width="1440" height="810" loading="lazy" /><figcaption>Arriving in the Washday Rooftops, 148 meters up.</figcaption></figure>
  <figure><img src="/images/games/moonwick-updraft.webp" alt="Wick floats in the air above a tiled roof with three chimney pots, while gray smoke rises from the chimneys. Higher up float more brick chimneys with blue shutters stuck to them, a washtub, a basket and a wooden stand, over a dark sea that stretches to a hazy horizon." width="1440" height="810" loading="lazy" /><figcaption>A chimney's hot air in the Washday Rooftops.</figcaption></figure>
</div>

Beacons are the save points, and you light one by touching it. There are 90 on the course, about one for every 100 seconds of climbing by the generator's own estimate. If a fall ends on junk lower down, you stay there and climb again. If you fall all the way into the sea at the bottom of the world, you wake at a beacon, but not the highest one you'd lit below where the fall began: you wake at the one before it. A comment in the code says "the sea costs more than a fall."

There are 154 embers, often in risky places. You start with three, and one ember buys a recall from the pause menu to the highest beacon you've lit. Your exact spot, beacons, embers, time and falls are saved as you play, so you can quit at any time and pick up where you stood.

<figure>
  <img src="/images/games/moonwick-beacons.webp" alt="Looking up the middle of the spire in the Drowned Library: books, bookshelves, chests of drawers and globes float in a funnel of teal cloud that swirls around a dark blue sky, and two pale beams of light cross the scene." width="1440" height="810" loading="lazy" />
  <figcaption>Lit beacons sweep beams of light through the Drowned Library.</figcaption>
</figure>

## Twelve zones

The day ends as you climb, from a cool morning at the harbor to black space at the top. Each zone has its own junk, sky, music and one new way to fall:

- **Saltlantern Harbor**, 0 to 100 meters: rowboats and buoys that still bob on the swell.
- **Washday Rooftops**, 100 to 200 meters: bedsheets that work as trampolines, and chimneys with updrafts.
- **Teatime Tumble**, 200 to 305 meters: giant teacups and cake, sugar cubes that crumble, and kettle steam.
- **Kite Orchard**, 305 to 415 meters: swaying kites, windmills and gusts of wind.
- **Clockwork Belfry**, 415 to 530 meters: turning gears and swinging pendulums.
- **Drowned Library**, 530 to 650 meters: books that flap open and shut, and slippery ink.
- **Carnival Adrift**, 650 to 770 meters: bouncy drums, spinning carousels, sinking piano keys and horns that breathe in and then blast you away.
- **Cloudwood**, 770 to 890 meters: giant mushrooms, sinking lily pads and drifting dandelion seeds.
- **Thunderhead Foundry**, 890 to 1,010 meters: lightning that strikes marked rods, always with a warning.
- **Aurora Glasswind**, 1,010 to 1,130 meters: slippery ice and falling icicles.
- **The Moth-Glass Dark**, 1,130 to 1,250 meters: near-total dark, and moth-glass that only exists inside your lantern's light.
- **Starwell**, 1,250 to 1,400 meters: half the usual gravity, star shards and turning orrery rings.

<figure>
  <img src="/images/games/moonwick-spire.webp" alt="Looking up the spire in the Kite Orchard: windmills, kites, ladders, spools of thread, hay bales and floating apple trees with roots hanging below them rise in a long column against a golden sky streaked with swirling cloud. Gears and clock parts from the zone above show at the top." width="1440" height="810" loading="lazy" />
  <figcaption>The spire from below, in the Kite Orchard.</figcaption>
</figure>

<div class="project-media-gallery">
  <figure><img src="/images/games/moonwick-drum.webp" alt="Wick in the air above a red-and-white drum, with a pale ring spreading out from its top, over a sea of orange sunset cloud. Ticket booths with striped roofs, another drum and a bunch of red and purple balloons float nearby, and the edge of a carousel roof shows in the lower left." width="1440" height="810" loading="lazy" /><figcaption>Bouncing off a drum in Carnival Adrift.</figcaption></figure>
  <figure><img src="/images/games/moonwick-lightning.webp" alt="Wick stands on a riveted metal plate in the Thunderhead Foundry, at the edge of a tall see-through blue cylinder around a lightning rod with sparks crackling at its tip. An anvil, a crucible of glowing metal, chains, girders and a dark storm cloud with lightning float in a gray, stormy sky." width="1440" height="810" loading="lazy" /><figcaption>A lightning rod charging. The cylinder fills as it charges and shows how far the strike reaches.</figcaption></figure>
</div>

## The Keeper

The Keeper speaks rarely, with subtitles, and has 104 recorded lines. Most of them are about falling. Falls are graded by height, from small ones of 8 to 20 meters to huge ones of more than 130, and the Keeper also knows why you fell: there are lines for a knock from lightning, an icicle, a horn or a gust, for sugar that crumbled, a book that shut, moth-glass that went out, and slipping off ice or ink.

Other lines come when you arrive in a zone, light a beacon, fall past a beacon you lit, land far below your best height, fall at the same place again and again, stand still for a while or climb well, and when you quit. After a medium fall, the Keeper might say: "Climbing is just falling with ambitions."

## A course that knows how far Wick can jump

The course isn't laid out by hand. `World/Course.cs` generates it from a fixed seed, 20261210, so everyone climbs the same spire: 1,623 stops on the main path, with side paths to the embers, catch junk below hard jumps so that falls land somewhere, and far-off scenery for scale. Every version loads a copy that the editor baked, because, as the design document explains, the generator's physics checks come out a hair different on other platforms.

To set how hard each hop is, the generator asks how often a player would make it. `Predict` answers from a table made by the game's bot in a "forgiving" mode, which played test hops between plain blocks many times each, with human-like errors in its timing, position and steering. Then it adjusts for long floats, clambers and the junk you land on: a comment says a moth-glass pane you can't see until late is fine from 6 meters away and mostly missed from 7. `ZoneFit` covers what's left, such as in Cloudwood, where the bot did 19% better than predicted.

<figure>
  <picture><source srcset="/images/games/moonwick-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/moonwick-code.webp" alt="C# source, lines 483 to 499 of Course.cs. The Predict method looks up how often a player makes a hop of this gap and rise in HopTable, which a comment says the forgiving bot measured on plain blocks, and takes a little off for everything. It takes a little more off long floats, caps climbs that need a clamber at a rate measured on the course, then multiplies by MechS, what the junk you land on costs, and by ZoneFit, a list of 12 numbers from .975 to 1.19, one for each zone, which a comment calls what's left over per zone." width="1710" height="711" loading="lazy" /></picture>
  <figcaption>The method in <code>Course.cs</code> that predicts how often you'll make a hop.</figcaption>
</figure>

With those numbers, the generator aims each hop at a success rate that drops as you climb. The three hops before each beacon are a harder crux and the three after it a breather, and a hop the table says most players would miss is rolled again, unless it's the last one before a beacon.

The bot also plays every hop with real physics, without the errors and with a few tries each, to check the result. In a run of the 1.0 Linux release for this page, it made 1,610 of the 1,622 hops in about nine and a half minutes, which matches the 1,609 to 1,610 that the repository's release document reports from the editor. The course also has 64 stepping stones, added where the bot kept missing.

## How it was made

The repository has 73 commits, from December 10 to 11, 2026, and 72 of them list Claude Opus 5.5 as a co-author. After the first commit, a single "foundation" commit added the course generator, Wick's moves, the art kits, audio, the menus, the bot and the screenshot tools. Twenty numbered iterations followed, most of them planned in a document in the repository and worked on in branches, alongside the website and press kit. They brought warnings for every hazard, a real ocean, a swirling vortex of cloud and junk around the spire, release builds for five platforms, settings tabs with an Assist mode and speedrun splits, faster loading and better touch controls on phones, more life in Wick's animation, a Keeper who knows why you fell and a measured difficulty curve. Last came polish, the baked course and new pictures and clips for the website, captured from the final game.

The game's 117 models come from Python scripts for Blender 5 in `art/blender`: one for each zone's junk and one for Wick, the beacons, the embers and the gulls, with a palette for each zone and a shared toolkit. The Keeper's voice and the sound effects were made with [ElevenLabs](https://elevenlabs.io/) by scripts in `art/audio`, and so was the recorded soundtrack, which isn't in the repository because ElevenLabs allows it in the game but not as separate files. Without it, the game plays simpler tracks. The README says the logo, icon, key art and a cut-out of Wick were drawn by an image generator from pictures of the game.

A script, `tools/marketing.sh`, films the website's stills and clips straight from the game, with the camera work in `Promo.cs`. Another script cuts the trailer from them, with title cards in the game's own serif font, the Keeper's voice and the recorded title theme.

## Play it

[Climb the spire in your browser](https://nearbycoder.github.io/moonwick/play/). You can also find Moonwick in [Nearby Arcade](https://games.nearbycoder.com/?q=moonwick).

The [latest release](https://github.com/nearbycoder/moonwick/releases/latest) has downloads for Windows 10 or 11 (a 118 MB zip), macOS 12 or later on Apple silicon or Intel (a 134 MB disk image or a 127 MB zip), Linux on x86_64 (a 118 MB archive or a 120 MB AppImage) and Android 7.1 or newer on 64-bit devices (a 103 MB APK). The release notes say the Mac version is signed with a Developer ID, and that macOS may ask you to confirm it in System Settings > Privacy & Security the first time you open it.

For iPhone and iPad, the release has a 306 MB `Moonwick-iOS.zip`, which holds an Xcode project, not an app. The website explains how to build it onto your own device with Xcode and a free Apple ID: unzip it, open the project, pick your team and press Run. It needs iOS 15 or later, and the website says a TestFlight link will appear there when there is one.

On a keyboard, WASD runs and the mouse looks around. Space jumps, Space in the air puffs, and holding Space while you fall floats. Esc pauses, and the recall is in the pause menu. A controller uses the sticks and A, and on a touch screen you run with your left thumb, look by dragging on the right and press a jump button.

The settings have four tabs: Sound, Controls, Display and Assist. Besides four graphics levels on computers, from Ultra to Low, there are a frame limit, field of view, camera shake, a landing marker, a toggle for the float, separate volumes for the music, the sound and the Keeper's voice, and a speedrun timer, with splits for every zone on the stats page. The Assist tab can slow the game to 90, 80 or 70%, give the lantern one and a half or two times the heat, make recalls free and show the next stop with a glowing bead. Any assist marks the climb as assisted and keeps its time apart from your best.

<div class="project-media-gallery">
  <figure><img src="/images/games/moonwick-title.webp" alt="The title screen. The word Moonwick, with a flame beside it, and the line Climb the junk of the world. Light the moon. are on the left, above the options New climb, Settings and Quit. On the right, a lighthouse stands in a calm sea under a spiral of floating rowboats, crates, benches, buoys and anchors that rises out of the top of the picture. The version, v1.0, is in the corner." width="1440" height="810" loading="lazy" /><figcaption>The title screen.</figcaption></figure>
  <figure><img src="/images/games/moonwick-assist.webp" alt="The Assist tab of the settings, over Wick on a round wooden deck in the harbor at the start of the climb. It says The climb is meant to hurt. These make it hurt less. Below that: Any assist marks this climb as assisted, and its time is kept apart from your best. The options are Game speed 100%, Lantern heat ×1, Free recalls Off and Show the next stop Off. The other tabs are Sound, Controls and Display." width="1440" height="810" loading="lazy" /><figcaption>The Assist tab.</figcaption></figure>
</div>

[Browse the source on GitHub](https://github.com/nearbycoder/moonwick). The creation date shown here is the GitHub repository's UTC creation date. The trailer's still image comes from the game's website. The other pictures were captured for this page from the 1.0 Linux release on the Ultra graphics setting, running on an AMD Radeon 8060S with no window, then scaled down. They come from the game's own screenshot modes, which move Wick and the camera into place: a tour that stops in every zone, close-ups of the hazards and mechanics, beacon shots that light the beacons up to that point, and a pass through every menu. The title screen and the settings were captured at 2560 × 1440 and the rest at 1920 × 1080, and the Keeper's subtitles were turned off in the settings for the hazards and the beacons.
