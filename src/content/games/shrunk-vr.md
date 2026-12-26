---
title: "Shrunk VR"
summary: "You're six millimeters tall and your own backyard is a jungle. Get home with a paper clip, a leaf and a ladybug called Pipkin."
role: "Creator"
genre: "Miniature adventure"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T20:13:57Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebXR", "WebGL2", "JavaScript", "Node.js", "GitHub Pages"]
link: "https://nearbycoder.github.io/shrunk-vr/play/"
website: "https://nearbycoder.github.io/shrunk-vr/"
githubLink: "https://github.com/nearbycoder/shrunk-vr"
featured: false
accent: "lime"
draft: false
image: "/images/games/shrunk-vr-dewdrop-wilds.webp"
imageAlt: "A huge friendly ladybug stands on a garden path beside a paper clip as long as it is. Tall grass and orange flowers rise behind it, a butterfly sits on a petal and a red sprinkler sprays water."
imageCaption: "Pipkin. The paper clip is for scale."
listen:
  src: "/audio/games/shrunk-vr-1340b4d0dd.mp3"
  caption: "Pip spots the lens on the far side of the river. The sprinkler wheel ratchets around, a latch clicks and the leaf is ready to go."
  transcript: "Pip here. Our lens is across the river. That’s it! The leaf ferry’s ready."
---

You were testing a garden camera when a machine in the garage flashed red. Now a daisy is blocking out the sun, and your backpack is talking to you.

**Shrunk VR** is an adventure about getting back to your normal size. You're six millimeters tall. It's your own house, and it's enormous.

## Out in the yard

[Get small](https://nearbycoder.github.io/shrunk-vr/play/). The voice is Pip, who used to be your workbench timer. The machine that shrank you is in pieces, and the first piece is on the other side of a river. The river is what the sprinkler left behind.

So you find the sprinkler, which is the size of a building, and turn the wheel until the water hits a paddle. That gets the ferry going. The ferry is a leaf.

<figure>
  <img src="/images/games/shrunk-vr-sprinkler-vr.webp" alt="The view through an emulated headset. Two leather-gloved hands grip a huge red wheel with a white marker on its rim, with a green leaf boat on a stream behind it." width="1280" height="720" loading="lazy" />
  <figcaption>It's a garden sprinkler. You'll want both hands.</figcaption>
</figure>

If you don't fancy the leaf, make a raft. Everything you find on the ground is useful at this size. A paper clip and some string is a grappling hook. Two bottle caps, a rubber band and a microchip is a car. You can put up a bridge made of pencils, or a small town.

There are 14 kinds of creature, and most of them will put up with you. Give Pipkin a seed and she'll let you ride her over the water. The cat's called Biscuit, and she's the size of a weather system.

## Someone's been living in the walls

There are six rooms on the way home, from the backyard to the garage, and six more hidden off to the side. The kitchen tap is a waterfall. The sofa is a mountain range. Inside the wall there's a whole town with its lights on, and it seems they've been borrowing your electricity.

<div class="project-media-gallery">
  <figure><img src="/images/games/shrunk-vr-ticket-town.webp" alt="A brown mouse stands beside the brass funnel of a small red train at night, in a street of painted dollhouses with yellow windows and strings of lights." width="1280" height="720" loading="lazy" /><figcaption>The post train. That's Thimble.</figcaption></figure>
  <figure><img src="/images/games/shrunk-vr-frostline.webp" alt="A giant strawberry frozen in blue ice. In front of it a sealed letter stands on a small table next to a glowing round receiver with a thin beam of light running into it." width="1280" height="720" loading="lazy" /><figcaption>The freezer. Somebody's left a letter.</figcaption></figure>
</div>

Each hidden room has a letter in it from an engineer called Nix. Read one and a mail hatch opens, which is a shortcut back. Read all of them and you'll start to feel differently about the machine. At the end you get to choose who it's for.

There are 11 modes. If you don't want a story, you can photograph bugs, build a town, survive a night outside, or just pick a room and ride a beetle around it.

## Nothing got bigger

There's a dial that changes your size, and it unlocks as you go. You can get down to 1.3 millimeters, and by the end you're back up to a normal person, who can look down at the whole yard.

The obvious way to do that is to make the world bigger or smaller around you. But then every bridge you've built has to be moved and resized, and saved that way, and sooner or later one of them's in the river.

So [the world never changes](https://github.com/nearbycoder/shrunk-vr/blob/3cf7985/game/game.blood#L1-L2). Everything is measured by the ant, and only you change. When you're back to full height, as far as the game's concerned, [your eyes are 427 meters off the ground](https://github.com/nearbycoder/shrunk-vr/blob/3cf7985/game/game.blood#L27-L30).

The other thing I like is in the freezer. There's a lamp, some mirrors, and a strawberry that needs thawing. There's no list of right answers for the mirrors. The game [follows the light](https://github.com/nearbycoder/shrunk-vr/blob/3cf7985/game/optics.blood#L1-L4) from the lamp, bounces it off whatever it hits, and sees where it ends up. Even while you're still turning one, the beam swings around the room.

## Come outside

[Play it in your browser](https://nearbycoder.github.io/shrunk-vr/play/) on a computer or a phone. You need WebGL 2, and it's saved on your device.

In a headset, you grab the wheel and turn it, and climb by pulling yourself up. You put things away by dropping them over your shoulder. If moving around makes you queasy, there's a mode that only blinks you from place to place. There's also a tabletop one that puts the whole garden on your desk, so for once you're the big one.

That's all been tested on emulated headsets, for Quest 3 and Android XR. I haven't had it on a real one, so I don't know how it feels to look up at the cat.

Pip has seven spoken lines, with captions. Pip's voice, the music, the sound effects and the painted illustrations were made with AI tools. Voice, music and effects each have their own switch. The code is [on GitHub](https://github.com/nearbycoder/shrunk-vr) under the MIT license, and it's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr).

Watch where you step.
