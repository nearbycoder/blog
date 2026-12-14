---
title: "Oil"
summary: "An experimental systems programming language for coding agents. Oil can compile its own compiler, check arithmetic before a program runs and point an editor to the exact expression it rejected."
role: "Creator"
createdAt: "2026-12-11T20:16:13Z"
year: "2026"
stack: ["Oil", "Rust", "WebAssembly", "Python", "JavaScript", "GitHub Pages"]
link: "https://nearbycoder.github.io/oil/"
githubLink: "https://github.com/nearbycoder/oil"
featured: false
accent: "amber"
draft: false
image: "/images/projects/oil.webp"
imageAlt: "A crest of glossy black oil with gold and violet reflections against a dark background."
imageCaption: "The wave from the Oil website."
---

Oil started with a question about the feedback a coding agent gets after it edits a program. Could the compiler catch a mistake, tell the agent exactly where to look and give it a way to check the fix on the same machine?

The [browser lab](https://nearbycoder.github.io/oil/lab/) runs an Oil compiler in WebAssembly. Choose a lesson, change the source and run it. The [quarter-turn example](https://nearbycoder.github.io/oil/lab/?example=turn) rotates a point through negative coordinates. It's a small introduction to the signed values that [Slick](/projects/slick/) uses for movement.

## What the compiler sees

Suppose you want a whole number of metres per second. Both inputs are unsigned integers. That still leaves a problem with the second one.

```text
fn pace(metres: u64, seconds: u64) -> u64 {
    metres / seconds
}
```

The Linux compiler rejects this function even when the only call in the file passes `120` and `4`. Zero is a valid value of `seconds`. With `check --json`, the diagnostic gives an editor the file, line, column and byte offset of the division.

<figure>
  <img src="/images/projects/oil-check.webp" alt="Oil reports a possible division by zero in pace.oil at line 2, column 12. The guarded version compiles and prints 30." width="1440" height="828" loading="lazy" />
  <figcaption>Two versions of the same example, checked locally with Oil 0.4.1 on Linux x64. The JSON is formatted with jq.</figcaption>
</figure>

For this example, the caller wants zero when there's no elapsed time. The guard makes the division happen only where the compiler can prove the denominator is positive.

```text
fn pace(metres: u64, seconds: u64) -> u64 {
    if seconds == 0 { 0 } else { metres / seconds }
}

fn main() -> unit needs { stdout } {
    print(pace(120, 4))
}
```

The `needs` clause tells you which effects a function uses. Here the calculation is pure. The function that prints the answer declares `stdout`.

## Building the compiler twice

The first implementation was written in Rust. There's now a [compiler written in Oil](https://github.com/nearbycoder/oil/blob/v0.4.1/bootstrap/oil.oil) with its own parser, checker and code generators. A small prebuilt compiler, called a seed, gets the process started.

For this page I checked the seed hashes, used the Linux x64 seed to build the compiler, then had that compiler compile the same source again. Both outputs were 388,421 bytes and matched the seed byte for byte. The [release notes](https://github.com/nearbycoder/oil/blob/v0.4.1/docs/releases/v0.4.1.md) include the hashes and the scope of the checks on each platform.

The Rust and self-hosted compilers implement different subsets of Oil. The [platform guide](https://github.com/nearbycoder/oil/blob/main/docs/platform-bootstrap.md) is a useful first stop if you want to take a program from one target to another.

## Programs that use it

[Crossing](https://nearbycoder.github.io/oil/crossing/) is a transit simulation with an editor built in [Crude](/projects/crude/). Change the speed of a route, step through the simulation and watch the shuttles move. The same rules run in the command-line tools and the browser.

<figure>
  <img src="/images/projects/oil-crossing.webp" alt="Crossing’s route editor shows five colored routes on a street map, numbered route selectors and controls for stepping the simulation." width="784" height="552" loading="lazy" />
  <figcaption>Route 1 at tick 7. Set its speed to zero to close it, then clear the field to let it run again.</figcaption>
</figure>

[Relay](https://github.com/nearbycoder/oil/tree/v0.4.1/bootstrap/examples/relay) puts a browser and a Linux desktop window on the same board. A local Oil service passes the edits back and forth over a WebSocket.

<figure>
  <img src="/images/projects/oil-relay.webp" alt="Relay’s Studio board has To do, In progress and Done columns. Polish mobile onboarding is open in a side panel with a comment thread." width="1200" height="760" loading="lazy" />
  <figcaption>The browser side of Relay. Both application images come from the Oil site.</figcaption>
</figure>

For a native Mac example, [Pomodora](/projects/pomodora/) uses Oil for the timer, the interface and even its ambient sound. For performance experiments, the [benchmark lab](https://github.com/nearbycoder/oil/tree/main/bench) keeps the inputs, results and cases where other implementations finished first.
