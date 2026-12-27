---
title: "Starbell Foundry"
summary: "The last bell foundry is a pinball machine. Bounce a molten star off the bumpers, cast a bell with it, then fit little machines that play the table for you."
role: "Creator"
genre: "Incremental pinball"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T19:07:11Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/starbell-foundry/play/"
website: "https://nearbycoder.github.io/starbell-foundry/"
githubLink: "https://github.com/nearbycoder/starbell-foundry"
series: "one-more-upgrade"
featured: false
accent: "amber"
draft: false
image: "/images/games/starbell-foundry.webp"
imageAlt: "A bellmaker in a red scarf guides a glowing star along a bronze rail and up into a huge green and gold bell. The foundry behind looks like a pinball table."
imageCaption: "That's not how you're supposed to make a bell. It works, though."
demoVideos:
  - src: "/videos/games/starbell-foundry-trailer.mp4"
    title: "The city's alarm clock"
    caption: "Iona shows you round in 46 seconds. English captions include the clanks, the steam and the bell that answers back."
    captions: "/captions/starbell-foundry.vtt"
    poster: "/images/games/starbell-foundry-poster.webp"
    original: "https://nearbycoder.github.io/starbell-foundry/media/starbell.mp4"
listen:
  src: "/audio/games/starbell-foundry-fe44c66e3e.mp3"
  caption: "Iona, who runs the foundry."
  transcript: "Pull the spring. Let's see what kind of star we've caught."
---

The whole city's asleep and it won't wake up without its bells. There's one foundry left that can make them. It's a pinball machine.

[Pull the spring](https://nearbycoder.github.io/starbell-foundry/play/). That's a star you've just fired. Don't drop it.

<figure>
  <img src="/images/games/starbell-foundry-quay.webp" alt="A bronze and green pinball table called Low Quay. A white hot star flies past the round bumpers towards the flippers. A bell hangs at the top with Pour 36 under it, and a teal Pour button is lit on the right." width="1600" height="900" loading="lazy" />
  <figcaption>Four bumpers in a row and the bell's ready. Press Pour.</figcaption>
</figure>

Hold **Space** and let go to launch, then flip with the left and right arrows. Hit three bumpers and the bell at the top lights up. You can aim for it, or press **Pour** and the star goes up there by itself.

Every bumper puts metal in the pot. When you pour, you get what's in it.

## Buy the hammer

You need 205 ingots for the **Apprentice Hammer**. Get that before anything else.

<figure>
  <img src="/images/games/starbell-foundry-workshop.webp" alt="The Workshop with nothing fitted yet. Apprentice Hammer is picked and costs 205 ingots. It turns 2 ore into 3 ingots every 3 seconds. Spring Winder and Auto-flippers are further down the list." width="980" height="750" loading="lazy" />
  <figcaption>There are 96 things in here. Start at the top.</figcaption>
</figure>

It bangs away in the corner turning ore into ingots, and it keeps going while you're in the shop. Then get the **Spring Winder**, which launches the star for you, and **Auto-flippers**, which do exactly what you think.

Now take your hands off. With those three and three other cheap parts fitted, the table made 14,695 ingots in five minutes with nobody touching it.

## Don't pour it yet

There's a switch on the right that says **Cool**. Press **C** and it says **Hot**.

<figure>
  <img src="/images/games/starbell-foundry-hot.webp" alt="A red pinball table called Kiln Row with two stars in play. The switch on the right is set to Hot and the pot is 151. Iona says to switch back to Cool to bank it." width="1600" height="900" loading="lazy" />
  <figcaption>You could have 151 right now. You could also have more than that.</figcaption>
</figure>

On Hot, the bell doesn't take the metal. It throws the star back at you, [the pot goes up by about a third](https://github.com/nearbycoder/starbell-foundry/blob/656c49a/src/economy.blood#L310-L321), and every bumper pays double for three seconds. Then you switch back to Cool and bank it. If the star goes down the drain first, the pot's gone.

So is it worth it? A pretend player who flips late and misses a lot had 60 goes at the first table, three minutes each time. Pouring straight away, they got about 73 ingots a pour. With one hot pass first it was 212. They dropped the star just as often and lost more when they did, and they still ended up with 40% more ingots.

You do pour half as often, though, and each district wants a certain number of pours. When you've got enough metal and you just need the pours, stay on Cool.

## Six districts

Hang the bell and some of the windows light up. Then you get a new table with a new job to do.

<figure>
  <img src="/images/games/starbell-foundry-garden.webp" alt="A green pinball table called Glass Gardens covered in leaves. Two stars are in play, the chain is at 8 and a sign says Jackpot, plus 102." width="1600" height="900" loading="lazy" />
  <figcaption>The middle bumper won't stay still on this one.</figcaption>
</figure>

One wants you to hit things while they're hot. Another wants you to send stars round the outside. The bells you've made hang on the table as well, so you can hit those.

Hit eight bumpers without stopping and you get a jackpot. Hit enough of them and a second star comes out. You can get up to four.

<figure>
  <img src="/images/games/starbell-foundry-stars.webp" alt="A deep blue pinball table called Tide Observatory with constellations on it. Three stars bounce around at once and a sign says Jackpot, plus 189." width="1600" height="900" loading="lazy" />
  <figcaption>Good luck watching all of them.</figcaption>
</figure>

This is where a chat can help. Somebody shouts hot or cool and you have to do it.

If you've bought the wrong parts, take them back. You get everything you paid.

## If you're bad at pinball

That's fine. **Aim assist** is there, and you can slow the whole game down to 60% and it pays the same. Hold a flipper up to catch the star on it, wait for the dotted line to point at something good and let go.

There are captions and reduced motion in Settings. It works with touch, a mouse, a keyboard or a controller. When you close the tab the machines carry on at a quarter speed for two hours.

After you've hung a few bells you'll hear one that isn't yours. I'm not telling you where it's coming from. There's also a lock on [the game's homepage](https://nearbycoder.github.io/starbell-foundry/), and it opens if you play it the right tune.

Starbell Foundry was built with Codex and it's part of a set of incremental games called One More Upgrade. [Blood](https://blood-lang.org/) works out every bounce in WebAssembly, 240 times a second. Canvas 2D draws the table. OpenAI ImageGen made the [original art](https://github.com/nearbycoder/starbell-foundry/blob/656c49a/studio/art/prompts.json), and OpenAI Sound made the [music, the voices and the clanking](https://github.com/nearbycoder/starbell-foundry/blob/656c49a/studio/sound.json).

[Starbell Foundry by nearbycoder](https://github.com/nearbycoder/starbell-foundry) has MIT-licensed code and [original media](https://github.com/nearbycoder/starbell-foundry/blob/656c49a/CREDITS.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/starbell-foundry/media/transcript.txt) that describes the pictures too.
