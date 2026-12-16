---
title: "There Was Traffic"
summary: "Otto the snail is late for a date across the street. Work the crosswalk button, hire a pigeon and try to explain how the airport got in the way."
role: "Creator"
genre: "Idle clicker"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 7"
createdAt: "2026-12-15T22:44:02Z"
year: "2026"
stack: ["Unity 7", "C#", "UI Toolkit", "Python", "FFmpeg", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/there-was-traffic/play/"
download: "https://github.com/nearbycoder/there-was-traffic/releases/latest"
website: "https://nearbycoder.github.io/there-was-traffic/"
githubLink: "https://github.com/nearbycoder/there-was-traffic"
featured: false
accent: "teal"
draft: false
image: "/images/games/there-was-traffic.webp"
imageAlt: "Otto the orange snail waits next to a red crosswalk button under the There Was Traffic sign. A single green bike lane separates him from a pink café."
imageCaption: "The view from Otto’s side of the street, before the first press."
demoVideos:
  - src: "https://nearbycoder.github.io/there-was-traffic/media/trailer.mp4"
    title: "Six lanes to Café Lento"
    caption: "Otto’s afternoon turns to night in this 87-second trailer. Each new lane adds to the music. Game sounds and English captions included."
    captions: "/captions/there-was-traffic.vtt"
    poster: "/images/games/there-was-traffic-street.webp"
---

Otto can see the table from here. His date is already sitting at it. There's a bike lane between them.

By the time you can afford to cross the street, you'll have put a runway in the way.

## You have one button

[Press it](https://nearbycoder.github.io/there-was-traffic/play/). Keep a finger on it, hold the mouse down or use **Space**. When the light turns green, the traffic stops. Tap a bike and the rider drops whatever they were carrying. Sweep over the loose cargo to collect it.

<figure><img src="/images/games/there-was-traffic-street.webp" alt="Otto stands beside a glowing green button as a van and a bike stop at the crossing. Roadworks offers Express Couriers and a new Highway." width="1600" height="900" loading="lazy" /><figcaption>The city has approved another lane.</figcaption></figure>

The money here is lettuce. Spend it at Roadworks to shorten the wait between lights, make each delivery worth more or build another lane. The first is the Bikeway. The sixth is the Milky Way. At that point the traffic includes a mouse in a space suit.

## He forgot something

When you've collected enough copies of an item, claim it in the Lost & Found. You get a second currency called Patience. You're going to need it.

<div class="project-media-gallery">
  <figure><img src="/images/games/there-was-traffic-lost.webp" alt="A shelf of lost property holds helmets, lunchboxes and traffic cones. A red lunchbox is selected beside a Claim button." width="1600" height="900" loading="lazy" /><figcaption>Somebody left a single olive in that lunchbox.</figcaption></figure>
  <figure><img src="/images/games/there-was-traffic-shell.webp" alt="A spiral of round upgrade buttons winds through Otto’s shell. Sinkhole is selected at the outer edge." width="1600" height="900" loading="lazy" /><figcaption>The long way around the Shell ends at Right of Way.</figcaption></figure>
</div>

Choose **Go back for it** and the street rolls up behind Otto. Spend your Patience inside his shell. The next time you set off, you can have a pigeon peck the button for you. You can eventually buy the pigeons coffee. I leave that decision to you.

Mabel, the tortoise at the flower cart, has a better idea for the date. Count the petals before you pick a flower. Otto plays “loves me, loves me not.”

<div class="project-media-gallery">
  <figure><img src="/images/games/there-was-traffic-phone-1.webp" alt="On a narrow phone screen the café sits above an empty bike lane. Otto and the button are at the bottom." width="540" height="1170" loading="lazy" /><figcaption>One lane on a phone.</figcaption></figure>
  <figure><img src="/images/games/there-was-traffic-phone-2.webp" alt="Trucks, taxis and pelicans crowd the street above a glowing green button at night. Duty Free and Shorter Wait III are on sale." width="540" height="1170" loading="lazy" /><figcaption>Several construction projects later.</figcaption></figure>
  <figure><img src="/images/games/there-was-traffic-phone-4.webp" alt="Mabel stands behind three flower pots. A bouquet at the bottom of the screen records the flowers Otto has collected." width="540" height="1170" loading="lazy" /><figcaption>A stop at Mabel's.</figcaption></figure>
</div>

## Where did the mouse go?

It was easy to keep track of a little arrow when the street had one bike on it. Try finding it in that middle picture.

In [version 1.0.1](https://github.com/nearbycoder/there-was-traffic/releases/tag/v1.0.1) I gave the mouse a big white glove. It points at buttons and closes around things it picks up. That meant changing [the way the street handles a sweep](https://github.com/nearbycoder/there-was-traffic/blob/main/game/Assets/Scripts/World/Street.cs). If a fingertip passes over a piece of cargo and the game only checks the middle of the palm, it looks like you've dropped it.

The arrow keys move a glove too. **Tab** opens the nearest vehicle. Switch from a mouse to a controller halfway across the road and the game [hands the position over](https://github.com/nearbycoder/there-was-traffic/blob/main/game/Assets/Scripts/App/Hands.cs) so you can carry on from the same spot.

There's an ending. The price of WALK is 100,000,000,000,000,000 lettuce.

[Play in your browser](https://nearbycoder.github.io/there-was-traffic/play/). Your save stays in that browser profile. The [downloads](https://github.com/nearbycoder/there-was-traffic/releases/latest) include the soundtrack and builds for Windows, Apple silicon Macs, Linux and Android. On iPhone and iPad you can play in Safari. The iOS app package requires signing.
