---
title: "Silt & Steel"
summary: "Kneel in a creek with a pan and weigh your gold once a week. Work your way up to an excavator, where a full bucket only counts if the rocks land in the hopper."
role: "Creator"
genre: "Mining simulation"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 7"
createdAt: "2026-12-18T13:48:02Z"
year: "2026"
stack: ["Unity 7", "C#", "Blender", "JavaScript", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/silt-and-steel/play/"
download: "https://github.com/nearbycoder/silt-and-steel/releases/latest"
website: "https://nearbycoder.github.io/silt-and-steel/"
githubLink: "https://github.com/nearbycoder/silt-and-steel"
featured: false
accent: "orange"
draft: false
image: "/images/games/silt-and-steel.webp"
imageAlt: "A yellow excavator tips a bucket of stones into a blue and yellow hopper marked Gannet and Keep Clear. Pine trees and snowy mountains stand behind it."
imageCaption: "Everything in that bucket still has to land in the bin."
demoVideos:
  - src: "/videos/games/silt-and-steel-trailer.mp4"
    title: "From one pan to a working mine"
    caption: "Sixty seconds in Gannet Basin, from the first pan at Alder Bend to a full crew on the cut. No talking, just guitar and gravel. English captions describe the sound."
    captions: "/captions/silt-and-steel.vtt"
    poster: "/images/games/silt-and-steel-basin.webp"
    original: "https://nearbycoder.github.io/silt-and-steel/media/trailer.mp4"
---

You've been kneeling in a creek all week. Time to find out if it was worth it.

You start at Alder Bend with a green pan, an empty jar and no money. Any gold you find goes in the jar. The jar stays sealed until day seven.

## The first week takes two minutes

[Start panning](https://nearbycoder.github.io/silt-and-steel/play/) with **Space**, then press it again when the marker reaches the green band. The first shifts are 19 seconds long, so you'll be at the scale before your coffee's cool enough to drink.

You can also do it by hand. Press **G**, rock the pan with **A** and **D**, then tip it forward with **W**. The light gravel washes over the rim first. Keep the needle in the green. Orange means that's your gold leaving.

<figure>
  <img src="/images/games/silt-and-steel-pan.webp" alt="Two gloved hands tip a green pan underwater. Gravel spills over the far rim while flecks of gold stay behind. A dial shows a rim angle of 20 degrees." width="1440" height="810" loading="lazy" />
  <figcaption>58% of the gravel is out. 100% of the gold is still in.</figcaption>
</figure>

Then comes the weigh-in. The shovel costs $46, a sluice is $67 and the Trail 250, a small four-wheeler, is $79. Your first week might cover all three. It might not.

<figure>
  <img src="/images/games/silt-and-steel-weigh-in.webp" alt="A pinch of gold sits on a digital scale reading 2.93 grams. The settlement beside it charts seven days of gold and ends with a take-home of $281.98." width="1440" height="810" loading="lazy" />
  <figcaption>2.93 grams. Don't quit your day job.</figcaption>
</figure>

## Then you hire people

The basin is about four kilometers wide and five long, with 16 claims along the river. Press **M** for the map, follow the orange flags and take a few samples before you pay for a permit. There are 12 specialists to hire. Each one takes 1.6% of the weekly sales, and the crew keeps working while you're off driving around.

<div class="project-media-gallery">
  <figure><img src="/images/games/silt-and-steel-crew.webp" alt="Four personnel cards hang on the crew board: Mika Vale on washing, Cal Soto on digging, Bea Wynn on sampling and Ren Holt on repairs." width="1440" height="810" loading="lazy" /><figcaption>Mika, Cal, Bea and Ren. Match the star to the job for a 30% bonus.</figcaption></figure>
  <figure><img src="/images/games/silt-and-steel-bridge.webp" alt="A gray pickup with Gannet on its grille crosses a timber bridge through yellow and green autumn trees." width="1440" height="810" loading="lazy" /><figcaption>Me, supervising.</figcaption></figure>
</div>

## Missing the hopper

Eventually you're in the cab. **Space** works like it did with the pan. Hit the green and the machine does the rest. **G** hands you the hydraulics: **W** and **S** lift, **A** and **D** swing, **I** and **K** reach and **J** and **L** curl the bucket.

<figure>
  <img src="/images/games/silt-and-steel-cab.webp" alt="The view from inside an excavator cab. The bucket hangs over a gray gravel slope and the bin guide reads 736 kilograms with 0% in the bin." width="1440" height="810" loading="lazy" />
  <figcaption>736 kilos in the bucket. None of it in the bin yet.</figcaption>
</figure>

The stones are physical objects that bump into the bucket and each other. A full bucket doesn't earn you anything on its own. In the code, [a stone only counts once it's inside the bin](https://github.com/nearbycoder/silt-and-steel/blob/main/Game/Assets/Scripts/World/Gravel.cs#L180-L184). I tested what happens if you swing 31 degrees off target. At most 27.5% of the load made it in. The rest is on the ground, and that's coming out of your week.

## Twelve and a half hours of testing

You finish the story by certifying 64 cuts, and you can only certify one a week. The shifts grow from 19 seconds to 104, then stay there. Add them all up and the shortest possible story is 12 hours, 31 minutes and 55 seconds.

I had the computer check. [Two automated careers](https://github.com/nearbycoder/silt-and-steel/blob/main/Notes/Checks.md#real-time-trials) mined all 64 weeks at normal speed, 448 shifts each. The math says 45,115 seconds. They took 45,115.11 and 45,115.02.

There's [a faster way to run the same test](https://github.com/nearbycoder/silt-and-steel/blob/main/Game/Assets/Scripts/Trial.cs) that takes under ten minutes. How long the story takes a person, I don't know yet.

[Play in your browser](https://nearbycoder.github.io/silt-and-steel/play/). It's about 89 MB the first time and needs WebGL 2. Turn a phone sideways. The [downloads](https://github.com/nearbycoder/silt-and-steel/releases/latest) cover Windows, Apple silicon Macs, Linux and Android, and you can move a career between the browser and the app. On an iPhone or iPad, play it in Safari or build the included Xcode project.

This is a preview made with a beta version of Unity. I've run it natively on a Mac. Windows has only been through Wine, Linux ran in a virtual machine and the phones so far were an emulator and simulators. Gannet Basin and the brands on the machines are made up. The game isn't connected to any TV show or equipment maker.
