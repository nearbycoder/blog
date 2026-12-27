---
title: "Whalelight Chorus"
summary: "Plant a coral, tap it twice in time and hatch a sea bunny who keeps the beat. Then grow a whole reef that can sing a lost whale home."
role: "Creator"
genre: "Incremental music garden"
platforms: ["Web"]
engine: "Blood and Canvas 2D"
createdAt: "2026-12-27T18:57:17Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Canvas2D", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/whalelight-chorus/play/"
website: "https://nearbycoder.github.io/whalelight-chorus/"
githubLink: "https://github.com/nearbycoder/whalelight-chorus"
series: "one-more-upgrade"
featured: false
accent: "indigo"
draft: false
image: "/images/games/whalelight-chorus.webp"
imageAlt: "A blue whale with golden stars on her back leans close to the ripples of a glowing pink coral."
imageCaption: "She's listening. Go on."
demoVideos:
  - src: "/videos/games/whalelight-chorus-trailer.mp4"
    title: "Start with one little coral"
    caption: "One coral to a whole reef in 57 seconds. English captions include the bubbles, the strings and both whale calls."
    captions: "/captions/whalelight-chorus.vtt"
    poster: "/images/games/whalelight-chorus-poster.webp"
    original: "https://nearbycoder.github.io/whalelight-chorus/media/trailer.mp4"
listen:
  src: "/audio/games/whalelight-chorus-d77c1ce187.mp3"
  caption: "Mara Vale, on the night watch."
  transcript: "I'm Mara, on the night watch. We lost the last whale at the reef."
---

There's a whale out there in the dark and she's turned round at the reef. The night watch has lowered a microphone. All you've got is one pink coral that rings like a bell.

[Plant it](https://nearbycoder.github.io/whalelight-chorus/play/), then tap it. A ring goes out. When the rings meet again, tap a second time.

<figure>
  <img src="/images/games/whalelight-chorus-dulse.webp" alt="A pink rose bell coral glows in blue water with a whale's shadow behind it. Dulse, a pale sea bunny with long ears, has just hatched beside it. The words Perfect and plus 9 float above." width="1600" height="900" loading="lazy" />
  <figcaption>That's Dulse. She rhymes with pulse and she'll take it from here.</figcaption>
</figure>

She's a sea bunny, and she plays the coral by herself. You can join in or you can go and plant another one. The gap between taps is 1.7 seconds, and a missed note doesn't cost you anything. If you'd rather not count, turn on **Relaxed timing** in Settings.

## One tap, lots of corals

Plant a second bell near the first and the sound jumps across to it. Then it looks for the next one. Each coral it lands on gives you light, and light buys everything in **Grow**.

Get the **Sun fan** first. It's 60.

<figure>
  <img src="/images/games/whalelight-chorus-fan.webp" alt="The Grow screen with eight branches. Corals is selected and shows Sun fan. It delays a wave by half a second and amplifies the next note. The Discover button costs 60 light and the reef holds 402." width="800" height="840" loading="lazy" />
  <figcaption>There are eight branches with twelve things in each. This is a good one to start with.</figcaption>
</figure>

A fan holds the note for half a second, and [the next coral makes 50% more light](https://github.com/nearbycoder/whalelight-chorus/blob/69dee1d/sim/route.blood#L127-L128). So it matters where you put it.

Line up three plain bells and one tap makes 11 light. Swap the last one for a fan and it still makes 11, because there's nobody after it to hand the note to. Put the fan first and you get 13.

It's free to move a coral and it's free to change what kind it is, so go and try it.

## Break it in half

The next one along is the **Sea prism**. It sends the sound two ways at once.

<figure>
  <img src="/images/games/whalelight-chorus-prism.webp" alt="The same six corals twice. On top, a rose bell in the middle sends one path to the left through a fan and a prism. Below, a prism in the middle sends paths both left and right, and a clam and another bell light up too." width="1160" height="888" loading="lazy" />
  <figcaption>Nothing's moved. The coral in the middle was a bell and now it's a prism.</figcaption>
</figure>

In this reef a bell in the middle sends the note left, and it runs out after three corals. That's 35 light from one tap. A fan there makes it 41. A prism makes it 64, because the clam and the bell on the right get to play too. The clam even plays twice.

You can see all of this before you do it. Pick up a coral with **Move** and dotted arrows show you the new route while you're still holding it.

<figure>
  <img src="/images/games/whalelight-chorus-move.webp" alt="The Listening Well with ten corals. A blue shell is being moved beside a prism in the middle. Dotted arrows run from it through the prism and out along two paths. A label says 8 linked." width="1600" height="900" loading="lazy" />
  <figcaption>The shell isn't there yet. The game's showing you what would happen.</figcaption>
</figure>

If you've made it worse, **Undo** puts it back. It takes back anything you've earned since then as well, so use it quickly.

## Let the little ones do it

More swimmers hatch as you go. There's a seahorse, a moon jelly and a baby octopus who ties bows. You can have eight. They wander about and play whatever they land on, or you can teach one to stay on your best coral.

Later you can graft two kinds of coral together and get both tricks from one plant. And when **Chorus** is charged, press it and let everybody go at once.

<figure>
  <img src="/images/games/whalelight-chorus-chorus.webp" alt="The Sheltered Sea with sixteen hybrid corals in pink, gold, green and blue. White paths cross the reef from several places at once and rings spread out. Swimmers sit on the corals." width="1600" height="900" loading="lazy" />
  <figcaption>It was one pink coral, remember.</figcaption>
</figure>

If you like puzzles, open the **Songbook**. Each piece wants three things to happen in a single tap, and it'll tell you which of your corals can start it.

## Take her home

You follow the whale down through seven depths and your reef comes with you. Mara talks to you from the station. She grew up listening for whales with her mum, and she'd really like this one to answer.

It's a nice one to leave open on a second screen. The school keeps gathering for up to two hours after you close the tab, and Tides can stretch that to eight. It won't buy anything or move the story on without you.

Put headphones on if you've got them. The notes depend on what you planted and where, so your reef won't sound like anybody else's.

There are captions, high contrast, reduced flashes and reduced motion in Settings, and it all works with touch, a keyboard or a controller. If you've got a minute, ping the water on [the game's homepage](https://nearbycoder.github.io/whalelight-chorus/) too.

Whalelight Chorus was built with Codex and it's part of a set of incremental games called One More Upgrade. [Blood](https://blood-lang.org/) works out every route, note and hatching in WebAssembly, 20 times a second. Canvas 2D draws the water and everyone in it. OpenAI ImageGen made the [original art](https://github.com/nearbycoder/whalelight-chorus/blob/69dee1d/docs/art-direction.md), and OpenAI Sound made the [music, the voices and the whale](https://github.com/nearbycoder/whalelight-chorus/blob/69dee1d/docs/sound.md).

[Whalelight Chorus by nearbycoder](https://github.com/nearbycoder/whalelight-chorus) has MIT-licensed code and [original media](https://github.com/nearbycoder/whalelight-chorus/blob/69dee1d/MEDIA.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/whalelight-chorus/media/transcript.txt) that describes the pictures too.
