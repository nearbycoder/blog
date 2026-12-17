---
title: "EBBFALL"
summary: "You have six salvage rigs and ten jobs on the bed of a vanished sea. The tide is coming back."
role: "Creator"
genre: "Vehicle tactics"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 7"
createdAt: "2026-12-17T02:10:14Z"
year: "2026"
stack: ["Unity 7", "C#", "Blender", "Python", "HLSL", "UI Toolkit", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/ebbfall/play/"
download: "https://github.com/nearbycoder/ebbfall/releases/latest"
website: "https://nearbycoder.github.io/ebbfall/"
githubLink: "https://github.com/nearbycoder/ebbfall"
featured: true
accent: "amber"
draft: false
image: "/images/games/ebbfall.webp"
imageAlt: "A rusted car ferry sits on rippled sand. A buggy, a tracked rig and their crew stand beside the hull, reflected in a shallow pool."
imageCaption: "Halyard Company, just outside the garage."
demoVideos:
  - src: "https://nearbycoder.github.io/ebbfall/clips/flood.mp4"
    kind: "gameplay"
    title: "Across the causeway"
    caption: "Waves wash over the crossing as the crew calls in the ferry’s deck gun. Twelve seconds of silent gameplay with English captions."
    captions: "/captions/ebbfall-flood.vtt"
    poster: "/images/games/ebbfall-flood.webp"
---

The Bulwark used to be a harbor tug. When I put it on tracks, I kept three windows from the wheelhouse. Two are welded shut. You can still see out of the third.

Forty-one years ago the Meridin Basin emptied in a single season. The boats settled into the mud and people moved in. Now there are whole towns down there. The Cordon Authority sells them water by the liter.

You run Halyard Company. Home is a stranded car ferry called the *Constancy*. There's a garage on the car deck, and the jobs that keep the lights on mostly involve getting somebody else's cargo across the salt flats.

<figure>
  <img src="/images/games/ebbfall-storm.webp" alt="A scout buggy leads a tanker named Patience past a beached boat. A wall of dust is closing in on their tire tracks from the left." width="1280" height="720" loading="lazy" />
  <figcaption>Four tankers to get to Pilings. This one's called Patience.</figcaption>
</figure>

The sea is coming back.

## Take the wheel

[Start a new campaign](https://nearbycoder.github.io/ebbfall/play/). Drive with **WASD** or the arrow keys, aim with the mouse and use the left and right buttons for the two weapons. **Space** uses the rig's special ability. If you lose track of the job, hold **Tab** for the full picture.

At the wreck in the first mission, watch the crosshair as you move it over the barricade. Any rig can break through. The Bulwark makes short work of it.

<figure>
  <img src="/images/games/ebbfall-bulwark.webp" alt="The Bulwark hangs from chains inside the ferry. Four paper price tags hang beside it for armor, engine, main gun and special upgrades." width="1440" height="900" loading="lazy" />
  <figcaption>The old tug in the garage. Spend the salvage you bring home on the tags hanging to the right.</figcaption>
</figure>

You drive one rig at a time. Press **Q** or **E** to switch, or pick a crew slot with **1–4**. The rig you leave keeps fighting. **F** cycles the rest of the crew through Follow, Hold and Free Fire.

The Kestrel is a scout buggy with a dash. The Bulwark can brace for a hit. Switch to the Lamprey to weld a battered neighbor back together, or dig the Anvil in for extra reach. When the road disappears, the Sandpiper can skim over the water and the Petrel can fly right over it.

<div class="project-media-gallery">
  <figure><img src="/images/games/ebbfall-kestrel-watch.webp" alt="The Kestrel stands at the foot of a lighthouse. Its portrait fills a brass porthole at the bottom left. Three glass floats beside it are numbered 2, 3 and 4." width="1440" height="810" loading="lazy" /><figcaption>I'm in the Kestrel. The Bulwark is in the second slot.</figcaption></figure>
  <figure><img src="/images/games/ebbfall-bulwark-watch.webp" alt="The Bulwark is now in the large porthole at 98 percent hull strength. The Kestrel has moved into the glass float marked 1." width="1440" height="810" loading="lazy" /><figcaption>One tap of E later. The Kestrel is still out there working.</figcaption></figure>
</div>

On a touchscreen, drive with your left thumb and aim with your right. Push past the ring to fire. Tap a glass float to take over that rig. The Xbox layout uses the sticks to drive and aim and the bumpers to switch rigs.

## How much road is left?

I wrote a little function called [`SecondsDry`](https://github.com/nearbycoder/ebbfall/blob/main/game/Assets/Ebbfall/Scripts/Missions/Kit.Tide.cs#L65). Give it a spot on the map and it tells you how long a ground rig can stay there before the water gets too deep.

I gave the sea one height for the whole map and a timetable. That leaves the shape of the land to do the interesting part. Raise the water a few inches against a steep bank and the shoreline barely moves. Raise it the same amount on a salt flat and you can lose a road.

<figure>
  <img src="/images/games/ebbfall-pumps.webp" alt="Smoke drifts over the pump houses beside the water. The active rig's porthole is nearly half full of water and reads 56 percent." width="1280" height="720" loading="lazy" />
  <figcaption>Watch the water inside the brass rim, too. It rises as the hull takes damage.</figcaption>
</figure>

In **Tidewatch**, the endless mode, you're defending Corrigal's Light. The brass ring on the tide board tells you where the water is. The red pennant tells you where it's going next. Check it before you spend your scrap on a wall.

<figure>
  <img src="/images/games/ebbfall-crew.webp" alt="The Tidewatch briefing shows a chart of the coastline and four rigs hanging from a rope, labeled Kestrel, Bulwark, Anvil and Lamprey." width="1440" height="900" loading="lazy" />
  <figcaption>Four crew slots for a night at the lighthouse. See how many waves you can hold off.</figcaption>
</figure>

The crew reads the tide too. Leave the Bulwark on a low stretch of road and [watch what it does](https://github.com/nearbycoder/ebbfall/blob/main/game/Assets/Ebbfall/Scripts/Missions/Kit.Tide.cs#L106-L119) when it has eleven seconds left. It looks for a route to ground that will stay dry for at least 45 seconds. If it can't find one, it makes for the highest spot nearby.

## One more look at the tug

I built the [Bulwark in Python with Blender](https://github.com/nearbycoder/ebbfall/blob/main/art-src/blender/rigs_bulwark.py). The first function in that file makes those three windows. A [shared paint script](https://github.com/nearbycoder/ebbfall/blob/main/art-src/blender/grit.py) wears through the paint along edges, runs rust down the sides and leaves a crust of salt near the ground. That's how a whole fleet of machines can look like they've been working the same patch of seabed for forty years.

## Play EBBFALL

[Play free in your browser](https://nearbycoder.github.io/ebbfall/play/) or [watch the five gameplay clips](https://nearbycoder.github.io/ebbfall/#missions). The single-player campaign has ten missions. Since [version 1.0.1](https://github.com/nearbycoder/ebbfall/releases/tag/v1.0.1), you can close the game partway through a mission and choose **Carry on** at the title screen to resume from your last checkpoint.

You can [download EBBFALL](https://github.com/nearbycoder/ebbfall/releases/latest) for Apple silicon Macs, 64-bit Windows and x86-64 Linux. The Android APK is for 64-bit devices with Android 8 or later. On iPhone or iPad, open the game in Safari and choose **Share → Add to Home Screen**. The unsigned `.ipa` is for people who sign apps themselves.

So far the mobile apps have run only in an Android emulator and an iOS simulator. As of 1.0.1, I still need to try the Windows and Linux builds, physical phones and tablets, Firefox and a physical Xbox controller.
