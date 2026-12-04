---
title: "Sayzap"
summary: "A free, open-source dictation app for macOS, Windows and Linux, written in Rust. Hold a key, talk and let go: your speech is turned into text on your own computer, tidied up, and typed into whatever app you're using."
role: "Creator"
createdAt: "2026-12-01T03:58:01Z"
year: "2026"
stack:
  [
    "Rust",
    "Rune",
    "whisper.cpp",
    "llama.cpp",
    "Hugging Face",
    "Astro",
    "GitHub Actions",
    "GitHub Pages",
  ]
link: "https://nearbycoder.github.io/sayzap-site/"
githubLink: "https://github.com/nearbycoder/sayzap"
image: "/images/projects/sayzap.webp"
imageAlt: "Sayzap's Home screen in dark mode. A card says Hold Right Option and talk, with the buttons Start dictation and Change keys. Four counters below it include 1,284 words today and 1,406 dictations. The last dictation, tagged Slack and Chat message, reads: Hey Sam, the launch deck is ready for review. I moved the architecture slide to the end and tightened the demo script. The sidebar lists Home, History, Styles, Vocabulary, Models, Settings and About."
imageCaption: "The Home screen on macOS, drawn by the app itself with sample data."
demoVideos:
  - src: "https://nearbycoder.github.io/sayzap-site/media/demo/hud-demo.mp4"
    title: "One dictation, start to finish"
    caption: "A silent 9-second demo, served from the project's website. The app's real floating bar sits over a stand-in chat window and replays one recorded dictation, spoken by a synthetic voice, at its original speed. The live text appears and corrects itself, the bar says “Zapping…” and then “Polishing…”, and the finished message lands in the chat box."
    poster: "/images/projects/sayzap-demo-poster.webp"
featured: false
accent: "fuchsia"
draft: false
---

Sayzap is a dictation app for people who'd rather talk than type. Hold a key and say “Um, hey Maya, let's push the launch to Tuesday, no wait, Wednesday.” When you let go, “Hey Maya, let's push the launch to Wednesday” appears in whatever app you're using. The speech recognition and the tidying up both happen on your own computer. There's no account, and once you've downloaded a speech model, you can dictate offline.

Sayzap is open source under the MIT license and written in Rust, with [Rune](https://github.com/anomalyco/rune) (MIT) for the interface. [whisper.cpp](https://github.com/ggml-org/whisper.cpp) (MIT) runs OpenAI's Whisper speech models (MIT), and [llama.cpp](https://github.com/ggml-org/llama.cpp) (MIT) runs an optional language model, Qwen3.5 (Apache-2.0), that tidies the text.

## Hold a key and talk

The key is Right Option on a Mac and Right Ctrl on Windows and Linux, and you can change it. To talk hands-free, double-tap the key, and Sayzap listens until you tap it again, for up to 10 minutes. On Linux with Wayland, Right Ctrl doesn't work, so choose a combination of keys to hold, or press Ctrl+Alt+Space to start and stop.

The microphone opens as soon as the key goes down, so your first syllable isn't lost. If it was only a quick tap or a quick keyboard shortcut, the microphone closes again and nothing is typed.

While you talk, a small bar floats above your other windows with a waveform, a timer and the words so far. It never takes the keyboard focus, and clicks pass through it.

<figure><img src="/images/projects/sayzap-bar.webp" alt="The floating bar: a dark, rounded panel with a pink recording dot, a waveform that runs from violet to yellow, a Chat message tag and the time 0:02. Below them, the live text reads: so I was thinking we should move the launch to Tuesday." width="1000" height="176" loading="lazy" /><figcaption>The floating bar during a dictation, with sample text.</figcaption></figure>

Those words are a running guess. Up to twice a second, Whisper goes over the recording again (or just its last 26 seconds, if it's longer), so earlier words can still change. Nothing is typed into your app yet. When you let go, Sayzap trims the silence from both ends, transcribes the whole recording once more, and uses that text. If you've listed any names or jargon in Sayzap's vocabulary, Whisper gets them as a hint.

## From speech to clean text

The text first goes through some plain rules, which don't need a language model. They:

- remove “um” and “uh”, plus “like” and “you know” when commas set them off
- turn “new line” and “new paragraph” into line breaks
- apply corrections you make out loud
- swap in your own replacements, such as your whole sign-off for a short phrase

All but the last are for English only. A correction counts only when both words are the same kind of thing: two days, two months, two numbers or two names. One of the repository's tests shows where that stops:

<figure><picture><source srcset="/images/projects/sayzap-corrections-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/sayzap-corrections.webp" alt="Rust code: a test named same_kind_self_corrections_apply. Each line pairs a transcript with the text it should become. “We can ship it Tuesday, no wait, Wednesday.” becomes “We can ship it Wednesday.”, and “Let's meet at 3, sorry, 4pm.” becomes “Let's meet at 4pm.” After the comment “Not the same kind of word, or not clearly a correction: left alone”, four sentences stay as they are, among them “I'm sorry I mean it.”" width="1371" height="609" loading="lazy" /></picture><figcaption>From <code>crates/sayzap-core/src/cleanup.rs</code>. Each line has the transcript first, then the text it should become.</figcaption></figure>

Next comes a style. There are six, and Sayzap picks one by app, such as Chat message in Slack and Email in Thunderbird. You can choose styles for other apps too. On Linux with Wayland, Sayzap usually can't tell which app you're using, so you get your default style.

<figure><picture><source srcset="/images/projects/sayzap-styles-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/sayzap-styles.webp" alt="Six cards under Default style. Clean, marked Active: fixes punctuation, drops um and uh, applies your self-corrections, keeps your words. Email: a tidy email body with paragraphs. Chat message: short and natural, no stiff punctuation. Notes: crisp bullet points, one idea each. Code comment: concise technical text with identifiers kept exact. Verbatim, marked Instant: exactly what you said, lightly tidied, no AI rewrite." width="1440" height="538" loading="lazy" /></picture><figcaption>The six styles, with Clean as the default.</figcaption></figure>

If you've downloaded a Qwen3.5 model, it rewrites anything longer than two words to fit the style, except in Verbatim. The model is told that your words are text to edit, never a request, so “what's the weather” should come back as “What's the weather?” and not as an answer. Sayzap checks the rewrite before typing it. If the length is far off, if too many of the words are new, or if it takes more than eight seconds, you get the text from the rules instead.

## Typing into other apps

Sayzap types short text as keystrokes and pastes anything long or with line breaks. A typed line break would press Return, which could send a chat message too early.

<figure><picture><source srcset="/images/projects/sayzap-typing-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/sayzap-typing.webp" alt="The Typing section of Settings. Insert text by is set to Automatic, next to Type and Paste, with the note: Automatic types short text and pastes long or multi-line text. Restore my clipboard after pasting and Add a space after each dictation are both switched on." width="1440" height="384" loading="lazy" /></picture><figcaption>The typing settings on macOS.</figcaption></figure>

Each system has its own way to type into another app:

- **macOS:** keyboard events that carry the text, which need the Accessibility permission.
- **Windows:** the `SendInput` function.
- **Linux with X11:** the XTest extension.
- **Linux with Wayland:** the desktop's RemoteDesktop portal, which asks for permission once. Without it, the text goes to the clipboard, and the bar asks you to press Ctrl+V.

It doesn't type while a password field is active on a Mac, or into an app that runs as administrator on Windows. The text goes to the clipboard there too.

## What's stored and what goes online

The recording stays in memory and is never written to disk. The text is saved: Sayzap keeps a history of your dictations in a plain text file on your computer, for 90 days unless you change that. Each entry has both the finished text and the original transcript, even if the text only reached the clipboard. You can search the history, delete entries or turn it off.

<figure><picture><source srcset="/images/projects/sayzap-history-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/sayzap-history.webp" alt="Four dictations in the History screen, each tagged with an app and a style. Slack, Chat message: a note to Sam about a launch deck. Mail, Email: a short reply to Maria with a greeting and a sign-off. Code, Code comment: one line about retrying a request. Notes, Notes: a list of three tasks. Each has buttons to copy and delete it. Above them are a search box, the count 5 dictations and a Clear all button." width="1440" height="1094" loading="lazy" /></picture><figcaption>The history, with sample dictations in four styles.</figcaption></figure>

The app goes online for three things:

- **Models.** When you click Download, a speech model (60 to 874 MB) or a Qwen3.5 model (0.5 to 2.7 GB) comes from Hugging Face.
- **Update checks.** About a minute after it starts, and then once a day, Sayzap asks GitHub for the latest release. You can turn this off.
- **Updates.** If you click **Get the update**, it downloads the installer from GitHub, checks it against a signed checksum and opens it.

## How it's built

Sayzap runs as two programs. The one you see has the window, the tray icon and the floating bar. It starts the other one, `sayzap-engine`, which holds the speech and language models, and feeds it audio through a pipe. If a graphics driver fails or a model runs out of memory, only the engine stops, and the app starts it again.

whisper.cpp and llama.cpp share one copy of ggml, the library that does the math for both. It uses Metal on a Mac and Vulkan on Windows and Linux, or the processor if there's no suitable graphics chip.

GitHub Actions builds and tests the app on all three systems. The packaged engine has to transcribe a sentence read by a synthetic voice, and the typing code has to get text into a terminal window on Linux and a text field on Windows.

## How it was made

The commits date from November 30 and December 1, 2026. The speech engine came first, then the cleanup rules, the typing code for each system, the app and its website, and the installers. Version 1.0.0, released on December 1, made Sayzap free and open source and removed its payment and account code. Claude Opus 5.5 is named as a co-author on 26 of the 31 commits.

## Try it

The [latest release](https://github.com/nearbycoder/sayzap/releases/latest) has a download for each system:

- **macOS 13 or later:** `Sayzap-macOS-universal.dmg`
- **Windows 10 or 11 (64-bit):** `Sayzap-Windows-x64-Setup.exe`, or a portable zip
- **Linux (x86-64, glibc 2.35 or later):** an AppImage or a `.deb`

These builds are unsigned, so the README explains [how to open the app the first time](https://github.com/nearbycoder/sayzap#first-launch-on-an-unsigned-build). A short guide then checks your microphone, suggests models that suit your computer and lets you try a dictation. After that, Sayzap waits in the menu bar or tray. It also opens when you log in, unless you turn that off. The built website is in [sayzap-site](https://github.com/nearbycoder/sayzap-site).

[Browse the source on GitHub](https://github.com/nearbycoder/sayzap). The creation date shown here is the GitHub repository's UTC creation date. The screenshots come from the repository's docs, where the app drew them itself with made-up sample data. They're cropped for this page, and most have light and dark versions that follow this site's theme.
