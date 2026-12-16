---
title: "The Hills Are Snoring"
summary: "Play an exclamation point in the little toe of a sleeping giant. Run a course once and a crowd of tiny copies learns your route, right down to the last jump."
role: "Creator"
genre: "Incremental platformer"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 7"
createdAt: "2026-12-16T05:32:06Z"
year: "2026"
stack: ["Unity 7", "C#", "Blender", "Python", "FFmpeg", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/the-hills-are-snoring/play/"
download: "https://github.com/nearbycoder/the-hills-are-snoring/releases/latest"
website: "https://nearbycoder.github.io/the-hills-are-snoring/"
githubLink: "https://github.com/nearbycoder/the-hills-are-snoring"
featured: true
accent: "violet"
draft: false
image: "/images/games/the-hills-are-snoring.webp"
imageAlt: "A sleeping giant lies among purple fabric hills, with a trail of white Zs above his head. A tiny white exclamation point waits on a stitched platform below."
imageCaption: "The little toe is awake. There’s a lot of ground to cover."
demoVideos:
  - src: "https://nearbycoder.github.io/the-hills-are-snoring/media/trailer.mp4"
    title: "Getting out of bed in 59 seconds"
    caption: "A single exclamation point becomes a crowd. Listen for the giant’s snore keeping time with the music. English captions included."
    captions: "/captions/the-hills-are-snoring.vtt"
    poster: "/images/games/the-hills-are-snoring-run.webp"
---

If you give a platformer a double jump, the player gets to jump twice. If you give it an underline, the next player has somewhere to stand.

In this case the next player is also you.

## Start at the little toe

[Choose Get up](https://nearbycoder.github.io/the-hills-are-snoring/play/). You're Oi, the one part of a sleeping giant that thinks it's time to get moving. Use **A** and **D** or the arrow keys to run and **Space** to jump. Follow the little arrows to the checkered button. The clock starts when you cross the strip, so take a moment to look at where you're going.

<figure><img src="/images/games/the-hills-are-snoring-run.webp" alt="Oi jumps through a line of gold exclamation points just above a checkered finish button. The giant sleeps in the background." width="1280" height="720" loading="lazy" /><figcaption>The Little Toe, course one of fifteen.</figcaption></figure>

Finishing earns Tingles. The shop is right there on the course. Jump onto the padded seat marked **Reflex** to buy a copy of yourself. It'll run your best time over and over and earn Tingles each lap. Get around the course a little quicker and the whole crowd learns the new route.

## What happens when you underline a jump?

After you buy **Underline**, hit jump again in midair. A little green line appears under your feet. You can jump off it.

<div class="project-media-gallery">
  <figure><img src="/images/games/the-hills-are-snoring-line.webp" alt="Oi balances on a glowing green line in the air beside a red Z." width="520" height="520" loading="lazy" /><figcaption>Underline gives you a foothold.</figcaption></figure>
  <figure><img src="/images/games/the-hills-are-snoring-lean.webp" alt="The exclamation point leans almost flat to slip under a low fabric ledge." width="520" height="520" loading="lazy" /><figcaption>Hold Shift to go Italic.</figcaption></figure>
</div>

A line lasts 1.15 seconds. The fun part is that **the copies draw lines too**. Imagine you've worked out a six-second lap and you have six copies spaced a second apart. By the time one underline wears off, the next runner has already drawn another in the same place.

Now there's a platform where there used to be a hole. Try taking a different route on your next lap.

<div class="project-media-gallery">
  <figure><img src="/images/games/the-hills-are-snoring-bold.webp" alt="Oi drops straight down between two brown cloth platforms, with a hollow ring for a dot." width="520" height="520" loading="lazy" /><figcaption>Press C in the air to go Bold and bounce higher than you fell.</figcaption></figure>
  <figure><img src="/images/games/the-hills-are-snoring-back.webp" alt="A glowing outline surrounds Oi in a narrow passage above a row of pins." width="520" height="520" loading="lazy" /><figcaption>Second Thought, on V, puts you where you were two seconds ago with the speed you have now.</figcaption></figure>
</div>

## The question mark knows the way

If you're stuck, pause and pick **Show me the way**. Watch the question mark. It's playing a route found by the same [program that tests the courses](https://github.com/nearbycoder/the-hills-are-snoring/blob/main/tools/sim/Solver.cs).

Each course starts as [a text file](https://github.com/nearbycoder/the-hills-are-snoring/blob/main/game/Assets/Resources/Maps/r01.txt). The [movement code](https://github.com/nearbycoder/the-hills-are-snoring/blob/main/game/Assets/Scripts/Core/Motor.cs) runs 120 steps per second in plain C#. I can give it a map and a set of moves and try jumps without starting Unity. That also lets me check what happens to an old course when the player comes back with a whole crowd.

<figure><img src="/images/games/the-hills-are-snoring-course.webp" alt="Rows of gold and pink fabric platforms wind around a glowing tunnel. A white exclamation point moves past a floating Z." width="1280" height="933" loading="lazy" /><figcaption>A little farther in, under the covers.</figcaption></figure>

There are three acts, a snooze button you might actually want to press and a breakfast table you can run across. On a phone, turn it sideways and use your thumbs. You can remap the controls, turn down flashes and make the jumps more forgiving.

[Play in your browser](https://nearbycoder.github.io/the-hills-are-snoring/play/) or [download the game](https://github.com/nearbycoder/the-hills-are-snoring/releases/latest) for Windows, Apple silicon Macs, Linux or Android. Safari works on iPhone and iPad. The separate iOS package needs signing.
