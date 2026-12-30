---
title: "Beet 64"
summary: "A tiny beet in white gloves, a castle full of moving paintings and 96 baby beets to bring home. The first one's up two tree stumps on the left."
role: "Creator"
genre: "3D platformer"
platforms: ["Windows"]
engine: "Unreal Engine 5.9"
createdAt: "2026-12-29T00:14:19Z"
year: "2026"
stack: ["Unreal Engine", "C++20", "Bloodshot", "DirectX 12", "Python", "GitHub Pages"]
download: "https://github.com/nearbycoder/beet-64/releases/tag/v1.0.0"
website: "https://nearbycoder.github.io/beet-64/"
githubLink: "https://github.com/nearbycoder/beet-64"
featured: false
accent: "rose"
draft: false
image: "/images/games/beet-64.webp"
imageAlt: "A round red beet with leafy hair and white gloves waves on a path at Sunwheel Farm. Apple trees, flowers and a wooden windmill fill the valley behind Beet."
imageCaption: "A very good day to be out of the ground."
demoVideos:
  - src: "/videos/games/beet-64-play.mp4"
    title: "Through the frame"
    caption: "A minute of gameplay from the Windows version, with the game's music, sound effects and English captions. Recorded inputs drive the run, including simulated fingers for the touch controls."
    kind: "gameplay"
    captions: "/captions/beet-64.vtt"
    poster: "/images/games/beet-64-poster.webp"
    original: "https://nearbycoder.github.io/beet-64/media/beet-64.mp4"
---

There's a floating key at the end of the garden path. Take it into Rootspire Castle, turn left through the green door and walk right up to the painting with the windmill in it.

Now jump.

<figure>
  <img src="/images/games/beet-64-gallery.webp" alt="Beet stands on a green carpet facing paintings of a farm, a honeycomb and a moonlit marsh. A big padlock covers the fourth frame on the right." width="1024" height="576" loading="lazy" />
  <figcaption>The Orchard Gallery. Mind the frames.</figcaption>
</figure>

## A dozen seeds

Go over the bridge, hang a left and hop up the two stumps. A baby beet is sitting in the flowers. That's one.

There's [another one up by the picnic](https://github.com/nearbycoder/beet-64/blob/49b2678f90/Source/Beet64/Courses.cpp#L80-L104). A third needs you to come down hard on a buried switch. To get the fourth you need twelve of the twenty seeds on the farm. They're the little gold things you've been jumping for all the way here.

<figure>
  <img src="/images/games/beet-64-farm.webp" alt="Beet faces the first bridge between rows of apple trees. A thumbstick sits on the left of the screen and large Jump, Dash and Slam buttons on the right." width="1024" height="576" loading="lazy" />
  <figcaption>Sunwheel Farm with the touch controls on.</figcaption>
</figure>

If you like, you can leave a few for later. [The lock on the fourth painting](https://github.com/nearbycoder/beet-64/blob/49b2678f90/Source/Beet64/Album.h#L13-L39) looks for six rescues across the other three, at least one in each picture, and proof you've dealt with Baron Buzzle in Honeycomb Heights.

## How high can a beet jump?

I built [the movement test](https://github.com/nearbycoder/beet-64/blob/49b2678f90/Tests/Sim.cpp#L135-L155) and let it measure.

| What you do | Height |
| --- | ---: |
| Tap Jump | 143.3 cm |
| Hold it | 194.8 cm |
| Jump again in the air | 350.2 cm |

Here's the useful bit. A [kick off a wall](https://github.com/nearbycoder/beet-64/blob/49b2678f90/Source/Beet64/Garden.cpp#L395-L407) gives you back **both** the extra jump and the dash. That narrow gap with the two high walls is a staircase.

<figure>
  <img src="/images/games/beet-64-kick.webp" alt="Beet jumps in a narrow shaft between two teal walls with rows of yellow chevrons. A round platform floats above the far end." width="1280" height="720" loading="lazy" />
  <figcaption>Go up the walls.</figcaption>
</figure>

<figure>
  <img src="/images/games/beet-64-aurora.webp" alt="Beet stands at the start of Aurora Ascent, looking out over a snowy ledge at a line of floating hoops. Dark blue water lies far below." width="1024" height="576" loading="lazy" />
  <figcaption>The long way to the postbox.</figcaption>
</figure>

I also ran [the game's test player](https://github.com/nearbycoder/beet-64/blob/49b2678f90/Tests/Pilgrimage.cpp#L275-L305) through all 24 courses. It tried 721 different start times on each course, a tick apart. All 17,304 runs passed. Between them the courses have 96 rescues, 534 seeds, 63 checkpoints and twelve guardians. That runs the C++ rules on their own. I haven't run the Windows executable here.

## Get the game

[Download Beet64-Windows.zip](https://github.com/nearbycoder/beet-64/releases/tag/v1.0.0) (375 MiB). You'll need [64-bit Windows and a DirectX 12 card with Shader Model 6](https://github.com/nearbycoder/beet-64/blob/49b2678f90/Play.txt#L1-L7). Extract the whole folder, then open **Beet 64 → Beet64.exe**.

Move with **W A S D**, jump with **Space**, dash with **Shift** and slam with **C** in the air. **M** opens the journal in a course. Pick a rescue and hold **F** to face the next target. There are [Xbox and Windows touchscreen controls](https://nearbycoder.github.io/beet-64/#controls) too.

[Beet 64 by nearbycoder](https://github.com/nearbycoder/beet-64) was built in Unreal Engine 5.9 with C++ and [Bloodshot](https://github.com/anomalyco/bloodshot). Here's [the model for Beet](https://github.com/nearbycoder/beet-64/blob/49b2678f90/Art/nursery.blood), [how the gameplay reel was recorded](https://github.com/nearbycoder/beet-64/blob/49b2678f90/Scripts/Record.ps1) and [all 24 paintings](https://nearbycoder.github.io/beet-64/#worlds).
