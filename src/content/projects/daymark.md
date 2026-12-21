---
title: "Daymark"
summary: "A habit tracker with four habits, seven days and no account. There's an iPhone app and an Android app, and each one is a single source file."
role: "Creator"
createdAt: "2026-12-20T06:10:25Z"
year: "2026"
stack: ["Objective-C", "UIKit", "Java", "Android", "GitHub Actions"]
githubLink: "https://github.com/nearbycoder/daymark"
featured: false
accent: "emerald"
draft: false
image: "/images/projects/daymark.webp"
imageAlt: "Daymark on two phones. Two of today's four habits are checked on the first and three on the second. Four finished days are mint green in the row of dates at the top."
imageCaption: "iPhone on the left, Android on the right. Both are running in Web Sim."
---

Drink water. Take a walk. Read a book. Wind down. That's the whole app.

There's no account and nobody counting your streak. Tap a habit when you've done it. Tap it again if you were being optimistic. The last seven days sit in a row across the top. Finish all four and that day turns mint green as soon as you move on to another one.

If you forgot to check off Saturday's walk, tap Saturday and fix it. **Reset day** clears the whole day, then turns into **Undo reset** in case that was your thumb.

## Pick your own four

The habits in there are samples. There's no settings screen, so you change two lines at the top of [the iPhone app](https://github.com/nearbycoder/daymark/blob/main/ios/Sources/Daymark.m#L6-L7) or [the Android one](https://github.com/nearbycoder/daymark/blob/main/android/app/src/main/java/dev/websim/daymark/MainActivity.java#L23-L24) and run it again.

Do that on day one. The app remembers each habit by its place in the list, not its name. Swap "Take a walk" for "Call Mom" on a Friday and it'll look like you've been calling Mom all week.

## A good day is 15

Water is worth 1, a walk is 2, a book is 4 and winding down is 8. Add up the ones you did and that's what gets saved. One number for the whole day.

A tap [flips one habit on or off](https://github.com/nearbycoder/daymark/blob/main/ios/Sources/Daymark.m#L185) inside that number. The only way to get to 15 is to do all four, so [15 is what turns a day mint green](https://github.com/nearbycoder/daymark/blob/main/ios/Sources/Daymark.m#L107).

## It's midnight. Which day did you mean?

You're in bed and the app's been open for a while. It's still on Sunday. You tap "Take a walk."

<div class="project-media-gallery">
  <figure><img src="/images/projects/daymark-midnight-before-tap.webp" alt="The iPhone app at 11:59 on Sunday, December 20. Drink water is checked and Take a walk isn't." width="720" height="1134" loading="lazy" /><figcaption>11:59. The water's done.</figcaption></figure>
  <figure><img src="/images/projects/daymark-midnight-after-tap.webp" alt="The app at 12:00 on Monday, December 21. Take a walk is checked and Drink water is empty again." width="720" height="1134" loading="lazy" /><figcaption>12:00, one tap later. That's Monday's walk.</figcaption></figure>
</div>

iOS tells the app when the date changes, but your thumb can get there first. I left it open past midnight in [Web Sim](/projects/web-sim/) to check. You tapped a habit under Today, and today is Monday now, so [Monday gets it](https://github.com/nearbycoder/daymark/blob/main/ios/Sources/Daymark.m#L162-L170). Sunday keeps its water. If you were resetting the day or fixing an older one, the app moves to Monday and leaves everything alone.

The Android app is more careful. It notices the date has changed, shows you Monday and [ignores that first tap](https://github.com/nearbycoder/daymark/blob/main/android/app/src/main/java/dev/websim/daymark/MainActivity.java#L77-L87), whatever it was. You tap again.

## Build one for your own phone

This one isn't in a store and there's no download. Each app is a single source file with fewer than 300 lines and no added libraries, so there isn't much to read first.

For an iPhone, open the [Xcode project](https://github.com/nearbycoder/daymark/tree/main/ios) and choose your own signing team and bundle ID. It needs iOS 16 or newer. For a phone with Android 8 or newer, plug it in with USB debugging on and run this with JDK 21 and Android SDK 35 installed:

```sh
cd android
./gradlew :app:installDebug
```

If you've already got a build, you can [drop it into Web Sim](https://nearbycoder.github.io/web-sim/studio/) and try it without a phone.
