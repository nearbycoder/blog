---
title: "Sapline Express"
summary: "Oren Thimble has one train, one red switch and a whole tree to look after. Learn to blow his whistle, then let him do it."
role: "Creator"
genre: "Incremental railway"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T18:19:55Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/sapline-express/play/"
website: "https://nearbycoder.github.io/sapline-express/"
githubLink: "https://github.com/nearbycoder/sapline-express"
series: "one-more-upgrade"
featured: false
accent: "orange"
draft: false
image: "/images/games/sapline-express.webp"
imageAlt: "Oren, an old mouse in a conductor's cap and red scarf, leans out of a teal and brass engine. It's pulling three glass tanks of glowing sap over a wooden trestle inside a hollow tree."
imageCaption: "Oren Thimble. Forty springs of punching tickets and now he's got a train."
demoVideos:
  - src: "/videos/games/sapline-express-trailer.mp4"
    title: "One switch, one train"
    caption: "Oren narrates 54 seconds of his railway, from the first tank of sap to a tree full of trains in winter. English captions include the lever, the bells and the whistle."
    captions: "/captions/sapline-express.vtt"
    poster: "/images/games/sapline-express-poster.webp"
    original: "https://nearbycoder.github.io/sapline-express/press/trailer.mp4"
listen:
  src: "/audio/games/sapline-express-f1453ec046.mp3"
  caption: "Oren Thimble, when the first bud turns into a stop."
  transcript: "Well, I never. We’ve grown a station!"
---

Oren's railway runs from Honeytap to Heartwood. That's all of it. Two stations, one train and a big red switch.

[Flip the switch](https://nearbycoder.github.io/sapline-express/play/) and the engine takes two tanks of sap across the tree. As soon as they're home, a bud pops up beside the line. Click it, hit **Best fit** and you've got a second train.

In about twenty seconds the whistle's ready. You're going to want to blow it right away.

<figure>
  <img src="/images/games/sapline-express-whistle.webp" alt="Three stations on a slice of tree. Both little engines are bunched together just below Heartwood. The whistle button is lit up and reads Rush 8s." width="1600" height="900" loading="lazy" />
  <figcaption>Like this. Both engines had already left, so neither of them gets any faster until its next trip.</figcaption>
</figure>

## Wait for the platform

A whistle rush makes trains 35% faster for eight seconds. The engine [works out its whole trip as it leaves the station](https://github.com/nearbycoder/sapline-express/blob/13cf635/sim/traffic.blood#L260-L300), though. Whatever happens after that, it's sticking to the plan.

Blow the whistle while the first engine's sitting at Honeytap and it gets to Heartwood and back in 3.5 seconds. Blow it just after the engine pulls out and the trip takes 4.55. That's exactly what it takes with no whistle at all.

So watch the platforms. When most of your trains are parked, press **B**. It's **X** on a controller. On a phone, tap the bell.

Spend your first 72 sap on the Copper boiler while you wait for the next one.

<figure>
  <img src="/images/games/sapline-express-boiler.webp" alt="The Workshop shows the Copper boiler for 72 sap. A line under its description reads Honeytap speed 100 to 120, next 30 seconds 16 to 17 loads, 117 to 127 sap." width="980" height="680" loading="lazy" />
  <figcaption>One more load in the next 30 seconds on this railway. Yours will say something else.</figcaption>
</figure>

That little forecast is worth reading before you buy anything. The Workshop [makes a copy of your railway](https://github.com/nearbycoder/sapline-express/blob/13cf635/site/play/sim.js#L71-L97) and runs the next 30 seconds in Blood twice, once with the part and once without. Your real trains don't move. If a part won't help the tracks you've got right now, you'll find out for free.

## Give Oren the whistle

Open **Bell tower**. The Lark whistle is 84 sap and stretches a rush to 12 seconds. The part after it is the one you're saving for.

<figure>
  <img src="/images/games/sapline-express-keeper.webp" alt="The Bell tower branch in the Workshop with Lark whistle and Bell keeper both fitted. The Bell keeper card says Let Oren ring the whistle automatically whenever it is ready. Nine sap is left." width="980" height="680" loading="lazy" />
  <figcaption>Bell keeper, 134 sap. Fifty-one seconds in and nine sap to our name.</figcaption>
</figure>

Now it's Oren's job.

<figure>
  <img src="/images/games/sapline-express-auto.webp" alt="Pippin's fruit stand has joined Honeytap and Nook Row. Trains are out on all three tracks to Heartwood and the whistle button reads Rush 12s." width="1600" height="900" loading="lazy" />
  <figcaption>Eleven seconds later. Nobody touched the bell.</figcaption>
</figure>

Oren doesn't watch the platforms. He blows it the second it's ready. Leave him to it while you lay track. When you want to time one yourself, switch him off in **Routes**.

## Bring the beetles home

There are 88 parts in the Workshop and some of the best ones are nowhere near each other. Here's a build to work toward.

Get the Bell keeper and Twin chimes, which cuts the wait between whistles from 40 seconds to 30. Then work your way along **Wild neighbours**. You'll pick up the Porter, an engine that's built for beetles. In autumn you can fit the Moth lantern.

Every beetle that gets home [takes a second off the whistle](https://github.com/nearbycoder/sapline-express/blob/13cf635/sim/traffic.blood#L117-L120). The whistle hurries the Porter along. The Porter brings the next beetle.

<figure>
  <img src="/images/games/sapline-express-autumn.webp" alt="Nine stations surround Heartwood in autumn. Long trestles run to Wren Hill and Mistfall. A Porter is on the short track from the beetle stop at Sixpence and the whistle button reads Rush 12s." width="1600" height="900" loading="lazy" />
  <figcaption>Sixpence is the beetle stop at the bottom left. Keep its line short and clear.</figcaption>
</figure>

Run this autumn railway for five minutes and Oren gets in 17 whistles. Take the Moth lantern out, start from the same save and he gets 10.

If you've got apple trains running, add the Rain check from **Market**. A rain delivery doubles what apples pay for the next 12 seconds. On that same save it brought in nearly a quarter more sap.

You can return any part for everything you paid. Try the weird ones.

## Let the whistle throw the switch

Forked tongue lets you lay a second track out of any station. By winter you can fit the Bell linkage and set that fork's schedule to **Rush**.

<div class="project-media-gallery">
  <figure><img src="/images/games/sapline-express-siding.webp" alt="Sunbell's schedule panel. The main line goes to Heartwood and the siding goes to Pippin. Rush is selected and the note says Take the siding during each whistle rush." width="720" height="720" loading="lazy" /><figcaption>Main line home. Siding to Pippin.</figcaption></figure>
  <figure><img src="/images/games/sapline-express-winter.webp" alt="Twelve stations in winter during a rush. A green B sits beside Sunbell and a train with tanks of sap is rolling along the siding toward Pippin." width="1600" height="900" loading="lazy" /><figcaption>B is for the siding. That's sap from Amber Run taking the scenic route.</figcaption></figure>
</div>

A beetle gets home. The whistle blows early. The switch flips over and the next train out of Sunbell goes to Pippin. You used to do that whole thing by hand.

## Bring somebody along

You can play everything with a mouse or by tapping. On a keyboard, **Tab** or the arrows move between stops, **Enter** picks one and **U** opens the Workshop. On a controller, use the D-pad and **A**, with **Y** for the Workshop. **Pause** has captions, high contrast, reduced motion, slower play and a way to turn off the deadlines. You still get every reward.

For a stream, put a map number on the end of the link. [Map 315](https://nearbycoder.github.io/sapline-express/play/?seed=315) starts with the same layout and the same orders for everyone. Have chat play along and see whose Oren gets the whistle first.

It's all right to leave him alone for a while, too. Trains keep working at a quarter of their speed for up to two hours after you close the tab.

If you make it to the credits, look for a letter called **Whistle choir**. It wants loads [arriving during a rush](https://github.com/nearbycoder/sapline-express/blob/13cf635/sim/post.blood#L24-L30), so now you've got to blow the whistle just before the trains get home. Sorry about all that practice.

And if you hear something whistle back from Oren's pocket, that's not a bug.

Sapline Express was built with Codex and it's part of a set of incremental games called One More Upgrade. [Blood](https://blood-lang.org/) runs every train, ticket and beetle in WebAssembly. The wood grain, tracks and moving trains are drawn in Canvas 2D. OpenAI ImageGen made the [original prints](https://github.com/nearbycoder/sapline-express/blob/13cf635/art/PROMPTS.md) that Oren, the engines and the stations were cut from. The music, the voices and the clack of the lever came from OpenAI Sound.

[Sapline Express by nearbycoder](https://github.com/nearbycoder/sapline-express) has MIT-licensed code and [original media](https://github.com/nearbycoder/sapline-express/blob/13cf635/site/licenses/media.txt) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/sapline-express/press/transcript.txt) that describes the pictures too.
