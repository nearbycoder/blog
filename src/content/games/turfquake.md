---
title: "Turfquake"
summary: "Seven-on-seven arcade football for up to four people on one screen. When the whistle blows, you get three more seconds to hit somebody."
role: "Creator"
genre: "Arcade football"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 6"
createdAt: "2026-12-21T17:30:32Z"
year: "2026"
stack: ["Unity 6", "C#", "Angelo", "JavaScript", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/turfquake/play/"
download: "https://github.com/nearbycoder/turfquake/releases/latest"
website: "https://nearbycoder.github.io/turfquake/"
githubLink: "https://github.com/nearbycoder/turfquake"
featured: false
accent: "yellow"
draft: false
image: "/images/games/turfquake.webp"
imageAlt: "Orange Nitro players and blue and white Surge players stand around after a play. Plus 8 yards flashes over the field and an Aftershock timer reads 2.6 seconds. On the right, beside the Surge player marked P2, an orange player takes a late hit in a burst of sparks."
imageCaption: "The 8 yards are locked in. The rest is for Overdrive."
demoVideos:
  - src: "/videos/games/turfquake-trailer.mp4"
    title: "Nitro vs. Surge, mostly"
    caption: "Nineteen seconds with a pass, a few late hits, an Anvils sweep and a Nitro touchdown. Drums, bass and an air horn, no talking. English captions describe the sound and the action."
    captions: "/captions/turfquake.vtt"
    poster: "/images/games/turfquake-pass.webp"
    original: "https://nearbycoder.github.io/turfquake/art/turfquake.mp4"
---

In most football games, the whistle means stop. In **Turfquake** it means you've got three seconds.

It's seven-on-seven arcade football for one to four people on one screen. You need 20 yards for a first down, and you get four downs to do it. When a play ends, the yards are locked in and **Aftershock** starts. That's three more seconds to flatten whoever's closest.

## Call it, then snap it

Every play starts with a call. There are four passing plays and two runs, plus a field goal and a punt.

<figure>
  <img src="/images/games/turfquake-plays.webp" alt="The offense play-call screen. Six cards show route diagrams for Crossfire, Jet Sweep, Moonshot, Slipstream, Wrecking Ball and Switchback, then Punt shows a kick arc and Field Goal says out of range. Crossfire is highlighted, with the tip: two crossing routes, hit the open side." width="1360" height="765" loading="lazy" />
  <figcaption>Field goal? From here? Out of range.</figcaption>
</figure>

[Start with **Crossfire**](https://nearbycoder.github.io/turfquake/play/). Press **Space** to snap. Each receiver is marked with a key. **Q** is the one who lined up on the left, **E** is the one on the right and **Space** is the middle. They keep their keys when their routes cross. You can also just click the one you want.

Hold **Left Shift** to sprint. Press **F** to spin past a defender or **Space** to lower your shoulder. When the ball's in the air, **F** jumps for it.

<figure>
  <img src="/images/games/turfquake-crossfire.webp" alt="Seven orange Nitro players line up against seven blue and white Surge players. Dotted routes cross the field, and the receivers are marked Q, SPC and E. The hint at the bottom says Space, snap." width="1360" height="765" loading="lazy" />
  <figcaption>In Crossfire, Q and E swap sides. Their keys don't.</figcaption>
</figure>

## Three seconds of bad manners

Aftershock always lasts exactly three seconds. A late hit can send somebody flying, but it can't move the ball, change the score or run the clock. What it does is charge up your team. Each hit adds 5, and at 100 you can hold **Turbo** during a live play for up to 3.4 seconds of **Overdrive**. It ends at the whistle.

So if a play goes badly, you still have three seconds to make it somebody else's problem.

## Bring three friends

Up to four people can play on one device. Two can share a keyboard: **1** adds or drops the WASD player and **2** does the same for the arrow keys. Controllers join with **Menu** and leave with **View**, and touch works too. Bots take every open spot, even if everybody drops out mid-game. Your friend can even be on your team and run routes while you throw.

There are eight made-up clubs, and each one gets the same 24 rating points to split between speed, power and hands. The Motor City Nitro are fast off the snap. The Bay City Surge would rather throw deep.

<div class="project-media-gallery">
  <figure><img src="/images/games/turfquake-matchup.webp" alt="The Matchup screen. The Motor City Nitro, at home, rate 9 for speed, 8 for power and 7 for hands. The Bay City Surge, away, rate 8, 7 and 9. Seats for four players run along the bottom above a Kick Off button." width="1360" height="765" loading="lazy" /><figcaption>Same 24 points, spent differently.</figcaption></figure>
  <figure><img src="/images/games/turfquake-touch.webp" alt="The touch layout, shaped like a phone held sideways. A thumbstick sits on the left. On the right are buttons marked L, M and R for the three receivers, plus Spin and Turbo." width="1360" height="628" loading="lazy" /><figcaption>On a touchscreen, L, M and R do the throwing.</figcaption></figure>
</div>

## The Faultline Tour

Career mode sends your club on a tour of the other seven. Every stop has a house rule. Opening Night needs only 15 yards for a first down, and Heavy Metal needs 25. Red Alert puts the ball at midfield to start the game and after every score. In The Rumble, Aftershock hits earn double charge. It all ends at the Quake Bowl.

A win earns you a medal. You get another for the stop's objective and a third for winning by 10 or more. Bolts buy upgrades to speed, power, hands and turbo. Earn eight medals or a championship and you unlock chrome helmets. Friends can join your club in the middle of a season.

<figure>
  <img src="/images/games/turfquake-tour.webp" alt="The Faultline Tour screen. Seven stops run down the left, from Opening Night to the Quake Bowl, and only the first is open. The card for the Bay City Surge at Pier 99 gives the house rule, first downs take just 15 yards, and two goals: complete 3 passes and win by 10 or more." width="1360" height="765" loading="lazy" />
  <figcaption>Seven stops, and you have to win to move on.</figcaption>
</figure>

## Nothing counts after the whistle

Three extra seconds of hitting only works if they can't change the game. The match runs at [60 ticks a second](https://github.com/nearbycoder/turfquake/blob/main/Assets/Scripts/Core/Match.cs#L8), and Aftershock is defined on that same line as 3 × 60 ticks.

When a play ends, [one function settles everything](https://github.com/nearbycoder/turfquake/blob/main/Assets/Scripts/Core/Match.cs#L329-L416): the yards, the new spot, who has the ball, any score and the clock. Then it starts Aftershock.

[During Aftershock](https://github.com/nearbycoder/turfquake/blob/main/Assets/Scripts/Core/Match.cs#L309-L317), the physics keep running. The game clock doesn't, because it only ticks during live play. A late hit [goes through the same code as any other hit](https://github.com/nearbycoder/turfquake/blob/main/Assets/Scripts/Core/Contact.cs#L164-L182). The only difference is the bookkeeping. It counts as a smash and adds 5 to your charge.

Then [a test](https://github.com/nearbycoder/turfquake/blob/main/Tests/Sim.cs#L39-L45) watches every one of those ticks. If the score changes, the ball's spot moves or the window isn't exactly 180 ticks, it fails. Before 1.0, the simulation played 500 games, 17 of them in overtime, and checked that window after every play.

[Play Turfquake in your browser](https://nearbycoder.github.io/turfquake/play/). The game is about 17 MB and needs WebGL 2. On a phone, play in landscape. On an iPhone or iPad, add it to your Home Screen from Safari, open it from there and wait for "Ready for offline play." After that it works without a connection, as long as the browser keeps its saved data.

The [downloads](https://github.com/nearbycoder/turfquake/releases/latest) cover Windows, Macs with Apple silicon or Intel, Linux and Android 8 or newer. The Windows build is unsigned. The Mac app isn't notarized, so Gatekeeper may block it. There's an iPhone build too, but it's unsigned and meant for developers.

The desktop builds passed a gameplay check on a Mac, under Wine for the Windows version and on emulated Linux. The Android build has only run in an emulator and the iPhone app in a simulator. Real controllers and phones haven't been tested yet.

The uniforms and the football were built in Angelo. The music, the crowd and every hit come out of one sound script.
