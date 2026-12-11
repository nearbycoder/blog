---
title: "Lost Ethereum"
summary: "A first-person digging game. The hardware wallet you kept your ether on in 2016 went out with the rubbish, and now it's somewhere under about 14 million pieces of junk in a landfill you bought."
role: "Creator"
genre: "First-person incremental"
platforms: ["Windows", "macOS", "Linux", "Android", "Web"]
engine: "Unity 6 (URP)"
year: "2026"
createdAt: "2026-12-06T06:14:30Z"
stack:
  [
    "Unity 6",
    "C#",
    "HLSL",
    "Blender",
    "Python",
    "NumPy",
    "SciPy",
    "Pillow",
    "GitHub Actions",
    "GitHub Pages",
  ]
link: "https://nearbycoder.github.io/lost-ethereum/play/"
download: "https://github.com/nearbycoder/lost-ethereum/releases/latest"
website: "https://nearbycoder.github.io/lost-ethereum/"
githubLink: "https://github.com/nearbycoder/lost-ethereum"
featured: false
accent: "violet"
draft: false
image: "/images/games/lost-ethereum.webp"
imageAlt: "A low view across the landfill at sunset. In front is a slope of junk: cardboard boxes, black bin bags, traffic cones, rubber ducks, a teddy bear, tires, red gas cans and toasters. Behind it the heap stretches back to a concrete wall, with dock cranes and floodlights beyond it under a purple sky and pink clouds."
imageCaption: "The heap at the start of a game, with the docks behind the far wall."
demoVideos:
  - src: "https://nearbycoder.github.io/lost-ethereum/trailer.mp4"
    title: "Trailer"
    caption: "The game's 77-second trailer, in 1080p with sound. A narrator tells the story over shots of the landfill: in 2016 you mined 7,500 ether in your bedroom, then threw the wallet in the bin, and now it's under 14 million pieces of junk. Titles name the tools, from vacuums and robots to black holes, and then come the Burner, Nonce, a seed word at the Stick Reader, The Merge and the wreck. It ends with the logo and a joke with Nonce. The footage was recorded in the game, and the video is served from the game's website."
    poster: "/images/games/lost-ethereum-trailer-poster.webp"
---

In 2016 you mined ether on a rig in your dorm room and kept it on a little hardware wallet. Then the wallet went out with the rubbish. It holds 7,500 ETH now, and it's somewhere in the Gasworks Landfill, under about 14 million pieces of junk. So you bought the landfill.

You don't remember your 12-word seed phrase either. You wrote the words down on everything you owned back then, and you threw that out too. The game is about digging through the heap, burning what you find for money and buying bigger tools until you have all twelve words and the wallet.

It recreates the mechanics of [_Lost Bitcoin_](https://store.steampowered.com/app/5427110/Lost_Bitcoin/) with its own landfill, story, art, text, sound and music, and has no connection to that game's makers or to the Ethereum Foundation. There's no real cryptocurrency in it, and nothing to buy. It's free to play in a browser, or on Windows, macOS, Linux and Android.

<figure>
  <img src="/images/games/lost-ethereum-start.webp" alt="The player's view at the start of a game, facing the Burner: an iron boiler on a red brick base, with flames in a firebox that glows orange and red, a round gauge on each side, hazard stripes and a lit sign that says BURN. The Stick Reader's shed is on the right. Cards on the left say Burn some junk: pick up a piece with the left mouse button, walk to the Burner and throw it in with the left mouse button. Seed phrase 0 of 12. And: 7,500 ETH, somewhere in there. Back in 2016 you mined ether on a rig in your dorm. The hardware wallet went out with the rubbish. It's in this landfill. Dig. The top right shows $0 and 14,305,823 pieces of junk left." width="1440" height="810" loading="lazy" />
  <figcaption>The start of a game. This one has 14,305,823 pieces of junk to dig through.</figcaption>
</figure>

## The Burner and the Stick Reader

Everything you take off the heap can go into the Burner, an old boiler at the edge of the deck, and every piece pays. Deeper pieces pay more, and about one in 350 is golden and pays 40 times as much. With upgrades, pieces thrown in quickly build a streak bonus, and a gas can or propane tank sets off a fireball that doubles your pay for a few seconds.

<figure>
  <img src="/images/games/lost-ethereum-burner.webp" alt="The player blows a stream of junk from a yellow vacuum into the Burner, where a gas can has just gone up in a big yellow fireball. Banners say Achievement, Gas spike, and Gas spike times 2, 10 seconds. The HUD shows $296, plus $296, a streak of times 1.28 and Tank 21 of 66. The Scrap Exchange's stall is on the left and the Stick Reader on the right." width="1440" height="810" loading="lazy" />
  <figcaption>A gas can going up in the Burner, which doubles the pay for the next 10 seconds.</figcaption>
</figure>

USB sticks, cat food and robot parts that go into the Burner drop into a tray beside the Stick Reader instead, and crates and safes get spat back out to be opened. About four in ten sticks hold junk, like fan fiction about two submarines or holiday photos, all of a single goat. Most of the rest hold old wallets with a little money in them. Some are encrypted and pay well once they've been cracked, and a few hold forgotten wallets with real money in them.

Five of the twelve words are on the 3rd, 8th, 15th, 25th and 40th sticks you read. The others are in a crate, a safe, an encrypted stick, a message in a bottle and the wreck of an old ship, and two come from Nonce and VAL. Each word has exactly one place, so none can be missed, and the game tells you where to look for the next one.

<figure>
  <img src="/images/games/lost-ethereum-reader.webp" alt="Close up of the Stick Reader: a beige computer with a green screen on a metal desk, next to a dock with four USB slots, under a sign that says Stick Reader. The screen says Stick reader v2.1, with slots 1 and 2 reading and slots 3 and 4 free, then: Three exclamation marks, a forgotten wallet with real money in it. Stick inserted, reading. Stick inserted, reading." width="1440" height="810" loading="lazy" />
  <figcaption>The Stick Reader, with two sticks reading and two slots free. The stick before them held a forgotten wallet.</figcaption>
</figure>

## Tools

The money goes into the Scrap Exchange, which sells 52 upgrades on five pages: Player, Tools, Burner, Automation and Search. Most locked ones say which upgrade to buy first. Four, among them the black hole and The Merge, stay hidden until you reach a deeper layer or rebuild VAL.

You start with your hands. A scrap vacuum costs $200, and it sucks light pieces into a tank and blows them out in a stream. A magnet, for $12,000, pulls metal out of the heap, even from under the surface. Later come a cutting torch for safes and black holes, which you throw to eat a sphere of the heap at a time. Black holes pay only a tenth of what burning by hand does, because they're for digging. Last is The Merge, a column of light from the sky that pulls a whole crater into the Burner. It costs $400 million, and it only goes on sale once you've reached the bottom layer.

There's also a grappling hook, spring heels, an X-ray pulse that shows crates, sticks and gold through the heap, and a jetpack that never runs dry. Collector drones carry scrap to the Burner for you, and scrap miners dig on their own.

<figure>
  <img src="/images/games/lost-ethereum-exchange.webp" alt="The Scrap Exchange menu on the Tools page, with $25,223 to spend. A tree of upgrades branches out from Scrap vacuum and Magnet, both owned, to Bigger tank, Gold vacuum, which is switched on, Suction power, Nozzle reach, Finds filter, Field radius and Magnet capacity, each with its price. Turbo vacuum and Multi-nozzle are locked. Bigger tank is selected: The vacuum holds more before you have to empty it, level 3 of 8, 39 pieces to 48 pieces, Buy $804." width="1440" height="810" loading="lazy" />
  <figcaption>The Tools page of the Scrap Exchange.</figcaption>
</figure>

<figure>
  <img src="/images/games/lost-ethereum-magnet.webp" alt="The player's view on the heap, holding a red and black magnet marked MAG-9. A clump of metal junk hangs in the air in front of it, including a computer case, red gas cans, yellow kettles, a desk lamp, a bucket and paint tins. Cards on the left show the first job and introduce Nonce, a cat. The bar at the bottom says Magnet 26 of 26, 83 kg of 480 kg." width="1440" height="810" loading="lazy" />
  <figcaption>A full magnet: 26 pieces and 83 kilograms of metal.</figcaption>
</figure>

<div class="project-media-gallery">
  <figure><img src="/images/games/lost-ethereum-black-hole.webp" alt="A glowing violet ball sinks into the heap, swallowing a round crater of junk around it, with dock cranes on the skyline behind." width="1440" height="810" loading="lazy" /><figcaption>A black hole eating into the heap.</figcaption></figure>
  <figure><img src="/images/games/lost-ethereum-merge.webp" alt="A wide column of pale violet light comes down from the sky onto the heap, where it has hollowed out a deep crater. Dock cranes stand beyond the far wall." width="1440" height="810" loading="lazy" /><figcaption>The Merge.</figcaption></figure>
</div>

## Five layers down

The landfill is a pit 160 meters by 128, and the junk goes down 32 meters below the deck, in five layers: Household, Bulky, Heavy metal, the Car graveyard and the Old harbour. Each has its own mix, from tin cans, pizza boxes and rubber ducks at the top to tires and microwaves, then fridges and engine blocks, then car doors and vending machines, and finally anchors, rum barrels and ship's cannons. Deeper pieces are heavier and pay more, so they need stronger hands and tools.

Dig under a slope and the junk slides in on you, but no slope ever gets too steep to climb, and a pit lift and the grappling hook get you out of deep holes. It gets darker and hazier the deeper you go, and the music changes below 9 meters. At the bottom, against the sea wall, is the bow of an old steamer, the _Genesis_, with a welded hatch and the captain's safe inside.

<figure>
  <img src="/images/games/lost-ethereum-wreck.webp" alt="The bow of an old steamer with a teal hull, a red bottom and a railing, at the bottom of a deep pit against a concrete sea wall. Slopes of dark junk with red and white boxes rise on both sides." width="1440" height="810" loading="lazy" />
  <figcaption>The <em>Genesis</em>, at the bottom of a pit dug with a test command.</figcaption>
</figure>

## Nonce and VAL

Nonce is the landfill cat. She lives on the deck and follows you about, and you can pet her. Tins of cat food turn up in the heap. Feed her three and she moves into her house, which adds 5% to everything you earn, and after five she brings you one of your seed words. At twelve she has a kitten, which adds another 5%, and after that every eighth tin gets you a present.

VAL is a robot someone threw away in pieces. Crates give up its head, core, arm and tread, and when all four are fitted at the workbench, VAL boots up and recites one of your words. With two more upgrades, it plugs sticks from your backpack or the tray into the reader, and every minute or so it leaves a stick, a tin of cat food or a crate by the reader.

There are also 28 achievements, from burning your first piece of junk to unlocking the wallet in under six hours.

<div class="project-media-gallery">
  <figure><img src="/images/games/lost-ethereum-nonce.webp" alt="Nonce, a ginger tabby cat with big green eyes and a blue collar with a gold tag, stands on the concrete deck looking at the camera. Behind her are yellow rails at the edge of the pit, the heap and the dock cranes." width="1440" height="810" loading="lazy" /><figcaption>Nonce.</figcaption></figure>
  <figure><img src="/images/games/lost-ethereum-val.webp" alt="VAL, a small yellow robot on caterpillar tracks with a white camera head, two arms and red claws, sits on a wooden workbench. On the pegboard behind it hang screwdrivers, and VAL? is chalked next to a smiley face. A red toolbox sits on the shelf below, and a billboard looms on the right." width="1440" height="810" loading="lazy" /><figcaption>VAL, rebuilt on the workbench.</figcaption></figure>
</div>

## A landfill from a hash

The junk isn't stored piece by piece. The pit is a grid of 81,920 columns, each half a meter across, and the game keeps only the height of each one. Which piece lies on top of a column comes from a hash of the column's number, the game's seed and how deep its top is. When you take a piece, the column drops by that piece's thickness, and the hash decides what's underneath. The same hash picks how the piece is turned, how big it is and whether it's golden.

Each new game gets a random seed, so the shape of the heap, and the number of pieces in it, is different every time. The number comes from the heap's volume, divided by how thick an average piece is in each layer.

Neighboring columns can't be more than 42 centimeters apart in height. When you dig a hole, the junk around it slides in until they aren't, which is what makes slopes cave in, and also what keeps every slope walkable. To save the heap, the game only needs its seed and the column heights, which are packed into 16 bits each and compressed.

<figure>
  <picture><source srcset="/images/games/lost-ethereum-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/lost-ethereum-code.webp" alt="C# source, lines 161 to 189 of Heap.cs. Two short helpers turn a hash into a number between 0 and 1, and make a key from a column's number, the game's seed and the column's height. The TopOf method reads the column's height, makes its key and picks a piece for that depth from the layer's mix, unless something was put there on purpose. More hashes of the same key decide whether the piece is golden, how far it's nudged off center, how it's turned and how big it is." width="1590" height="1149" loading="lazy" /></picture>
  <figcaption>The method in <code>Heap.cs</code> that works out which piece lies on top of a column.</figcaption>
</figure>

Only the top of the heap is drawn: the piece on each column, with a smaller one half buried beside it to make the pile look packed. Pieces you knock loose become physics objects, and when they come to rest far away from you they melt back into the heap. The pieces are drawn with GPU instancing, in three bands of detail by distance. In a browser and on older Android phones, which use WebGL 2 or OpenGL ES, the heap's shader can't read structured buffers, so the same data goes up in textures instead. For the view at the top of this page, at the Ultra preset, the game drew about 95,000 pieces, or 61 million triangles.

## How it was made

The repository has 15 commits. The first, from December 5, 2026, adds a README and an icon, and the second, from December 6, adds the whole game, with its models, menus, trailer tools and website. The next four put a case file card with your seed phrase progress on the title menu, tidy up the HUD, make room on the Stick Reader's screen for what the sticks said, and polish the ending. Six more followed over the next hour, and the release files were rebuilt with them. The screen that announces a new seed word now shows the phrase on the same stamped tags as the pause menu, the Burner's back wall glows hot and its gauges lost the glass that hid their dials, heavy junk that lands near you throws up a ring of dust and shakes the camera, the vacuum shows the air rushing into its nozzle, and seven kinds of junk got new models, from the hardware wallet and a flattened soda can to a manhole cover. The 13th, from the same day, films the website's clips again on the new build. The last two add instructions to the website for playing on Android through DroidDeck, on December 7, and an Android version with touch controls on December 8. All but the first and the 14th list Claude Opus 5.5 as a co-author.

Python scripts build every model in Blender, from each kind of junk to the deck, the Burner, the wreck, Nonce, VAL, the drones and the miners. Others draw the textures, icons and controller buttons. All 89 sounds are synthesized by a Python script with NumPy and SciPy, including three music tracks. The title logo is the one exception: it was made with an image model. The trailer's narration, score and sound effects were made with [ElevenLabs](https://elevenlabs.io/).

The game plays itself for testing. A bot moves, digs, burns and reads sticks through the same controls as a player, but shops without the menus, and it logs when it buys each upgrade, finds each word and reaches each layer. In a run for this page, with graphics switched off, it reached the Bulky layer after 29 minutes of game time, had earned its first million after 35 and reached the Old harbour after 67. Without a window, the game can also run a script of commands and camera moves and save screenshots.

A GitHub Actions workflow can build the Windows, Mac, Linux, Android and browser versions when a version tag is pushed, but it needs Unity license secrets that the repository doesn't have, so the release files were built outside it. A script signs and notarizes the Mac version. The code, models, sounds and music are under the MIT license.

## Play it

[Play it in your browser](https://nearbycoder.github.io/lost-ethereum/play/) with a keyboard and mouse or a controller. It's a 31 MB download, and it saves your landfill in the browser.

There are also downloads for Windows, macOS, Linux and Android in the [latest release](https://github.com/nearbycoder/lost-ethereum/releases/latest) and on [the website](https://nearbycoder.github.io/lost-ethereum/#download), between 62 and 82 MB each. The Mac version runs on Apple silicon and Intel Macs, and it's signed and notarized. If Windows shows a warning, choose More info, then Run anyway. On Linux, unpack it and run `LostEthereum.x86_64`.

The Android version is an APK you install yourself, for 64-bit phones and tablets running Android 9 or later. It isn't on the Play Store. On a touch screen, a thumbstick appears where your left thumb lands, you drag on the right to look, and round buttons use your tools. A controller works too. The Linux AppImage also runs on Android through [DroidDeck](https://github.com/Droid-Deck/DroidDeck).

On a keyboard, WASD walks, Space jumps and Shift runs. The left mouse button picks things up, throws them and uses your tool, and the right one puts things down or blows the vacuum out. E opens and uses things, F puts what you're holding in your backpack, G fires the grappling hook, Q sends an X-ray pulse, 1 to 5 switch tools and Tab opens the Scrap Exchange. Everything but walking, pausing and the number keys can be rebound, and the buttons shown on screen switch as soon as you touch a controller. There are three save slots, and the game saves every minute.

[Browse the source on GitHub](https://github.com/nearbycoder/lost-ethereum). The creation date shown here is the GitHub repository's UTC creation date. The screenshots were captured for this page from the Linux release, running without a window on an AMD Radeon 8060S at the Ultra preset, then scaled down. The game's own test commands placed the camera, gave the upgrades and staged what happens in them. The trailer's poster is a frame from the trailer.
