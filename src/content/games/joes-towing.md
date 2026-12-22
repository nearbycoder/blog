---
title: "Joe's Towing"
summary: "You're Joe. You've got a 1984 pickup with a boom welded to it, and all of Tulsa has parked wrong. Start with a minivan and work up to a 75-ton rotator."
role: "Creator"
genre: "Tow truck simulation"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 6 (URP)"
createdAt: "2026-12-22T01:05:33Z"
year: "2026"
stack: ["Unity 6", "C#", "Blender", "Python", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/joes-towing/play/"
download: "https://github.com/nearbycoder/joes-towing/releases/latest"
website: "https://nearbycoder.github.io/joes-towing/"
githubLink: "https://github.com/nearbycoder/joes-towing"
featured: false
accent: "orange"
draft: false
image: "/images/games/joes-towing.webp"
imageAlt: "A silver tanker lies on its side across a highway, surrounded by orange cones. Joe and a trooper stand beside a dark red Joe's Towing wrecker with its boom raised."
imageCaption: "A tanker lying down on the job."
demoVideos:
  - src: "/videos/games/joes-towing-trailer.mp4"
    title: "This is Joe"
    caption: "Thirty-eight seconds of Joe at work, with a hot dog, a limo, a minivan on some dumpsters and a school bus. Music and no talking. English captions give the words on screen."
    captions: "/captions/joes-towing.vtt"
    poster: "/images/games/joes-towing-crew.webp"
    original: "https://nearbycoder.github.io/joes-towing/media/trailer.mp4"
---

"He's parked on a stop sign."

"At a stop sign."

"Joe, I know what I said."

That's your first call in **Joe's Towing**. You're Joe, and you tow cars in Tulsa, Oklahoma. Darlene is on dispatch. The minivan belongs to Gary, and you'll be seeing a lot of Gary.

## Start with The Regret

Your first truck is a 1984 pickup called **The Regret**. The boom is welded to the bed, and the bed is welded to hope.

[Take the training](https://nearbycoder.github.io/joes-towing/play/) if you've never backed up to a bumper before. Uncle Dub has nine lessons. He'll tell you the state requires them, and that he made up four. You can skip it.

<figure>
  <img src="/images/games/joes-towing-training.webp" alt="Training day, lesson 5 of 9, Back It Up. Seen from above, a green tow truck reverses along green guide lines on the dirt toward a sedan. The hint reads: back up 10 feet, lined up." width="1280" height="720" loading="lazy" />
  <figcaption>Follow the green lines. Mind the cones.</figcaption>
</figure>

Then you're on your own. Drive with **W A S D**, get in and out with **F** and hook up with **E**. **R** raises the lift and **G** pulls the winch in. The phone's on **Tab**, and it's always got somebody on it who can't park.

## Every call is somebody's worst day

There are 24 story missions, and they get out of hand. You'll shoo geese off a golf cart. ("Nobody defeats a goose. We just rescheduled.") You'll haul a wedding cake in a limo. A rental truck gets stuck under a bridge with nine warning signs, and one of them sings.

And one day the big hot dog rolls over. Joe's been waiting his whole life for that call.

<div class="project-media-gallery">
  <figure><img src="/images/games/joes-towing-wiener.webp" alt="A dark red flatbed drives down a street in downtown Tulsa with a giant hot dog car on the back." width="1360" height="765" loading="lazy" /><figcaption>Twenty-seven feet of hot dog.</figcaption></figure>
  <figure><img src="/images/games/joes-towing-night.webp" alt="A red Joe's Towing wrecker with its headlights on drives an empty downtown street on a wet night. Orange light reflects off the road." width="1360" height="765" loading="lazy" /><figcaption>The good parking spots are all open at night.</figcaption></figure>
</div>

The money goes into trucks. There are seven, and each one does something the last one couldn't. **Slidin' Dirty** is a flatbed. **The Long Weekend** hauls three cars at once. The last is **The Golden Retriever**, a 75-ton rotator that costs $400,000. It's a very good boy.

About a thousand lines are voiced. The radio plays songs about towing, and there's a rival company across the street called Premium Elite Towing Solutions. Nobody's told them what that spells.

## The trouble with cable

A tow cable is simple until you attach a motorcycle to it.

In the game, [a cable works like a spring](https://github.com/nearbycoder/joes-towing/blob/main/game/Assets/Scripts/TowTruck.cs#L190). It does nothing while it's slack. Stretch it and it pulls harder the further it's stretched. Steel is stiff, so you'd think the spring should be too. But then a tiny stretch makes a huge pull, and a light vehicle leaves the ground. So the stiffness has a limit that depends on what's on the hook. The comment next to it says "a stiffer cable than this flings a motorcycle about."

Pulling on one corner of a car doesn't look right by itself either. [A second function](https://github.com/nearbycoder/joes-towing/blob/main/game/Assets/Scripts/TowTruck.cs#L161-L175) turns the car. If it's on its wheels, the hooked end swings around to face the truck. If it's on its side or its roof, the cable rolls it over, and it gets a little lift so it doesn't just drag. It also gets pushed away from your bumper if it's about to land on it.

You can still ask too much. Keep the cable well past its limit for [2.4 seconds](https://github.com/nearbycoder/joes-towing/blob/main/game/Assets/Scripts/TowTruck.cs#L195) and it snaps.

## Your phone's ringing

[Play in your browser](https://nearbycoder.github.io/joes-towing/play/). The first load is about 70 MB. If it's slow, Settings has a graphics slider that goes from Potato to Ultra. Controllers and touch work.

The [downloads](https://github.com/nearbycoder/joes-towing/releases/latest) cover Windows, Macs with Apple silicon or Intel, Linux and Android 8 or newer. Windows and Mac will both ask whether you're sure the first time. On an iPhone or iPad, open the browser version in Safari and add it to your Home Screen. There's an unsigned iPhone app as well, if you sign your own.

And if you pass a real tow truck working on the shoulder, slow down and move over.
