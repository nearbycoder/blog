---
title: "Hell House"
summary: "Your sister disappeared when you were nine. Last night, she telephoned. A first-person horror game about a house that has no voice of its own."
role: "Creator"
genre: "First-person horror"
platforms: ["Web"]
engine: "Custom WebGPU"
createdAt: "2026-12-23T05:14:39Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGPU", "JavaScript", "Python", "GitHub Pages"]
link: "https://nearbycoder.github.io/hell-house/play/"
website: "https://nearbycoder.github.io/hell-house/"
githubLink: "https://github.com/nearbycoder/hell-house"
featured: false
accent: "stone"
draft: false
image: "/images/games/hell-house.webp"
imageAlt: "A torch lights a dark corridor lined with framed portraits. A tall, pale figure in a torn dress stands in the middle of it with long arms at its sides."
imageCaption: "You could just not go down there."
---

You were playing hide and seek. You counted to forty, and then you stopped. Nora was seven, and nobody ever found her.

That was thirty years ago. Last night she telephoned. She's still seven.

<figure>
  <img src="/images/games/hell-house-phone.webp" alt="An old rotary telephone on a scratched wooden desk, half in the light of a lamp, beside a sheet of yellowed paper." width="1360" height="765" loading="lazy" />
  <figcaption>The line was cut off long ago.</figcaption>
</figure>

**Hell House** has sudden loud noises, flashing light, being chased, a child in danger, and death. There are settings to reduce the flashing, and one that stops the thing in the house from catching you. You can use them. I won't tell.

## It's listening

[Go in](https://nearbycoder.github.io/hell-house/play/). The front door is already open. Walk with **WASD**, and use **E** to touch, open, hide or answer. **F** is your torch.

**Shift** runs. Think about that one.

The thing in the house [hunts by ear first](https://github.com/nearbycoder/hell-house/blob/main/src/hush.blood#L244-L253), and only then by sight. Every step you take [makes a certain amount of noise](https://github.com/nearbycoder/hell-house/blob/main/src/game.blood#L403), and the game measures it in distance. Crouching carries a little over a meter. Walking carries more than four. Running carries eleven. Walls soften that, and an open line between you makes it worse.

Your torch is the same kind of trade. With it on you can see where you're going, and it can see you from nearly twice as far.

I did leave one kindness in the code. [It tires a little each time it catches you](https://github.com/nearbycoder/hell-house/blob/main/src/hush.blood#L264-L265), up to three times, so the next chase is slightly slower. It would never mention this.

## Something wrong with how it walks

The house is drawn as smoothly as your computer can manage. The thing in it isn't. It only changes its pose [about twelve times a second](https://github.com/nearbycoder/hell-house/blob/main/src/hush.blood#L331-L334), "never quite evenly, so it moves like something being moved."

There's also a mirror in the bathroom, and it works.

<figure>
  <img src="/images/games/hell-house-mirror.webp" alt="A tarnished mirror in a tiled bathroom, lit by a candle. In the reflection a tall pale figure with a wide black mouth stands in front of a bathtub." width="1360" height="765" loading="lazy" />
  <figcaption>You won't like it.</figcaption>
</figure>

## The player who never gets frightened

It's hard to check a horror game when you'd prefer not to be in the room. So two bots do it. [They play the whole story](https://github.com/nearbycoder/hell-house/blob/main/src/bot.blood#L1-L4), using the same controls you have, one to each ending. If a door sticks or a key goes missing, they find out before you do.

Another tool walks through the finished house looking for [surfaces that would flicker](https://github.com/nearbycoder/hell-house/blob/main/tools/flicker.mjs#L1-L2) against each other. In this house, if something flickers, it should be on purpose.

There are two endings. I'm not saying anything about them.

## Pick up

[Play it in your browser](https://nearbycoder.github.io/hell-house/play/) and wear headphones. You need WebGPU, so that's a current Chrome or Edge, Safari 26 or later, or a recent Firefox. Gamepads and touchscreens work too.

It's written in [Blood](https://blood-lang.org/), a programming language that isn't mine, however well it fits. The voices, sound effects, paintings and textures were generated with AI models on my own computer, and no real person's voice or face was used.
