---
title: "Crude"
summary: "A UI framework written in Oil. Send it a click, a keystroke or a drag and inspect the controls and the pixels it draws, even on a machine without a display."
role: "Creator"
createdAt: "2026-12-11T21:14:40Z"
year: "2026"
stack: ["Oil", "WebAssembly", "WebGL2", "WebGPU", "X11", "AppKit", "GitHub Pages"]
link: "https://nearbycoder.github.io/crude/"
githubLink: "https://github.com/nearbycoder/crude"
featured: false
accent: "rose"
draft: false
image: "/images/projects/crude.webp"
imageAlt: "Crude’s dark music player shows sunset artwork for Afterglow, a pink playback bar and a six-track queue with matching miniature covers."
imageCaption: "The Library demo, rendered by Crude on Linux without opening a window."
---

Crude gives a program two ways to show you what happened after a click. One is a picture. The other is a tree of controls with names, positions, values and states. A test can ask which button has focus while you look at the very same frame.

I took the idea of running the interface without a display from [Rune](https://github.com/anomalyco/rune). Crude has its own implementation in [Oil](/projects/oil/), down to the drawing surface, glyphs and PNG encoder.

## A drag you can repeat

Open the [spreadsheet](https://nearbycoder.github.io/crude/demo/spreadsheet/) and drag across the cells. The command-line gallery accepts the same gesture in logical pixels. With the gallery built, this command presses at one corner, lets go at the other and writes the result at twice the resolution.

```sh
out/gallery png2x spreadsheet grab 194 106 release 25 158 > selection.png
```

<figure>
  <img src="/images/projects/crude-spreadsheet.webp" alt="A green selection stretches across the first three rows of Solar Log. The active cell is CAY in the Site column." width="992" height="736" loading="lazy" />
  <figcaption>A backwards drag in the Solar Log spreadsheet, rendered with the command above.</figcaption>
</figure>

Swap `png2x` for `tree` and the same sequence gives you JSON. Time is an input too. You can sample a transition partway through, then rerun the gesture at the same instant after changing the code.

## A cursor that moves one character

The [grapheme editor](https://nearbycoder.github.io/crude/demo/grapheme/) keeps track of the boundaries between characters as a reader sees them. In this example, the accent on the e is a separate mark, two regional indicators make up the flag and the final emoji uses four Unicode code points.

<figure>
  <img src="/images/projects/crude-grapheme.webp" alt="The editor shows an accented e, the Japanese flag and a woman at a laptop. The last symbol is selected. The counters show three clusters, eight scalars, 26 bytes and a caret at byte 11." width="992" height="736" loading="lazy" />
  <figcaption>One press of Shift and Left selected the whole last emoji, all 15 bytes of it.</figcaption>
</figure>

The [test suite](https://github.com/nearbycoder/crude/blob/main/tests/grapheme.sh) runs the Unicode 17 grapheme break cases. The same editor can receive text, paste events and selection commands from a script.

## From the gallery to an app

The [browser gallery](https://nearbycoder.github.io/crude/) has 77 scenes and three standalone demos. Open a card to load its WebAssembly module. You can inspect a replay, share a link to that demo, or switch between software, WebGL 2 and WebGPU in the [material lab](https://nearbycoder.github.io/crude/demo/material/).

<figure>
  <img src="/images/projects/crude-patchbay.webp" alt="Pulse and Noise feed a Mixer through two colored cables. A third cable carries the sum to Output." width="992" height="736" loading="lazy" />
  <figcaption>Patch Bay, a small node editor. The four pictures here came from a local build of the gallery.</figcaption>
</figure>

Linux can put the controls in an X11 window. On the Mac, [Pomodora](/projects/pomodora/) uses Crude to describe controls, lay them out and route their actions. AppKit supplies the native windows, buttons and menus. The [Mac guide](https://github.com/nearbycoder/crude/blob/main/docs/macos.md) starts with a smaller countdown app called Cadence.
