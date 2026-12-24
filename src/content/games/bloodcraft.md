---
title: "Bloodcraft"
summary: "A block sandbox in a world that's alive. Dig, build, farm and fight under a red sky, alone or with friends, and change the game while you're playing it."
role: "Creator"
genre: "Block-building sandbox"
platforms: ["Web", "Windows", "macOS", "Linux", "Android"]
engine: "Custom OpenGL"
createdAt: "2026-12-23T04:52:42Z"
year: "2026"
stack: ["Blood", "OpenGL", "SDL3", "GLSL", "C", "MCP", "WebAssembly", "WebGL2"]
link: "https://bloodcraft.app/play/"
website: "https://bloodcraft.app"
download: "https://github.com/nearbycoder/bloodcraft/releases/latest"
githubLink: "https://github.com/nearbycoder/bloodcraft"
featured: false
accent: "rose"
draft: false
image: "/images/games/bloodcraft.webp"
imageAlt: "Five blocky friends build a house of pale planks on a magenta moor. One waves from the top of a tall red chimney, and block trees with pink leaves stand behind."
imageCaption: "Somebody's supervising."
demoVideos:
  - src: "/videos/games/bloodcraft-lighthouse.mp4"
    title: "One sentence, one lighthouse"
    caption: "A companion was asked for a lighthouse and built it in 182 commands. The film plays the same commands back faster, and by night. No sound."
    poster: "/images/games/bloodcraft-moth.webp"
    original: "https://bloodcraft.app"
---

The moss is red, the trees are red and the ground is more or less alive. You've got nothing, and it gets cold at night.

**Bloodcraft** is a sandbox made of blocks. You punch a tree until the ribwood comes loose, and it goes from there.

## Your first day

Ribwood makes planks. Planks make splinters. Splinters make a pick, and the pick gets you down to bonestone. You want coal and a light before dusk, because light keeps you warm and keeps most of the creatures away. If you die, your things wait under a little cairn where you fell.

After that it's up to you. There are 38 crops to grow, 51 kinds of creature to meet, and railways, machines and buried halls. You can dress as a moth, strap on a sail and glide.

<div class="project-media-gallery">
  <figure><img src="/images/games/bloodcraft-farm.webp" alt="Woolly animals, striped antelope and a big blue long-nosed creature graze around two blocky farmers, between fields of sunflowers and a plank barn." width="1280" height="547" loading="lazy" /><figcaption>Some of them you can feed, name and ride.</figcaption></figure>
  <figure><img src="/images/games/bloodcraft-fight.webp" alt="Two players stand under a towering creature on long white bone legs as red cracks spread across the moor." width="1280" height="720" loading="lazy" /><figcaption>Some of them have the same idea about you.</figcaption></figure>
</div>

<div class="project-media-gallery">
  <figure><img src="/images/games/bloodcraft-moth.webp" alt="A player glides on wide orange wings over a dark moor at night, with two more pairs of wings below and a leaning tower on the horizon." width="1280" height="720" loading="lazy" /><figcaption>A moth, with a sail.</figcaption></figure>
  <figure><img src="/images/games/bloodcraft-home.webp" alt="A cutaway of a lit room dug into rock, with a loft bed, a table on a blue rug, flowers on a shelf, a stove and three people." width="1200" height="726" loading="lazy" /><figcaption>Any hole in the rock will do.</figcaption></figure>
</div>

## Bring friends

Play over your own network, or send somebody an invite code. They paste it in and they're standing next to you, with no account and no fiddling with the router. What you send each other is encrypted.

You can also build a gate out of bone. Step in and you come out across the world, in the realm below, or on somebody else's server. When the far side is ready, you can see it through the ring.

<figure>
  <img src="/images/games/bloodcraft-gate.webp" alt="A blocky player stands by a tall ring of bone and red blocks with a heart at the top. Through it is a dark blue forest with glowing plants." width="1280" height="720" loading="lazy" />
  <figcaption>It's night over there.</figcaption>
</figure>

## Change it while you're standing in it

A plugin is one file. [Save it while you're playing](https://github.com/nearbycoder/bloodcraft/blob/main/docs/PLUGINS.md) and it's live within a second, for everybody in your world. It can add blocks, creatures, machines or rules. You need the Blood compiler for that, and there isn't an official one for Windows yet.

The careful part is what happens when you get it wrong. A plugin that won't build never goes in, so [the old version keeps running](https://github.com/nearbycoder/bloodcraft/blob/main/game/plugins.blood#L1-L2). One that builds and then falls over is covered too. Each new version is [on trial for one second](https://github.com/nearbycoder/bloodcraft/blob/main/game/plugins.blood#L221-L244) while the last good one waits, still loaded. If the new one stops, the old one takes over again and tells you why.

If you'd rather ask, press **C** and tell a companion what you want. It's an AI agent with a body, so it flies over and builds it in front of you. That needs a coding agent on your own computer, with your own account and at your own cost. The rest of the game doesn't.

You can change how it all looks as well.

<div class="project-media-gallery">
  <figure><img src="/images/games/bloodcraft-ink.webp" alt="A blocky lighthouse and forest drawn in fine black ink lines with faint color." width="960" height="600" loading="lazy" /><figcaption>Ink.</figcaption></figure>
  <figure><img src="/images/games/bloodcraft-watercolor.webp" alt="The same lighthouse and forest as a soft watercolor painting with ragged paper edges." width="960" height="600" loading="lazy" /><figcaption>Watercolor.</figcaption></figure>
  <figure><img src="/images/games/bloodcraft-neon.webp" alt="The same lighthouse and forest as glowing blue and pink outlines on a purple night." width="960" height="600" loading="lazy" /><figcaption>Neon.</figcaption></figure>
</div>

## Get it

You can [play it in your browser](https://bloodcraft.app/play/) with nothing to install. It's the same game for one player, so there are no friends, plugins, companions or texture packs in there. It's an early version. It's been tried in Chrome and Firefox on one strong computer, and not in Safari or on a real phone yet.

Your worlds stay in that browser, and clearing the site's data takes them with it. You can save one as a file, and the downloaded game will open it.

The rest is in the [downloads](https://github.com/nearbycoder/bloodcraft/releases/latest), which cover Windows, Macs with Apple chips on macOS 15 or newer, Linux on Intel, AMD or ARM, and Android 9 or newer. Now for the honest part. The Windows version has been tried on one ordinary PC, by a script, and the Mac one has barely been played. The Windows one isn't signed either, so Windows will be suspicious of it. The Android one has been on emulators and one real handheld, and it can't use invite codes, build plugins or run a companion. It's young, and [here's what I know is wrong](https://github.com/nearbycoder/bloodcraft/blob/main/docs/ISSUES.md).

It's written in [Blood](https://blood-lang.org/), a programming language somebody else made. If you've played *Minecraft* you'll know your way around, and you can bring a Java texture pack if you have the right to use it. Bloodcraft is its own game, with its own world, creatures, art and sounds, and has no connection to Mojang or Microsoft.
