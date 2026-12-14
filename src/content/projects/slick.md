---
title: "Slick"
summary: "A game engine and browser editor built with Oil. Switch between a beet’s 2D and 3D adventures, change the rules in Studio, then export a game as one offline HTML file."
role: "Creator"
createdAt: "2026-12-14T01:10:09Z"
year: "2026"
stack: ["Oil", "WebAssembly", "JavaScript", "WebGL2", "GLSL", "Canvas 2D", "Web Audio", "GitHub Pages"]
link: "https://nearbycoder.github.io/slick/"
githubLink: "https://github.com/nearbycoder/slick"
featured: false
accent: "lime"
draft: false
image: "/images/projects/slick.webp"
imageAlt: "Slick Studio shows a red beet jumping between a purple bug and a windmill. A library of objects and an inspector flank the little floating island."
imageCaption: "The island in Studio. Each note, flower and character can be placed separately."
---

Beat is a beet in a pair of orange sneakers. Hold down the jump button and he goes higher. Let go early and he can land on a spring without sailing over it. Press 2 and you get to find out how much harder that is when the spring is also a little bit to your left.

## Two ways to miss a platform

Start with [Clover Run](https://nearbycoder.github.io/slick/play/) and switch to [Windmill Heights](https://nearbycoder.github.io/slick/play/#3d) at any point. The player remembers where you were in each course. Pick up 32 notes, bounce off bugs, touch the checkpoint and ring the bell. On a keyboard, use the arrows or WASD, Space to jump and Shift to run. Drag with the right mouse button to look around in 3D. Touch and controllers work too.

<figure>
  <img src="/images/projects/slick-windmill.webp" alt="Beat stands in a meadow by the sea. A wooden arrow points up a ramp toward a row of notes, apple trees and a windmill." width="960" height="600" loading="lazy" />
  <figcaption>Windmill Heights. The camera can turn all the way around Beat.</figcaption>
</figure>

Both courses run the [same movement code](https://github.com/nearbycoder/slick/blob/main/engine/platform.oil) 60 times a second. Each has a recording of the inputs needed to finish it. The last time I ran `./slick check` for this page, the 2D run collected all 32 notes in 1,143 ticks and the 3D run did it in 983. Both rang the bell.

## Take gravity out of the picture

[Comet Courier](https://nearbycoder.github.io/slick/comet/) lets the ship fly in any direction. Collect three stars, steer around the rocks and take them to the portal. It's a small enough game that you can [read the whole script](https://github.com/nearbycoder/slick/blob/main/examples/comet/game.oil) while the rules are fresh in your head.

<figure>
  <img src="/images/projects/slick-comet.webp" alt="A tiny red and white ship faces three gold stars and a blue spiral portal. Two rocks float between them beneath a ringed planet." width="960" height="600" loading="lazy" />
  <figcaption>Comet Courier, running as a standalone game.</figcaption>
</figure>

## Make a copy you can change

Open [Studio](https://nearbycoder.github.io/slick/play/#studio), choose Comet Courier from the project menu and move a rock into the path you just took. Press Play. Stop puts you back in the editor with the rock where you left it. If you want to change how the ship moves, open the Oil script. Check compiles it locally and points to the line that needs work.

<figure>
  <img src="/images/projects/slick-inspector.webp" alt="A close view of Beat in the Studio grid. The inspector shows the Player role, position, rotation and scale." width="1360" height="850" loading="lazy" />
  <figcaption>The Beat sandbox uses the art from the courses. The two complete levels live in the examples directory.</figcaption>
</figure>

**Save** gives you a project with editable source, art and audio. **Export → Playable game** gives you a single HTML file for someone who just wants to play. The player can open it without a server or an internet connection.

[Oil](/projects/oil/) handles the simulation, cameras, geometry, sound synthesis and editor history. A JavaScript layer connects it to the browser's canvas, WebGL 2, Web Audio and input devices. The [first game guide](https://nearbycoder.github.io/slick/docs/first-game/) starts with an empty scene. All three examples are also in [Nearby Arcade](https://games.nearbycoder.com/?collection=slick).

The scenes and editor screenshots are from the Slick site.
