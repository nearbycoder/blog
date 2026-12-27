---
title: "Crumb Brigade"
summary: "Rusk is the heel of a loaf and he's got a breadstick. Parry a pea, hand him the watch and put the jam right behind the butter."
role: "Creator"
genre: "Incremental parry RPG"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T18:26:32Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/crumb-brigade/play/"
website: "https://nearbycoder.github.io/crumb-brigade/"
githubLink: "https://github.com/nearbycoder/crumb-brigade"
series: "one-more-upgrade"
featured: false
accent: "orange"
draft: false
image: "/images/games/crumb-brigade.webp"
imageAlt: "Rusk, a sourdough heel in a red scarf, leads a charge across a banquet table with his breadstick. A pat of butter rides a knife beside him, with a blob of strawberry jam and a peppercorn close behind."
imageCaption: "Rusk, Pat, Bramble and Pepper. Dinner has started without them."
demoVideos:
  - src: "/videos/games/crumb-brigade-trailer.mp4"
    title: "A small heel of sourdough"
    caption: "A nature documentary about bread, 48 seconds long. English captions include the swishes, the crunches and the forks."
    captions: "/captions/crumb-brigade.vtt"
    poster: "/images/games/crumb-brigade-poster.webp"
    original: "https://nearbycoder.github.io/crumb-brigade/media/trailer.mp4"
listen:
  src: "/audio/games/crumb-brigade-1214869aa8.mp3"
  caption: "Rusk, to a pea."
  transcript: "En garde, garden pea!"
---

You're the end of the loaf. The bit nobody wants. You've got a red scarf, a breadstick and a pea rolling straight at you.

[Go and hit it](https://nearbycoder.github.io/crumb-brigade/play/). The first pea stops at the gold ring and waits, so take your time. The next one won't.

<figure>
  <img src="/images/games/crumb-brigade-pea.webp" alt="Rusk stands on a sunlit table with his breadstick raised. A cross green pea is rolling along the middle lane toward a gold ring. A prompt says Parry when the pea reaches the ring." width="1600" height="900" loading="lazy" />
  <figcaption>Everybody starts somewhere.</figcaption>
</figure>

There are three lanes. Get into the right one, then press **Space** as the food reaches the ring. It's **A** on a controller and the big red button on a phone. You can hold it down for an easy catch. Tap it near the middle and you'll get a perfect, which hits harder and knocks loose more crumbs.

Spend the first 42 on **Double Bake**. It takes your breadstick from 12 power to 18.

## Give Rusk the watch

After eight peas, a pat of butter called Captain Pat sails in on a stolen knife. She fights by herself. You're the only one still pressing buttons.

Open **Recipes**, turn to **Clockwork** and get Watch Duty for 72 crumbs.

<figure>
  <img src="/images/games/crumb-brigade-watch.webp" alt="The Clockwork page of the recipe book. Watch Duty costs 72 crumbs and says Auto-parry in Rusk's lane for 60 percent power. Manual play takes priority. The purse holds 75 crumbs." width="946" height="756" loading="lazy" />
  <figcaption>Seventy-five crumbs in the purse. That'll do.</figcaption>
</figure>

Now Rusk parries anything that comes down his lane.

<figure>
  <img src="/images/games/crumb-brigade-auto.webp" alt="Rusk swings his breadstick by himself against a Crouton Scout and the word Guard appears. The Parry button has a small Auto label. Pat is on her knife in the top lane." width="1600" height="900" loading="lazy" />
  <figcaption>Nobody pressed that. The button says Auto.</figcaption>
</figure>

He only hits at 60% power, though, and he [waits until the very last moment](https://github.com/nearbycoder/crumb-brigade/blob/de5d7bb/src/sim/clock.blood#L65-L68), so if you press first, it's your parry. You can let him do the boring ones and still jump in for the perfects.

He won't change lanes yet. That's Lane Scout, for another 108. He won't touch anything with a red trail, either.

<figure>
  <img src="/images/games/crumb-brigade-warning.webp" alt="Plum Pasha, a plum in a white turban, sends a red trail down the middle lane. His card says Undertow, drains 35 rally. A prompt says Parry or ring Rally to interrupt." width="1600" height="900" loading="lazy" />
  <figcaption>Red means it's yours. Watch Duty will stand there and take it.</figcaption>
</figure>

Parry a red one, or ring the **Rally** bell when it's full, and the rival takes 40% more damage for two seconds. When you're tired of catching those, Signal Corps teaches Rusk to do it.

## Butter first, then jam

Bramble's a blob of strawberry jam who's been waiting under the table for somebody to ask her on an adventure. Pat leaves a slick of butter under whoever she hits, and if Bramble's jam lands on it you get a **Jam Trap**. That's three extra crew hits at once.

<figure>
  <img src="/images/games/crumb-brigade-trap.webp" alt="The Soup Sea, with a wave of golden soup behind the table. A Shrimp Corsair disappears in a burst of jam under the words Jam trap and a hit for 205. Rusk has a 78 combo." width="1600" height="900" loading="lazy" />
  <figcaption>An ordinary crew hit here is 41. With the recipe and the scone, the trap's 205.</figcaption>
</figure>

You need the Jam Trap recipe, or you can cook a Slippery Scone and serve that instead. Do both and it's five hits. Then open **Brigade** and look at who's standing where.

<figure>
  <img src="/images/games/crumb-brigade-order.webp" alt="The Brigade page. Captain Pat is on top, Bramble is in the middle and Seer Pepper is at the bottom. Each has buttons to move to another lane." width="946" height="756" loading="lazy" />
  <figcaption>This is the whole puzzle. Three snacks in a line.</figcaption>
</figure>

Your crew take turns from top to bottom and then start again. The butter [dries up after two seconds](https://github.com/nearbycoder/crumb-brigade/blob/de5d7bb/src/sim/combat.blood#L134-L155).

Put Bramble straight after Pat and she gets there in time. Put Pepper between them and she doesn't. Play the same Soup Sea save both ways for a minute and Pat, Bramble, Pepper sets off 14 Jam Traps. Bramble, Pat, Pepper sets off none.

There are two ways out of that. You can swap them for free, or you can learn Slick Deck, which keeps the butter wet for four seconds. Learn that one and even the worst order sets off 11.

That's when it gets good. Brown Butter makes Pat hit 75% harder on somebody who's already covered in jam, so now you want her right behind Bramble. Bramble, Pat, Pepper is the order that got you nothing a minute ago. With the butter staying wet, it gets you both.

You can refund a whole branch for everything you paid, so go and get it wrong first.

## Pull up a chair

If you've only got one hand free, turn on **Follow the lane** in Settings. Rusk moves by himself and you've just got the one button. There's also wider timing, half speed, reduced motion and voice captions. None of them cost you any crumbs.

On a stream, let chat pick the marching order and then don't change it until the boss is done. Save it as a set so you can show them what they did.

If you close the tab, the crumbs keep coming for an hour. The story waits.

There are 20 courses and 90 recipes between you and the other end of the table. One of the places down there is laid and nobody's sitting at it. You'll have to go and find out whose it is.

Crumb Brigade was built with Codex and it's part of a set of incremental games called One More Upgrade. [Blood](https://blood-lang.org/) runs the parries, the crew and the kitchen in WebAssembly, 50 times a second. Canvas 2D draws the table and everybody on it. OpenAI ImageGen made the [original art](https://github.com/nearbycoder/crumb-brigade/blob/de5d7bb/PROVENANCE.md). The strings, the voices and the crunching came from OpenAI Sound.

[Crumb Brigade by nearbycoder](https://github.com/nearbycoder/crumb-brigade) has MIT-licensed code and [original media](https://github.com/nearbycoder/crumb-brigade/blob/de5d7bb/MEDIA.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/crumb-brigade/media/transcript.txt) that describes the pictures too.
