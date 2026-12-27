---
title: "Museum of Small Apocalypses"
summary: "Work the night shift in a museum of snow globes with disasters in them. Turn the volcano, hire Pip and decide how the world ends."
role: "Creator"
genre: "Incremental strategy"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T18:32:18Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/museum-of-small-apocalypses/play/"
website: "https://nearbycoder.github.io/museum-of-small-apocalypses/"
githubLink: "https://github.com/nearbycoder/museum-of-small-apocalypses"
series: "one-more-upgrade"
featured: false
accent: "teal"
draft: false
image: "/images/games/museum-of-small-apocalypses.webp"
imageAlt: "A woman with white hair and a long green coat stands with her hands behind her back, looking up at a snow globe twice her height. Inside it a volcano erupts over a small harbour town."
imageCaption: "Ada Vell and Mount Cinder. It's been sulking."
demoVideos:
  - src: "/videos/games/museum-of-small-apocalypses-trailer.mp4"
    title: "Do mind the glass"
    caption: "Ada shows you round in 54 seconds, up to a crate she'd rather you thought about first. English captions include the glass, the clockwork and the wave."
    captions: "/captions/museum-of-small-apocalypses.vtt"
    poster: "/images/games/museum-of-small-apocalypses-poster.webp"
    original: "https://nearbycoder.github.io/museum-of-small-apocalypses/media/trailer.mp4"
listen:
  src: "/audio/games/museum-of-small-apocalypses-8e5ac7132d.mp3"
  caption: "Ada Vell, at the start of your shift."
  transcript: "Good evening, Curator. Do turn the volcano. It’s been sulking."
---

There's a fishing town in the first snow globe. It was built on the best view of the end of the world and you're the one holding the key.

[Turn the volcano](https://nearbycoder.github.io/museum-of-small-apocalypses/play/). You only need to do it once. The spring runs for 12 seconds and Mount Cinder starts making ash.

The globe next to it is a frozen railway. Pour some ash into that.

<figure>
  <img src="/images/games/museum-of-small-apocalypses-ash.webp" alt="Two big snow globes on wooden stands in a dark green museum hall. A volcano is erupting in the left one and a trail of bright ash is flying across to a frozen railway station in the right one." width="1600" height="900" loading="lazy" />
  <figcaption>First train in sixty years, coming up.</figcaption>
</figure>

That's the whole game, really. You've got disasters on a shelf and you pour them into each other to see what happens.

## Pip can carry it

People start turning up to look and they pay you in curiosity. Buy **Coiled spring** for 36 and then **Pip the courier** for 72.

<figure>
  <img src="/images/games/museum-of-small-apocalypses-pip.webp" alt="The Mechanisms page in Studies. Pip the courier costs 72 curiosity and says Set one automatic route. Pip carries a dose whenever the source is ready. Key on a string is beside it, also 72." width="1140" height="716" loading="lazy" />
  <figcaption>Pip on the left. The thing Pip needs next is on the right.</figcaption>
</figure>

Pip's a tiny clockwork courier in a postman's hat. Open **Routes**, send the ash from Mount Cinder to Last Winter and you don't have to pour it any more.

You do still have to wind the volcano, and you'll forget. So save up another 72 and get **Key on a string**. It goes on Mount Cinder by itself and [winds the spring whenever it runs down](https://github.com/nearbycoder/museum-of-small-apocalypses/blob/8382842/sim/couriers.blood#L145-L147).

<figure>
  <img src="/images/games/museum-of-small-apocalypses-post.webp" alt="Pip flies into the railway globe with a trail of gold sparks behind. The station is lit up, a train is on the viaduct and there are northern lights. Mount Cinder says Wound, 3 seconds." width="1600" height="900" loading="lazy" />
  <figcaption>Nobody's touched anything for nine seconds. The volcano's wound and Pip's halfway through the glass.</figcaption>
</figure>

Leave the room for five minutes with only Pip working and you'll come back to 35 deliveries. Do the same with the key and it's 43. Pip needs five ash a trip, and without the key there isn't always five ash.

## Careful what you pour last

Every world gets to 100% and finishes. There are four ways each of them can end and [the last thing you poured in](https://github.com/nearbycoder/museum-of-small-apocalypses/blob/8382842/sim/clockwork.blood#L144-L163) decides which one you get.

So try sending some frost back into the volcano.

<figure>
  <img src="/images/games/museum-of-small-apocalypses-frost.webp" alt="The Pour frost panel. Last Winter has 18 frost. The transfer forecast for Mount Cinder says History plus 10 seconds, New print Loop, Pressure 0 to 15." width="920" height="612" loading="lazy" />
  <figcaption>It tells you before you pour. This one says Loop.</figcaption>
</figure>

If Pip's just been past with ash, the frost is going back the way it came. The museum calls that a loop, and you get The uphill river.

<figure>
  <img src="/images/games/museum-of-small-apocalypses-history.webp" alt="A history complete. Under a glowing crown of coals, a card reads Mount Cinder, Loop, The uphill river. The lava flows back into the cone. It leaves one hot stone at the foot of every bed. The choices are extract its law, run a different history or fuse it into another globe." width="920" height="624" loading="lazy" />
  <figcaption>One hot stone at the foot of every bed. That's quite a nice apocalypse.</figcaption>
</figure>

Now do it again without Pip. Turn the deliveries off in **Routes → Switches**, wait more than six seconds and pour exactly the same frost. This time the lava freezes clear and you get Glass harbour.

It's the same volcano and the same five frost. All you changed was whether Pip was at work.

There are 32 of these to find. When you're after a particular one, look at **New print** before you send anything. Then keep Pip away from it, because the next delivery gets a say too.

## Lend it to the sea

Finish a world and you can keep its law. Mount Cinder's is **Incandescence**, which puts 12 extra seconds into everything a globe pours.

You don't have to use it on a volcano. When High Tide turns up, go to **Archive → Laws** and lend it to the sea.

<figure>
  <img src="/images/games/museum-of-small-apocalypses-law.webp" alt="The Borrowed laws page. High Tide has Incandescence on loan, so every pour from the borrower carries 12 extra seconds. Suspension, from the railway, is also available." width="920" height="724" loading="lazy" />
  <figcaption>You can have it back whenever you like.</figcaption>
</figure>

A pour from High Tide into Last Winter normally moves it along 7 seconds. With the volcano's law it's 19. Then you can take the law off again and give it to somebody else, for nothing.

## One for later

Once you've got Violet Hour, there's a build worth saving for. Get **Singing glass** and **Palindromes**, then give High Tide and Violet Hour routes to each other.

Every delivery that matches a recipe now gives five seconds to every globe you own, and Palindromes makes both directions match. On one seven-globe save, a one-way route between them made 17 deliveries in two minutes. The loop made 30.

It would've been more, but loops build up pressure. At 100 the whole thing trips and that pair stops for 12 seconds. It did that three times. **Safety glass** helps. So does not doing this, but where's the fun in that?

You can refund a whole department for what you paid and you can shuffle the globes along the shelf for free.

## If you're on nights

Nothing here needs quick fingers. There's no dragging, no tapping over and over and no timed key presses. Number keys pick a globe, **T** turns it and **F** pours. On a controller it's the triggers, **X** and **Y**. There's bigger menu text, contrast, softer flashes, captions and reduced motion in Settings.

You can close the tab, too. It keeps going at half speed for the first two hours.

If you're streaming, put the four endings to a vote and see if chat can work out how to get the one they picked. They'll blame Pip.

There are 96 studies and eight globes. After that there's one more crate, and Ada would like a word before you open it.

Museum of Small Apocalypses was built with Codex and it's part of a set of incremental games called One More Upgrade. [Blood](https://blood-lang.org/) keeps every clock, courier and ending in WebAssembly. The trains, crowds and eruptions are drawn in Canvas 2D. OpenAI ImageGen made the [illustrations](https://github.com/nearbycoder/museum-of-small-apocalypses/blob/8382842/source/art-direction.md). Ada's voice, the music and the ringing glass came from OpenAI Sound.

[Museum of Small Apocalypses by nearbycoder](https://github.com/nearbycoder/museum-of-small-apocalypses) has MIT-licensed code and [original media](https://github.com/nearbycoder/museum-of-small-apocalypses/blob/8382842/MEDIA.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/museum-of-small-apocalypses/media/transcript.txt) that describes the pictures too.
