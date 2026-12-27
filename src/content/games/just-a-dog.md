---
title: "Just a Dog"
summary: "The birthday girl wants a balloon animal. You have two gloves and one long red balloon. She's brought a picture of Cerberus."
role: "Creator"
genre: "Physics puzzle"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T09:36:49Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/just-a-dog/play/"
website: "https://nearbycoder.github.io/just-a-dog/"
githubLink: "https://github.com/nearbycoder/just-a-dog"
featured: false
accent: "red"
draft: false
image: "/images/games/just-a-dog.webp"
imageAlt: "Two white gloves hold up a red balloon dog at a fairground stall. One head looks worried, one has its tongue out and one is scowling. A little girl in a party hat leans over the counter."
imageCaption: "The one in the middle is delighted with how this is going."
demoVideos:
  - src: "/videos/games/just-a-dog-trailer.mp4"
    title: "Last order of the night"
    caption: "A 46-second visit to the booth, filmed in the game. English captions cover the voices, squeaks, collar bell and one very loud pop."
    captions: "/captions/just-a-dog.vtt"
    poster: "/images/games/just-a-dog-poster.webp"
    original: "https://nearbycoder.github.io/just-a-dog/media/trailer.mp4"
listen:
  src: "/audio/games/just-a-dog-6156f95de3.mp3"
  caption: "The clown tries to find a leak."
  transcript: "Which head is making that noise?"
---

You know the little twist you put in a balloon to make a dog's nose? The one you have to hold while you make the ears?

Which hand did you plan on making the ears with?

<figure>
  <img src="/images/games/just-a-dog-loose.webp" alt="A worried face has appeared at the end of a long red balloon. Both gloves are off the rubber and an orange ring is closing around the twist marked Catch!" width="1440" height="810" loading="lazy" />
  <figcaption>That's a perfectly good nose for about another half second.</figcaption>
</figure>

It's closing time at the balloon stand in the Underworld. One kid left. It's her birthday and she'd like you to make her dog. She's even brought [a picture you can unfold](https://nearbycoder.github.io/just-a-dog/#story).

The dog on the front is also the dog on the other two panels.

## Put a finger on it

[Start a balloon](https://nearbycoder.github.io/just-a-dog/play/) and point at the gold ring. Hold **A** with your little finger and give the mouse wheel one click up. Leave that finger there. Move over to the next ring, hold **D** and roll the wheel down a click.

<figure>
  <img src="/images/games/just-a-dog-first-fold.webp" alt="The left glove pinches the spiral behind the snout. The right glove holds a second twist above it. A dotted loop shows where to fold the rubber back." width="1440" height="810" loading="lazy" />
  <figcaption>The bit between your hands is going to be two ears.</figcaption>
</figure>

Bring the second spiral back to the first one. When you see **Lock**, roll up once. Now take both hands off. He stays put.

Missed the catch in that first picture? Pinch the spiral while there's still orange around it. If you're holding two twists and one gets away, keep a finger on the one you saved. You can remake the other half right there.

There's a [tiny countdown in the Blood code](https://github.com/nearbycoder/just-a-dog/blob/90bade8/game/dog.blood#L383-L390). A loose twist on the first head lasts 93 ticks. At 60 ticks a second that's 1.55 seconds. Each finished piece takes seven ticks off the next rescue. And [the rubber comes undone one twist at a time](https://github.com/nearbycoder/just-a-dog/blob/90bade8/game/dog.blood#L702-L730), starting at the loose end.

On a phone, tap to leave a glove in place. Tap the first spiral again to fold. If you're playing entirely on the keyboard, **Shift** finds the next mark and **W** and **S** roll right and left. On a controller, tap **X** and **A** for the gloves and roll with the bumpers.

## The middle head has some air to spare

There's only one balloon. To fill the third head you have to let some air out of the second one.

<div class="project-media-gallery">
  <figure><img src="/images/games/just-a-dog-collar.webp" alt="One glove guards the left neck. The other holds a brass heart open. Air moves from the big grinning head to the small scowling one." width="1440" height="810" loading="lazy" /><figcaption>Hold the left neck. Roll the heart to the left and watch the two little bars.</figcaption></figure>
  <figure><img src="/images/games/just-a-dog-return.webp" alt="Both pressure bars are mint on the return swing. The right head is much larger and the collar prompt has changed from Wait to Close!" width="1440" height="810" loading="lazy" /><figcaption>Both bars lit up once already. Here's your second chance. Roll right.</figcaption></figure>
</div>

If you miss it, the most useful thing you can do is sit still. Keep the left neck pinched. The air goes too far, turns around and comes back through the same sweet spot.

Which brings us to the foot pump. You can leave it alone for the whole order.

<div class="project-media-gallery">
  <figure><img src="/images/games/just-a-dog-tail.webp" alt="All three heads and four feet are in place. The end of the balloon trails across the counter beside the gold heart on the collar." width="1440" height="810" loading="lazy" /><figcaption>Leave a little rubber for the tail.</figcaption></figure>
  <figure><img src="/images/games/just-a-dog-thread.webp" alt="One glove holds the collar open and the other threads the curled end of the balloon through the ring." width="1440" height="810" loading="lazy" /><figcaption>A use for the hole in the middle of a heart.</figcaption></figure>
</div>

Try this one on a stream. Six visible ears, zero pumps. Let chat count the ears. If you've made the back legs so long that the last cheek goes soft, **U** aims at the last seam. Pinch it, roll left and make the legs a little shorter. You get some air back.

Then he has to stand up for three beats without either glove holding him.

<figure>
  <img src="/images/games/just-a-dog-wrong-neck.webp" alt="Two beats have lit up. The left cheek is swelling and flashing Catch! while a glove reaches toward the angry head on the right." width="1440" height="810" loading="lazy" />
  <figcaption>One. Two. Your other left.</figcaption>
</figure>

**Save photo** keeps the dog you actually made. The [Canvas 2D drawing code](https://github.com/nearbycoder/just-a-dog/blob/90bade8/site/play/paint.js) puts the faces and highlights on the rubber as it stretches. The amounts of air in those three cheeks come from [Blood](https://blood-lang.org/) running as WebAssembly.

Just a Dog was made with Codex. OpenAI ImageGen made the booth, gloves and family photo. OpenAI Sound made the voices, music and effects. There's also a [descriptive transcript of the trailer](https://github.com/nearbycoder/just-a-dog/blob/90bade8/docs/trailer.md).

[Just a Dog by nearbycoder](https://github.com/nearbycoder/just-a-dog) has MIT-licensed code and [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) original media. The stills, poster and film are compressed here. [Full credits](https://github.com/nearbycoder/just-a-dog/blob/90bade8/CREDITS.md).
