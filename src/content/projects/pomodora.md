---
title: "Pomodora"
summary: "A native Pomodoro timer for Mac with a menu bar popover, a floating clock and 18 illustrated scenes. The countdown, interface and ambient sound are written in Oil."
role: "Creator"
createdAt: "2026-12-14T16:13:13Z"
year: "2026"
stack: ["Oil", "Crude", "AppKit", "macOS", "Sparkle", "Python", "GitHub Actions"]
link: "https://nearbycoder.github.io/Pomodoro/"
githubLink: "https://github.com/nearbycoder/Pomodoro"
featured: false
accent: "orange"
draft: false
image: "/images/projects/pomodora.webp"
imageAlt: "The words Make time for focus beside a Mac timer reading 25:00. A canoe floats on a mountain lake at sunset."
imageCaption: "Pomodora with Sunset Lookout selected."
---

Set a task and press Space. Close the window and the timer keeps going in the menu bar. If you're working full screen or watching a build finish, you can bring up a small floating clock with Shift–Command–M.

<div class="project-media-gallery">
  <figure><img src="/images/projects/pomodora-window.webp" alt="The main Pomodora window shows a 25-minute focus session above a fire lookout at sunset." width="1040" height="1040" loading="lazy" /><figcaption>The desktop window.</figcaption></figure>
  <figure><img src="/images/projects/pomodora-menu.webp" alt="A narrow Pomodora popover with the same 25-minute session, the Start button and today's minutes." width="656" height="768" loading="lazy" /><figcaption>The menu bar popover.</figcaption></figure>
</div>

<figure>
  <img src="/images/projects/pomodora-mini.webp" alt="A horizontal floating timer with the word Focus, 25:00 and three buttons over a view of the lookout." width="572" height="156" loading="lazy" />
  <figcaption>The mini timer. Command–0 brings the full window back.</figcaption>
</figure>

## A break that can wait

The default is 25 minutes of work, five minutes off and a 15-minute break after every fourth session. You can change the lengths and decide whether work or breaks should start automatically.

If the Mac goes to sleep halfway through a focus session, the app still knows when that session was due to end. Wake it up the next morning and you get credit for one session, at the original finish time. The next break is ready when you are. You can see a week of completed work in History. Tasks, preferences and history stay on the Mac.

## A change of scenery

Choose a favorite, follow the current mode or let Pomodora shuffle through [all 18 scenes](https://nearbycoder.github.io/Pomodoro/) before repeating one. The sound is a separate choice. You can listen to rain on Saturn if you'd like.

<div class="project-media-gallery">
  <figure><img src="/images/projects/pomodora-train.webp" alt="A red and yellow train passes cherry trees beside a lake beneath the timer." width="1040" height="1040" loading="lazy" /><figcaption>Cherry Express.</figcaption></figure>
  <figure><img src="/images/projects/pomodora-aurora.webp" alt="Green ribbons of light over mountains and a cabin on a dark lake." width="1040" height="1040" loading="lazy" /><figcaption>Aurora Lodge.</figcaption></figure>
  <figure><img src="/images/projects/pomodora-saturn.webp" alt="An astronaut sits on the rocks looking at the rings of Saturn." width="1040" height="1040" loading="lazy" /><figcaption>Saturn Rising.</figcaption></figure>
</div>

## My first Mac app with Oil and Crude

[Oil](/projects/oil/) runs the clock and generates the tracks for rain, waves and brown noise. [Crude](/projects/crude/) describes the controls, their layout and their actions. AppKit presents the windows, menus and buttons. A [small extension to the compiler](https://github.com/nearbycoder/Pomodoro/tree/main/Tools/MacTarget) lets Apple's linker build the native application.

The [Mac app guide](https://github.com/nearbycoder/Pomodoro/blob/main/Docs/MacApp.md) covers the pieces you can reuse. The screenshots here are from the project's [scene gallery](https://nearbycoder.github.io/Pomodoro/). The [artwork notes](https://github.com/nearbycoder/Pomodoro/blob/main/Docs/Artwork.md) include the prompts for the illustrations and explain how the installer art was drawn.

[Download Pomodora for Mac](https://github.com/nearbycoder/Pomodoro/releases/latest) for Apple silicon running macOS 13 or newer. Open the signed and notarized disk image and drag Pomodora to Applications. Sparkle checks for updates and installs them when you quit. You can turn that off in Settings.
