---
title: "Orchard Overdrive"
summary: "Drive a train full of fruit trees across the salt with a wall of dust right behind you. Pull rain out of the sky on the way, because the trees are thirsty."
role: "Creator"
genre: "Train driving"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T16:50:53Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/orchard-overdrive/play/"
website: "https://nearbycoder.github.io/orchard-overdrive/"
githubLink: "https://github.com/nearbycoder/orchard-overdrive"
featured: false
accent: "amber"
series: "eight-ways-home"
draft: false
image: "/images/games/orchard-overdrive.webp"
imageAlt: "A big red train races over shiny wet salt, pulling a long row of glass carriages full of orange and pear trees. Two blue balloons sprinkle rain on them. A huge cloud of orange dust is coming up behind."
imageCaption: "They're late because of the pears."
demoVideos:
  - src: "/videos/games/orchard-overdrive-trailer.mp4"
    title: "On account of the pears"
    caption: "A radio announcer gets very worked up about fruit for 50 seconds. English captions include the whistle, the wind and the bell."
    captions: "/captions/orchard-overdrive.vtt"
    poster: "/images/games/orchard-overdrive-poster.webp"
    original: "https://nearbycoder.github.io/orchard-overdrive/media/trailer-720.mp4"
listen:
  src: "/audio/games/orchard-overdrive-425e96a76f.mp3"
  caption: "Nell, as you pull away."
  transcript: "Hang on to your fruit!"
---

You've got one orange tree in a glass carriage and there's a wall of dust behind you. [Start the engine](https://nearbycoder.github.io/orchard-overdrive/play/).

Press **W** for power. Now look up. There's a blue balloon coming and it's full of rain.

<figure>
  <img src="/images/games/orchard-overdrive-rain.webp" alt="A red train with one carriage of oranges on white salt. A blue balloon ahead has a dashed ring round it and a label that says hose. The sign at the top says Catch rain, tap hose. Orange dust fills the sky on the left." width="1600" height="900" loading="lazy" />
  <figcaption>Wait for the ring. Then get it.</figcaption>
</figure>

Tap **Space** when the ring's round it. Tap again before the next balloon and you'll water the tree. A watered tree gives you fruit, and it fills up your boost too.

Get the second balloon the same way. Then stop looking at the sky, because there's a bend.

<figure>
  <img src="/images/games/orchard-overdrive-bend.webp" alt="The train is doing 136 and a red sign says Bend, 84 max, 105 metres away. A tip says hold Brake to slow down and release to coast." width="1600" height="900" loading="lazy" />
  <figcaption>You're doing 136. That says 84.</figcaption>
</figure>

Hold **S** until the sign goes green. Let go and the train rolls along at 84 on its own, which is exactly what the sign wants. [Only just making it](https://github.com/nearbycoder/orchard-overdrive/blob/816b1a4/simulation/drive.blood#L173-L176) is called a close shave and you get extra for it.

That's the game, really. Rain, brake, rain, brake, and don't hang about.

## You can just not brake

I mean, you can. If you keep the power on and hit all three bends, you'll get to the first station in 31 seconds with six fruit and three dents.

If you catch all seven balloons, brake for the bends and use your boost, it takes about a second longer and you get 31 fruit.

Try the no brakes thing on the second trip and the train falls to bits.

Braking the whole way isn't any good either. The dust gets you in 15 seconds.

## Pick a side

The track splits. Press **X** to throw the switch before your nose gets there.

<figure>
  <img src="/images/games/orchard-overdrive-fork.webp" alt="The track splits into an upper and a lower line 70 metres ahead. The board says rain pair on the upper line and tight bend on the lower line. The switch is set to upper." width="1600" height="900" loading="lazy" />
  <figcaption>Up for rain. Down for a bend you didn't need.</figcaption>
</figure>

Go up on the first one. There are two balloons up there, and if you catch all seven on the trip you get a brass ticket and six more fruit.

Later on you'll be picking between a jump and a low gate, or a gust and some rain. A gate wants you slow. A jump wants you fast.

<figure>
  <img src="/images/games/orchard-overdrive-jump.webp" alt="The train's front half is in the air over a gap in the track at 136 kilometres an hour. It's now pulling a pear carriage, an orange carriage and an apricot carriage. A hose is watering the one at the back." width="1600" height="900" loading="lazy" />
  <figcaption>The trees are fine. The trees love it.</figcaption>
</figure>

## Put the pears at the front

Every tree you pick up changes the train. The first station gives you a pear, and the pear [makes its own water](https://github.com/nearbycoder/orchard-overdrive/blob/816b1a4/simulation/drive.blood#L72-L79).

<figure>
  <img src="/images/games/orchard-overdrive-shed.webp" alt="The rail shed with 31 fruit to spend. The pear carriage is at the front and the orange carriage is behind it. Labels say dew every 6 seconds and double orange harvest." width="878" height="746" loading="lazy" />
  <figcaption>Click one, then the other. They swap.</figcaption>
</figure>

It does that every nine seconds at the back. Swap it with the orange so it's next to the engine and it's every six. The orange only has to be touching the pear to give double fruit, so you don't lose anything.

Then there's an apricot that charges your boost when you brake, a plum that keeps you steady in the wind and a fig that likes having neighbours. You can't put everybody at the front.

The workshop has 14 upgrades. Get **Long throw** first. It's six fruit and you can grab balloons from further away. Save up for **Rain kite** after that, because it grabs a passing balloon for you every seven seconds.

## Then you turn round

It's four trips out and four trips home. I won't say why you're going back.

On the way home you've got planting to do.

<figure>
  <img src="/images/games/orchard-overdrive-plant.webp" alt="The train has five carriages now. It leans over a wooden planter by the track and a bushy little orange tree has popped up in it. The sign says roots down. Nell says first one in the ground. There's a town with a clock tower behind." width="1600" height="900" loading="lazy" />
  <figcaption>One down. Seven to go.</figcaption>
</figure>

It's the same hose and the same button. If you go past one, the train goes back and you have another go. There are eight gardens and some of them want you to slow down first. The dust is a lot faster by now.

## One more lap

When you've finished, **Seed Express** gives you a new track for any number from 1 to 9999. Do the same number again and a blue diamond shows where you were last time. Try 1706. It's got a moon.

There are four special services too. Each one unlocks one of the 14 upgrades, and those [only work if the right tree's in the right place](https://github.com/nearbycoder/orchard-overdrive/blob/816b1a4/simulation/engine.blood#L126-L138). Now you've got to shuffle everybody again.

If you'd rather look at the trees, pick **Sunday** in Settings and turn on planting help. It'll drive the whole way there and back without you touching anything. You can also get help with just the speed or just the rain. There are captions and reduced motion, and it works with a keyboard, a mouse, touch or a controller.

[The game's homepage](https://nearbycoder.github.io/orchard-overdrive/) is a train timetable. There's a seed catalogue on it too, so go and meet the fruit.

Orchard Overdrive was built with Codex. [Blood](https://blood-lang.org/) runs the train, the track and the dust in WebAssembly, and Canvas 2D draws them. OpenAI ImageGen painted [the cover](https://github.com/nearbycoder/orchard-overdrive/blob/816b1a4/art/cover-prompt.md), and OpenAI Sound made the [music, the noises and the voices](https://github.com/nearbycoder/orchard-overdrive/blob/816b1a4/notes/PRODUCTION.md).

[Orchard Overdrive by nearbycoder](https://github.com/nearbycoder/orchard-overdrive) has MIT-licensed code and original media under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page.
