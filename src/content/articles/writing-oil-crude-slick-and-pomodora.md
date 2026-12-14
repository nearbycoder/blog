---
title: "I wrote a programming language called Oil. Then I built Crude."
description: "How I got Oil to compile itself and built a UI framework for Linux, the web and native Mac apps."
date: "2026-12-14"
tags: ["oil", "crude", "developer-tools", "ai", "agents", "webassembly", "macos", "t3-code"]
readTime: "12 min read"
featured: false
accent: "amber"
draft: false
---

My favorite file in the [Oil repository](https://github.com/nearbycoder/oil) is called [`oil.oil`](https://github.com/nearbycoder/oil/blob/v0.4.1/bootstrap/oil.oil).

That's the compiler for [Oil](/projects/oil/), the systems programming language I've been building for coding agents. It's written in Oil.

On Friday, December 11, at 3:31 in the afternoon, I [checked in the version that could build itself](https://github.com/nearbycoder/oil/commit/64f1ac8f4fad6217ba9408d5e8e8ad4bc4560fab). At 3:34, I [checked in the first piece of Crude](https://github.com/nearbycoder/crude/commit/d439a2b4d289660a046d8f5c1eecd8e6a53d715c), a UI framework written in Oil.

Three minutes and thirteen seconds between those two commits.

I'd already put a coding agent to work on Crude in a separate repo. I wanted to write the code behind a button once and reuse it in a Linux window, a browser or a Mac app. I was curious how far I'd get before I had to change the language.

Turns out a volume slider will tell you a lot about your compiler.

## I started with a graph

Earlier that Friday I'd sent an agent in [T3 Code](https://t3.codes/) a write-up about a programming language called [Blood](https://blood-lang.org/). I was looking at benchmarks for command-line tools written in Blood, comparing them with the programs I use every day.

I wanted to beat those numbers.

I even liked the way Blood named its tools. Could we put an O in front of ours? That's how I ended up with [`ogrep`, `ofd`, `odu`, `ojq` and `oawk`](https://github.com/nearbycoder/oil/tree/v0.4.1/bootstrap/tools).

We got [our graphs](https://nearbycoder.github.io/oil/#benchmarks). We also got a lesson in how easy it is to fool yourself with a benchmark. In [one set of disk usage tests](https://github.com/nearbycoder/oil/tree/v0.4.1/bench/agent/commands-passes/v0.3.0), Oil won overall. In the second run, if you look only at the rounds where Oil ran before GNU `du`, it was too close to call.

By then I was spending a lot more time thinking about a different question. I've watched coding agents work in languages designed for people. What would I change if I knew going in that an agent was going to write most of the code?

For one thing, I wanted the compiler to tell the agent exactly where it went wrong. I also wanted to know when it needed to stop and ask me a question.

## What should 512 divided by 4 be?

Here's a slightly broken version of the example in [Oil's first README](https://github.com/nearbycoder/oil/blob/ebbecb197181d8a1ea98faf0d141a84dd209d14d/README.md). You can paste it into [the Oil playground](https://nearbycoder.github.io/oil/lab/?example=hello) and hit Run.

```text
fn average(total: u64, requests: u64) -> u64 {
    total / requests
}

fn main() -> unit needs { stdout } {
    print(average(512, 4))
}
```

![Oil's browser compiler highlights the slash in total divided by requests and reports a possible division by zero on line 2.](/images/articles/oil-playground-average.webp)

_I'm passing in a four. I promise._

Oil checks `average` against what I said it would accept. I told it `requests` could be any unsigned 64-bit integer. That includes zero. Somebody calling this function tomorrow is entitled to take me at my word.

On Linux, `oil check --json` gave me the file, line 2, column 11 and the byte offset of the slash. That's enough information for an editor to highlight the problem or an agent to go straight to it.

Here's the part I want the agent to ask me about. **If the server hasn't received any requests, what do I want the report to say?**

For [the little program I wrote to report request times](https://github.com/nearbycoder/oil/tree/v0.4.1/bootstrap/examples/telemetry), I want zero. This is enough for Oil to figure out that the division is safe.

```text
if requests == 0 { 0 } else { total / requests }
```

Now it prints 128. See `needs { stdout }` on `main`? That's where I tell Oil this function can write to the terminal. Put a debug print inside `average` and the compiler will ask you to declare that there, too. You can [try a missing declaration in the playground](https://nearbycoder.github.io/oil/lab/?example=effect).

## How do you compile the first compiler?

I started with Rust.

The [first version of Oil](https://github.com/nearbycoder/oil/tree/ebbecb197181d8a1ea98faf0d141a84dd209d14d/src) was a Rust program that could read Oil, check it and generate C for Clang to compile. That gave me just enough of a language to start writing another compiler.

I went back to that Friday afternoon commit while writing this and rebuilt it from scratch. The part I like is [how small the handoff was](https://github.com/nearbycoder/oil/blob/64f1ac8f4fad6217ba9408d5e8e8ad4bc4560fab/bootstrap/reference/prelude.oil). Six functions. Read and write a number in memory. Read and write a byte. Redirect a file. Report an error.

With those six things available, the code in `oil.oil` could read its own source, break it into tokens, check function calls, pick CPU instructions and write a Linux executable.

So I used the Rust toolchain to build that compiler. Then I gave it `oil.oil`. Then I took the executable it produced and gave *that* one `oil.oil`.

Both Linux x64 builds came out to **41,691 bytes**. I compared them with each other and with the original compiler I checked in on Friday. Every byte matched.

If you've ever wondered what people mean when they say a language is *self-hosting*, that's it. You can keep going around that loop without Rust or Clang.

Today the [Oil 0.4.1 checkout](https://github.com/nearbycoder/oil/tree/v0.4.1/bootstrap#linux-bootstrap) includes a starting compiler called a seed. I ran the same two builds with that version. This time I got 388,421 bytes. Still identical.

Apparently I found a few things to add over the weekend.

## The program that compiled and got the wrong answer

Remember the request times? I gave that program a single request that came in at time 100 and took 14 milliseconds. The report said the average was 14 milliseconds.

Then I swapped the order of two fields in a record. The program still compiled. Now the same request took **100 milliseconds**.

Here's what the call looked like in the failing version.

```text
Sample(time, elapsed, success)
```

Time and elapsed time are both numbers. When I moved `elapsed` into the first position in the record, the timestamp quietly became the duration. Imagine an agent doing that halfway through a much larger edit and telling you the build passed.

So I added [labels to record constructors](https://github.com/nearbycoder/oil/tree/v0.4.1/bootstrap/tests/labeled).

```text
Sample(time: time, elapsed: elapsed, success: success)
```

With the labels I got 14 in either order. [Oil's `oagent` tool](https://github.com/nearbycoder/oil/tree/v0.4.1/bootstrap/tools/oagent) can now go through a project and propose the patch to add those names **before** you move the fields around.

I wanted to bring that same idea to building an interface. If an agent changed the order of three switches on a screen, how would it know it was still turning on the right one?

## Crude started with three switches

About an hour and twenty minutes after I first asked about Oil, I sent over a link to [Rune](https://github.com/anomalyco/rune). What got me interested was the idea that you could build an interface, interact with it and find out exactly what it did without ever opening a window.

I wanted that in Oil. I called it [Crude](/projects/crude/).

The first commit could draw into a rectangle and write a PNG. The next two gave me a column of switches, keyboard focus and a way to click on things. Here's how I set up the switches in [that little settings app](https://github.com/nearbycoder/crude/blob/main/examples/console.oil).

```text
column(52, 142, 640, 12);
toggle("LIVE PREVIEW", true);
toggle("HIGH CONTRAST", false);
toggle("REDUCED MOTION", false)
```

I give Crude the starting position, the width of the column and the gap between rows. It works out where to draw each switch and what counts as a click on it. Here's what I get when I turn on High Contrast.

![Crude's settings panel. The High Contrast switch is on and outlined in amber to show it has keyboard focus.](/images/articles/crude-console-hd.webp)

I made that picture twice. Once with the keyboard and once with a click. After running [the quick start](https://nearbycoder.github.io/crude/#quickstart), I ran these commands from the `crude` directory.

```sh
out/console png tab press > keyboard.png
out/console png tap 350 240 > pointer.png
cmp keyboard.png pointer.png
```

Same picture, down to the last byte. Change `png` to `tree` in those first two commands and Crude will tell you what it thinks is on the screen. Here's the part I care about.

```json
{
  "role": "switch",
  "label": "HIGH CONTRAST",
  "focused": true,
  "checked": true
}
```

Then I swapped the last two switches, rebuilt the app and ran both commands again.

The pictures still matched. **Both times I'd turned on Reduced Motion.**

Same problem as the request times. If I want High Contrast on, I need to check it by name. An agent can read that tree and tell me which switch got the click and where the keyboard focus went. I can look at the picture and tell it I don't like the color.

We both get to be useful.

## The slider that sent me back to the compiler

Let's say I want a volume slider that goes from 0 to 100 in increments of 5. Fifteen is a perfectly good value. Fourteen isn't.

The person using [Crude's slider](https://github.com/nearbycoder/crude/blob/316098e2da1e80144f39cc3631b044a57dc3e1a6/src/slider.oil) gets to pick the step size. I need to know if the value divides evenly by that step. The `%` operator gives me the remainder. And just like the division in `average`, it needs a check for zero.

```text
fn aligned(value: u64, step: u64) -> bool {
    if step > 0 {
        value % step == 0
    } else {
        false
    }
}
```

I went back to [the self-hosted compiler I had on Friday afternoon](https://github.com/nearbycoder/oil/tree/2c3ad06c0e3647265da1f6cff934dcf880425a34/bootstrap) and tried that function.

It told me I might divide by zero. Look at the line right above the percent sign. **I just checked.**

The [fix at 4:23 that afternoon](https://github.com/nearbycoder/oil/commit/ee61c8d169657ba2fdbec45c255af8c7179e46ad) was in `oil.oil`. The compiler keeps track of the smallest and largest numbers a variable could hold. Going into that `if`, the smallest possible value of `step` is zero. Inside the block it's one. When the compiler gets to the closing brace it has to put the zero back, or it'll let me do an unsafe division on the very next line.

Here's the fun part. **I used the compiler that couldn't build my slider example to build the compiler that could.**

I tried it while writing this. The new compiler matched the one in that commit byte for byte. It accepted the same file the old one rejected. Fifteen passed, fourteen failed and a step size of zero returned false. I tried dividing by `step` again after the closing brace and Oil caught it.

That's why I wanted Crude in its own repository. I could have spent the rest of Friday making `ogrep` faster and been perfectly happy with the language I had.

[Slick](/projects/slick/), my game engine, turned up another gap on Sunday. Oil could do math with negative numbers, but the cells where the game kept its state between frames only held unsigned values. The agent had moved zero up to 1,024 to leave room for falling. We added [signed storage in Oil 0.4.1](https://github.com/nearbycoder/oil/blob/v0.4.1/docs/releases/v0.4.1.md). I got to ship a new version of a programming language so I could [write zero](https://github.com/nearbycoder/slick/commit/6edcf6d3f09f112ad1cb10e875ee612b091d7087).

## The same edit on Linux and the web

Once Crude knew what a control was and what it could do, I had a choice to make for each app. How much of the interface did I want to take with me to the next platform?

For [Crossing](https://nearbycoder.github.io/oil/crossing/), the answer was pretty much all of it. It's a transit editor you can open in your browser or build as a [Linux desktop app](https://github.com/nearbycoder/oil/tree/v0.4.1/bootstrap/examples/transit/editor).

The dwell time tells a shuttle how long to wait at a stop. Open a fresh map, press **D** and type `256`.

![Crossing's route editor with Route 7 selected. The dwell field still reads 25 and the message under the map asks for a number from 0 to 255.](/images/articles/crude-crossing-dwell.webp)

_I typed three digits. There are two in the box._

The limit is 255. When I typed the 6, the editor kept the 25, left my cursor in the field and told me the range. Backspace, 0, Enter. Now the shuttle waits 20 ticks, or one second.

How many times should I have to write that interaction?

The [Oil code for the editor](https://github.com/nearbycoder/oil/blob/v0.4.1/bootstrap/examples/transit/editor/editor.oil) decides whether to accept each digit. Crude keeps track of which control has focus, the range it accepts and where it goes on the screen.

The [build script](https://github.com/nearbycoder/oil/blob/v0.4.1/bootstrap/examples/transit/editor/build.sh) has one list of source files for the map, the simulation, the editor and the Crude controls. It hands that list to two compilers. The Linux build adds code to talk to an X11 window. The web build adds a small Oil function the page can call when you press a key or tap the map. That version runs as WebAssembly and draws to a canvas.

I built both versions from the same checkout and ran [a recording of 34 actions](https://github.com/nearbycoder/oil/blob/v0.4.1/bootstrap/examples/transit/editor/session.json) against each one. That bad 6 is action 14.

At the start and after every action, the test compared the transit network, Crude's description of the controls and the actual pixels read back from a Linux window on a virtual display and a Chrome canvas. I ran it at two resolutions. All 35 checkpoints matched at each size.

Now if I change what happens when you type that 6, I have one place to make the change and two places to catch myself breaking it.

## Sometimes I want the browser to do the work

If I'm drawing a transit map, I want to be in charge of every pixel. If I'm typing a paragraph on my phone, I want the browser to handle the keyboard, text selection and paste.

[Daybook](https://nearbycoder.github.io/crude/daybook/) is a notebook I built to work that way.

![Daybook in a browser with a list of projects, a searchable notebook and an open entry about a morning at South Pier.](/images/articles/crude-daybook.webp)

_This copy of Daybook is one HTML file I opened from disk. It works offline._

The [Oil part](https://github.com/nearbycoder/crude/tree/main/examples/daybook) searches the notebook, sorts the entries, validates a backup before importing it and keeps track of what you can undo. [Crude's browser adapter](https://github.com/nearbycoder/crude/blob/main/docs/dom.md) gives you real HTML controls to type into.

I ran the same notebook model as a native program on Linux and as WebAssembly. The tests compared 29 views and documents. Then I ran the browser tests for the things a Linux command-line program can't tell me, like whether the editor fits on a phone and where focus goes when I save a note.

In Crossing, I wanted to share the drawing code. In Daybook, I'm quite happy for the text selection handles on your phone to look and behave just like they do everywhere else on your phone.

## My first Mac app in Oil

On Monday I put [Pomodora](/projects/pomodora/) in my menu bar. It's my first native Mac app built with Oil and Crude. It's a Pomodoro timer, which is why the [repo is called Pomodoro](https://github.com/nearbycoder/Pomodoro). You can [download it](https://github.com/nearbycoder/Pomodoro/releases/latest) for an Apple silicon Mac running macOS 13 or newer.

![Pomodora's main Mac window shows 25 minutes and a Start button over a lake and a fire lookout at sunset.](/images/projects/pomodora-window.webp)

_Sunset Lookout, one of 18 scenes. There's a much smaller version of that clock floating over my other windows when I need it._

I wanted to start a session in the main window, close it, pause from the menu bar and pick it back up from the little floating clock. Here's [the button in Oil](https://github.com/nearbycoder/Pomodoro/blob/main/Sources/Oil/Interface.oil).

```text
button(TOGGLE, "toggle", toggle_name());
```

The name I see changes from Start to Pause to Resume. The name Crude uses stays `toggle`. Whichever view I have open, that action goes to [one timer](https://github.com/nearbycoder/Pomodoro/blob/main/Sources/Oil/Timer.oil).

Crude describes the controls, lays them out and routes their actions. AppKit gives me the actual Mac windows, menus and buttons. Getting the two together took [some work on the Mac side](https://github.com/nearbycoder/Pomodoro/blob/main/Docs/MacApp.md). The app has its own extension to Oil's compiler that produces an object file Apple's linker can use. The code talking to AppKit is written in Oil, too.

Here's the test I'd take with me to any other platform.

I turn on automatic breaks, start a 25-minute focus session, close my laptop and forget about it until tomorrow. How much work did I get done?

I ran the Oil timer on Linux with a clock I could move forward by hand. Five seconds late, it counted one session and started my break. Five seconds **and one millisecond** late, it counted one session and waited for me. A day late, it still credited one session, right when it was supposed to end.

I don't want my laptop putting in a full day's work while I'm asleep.

## What I'd reuse for the next app

Say I wanted a web version of Pomodora. I'd start with that test. Then I'd take the timer and the actions behind the controls and give `toggle` a real HTML button, the same way Daybook gets a real text field. I'd have to decide where to save the session and what to do when a browser tab goes to sleep. I already know what the clock should say when it wakes up.

Oil is still experimental. It has [a Windows compiler](https://github.com/nearbycoder/oil/blob/v0.4.1/docs/platform-bootstrap.md), for instance, and I'd still have to build the part that connects Crude to native Windows controls.

If I were starting another Mac app today, I'd start with [Cadence](https://github.com/nearbycoder/crude/blob/main/docs/macos.md). It's a small Crude app with a window, a menu bar popover and a floating panel already talking to the same model. For the browser, there are [80 examples you can take apart](https://nearbycoder.github.io/crude/).

If you're curious, open the [Crude settings panel](https://nearbycoder.github.io/crude/demo/console/) and choose **UI tree**. Turn on High Contrast and watch what changes. Or [start with the compiler](https://nearbycoder.github.io/oil/lab/?example=hello) and see if you can get it to print 128.

I started Friday wanting a faster answer from `grep`. The part of this weekend I'm most excited about is that I can sit down on Linux, write a test for what happens when I close my MacBook and run it against the code that's counting down in my menu bar.
