---
title: "Only Blood"
summary: "You're inside a living body and it's filling with blood. Climb from the heel to the top of the skull, and don't look down, because that's where you'll be."
role: "Creator"
genre: "Climbing"
platforms: ["Web"]
engine: "Custom WebGL2"
createdAt: "2026-12-23T01:09:01Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGL2", "JavaScript", "GitHub Pages"]
link: "https://nearbycoder.github.io/only-blood/play/"
website: "https://nearbycoder.github.io/only-blood/"
githubLink: "https://github.com/nearbycoder/only-blood"
featured: false
accent: "rose"
draft: false
image: "/images/games/only-blood.webp"
imageAlt: "A small climber stands on a purple neuron beside a huge bloodshot eyeball. The title says Cerebrum, the brain, a red figure at the left is filled to the neck, and the height reads 164.8 cm."
imageCaption: "The last fifteen centimeters. It's watching."
---

You're inside somebody. They're alive, and they're filling with blood. The only way out is the top of the skull.

**Only Blood** is a climbing game, and it's the kind where falling is the point. You start in the heel. Slip near the brain and you can end up back in the heel, along with all the blood you just fell past.

## Mind the organs

[Start climbing](https://nearbycoder.github.io/only-blood/play/). You move and look like in most games, and **Space** jumps, then jumps again in the air. A short fall can be caught. Past about ten meters, nothing's catching you.

There are ten regions, and the body doesn't hold still for any of them.

<div class="project-media-gallery">
  <figure><img src="/images/games/only-blood-gut.webp" alt="The climber jumps between folds of red gut wall and round growths. The title says Intestina, the gut, and the height reads 74.7 cm." width="1280" height="720" loading="lazy" /><figcaption>The gut squeezes in slow waves. Stand still and it carries you off the edge.</figcaption></figure>
  <figure><img src="/images/games/only-blood-heart.webp" alt="The climber hangs in the air between a spine and a long pale rib. The title says Cor, the heart, and the height reads 134.9 cm." width="1280" height="720" loading="lazy" /><figcaption>The heart. Its valves are your platforms, and every eight beats each one folds away.</figcaption></figure>
</div>

In the lungs, the air sacs swell and lift you when the body breathes in. In the belly, cut arteries spurt on every heartbeat, hard enough to throw you ten meters up. That's the elevator.

Every body is made from a blood type and four digits, like `O− 4F2A`. Give somebody yours and they'll climb the same one. There's also a body of the day. Get out, and the next one is bloodier.

<figure>
  <img src="/images/games/only-blood-title.webp" alt="The title screen spells Only Blood in tall dripping red letters over a dark body wall. The menu offers Climb, body B− C786, Another body, Today's body, Settings and About." width="1360" height="765" loading="lazy" />
  <figcaption>B− C786. A pleasure to meet you.</figcaption>
</figure>

## Jump on the beat

Nothing in this game beats on a timer. There's [a working heart](https://github.com/nearbycoder/only-blood/blob/main/core/physio.blood#L1-L8) in it, with four chambers and four valves, worked out 2,000 times for every second you play.

Everything that pulses is reading that one heart. The arteries, the valves, the thump in your headphones and the monitor in the corner all agree, because there's only one answer to agree on. If you climb badly and the body panics, its heart speeds up and all of it speeds up with it.

So [jumping on the beat](https://github.com/nearbycoder/only-blood/blob/main/core/player.blood#L311-L316) takes you 10% faster off the ground. The pulse also needs time to travel. The [game asks](https://github.com/nearbycoder/only-blood/blob/main/core/player.blood#L217-L221) how far you are from the heart, so in the heel the beat reaches you nearly three seconds late.

It's a game and not a medical model. The pressures are healthy. The furniture has been moved around for climbing.

## Can it be done?

Random bodies are only fair if there's a way up. So [a bot climbs 120 of them](https://github.com/nearbycoder/only-blood/blob/main/tools/climb.mjs) every time the game is published. It gets to practice, with the blood held back. If it gets stuck in even one, that version doesn't go out.

It has never complained about the smell.

## Climb out

[Play it in your browser](https://nearbycoder.github.io/only-blood/play/) with a keyboard and mouse, a gamepad or a touchscreen. It needs WebGL 2 and is made for current desktop browsers. Settings has a practice mode, and a switch for less shake and flashing.

All the sound is made while you play. There are no recordings, models or image files in it. The name is also the recipe: it's written in a programming language called [Blood](https://blood-lang.org/), which isn't mine.
