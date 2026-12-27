---
title: "Carapace Keep"
summary: "The last city in the world lives on the back of a giant beetle called Pip. Turn the ring of guns, bounce cannon shots through the swarm and don't let anybody bite his legs."
role: "Creator"
genre: "Incremental tower defense"
platforms: ["Web"]
engine: "Blood and Three.js"
createdAt: "2026-12-27T19:04:40Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Three.js", "WebGL2", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/carapace-keep/play/"
website: "https://nearbycoder.github.io/carapace-keep/"
githubLink: "https://github.com/nearbycoder/carapace-keep"
series: "one-more-upgrade"
featured: false
accent: "blue"
draft: false
image: "/images/games/carapace-keep.webp"
imageAlt: "An enormous blue beetle with gold armour walks through a pink desert. There's a walled city on his back with domes, towers, cannons and a waterfall."
imageCaption: "This is Pip. He's a good boy."
demoVideos:
  - src: "/videos/games/carapace-keep-trailer.mp4"
    title: "My home has six legs"
    caption: "Nima shows off her beetle in 54 seconds. English captions include the gears, the giants and Pip."
    captions: "/captions/carapace-keep.vtt"
    poster: "/images/games/carapace-keep-poster.webp"
    original: "https://nearbycoder.github.io/carapace-keep/media/trailer.mp4"
listen:
  src: "/audio/games/carapace-keep-317ac92cde.mp3"
  caption: "Nima, the scout."
  transcript: "That's Pip. Six legs, two wings, and the last city in the world."
---

Most tower defense games give you a road and you put towers next to it. In this one the towers are on a beetle, and the beetle's going for a walk.

There's a whole city up there with him. [Go and look after it](https://nearbycoder.github.io/carapace-keep/play/).

<figure>
  <img src="/images/games/carapace-keep-turn.webp" alt="Pip the beetle seen from above in the desert with a domed city on his back. His one cannon points left, inside a yellow wedge. Three red bugs are coming from the bottom right." width="1600" height="900" loading="lazy" />
  <figcaption>They're over there. The gun's over here.</figcaption>
</figure>

The guns fire by themselves, but only at things inside the yellow bit. You turn it with **A** and **D**, or tap where you want it to point.

You do have to turn it. If you start the first crossing and never touch anything, Pip lasts 31 seconds.

## Point right at them

There's a line down the middle of the yellow bit. Keep it [within 18 degrees](https://github.com/nearbycoder/carapace-keep/blob/727fa89/sim/weapons.blood#L101-L103) of whatever you're shooting while you're the one steering, and your guns do 25% more damage.

It doesn't sound like much. On the first crossing, a pretend captain who pointed straight at the bugs needed 16 shots to clear them all. Pointing a bit to one side, it took 24.

<figure>
  <img src="/images/games/carapace-keep-bounce.webp" alt="A close view of a cannon on the city wall firing at a line of four striped bugs. Small numbers over them read 14, 10 and 4." width="960" height="600" loading="lazy" />
  <figcaption>Those numbers are all from the same shot.</figcaption>
</figure>

Cannonballs bounce. They hit one bug and jump to the nearest one that's close enough, and lose [about a third of their punch](https://github.com/nearbycoder/carapace-keep/blob/727fa89/sim/weapons.blood#L45-L65) each time. So wait until they bunch up.

You've got 24 brass before long. Spend it on **Twin Trunnion** and you get a second cannon facing backwards. **Skipping Stone** gives every shot one more bounce.

## Open his wings

Guns get hot. If they get too hot they jam, and you've got nearly three seconds of nothing. Press **V** first.

<figure>
  <img src="/images/games/carapace-keep-wings.webp" alt="Pip has opened his blue shell and spread two see-through wings on a sandy river bank. A bright white beam shoots from the city and through two red bugs." width="1600" height="900" loading="lazy" />
  <figcaption>He's cooling off. The laser's a mirror, by the way.</figcaption>
</figure>

Pip opens his wings and you can fire as much as you like for three seconds. **Space** sends out a pulse that shoves everything back. **R** throws a rope to anyone who's stuck out there. There's always room for one more.

## Ninety things to put on a beetle

The **Forge** stops time, so you can read it all.

<figure>
  <img src="/images/games/carapace-keep-forge.webp" alt="The Forge screen with nine branches down the side. Mirrors is open and shows ten upgrades joined by lines. Fan of Light doubles the width of the beam and costs 54 brass." width="990" height="650" loading="lazy" />
  <figcaption>Nine branches with ten in each. One of them's just wasps and gardening.</figcaption>
</figure>

You can fit a mortar that covers bugs in sap and a mirror that sets them on fire. Do both to the same bug and it goes bang. You can drag a spiky ball round on a chain. You can grow a garden that heals him.

Get **Clockwork Helm** after the first crossing if you don't want to steer all the time. It'll aim for you, and it lets go when you take over.

If you hate what you've built, you can sell the lot at the next well and get all your brass back.

## Then a big one turns up

<figure>
  <img src="/images/games/carapace-keep-giant.webp" alt="A red crab-like giant nearly as big as Pip rears up beside him with huge pale claws. Pip's wings are open. A label reads The Gatekeeper, 2 joints." width="1600" height="900" loading="lazy" />
  <figcaption>Go for the elbows.</figcaption>
</figure>

Shoot the joints first. Until they're broken, hardly anything gets through.

After a giant, Pip sheds his shell and leaves it behind, and people move into it. So you're building towns as you go.

There are 24 crossings. Nima keeps the log and she notices things, so read what she writes. The bugs are all going somewhere too. I'll leave you to work out why.

## Say hello to everybody

Open **Lookout** from the pause menu. It stops the fight and lets you fly the camera about, right up to the balconies.

<figure>
  <img src="/images/games/carapace-keep-nima.webp" alt="Nima, a scout with big goggles, a blue scarf and a telescope, waves from a round balcony in front of a blue and gold dome." width="1600" height="900" loading="lazy" />
  <figcaption>Tap and she'll wave. She's been up there the whole time.</figcaption>
</figure>

It's good for thumbnails.

If it's too hard, there's a **Gentle** mode, and you can run it at half speed. Settings has captions, high contrast, fewer flashes and less motion. It plays with a mouse, touch, a keyboard or a controller, and it needs a browser with WebGL 2. Close the tab and you'll still get a bit of brass for up to four hours.

Pip's on [the game's homepage](https://nearbycoder.github.io/carapace-keep/) as well. Give him the fruit.

Carapace Keep was built with Codex and it's part of a set of incremental games called One More Upgrade. [Blood](https://blood-lang.org/) runs the swarm, the guns and the brass in WebAssembly, and [Three.js](https://threejs.org/) draws Pip and his city in 3D. OpenAI ImageGen made the [cover, the portraits and the icons](https://github.com/nearbycoder/carapace-keep/blob/727fa89/art/prompts.json), and OpenAI Sound made the [music, the voices and the noises Pip makes](https://github.com/nearbycoder/carapace-keep/blob/727fa89/art/sound.json).

[Carapace Keep by nearbycoder](https://github.com/nearbycoder/carapace-keep) has MIT-licensed code and [original media](https://github.com/nearbycoder/carapace-keep/blob/727fa89/CREDITS.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/carapace-keep/media/transcript.txt) that describes the pictures too.
