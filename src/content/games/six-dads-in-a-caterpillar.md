---
title: "Six Dads in a Caterpillar"
summary: "Pip entered six dads in the school sack race. Make Bruno jump and you've got 2.5 seconds to regret it before her dad jumps too."
role: "Creator"
genre: "Physics platformer"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T09:36:53Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/six-dads-in-a-caterpillar/play/"
website: "https://nearbycoder.github.io/six-dads-in-a-caterpillar/"
githubLink: "https://github.com/nearbycoder/six-dads-in-a-caterpillar"
featured: false
accent: "lime"
draft: false
image: "/images/games/six-dads-in-a-caterpillar.webp"
imageAlt: "Six men in one long green caterpillar suit run past the bunting at Willow School. The dad in front is already over the hurdle. The gray-haired dad in back looks alarmed."
imageCaption: "Pip was eight when she entered six dads in the sack race. They had one sack."
demoVideos:
  - src: "/videos/games/six-dads-in-a-caterpillar-trailer.mp4"
    title: "One more shoe"
    caption: "Pip calls the race in 43 seconds of gameplay. English captions cover the commentary, the dads and the trombone on the way down."
    captions: "/captions/six-dads-in-a-caterpillar.vtt"
    poster: "/images/games/six-dads-in-a-caterpillar-poster.webp"
    original: "https://nearbycoder.github.io/six-dads-in-a-caterpillar/media/trailer.mp4"
listen:
  src: "/audio/games/six-dads-in-a-caterpillar-3bf60e3332.mp3"
  caption: "Pip, all grown up, explains what just happened to her dad."
  transcript: "That jump was two and a half seconds ago."
---

Here's a picture of five dads winning the sack race at Willow School.

<figure>
  <img src="/images/games/six-dads-in-a-caterpillar-lights.webp" alt="Five lights glow on the finish arch. Len, number six, is rising toward the bottom of the sign with his shoes just short of the white line. Pip has her camera ready." width="1600" height="900" loading="lazy" />
  <figcaption>1:03.73. The guy with the medal has already picked it up.</figcaption>
</figure>

The sixth dad's name is Len. Give him another three hundredths of a second and he'll hit his head on the sign.

<figure>
  <img src="/images/games/six-dads-in-a-caterpillar-slide.webp" alt="All six dads lie on their backs in the green suit, sliding away from the finish down a red chute. The counter is back to zero out of six." width="1600" height="900" loading="lazy" />
  <figcaption>1:05.41. They're headed back to the cake stall.</figcaption>
</figure>

Len's the one who takes all the pictures at field day. His daughter Pip would like to have one with him in it. So this year she's borrowed his camera and entered him in the race. He's the tail.

## Your job is Bruno

He's the one with the mustache and the two red pom-poms. [Hold **D** to jog](https://nearbycoder.github.io/six-dads-in-a-caterpillar/play/). Hold **Space** to bend his knees. Let go when his shoes get to the three chalk marks. A quick press will get him over the first pool noodle.

Half a second later Dev jumps. Then Kit, Rafi, Gus and finally Len.

<figure>
  <img src="/images/games/six-dads-in-a-caterpillar-wave.webp" alt="Bruno and Rafi are in the air over two different stacks of straw. Gold stripes and half-second countdowns mark Kit and Len farther back in the suit." width="1600" height="900" loading="lazy" />
  <figcaption>Two jumps traveling through the same caterpillar. You've got one space bar.</figcaption>
</figure>

There's a neat bit of arithmetic in [the race code](https://github.com/nearbycoder/six-dads-in-a-caterpillar/blob/8caed2f/game/race.blood#L5-L12). Bruno jogs at 200 pixels a second. The dads are 100 pixels apart. Leave well enough alone and the next pair of shoes takes off from just about the same piece of chalk.

Now pull the drawstring with **Shift**. The dads bunch up. The half second stays exactly the same.

The [Blood simulation](https://github.com/nearbycoder/six-dads-in-a-caterpillar/blob/8caed2f/game/race.blood#L105-L146) records how hard Bruno jumped. Len reads that number 300 ticks later, wherever he happens to be. If he's in the air when it's his turn, tough luck. He doesn't get to save it for when he lands.

<div class="project-media-gallery">
  <figure><img src="/images/games/six-dads-in-a-caterpillar-cake.webp" alt="Bruno ducks under the red and white awning while the middle of the suit climbs onto a table of 25-cent cakes." width="1600" height="900" loading="lazy" /><figcaption>Dev can see the cake. It's the awning you want to keep an eye on.</figcaption></figure>
  <figure><img src="/images/games/six-dads-in-a-caterpillar-roof.webp" alt="The dads stretch across the wooden steps beside the press box. Bruno has cleared the top step while Len is still at the bottom." width="1600" height="900" loading="lazy" /><figcaption>Get Bruno up a step and you've got five more dads to get up that step.</figcaption></figure>
</div>

## You can catch that slide

As soon as Len hits his head, take your finger off **D** and hold **A** and **Shift** together. Stay on both even as the lights go out. Once you're down past the top of the chute the suit can catch on a step.

When you see **Caught!**, switch from **A** to **D**, crouch with the string still tight, then let go of **Space** and **Shift** together.

<figure>
  <img src="/images/games/six-dads-in-a-caterpillar-rebound.webp" alt="On a second run Bruno springs off the step toward the low arch. The suit is upright again and the message reads Caught! Release Shift to spring forward." width="1600" height="900" loading="lazy" />
  <figcaption>Same bonk. This time they're climbing again at 1:05.91. All six are across at 1:11.77.</figcaption>
</figure>

On a phone, tap **Jog** once and keep a thumb over **Hop**. Hold **Brake** and **Bunch** together for the catch. With a mouse you can hold the left button on the track to crouch and release to hop. Holding **Brake** alone catches a slide with the mouse. On a controller, steer right, hop with **A** and catch with **X** and **B**.

For a stream, let everybody in chat pick a dad. You can [try a hop and talk to all six](https://nearbycoder.github.io/six-dads-in-a-caterpillar/#dads) before the race. Five will talk back. Rafi, number four, holds up signs. Ask him twice.

Then see who'll take Len.

Six Dads in a Caterpillar was built with Codex and [Blood](https://blood-lang.org/) compiled to WebAssembly. OpenAI ImageGen made the field day paintings. The legs, sneakers and stitches pulling apart between dads are drawn in Canvas 2D. OpenAI Sound made the voices, music and effects.

[Six Dads in a Caterpillar by nearbycoder](https://github.com/nearbycoder/six-dads-in-a-caterpillar) has MIT-licensed code. The original media is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are compressed for this page. [Cast and credits](https://github.com/nearbycoder/six-dads-in-a-caterpillar/blob/8caed2f/NOTICE.md).
