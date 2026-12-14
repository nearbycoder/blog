---
title: "I wrote Oil for coding agents. One asked me to change it."
description: "From a jumping beet in Slick to Pomodora, my first Mac app built with Oil and the Crude UI framework."
date: "2026-12-14"
tags: ["ai", "agents", "oil", "games", "macos", "t3-code"]
readTime: "8 min read"
featured: false
accent: "lime"
draft: false
---

In the first version of my game engine, when the little red beet in the picture above was standing perfectly still, his vertical velocity was 1,024.

I can explain.

His name is Beat. If he was moving up 20 millimeters per tick, the game stored 1,044. On the way down, it stored 1,004. When his shoes touched the ground, [this line of code](https://github.com/nearbycoder/slick/blob/3d7226686047b151484e4f37633eeea8882f0138/engine/layout.oil) told the game what to put back.

```text
const REST: u64 = 1024;
```

The game worked. The problem was that I was also the guy writing the programming language, and I'd specifically asked for it to be good at making games.

## On Friday I wanted to beat a benchmark

On December 11, I sent a coding agent in [T3 Code](https://t3.codes/) a write-up about a language called [Blood](https://blood-lang.org/). I'd been looking at graphs comparing command-line tools written in Blood to the programs they were replacing. I wanted to see if I could beat those numbers.

I had a name, **Oil**, and a fairly unreasonable list of things I wanted out of it. Compile fast. Catch mistakes while it still had the source in front of it. Build a server. Build a game. Compile to WebAssembly so I could run it in a browser. And design it for the thing that was going to write an awful lot of the code in it.

A coding agent.

One of my first follow-ups was about naming. Blood put a B in front of the names of its tools. Could we put an O in front of ours? That's how I ended up with [a directory of programs](https://github.com/nearbycoder/oil/tree/v0.4.1/bootstrap/tools) that includes `ogrep`, `ofd`, `odu`, `ojq` and `oawk`.

We did get our graphs. The [Oil 0.3 command tests](https://github.com/nearbycoder/oil/tree/v0.4.1/bench/agent/commands-passes/v0.3.0) favored Oil across all five of the main workloads on that Linux box. There's a detail in the results I like. Take the second run, look at the disk usage test and keep only the rounds where Oil ran before GNU `du`. Now it's too close to call. Even the order you start two programs in can change the story you tell about them.

## What do you give the agent when it's wrong?

Here's a little program I used to check [Oil](/projects/oil/) while writing this post.

```text
fn pace(metres: u64, seconds: u64) -> u64 {
    metres / seconds
}

fn main() -> unit needs { stdout } {
    print(pace(120, 4))
}
```

I can do that one in my head. It's 30.

The compiler won't build it.

`seconds` is an unsigned integer. It can be zero. If somebody else calls `pace` tomorrow, the fact that I happened to pass 4 today won't help them. Run `oil check --json` and the agent gets a possible division by zero, the file, line 2, column 12 and the byte offset of the slash.

Now the agent has a much better question to ask me. **What should happen when no time has elapsed?** For this example, I want zero. The body becomes one line.

```text
if seconds == 0 { 0 } else { metres / seconds }
```

Now it prints 30. I can also see from the two function signatures that `main` needs permission to write to standard output and `pace` just does math.

The first compiler was written in Rust. Today you can open [the source for the compiler](https://github.com/nearbycoder/oil/blob/v0.4.1/bootstrap/oil.oil) and read it in Oil. You still need a compiler to get started, so the repo includes a small prebuilt one called a seed. I used the Linux x64 seed to build the compiler, then had the result compile the same file again. Both builds came out to 388,421 bytes. Every byte matched the seed.

That's a fun program to get working in your own language. I also wanted a button I could click.

## Crude and a 15-byte step to the left

About an hour and twenty minutes after my first message about Oil, I sent over a link to [Rune](https://github.com/anomalyco/rune). I wanted to take a run at a UI framework like that, written in Oil. I called it [Crude](/projects/crude/) and asked for it to live in a separate repository. If it needed something the language didn't have yet, I wanted to find out the same way anybody else using Oil would.

Here's a tiny test you can try in [Crude's text editor](https://nearbycoder.github.io/crude/demo/grapheme/). Put the cursor at the end of `é🇯🇵👩🏽‍💻`. Hold Shift and press the left arrow once.

![Crude shows an accented e, the Japanese flag and a woman at a laptop. The final emoji is selected, and the counters show three clusters, eight scalars and 26 bytes.](/images/projects/crude-grapheme.webp)

_All three characters fit on one line. The last one takes up more than half the bytes._

The e and its accent take three bytes. The flag takes eight. The woman, her skin tone, the invisible joiner and the laptop take another 15. One press of the arrow key should select that last character in its entirety.

I ran the same edit twice, on Linux, without opening a window. Once I asked Crude for a PNG. That's the picture above. The other time I asked for its tree of controls. The text box reported that the selection started at byte 11 and ended at byte 26.

I can look at that picture and tell you the highlight looks right. An agent can check those two numbers every time it changes the editor.

## On Sunday the game engine filed a feature request

By Sunday I had an agent working on [Slick](/projects/slick/), a game engine written in Oil. You can [play Clover Run](https://nearbycoder.github.io/slick/play/) in your browser. Hold Space down to jump. Let go a little early to land on a shorter platform. Press 2 and you can try it in 3D.

![Beat in orange shoes at the foot of a ramp in Windmill Heights, with gold notes, apple trees and the sea beyond.](/images/projects/slick-windmill.webp)

_If you've been following along since [Quadrillion Beets](/articles/building-quadrillion-beets-from-a-youtube-playthrough/), apparently I'm still making games about beets._

Press 3 and you're in the editor. You can move the platforms around in the sandbox, open the Oil script, change it and compile it right there in the browser. The compiler itself runs as WebAssembly. When you're done you can hand somebody a single HTML file with a playable game in it.

The agent working on Slick said Oil's range checks had already caught a possible division by zero. Then it got to the part that was giving it trouble.

> My first language improvement would be checked signed cell reads and writes.

That brings us back to 1,024.

Oil could already do math with negative numbers. The problem came when the game had to remember one between frames. The workspace that holds the game state let you read and write unsigned numbers. To make room for falling, the game had moved zero up by 1,024. Every bit of code that touched velocity had to remember the arrangement.

I pasted that message into the conversation with the agent working on Oil. We'd already published 0.4.0. That evening we shipped [0.4.1](https://github.com/nearbycoder/oil/blob/v0.4.1/docs/releases/v0.4.1.md) with two new functions, `cell_i64` and `put_cell_i64`. Same eight bytes in memory. Now you could read and write them as a signed number.

Here's [what changed in Slick](https://github.com/nearbycoder/slick/commit/6edcf6d3f09f112ad1cb10e875ee612b091d7087). Going up, Beat loses 10 millimeters per tick of speed each step. Once he starts falling, gravity pulls a little harder. There's a limit to how fast he can fall.

```text
let falling = if rise < 0 { rise - 13 } else { rise - 10 };
let speed = if falling < -385 { -385 } else { falling };
```

And when he lands?

```text
set_signed(VY, 0);
```

I love that I got to ship a new version of a programming language so I could write zero.

Slick has a recording of the button presses it takes to finish each course. I replayed both. Beat collected 32 of 32 notes and rang the bell in 1,143 ticks in 2D and 983 in 3D. The game still worked. The next person reading the code has one less thing to figure out.

## On Monday I put Oil in my menu bar

[Pomodora](/projects/pomodora/) is my first native Mac app built with Oil and Crude. It's a Pomodoro timer, which is also why you'll find it [on GitHub under Pomodoro](https://github.com/nearbycoder/Pomodoro).

![Pomodora’s main window with 25:00 above the Start button, a fire lookout, a lake and a mountain sunset.](/images/projects/pomodora-window.webp)

_Sunset Lookout, one of 18 scenes. You can close the window and leave the clock running in the menu bar._

There are three places to see the time. The big window, the popover in the menu bar and a tiny clock that floats over your work. I wanted to be able to start a session in one, pause it in another and pick it back up with the space bar.

Crude gives the button a name that stays put, `toggle`, even as the label goes from Start to Pause to Resume. Every view sends the same action to [one Oil timer](https://github.com/nearbycoder/Pomodoro/blob/main/Sources/Oil/Timer.oil). While it's running, the timer remembers when it's due to finish.

That leaves a question the compiler has absolutely no business answering. What happens if I start a 25-minute focus session, close my laptop and open it tomorrow?

I ran the timer with a clock I could move forward by hand. I turned on automatic breaks and let the same session finish three times.

- **Five seconds late.** The app credited one session and started my break.
- **Five seconds and one millisecond late.** It credited the same session and waited for me to start the break.
- **A day late.** Still one session, logged at the time it was supposed to finish.

Here's the whole decision about starting the next timer. `end` is the deadline and `now` is the time on the clock when the app gets a chance to check it.

```text
if auto == 1 && minus(now, end) <= 5000 { start(now) }
```

I don't want my Mac putting in a full day of work while I'm asleep.

## The expensive part was drawing the numbers

Oil's Mac tools could build the timer as a command-line program. Getting a window on screen took [a small addition inside Pomodora](https://github.com/nearbycoder/Pomodoro/blob/main/Docs/MacApp.md). It produces an object file Apple's linker understands and connects Oil to six functions in the Objective-C runtime. AppKit handles the windows, menus and controls.

On the M5 Max used for the release, compiling the desktop app took about 10 milliseconds. Compiling and linking together took 94 milliseconds. A full repeat build with the art and sound already prepared took just over two seconds.

Then there was the clock.

In a five-second test, the first way of drawing those big changing numbers used 222 MiB of memory. Think about how many different characters a countdown ever draws.

```text
0123456789:
```

[That exact string is in the source](https://github.com/nearbycoder/Pomodoro/blob/main/Sources/Mac/Numerals.oil). The app asks the system font for those eleven outlines once per size and draws them again as the time changes. A separate text field still gives assistive software the current value. The same short test came in at 41 MiB. The [full measurements](https://github.com/nearbycoder/Pomodoro/blob/main/Docs/Performance.md) include the longer countdown, switching scenes and the much higher peaks during transitions.

On Friday I was asking an agent to make a language faster than somebody else's. By Monday I was looking at how much memory it took to draw a colon.

If you're writing a language for coding agents, here's the experiment I'd repeat. Give a second agent a real project, let it get far enough to do something awkward, then ask what it would change about the language. Ask to see the code that made it say that.

In my case it was a beet standing still.

You can [try the signed numbers in Oil](https://nearbycoder.github.io/oil/lab/?example=turn), [play with Crude](https://nearbycoder.github.io/crude/), [make a game in Slick Studio](https://nearbycoder.github.io/slick/play/#studio) or [download Pomodora](https://github.com/nearbycoder/Pomodoro/releases/latest) for an Apple silicon Mac running macOS 13 or newer.
