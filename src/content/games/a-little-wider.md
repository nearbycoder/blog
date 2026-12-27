---
title: "A Little Wider"
summary: "A penny buys a knight in a dental chair. Walk his two spring props to the back of a sleeping dragon's mouth and bring out the popcorn."
role: "Creator"
genre: "Physics platformer"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T09:46:12Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/a-little-wider/play/"
website: "https://nearbycoder.github.io/a-little-wider/"
githubLink: "https://github.com/nearbycoder/a-little-wider"
featured: false
accent: "amber"
draft: false
image: "/images/games/a-little-wider.webp"
imageAlt: "A tiny knight with a red plume touches a fork to the nose of a sleeping blue dragon. A carton of popcorn has tipped over on the red tile roof of the cinema."
imageCaption: "Nell has the same seat at the Palace every Saturday."
demoVideos:
  - src: "/videos/games/a-little-wider-trailer.mp4"
    title: "A penny buys a knight"
    caption: "The projectionist narrates 46 seconds of the house call, filmed in the game. English captions include Nell's snoring and the squeak of a rubber foot."
    captions: "/captions/a-little-wider.vtt"
    poster: "/images/games/a-little-wider-poster.webp"
    original: "https://nearbycoder.github.io/a-little-wider/media/trailer.mp4"
listen:
  src: "/audio/games/a-little-wider-c3af9f6e49.mp3"
  caption: "The projectionist introduces his Saturday regular."
  transcript: "Quietly, now. That's Nell. She sleeps through the pictures."
---

Sir Clove has a very bad habit of giving you a thumbs-up while he's still inside the dragon.

<figure>
  <img src="/images/games/a-little-wider-thumb.webp" alt="Sir Clove gives a thumbs-up beside a basket full of popcorn. Both striped props are shaking. There's a red warning beside the right one and the exit flag is still a tooth away." width="1600" height="900" loading="lazy" />
  <figcaption>One minute in. He's got the popcorn. Look at the rubber foot under the red post.</figcaption>
</figure>

It'll take two more steps to get him out of there. You can lose the whole trip taking either one.

There's a penny machine on Nell's lip. [Put in a penny](https://nearbycoder.github.io/a-little-wider/play/) and out comes a little knight in a dentist's chair with a fork long enough to reach behind her last molar. The chair hangs between two spring-loaded props. They're also what's holding her mouth open.

## How to walk a chair

Hold **Z** and the **right arrow** until the red post passes the teal one. Let go of **Z** over flat enamel when you see **SAFE**. Now do the same thing with **X**. Red, teal, red, teal. Watch the numbers on the brass rings if you lose track of whose turn it is.

<div class="project-media-gallery">
  <figure><img src="/images/games/a-little-wider-peg.webp" alt="At the gold bridge the red prop stands on a narrow silver peg in the gap between two teeth. The teal prop is still on the near side." width="1600" height="900" loading="lazy" /><figcaption>That little silver peg counts as a tooth.</figcaption></figure>
  <figure><img src="/images/games/a-little-wider-flight.webp" alt="Both springs are tucked up beside the chair as it flies over the peg. One foot reads SLIP and the other reads GAP." width="1920" height="1080" loading="lazy" /><figcaption>You can also wait for Nell to breathe in, grab both posts and go for it.</figcaption></figure>
</div>

For **Steady hands**, take the peg both ways. You have to keep at least one foot planted the whole trip.

With a mouse, drag with the left button for red and the right one for teal. Up and down will tilt a post. On a phone, put a thumb on each numbered grip and slide away from the middle to keep moving. The bumpers and left stick do the same job on a controller.

Here's a trick you can practice without ever leaving the penny machine.

<figure>
  <img src="/images/games/a-little-wider-jam.webp" alt="Nell's front teeth have almost closed around the chair. Both springs are folded up. A dotted line points from the red post toward a mint-colored notch beside the penny machine. The label reads JAM." width="1600" height="900" loading="lazy" />
  <figcaption>Hold Z and the down arrow to lay the red post over. Once it says JAM, let go of the arrow. Keep Z down and hold X for half a second.</figcaption>
</figure>

Let go of **Z** first, then **X**.

<figure>
  <img src="/images/games/a-little-wider-spring.webp" alt="The red post has sprung open at an angle with its lower foot wedged in the first notch. Nell's teeth are apart again and the teal post is opening beside Sir Clove." width="1600" height="900" loading="lazy" />
  <figcaption>Same knight, a twelfth of a second later. There's room for his plume again.</figcaption>
</figure>

An upright prop needs a tooth at each end. [Lay it over far enough](https://github.com/nearbycoder/a-little-wider/blob/58746c2/simulation/src/contact.blood#L63-L94) and a single rubber foot can catch the wall of a notch. The spring gets to pry Nell's mouth back open. That one's in the house records under **Jaws of life**.

## One piece of popcorn

<figure>
  <img src="/images/games/a-little-wider-home.webp" alt="Sir Clove faces left on the way back over the gold bridge. One piece of popcorn fills the basket, pulling his chair down toward the missing tooth." width="1920" height="1080" loading="lazy" />
  <figcaption>It looked a lot smaller on the end of the fork.</figcaption>
</figure>

Try [the same tooth twice](https://nearbycoder.github.io/a-little-wider/#demo). Pick **Empty chair**, then **With popcorn**. Same foot, same spot on the second incisor, same part of Nell's breath. Watch the edge of the teal pad curl up the second time.

If you've ever [waxed the gym floor at Marlow High](/games/one-last-scuff/), have a look in the equipment drawer under that tooth.

The basket's a [pendulum in the Blood simulation](https://github.com/nearbycoder/a-little-wider/blob/58746c2/simulation/src/game.blood#L51-L63). The kernel costs you 18 units of reach. Catch it swinging toward the exit and you can get as many as 13 of them back.

Back to that thumbs-up. Pick up red while the rubber's still curling and walk it past teal. Set it down just short of the flag.

<figure>
  <img src="/images/games/a-little-wider-one-more.webp" alt="The red prop is upright on the front tooth next to the flag. The warning has moved to the teal prop on the right. Sir Clove still has his thumb up." width="1600" height="900" loading="lazy" />
  <figcaption>Step 54. Now teal's going. Hold X and left, then plant it past the flag. This chair made it home in 1:02.45.</figcaption>
</figure>

If you're streaming, give chat the job of calling out every time that thumb goes up. Then make them count how many of those knights actually got out.

The [original OpenAI ImageGen painting](https://github.com/nearbycoder/a-little-wider/blob/58746c2/docs/art-direction.md) came first. In the game, built with Codex, Sir Clove got a bigger visor. He's drawn in Canvas 2D, right down to the thumb. [Blood](https://blood-lang.org/) runs the chair and both jaws in WebAssembly at 120 steps a second. OpenAI Sound made the music, effects and the voices of Nell and the projectionist.

[A Little Wider by nearbycoder](https://github.com/nearbycoder/a-little-wider) has MIT-licensed code. The [original media](https://github.com/nearbycoder/a-little-wider/blob/58746c2/ASSETS.md) is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The trailer, poster and gameplay stills are compressed for this page.
