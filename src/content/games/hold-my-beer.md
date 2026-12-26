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
image: "/images/games/hold-my-beer-last-call.webp"
imageAlt: "Two gloved hands hold up two glasses of beer at the end of the universe. A grinning skeleton in a purple hood raises a mug of its own beside an exploding star, and a small robot waves."
imageCaption: "Last call. For everything."
demoVideos:
  - src: "/videos/games/hold-my-beer-trailer-2.mp4"
    title: "The trailer"
    caption: "Twenty-four seconds and thirteen places to spill a drink. Music and sound effects, no talking."
    poster: "/images/games/hold-my-beer-pirates.webp"
    original: "https://nearbycoder.github.io/hold-my-beer/assets/media/trailer.mp4"
listen:
  src: "/audio/games/hold-my-beer-6300869933.mp3"
  caption: "The house band plays while a drink sloshes, a cake goes past and the barkeep offers support."
  transcript: "Welcome to the Loose Tap! Oh, what a save! [laughs] The mop gets a night off!"
---

You have one job. It's in your hand, it's nearly full, and somebody has just thrown a tomato at it.

**Hold My Beer** is a game about not spilling a drink. That's all you have to do. Everybody else is there to stop you.

## One pint, please

[Step up to the bar](https://nearbycoder.github.io/hold-my-beer/?play). You need to keep 45% of a pint for 22 seconds, which sounds easy, and then the regulars start throwing things.

Drag to tilt the glass. Hold **Space**, or **Guard** on a phone, and your other hand comes up to bat away a pretzel, a rubber duck or whatever's next. Your arm gets tired, so save it for when something's about to hit.

<figure>
  <img src="/images/games/hold-my-beer-tomato.webp" alt="A crowded pub with a cheerful bartender and three regulars. One gloved hand holds a pint and the other is up beside it, as a tomato with a ring around it flies in under an Overtime sign." width="1280" height="720" loading="lazy" />
  <figcaption>The tomato is for you.</figcaption>
</figure>

Only just getting away with it pays extra, and the crowd lets you know. If you lose, you get a report. The one for the pub says, "The pretzels have unionized." Then you can watch the worst few seconds again in slow motion, and save the clip.

## It doesn't get easier

There are 52 places to spill a drink. You start with a pub, a barbecue and an airport. Later you're on a bull, in a submarine and in the way of a volcano. In *Udder Space* the aliens have come for the cows. In *Jurassic Pour* you're riding the lizard.

They don't all want the same thing from you. At the beach you lift your glass over the waves. In the submarine, when you hear the ping, nobody moves. The volcano makes the glass too hot to hold, so you have to keep swapping hands. Buddy, the robot, gives you the rule on the way in. Nobody can say they weren't told.

<div class="project-media-gallery">
  <figure><img src="/images/games/hold-my-beer-bull-ring.webp" alt="An angry mechanical bull with a gold ring in its nose faces the player across a padded arena. Signs read Buck Luck, Bull 42 and You 0. A gloved hand holds a pint." width="960" height="540" loading="lazy" /><figcaption>Bull 42, you 0.</figcaption></figure>
  <figure><img src="/images/games/hold-my-beer-farm.webp" alt="A flying saucer with a green alien in it lifts a cow out of a farmyard at night, along with three milk cans. Buddy the robot floats by the barn with a mug on a tray, in front of a farmer in a yellow hat." width="960" height="540" loading="lazy" /><figcaption>The one with the tray is Buddy. The hat belongs to the farmer behind him.</figcaption></figure>
</div>

You can hand your drink to Buddy if you need a second. A second or two is about what you get. Buddy's hands shake, and now and then your drink comes back through the air.

<div class="project-media-gallery">
  <figure><img src="/images/games/hold-my-beer-shark.webp" alt="A gloved hand lifts a pint over a red and white pole at the beach. Behind it, a shark in a red lifeguard cap rides a surfboard past a sign that says Low Tide." width="1280" height="720" loading="lazy" /><figcaption>Over the pole. The shark is the lifeguard.</figcaption></figure>
  <figure><img src="/images/games/hold-my-beer-minecart.webp" alt="Beer pours out of a tilted glass in a mine cart, and a miner with a mustache rides ahead in a cart marked TNT. A sign reads Brakes 5 mi, and Buddy says: I saw nothing. The mop saw everything." width="1280" height="720" loading="lazy" /><figcaption>Buddy is on your side.</figcaption></figure>
</div>

It all ends at the end of the universe, where Death has already got a drink.

There are 13 modes. **Double Fisting** gives you two glasses. **Party Mode** goes around the room on one phone. **Daily Spill** is the same mess for everybody, and **Relaxation** has no timer and nobody throwing anything. You unlock most of the 24 drinks and 24 glasses as you go. One of the glasses is a thimble.

Nobody gets drunk in this game, and there's a switch that takes the alcohol off the menu. The daily one never has any.

## Where the beer goes

You could fill a glass with thousands of tiny balls and let them roll around. A headset has enough to do already.

So the beer is really a surface that leans, a few ripples on top and a count of how much is left. When you jerk the glass, the surface [swings like a weight on a spring](https://github.com/nearbycoder/hold-my-beer/blob/5fa7917/game/liquid.blood#L210-L225), and how fast it swings depends on the glass. A full champagne flute wobbles between four and five times a second. The bucket goes about twice, and takes its time.

Shake it and it froths up straight away, then takes a while to settle. The foam sticks to the side of the glass on the way down. Nobody asked for that. I just like looking at it.

<figure>
  <img src="/images/games/hold-my-beer-slosh.webp" alt="A close view of a pint tipped to one side, with the beer leaning up one wall of the glass and lines of foam left on the other. An angry bull stares over the top of it." width="960" height="540" loading="lazy" />
  <figcaption>Still in the glass. Technically.</figcaption>
</figure>

When the beer gets higher than the rim, something has to decide how much of it leaves. That's [the formula engineers use for water going over a weir](https://github.com/nearbycoder/hold-my-beer/blob/5fa7917/game/liquid.blood#L243-L250), which is a kind of low dam. It works on lager.

## Three shaky regulars

I can't tell if a game's fair by playing it, because I know where the tomato is.

So there are [three pretend players](https://github.com/nearbycoder/hold-my-beer/blob/5fa7917/tools/players.mjs#L7-L11) who aren't perfect. They react late, they miss blocks and their hands shake. The clumsiest one wins about four rounds in five at the start of the game and one in six by the end. The steadiest one still loses some.

There's also [a player who does nothing](https://github.com/nearbycoder/hold-my-beer/blob/5fa7917/tests/campaign.mjs#L11-L15). It stands there holding the glass, in all 52 places. The first three go easy on beginners, so it can get away with it there. After that it has to lose every time. If it ever wins one, that place isn't trying hard enough.

If you lose, another glass is one press away. If you lose the same one three times in a row, you can skip it, unless it's the last one. Nobody will say anything.

## Get off your stool

In a headset, there aren't any menus. You're standing in the pub, and everything you can choose is something you touch. You slap a button on the counter to change your drink, and you pick up the glass when you're ready to go.

<figure>
  <img src="/images/games/hold-my-beer-hands-counter.webp" alt="The pub seen from a step back, through an emulated headset. A wooden counter has colored buttons marked Rules, Drink, Fit me, More, Glass and Training around a pint, and a gloved hand reaches over it." width="1280" height="720" loading="lazy" />
  <figcaption>These are the menus.</figcaption>
</figure>

If you go in through [the front door](https://nearbycoder.github.io/hold-my-beer/) on your first visit, Buddy takes you through the moves. One of them is spilling some on purpose.

After that, wander off. There's a jukebox to slap, which has a house band on it now, and balls to throw at a target. You can walk around all 52 places too, drink in hand. If you leave in the middle of a round, the trouble comes with you.

If the bar's too high, push **Fit me** and pull the red handle, and it comes down to meet you. You can also play with the bar standing on your own table, but then the jukebox stays at the pub.

All of that's been tested on a pretend Quest 3 and not a real one yet. Please don't try it with a real drink.

## Last orders

[Play it in your browser](https://nearbycoder.github.io/hold-my-beer/?play), on a computer or a phone. You need WebGL 2, and your progress is saved on your device. I've only tested it in Chrome so far, so Safari and Firefox are a bit of an adventure.

The sound effects, the house band, the barkeep's voice and the trailer music were made with AI tools. The other three tunes on the jukebox are written in code. You can turn the band, the barkeep and everything else down separately, and the barkeep has captions. The code is [on GitHub](https://github.com/nearbycoder/hold-my-beer) under the MIT license, and it's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr).
