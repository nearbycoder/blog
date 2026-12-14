---
title: "Otter Rush"
summary: "Two-on-two soccer in a glass dome full of water. Dive under the ball, ride the ceiling and share a screen with up to three friends. Bots take the empty spots."
role: "Creator"
genre: "Local multiplayer sports"
platforms: ["Windows", "macOS", "Linux", "Web"]
engine: "Unreal Engine 5.9 / Three.js (WebGL2)"
createdAt: "2026-12-11T20:24:52Z"
year: "2026"
stack: ["Unreal Engine 5", "C++", "WebAssembly", "Three.js", "WebGL2", "GLSL", "Blender", "Electron", "GitHub Pages"]
link: "https://nearbycoder.github.io/otter-rush/play/"
download: "https://github.com/nearbycoder/otter-rush/releases/tag/v0.6.0"
website: "https://nearbycoder.github.io/otter-rush/"
githubLink: "https://github.com/nearbycoder/otter-rush"
featured: false
accent: "cyan"
draft: false
image: "/images/games/otter-rush.webp"
imageAlt: "A goggled otter meets a yellow and white ball at the blue goal line as two opponents swim in."
imageCaption: "A last-second block for Tide."
demoVideos:
  - src: "https://nearbycoder.github.io/otter-rush/media/trailer.mp4?v=2"
    title: "Otter Rush trailer"
    caption: "30 seconds of Unreal footage, with an announcer, music and English captions. The edit mixes bot rallies, scripted moves and slow motion."
    captions: "/captions/otter-rush.vtt"
    poster: "/images/games/otter-rush-poster.webp"
    original: "https://github.com/nearbycoder/otter-rush/blob/main/Media/Otter-Rush-Trailer.mp4"
---

A very good place to be when the ball is heading for your goal is directly underneath it.

[Play a solo match](https://nearbycoder.github.io/otter-rush/play/). Hold E to dive and follow the yellow marker on the surface. Release E under the ball to send it up and away. Stay under long enough and you'll get a brief chance to dash again as you come up, even if your last dash is still recharging.

<figure>
  <img src="/images/games/otter-rush-dive.webp" alt="An otter swims down through a trail of bubbles. The ball marker shines through the rippling surface above." width="1440" height="810" loading="lazy" />
  <figcaption>Below the play. The ball is still visible from here.</figcaption>
</figure>

Swim with WASD or the arrows, dash with Shift, jump with Space and block with Q. Swim straight into the curved wall away from the goals and keep going. You can ride all the way across the top of the dome.

## One pool, four cameras

Tide and Coral play to five goals or two minutes, whichever comes first. A tie goes to sudden death. In Local Play, press A on each controller to join, then Start. With two people, press Y in the lobby to switch between playing together and playing against each other. Bots fill the open spots.

<div class="project-media-gallery">
  <figure><img src="/images/games/otter-rush-lobby.webp" alt="The local lobby shows two ready players, two bots and a large otter in goggles beside the team list." width="1200" height="675" loading="lazy" /><figcaption>Choose Calm, Sport or Pro for the bots.</figcaption></figure>
  <figure><img src="/images/games/otter-rush-split.webp" alt="Four views of the same match. One player has a bird’s-eye view, two are at water level and the fourth is underwater." width="1200" height="675" loading="lazy" /><figcaption>Each player can change cameras independently.</figcaption></figure>
</div>

If someone loses a controller, the clock stops. Pair a replacement or hand that position to a bot. Everybody keeps the score.

<figure>
  <img src="/images/games/otter-rush-touch.webp" alt="An otter jumps up to meet the ball. A thumbstick sits on the left and Block, Dive, Dash and Jump are on the right." width="1440" height="810" loading="lazy" />
  <figcaption>The solo touch layout. Turn the phone sideways for more room.</figcaption>
</figure>

## Two ways to draw the same match

The C++ simulation advances 120 times a second. The [Unreal project](https://github.com/nearbycoder/otter-rush/tree/main/Source/OtterRush) and the [web player](https://github.com/nearbycoder/otter-rush/tree/main/Web) share the rules and the chase camera. In a browser that C++ runs as WebAssembly. Three.js draws the Blender models and fills the stands with copies of twelve spectators.

The [0.6 test report](https://github.com/nearbycoder/otter-rush/blob/main/Tests/QualityPass-0.6.md) looks at one of the more expensive things four people can do with the same screen. Everybody dives at once.

The [offline desktop preview](https://github.com/nearbycoder/otter-rush/releases/tag/v0.6.0) packages the browser game and all eight songs in Electron. There are builds for Windows, Mac and Debian or Ubuntu. The Windows preview is unsigned and the Mac preview isn't notarized. The pictures and trailer come from the project's gallery.
