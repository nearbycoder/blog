---
title: "Interior Designer VR"
summary: "Somebody's handed you the keys to a villa on Lake Como. Decorate it for a client, flip it for money or just move the lamps around."
role: "Creator"
genre: "Design simulation"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T01:00:34Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebGL2", "WebXR", "JavaScript", "GitHub Pages"]
link: "https://nearbycoder.github.io/interior-designer-vr/#play"
website: "https://nearbycoder.github.io/interior-designer-vr/"
githubLink: "https://github.com/nearbycoder/interior-designer-vr"
featured: false
accent: "stone"
draft: false
image: "/images/games/interior-designer-vr-willow-after.webp"
imageAlt: "A living room with a dark teal paneled wall, a white sofa with rust cushions, a rust armchair, a patterned red rug and a small citrus tree by a window full of flowers."
imageCaption: "Willow Cottage. It was beige this morning."
demoVideos:
  - src: "/videos/games/interior-designer-vr-rooms-2.mp4"
    title: "A day on the job"
    caption: "Thirty-four seconds of painting, moving furniture and one very happy client. Garden sounds, tools and no talking."
    captions: "/captions/interior-designer-vr-2.vtt"
    poster: "/images/games/interior-designer-vr-willow-paint.webp"
    original: "https://nearbycoder.github.io/interior-designer-vr/assets/film/rooms.mp4"
listen:
  src: "/audio/games/interior-designer-vr-54f3987946.mp3"
  caption: "A bedside light is requested, a wall gets painted and something heavy finds its spot. The piano is called Window Seat."
  transcript: "A light by the bed would be lovely. That’s the detail they asked for."
---

Painting your living room dark green is a big decision. In this one it takes a few clicks, and you can change your mind.

**Interior Designer VR** gives you a house, a client and a budget. You strip it, paint it, furnish it and then walk around inside it. It works in a headset, on a computer or on your phone.

## Before and after

[Pick up the keys](https://nearbycoder.github.io/interior-designer-vr/#play). There are 19 places to start from, including a villa on Lake Como, a tiny home in Kyoto and an abandoned station in upstate New York.

<div class="project-media-gallery">
  <figure><img src="/images/games/interior-designer-vr-lake-before.webp" alt="A bare room with cream paneling, a green sofa, an orange coffee table on a small rug and a wall of windows over a lake." width="1280" height="800" loading="lazy" /><figcaption>Lake Como, as found.</figcaption></figure>
  <figure><img src="/images/games/interior-designer-vr.webp" alt="The same lakeside room with rust-colored walls, bookshelves, a white corner sofa, a red marble table and a large pale rug." width="1280" height="800" loading="lazy" /><figcaption>Lake Como, sorted out.</figcaption></figure>
</div>

Lena has a cottage in Hudson, New York. She'd like it to stop looking like the inside of a filing cabinet. In a headset she comes to the door, tells you which piece she can't live without, and leaves you to it. On a screen you get it in writing.

<div class="project-media-gallery">
  <figure><img src="/images/games/interior-designer-vr-willow-before.webp" alt="A plain living room with tan paneling, a green sofa, a low wooden table, a thin rug and dark window blinds." width="1280" height="720" loading="lazy" /><figcaption>Willow Cottage, as found.</figcaption></figure>
  <figure><img src="/images/games/interior-designer-vr-willow-reveal.webp" alt="A client in a cream sweater holds both hands to their cheeks in front of the finished teal room. A card reads: I want to check in and never check out!" width="1280" height="720" loading="lazy" /><figcaption>Lena, coping.</figcaption></figure>
</div>

When you're done, the client gets a look. In a headset the sheets come off first and they walk in. They'll say what they think. It isn't always that.

The other clients are just as particular. The film editor works after dark and has too many art books. The potter is up early with the clay and wants a quiet bedroom at night. The restaurant owner wants cozy tables and a clear path for the waiters.

<div class="project-media-gallery">
  <figure><img src="/images/games/interior-designer-vr-green-before.webp" alt="A nearly empty beige room with a small desk, a green chair, a patterned rug and window blinds at sunset." width="1280" height="800" loading="lazy" /><figcaption>New York. A penthouse with one desk in it.</figcaption></figure>
  <figure><img src="/images/games/interior-designer-vr-green.webp" alt="The same room with dark green walls, a black and white checkered floor, an oval dining table with green chairs, a gold mirror and a skyline at dusk." width="1280" height="800" loading="lazy" /><figcaption>Dark green. See? It's fine.</figcaption></figure>
</div>

Labor takes time and the budget is a hard limit, but the clock only moves when you work. You can stand there thinking about a lamp for an hour and it won't cost you anything.

There are eleven modes, so you don't have to have clients at all. You can flip houses, build one from a single empty room, do the same daily brief as everybody else, or pick Relaxation, which has no scores, no deadlines and no bills.

<figure>
  <img src="/images/games/interior-designer-vr-dining.webp" alt="A small café with terracotta walls, a patterned green tile floor, wooden tables, orange chairs, plants and a sea view." width="1280" height="800" loading="lazy" />
  <figcaption>A café in Lisbon. I'd eat there.</figcaption>
</figure>

## 7,680 chairs, sort of

The catalog has 120 kinds of furniture in 16 styles and four shapes, which makes 7,680 things to put in a room. Then you can change the size, the fabric, the wood and the handles. If that isn't enough, there's a workshop where you build your own.

The eyedropper is a small tool, and it's an honest one. Click a wall and it picks up the paint, so you can use it somewhere else. The easy way to write that is to read the color off the screen. But on screen it's evening, and the wall's gone orange, and now you've painted the kitchen "sunset."

So it [reads the paint itself](https://github.com/nearbycoder/interior-designer-vr/blob/2ef2d7b/game/sampler.blood#L3-L20) and ignores the light. As the note in the code says, doing it the other way "would bake the time of day into the next finish."

Clients check your work about as carefully. If one wants a reading lamp by the armchair, [the game measures it](https://github.com/nearbycoder/interior-designer-vr/blob/2ef2d7b/game/criteria.blood#L3-L23). The two have to be close enough together and in the right room, and the lamp has to be on.

## Come in

[Play it in your browser](https://nearbycoder.github.io/interior-designer-vr/#play). You need WebGL 2, and your projects are saved on your device. In a headset, press **Enter XR** to stand in the room. You move the furniture with your hands, paint with a roller, and knock through walls with a hammer. You can't leave a big piece blocking the door, the same as at your house.

There's somebody from the studio in your ear, too. They tell you what the client asked for, and notice when you've done it. If you'd rather work in peace, voices, music and effects each have their own volume, and the words still come up as captions.

The headset side was built for Quest 3 and Android XR, and it's only been tested on an emulated one so far. The furniture and rooms are all drawn by the game. The wall art, the views outside, the music, the voices and the other sounds were made with AI tools.

<div class="project-media-gallery">
  <figure><img src="/images/games/interior-designer-vr-willow-paint.webp" alt="The view through an emulated headset. A gloved hand rolls dark teal paint over tan paneling while the other holds a wooden palette of finishes. A label reads Limewash Wall, 45 percent." width="1280" height="720" loading="lazy" /><figcaption>Forty-five percent. Too late to stop now.</figcaption></figure>
  <figure><img src="/images/games/interior-designer-vr-hands-hammer.webp" alt="A gloved hand lifts a big hammer off the tool tray in front of a wooden chest. A card reads That chest has to go." width="1280" height="720" loading="lazy" /><figcaption>It's in the first lesson. You didn't like the chest.</figcaption></figure>
</div>

It's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr). Prices are fictional. The sofa isn't for sale.
