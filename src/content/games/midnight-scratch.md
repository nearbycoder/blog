---
title: "Midnight Scratch"
summary: "Your car's dead, the tow bill is $14,000 and you've got twelve dollars. Sal sells scratch tickets. A pixel-art game where you do the scratching yourself."
role: "Creator"
genre: "Cozy incremental"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Web"]
engine: "Unity 7"
createdAt: "2026-12-18T07:31:47Z"
year: "2026"
stack: ["Unity 7", "C#", "Python", "Pillow", "FFmpeg", "JavaScript", "WebGL2", "WebAssembly", "GitHub Pages"]
link: "https://nearbycoder.github.io/midnight-scratch/play/"
download: "https://github.com/nearbycoder/midnight-scratch/releases/latest"
website: "https://nearbycoder.github.io/midnight-scratch/"
githubLink: "https://github.com/nearbycoder/midnight-scratch"
featured: false
accent: "pink"
draft: false
image: "/images/games/midnight-scratch.webp"
imageAlt: "A pixel-art gas station at night under a pink and gold Midnight Scratch sign. An orange car smokes beside pump 3, which has a face on it."
imageCaption: "Exit 49, three in the morning."
demoVideos:
  - src: "https://nearbycoder.github.io/midnight-scratch/assets/trailer.mp4"
    title: "One night at Sal's"
    caption: "Fifty-four seconds with Sal, some tickets and a hot dog from 2003. English captions describe the sound."
    captions: "/captions/midnight-scratch.vtt"
    poster: "/images/games/midnight-scratch-sal.webp"
---

Your car died at the last gas station on Route 66. The tow bill is $14,000. You have twelve dollars, and the man behind the counter sells scratch tickets.

His name's Sal. Here's his advice: "Buy ten scratchers, get zero free. That's the Sal guarantee."

## Get your coin out

Hit **Tab** to get to the counter, press **R** to buy a ticket and drag the coin over the foil. **Tab** again puts you back in the shop. Walk around with **A** and **D**, poke things with **E** and stay away from pump 3.

<figure>
  <img src="/images/games/midnight-scratch-roller-grill.webp" alt="A half-scratched Roller Grill Riches ticket lies on green felt. The payout card beside it charges $960 for one of the hot dogs. A coyote, a tip jar and a stack of tickets surround it." width="1920" height="1080" loading="lazy" />
  <figcaption>Read the card first. One of those hot dogs takes money off your win.</figcaption>
</figure>

You start with a Copper Penny that's "slightly sticky from a cupholder." Save up and you can get a silver quarter, then a gold half-dollar. The last coin in the shop is a laser. It's "technically illegal in 47 states."

If you go broke, there's always the tip jar.

## Stay for another shift

There are 12 tickets. The Lucky Penny is five dollars and the Crown Jewel is fifty billion. In between you can buy a machine that scratches for you, feed it with a magnet and pet a bobblehead coyote for luck.

<div class="project-media-gallery">
  <figure><img src="/images/games/midnight-scratch-station.webp" alt="The shop has string lights, a red velvet curtain and an arcade cabinet now. A man in a purple jacket stands by the drinks and a woman with tall pink hair holds a bingo dauber." width="1920" height="1080" loading="lazy" /><figcaption>Vinnie, Brenda and a slushie puddle nobody's cleaning up.</figcaption></figure>
  <figure><img src="/images/games/midnight-scratch-big-prize.webp" alt="Big Prize bursts out over a Neon Arcade ticket. A red ribbon reads plus $482.5K." width="1920" height="1080" loading="lazy" /><figcaption>The tow truck is no longer the problem.</figcaption></figure>
</div>

The station changes as you get richer. So do the visitors. By the fourth act you've got the State Lottery Audit Bureau asking about the foil cloud over Exit 49.

Make $2.5 million in one shift and you can open the Almanac with **B** and cash out. You're back to twelve dollars and the sticky penny. But you've got Lucky Stamps now, and those buy upgrades you get to keep.

## The mess was the hard part

You can fake a scratch ticket by erasing a circle wherever the coin goes. It looks like somebody cut the foil with a compass.

So the coin here [leaves a ragged edge](https://github.com/nearbycoder/midnight-scratch/blob/main/MidnightScratch/Assets/Scripts/Gameplay/ScratchFoilWidget.cs#L598-L626). Now and then it catches on something and [tears a crooked strip loose](https://github.com/nearbycoder/midnight-scratch/blob/main/MidnightScratch/Assets/Scripts/Gameplay/ScratchFoilWidget.cs#L570-L596) just ahead of itself.

<figure>
  <img src="/images/games/midnight-scratch-foil.webp" alt="A close-up of six ticket squares. A moldy hot dog marked minus $750 is uncovered and torn gold foil hangs over the squares around it. Tiny gold and silver curls are scattered over the frame." width="1680" height="945" loading="lazy" />
  <figcaption>The 2003 hot dog. The mold is on purpose.</figcaption>
</figure>

All of that has to land somewhere. [Every shaving](https://github.com/nearbycoder/midnight-scratch/blob/main/MidnightScratch/Assets/Scripts/Gameplay/ScratchShavingsFx.cs#L7-L27) knows how high it is off the counter, so it can tumble, throw a shadow and bounce. Then it stays put. Push the coin through a pile on the ticket and it scatters. Slap down a new ticket and the old foil blows out from under it. There's room for 520 pieces before the oldest ones get swept up.

A square opens once 65% of its foil is gone. You don't have to do the corners. I know you're going to.

Now you can [play the whole game in your browser](https://nearbycoder.github.io/midnight-scratch/play/). It's about 17 MB, it needs WebGL 2 and your save stays in that browser. On a phone, Sal will ask you to turn it sideways. If you just want a taste, [five of the tickets are on the website](https://nearbycoder.github.io/midnight-scratch/#try) with the same odds.

The game is also [a free download](https://github.com/nearbycoder/midnight-scratch/releases/latest) for Apple silicon Macs, Windows, Linux and Android, and it works with a mouse, a controller or your finger. For a native iPhone or iPad app there's an Xcode project to build yourself. In my simulations the story runs about three hours.

None of the money is real, including the fifty billion.
