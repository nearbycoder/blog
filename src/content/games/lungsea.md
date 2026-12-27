---
title: "Lungsea"
summary: "Your town has drifted down an island's throat, and the island is breathing. Take the little yellow sub, plant a brass wheel and ride the exhale."
role: "Creator"
genre: "Incremental underwater adventure"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T18:56:19Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/lungsea/play/"
website: "https://nearbycoder.github.io/lungsea/"
githubLink: "https://github.com/nearbycoder/lungsea"
featured: false
accent: "cyan"
series: "eight-ways-home"
draft: false
image: "/images/games/lungsea.webp"
imageAlt: "Lantern, a small round yellow submarine with a turquoise porthole, shines its lamp over a bank of glowing pink anemones. Huge ribs arch overhead in green water, and a little claw hangs from its cable."
imageCaption: "Lantern. One seat, one lamp, one hook."
demoVideos:
  - src: "/videos/games/lungsea-trailer.mp4"
    title: "One little light"
    caption: "Ruth keeps the lighthouse and she tells it best. One minute, with English captions for the voices, the bells and the bubbles."
    captions: "/captions/lungsea.vtt"
    poster: "/images/games/lungsea-poster.webp"
    original: "https://nearbycoder.github.io/lungsea/media/trailer-720.mp4"
listen:
  src: "/audio/games/lungsea-85bd6ab4c3.mp3"
  caption: "Ruth, over the radio."
  transcript: "Our little reef is breathing."
---

The water goes out for a few seconds. Then it comes back in. You're parked under a whole town in a tiny yellow sub called *Lantern*, and the cave you're both in is breathing.

The town's called Highwater. It slipped its moorings in a gale and ended up inside Bellweather Island, which is alive. [Take the sub out](https://nearbycoder.github.io/lungsea/play/) and press **Space**.

<figure>
  <img src="/images/games/lungsea-reel.webp" alt="Lantern floats below Highwater, a barge full of lit cottages and a lighthouse under a glass dome. Its cable has caught a brass wheel on the right. A second wheel glows on the left. The prompt says Reeling in, stay close until the line holds." width="1600" height="900" loading="lazy" />
  <figcaption>You can grab the first wheel without touching the steering.</figcaption>
</figure>

That's your winch. It's **A** on a controller, and a tap or a click on the wheel works too. Stay close for a second and you've got a brass valve and four brass to spend.

## Put it back

Now take the wheel to one of the pink hollows below you and press the same button. It goes in, the hollow opens up and a reef grows around it.

<figure>
  <img src="/images/games/lungsea-reef.webp" alt="Pale green blooms and pink anemones have grown around the brass wheel. Lantern hovers beside them inside a faint ring with a full air meter, and a big-eyed turquoise snail has come over for a look." width="1600" height="900" loading="lazy" />
  <figcaption>That was a hole a minute ago. The snail's called a kettle curl.</figcaption>
</figure>

Your air fills up whenever you're inside that ring. If you run out somewhere else, this is where you wake up, and you keep your brass and whatever you were carrying. You can also ride back here from the chart.

It pays, too. Little skiffs start taking brass up to Highwater, about two and a half a minute. They only work while you're out diving.

There are two hollows in each part of the island and you only need one of them. Go left or right. The money's the same.

<figure>
  <img src="/images/games/lungsea-outfit.webp" alt="The Outfit screen with a cutaway drawing of Lantern. Air flask, Twin screws, Optical winch and Courier rig cost 4 brass each, and the purse holds 4." width="960" height="636" loading="lazy" />
  <figcaption>Four brass. Four things that cost four brass.</figcaption>
</figure>

Get the **Air flask** first if you like poking around. Swimming back and forth on a full tank near the top of the cave, you get about 43 seconds. With one flask it's 58. The **Courier rig** is the patient choice and takes that first reef to nearly four brass a minute.

## Wait for it to breathe out

One breath takes eight seconds. The little meter under your depth tells you which way it's going, and you can see it in the walls.

<figure>
  <img src="/images/games/lungsea-breath.webp" alt="The same gap twice. On the left, two big green air sacs have swollen until there is only a narrow channel under Lantern. On the right they have shrunk back to the rocks and the channel is more than twice as wide." width="1568" height="750" loading="lazy" />
  <figcaption>Breathing in on the left, breathing out on the right. Lantern hasn't moved.</figcaption>
</figure>

Those green sacs [swell as the island breathes in](https://github.com/nearbycoder/lungsea/blob/7e8d6a7/lungsea/water.blood#L97-L106). They can shove you, but they can't hurt you. This gap is more than twice as wide at the end of the exhale.

Your first reef also gives you **Surge**, on **Shift**. Press it at the top of the exhale and you go further, and it's ready again in about two seconds instead of three and a bit. Don't sit there burning air to wait for one, though. If it's close, wait. If it isn't, go.

## It isn't the same dive twice

The first reef opens the way down to two more places, and they want different things from you. In the Cinder Kilns the hollows run hot, so you plant between breaths. In the Lattice they stay shut until you've found one of the locals and flashed your lamp at it with **F**.

<figure>
  <img src="/images/games/lungsea-lattice.webp" alt="The Lattice, a green underwater forest. A round spotted fish with pink fins and a glowing lure swims up behind Lantern, next to a pink hollow. A jellyfish with a warning mark drifts by the far wall." width="1600" height="900" loading="lazy" />
  <figcaption>A veil kit. The hollows open when it lights up.</figcaption>
</figure>

It'll follow you around for a bit after that. You also get three brass and a page in your journal.

Further down there's the Nightwell. It's dark, and the things with lights on their heads [only chase you if you're moving](https://github.com/nearbycoder/lungsea/blob/7e8d6a7/lungsea/ecology.blood#L106-L114).

<figure>
  <img src="/images/games/lungsea-nightwell.webp" alt="Black water between two walls of glowing coral. A pink fish with teeth and a light on its head has turned toward Lantern, which is holding still with Brake lit up." width="1600" height="900" loading="lazy" />
  <figcaption>Hold C. Think about something else.</figcaption>
</figure>

Hold **Brake** in the middle of them for twenty seconds and nothing touches you. Shuffle from side to side in the same spot and you get bitten five times in eight seconds, and that's your air gone. You can flash them, too, and they'll leave you alone for a moment.

Then there's the town. It has to come out of there somehow, and you're the one with the hook.

<figure>
  <img src="/images/games/lungsea-tow.webp" alt="Lantern pulls right at full thrust with a tight rope running back to the ring under Highwater. The whole town is moving. A gauge reads Tension 100 percent and one of three stays is free." width="1600" height="900" loading="lazy" />
  <figcaption>Six hundred people are asleep in there.</figcaption>
</figure>

Pull right until the line's tight. When one of the old chains stops you, press the winch to let it go. Surge helps.

## Before you go down

Reefs can learn a trade for eight brass. A garden gives you a wider patch of safe water. A co-op sends up more brass, and now and then a spare valve. A reef keeps whichever one you pick first, so put a garden where you keep running out of air.

If the air meter makes you tense, turn on **Calm** in Options. You never run out and the currents are gentler. **Squall** goes the other way. There are captions and reduced motion as well, and you can turn off the guiding lights if you'd rather get lost.

On a stream, let chat call left or right at every fork.

And there's a **Post** page in the journal. The letter in it isn't for you. Read it anyway.

Lungsea was built with Codex. [Blood](https://blood-lang.org/) runs the water, the winch and everything that bites in WebAssembly, 60 times a second. Canvas 2D draws it. OpenAI ImageGen made the [original art](https://github.com/nearbycoder/lungsea/blob/7e8d6a7/docs/art.md), and OpenAI Sound made the [music, the voices and the animals](https://github.com/nearbycoder/lungsea/blob/7e8d6a7/docs/sound.md).

[Lungsea by nearbycoder](https://github.com/nearbycoder/lungsea) has MIT-licensed code and [original media](https://nearbycoder.github.io/lungsea/credits.txt) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page. There's a transcript of the trailer on [the game's own site](https://nearbycoder.github.io/lungsea/).
