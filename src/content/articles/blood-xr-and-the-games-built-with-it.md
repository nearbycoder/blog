---
title: "Blood XR: a web VR engine and the games built on it"
description: "What Blood XR is, how it compiles Blood worlds to zero-import WebAssembly for headsets and browsers, and all 25 games I built with it."
date: "2026-12-26"
tags: ["blood-xr", "blood", "webxr", "webassembly", "games", "vr", "ai", "agents"]
readTime: "18 min read"
featured: true
accent: "red"
draft: false
---

Getting somebody to try something in VR usually starts with an app store, an account, a multi-gigabyte download, and a permissions dialog. By the time the headset finishes updating, nobody remembers why they cared.

I wanted VR and AR to start with a link.

That is what [Blood XR](https://bloodxr.com/) is. It is an open-source engine for 3D, VR, and AR worlds that run directly in the browser on Meta Quest and Android XR headsets — and degrade cleanly to a mouse, keyboard, or touchscreen when you do not have a headset on. Every world is written once in [Blood](https://blood-lang.org/) (a new systems programming language made by other people; only the XR engine is mine) and compiles down to a single WebAssembly file.

An engine by itself is a hard thing to get excited about, so I did not stop at the engine. Alongside [bloodxr.com](https://bloodxr.com/), I built **25 playable games** with it: **12 standalone full games** with their own repositories and sites, and **13 smaller games** built right into the Blood XR showcase (plus seven interactive non-game worlds to wander around in).

This post covers what Blood XR is, how the engine is put together under the hood, and every game I have built with it so far.

![The Atrium hall in Blood XR, with dark red marble, gold arches, a glowing tree reflected in a long pool, and shelves of worlds along the walls.](/images/projects/blood-xr-atrium-2.webp)

_The Atrium on bloodxr.com: a walk-in lobby where every built-in world sits as a miniature model on a shelf._

## What Blood XR is

At its simplest, Blood XR turns a `.blood` program into a self-contained `.wasm` file you drop onto any static web page with one custom element:

```html
<blood-xr src="dist/hello.wasm"></blood-xr>
<script type="module" src="host/element.js"></script>
```

There is no bundler, no runtime npm dependency tree, and no separate desktop vs. headset codebase. The smallest published world on the site (`hello`) is **182 KB raw, or 74 KB compressed**. Open it on a Quest 3 and you get an **Enter VR** button (and **Use my room** for passthrough AR worlds). Open the exact same link on a laptop or a phone and you can play right away with a mouse or a finger.

A few design goals shaped everything:

- **One input model across devices.** A controller trigger, a bare-hand pinch, a gaze-and-pinch, a mouse click, and a fingertip tap all arrive in game code as the same intent. You write the interaction once.
- **Built for real headset constraints.** It targets Meta Quest 3, Quest 2 (the GPU floor to tune for), Samsung Galaxy XR, and clear-lens Android XR glasses like XREAL Aura, with best-effort support for the original Quest. Everything is feature-detected at runtime rather than guessed from a user-agent string.
- **Edit while standing inside the world.** During development, saving a `.blood` file rebuilds and hot-swaps the WebAssembly module between two frames without reloading the page or moving your head. You can also connect your own coding agent over MCP and change the world by talking and pointing while you wear the headset.
- **Honest about where it is.** Blood XR is early and MIT-licensed at [github.com/nearbycoder/blood-xr](https://github.com/nearbycoder/blood-xr). Nearly all testing so far has been in desktop Chrome (flat pages and an emulated headset for the VR and AR paths). Testing on a real Quest 3 has only just begun, and I have not published real headset frame rates yet.

## How Blood XR was built

I first ran into [Blood](https://blood-lang.org/) earlier in December while comparing CLI benchmarks — the detour that also led me to [write my own language, Oil](/articles/writing-oil-crude-slick-and-pomodora/). Coming back to Blood for a 3D engine made sense because it compiles cleanly to tight WebAssembly via Clang and `wasm-ld` (Blood XR is pinned to Blood `0.0.24`), supports explicit SIMD, and has no garbage collector waiting to ambush you mid-frame.

![Architecture diagram of Blood XR showing a Blood world and engine packages compiling into a zero-import WebAssembly file that talks to a JavaScript WebXR host or a planned native OpenXR host across a flat shared-memory ABI.](/images/articles/blood-xr-architecture.svg)

_The whole engine sits behind one flat shared-memory contract so a world never knows whether it is running in Chrome or a future native OpenXR app._

### 1. A zero-import Wasm module that never knows what a browser is

The most important architectural decision is in [`engine/abi/abi.blood`](https://github.com/nearbycoder/blood-xr/blob/main/engine/abi/abi.blood) (from which `host/abi.js` is generated automatically).

A compiled Blood XR world **imports nothing**. It cannot call the DOM, WebXR, WebGL, or Web Audio. Instead, the host owns a handful of flat buffers inside the Wasm module's linear memory:

1. Each frame, the host writes head poses, eye projections, controller/hand joints, and unified input intents into `input`.
2. The host calls `bxr_frame`.
3. Blood simulates the world, runs frustum culling, and writes `out`, `inst`, `draws`, `events`, and `env` straight back into shared memory.

The instance buffer (`inst`) is written in the **exact binary layout the graphics chip expects**, so the host hands it straight to the GPU without copying or repackaging per-object data in JavaScript. Because the contract never mentions a browser, the exact same world code can later run under a native OpenXR + Vulkan + AAudio host — Blood already targets `android-arm64`, which both Quest and Android XR run.

### 2. Twenty-one focused engine packages

Everything a world needs lives as composable Blood packages under `engine/`:

| Layer | Packages | What they handle |
| --- | --- | --- |
| Core & contract | `abi`, `world`, `geo` | Shared-memory ABI, entities, materials, frustum culling, procedural meshes, mesh queries |
| Input & presence | `input`, `interact`, `menu` | Unified intent, locomotion, grabbing/throwing, articulated VR hands, universal headset overlay menu |
| Simulation | `phys`, `fluid`, `solid`, `anim` | Rigid bodies, particle liquids with skins, dynamic physics for live-added objects, tweens, springs, flocks, walking legs |
| Game kits | `play`, `arms`, `bricks`, `workshop`, `model`, `ui` | Hit-stop, sparks, pauses, dual guns, snapping/destructible bricks, breakable props, JSON procedural models, 3D panels |
| Live & testing | `live`, `sculpt`, `browse`, `stage` | In-world agent edits and undo, voxel sculpting, in-world browser panel, deterministic simulated headsets for tests |

Here is the entire per-frame `update` loop from `demos/hello/game.blood`, which spins a ring of cubes you can swat with either hand or point and shoot from a mouse:

```text
pub fn update(mut g: Game, mut w: bxr.World, f: bxr.input.Frame) {
    g.turned += f.dt * g.spin
    g.turn(mut w, f.dt)
    g.tracker.update(f)
    for a in bxr.interact.actors(g.tracker, f) {
        if a.active && f.mode != bxr.abi.MODE_FLAT { g.touch(mut w, a) }
        if a.active && a.select.down { g.point(mut w, a) }
    }
    for bits in mut g.bits { bits.step(mut w, f.dt) }
}
```

`bxr.interact.actors(g.tracker, f)` is where device differences disappear: whether you are waving bare tracked fingers, holding Quest Touch controllers, clicking a mouse, or tapping glass, the loop stays identical.

### 3. The rules for speed

At 90 Hz, a headset gives you **11.1 ms** per frame for everything (13.9 ms at 72 Hz), and the browser takes its cut first. A garbage-collection pause on a flat screen is a hitch; in a headset it goes straight to your stomach.

So Blood XR enforces a strict set of frame rules:

- **Zero heap allocations in a warm frame**, in both Blood and JavaScript. Blood unit tests assert this directly with `std.perf.heap_allocs()`. On the JS side, hot paths avoid closures, spreads, array literals, and `for...of`. Pools are pre-allocated during `setup` with `World.spawn_hidden`.
- **One instanced draw per mesh and material**, sorted so a frame is a single pass. `World.join` merges static multi-material pieces into one mesh, and `World.set_far` swaps distant geometry for coarser `Mesh.coarse` versions.
- **Both eyes in one pass.** WebGL2 is the default renderer specifically because it supports WebXR multiview; WebGPU is available as an opt-in while WebXR multiview catches up.
- **Forward shading straight to the headset swapchain.** No intermediate screen-space post-processing targets that would throw away MSAA and foveated rendering. Materials like `STONE`, `WATER`, `WORN`, and `FINE` use baked room pictures and a single tiling noise texture (`host/noise.js`) instead of shimmering procedural sines, and textures tagged `#colour`, `#shape`, or `#plain` transcode on-device to ASTC or BC7 with mipmaps.
- **Additive optics awareness.** On clear-lens displays like XREAL Aura (`IN_BLEND == BLEND_ADDITIVE`), black is transparent and contact shadows do not work — worlds read the blend mode and switch to light text, edge lighting, and open outlines.

In [`demos/bench-world/bench.mjs`](https://github.com/nearbycoder/blood-xr/blob/main/demos/bench-world/bench.mjs), moving **50,000 objects**, deciding which ones are in view, and writing GPU-ready instance buffers takes **0.22 ms** per frame (and **0.04 ms** for 10,000) in Node on an Apple M5 Max. Drawing them comes on top, and laptop numbers are only for comparing builds against each other — real headset measurements come next.

### 4. Seamless travel, an overlay menu, and zero-freeze boot

A headset browser replaces any page that stops sending frames with its own waiting room. To keep travel between worlds smooth inside a headset, `host/start.js` instantiates each new Wasm module inside a Web Worker, runs `bxr_boot` off the main thread, and copies its linear memory over in 1 MB chunks. Because a world imports nothing and keeps all state inside linear memory, the main thread drops those chunks into a fresh instance and picks right up without dropping frames. Worlds can also hint where you are about to go with `w.expect("../heart/")` so the next world is already compiled and warm before you click.

Every headset session also gets a universal menu (`engine/menu`) running as its own tiny Wasm instance beside the active world and drawn in the nearest 2% of depth so no wall can clip it. Open it with the left controller menu button, by turning your left wrist toward your face and tapping the drop of blood that appears, or by holding the left stick. While it is open, the active world receives `dt == 0` so nothing sneaks up on you.

### 5. Hot reload and AI agents inside the headset

Starting a new world takes two commands and hands you a playable fairground stall out of the box:

```sh
node tools/new.mjs my-game
node tools/dev.mjs my-game --wifi
```

![The default fairground stall template in Blood XR, with a red and white awning and a ball flying toward a pyramid of colored blocks.](/images/projects/blood-xr-stall-2.webp)

_The `game` template you get from `node tools/new.mjs`._

From there, editing `game.blood` and hitting save rebuilds and hot-swaps the running Wasm between two frames (about **0.63 to 0.78 seconds** for `hello` on an M5 Max). Your position and state stay intact, and if your edit does not compile, the last working version keeps running.

Even better, you can bring your own coding agent into the headset over the Model Context Protocol:

```sh
node tools/live/serve.mjs --wifi --agent codex
```

Blood XR supports Codex, Claude Code, OpenCode, Pi, Gemini through Antigravity, Cursor, and Grok — each running as your own local app on your own account, with zero API keys stored in the engine. Hold **Y** on the left controller, point at an object, and say *"Make this one bigger"* for an instant live edit, or *"When I let go, it should fall"* to have the agent edit the `.blood` source, rebuild, and hot-swap it while you watch. When you publish (`node tools/live/publish.mjs <id>`), `//+live` and `//+agent` guards strip all of the live-editing and MCP tooling back out so visitors only download the tiny game file.

### 6. Lessons learned building an engine in Blood

Working at this scale in Blood `0.0.24` turned up a handful of low-level lessons that now live in [`AGENTS.md`](https://github.com/nearbycoder/blood-xr/blob/main/AGENTS.md):

- **No global state.** Every experience stores its state inside a `std.hot` box referenced by a 64-bit generational handle.
- **Explicit SIMD and parameter passing matter.** `Vec3` math does not auto-vectorize on its own, so hot culling loops use `simd<f32, 4>`. Passing slice arrays directly as function parameters instead of reading them through a struct sped culling up by 10%, and copying small lent arrays into locals before writing other slices recovered another 25% after the `0.0.24` upgrade.
- **Watch Wasm code size like a hawk.** `sort_unstable` on `u64` adds ~30 KB, `str.split` adds ~13 KB, and aggressive inlining of small helpers with `sin_cos` can bloat a build by 20 KB at a time. Putting `@inline(never)` on hot helpers and replacing repeated calls with a table shaved **110 KB** off the Atrium alone.

---

## Showcase: the 12 standalone games

Once the engine was standing on its own two feet, I stress-tested it by building twelve full standalone games — each in its own GitHub repository, published to GitHub Pages, with its own mechanics, modes, audio, and progression. All twelve are free, open source under the MIT license, and playable right now in a desktop browser, on a phone, or in a WebXR headset.

### 1. Forklift Uncertified

![A yellow forklift carries a tall blue and gold vase on a pallet, tipped back toward the mast, in front of a sign reading 0 days without incident.](/images/games/forklift-uncertified-glassware.webp)

Your first day at the warehouse, nobody asks for your certification, and your first assignment is a vase insured for $2.7 million. There are **24 warehouses** (including an icy freezer, half-gravity bays, a wedding cake behind a closing gate, and a dinosaur skeleton), **13 forklifts** (one with rockets bolted to the back), and **13 shift modes** from Career to Destruction to Forklift Olympics.

Instead of snapping pallets onto the forks so they can never fall, each pallet is built from four real colliders with physical gaps for the forks, and all **288 loads** hide an invisible off-center half-weight mass inside so tall cargo genuinely leans when you take a corner too fast. In VR there are no floating menus: you turn the key, pull the mast levers, drop job tickets into the time clock, and pull a red cord from the roof when you need a replacement vase.

[Play Forklift Uncertified](https://nearbycoder.github.io/forklift-uncertified/play.html) · [Full write-up](/games/forklift-uncertified/) · [Source code](https://github.com/nearbycoder/forklift-uncertified)

### 2. Vital Error

![An alien patient with gray-blue skin and a round metal socket in its forehead looks at a scalpel held in a teal glove, with a ringed planet outside the operating room window.](/images/games/surgeon-vr.webp)

A comedy surgery game for adults where you start as an unpaid intern at St. Mercy's extracting a rubber duck from a patient named Bert and work your way through **40 patients** — including robots, zombies, aliens with three hearts, and a jammed office printer — using **15 instruments** (one of which is a plunger) across **12 modes**.

The neat technical detail is the gore slider: in a simulation where randomness drives both complications and blood splatter, turning the blood down could accidentally alter the RNG stream for the rest of the round. So Vital Error gives blood splatter and burst arteries their own isolated random-number generators. You can turn the mess completely off and still play the exact same daily challenge as everyone else.

[Play Vital Error](https://nearbycoder.github.io/surgeon-vr/play.html) · [Full write-up](/games/surgeon-vr/) · [Source code](https://github.com/nearbycoder/surgeon-vr)

### 3. Shrunk VR

![A huge friendly ladybug stands on a garden path beside a paper clip as long as it is, with tall grass, orange flowers, a butterfly, and a red sprinkler behind it.](/images/games/shrunk-vr-dewdrop-wilds.webp)

A garage machine flashes red and leaves you six millimeters tall in your own backyard. You turn a building-sized garden sprinkler wheel to launch a leaf ferry, craft paperclip grappling hooks and bottle-cap cars, befriend a ladybug named Pipkin, and explore **six main rooms and six hidden ones** (including a tiny town inside your walls borrowing your electricity) across **11 modes**.

As you unlock your size dial — from 1.3 millimeters all the way back to full human height — the game never scales the world around you (which would drift every bridge and contraption you built). Everything stays permanently measured at ant scale, and only your camera scales; by the time you are full size again, your eyes are 427 meters above the yard. In the freezer puzzle, the mirror beam uses real ray-bouncing optics that swing live across the room as you rotate each mirror.

[Play Shrunk VR](https://nearbycoder.github.io/shrunk-vr/play/) · [Full write-up](/games/shrunk-vr/) · [Source code](https://github.com/nearbycoder/shrunk-vr)

### 4. IT Department From Hell

![A copier burns on an office desk at night while a bald office worker holds his head behind a partition next to buttons for Desk, PC, Cables, Rack, and Printer.](/images/games/it-department-from-hell-overtime.webp)

You are the entire basement IT team for 1,402 Hellcorp employees, backed up only by a propeller-hat rubber duck named Bill. Between **50 breakable faults**, **250 ticket stories**, Reply-All envelope swarms you physically swat out of the air, copier fires, and **15 modes** (including *Friday Deployment* and *Printer Exorcist*), you can fix tickets properly or ship terrible workarounds.

Under the hood, the PCs and networks are actually simulated rather than hardcoded to a single ticket answer. Powering on a PC checks every installed part for missing cables, socket compatibility, power-supply wattage, and cooling capacity, and the network diagnoses bottom-up from power and link to IP, DNS, and application layer.

[Play IT Department From Hell](https://nearbycoder.github.io/it-department-from-hell/play.html) · [Full write-up](/games/it-department-from-hell/) · [Source code](https://github.com/nearbycoder/it-department-from-hell)

### 5. Veinshot

![A violet gothic hall with two tilted blue mirrors and a thin aiming line banking off the left mirror into a shielded blue target.](/images/games/veinshot-mirrors.webp)

A seated gothic puzzle shooter across **36 rooms**, **six districts**, **six Keepers**, and **eight guns**. Nothing moves until you take your first shot, so you study each chamber — bells to ring in order, counterweights to drop, explosive casks, prisms that split shots, and mirrors angled behind shielded targets — then clear it in six rounds. In VR you pick charges out of a bowl on the rail in front of you and load the revolver by hand.

Mirrors use true optical reflection rather than auto-aiming magnets, and the aiming guide computes the virtual image folded behind the glass from wherever your hand currently is. Better yet, a deterministic test bot sits in the exact same chair and plays through all 36 rooms (and all 108 stars) using only unobstructed sightlines, proving no art change ever quietly blocked a solution.

[Play Veinshot](https://nearbycoder.github.io/veinshot/play/) · [Full write-up](/games/veinshot/) · [Source code](https://github.com/nearbycoder/veinshot)

### 6. Hold My Beer

![Two gloved hands hold up two glasses of beer at the end of the universe beside a grinning hooded skeleton raising a mug and a waving robot.](/images/games/hold-my-beer-last-call.webp)

You have one job: keep the drink in the glass across **52 escalating disasters** — a pub full of flying pretzels and tomatoes, a mechanical bull, a quiet submarine, a volcano that forces you to juggle a scalding mug between hands, a UFO farm, and last call at the end of the universe — with **13 modes**, **24 drinks**, and **24 glasses** (including a thimble).

Instead of simulating thousands of expensive fluid particles, the liquid is modeled as a damped spring surface whose slosh frequency depends on the vessel shape (a champagne flute oscillates faster than a bucket), combined with a real engineering weir-overflow formula when liquid tops the rim and foam that clings to the glass as it settles. Three shaky bots and a do-nothing bot run all 52 stages in automated tests to keep difficulty honest.

[Play Hold My Beer](https://nearbycoder.github.io/hold-my-beer/?play) · [Full write-up](/games/hold-my-beer/) · [Source code](https://github.com/nearbycoder/hold-my-beer)

### 7. Be Kind, Rewind

![A smiling customer at a 1998 video store counter while a gloved hand holds up a green VHS case called My Dad Is a Robot and the register reads $2.99.](/images/games/rewind-vr-first-try.webp)

A rainy Friday night in 1998 behind the counter of a neighborhood video store stocked with **384 fictional movies and games** (complete with covers, casts, staff picks, and vague half-remembered clues from customers). Across **11 modes** — including a 1998-to-2012 Career where DVDs and mail-order arrive, *Analog Nightmare*, and four playable in-store arcade cabinets — you also track **12 regulars** with multi-visit stories, including Denny, who bypasses the random rewind roll so his returns always come back unrewound and broken until you learn why.

In a headset there are no floating menus: you open returned VHS cases with both hands, inspect the tape, clean dirt with a swab, unjam reels with a pencil, drop the tape into the rewinder, and ring the closing bell.

[Play Be Kind, Rewind](https://nearbycoder.github.io/rewind-vr/play.html) · [Full write-up](/games/rewind-vr/) · [Source code](https://github.com/nearbycoder/rewind-vr)

### 8. Blood Hunt

![Four ducks fly over a bright lake with a red barn and windmill behind it while a shotgun aims from a wooden dock beside a fox in flying goggles.](/images/games/blood-hunt-harvest.webp)

An arcade duck shooter spanning **18 lakes**, **108 hunts**, **12 guns** with 144 upgrades, **three legendary bosses** (Cinderwing, Sun King, and Moon Reaver), and a dockside fox who rates your aim and earns hats up to a crown at 324 stars. In VR, every gun has its own physical reload — drop shells in a break-action breech, feed a pump gun from underneath, or shake and dip the stranger weapons.

An automated seated-play test holds a simulated player's head still and three-stars all 108 hunts with both hands, failing the build if any shot requires aiming more than 42 degrees off center. Crossing ducks even gently separate in altitude so a near bird never hides a far one.

[Play Blood Hunt](https://nearbycoder.github.io/blood-hunt/) · [Full write-up](/games/blood-hunt/) · [Source code](https://github.com/nearbycoder/blood-hunt)

### 9. Bloodmart

![Behind a convenience store counter at night, a gloved hand points a red barcode scanner at a soda can while three customers wait in line.](/images/games/bloodmart-night-checkout.webp)

The late shift at a convenience store with **360 fictional products**, **24 regulars**, **12 stores** to expand into, **13 modes** (including *Retail Horror* where the freezer knocks from the inside), and a raccoon named Deputy Crumbs who sits on the till demanding chips.

Every customer speaks with procedural syllable mumbling derived from a persistent pitch for their character and height, layered with rising or falling intonation so you can hear whether a checkout is going well without reading the speech bubble. And instead of a brittle tutorial checklist, the in-store coach inspects the live state of the shop — if you spill something, it points straight at the mop.

[Play Bloodmart](https://nearbycoder.github.io/bloodmart/play.html) · [Full write-up](/games/bloodmart/) · [Source code](https://github.com/nearbycoder/bloodmart)

### 10. Mechanic VR

![A red muscle car with its hood open and headlights glowing sits in a dark garage lined with red tool drawers under a Mechanic VR sign.](/images/games/mechanic-vr-raven-open.webp)

You start with $850, a lift, and a 1971 Morrow Raven 440 whose headlights dim when the starter clicks. Across **18 fictional vehicles** (from a 1956 farm truck and motorcycles to an electric grand tourer) and **eight modes** (Career, Restoration, Junkyard, Sandbox, and road tests where you race a ghost of the car *before* you fixed it), you diagnose faults, pull exploded views apart in mid-air, turn torque wrenches until they click at spec, and verify repairs on the dyno.

Electrical diagnostics run on an actual resistive circuit model behind the multimeter — battery, fuse, harness, and load each have real resistance, so a tired battery genuinely reads 10.38 V and sags under starter load, while an open wire drops current to zero until you probe past the break.

[Play Mechanic VR](https://nearbycoder.github.io/mechanic-vr/play.html?mode=0) · [Full write-up](/games/mechanic-vr/) · [Source code](https://github.com/nearbycoder/mechanic-vr)

### 11. Velour Hair Studio

![A salon client with long auburn waves fading to peach at the tips and a pearl headband sits in front of brass lights and shelves of salon bottles.](/images/games/stylist-vr-amina-after.webp)

A hair salon with **28 fictional clients**, **24 tools** (brushes, shears, clippers, dye palettes, curling irons that can actually burn hair if left on too long), and **10 modes** from Career to Bridal Studio and ASMR.

Every head runs **384 guide hairs** (plus up to 136 beard guides), each simulated as a 17-point chain. To stop hair from stretching like rubber when you grab a lock with one VR hand and cut it with the other, the grip solver relaxes link lengths back and forth from hand to scalp and scalp to tip three times per step so pulled hair rolls naturally around the head instead of elongating.

[Play Velour Hair Studio](https://nearbycoder.github.io/stylist-vr/play.html) · [Full write-up](/games/stylist-vr/) · [Source code](https://github.com/nearbycoder/stylist-vr)

### 12. Interior Designer VR

![A renovated living room with dark teal paneled walls, a white sofa with rust cushions, a patterned red rug, and a citrus tree by a sunlit window.](/images/games/interior-designer-vr-willow-after.webp)

Strip, paint, knock down walls, and furnish **19 properties** — from a Lake Como villa and a Kyoto tiny home to a Hudson cottage and a Lisbon café — across **11 modes** using **120 furniture types** in 16 styles and four shapes (7,680 variations plus a custom workshop).

Two small details make it feel real: the eyedropper samples the wall's underlying paint material instead of the lit screen pixel (so evening sunlight never accidentally bakes "sunset" into your next coat of paint), and client requirements are checked geometrically — if someone asked for a reading lamp beside the armchair, the game verifies distance, room, and whether the lamp is actually switched on.

[Play Interior Designer VR](https://nearbycoder.github.io/interior-designer-vr/#play) · [Full write-up](/games/interior-designer-vr/) · [Source code](https://github.com/nearbycoder/interior-designer-vr)

---

## Showcase: the 13 games built right into bloodxr.com

Before and alongside the standalone games, I built **20 worlds** directly inside the [`nearbycoder/blood-xr`](https://github.com/nearbycoder/blood-xr/tree/main/demos) repository so visitors can click straight in from the [bloodxr.com](https://bloodxr.com/) homepage or walk up to them on shelves inside the Atrium. **Thirteen of them are full mini-games** — complete with voiceovers, music, captions, and audio previews on the [Blood XR games page](/games/blood-xr-games/).

![The curved shelves inside the Blood XR Atrium hall, displaying miniature models for Play and Wander worlds.](/images/projects/blood-xr-court.webp)

_All twenty built-in worlds live on shelves inside the Atrium, split into Play, Wander, and Make._

### 1. Graveshift

![A graveyard at night under a full moon with two gloved hands firing revolvers at rising skeletons between headstones.](/images/games/blood-xr-graveshift.webp)

Seven hours until dawn in a hillside cemetery with a gun in each hand and a row of candles counting down your life. Flick a gun upward or dip it to your hip to load silver, shoot thrown bones out of the air, blast a coffin between hours to swap weapons, and survive the bell-ringer at the end.

[Play Graveshift](https://bloodxr.com/demos/graveshift/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/graveshift)

### 2. Dry Fire

![Two sleeved arms aim handguns down a sunset shooting range as a barrel explodes beside a gold time of 2.4 seconds.](/images/games/blood-xr-dry-fire.webp)

A dusk shooting range with twelve guns on the bench and wall, six-plate speed drills, Rush, and a 400-point accuracy run. Bullets are real flying projectiles (`flight.blood`) that drop over distance, punch through wood, and glance off steel so the distant gong answers a beat after you fire.

[Play Dry Fire](https://bloodxr.com/demos/dry-fire/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/dry-fire)

### 3. Noctule

![The view between two blue bat wings gliding over a moonlit mountain town as pale echolocation rings expand around a clock tower.](/images/games/blood-xr-noctule.webp)

You are a bat gliding over a mountain town. Spread your arms, flap to climb, lean to turn, and call out to echolocate in the dark — which also drives off the owl hunting you. Hunt lines of moths, race two 28-gate courses, and fill all 44 entries in the Night Book.

[Play Noctule](https://bloodxr.com/demos/noctule/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/noctule)

### 4. Nine Pints

![A mini golf green running into a giant pair of red lips with grinding teeth at a dusk fairground.](/images/games/blood-xr-nine-pints.webp)

Nine-hole mini golf played through a sleeping giant (including hole six, *The Chatterer*, where you putt between his teeth). Every finished hole returns a pint of blood until he wakes up, with up to four players and a Midnight mode.

[Play Nine Pints](https://bloodxr.com/demos/nine-pints/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/nine-pints)

### 5. Red Line

![A red ghost train car speeds down a checked tunnel as skeleton arms hold out brass rings and a tiny ghost floats overhead.](/images/games/blood-xr-red-line.webp)

A lever-driven ghost train where you control the speed, shine your lantern to bring five hiding ghosts home, snatch brass rings from skeleton arms, pass through a hall of mirrors backed by real rooms behind each pane, and see who was sitting behind you in the ride photo.

[Play Red Line](https://bloodxr.com/demos/red-line/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/red-line)

### 6. Brickyard

![A plastic-brick castle with a red heart on its wall bursts apart from a brass cannon shot.](/images/games/blood-xr-brickyard.webp)

Snap plastic bricks together across eight guided plans or free-build your own castle, shrink down to stand inside it, then bring out the cannons, hammer, bombs, and wrecking ball — or siege six prebuilt forts and defend the king for 45 stars. Hit **Rewind** to fly every brick back into place.

[Play Brickyard](https://bloodxr.com/demos/brickyard/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/brickyard)

### 7. Apothecary

![A clay cauldron on a cluttered wooden bench sends a rainbow and butterflies across the room while a black cat watches from a cushion.](/images/games/blood-xr-apothecary.webp)

Combine 16 ingredients in a cauldron to discover **38 chaotic reactions** (soap and glowing mushrooms make a rainbow; a frog and a feather make frog rain), then flip the hourglass to fill customer orders while the shop cat knocks glassware off the bench if you leave her bored.

[Play Apothecary](https://bloodxr.com/demos/apothecary/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/apothecary)

### 8. Kerf

![Two swords, one red and one gold, slice glowing gems along directional seams inside a flooded stained-glass cathedral.](/images/games/blood-xr-kerf.webp)

A rhythm slicer set inside a flooded cathedral: follow each seam with the matching red or gold blade in time to original AI-themed tracks like *You're Absolutely Right*, *Six Fingers*, and a prompt-engineer sea shanty.

[Play Kerf](https://bloodxr.com/demos/slicer/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/slicer)

### 9. Nightwatch

![Looking down a drawn bow from a castle rampart with five glowing lanterns and a winged stone gargoyle silhouetted against a full moon.](/images/games/blood-xr-nightwatch.webp)

Defend five castle-wall lanterns with a bow across seven nights against bats, flame-stealing thieves, and stone gargoyles that require a full draw. Relight snuffed lanterns by shooting them — and on night six, when the moon goes out completely, track incoming threats purely by spatial audio.

[Play Nightwatch](https://bloodxr.com/demos/nightwatch/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/nightwatch)

### 10. Organ Ninja

![Two blades close in on a golden organ beside a spiked mine inside a green-tiled operating theater packed with top-hatted skeletons.](/images/games/blood-xr-organ-ninja.webp)

Slice flying organs, avoid spiked mines, and slow time with beating hearts in front of **87 cheering skeletons** in top hats. To stay fast, the crowd is almost entirely stateless: each skeleton's clapping, ducking, and hat-tossing is computed straight from its seat index and the clock, storing only its seat and how much blood has splashed onto the front row.

[Play Organ Ninja](https://bloodxr.com/demos/viscera/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/viscera)

### 11. Breaker 09

![Twin yellow hydraulic arms reach for a wrecked blue car in a dark scrapyard while a gas cylinder sparks overhead.](/images/games/blood-xr-breaker-09.webp)

Pilot two massive hydraulic scrapyard arms to strip requested parts — doors, hoods, engines — and feed nine wrecks into the shredder rollers before time runs out. Pull the gas cylinder off the roof before crushing the car, and punch the mill when it jams.

[Play Breaker 09](https://bloodxr.com/demos/crusher/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/crusher)

### 12. Blood XR Playground

![A purple hot rod called the Comet Hopper flies high over a row of parked cars across a desert stunt jump.](/images/games/blood-xr-playground.webp)

An open desert vehicle sandbox starring a purple hot rod called the Comet Hopper, with six medal challenges (big jump, race, time trial, demolition, helicopter rings, and an air race) plus a custom track builder whose ramps and barrels are automatically stashed and restored around challenges.

[Play Blood XR Playground](https://bloodxr.com/demos/playground/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/playground)

### 13. Workbench

![A wooden tabletop workbench with a winding trail of red and yellow dominoes, a marble ramp, and a six-block tower on a brass ring.](/images/games/blood-xr-workbench.webp)

Stack blocks as high as you can on a brass ring (the tower has to stand by itself for a full second before it counts) or launch a marble down a ramp into fifty pre-lined dominoes — then hit **Reset** and let the computer set all fifty back up. In AR, the whole bench sits right on your own table.

[Play Workbench](https://bloodxr.com/demos/workbench/) · [Source code](https://github.com/nearbycoder/blood-xr/tree/main/demos/workbench)

### Plus seven non-game worlds to wander

Rounding out the 20 built-in worlds on [bloodxr.com/demos/](https://bloodxr.com/demos/) are seven interactive toys and architectural showcases: **[Atrium](https://bloodxr.com/demos/atrium/)** (the walk-in lobby), **[Basin](https://bloodxr.com/demos/basin/)** (a simulated basin of liquid blood you can scoop and pour through your fingers), **[Bloodstream](https://bloodxr.com/demos/bloodstream/)** (the live artery running behind the homepage), **[Murmuration](https://bloodxr.com/demos/murmuration/)** (a sunset flock of starlings that follows your hand), **[Heart](https://bloodxr.com/demos/heart/)** (a sliceable anatomical heart that adopts whatever tempo you tap into it), **[Hello](https://bloodxr.com/demos/hello/)** (the 140-line spinning cube starter), and **[Capillary](https://bloodxr.com/demos/capillary/)** (draw glowing veins in the air that keep growing after you let go).

---

## Try it or build a 26th game

Everything is live today at [bloodxr.com](https://bloodxr.com/) — no account, no store download, and no headset required to poke around. If you do have a Meta Quest, you can send the site straight to your headset from the homepage or open any of the 25 game links directly in the Quest browser.

If you want to build your own world in Blood XR, install Node 22+, Clang 19+, `wasm-ld` (`brew install lld` on macOS), and the Blood compiler, then run:

```sh
git clone https://github.com/nearbycoder/blood-xr
cd blood-xr
node tools/new.mjs my-game
node tools/dev.mjs my-game
```

Add `--wifi` to test live on a headset on your local network, or read [the ten-minute guide](https://github.com/nearbycoder/blood-xr/blob/main/docs/GUIDE.md) and [the architecture doc](https://github.com/nearbycoder/blood-xr/blob/main/docs/ARCHITECTURE.md).

One honest closing note: across the 25 games, headset controls and bare-hand tracking have mostly been verified in emulated Quest 3 and Android XR headsets (with real Quest 3 testing on the engine only just getting started), and the voices, music, and many sound effects in the games were made with AI tools (every game has captions and independent volume sliders for voice, music, and effects). If you load one of these up on a real Quest 3 or Galaxy XR and find out how it feels to fly like a bat or drop a $2.7 million vase, [open an issue on GitHub](https://github.com/nearbycoder/blood-xr/issues) and tell me how it went.
