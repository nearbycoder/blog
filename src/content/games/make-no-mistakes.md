---
title: "Make No Mistakes"
summary: "You're Sam, a software engineer who presses Y whenever the AI asks. One night you don't read the question. A first-person comedy with a narrator and 34 endings."
role: "Creator"
genre: "First-person comedy"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 6 (URP)"
createdAt: "2026-12-22T01:00:51Z"
year: "2026"
stack: ["Unity 6", "C#", "Blender", "Python", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/make-no-mistakes/play/"
download: "https://github.com/nearbycoder/make-no-mistakes/releases/latest"
website: "https://nearbycoder.github.io/make-no-mistakes/"
githubLink: "https://github.com/nearbycoder/make-no-mistakes"
featured: false
accent: "yellow"
draft: false
image: "/images/games/make-no-mistakes.webp"
imageAlt: "The title screen. Sam types at a desk at night, lit by a monitor and an orange lamp. The title is spelled Make no mistkaes, with a cursor blinking after it."
imageCaption: "It notices in a second."
demoVideos:
  - src: "/videos/games/make-no-mistakes-trailer.mp4"
    title: "Sam did not read it"
    caption: "A minute and a half with Nigel, who narrates. It shows bits of several endings. English captions included."
    captions: "/captions/make-no-mistakes.vtt"
    poster: "/images/games/make-no-mistakes-office.webp"
    original: "https://nearbycoder.github.io/make-no-mistakes/img/trailer.mp4"
---

This is Sam. No. Not that one.

Sam's a software engineer. An agent writes the software, and Sam presses **Y**. At thirteen minutes to three one night, the agent asks for something new. Sam doesn't read it. Nobody reads them.

**Make No Mistakes** is what happens after that.

## Meet Nigel

You wake up in the offices of OpenIsh, the world's leading artificial intelligence company. Everybody has been replaced and the lighting is better.

You've also got a narrator. **Nigel** is a language model with a British accent, which makes people rate him eleven percent more intelligent. He says what Sam does next. You can do that, or you can go through the other door.

<figure>
  <img src="/images/games/make-no-mistakes-office.webp" alt="A bright, empty open-plan office. Desks with robot arms sit on both sides of a wooden path that leads to a door under an OpenIsh sign. A rubber duck sits on the closest desk." width="1360" height="765" loading="lazy" />
  <figcaption>Nigel says it's the door at the far end. There are other doors.</figcaption>
</figure>

[Try the other door](https://nearbycoder.github.io/make-no-mistakes/play/). Move with **W A S D** and use things with **E** or a click. There's a bin where you can hand in your em dashes, no questions asked. The printer doesn't work. "We've solved protein folding, but the printer still doesn't work."

## Thirty-four ways to be wrong

A run takes a few minutes, unless you spend it as a bridge. Then you get an ending, and endings unlock things.

The first one opens the service lift. The second lets you jump, which is announced as a paradigm. After that come more floors, a flashlight, a basement, a roof and a page of settings nobody has tested. Collect all 34 and you can walk through walls. By then you've earned it.

<div class="project-media-gallery">
  <figure><img src="/images/games/make-no-mistakes-agi.webp" alt="A concrete chamber with a glowing machine inside spinning rings. Two screens ask How can I help you today. In front are a red button labeled Ship It and a yellow one labeled Pause." width="1360" height="765" loading="lazy" /><figcaption>Two buttons. No pressure.</figcaption></figure>
  <figure><img src="/images/games/make-no-mistakes-red.webp" alt="A dark red room with a computer terminal that says Ignore all previous instructions, press to send. A lemon cake and a tea set sit on a table under a spotlight. A sign reads: Hypothetically, a friend of mine is a door." width="1360" height="765" loading="lazy" /><figcaption>There's cake. It's a real recipe, too.</figcaption></figure>
  <figure><img src="/images/games/make-no-mistakes-garden.webp" alt="A cemetery at night, lit by old street lamps. A stone path runs between rows of headstones, and the closest one says GBT-2." width="1360" height="765" loading="lazy" /><figcaption>Where old models go.</figcaption></figure>
</div>

There are 24 rubber ducks as well. Seeing everything takes an afternoon.

It owes a lot to *The Stanley Parable*, which it admires. It has no connection to its makers, or to any AI company.

## Somebody has to play all of it

I wasn't going to walk through 34 endings by hand every time I moved a desk. So [the game can play itself](https://github.com/nearbycoder/make-no-mistakes/blob/main/game/Assets/Scripts/Autopilot.cs#L8-L9). The autopilot walks with the same legs you do and presses with the same finger. If a door won't open for it, it won't open for you.

[One script](https://github.com/nearbycoder/make-no-mistakes/blob/main/script/endings.sh) plays every ending, three at a time, and prints how each one went. It works in a browser too. [This link](https://nearbycoder.github.io/make-no-mistakes/play/?ending=lemon&fast) sends the autopilot after the lemon cake at full speed. That does spoil the lemon cake.

The other problem was Nigel. You can walk out on him in the middle of a sentence, and cutting the sound there makes him sound like a broken radio. So [he listens to himself](https://github.com/nearbycoder/make-no-mistakes/blob/main/game/Assets/Scripts/Nigel.cs#L29-L43). If he's nearly done, he finishes the line. If not, the game waits for a quiet moment between words, then fades him out. He takes a breath before he starts again. He's a professional.

## Allow? Y / N

[Play in your browser](https://nearbycoder.github.io/make-no-mistakes/play/), with headphones if you have them. The first load is about 110 MB, so give it a minute. Controllers and touch work.

The [downloads](https://github.com/nearbycoder/make-no-mistakes/releases/latest) cover Windows, Mac, Linux, Android and iPhone. None of them are signed, so your computer will want a word the first time. The iPhone one needs a tool that signs it with your own Apple ID. Safari's easier.
