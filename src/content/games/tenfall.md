---
title: "TENFALL"
summary: "Ten asteroids are coming and you work on an oil rig. The President has your number. Fly out, land on each one and dig until there isn't one. There's free soup."
role: "Creator"
genre: "Incremental digging"
platforms: ["Web"]
engine: "Blood and WebGL2"
createdAt: "2026-12-28T00:23:50Z"
year: "2026"
stack: ["Blood", "WebAssembly", "WebGL2", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/tenfall/play/"
website: "https://nearbycoder.github.io/tenfall/"
githubLink: "https://github.com/nearbycoder/tenfall"
featured: false
accent: "orange"
draft: false
image: "/images/games/tenfall.webp"
imageAlt: "An oil worker in a yellow hard hat and orange suit stands on a small icy blue asteroid, drilling, with a little rig working beside them and the ship parked at the edge. Chunks of ice float off into space. A countdown board at the top reads 09 days."
imageCaption: "Boots on the ground. First oil worker on an asteroid. Somebody write that down."
demoVideos:
  - src: "/videos/games/tenfall-play.mp4"
    title: "A pump, a meatball and a very large bang"
    caption: "Fifty seconds of the real game with its sound, and English captions. The game's own test robot is playing, and it's been skipped ahead between scenes."
    kind: "gameplay"
    captions: "/captions/tenfall.vtt"
    poster: "/images/games/tenfall-poster.webp"
listen:
  src: "/audio/games/tenfall-c9e7cc4076.mp3"
  caption: "President Halloran explains the situation."
  transcript: "Now, my scientists made a model. This meatball is the asteroid. This olive is the Earth."
---

It's a normal night on the oil rig apart from the ten lights in the sky. They aren't shooting stars, because they aren't shooting. They're just sitting there. [You've got a pump to run](https://nearbycoder.github.io/tenfall/play/).

<figure>
  <img src="/images/games/tenfall-pump.webp" alt="The deck of an oil rig at dusk. Two workers in hard hats haul on levers next to a big green steam engine while bright lights streak down the sky. The counter says 1,037 barrels, and a list on the right sells a longer lever, bad coffee and mystery grease." width="1600" height="900" loading="lazy" />
  <figcaption>You can buy bad coffee. It helps.</figcaption>
</figure>

You hit a lever and oil comes up. You hire Pickle, who's excitable, and he hits a lever too. Then a helicopter lands and the pilot's fainted, so you fly it to the White House.

The President has a model. The meatball is the asteroid and the olive is the Earth. Pickle asks if anybody's going to eat the Earth.

<figure>
  <img src="/images/games/tenfall-lawn.webp" alt="President Halloran, with white hair and a red tie, stands at a white table on the White House lawn. On the table are a meatball as big as his chest, an olive on a stick and a huge red button in a yellow and black box. A guard in a white cap waits behind him." width="1600" height="900" loading="lazy" />
  <figcaption>He's pressed the button twice this morning.</figcaption>
</figure>

## All of it

The job's simple. Fly to an asteroid, land on it and [dig until there's nothing left](https://github.com/nearbycoder/tenfall/blob/0ff8d19/README.md). They're solid all the way through. You can tunnel into them, throw charges down the hole, crack the core or cut under a cliff so the whole lot drops off.

The gravity comes from [whatever rock is still there](https://github.com/nearbycoder/tenfall/blob/0ff8d19/game/src/rocks.blood#L190-L208). As you dig there's less of it to hold you down. Dr Wren calls that mining away the ground's opinion of you.

You can do the ten in any order and each one's awkward in its own way. The Slip is ice. Bounce is a trampoline. Twirl spins, so at the middle you weigh about as much as a sandwich.

## Mind how you jump

One jump, three asteroids. A script did it 20 times on each from the spot where you land.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/tenfall-jump-smokey.webp" alt="The oil worker, seen from behind and above, floats over a brown rock with glowing orange cracks. The Earth fills the sky behind." width="720" height="420" loading="lazy" />
    <figcaption>Old Smokey: up 5.6 metres. A nice hop.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/tenfall-jump-magnus.webp" alt="The oil worker hangs just above a pale grey metal rock with a jagged ridge ahead." width="720" height="420" loading="lazy" />
    <figcaption>Magnus, which is nearly all iron: 2.5 metres.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/tenfall-jump-hush.webp" alt="The oil worker is high above dark blue hills with a streak of glowing green in them, a long way from the ground." width="720" height="420" loading="lazy" />
    <figcaption>Hush: 4.5 metres. Or 22. It depends.</figcaption>
  </figure>
</div>

Those are the middle jumps. On Old Smokey and Magnus every go came out within about 30 centimetres of the last. On Hush they didn't, because [Hush breathes](https://github.com/nearbycoder/tenfall/blob/0ff8d19/game/src/rocks.blood#L205-L206). Every sixteen seconds its gravity lets go for about four. Jump at the wrong moment and you're off for more than eight seconds, which is long enough to think about your choices.

## Home for soup

Between rocks you live on a space station. Jo sells drills, Pickle's painted flames on your ship, and Dr Wren has a jar that you mustn't touch. GUS makes the soup. GUS is a soup machine that's been promoted to running the whole place, and nobody's ever asked for seconds.

<figure>
  <img src="/images/games/tenfall-station.webp" alt="The oil worker walks up a corridor on the space station towards a round hall. A green sign over the far doorway says SOUP LAB FUN. Orange and white girders cross the roof." width="1600" height="900" loading="lazy" />
  <figcaption>Soup, lab, fun. In that order.</figcaption>
</figure>

There's a jukebox, a pair of arcade games and ten rubber ducks that GUS won't explain. You sell your ore, buy a meaner drill and go back out.

You'll find things in the rocks as well. A lunch pail with two handles. A hard hat with holes for four ears. Somebody was here before you, and there are three of their belongings buried in every asteroid. I'll leave the rest for you to dig up.

## Ten days

Once you're in space the clock's on a board the whole time. If it runs out you haven't lost everything: GUS burns every engine on the station to shove the rocks back, and [you get two more days](https://github.com/nearbycoder/tenfall/blob/0ff8d19/game/src/game.blood#L541-L555). GUS says the soup's gone, though.

<figure>
  <img src="/images/games/tenfall-big-ten.webp" alt="The ship seen from behind, heading for a huge dark asteroid laced with glowing orange cracks. It fills most of the view." width="1600" height="900" loading="lazy" />
  <figcaption>That's Big Ten. Everything you learned? Bring it.</figcaption>
</figure>

They get bigger. Old Smokey's 40 metres across and Big Ten is 200, which is a hundred and twenty-five Old Smokeys in one lump. A fast player who doesn't stop to look at ducks needs about four hours. You should stop and look at the ducks.

## Your shift

With a keyboard, **W A S D** walks and the mouse looks and drills. **Space** jumps, and holding it fires your jets. **R** vents the drill before it cooks, **G** throws a charge and **V** scans for anything interesting. The keys are listed at the side of the screen while you play. It takes a controller too, and there are buttons on screen if you're using a phone.

It's been tried in Chrome and Firefox on a computer. The controller and the phone were pretend ones. If yours does something odd, [tell me](https://github.com/nearbycoder/tenfall/issues).

TENFALL was built with Claude Code. Everything that decides what happens is one [Blood](https://blood-lang.org/) program running as WebAssembly, including the ships and the people, who are all built from code. The voices came from Qwen3-TTS and Kokoro, the noises from MOSS and the music from ACE-Step. It was done on one desktop computer and nobody's real voice was copied. The lettering is [Dela Gothic One](https://fonts.google.com/specimen/Dela+Gothic+One) and [Sofia Sans Condensed](https://fonts.google.com/specimen/Sofia+Sans+Condensed).

[TENFALL by nearbycoder](https://github.com/nearbycoder/tenfall) is under the MIT licence. The stills and the film were made for this page with the robot at the controls.
