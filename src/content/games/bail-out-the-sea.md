---
title: "Bail Out the Sea"
summary: "A weathervane sticks out of the sea. It's on top of a cathedral. There's a whole city under that, and you've been issued a tin pail."
role: "Creator"
genre: "Incremental exploration"
platforms: ["Web", "Windows", "macOS", "Linux", "Android"]
engine: "Unity 7"
createdAt: "2026-12-29T16:20:42Z"
year: "2026"
stack: ["Unity", "C#", "Bloodshot", "Universal Render Pipeline", "WebGL", "Python", "GitHub Pages"]
link: "https://nearbycoder.github.io/bail-out-the-sea/play/"
download: "https://github.com/nearbycoder/bail-out-the-sea/releases/tag/v1.0.1"
series: "numbers-go-up"
website: "https://nearbycoder.github.io/bail-out-the-sea/"
githubLink: "https://github.com/nearbycoder/bail-out-the-sea"
featured: false
accent: "teal"
draft: false
image: "/images/games/bail-out-the-sea.webp"
imageAlt: "A small figure in a yellow raincoat stands in a rowing boat off a wooden jetty. Water laps at the cathedral steps, bunting crosses the square and a red-striped awning hangs over a barge on the right."
imageCaption: "Lower Pell, getting its feet back."
demoVideos:
  - src: "/videos/games/bail-out-the-sea-trailer.mp4"
    title: "How to empty the sea"
    caption: "A 44-second trailer with music and English captions. Watch the gauge on the left. It goes most of the way down and stops before the bottom."
    captions: "/captions/bail-out-the-sea.vtt"
    poster: "/images/games/bail-out-the-sea-poster.webp"
    original: "https://nearbycoder.github.io/bail-out-the-sea/assets/trailer.mp4"
---

[Put the bucket in the water](https://nearbycoder.github.io/bail-out-the-sea/play/). Pull up, aim over the harbour wall and let go. The sea goes down a little bit.

There's a thousand metres of it. Before you wear out a perfectly good mouse, make one throw you're happy with. Press again and hold still. She'll keep making that throw for you.

<figure>
  <img src="/images/games/bail-out-the-sea-first.webp" alt="A yellow coat in a tiny rowing boat beside a long stone harbour wall, with a striped barge tied up at the far end. There's a little weathervane out in the water." width="1280" height="720" loading="lazy" />
  <figcaption>Just the tip of Lower Pell.</figcaption>
</figure>

## The first ten metres

At a metre down there's a cross. At two metres there's a chimney off to one side. By eight metres you can see how far up in the air a weathervane belongs. At ten and a half you've just about uncovered the belfry.

There's [a list of what breaks the surface, in order](https://github.com/nearbycoder/bail-out-the-sea/blob/e02e445b06/docs/REVEALS.md#L1-L16). Somebody worked out how far down you'd have to get before you could see a bit of roof from the boat. In the case of the cathedral it's 10.6 metres.

<figure>
  <img src="/images/games/bail-out-the-sea-street.webp" alt="A striped green basin and a wooden landing in front of a street hung with bunting. People stand on the wet pavement between red and yellow buildings." width="1280" height="720" loading="lazy" />
  <figcaption>It takes considerably longer to get the pavement back.</figcaption>
</figure>

## Where are you putting it all?

The Harbour Board will buy water. The gardens will take it too, and when things start to grow the people come back. The third option involves a very large kettle. Boil the water, make clouds, get wind and use the wind to run a machine that takes more water out of the sea.

There's a particularly good deal for the [wind screw](https://github.com/nearbycoder/bail-out-the-sea/blob/e02e445b06/game/Assets/Scripts/Rules/Sim.cs#L184-L196). Like the other machines it gets a lift from the wind. Then it gets the same lift again. Double the wind factor and, all else being equal, it does four times the work.

<figure>
  <img src="/images/games/bail-out-the-sea-kelp.webp" alt="Light pours through tall golden kelp on either side of the jetty. The little boat and its occupant are still there in the middle." width="1600" height="900" loading="lazy" />
  <figcaption>The view improves as you go down.</figcaption>
</figure>

There are [eight things which count as a bucket](https://github.com/nearbycoder/bail-out-the-sea/blob/e02e445b06/game/Assets/Scripts/Rules/Shop.cs#L13-L15). A tin pail, a coal scuttle, a milk churn, a tin bath, half a beer barrel, a church bell, a rowing boat and a swimming pool.

## You can let it all back in

That's what the moon's for. You can take a high tide, keep the people and your keepsakes and do the whole business again much faster. Or refuse.

The [test player tried both](https://github.com/nearbycoder/bail-out-the-sea/blob/e02e445b06/docs/BALANCE.md#L3-L10). Emptying the sea once, carefully, took about three hours and twenty-eight minutes. Letting it back in **four times** and then finishing took three hours and four minutes. It had a good aim and very little interest in sightseeing.

<figure>
  <img src="/images/games/bail-out-the-sea-dark.webp" alt="The yellow coat picks up the light of a lamp in deep blue water. A chain rises into the darkness behind the jetty and there's a ribbon of light falling at the right." width="1600" height="900" loading="lazy" />
  <figcaption>Leave a light on for the way back.</figcaption>
</figure>

## Taking a turn

A finger works just like the mouse. With keys, hold **Space**, aim with the arrows and let go. **B** opens the shop. On a controller it's **A** to throw and **Y** for the shop. You can visit places you've already drained.

[Play in your browser](https://nearbycoder.github.io/bail-out-the-sea/play/) or [get the download](https://github.com/nearbycoder/bail-out-the-sea/releases/tag/v1.0.1) for Windows, Mac, Linux or Android. **Your save** in the menu lets you take your boat with you by copying a piece of text.

[Bail Out the Sea by nearbycoder](https://github.com/nearbycoder/bail-out-the-sea) was made with Claude in Unity 7. [Bloodshot](https://github.com/anomalyco/bloodshot) built the models and Python made the sounds. The [game, pictures and film](https://github.com/nearbycoder/bail-out-the-sea/blob/e02e445b06/CREDITS.md) are under the MIT licence. The pictures and film have been resized and compressed and the film has English captions.
