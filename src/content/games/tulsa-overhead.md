---
title: "Tulsa Overhead"
summary: "A top-down open-world crime game that runs in the browser, set on a full-size map of Tulsa, Oklahoma, and the counties around it. Steal a car, outrun the police and play a 35-mission story."
role: "Creator"
genre: "Open-world crime"
platforms: ["Web"]
engine: "Custom Canvas 2D"
year: "2026"
createdAt: "2026-11-24T22:51:41Z"
stack:
  [
    "JavaScript",
    "Canvas2D",
    "WebGL2",
    "Web Workers",
    "Web Audio API",
    "Gamepad API",
    "Python",
    "Blender",
    "Qwen3-TTS",
    "Node.js",
    "GitHub Pages",
  ]
link: "https://nearbycoder.github.io/tulsa-overhead/play/"
download: "https://github.com/nearbycoder/tulsa-overhead/releases/latest"
website: "https://nearbycoder.github.io/tulsa-overhead/"
githubLink: "https://github.com/nearbycoder/tulsa-overhead"
featured: false
accent: "orange"
draft: false
image: "/images/games/tulsa-overhead.webp"
imageAlt: "A downtown intersection at dusk, seen from straight above. A red car with white stripes slides through the turn, leaving skid marks, while a police car with flashing lights cuts across the corner behind it. The buildings on both sides have lit windows."
imageCaption: "A police chase through downtown Tulsa at dusk, with the HUD hidden."
---

Tulsa Overhead is a game in the style of the overhead crime classics of the late 1990s. You see the city from straight above, and it's the real Tulsa, Oklahoma, at full size. The characters, vehicle brands and events are made up, and real places and businesses appear only as the setting.

It runs in a browser tab without a game engine. Plain JavaScript draws the city on a 2D canvas, with WebGL2 for detailed roofs and landmark buildings.

<figure>
  <img src="/images/games/tulsa-overhead-broken-arrow.webp" alt="An orange car with white stripes and a pink car on a street in Broken Arrow, seen from above, beside a small park with two round paths. The HUD shows $250, six empty wanted stars, a full health bar, fists as the weapon, a round minimap and 39 MPH." width="1280" height="768" loading="lazy" />
  <figcaption>Driving in Broken Arrow, from the project's website.</figcaption>
</figure>

## The story

Polly Haskins, a getaway driver, comes home to Broken Arrow on parole. Her cousin Dewey owes forty thousand dollars to the Gusher Syndicate, and now they want his tire shop. The story runs for eight chapters: along the Arkansas River and Route 66, through downtown Tulsa, and out to the Port of Catoosa and the Osage Hills. The showdown is at the Golden Driller, a 76-foot statue of an oil worker.

Every line of the story is voiced, 556 in all, and so are 28 more for the radio and the police dispatcher. A script has Qwen3-TTS design a voice for each character from a written description, then speak all of that character's lines in it.

<figure>
  <img src="/images/games/tulsa-overhead-story.webp" alt="The opening scene from above: Polly, with orange hair, stands on a sidewalk near Mama June, in lavender, with a tree and a brick house on the left. The dialog box says, Mama June: Worse. He borrowed from the Gusher Syndicate. Now they want the shop, the lot, and his kneecaps." width="1440" height="810" loading="lazy" />
  <figcaption>The opening scene, where Mama June explains Dewey's problem.</figcaption>
</figure>

## The whole metro, at full size

The map covers eight counties, about 167 by 179 kilometers. It's built from real data: more than 400,000 road segments from OpenStreetMap, 548,417 building footprints, and aerial photos that color the ground and the roofs. Your browser loads it in squares about 2 kilometers wide as you move.

Search for a town or a landmark on the full-screen map, and the game plots a route along the real roads. If the drive is too long, press T at a safehouse to pay for a ride to another safehouse or a story contact. During a mission, T can skip a quiet drive of more than 3 kilometers.

<figure>
  <img src="/images/games/tulsa-overhead-map.webp" alt="The full-screen map, with Tulsa and the Arkansas River on the left and Broken Arrow at the bottom. A pink route runs north from the player in Broken Arrow to the Blue Whale of Catoosa, and the search panel says Driving route, 12.1 mi. Markers show safehouses, gun shops and respray shops." width="1440" height="810" loading="lazy" />
  <figcaption>A route from Broken Arrow to the Blue Whale of Catoosa. Map data © OpenStreetMap contributors.</figcaption>
</figure>

Highways have height, too. Each level of an overpass adds 7.2 meters, the ramps climb at a 5 percent grade, and you can drive over the deck or under it. When a deck would hide your car, the game fades that deck until you come out the other side.

<figure>
  <img src="/images/games/tulsa-overhead-overpass.webp" alt="A highway interchange from above. The player's red car is passing under an overpass, and the part of the deck above it has turned see-through. Other cars drive on curved ramps at different heights. The HUD shows 58 MPH and a minimap full of orange highway lines." width="1440" height="810" loading="lazy" />
  <figcaption>Passing under an overpass northeast of downtown Tulsa.</figcaption>
</figure>

## Drawn from straight above

Cars, people and roadside landmarks are sprite stacks: piles of flat pixel-art slices. The vehicles are sliced with [danielwh2/sprite-stacking](https://github.com/danielwh2/sprite-stacking), and the project's own code builds the people and the landmarks. The higher a slice sits, the more the game scales it outward from the center of the screen, so tall things lean away from the middle. Buildings rise from their mapped footprints in the same perspective, with the tallest ones squashed enough to stay on the screen.

<div class="project-media-gallery">
  <figure><img src="/images/games/tulsa-overhead-golden-driller.webp" alt="The Golden Driller from above in chunky pixel art: a round yellow hard hat and wide shoulders over two brown legs, with one hand resting on a gray oil derrick. Polly, with orange hair, stands at the edge of its long shadow." width="1200" height="900" loading="lazy" /><figcaption>The Golden Driller.</figcaption></figure>
  <figure><img src="/images/games/tulsa-overhead-blue-whale.webp" alt="The Blue Whale of Catoosa from above: a blue pixel-art whale with a white cap in an oval teal pond, with a wooden dock at its mouth. Polly, with orange hair, stands beside a small tan building on the right." width="1200" height="900" loading="lazy" /><figcaption>The Blue Whale of Catoosa.</figcaption></figure>
  <figure><img src="/images/games/tulsa-overhead-downtown.webp" alt="A helicopter flies above a downtown street between wide white roofs. Two glass towers on the right lean outward, one with a helipad on its roof, and there's a roundabout below." width="1200" height="900" loading="lazy" /><figcaption>Downtown from a helicopter.</figcaption></figure>
</div>

<figure>
  <picture><source srcset="/images/games/tulsa-overhead-stack-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/tulsa-overhead-stack-code.webp" alt="JavaScript source, lines 126 to 150 of src/engine/stacks.js: a loop over the slices of a sprite stack. It works out each slice's height, turns it into a scale of D divided by D minus the compressed height, adds up to three in-between copies if the slice would leave a gap of more than about a pixel, and draws it with drawImage at that scale and offset." width="1440" height="945" loading="lazy" /></picture>
  <figcaption>The loop in <code>src/engine/stacks.js</code> that draws one sprite stack.</figcaption>
</figure>

## Police, storms and side jobs

Crimes earn you a wanted level of up to six stars. Three stars bring a helicopter, four bring roadblocks and five bring SWAT. Driving into a respray shop clears all your stars for $500.

Away from the story:

- **Storms.** When you're not on a mission, heavy rain can bring a tornado. Sirens go off, and it throws cars around.
- **Side jobs.** You can drive a taxi, an ambulance, a fire engine or a police car for money, or look for 24 rampages and 50 hidden packages.
- **Vehicles.** There are 99 models, from a BMX bike to a combine harvester.
- **Radio.** Seven stations play music that the game generates as you drive.

<div class="project-media-gallery">
  <figure><img src="/images/games/tulsa-overhead-wanted.webp" alt="A red car and a yellow car head right on a wide road while a tan police truck with a light bar drives the other way across the median. The HUD shows $250, three lit wanted stars out of six, a full health bar and fists as the weapon." width="1440" height="810" loading="lazy" /><figcaption>Three stars, and a police truck across the median.</figcaption></figure>
  <figure><img src="/images/games/tulsa-overhead-tornado.webp" alt="A red car with white stripes drives toward an intersection in heavy rain. A tornado, drawn as a brown spiral with debris around it, covers the far corner." width="1440" height="810" loading="lazy" /><figcaption>A tornado, started by a script for this picture.</figcaption></figure>
</div>

## How it was made

The repository has five commits. The first four are all from November 24, 2026: a README, the complete game with its artwork and build tools, the website with the playable version, and an update to the publishing workflow. The fifth, from December 4, adds a Buy me a coffee link to the website, with Claude Opus 5.5 as a co-author. Python scripts in `tools/` build the map, most of the sprite stacks and the voices. There's also a bot that plays the story missions to test them, and the code's own comments call it "a clumsy driver and a poor shot."

## Credits

Streets and other mapped features are © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), and the game's map database is available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Building shapes combine OpenStreetMap and Microsoft footprints through [Overture Maps](https://docs.overturemaps.org/guides/buildings/) and GT Tulsa, a sibling project. The aerial photos are from the USDA's 2025 National Agriculture Imagery Program, and the elevation is from the USGS 3D Elevation Program.

Trees in the central metro are adapted from [canopy height maps](https://registry.opendata.aws/dataforgood-fb-forests/) by Meta and the World Resources Institute ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), made from imagery © 2016 Maxar. Ground and landmark textures use [Poly Haven](https://polyhaven.com/textures) materials (CC0). The sprite stacking is [danielwh2/sprite-stacking](https://github.com/danielwh2/sprite-stacking) (MIT), and the voices are made with [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS).

## Play it

[Play it in your browser](https://nearbycoder.github.io/tulsa-overhead/play/) and choose New Game. It works with a keyboard and mouse, a controller or a touchscreen. Starting a new game downloaded about 10 MB when it was tested for this page, and the rest of the map loads as you travel.

On a keyboard, WASD or the arrow keys walk and steer, and the mouse aims. F gets you in and out of vehicles, Space is the handbrake, M opens the map and Esc pauses.

To run your own copy, install Node.js and download a ZIP from the [latest release](https://github.com/nearbycoder/tulsa-overhead/releases/latest). Unzip it, run `npm start` in the folder and open `http://localhost:8137`. The Overview ZIP (416 MB) has the same map as the browser version, and the Compact one (1.72 GB) adds sharper aerial photos around towns.

[Browse the source on GitHub](https://github.com/nearbycoder/tulsa-overhead). The creation date shown here is the GitHub repository's UTC creation date. The Broken Arrow picture is from the project's website. The other game pictures were captured for this page from the v0.1.0 Overview release, running locally in headless Chromium on Linux with an AMD Radeon 8060S, then cropped or scaled down. A script placed the player and set the time, the weather and the wanted level, the game's own traffic AI did the driving, and the HUD is hidden in some.
