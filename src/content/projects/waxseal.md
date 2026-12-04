---
title: "Waxseal"
summary: "An open-source meeting recorder for macOS, Windows and Linux, written in Rust. It records both sides of a call as separate speakers, then transcribes them and writes structured notes with models that run on your own computer. Recordings, transcripts and notes are encrypted on disk."
role: "Creator"
createdAt: "2026-12-01T02:38:46Z"
year: "2026"
stack:
  [
    "Rust",
    "Rune",
    "whisper.cpp",
    "llama.cpp",
    "Core Audio",
    "Hugging Face",
    "GitHub Actions",
    "GitHub Pages",
  ]
link: "https://nearbycoder.github.io/waxseal-site/"
githubLink: "https://github.com/nearbycoder/waxseal"
image: "/images/projects/waxseal.webp"
imageAlt: "Waxseal recording a call. A panel shows 12:34 on the timer, with Mark moment and Stop buttons. A red meter is labeled Me (microphone) and a blue meter Them (system audio), and a line reads: Transcribing as you go. Nothing leaves this computer. Below are two turns of the transcript with their times, one from Me and one from Mr. Chen (Northwind)."
imageCaption: "A call being recorded, with a meter for each side. The people and the conversation are made up."
featured: false
accent: "red"
draft: false
---

Waxseal records a meeting, transcribes it as people talk, and then writes notes that follow a template you pick. It handles calls on your computer, conversations in a room and audio files you import. No bot joins the call, you don't need an account, and both the speech recognition and the note writing run on your own machine.

The code is MIT-licensed. [Rune](https://github.com/anomalyco/rune) (MIT) draws the interface, [whisper.cpp](https://github.com/ggml-org/whisper.cpp) (MIT) turns speech into text with OpenAI's Whisper models (MIT), and [llama.cpp](https://github.com/ggml-org/llama.cpp) (MIT) writes the notes with a Qwen3 model (Apache-2.0).

## Two sides of a call

On a call, Waxseal records two sources at once. Your microphone is labeled “Me” and the sound your computer plays is labeled “Them”, so the transcript knows which side spoke without comparing voices. Everyone on the other end shares one label, which you can rename. “Them” also includes any other sound that plays during the call. An in-person meeting uses only the microphone, with one label for the whole room.

Without headphones, your microphone picks up the other side from the speakers, and the same sentence would appear twice. So when a “Me” line overlaps a “Them” line in time and shares at least 60% of its words with it, Waxseal drops the “Me” copy. This test covers that rule:

<figure><picture><source srcset="/images/projects/waxseal-echo-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/waxseal-echo.webp" alt="Rust code: a test named drops_mic_echo_of_system_audio. “Them” says: We can deliver the revised draft by Friday. The same words from “Me”, a moment later, are dropped, and “Great, Friday works for us.” is kept. In a second call the echo arrives first, and it's removed when the copy from “Them” arrives." width="1080" height="897" loading="lazy" /></picture><figcaption>From <code>crates/waxseal-core/src/transcript.rs</code>.</figcaption></figure>

## Asking before recording

Whether you use the Record button, the menu bar or tray icon, or a keyboard shortcut, the same dialog opens first. Recording can't start until you check a box that says everyone in the conversation has agreed to be recorded. There's no setting to skip this step. The dialog also has a short script you can copy to ask people for their agreement.

Waxseal also watches for calls, by looking at which apps are running and whether the microphone is in use. When one seems to have started, it offers to record, and the same dialog opens if you accept. You can turn this off.

<figure><picture><source srcset="/images/projects/waxseal-consent-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/waxseal-consent.webp" alt="The Before you record dialog. A note asks you to tell everyone you're recording and get their agreement first, with links to copy a consent script and read a consent guide. Below are a title, a choice between Call and In person, and a notes template. The box next to Everyone in this conversation has agreed to be recorded is empty, and the Start recording button is grayed out." width="1070" height="886" loading="lazy" /></picture><figcaption>The dialog that opens before every recording. The last button works only once the box is checked.</figcaption></figure>

## Notes from a template

A template has instructions for the whole note, a list of sections with an instruction for each, and optional lists of action items, decisions and follow-ups. Nine are built in, including ones for general meetings, sales calls, interviews and lectures. You can edit them or add your own.

<figure><picture><source srcset="/images/projects/waxseal-templates-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/waxseal-templates.webp" alt="The template editor. On the left are the nine built-in templates: General meeting, Legal memo, Progress note (SOAP), Progress note (DAP), Consulting recap, Sales call, Interview, Client review and Lecture. The SOAP template is open on the right, with fields for its name, audience, description, and style and rules for the whole note, then its first section, Subjective, with a two-line instruction." width="1440" height="818" loading="lazy" /></picture><figcaption>The template editor. Each section has its own instruction for the model.</figcaption></figure>

Waxseal turns the template into a grammar that limits what the model can write, so even a small model has to fill in exactly those sections. The prompt also tells it to use only what was said, though that's an instruction and not a guarantee. A long meeting is summarized in parts, and the parts are combined at the end.

The model never sees the labels “Me” and “Them”. Small models take those for people's names, so it reads “Note-taker” and “Other party” instead.

<figure><picture><source srcset="/images/projects/waxseal-notes-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/waxseal-notes.webp" alt="Notes for a 40-minute Zoom call titled Q1 product roadmap sync, in the General meeting template. A two-line Summary is followed by a Discussion section with bullets on offline exports and onboarding clarity, and Key details with a code freeze on 18 January and 25 beta volunteers. Tabs read Notes, Transcript and Details, and there's an Export button." width="1324" height="1064" loading="lazy" /></picture><figcaption>Notes for a made-up meeting. This is sample text from the app's source code, not notes the app wrote.</figcaption></figure>

You can edit the notes, rewrite them with another template, or export them to PDF, Word or Markdown.

## What's encrypted

Recordings, transcripts and notes are encrypted with XChaCha20-Poly1305 before they're written to disk. Audio is encrypted about a second at a time, as it's recorded. The search index is kept in memory only. The preferences file, the downloaded models and anything you export aren't encrypted.

The random key that opens the library is kept by your system: in the Keychain on macOS, Credential Manager on Windows or the Secret Service on Linux. If that isn't available, the key goes in a file that only your account can read. If you add a passcode, the key is encrypted with another key derived from the passcode. If you forget it, there's no way to open the library.

<figure><picture><source srcset="/images/projects/waxseal-details-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/waxseal-details.webp" alt="Two rows from a meeting's Details tab. Audio: 38 min encrypted, two channels: you and them (146 MB). Stored: Encrypted on this computer (XChaCha20-Poly1305). Never uploaded. A button below reads Delete audio, keep transcript." width="1252" height="244" loading="lazy" /></picture><figcaption>How a made-up meeting is stored. You can delete its audio and keep the transcript.</figcaption></figure>

## What goes online

Your recordings, transcripts and notes aren't uploaded. The app makes two kinds of request:

- **Models.** Setup downloads a speech model (60 to 574 MB) and a notes model (1.1 or 2.5 GB) from Hugging Face, picked to suit your computer. Waxseal checks each file's SHA-256 hash before using it. Wait for the speech model before you record, because anything said before it's ready is saved as audio but not transcribed.
- **Updates.** At launch and then once a day, Waxseal reads a signed file on its website to find the latest version. It sends the app's version with the request, and no meeting data. New versions aren't installed for you, and a switch in Settings turns the check off.

<figure><picture><source srcset="/images/projects/waxseal-models-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/waxseal-models.webp" alt="A setup screen titled Two models, chosen for this computer. It says the computer has 16 GB of memory and Apple silicon. Whisper Large v3 Turbo, for speech recognition, is downloaded and verified. Qwen3 4B Instruct, for notes, is 44% downloaded, at 1.1 GB of 2.5 GB." width="1168" height="800" loading="lazy" /></picture><figcaption>The setup step that downloads the models, shown for a sample computer.</figcaption></figure>

## How it's built

Waxseal is three Rust programs: the app, a speech engine and a notes engine. The app starts each engine when it's needed and stops it after a few idle minutes to free memory. Audio is saved separately from transcription, so a slow or crashed engine doesn't interrupt a recording.

The computer's sound comes from Core Audio on macOS, WASAPI on Windows, and PulseAudio or PipeWire on Linux. The engines can use the GPU on a Mac, and they run on the CPU in the official Windows and Linux builds. The interface is built with Rune, like [Copperwick](/projects/copperwick/)'s.

## How it was made

The git history has 41 commits, dated November 30 and December 1, 2026. The core library and the engines came first, followed by audio capture, the app, exports, the website, packaging and UI tests. The changelog says version 1.0.0, released on December 1, open-sourced Waxseal under the MIT license and took out the trial, license activation and checkout service. Claude Opus 5.5 is named as a co-author on 33 of the commits.

## Try it

The [latest release](https://github.com/nearbycoder/waxseal/releases/latest) has a download for each system:

- **macOS 13 or later:** `Waxseal-macos-universal.dmg` (recording the other side of a call needs 14.2 or later)
- **Windows 10 or 11 (64-bit):** `Waxseal-windows-x64-setup.exe`, or a portable zip
- **Linux (x86-64, glibc 2.35 or later):** an AppImage or a `.deb`

Intel and AMD processors need AVX2. The builds aren't signed, so macOS and Windows will warn you the first time, and the README explains [how to open them](https://github.com/nearbycoder/waxseal#first-launch-of-an-unsigned-build). The [waxseal-site](https://github.com/nearbycoder/waxseal-site) repository holds the project's built website, including the file that the update check reads.

[Browse the source on GitHub](https://github.com/nearbycoder/waxseal). The creation date shown here is the GitHub repository's UTC creation date. The app drew the screenshots itself, with made-up people and meetings, and they're cropped here from the images in the repository's docs. All but the cover follow this site's light or dark theme.
