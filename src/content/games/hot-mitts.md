---
title: "Hot Mitts"
summary: "The Sun slept in and Dapplebrook froze solid. Help Coalby, a little stove with enormous mitts, thaw the valley and sew a quilt of upgrades."
role: "Creator"
genre: "Cozy incremental"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 7"
createdAt: "2026-12-16T09:43:44Z"
year: "2026"
stack: ["Unity 7", "C#", "Blender", "Python", "HLSL", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/hot-mitts/play/"
download: "https://github.com/nearbycoder/hot-mitts/releases/latest"
website: "https://nearbycoder.github.io/hot-mitts/"
githubLink: "https://github.com/nearbycoder/hot-mitts"
featured: false
accent: "orange"
draft: false
image: "/images/games/hot-mitts.webp"
imageAlt: "Coalby raises two red oven mitts with white hearts on the palms. A parade of little kitchen helpers follows him across the snow."
imageCaption: "Coalby and the breakfast crew, on their way to work."
demoVideos:
  - src: "https://nearbycoder.github.io/hot-mitts/pictures/trailer.mp4"
    title: "From the first frost to the village dance"
    caption: "Watch the snow give way to flowers in 58 seconds. The instruments join in as the valley warms up. Includes English captions."
    captions: "/captions/hot-mitts.vtt"
    poster: "/images/games/hot-mitts-1.webp"
---

There's a fire in the middle of the village. The trick is remembering to come back to it.

The first few trips take about as long as it takes to fill a basket. Then you spot a chimney sticking out of a heap of ice a little farther away. You go over to have a look. A minute later a dandelion is carrying a frozen stove home.

## Thirty chips buy a stitch

[Light the fire](https://nearbycoder.github.io/hot-mitts/play/) and choose **Play**. Walk with WASD, look around with the mouse and hold the left button to punch. Ten chips of ice fit in your first basket. Take them to the red Kettle and it'll boil them into one puff of steam.

<figure><img src="/images/games/hot-mitts-1.webp" alt="Snow flies as Coalby punches a heap of blue ice. His red mitts and wicker basket are in the foreground." width="1280" height="720" loading="lazy" /><figcaption>The chips jump into the basket when you get close.</figcaption></figure>

Feed three puffs to the Sunstalk and it drops a sunseed. Pick it up and open the quilt with **Tab**. There are 44 different patches to sew on. A bigger basket saves trips. Bigger mitts mean you can get through a wall of ice before your coals burn out.

The Sunstalk grows a little taller every time it eats. Its leaves make a staircase. Climb up, jump and hold **Space** to float down on a dandelion. Much nicer when it's your idea.

## Who's under there?

Press **F** to whistle. The sound shows you what the snow is hiding. Each of the 16 frozen neighbors has a little puzzle to solve once you get the ice off. One of them involves listening very carefully to five birds.

<div class="project-media-gallery">
  <figure><img src="/images/games/hot-mitts-3.webp" alt="Rows of illustrated patches on the quilt. A panel on the right shows the Thermos patch and the cost of sewing it on." width="1280" height="720" loading="lazy" /><figcaption>The Thermos keeps your helpers warm longer.</figcaption></figure>
  <figure><img src="/images/games/hot-mitts-5.webp" alt="Five birds in winter hats sit on a wire under a musical staff in the Birds on a Wire puzzle." width="1280" height="720" loading="lazy" /><figcaption>The birds sing first. Then it's your turn.</figcaption></figure>
</div>

Freeing a neighbor earns a spool of thread for the next border of the quilt. There are buttons tucked away in hampers too. Spend those to recruit kitchen helpers. When one gets cold, walk up and press **E** for a hug.

## When the band comes in

<figure><img src="/images/games/hot-mitts-2.webp" alt="A trail through yellow flowers leads toward a windmill, a few snowy trees and a remaining heap of ice. Coalby wears a pair of red mitts." width="1280" height="720" loading="lazy" /><figcaption>The village gets its grass back a patch at a time.</figcaption></figure>

Dapplebrook starts with 11,756 blocks of ice. Running a physics simulation for every one of them would be a lot of work for a pile that mostly sits still. The [ice field](https://github.com/nearbycoder/hot-mitts/blob/main/game/Assets/Scripts/World/IceField.cs) draws the still blocks in groups. Knock the bottom out of a stack and the loose blocks get to tumble. When one comes to rest it joins a group again.

Listen to the tune by the fire before and after a few trips. There are [six layers of music](https://github.com/nearbycoder/hot-mitts/blob/main/game/Assets/Scripts/Audio/Sound.cs) playing in time with one another. The browser waits to load each new part until the valley is nearly warm enough for it. It lines up the new track with the first one before you hear a note.

Finish the story to try High Summer against the clock or keep the hearth going through the Long Night. [Play in a browser](https://nearbycoder.github.io/hot-mitts/play/) with a keyboard, controller or touch. Turn a phone sideways. The [downloads](https://github.com/nearbycoder/hot-mitts/releases/latest) include Windows, Mac, Linux and Android builds. The Mac app needs Apple silicon. The iOS download needs signing, so Safari is the easiest way to play on an iPhone.
