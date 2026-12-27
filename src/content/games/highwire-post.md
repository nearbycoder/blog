---
title: "Highwire Post"
summary: "Swing the mail between cliff towns on a strand of silk. Every route you finish leaves a working trolley line behind you, and the first passenger is a goat."
role: "Creator"
genre: "Momentum platformer"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T19:00:05Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/highwire-post/play/"
website: "https://nearbycoder.github.io/highwire-post/"
githubLink: "https://github.com/nearbycoder/highwire-post"
featured: false
accent: "sky"
series: "eight-ways-home"
draft: false
image: "/images/games/highwire-post.webp"
imageAlt: "Pip, a courier in goggles and a long red scarf, swings over misty peaks on a golden strand. Letters flutter out of the satchel."
imageCaption: "Some of the mail gets there."
demoVideos:
  - src: "/videos/games/highwire-post-trailer.mp4"
    title: "Always let go before the mountain"
    caption: "Postmaster Nell tells it in 45 seconds. English captions include the rails, the bell and the last stamp."
    captions: "/captions/highwire-post.vtt"
    poster: "/images/games/highwire-post-poster.webp"
    original: "https://nearbycoder.github.io/highwire-post/media/trailer-720.mp4"
listen:
  src: "/audio/games/highwire-post-7c9bb80193.mp3"
  caption: "Postmaster Nell, on your first day."
  transcript: "First rule of the mountain post. Always let go before the mountain."
---

You've got a packet of yeast, a spool of silk and a very long way down. The bakery opens at six.

[Jump off the post office](https://nearbycoder.github.io/highwire-post/play/).

<figure>
  <img src="/images/games/highwire-post-start.webp" alt="Pip stands on the roof of the Starling post office with a dotted line up to a brass ring. More rings hang over the valley. A card says The Baker's Mile, hold to swing, release on the rise, then hold again." width="1600" height="900" loading="lazy" />
  <figcaption>There aren't any stairs.</figcaption>
</figure>

Hold **Space** and Pip throws a line to the next ring. You swing under it and up the other side. When the little needle at the bottom of the screen gets into the gold, let go. Then hold again for the next one.

That's it really. You can do it with one finger on a phone.

## Wait for the gold

It's tempting to let go early, because you're going really fast at the bottom. Don't.

<figure>
  <img src="/images/games/highwire-post-pair.webp" alt="Two pictures of the same jump. On top, Pip let go early and has dropped onto a rail underneath a red stamp. Below, Pip let go in the gold and is still flying past the clock tower with the stamp already collected." width="1200" height="1250" loading="lazy" />
  <figcaption>These are both just under half a second after letting go of the first ring. Only one of them got the stamp.</figcaption>
</figure>

Let go of the first ring just before the gold and you'll fly 58 pixels before you've dropped back to the height you let go at. Wait for the middle of the gold and it's 285. You get [a push for being in the gold](https://github.com/nearbycoder/highwire-post/blob/42581aa/post/silk.blood#L84-L89), and it's biggest right in the middle.

Tap **X** as you pass under the ring as well. That's a kick, and it makes the swing faster.

If you miss everything there's usually a rail or a roof to land on, and rails are quick. If you miss those too, you lose two seconds and go back to the last post. The letter still gets there.

## You've built a railway

When you deliver the yeast, look up. The line you came in on is still there, and it's got a trolley on it.

<figure>
  <img src="/images/games/highwire-post-goat.webp" alt="Pip stands on top of a red mail trolley running along a yellow cable. A white goat sits on a small platform hanging in front of a clock tower." width="1600" height="900" loading="lazy" />
  <figcaption>The goat's paid. Leave it alone.</figcaption>
</figure>

It isn't just any line. The game checks if you were high or low halfway along each stretch, and [hangs the wire to match](https://github.com/nearbycoder/highwire-post/blob/42581aa/post/service.blood#L137-L144). Your first delivery is the one it keeps, so everyone's mountain is a bit different.

You can ride it. Start the route again and press **W** without holding anything else. If you don't touch another button, the trolley takes the letter all the way to the next town in 27 seconds. You've got 19 if you want the star for being on time. But it does count.

The trolleys earn stamps while you're off doing something else. Spend them at the depot.

<figure>
  <img src="/images/games/highwire-post-depot.webp" alt="The Line depots screen for The Baker's Mile. Second coach is fitted and doubles the fare. Flywheels cost 64 stamps. Signal lamps and Crown service need seals." width="1170" height="740" loading="lazy" />
  <figcaption>Get the second coach. It's twice the goats.</figcaption>
</figure>

There are eight depots with four things to buy in each. You don't need any of them to finish the story.

## The letters come back

You get a spring after the first delivery. Tap **X** in midair and it'll throw you upwards once, and every ring you catch winds it up again. You'll want it. There are chimneys.

Then the roads split, and there's snow, and it gets dark.

<figure>
  <img src="/images/games/highwire-post-night.webp" alt="Pip flies through a purple night sky towards a tower hung with lanterns. Arrows show wind rising underneath, and the word Perfect floats above." width="1600" height="900" loading="lazy" />
  <figcaption>The rings move on this one. Let go while they're going up.</figcaption>
</figure>

Meanwhile somebody's letters keep getting returned. They're all for the same town, high up in the mountains. So it's odd that there's salt on the envelopes.

## Seven lines

You'll need every wire you've made for the last delivery. You plait them together into one long rope and swing across on it.

<figure>
  <img src="/images/games/highwire-post-braid.webp" alt="A paper card titled Braid a rescue line. Seven coloured strands are plaited between two wooden ends. Each of the seven routes has a small graph of its high and low stretches and a number for its place in the order." width="810" height="655" loading="lazy" />
  <figcaption>Those little squiggles are where you flew.</figcaption>
</figure>

The order's up to you. Each wire turns into two stretches of the crossing, with its own highs and lows, so if you change the order you change the course. There are 5,040 ways to do it and you can't pick a wrong one. The [game's own test](https://github.com/nearbycoder/highwire-post/blob/42581aa/tests/braids.mjs) flew every single one.

If you get across, something comes back the other way. I won't tell you what it says.

After that there are 24 Express runs. Some are against the clock, some want you down low ringing bells and some want you as high as you can get.

## If you keep hitting the mountain

Turn on **Breeze** in Settings. It's slower and the gold's wider. **Guided** does the letting go for you, so you only hold one button, and you can finish the whole story that way. There are captions and reduced motion too, and it works with a mouse, a keyboard, a touchscreen or a controller.

[The game's homepage](https://nearbycoder.github.io/highwire-post/) is a folded map. Don't just scroll past it.

Highwire Post was built with Codex. [Blood](https://blood-lang.org/) works out every swing, wire and fare in WebAssembly, 120 times a second. Canvas 2D draws the towns and the scarf. OpenAI ImageGen painted the [mountains, the map and Nell](https://github.com/nearbycoder/highwire-post/blob/42581aa/docs/art-direction.md), and OpenAI Sound made the [mandolins, the bells and her voice](https://github.com/nearbycoder/highwire-post/blob/42581aa/docs/sound.md).

[Highwire Post by nearbycoder](https://github.com/nearbycoder/highwire-post) has MIT-licensed code and [original media](https://github.com/nearbycoder/highwire-post/blob/42581aa/CREDITS.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page.
