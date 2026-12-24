---
title: "Vampi"
summary: "A workspace you change by asking. Say what should be different, and the coding agent you already use rebuilds the screen while you keep working on it."
role: "Creator"
createdAt: "2026-12-23T00:09:34Z"
year: "2026"
stack: ["Blood", "WebAssembly", "SQLite", "MCP", "Node.js"]
link: "https://nearbycoder.github.io/vampi/"
githubLink: "https://github.com/nearbycoder/vampi"
featured: false
accent: "red"
draft: false
image: "/images/projects/vampi.webp"
imageAlt: "Vampi's home screen on cream paper with black ruled tables, narrow capitals and a green highlight, like a printed timetable. A chat on the right explains the new style and offers an undo button."
imageCaption: "\"Make all of Vampi look like a printed railway timetable from the 1930s.\""
---

Most software gives you a settings page. You go there to find out that the thing you want to change isn't on it.

**Vampi** is a workspace for your notes, boards and little tools, and all of it can be changed. You don't look for the setting. You say what you'd like to be different, and it's different.

[Try it in your browser](https://nearbycoder.github.io/vampi/). The page is running the real thing.

## One sentence

This is what it looks like when you install it.

<figure>
  <img src="/images/projects/vampi-before.webp" alt="Vampi with a plain dark theme. A box asks what do you want to make, a chat on the right shows the agent reading files, and two pages are previewed below." width="1360" height="765" loading="lazy" />
  <figcaption>Before. The agent has just been asked.</figcaption>
</figure>

The request was for a printed railway timetable from the 1930s: cream paper, black ink, one dark green, tall narrow capitals, thin rules. That's the picture at the top. It took Claude Code 90 seconds, and the site plays the recording back faster.

It isn't only colors. The list of pages turned into a numbered table with ruled lines, because that's what a timetable would do.

You can ask for a whole page as well. This one was "a page for a small choir," with who sings which part and a warning when a part has too few voices.

<figure>
  <img src="/images/projects/vampi-choir.webp" alt="A page called Choir with twelve singers in four parts, the next rehearsal on Tuesday 5 January, a warning that alto and tenor have too few voices, and lists of singers with check marks." width="1360" height="765" loading="lazy" />
  <figcaption>We need a tenor. Every choir needs a tenor.</figcaption>
</figure>

## A thousand little apps

If you don't know what to ask for, there are [101 designs](https://nearbycoder.github.io/vampi/designs/) and [1,002 mini apps](https://nearbycoder.github.io/vampi/apps/) on the site. Each app is one file. Copy it, paste it into your Vampi, and then complain about it until it's how you want it.

<div class="project-media-gallery">
  <figure><img src="/images/projects/vampi-apps.webp" alt="Eighteen small apps in a grid, among them a bird list, a drum machine, a sailboat for team notes, a cocktail card, a stopwatch, a departures board and a wheel of feelings." width="1360" height="474" loading="lazy" /><figcaption>Each one has a look of its own.</figcaption></figure>
  <figure><img src="/images/projects/vampi-designs.webp" alt="The same Vampi home screen in sixteen designs, including a newspaper, a comic, a blueprint, a terminal and one with piano keys." width="1360" height="873" loading="lazy" /><figcaption>The same screen, sixteen ways.</figcaption></figure>
</div>

## Why it doesn't fall over

A screen in Vampi is a small program kept in a database, next to your own things. When you ask for a change, the agent edits that program. Nothing restarts, and what you'd typed is still there, because your things and the screen are kept apart.

The obvious worry is that one bad edit breaks the page you're working on. So [every change is tried out first](https://github.com/nearbycoder/vampi/blob/main/packages/coven/engine.blood#L175-L207). Vampi runs the new version by itself, out of sight, and presses all the buttons. If something breaks, the agent gets the line and the reason, and you never see it.

The part I like is what happens when it changes something that other pages use, like a button. Then it tries those pages too. If one breaks, it tries that page again with the old button. If it was already broken, that isn't this change's fault, and the change doesn't get blamed for it.

And anything can be undone.

## Before you move in

There are [downloads](https://github.com/nearbycoder/vampi/releases/latest) for Mac, Windows, Linux and Android. It runs on your own computer, and you need a coding agent that's already signed in: Claude Code, Codex, Antigravity or OpenCode. Vampi runs the program you have and never sees your login.

It's early. Things are missing, and an update might break your data, so keep a copy of anything you care about. The Mac and Windows apps have only been started on GitHub's machines so far, and the Android one on an emulator. The Android app is a window onto the Vampi on your computer. There's no iPhone app to download yet. And please don't put it on the open internet. It's meant for your own network.

It's written in [Blood](https://blood-lang.org/), a young programming language that somebody else made. I'm only responsible for the vampire.
