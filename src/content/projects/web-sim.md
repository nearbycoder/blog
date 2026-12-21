---
title: "Web Sim"
summary: "Drop an iPhone or Android build into a browser tab, tap around in it and write a test in plain text. The file never leaves your computer."
role: "Creator"
createdAt: "2026-12-18T20:39:38Z"
year: "2026"
stack: ["Oil", "WebAssembly", "TypeScript", "JavaScript", "Node.js", "MCP", "GitHub Pages"]
link: "https://nearbycoder.github.io/web-sim/"
githubLink: "https://github.com/nearbycoder/web-sim"
featured: false
accent: "violet"
draft: false
image: "/images/projects/web-sim.webp"
imageAlt: "Web Sim Studio shows a weather app running on an iPhone 18 Pro. Six example apps are listed on the left and a four-line test sits on the right."
imageCaption: "Studio in a browser tab, with the test for Daylight ready to run."
---

You've got an `.ipa` and no Mac. Or you've got an `.apk` and no patience for an emulator. Drop it on a web page.

[Web Sim Studio](https://nearbycoder.github.io/web-sim/studio/) runs the app right there in the tab. The file stays on your computer, and the app can't get online.

## Try the weather first

Studio opens with a weather app called [Daylight](https://nearbycoder.github.io/web-sim/studio/?app=daylight). Tap the °F button. Tap the name of the lake to go somewhere else.

Then open **Inspect**. That's a list of the buttons and text the app has on screen. Tap a control in the list and it gets tapped in the app. Press **+** next to it and you've written a line of a test.

## Three lines, two phones

```text
tap "Drink water, 8 glasses, incomplete"
tap "Take a walk, 20 minutes, incomplete"
expect "2 of 4 complete"
```

That's a whole test. I wrote it for [Daymark](/projects/daymark/), a habit tracker I made for iPhone and again for Android. It passes on both.

<div class="project-media-gallery">
  <figure><img src="/images/projects/web-sim-android-test.webp" alt="Daymark on a Pixel 7 with two of four habits checked. Beside it, Studio reports three steps passed." width="1440" height="900" loading="lazy" /><figcaption>The Android build on a Pixel 7.</figcaption></figure>
  <figure><img src="/images/projects/web-sim-iphone-test.webp" alt="The same two habits checked in Daymark on an iPhone 18 Pro. Studio again reports three steps passed." width="1440" height="900" loading="lazy" /><figcaption>The iPhone build, same three lines.</figcaption></figure>
</div>

Studio [reads the whole test](https://github.com/nearbycoder/web-sim/blob/main/studio/pages/steps.mjs#L1-L7) before it touches anything. If you misspell a command on the last line, you find out before the first tap.

A test can also type, swipe, wait, rotate the phone and fold it.

<figure>
  <img src="/images/projects/web-sim-duo.webp" alt="Daylight fills the wide inner screen of an unfolded iPhone Duo. A sunset over a lake runs behind the temperature and an hourly forecast." width="1212" height="1134" loading="lazy" />
  <figcaption>Daylight on an iPhone Duo, one <code>fold</code> later.</figcaption>
</figure>

The device menu has 79 iPhones and iPads for an iPhone app, and 43 phones and tablets for an Android one. It goes back to the first iPhone, in case you've been putting off an upgrade.

## Who's pretending to be the phone?

There's no copy of iOS in here, and Studio doesn't start an Android emulator either.

An iPhone app is a pile of ARM64 instructions. My [Oil](/projects/oil/) code [turns them into WebAssembly](https://github.com/nearbycoder/web-sim/blob/main/docs/ios-runtime.md#arm64-to-webassembly-jit) while the app is running, and an open-source CPU emulator called Unicorn covers what that can't. When the app asks for a button or today's date, Oil and JavaScript come up with the answer.

An Android app carries bytecode instead, so there's [an interpreter for that](https://github.com/nearbycoder/web-sim/blob/main/oil/dex/07-interpreter.oil). It's in Oil too.

That means Web Sim only knows the parts of iOS and Android it's been taught. Some apps will stop when they ask for something it's never heard of. Encrypted App Store downloads won't open, and an Android app that needs native libraries may not even start. Check the finished app on a real phone.

## Let something else do the tapping

The [desktop download](https://nearbycoder.github.io/web-sim/#downloads) runs on Windows, Mac and Linux and adds a command line. Open your app with the first command, then use a second terminal for the rest.

```sh
./web-sim "My App.apk"

./web-sim wait --screen app
./web-sim inspect
./web-sim screenshot screen.png
```

It has an MCP server as well. An agent can install a build, tap a button by its name and look at what happened. The [desktop guide](https://github.com/nearbycoder/web-sim/blob/main/docs/desktop.md) covers both.

The Windows builds aren't signed and the Mac ones aren't notarized, so your computer may complain the first time. There's nothing to install for Studio. You just need a recent version of Chrome or another Chromium browser. [Open it](https://nearbycoder.github.io/web-sim/studio/) and drop something in.
