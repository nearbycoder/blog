---
title: "What Did I Come In Here For?"
summary: "You walked into Nana's kitchen and forgot why. Ten escape rooms, 70 puzzles and one talking doorknob stand between you and the reason."
role: "Creator"
genre: "Escape room"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 7"
createdAt: "2026-12-21T23:02:51Z"
year: "2026"
stack: ["Unity 7", "C#", "Angelo", "Python", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/what-did-i-come-in-here-for/play/"
download: "https://github.com/nearbycoder/what-did-i-come-in-here-for/releases/latest"
website: "https://nearbycoder.github.io/what-did-i-come-in-here-for/"
githubLink: "https://github.com/nearbycoder/what-did-i-come-in-here-for"
featured: false
accent: "amber"
draft: false
image: "/images/games/what-did-i-come-in-here-for.webp"
imageAlt: "A dark hallway of numbered doors with a red carpet. A large brass doorknob with a worried face floats in front of door 1, beside the title What Did I Come In Here For?"
imageCaption: "Handel. With an E. No, the other E."
---

You know when you walk into a room and forget why? Usually you stand there for a second and go back to the couch.

In **What Did I Come In Here For?** you walk into your Nana's kitchen, lose the thought and fall out after it. Now you're in the Bureau of Forgotten Reasons with a talking doorknob named Handel. There are ten locked rooms between you and whatever it was.

## Start in the kitchen

[The first room](https://nearbycoder.github.io/what-did-i-come-in-here-for/play/) is Nana's kitchen, reproduced from memory by someone who wasn't paying attention. Walk with **W A S D** and use things with a click or **E**. Everything you read is copied into a notebook, so you don't need a pen.

<div class="project-media-gallery">
  <figure><img src="/images/games/what-did-i-come-in-here-for-kitchen.webp" alt="A cheerful old kitchen with a teal and cream checkered floor, polka-dot wallpaper, green cabinets, a red fridge with a letter lock on it and a round table with a fruit bowl." width="1360" height="765" loading="lazy" /><figcaption>The fridge has a combination lock. So does yours, probably.</figcaption></figure>
  <figure><img src="/images/games/what-did-i-come-in-here-for-toaster.webp" alt="A shiny chrome toaster. Its dial has settings for Blonde, Postman, Toffee, Fence, Cat and Court case." width="1360" height="765" loading="lazy" /><figcaption>How do you like your toast?</figcaption></figure>
</div>

Most rooms have seven puzzles. If you're stuck, Handel has three hints for each one: a nudge, a proper clue and the answer. They cost you one, two and five minutes. Each room gives you an hour, and nothing explodes when it runs out. Somebody files an extension.

## Now serving 37

You are not 37.

<figure>
  <img src="/images/games/what-did-i-come-in-here-for-console.webp" alt="A counter display that says Now Serving 37. Below it are four buttons, plus 7, times 2, minus 13 and Flip, with five lights for presses left. A note says: five presses, then it resets for tea." width="1360" height="765" loading="lazy" />
  <figcaption>Get it to your number in five presses.</figcaption>
</figure>

After the Bureau there's a train that left in 1962 and still hasn't reached its point. There's a submarine whose captain is a goldfish, and an ice cream parlor staffed by penguins. The hotel in room nine may look familiar. You'll have been there before.

<div class="project-media-gallery">
  <figure><img src="/images/games/what-did-i-come-in-here-for-train.webp" alt="A long red train carriage. Three passengers with sheep-like curly white hair sit on the left, and a till and a row of tables run down the right." width="1360" height="765" loading="lazy" /><figcaption>The Lost Train of Thought.</figcaption></figure>
  <figure><img src="/images/games/what-did-i-come-in-here-for-freeze.webp" alt="An icy blue ice cream parlor called Brain Freeze with an igloo, red stools and a counter. A penguin in a purple party hat stands on the tiles." width="1360" height="765" loading="lazy" /><figcaption>Brain Freeze. The staff are professionals.</figcaption></figure>
  <figure><img src="/images/games/what-did-i-come-in-here-for-hotel.webp" alt="A hotel room covered in orange and brown circles, with an orange bed, an egg chair, a zigzag floor and an old television." width="1360" height="765" loading="lazy" /><figcaption>Déjà vu, in case you missed it the first time.</figcaption></figure>
</div>

Every room also has three lost left socks. That's 30 socks and no pairs.

Finish the story and you unlock **The Matches Run**, where you do all ten rooms back to back while a cake goes stale. I won't tell you whose cake.

## Exactly one right answer

**Story** always has the same answers. **Shuffled** and **daily** runs build new ones from a seed, so knowing the fridge code from last time won't help you.

That only works if a made-up puzzle can be solved. For the ones where you put things in order, [the generator](https://github.com/nearbycoder/what-did-i-come-in-here-for/blob/main/game/Assets/Scripts/Puzzles/Logic.cs#L27-L40) picks an answer and lists every clue that's true about it. Then it writes out every other possible order and adds clues until only the real one survives. Last, it tries taking each clue away again. If there's still one answer without it, you never see that clue.

Then [a robot plays every room](https://github.com/nearbycoder/what-did-i-come-in-here-for/blob/main/game/Assets/Scripts/Core/Bot.cs#L10-L13). It has to walk there and see the thing it wants to touch, using the same colliders you do. If a sock in the story ends up somewhere you can't reach, [the test fails](https://github.com/nearbycoder/what-did-i-come-in-here-for/blob/main/game/Assets/Scripts/Core/Bot.cs#L39).

When it finishes a room, the robot tests your save too. A room is [a list of things that have happened](https://github.com/nearbycoder/what-did-i-come-in-here-for/blob/main/game/Assets/Scripts/Core/Room.cs#L16-L17), and loading a game does them all again in an instant. So the robot starts the room again from the first half of its list and checks that nothing got lost.

## Before you forget

[Play in your browser](https://nearbycoder.github.io/what-did-i-come-in-here-for/play/). The first visit loads about 41 MB. Touch and controllers work, progress saves by itself and the puzzles are designed so you never have to tell colors apart.

The [downloads](https://github.com/nearbycoder/what-did-i-come-in-here-for/releases/latest) cover Windows, Macs with Apple silicon, Linux and Android. The Mac app isn't notarized, so you'll need to allow it in Privacy & Security the first time. The iPhone app is unsigned, for people who sign their own, but Safari can play the web version.

There's a [cheat sheet](https://nearbycoder.github.io/what-did-i-come-in-here-for/cheat-sheet.pdf) too. It's made from the game's own answers, so it's always right. It also spoils everything.
