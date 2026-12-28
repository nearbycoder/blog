---
title: "While You're Up There"
summary: "Your wife asked you to change a lightbulb. It's on top of a mountain. You've got two hands, one 20-foot ladder and a neighbour with a beer who's already up there."
role: "Creator"
genre: "Physics climbing"
platforms: ["Web", "macOS", "Windows", "Linux", "Android", "iOS"]
engine: "Unity"
createdAt: "2026-12-28T04:11:15Z"
year: "2026"
stack: ["Unity", "C#", "Universal Render Pipeline", "WebGL", "Python", "GitHub Pages"]
link: "https://nearbycoder.github.io/while-youre-up-there/play/"
website: "https://nearbycoder.github.io/while-youre-up-there/"
githubLink: "https://github.com/nearbycoder/while-youre-up-there"
featured: false
accent: "yellow"
draft: false
image: "/images/games/while-youre-up-there.webp"
imageAlt: "Doug, in a red cap, blue T-shirt and shorts, stands on a wooden roller coaster track with his arms out. A red coaster car with the number 13 on it is right in front of him. Behind him is a green booth marked PRIZES."
imageCaption: "He's only here about a lightbulb."
demoVideos:
  - src: "/videos/games/while-youre-up-there-trailer.mp4"
    title: "It was supposed to take five minutes"
    caption: "An 88-second trailer with a lot of falling in it. The captions are part of the picture. It shows the bulb and what your wife says next, so stop at about 1:08 if you'd rather find out yourself."
    poster: "/images/games/while-youre-up-there-poster.webp"
    original: "https://nearbycoder.github.io/while-youre-up-there/media/trailer.mp4"
listen:
  src: "/audio/games/while-youre-up-there-7bd99e8a79.mp3"
  caption: "Your wife, on the phone, while you're holding on with both hands."
  transcript: "Hey, while you're up there, can you check the gutters?"
---

The note says CHANGE LIGHTBULB, then TOP OF MOUNTAIN, then 5 MIN MAX. You're Doug. You've got shorts, a T-shirt that says I CAN FIX IT and [one 20-foot ladder](https://nearbycoder.github.io/while-youre-up-there/play/).

<figure>
  <img src="/images/games/while-youre-up-there-first.webp" alt="Doug stands on his driveway with his back to us. A long aluminium ladder is laid across two sawhorses on the lawn. A yellow sticky note in the corner says: change lightbulb (top of mountain), 5 min max. The caption reads: Doug, Five minutes. In and out." width="1600" height="900" loading="lazy" />
  <figcaption>Famous last words, ten seconds in.</figcaption>
</figure>

There's a mountain behind the house. It's got a hotel on it, and a building site, a carnival, a harbour and a castle, and then it snows. The bulb's at the very top on a radio mast. You can see all of it from the lawn, which doesn't help.

<figure>
  <img src="/images/games/while-youre-up-there-mountain.webp" alt="The whole mountain seen from above the rooftops: brick buildings and a HOTEL sign at the bottom, a building site and a fairground above them, stone walls higher up, and a thin mast on the snowy top." width="1600" height="900" loading="lazy" />
  <figcaption>The light's off. You can just about tell from here.</figcaption>
</figure>

## It's just a ladder

The left mouse button's your left hand and the right one's your right. Hold on with one, let go with the other. That's the climbing.

The ladder isn't stuck to anything. It's [a loose object that weighs 16 kilos](https://github.com/nearbycoder/while-youre-up-there/blob/0c9c729/game/Assets/Scripts/Player/Ladder.cs#L6-L12) and every rail and rung on it can hit things. So you can lean it on a wall, lay it over a gap, hook it on an edge or run at something and vault. You can slide it out to its full 20 feet and wish it was longer.

You can also put it down badly.

<figure>
  <img src="/images/games/while-youre-up-there-leaving.webp" alt="Doug stands on a flat roof with his hands by his sides, looking over the edge where his ladder was. The caption says: Gary, Your ladder's leaving." width="1600" height="900" loading="lazy" />
  <figcaption>It goes without you. It doesn't even say goodbye.</figcaption>
</figure>

If it's fallen, you go and get it. If it's stuck somewhere above you, hold **Backspace** and Gary will throw it down.

## Gary

Gary lives next door. He's got a folding chair, a shirt with flowers on it and a beer, and wherever you're trying to get to, he's sitting there.

He never walks anywhere. [He changes places when you're looking the other way](https://github.com/nearbycoder/while-youre-up-there/blob/0c9c729/game/Assets/Scripts/Play/Folk.cs#L7-L10), and he says he took the stairs.

<figure>
  <img src="/images/games/while-youre-up-there-gary.webp" alt="Gary sits in a folding chair in front of a pale green house with red shutters. He's wearing a white sun hat, sunglasses and a red flowery shirt, and holding a can. The caption says: Gary, You know they make taller ladders." width="1600" height="900" loading="lazy" />
  <figcaption>There are stairs?</figcaption>
</figure>

Your wife rings as well. She'd like to know if you need milk, whether that's a boat, and why there's a man on the news in your shorts. You can answer her with **T** or hang up with **G**. If you hang up she rings back and mentions it.

## It'll be your fault

Nothing slips at random. Your hand comes off when [it's too far from what it's holding, or there's more weight on it than it can take](https://github.com/nearbycoder/while-youre-up-there/blob/0c9c729/game/Assets/Scripts/Player/Dad.cs#L74-L78). There isn't a stamina bar to blame either.

And there aren't any checkpoints. It saves where you are, where the ladder is and [how fast you were both going](https://github.com/nearbycoder/while-youre-up-there/blob/0c9c729/game/Assets/Scripts/Play/Run.cs#L6-L10). So if you close the game halfway through a fall, you'll come back tomorrow and do the other half.

<figure>
  <img src="/images/games/while-youre-up-there-fall.webp" alt="Doug sails through the air face down with his arms out, well clear of a bend in a roller coaster track. Three empty coaster cars are on the bend behind him. There's only sea below him." width="1600" height="900" loading="lazy" />
  <figcaption>You could always save and quit.</figcaption>
</figure>

If that sounds horrible, choose Supervised climb. Then you get [checkpoints](https://github.com/nearbycoder/while-youre-up-there/blob/0c9c729/game/Assets/Scripts/Play/Game.cs#L67), because Pam from occupational safety is writing it all down.

There are 64 bits to climb between the driveway and the bulb, and [a robot's been up all of them](https://github.com/nearbycoder/while-youre-up-there#building-it), so it can be done. The robot didn't have to take any phone calls.

<figure>
  <img src="/images/games/while-youre-up-there-avalanche.webp" alt="Doug stands on purple snow at sunset with his ladder lying beside him. A cloud of snow is pouring over the cliff ahead with an enormous snowball in the middle of it." width="1600" height="900" loading="lazy" />
  <figcaption>“You sound windy.”</figcaption>
</figure>

## Let other people help

If you stream, Streamer Mode reads your Twitch chat, or YouTube if you've got an API key, and lets people send you a leaf blower, twice the traffic or a visit from the safety inspector. One of them's called Butterfingers. You pick what's allowed. While it's on, **F1** to **F8** do the same things for somebody sitting next to you on the sofa.

## Up you go

**W A S D** walks and climbs. **E** makes the ladder longer and **Q** makes it shorter. **Space** hops, or kicks you off the ladder if you're on it. Hold **C** to have a look round. It asks if you've got a mouse or a trackpad before you start, and there are controls for controllers and touchscreens too.

The browser version's about 81 MB. There are also free downloads for [Mac, Windows, Linux and Android](https://github.com/nearbycoder/while-youre-up-there/releases/tag/v1.0.1), and one for iPhone that you'd have to sign yourself. On an iPhone it's easier to play it in the browser. Macs and Windows will warn you the first time, because there's no paid certificate.

For this page only the start of the browser version was played, in Chrome on a computer. If it goes wrong further up, [tell me](https://github.com/nearbycoder/while-youre-up-there/issues). If you fall off further up, tell Gary.

While You're Up There was built with Claude Code in [Unity](https://unity.com/). The models were made with [Bloodshot](https://github.com/anomalyco/bloodshot), and the scanned surfaces and skies are from [Poly Haven](https://polyhaven.com/). The voices came from Qwen3-TTS, the noises from MOSS-SoundEffect and the music from ACE-Step, and nobody real was imitated. The lettering is [Overpass](https://github.com/RedHatOfficial/Overpass) and [Permanent Marker](https://fonts.google.com/specimen/Permanent+Marker).

[While You're Up There by nearbycoder](https://github.com/nearbycoder/while-youre-up-there) is under the MIT licence. Most of the stills here are from its trailer, which was filmed in the game. They've been resized for this page and the trailer's been compressed.
