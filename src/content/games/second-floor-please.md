---
title: "Second Floor, Please"
summary: "Edie Bell wants to go up one floor. You're the lift. The mayor's just cut your cable and the second floor is 258 metres up."
role: "Creator"
genre: "3D climbing comedy"
platforms: ["Web"]
engine: "Blood and Three.js"
createdAt: "2026-12-27T22:03:10Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Three.js", "WebGL2", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/second-floor-please/play/"
website: "https://nearbycoder.github.io/second-floor-please/"
githubLink: "https://github.com/nearbycoder/second-floor-please"
featured: false
accent: "amber"
draft: false
image: "/images/games/second-floor-please-lift.webp"
imageAlt: "Edie sits on a folding stool in a red and brass elevator hanging off the outside of a museum by one orange plunger. The other arm swings loose above the pigeons. A dinosaur skull pokes out of a window."
imageCaption: "She's brought her own seat."
demoVideos:
  - src: "/videos/games/second-floor-please-trailer.mp4"
    title: "Going down is easier"
    caption: "Edie and the museum's audio guide talk you through 54 seconds of the climb. Watch the little plunger at the end of the 240-metre fall. English captions include the rubber popping and the china breaking."
    captions: "/captions/second-floor-please.vtt"
    poster: "/images/games/second-floor-please-poster.webp"
    original: "https://nearbycoder.github.io/second-floor-please/media/trailer.mp4"
listen:
  src: "/audio/games/second-floor-please-473a8a2fa4.mp3"
  caption: "Edie Bell, on her first day as a passenger."
  transcript: "Second floor, please."
---

Somebody's stacked the teacups five high on a little shelf on the outside of the Museum of Upstairs. There's a pigeon on the lid of the teapot. As soon as you stick a plunger on the plate next to it, [the lid starts rattling](https://github.com/nearbycoder/second-floor-please/blob/758c0bdd8139e9be6e3a2d9a9353e0ced88d6178/source/exhibits.js#L253-L266).

Have a guess what falls off.

<figure>
  <img src="/images/games/second-floor-please-china.webp" alt="The china plate has broken into pieces above the lift. Edie's on her way down. The stacks of blue and white cups are still there and so is the pigeon on the teapot." width="1440" height="810" loading="lazy" />
  <figcaption>You do.</figcaption>
</figure>

Edie Bell worked the little brass handle in this lift for 43 years. Today she gets to sit down and somebody else can do it.

The mayor came to cut the ribbon and cut the cable instead. You've got two long arms with orange rubber plungers on the ends. [Take Edie upstairs](https://nearbycoder.github.io/second-floor-please/play/).

## The first eight metres

Tap **Space** to stick to the first brass plate. Now hold **Space**. The other plunger goes on, both arms bend and a line of dots goes straight up.

<figure>
  <img src="/images/games/second-floor-please-aim.webp" alt="Both plungers are stuck to a plate over the museum entrance. The dotted line goes up beside a big green fan. Four green corners mark a plate with two dots a little to the right of the line." width="1600" height="900" loading="lazy" />
  <figcaption>See the four little corners? You can reach that one.</figcaption>
</figure>

Wait for the bar to fill up, then let go. Tap **Space** again while you're still going up. You can do this first one without touching the arrows.

After that, aim with the arrows or **WASD**. On a gamepad use **A** and the left stick. With a mouse or your finger, click or tap a plate, then drag **the way you want to go**. Let go to fly and tap the next one to catch it.

One dot on a plate means there's only room for one plunger. You can swing on it. If there's another one handy, put the other plunger on that and you can throw a whole elevator quite a long way.

<figure>
  <img src="/images/games/second-floor-please-saurian.webp" alt="At 62 metres in the Saurian Ballroom the lift hangs from a plate on the lower jaw of a dinosaur skeleton. The dinosaur's wearing a top hat and a monocle. The next plate is up by its neck on the right." width="1920" height="1080" loading="lazy" />
  <figcaption>Sir Rex. Formal wear required.</figcaption>
</figure>

The plate by his jaw goes up and down. Hold on for a bit and watch the dots. You [take some of the plate's speed with you](https://github.com/nearbycoder/second-floor-please/blob/758c0bdd8139e9be6e3a2d9a9353e0ced88d6178/sim/lift.blood#L237-L242). Let go on the way up and you get a little lift from the dinosaur.

## Back to the teacups

The first porcelain plate gives you [2.8 seconds](https://github.com/nearbycoder/second-floor-please/blob/758c0bdd8139e9be6e3a2d9a9353e0ced88d6178/sim/lift.blood#L178-L206). That's plenty of time to wind up and go. It's also just about long enough to read the sign telling you how long you've got.

If you've read the sign, tap **Space** as soon as the plate breaks. There's a little single stud down on the left. You can tap it directly too.

<figure>
  <img src="/images/games/second-floor-please-catch.webp" alt="Pieces of the plate are still falling past Edie. The left plunger has caught a green stud just beside a balcony at 77 metres. The game says Saved after 6 m." width="1600" height="900" loading="lazy" />
  <figcaption>One arm's enough on the way down.</figcaption>
</figure>

Here's the same trip twice. Same fifteen throws, same plate, same pigeon. The second time there's one extra tap on the way down.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/second-floor-please-ticket-drop.webp" alt="Museum ticket for a 27.2 metre drop. High mark 85.8 metres, one fall, last seen at 57.8 metres." width="1080" height="1350" loading="lazy" />
    <figcaption>Do nothing. Land back at Sir Rex's feet.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/second-floor-please-ticket-catch.webp" alt="A second ticket with the same 85.8 metre high mark. Worst drop 6.9 metres, one fall, last seen at 76.3 metres." width="1080" height="1350" loading="lazy" />
    <figcaption>Tap a bit late. Save yourself 20 metres.</figcaption>
  </figure>
</div>

Do it straight away and you can get that down to **3.4 metres**. The stud's still out of reach when you press the button. [Blood hangs on to the tap for 0.64 seconds](https://github.com/nearbycoder/second-floor-please/blob/758c0bdd8139e9be6e3a2d9a9353e0ced88d6178/sim/lift.blood#L363-L379) and tries again 120 times a second until the plunger can reach.

The museum [only counts falls of five metres or more](https://github.com/nearbycoder/second-floor-please/blob/758c0bdd8139e9be6e3a2d9a9353e0ced88d6178/sim/lift.blood#L324-L338). You've broken a plate, dropped out of the Department of Breakables and swung in under a balcony. **Falls 0**.

## Get it in writing

If you're streaming, ask chat how far you're going to fall. Take the guesses while you're still on the ground. Let everybody change their answer once, when they see the cups.

**All stops** has ten balconies to land on. **Express** takes all ten away.

<figure>
  <img src="/images/games/second-floor-please-stream.webp" alt="The stream view is replaying a rescue. The lift is passing a form stamped Denied at 129 metres. The dial beside the replay has stopped at 14 metres. High mark 253.1, worst drop 239.2, one fall. An incident slip says the ground has asked to see you again." width="1920" height="1080" loading="lazy" />
  <figcaption>That counts as a save. Only 244 metres to go.</figcaption>
</figure>

Pause after a fall and you can replay the longest one, even if you caught yourself. It goes into slow motion just as the plunger's about to reach the plate. Drag the little slider back and forth as often as you need to settle the argument.

The [stream view](https://nearbycoder.github.io/second-floor-please/stream/) puts a big brass needle next to the game. It keeps your high mark and your worst drop, and prints a fresh slip every time you fall. Press **Ticket** to save a PNG like the ones above. Put your camera over **Scan to Ride** or leave the QR code there so people can have a go.

The [illustrated stream kit](https://nearbycoder.github.io/second-floor-please/media/stream-kit.zip) has three pictures for the start, the tea break and the end. Unzip it, open **Studio.html** and press **1**, **2** or **3** to switch between them. Here's [the cover for your thumbnail](/images/games/second-floor-please.webp) too.

When you get Edie upstairs, ring the bell for her.

Second Floor, Please was built with Codex. [Blood](https://blood-lang.org/) runs the lift in WebAssembly and [Three.js](https://threejs.org/) draws the museum. OpenAI ImageGen made [the paintings](https://github.com/nearbycoder/second-floor-please/blob/758c0bdd8139e9be6e3a2d9a9353e0ced88d6178/art/prompts.md) and OpenAI Sound made [the voices, music and effects](https://github.com/nearbycoder/second-floor-please/blob/758c0bdd8139e9be6e3a2d9a9353e0ced88d6178/art/sound.md).

[Second Floor, Please by nearbycoder](https://nearbycoder.github.io/second-floor-please/) has [MIT-licensed code](https://github.com/nearbycoder/second-floor-please) and [original media](https://nearbycoder.github.io/second-floor-please/credits.txt) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The pictures and trailer are compressed for this page. There's also a [transcript of the film with picture descriptions](https://nearbycoder.github.io/second-floor-please/media/trailer.txt).
