---
title: "Hold My Beer"
summary: "You have one job. Keep the drink in the glass while pretzels, a volcano and a very big lizard try to get it out."
role: "Creator"
genre: "Physics comedy"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T04:40:08Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebXR", "WebGL2", "JavaScript", "Node.js", "GitHub Pages"]
link: "https://nearbycoder.github.io/hold-my-beer/?play"
website: "https://nearbycoder.github.io/hold-my-beer/"
githubLink: "https://github.com/nearbycoder/hold-my-beer"
featured: false
accent: "yellow"
draft: false
image: "/images/games/hold-my-beer.webp"
imageAlt: "A gloved hand holds up a glass of beer at the end of the universe. A grinning skeleton in a purple hood raises a mug of its own beside an exploding star and a cracked planet."
imageCaption: "Last call. For everything."
demoVideos:
  - src: "/videos/games/hold-my-beer-trailer.mp4"
    title: "The trailer"
    caption: "Twenty-four seconds and thirteen places to spill a drink. Music and sound effects, no talking."
    poster: "/images/games/hold-my-beer-party.webp"
    original: "https://nearbycoder.github.io/hold-my-beer/assets/media/trailer.mp4"
---

You have one job. It's in your hand, it's nearly full, and somebody has just thrown a tomato at it.

**Hold My Beer** is a game about not spilling a drink. That's all you have to do. Everybody else is there to stop you.

## One pint, please

[Step up to the bar](https://nearbycoder.github.io/hold-my-beer/?play). You need to keep 45% of a pint for 22 seconds, which sounds easy, and then the regulars start throwing things.

Drag to tilt the glass. Hold **Space**, or **Guard** on a phone, and your other hand comes up to bat away a pretzel, a rubber duck or whatever's next. Your arm gets tired, so save it for when something's about to hit.

<figure>
  <img src="/images/games/hold-my-beer-pub.webp" alt="A crowded pub with a cheerful bartender and three regulars. A hand in the foreground holds a pint, and a tomato with an orange ring around it is flying in." width="1280" height="720" loading="lazy" />
  <figcaption>The tomato is for you.</figcaption>
</figure>

If you lose, you get a report. The one for the pub says, "The pretzels have unionized." Then you can watch the worst few seconds again in slow motion, and save the clip.

## It doesn't get easier

There are 52 places to spill a drink. You start with a pub, a barbecue and an airport. Later you're on a bull, in a submarine and in the way of a volcano. In *Udder Space* the aliens have come for the cows. In *Jurassic Pour* you're riding the lizard.

<div class="project-media-gallery">
  <figure><img src="/images/games/hold-my-beer-bull.webp" alt="An angry mechanical bull with a ring in its nose faces the player across a padded arena. Signs read Buck Luck, Bull 42 and You 0. The hand is holding a champagne flute." width="1280" height="720" loading="lazy" /><figcaption>Bull 42, you 0.</figcaption></figure>
  <figure><img src="/images/games/hold-my-beer-ufo.webp" alt="A flying saucer lifts a cow out of a farmyard at night. A robot in a yellow hat stands by the barn with a mug on a tray, and the hand holds a glass of iced tea." width="1280" height="720" loading="lazy" /><figcaption>The robot's name is Buddy.</figcaption></figure>
</div>

You can hand your drink to Buddy if you need a second. A second is about what you get. Buddy's hands shake, and now and then your drink comes back through the air.

It all ends at the end of the universe, where Death has already got a drink.

There are 13 modes. **Double Fisting** gives you two glasses. **Party Mode** goes around the room on one phone. **Daily Spill** is the same mess for everybody, and **Relaxation** has no timer and nobody throwing anything. You unlock most of the 24 drinks and 24 glasses as you go. One of the glasses is a thimble.

Nobody gets drunk in this game, and there's a switch that takes the alcohol off the menu. The daily one never has any.

## Where the beer goes

You could fill a glass with thousands of tiny balls and let them roll around. A headset has enough to do already.

So the beer is really one flat surface that leans, and a count of how much is left. When you jerk the glass, the surface [swings like a weight on a spring](https://github.com/nearbycoder/hold-my-beer/blob/main/game/liquid.blood#L176-L192), and how fast it swings depends on the glass. A full champagne flute wobbles between four and five times a second. The bucket goes about twice, and takes its time.

<div class="project-media-gallery">
  <figure><img src="/images/games/hold-my-beer-flute.webp" alt="A hand holds a slim champagne flute of peach-colored iced tea in front of crates of fireworks and a nervous rocket. A sign reads Safety First." width="1280" height="720" loading="lazy" /><figcaption>Nervous.</figcaption></figure>
  <figure><img src="/images/games/hold-my-beer-bucket.webp" alt="The same hand holds a big metal bucket. Drops of blue liquid fall from it as a parcel flies in." width="1280" height="720" loading="lazy" /><figcaption>Not nervous. Still leaking.</figcaption></figure>
</div>

When the beer gets higher than the rim, something has to decide how much of it leaves. That's [the formula engineers use for water going over a weir](https://github.com/nearbycoder/hold-my-beer/blob/main/game/liquid.blood#L198-L207), which is a kind of low dam. It works on lager.

## Three shaky regulars

I can't tell if a game's fair by playing it, because I know where the tomato is.

So there are [three pretend players](https://github.com/nearbycoder/hold-my-beer/blob/main/tools/players.mjs#L7-L11) who aren't perfect. They react late, they miss blocks and their hands shake. The clumsiest one wins three rounds in four at the start of the game and one in ten by the end. The steadiest one still loses some.

There's also [a player who does nothing](https://github.com/nearbycoder/hold-my-beer/blob/main/tests/campaign.mjs#L11-L15). It stands there holding the glass, in all 52 places. The first three go easy on beginners, so it can get away with it there. After that it has to lose every time. If it ever wins one, that place isn't trying hard enough.

If you lose the same one three times in a row, you can skip it, unless it's the last one. Nobody will say anything.

## Get off your stool

In a headset, there aren't any menus. You're standing in the pub, and everything you can choose is something you touch. You slap a button on the counter to change your drink, and you pick up the glass when you're ready to go.

<div class="project-media-gallery">
  <figure><img src="/images/games/hold-my-beer-hands-swat.webp" alt="The view through an emulated headset. One gloved hand holds a pint and the other comes up beside it as a pretzel flies in. A board over the bar reads Swat the pretzels." width="1280" height="720" loading="lazy" /><figcaption>This is the training.</figcaption></figure>
  <figure><img src="/images/games/hold-my-beer-hands-counter.webp" alt="The pub seen from a step back, in the same emulated headset. A wooden counter has colored buttons marked Rules, Drink, Fit me, More, Glass and Training around a pint, and a gloved hand reaches over it." width="1280" height="720" loading="lazy" /><figcaption>These are the menus.</figcaption></figure>
</div>

If you go in through [the front door](https://nearbycoder.github.io/hold-my-beer/) on your first visit, Buddy takes you through the moves. One of them is spilling some on purpose.

After that, wander off. There's a jukebox to slap, and balls to throw at a target. You can walk around all 52 places too, drink in hand. If you leave in the middle of a round, the trouble comes with you.

If the bar's too high, push **Fit me** and pull the red handle, and it comes down to meet you. You can also play with the bar standing on your own table, but then the jukebox stays at the pub.

All of that's been tested on a pretend Quest 3 and not a real one yet. Please don't try it with a real drink.

## Last orders

[Play it in your browser](https://nearbycoder.github.io/hold-my-beer/?play), on a computer or a phone. You need WebGL 2, and your progress is saved on your device. I've only tested it in Chrome so far, so Safari and Firefox are a bit of an adventure.

The sound effects and the trailer music were made with an AI tool, and the jukebox tunes are written in code. The code is [on GitHub](https://github.com/nearbycoder/hold-my-beer) under the MIT license, and it's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr).
