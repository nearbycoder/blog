---
title: "Dollyscope"
summary: "An open-source screen recorder for macOS, Windows and Linux, written in Rust. It zooms in where you clicked and typed, redraws the pointer so it moves smoothly, and adds backdrops and captions, all after you've finished recording."
role: "Creator"
createdAt: "2026-12-01T02:56:01Z"
year: "2026"
stack:
  [
    "Rust",
    "Rune",
    "wgpu",
    "WGSL",
    "FFmpeg",
    "whisper.cpp",
    "ScreenCaptureKit",
    "Hugging Face",
    "Astro",
    "GitHub Actions",
    "GitHub Pages",
  ]
link: "https://nearbycoder.github.io/dollyscope-site/"
githubLink: "https://github.com/nearbycoder/dollyscope"
image: "/images/projects/dollyscope.webp"
imageAlt: "Dollyscope's editor in dark mode. The recording, a project board called Website relaunch with cards in four columns, sits on a dark purple backdrop with a large pointer over it. A panel on the right has swatches for backdrops, gradients and solid colors. Below are the buttons Zoom, Cut and Speed up, and a timeline with three small marks and a bar labeled 1.8×."
imageCaption: "The editor, with the repository's demo recording of a made-up app. The small marks on the timeline are clicks, and the bar below them is the zoom Dollyscope added."
demoVideos:
  - src: "https://nearbycoder.github.io/dollyscope-site/media/before.mp4"
    title: "Before: the effects turned off"
    caption: "A silent 9.5-second clip, served from the project's website. On Fernwork, a project board made up for the demo, the pointer clicks New task, “Draft launch email” is typed and added to the Backlog column, and the task is assigned to a teammate. The pointer, clicks and typing are scripted."
    poster: "/images/projects/dollyscope-before-poster.webp"
  - src: "https://nearbycoder.github.io/dollyscope-site/media/after.mp4"
    title: "After: Dollyscope's default effects"
    caption: "The same 9.5 seconds, also silent and served from the project's website. The view zooms in for the first click, follows the typing and the next two clicks, and zooms back out to the whole board. The pointer is larger and smoother, clicks leave a ripple, and there's a dark backdrop. Both clips were exported by Dollyscope's own code, then compressed for the web."
    poster: "/images/projects/dollyscope-after-poster.webp"
featured: false
accent: "yellow"
draft: false
---

Dollyscope is for recording product demos and documentation videos. You can record the whole screen, one window or an area you choose, along with your voice and webcam. When you stop, the editor opens with zooms already in place, and you can move, change or delete each one.

It's MIT-licensed and builds on other open-source projects: [Rune](https://github.com/anomalyco/rune) (MIT) for the app's interface, [wgpu](https://github.com/gfx-rs/wgpu) (MIT) for drawing the video, [FFmpeg](https://ffmpeg.org) (LGPL-2.1-or-later) for reading and writing video files, and [whisper.cpp](https://github.com/ggml-org/whisper.cpp) (MIT) with OpenAI's Whisper models (MIT) for captions.

## Separate tracks

Dollyscope saves each recording as a folder of separate tracks that share a clock:

- the screen, without the mouse pointer
- your microphone and your computer's sound, unless you turn them off, and your webcam, if you turn it on
- a log of pointer movement, clicks, key presses and changes on the screen

<figure><picture><source srcset="/images/projects/dollyscope-home-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/dollyscope-home.webp" alt="Dollyscope's home screen. In the New recording panel, Display is selected, next to Window and Area. Under Audio & camera, Microphone and System audio are switched on and Camera is off. On the right, under Recordings, is one saved recording of 10 seconds, called Fernwork, Draft launch email." width="1325" height="660" loading="lazy" /></picture><figcaption>The home screen, with the demo recording saved. Each of these switches adds a track.</figcaption></figure>

The zooms, the pointer, the backdrop and the captions are added each time a frame is shown or exported. Your edits go in a file of their own, so the recording itself never changes.

Except on Linux with Wayland, the log covers clicks and keys in every app, even if you record only one window. By default, it names only special keys, such as Enter, and combinations that use Ctrl, Alt, Cmd or the Windows key. For any other key, it notes that one was pressed but not which. Characters typed with Option on a Mac or AltGr on Windows, such as @ on some keyboards, count as combinations. If you want every key named, turn on **Show all typing** before you record.

## Finding the zooms

Dollyscope zooms in on clicks and typing. Actions within about two and a half seconds of each other share one zoom, which starts with the first and ends 1.6 seconds after the last. If they're far apart on the screen, the view moves across instead of zooming out and in again.

<figure><picture><source srcset="/images/projects/dollyscope-zoom-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/dollyscope-zoom.webp" alt="The editor, zoomed in on a New task dialog with “Draft launch email” typed in it and a large pointer above the Create task button. A label below says 1.8× zoom. In the Zoom panel, Auto zoom is on, with the note: Push in toward clicks and typing. 1 found in this recording. Below are the default depth, the camera speed, the buttons Add zoom and Re-detect, and the settings of the selected zoom." width="1440" height="903" loading="lazy" /></picture><figcaption>A zoom that Dollyscope found in the demo recording, and its settings.</figcaption></figure>

A click has a position on the screen, but a key press doesn't. To work out where you're typing, Dollyscope looks for a small change on the screen within 0.6 seconds of the key press. If there isn't one, it uses your last click or, failing that, the pointer:

<figure><picture><source srcset="/images/projects/dollyscope-typing-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/dollyscope-typing.webp" alt="Rust code: a loop over the recorded key presses that skips shortcuts. For every other key, it takes the position of the nearest screen change within 0.6 seconds, if less than 25% of the picture changed. Otherwise it takes the last click within 30 seconds, and otherwise the pointer's position." width="1440" height="711" loading="lazy" /></picture><figcaption>From <code>crates/effects/src/camera.rs</code>.</figcaption></figure>

The view moves on a simulated spring. It sets off early enough to have mostly arrived when the zoom starts, and moving the pointer around the middle of the picture doesn't shift it.

## Redrawing the pointer

Since the pointer isn't in the video, Dollyscope draws its own, 2.2 times the usual size unless you change it. The path is smoothed by a spring too. On its own, a spring trails behind whatever it's following, so the pointer would reach a button after the click. Because the whole path is already recorded, Dollyscope aims the spring slightly ahead, and the pointer keeps up.

The arrow, hand, text and crosshair pointers are drawn as vector shapes, so they stay sharp when they're enlarged. Other pointers use the image your system showed while you recorded.

<figure><picture><source srcset="/images/projects/dollyscope-cursor-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/dollyscope-cursor.webp" alt="A large hand pointer clicks a green New task button, with a small ripple at its fingertip. In the Cursor panel, Show cursor is on, Size is 2.2× and Smoothing is 55%. Hide when still, Click ripples and Crisp cursors are on too." width="1320" height="742" loading="lazy" /></picture><figcaption>A click in the demo recording, and the pointer's default settings.</figcaption></figure>

## Editing and exporting

- **Framing.** Put the recording on one of 12 built-in backdrops, a gradient, a solid color, a blurred copy of itself or your own image, and pick a shape for the video, such as 16:9 or 9:16.
- **Timeline.** Trim the ends, cut parts out, speed parts up, or add zooms by hand.
- **Webcam.** It appears in a circle or a rounded square, and you can drag it anywhere in the picture.
- **Captions.** whisper.cpp writes them from your microphone track, on your own computer.
- **Shortcuts.** The key combinations you pressed can appear on the video as keycaps.
- **Export.** Save an MP4 at 720p, 1080p or 4K, or a GIF.

<div class="project-media-gallery">
  <figure><img src="/images/projects/dollyscope-webcam.webp" alt="The bottom right corner of a recording on a dark purple backdrop. A round webcam picture overlaps it, showing a simple drawing of a head and shoulders." width="720" height="556" loading="lazy" /><figcaption>The webcam in its circle. This drawing stands in for a camera.</figcaption></figure>
  <figure><picture><source srcset="/images/projects/dollyscope-export-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/dollyscope-export.webp" alt="The Export dialog. The preset is 1080p, next to 4K, 720p, 9:16 and GIF. The frame rate is 60 fps, with 30 fps beside it, and the quality is 75%. A summary reads 1786 × 1080, 60 fps, about 18 MB, MP4, H.264. The buttons are Cancel and Export." width="938" height="724" loading="lazy" /></picture><figcaption>The export settings for the demo recording.</figcaption></figure>
</div>

## Network use

Three things use the network, and none of them sends any part of a recording:

- **Updates.** At most once a day, Dollyscope checks GitHub for a new version. You can turn that off, and it downloads a new version only if you ask.
- **The speech model.** The first time you generate captions, Dollyscope downloads a model from Hugging Face, in a size that suits your computer's memory.
- **OpenH264.** Dollyscope makes MP4 files with the video encoder in your system or graphics driver. If there isn't one for H.264, it offers to download OpenH264 from Cisco.

## How it's built

Each system has its own code for recording the screen:

- **macOS** uses ScreenCaptureKit, which needs the screen recording permission. Logging key presses needs Input Monitoring as well.
- **Windows** uses Windows.Graphics.Capture, with no permission to grant.
- **Linux** depends on the desktop. With X11, Dollyscope reads the screen directly. With Wayland, the desktop asks what to share, and apps can't see clicks or keys in other windows. Instead, Dollyscope assumes a click when the pointer rests while the screen near it changes, and it draws the pointer as an arrow. If the desktop doesn't report where the pointer is, it can't do either.

The effects, the editor and the export are shared, and one renderer draws both the preview and the exported video. GitHub Actions tests the app and builds its installers on all three systems with each push. The README notes that recording on Linux hasn't been tested on every desktop.

## How it was made

The repository's 39 commits run from November 30 to December 1, 2026, and 35 of them list Claude Opus 5.5 as a co-author. The work began with the effects and the renderer. Recording on macOS was next, then export, the editor, and recording on Windows and Linux. The changelog dates a beta and version 1.0.0 to December 1. It calls 1.0.0 the first stable open-source release and says the beta's licensing code was replaced.

## Try it

Pick your download from the [latest release](https://github.com/nearbycoder/dollyscope/releases/latest):

- **macOS 13 or later:** `Dollyscope-macos-universal.dmg`
- **Windows 10 (version 2004) or later, 64-bit:** `Dollyscope-windows-x64-setup.exe` (there's a portable zip too)
- **Linux on x86-64, with glibc 2.35 or later:** `Dollyscope-linux-x86_64.AppImage` or `dollyscope-linux-amd64.deb`

None of these files are signed, so see the README's notes on [opening Dollyscope the first time](https://github.com/nearbycoder/dollyscope#first-launch-of-an-unsigned-build). After the welcome screens, choose a display, a window or an area, and click **Record**. The [dollyscope-site](https://github.com/nearbycoder/dollyscope-site) repository holds the built website.

[Browse the source on GitHub](https://github.com/nearbycoder/dollyscope). The creation date shown here is the GitHub repository's UTC creation date. The screenshots are from the repository's docs, cropped for this page. A script renders them with the real app, using a demo recording of Fernwork, a made-up project board. The still shown before each video is one of its frames.
