---
title: "Toybox Games"
summary: "Eleven free puzzle games for the browser, made of toy bricks, gears and other little machines. They range from picture-logic grids and daily tower puzzles to a locksmith's shop, a 3D puzzle box, a harbor to rebuild and a robot arm you program with snap-on command bricks, all behind one picker page."
role: "Creator"
genre: "Puzzle collection"
platforms: ["Web"]
engine: "Three.js and Canvas 2D"
year: "2026"
createdAt: "2026-12-10T15:21:29Z"
stack:
  [
    "TypeScript",
    "Three.js",
    "Canvas2D",
    "Planck.js",
    "Rapier",
    "Web Audio API",
    "Vite",
    "GitHub Actions",
    "GitHub Pages",
  ]
link: "https://nearbycoder.github.io/toybox-games/"
githubLink: "https://github.com/nearbycoder/toybox-games"
featured: false
accent: "red"
draft: false
image: "/images/games/toybox-games.webp"
imageAlt: "A cube built from blue, yellow and white toy bricks on a round wooden turntable, in a blurred study lit by lamps. Its front is a dark pegboard with gray ramps, two white rings and two small cups. Its right side has a red and a gray gear, and its top has a red lever and a red block. A label at the top says The Blue Box, 0:03, a yellow hint button shows three dots, and a bar along the bottom says Pieces you find go here."
imageCaption: "The Blue Box, the second of Brick Box's three puzzle boxes."
---

Toybox Games is a set of eleven free puzzle games for the browser. A picker page lists them, and each one opens as its own page. There are no ads, no accounts and no tracking, and your progress stays in your own browser.

Some are logic puzzles with a new board every day, some are about machines and physics, and two are cozy clickers: one takes a sculpture apart and the other puts a harbor back together. Seven draw in 3D with Three.js, and four draw on a flat 2D canvas.

## Stud Logic

Stud Logic is a picture-logic puzzle, also called a nonogram. The numbers beside each row and column give the runs of bricks in that line, in order, and you work out which cells hold bricks. There are 120 puzzles on eight themed shelves of 15, from Garden to Workshop, in sizes from 5 × 5 up to 15 × 15, plus a daily puzzle picked by the UTC date from 30 more.

When you finish, the picture rises off the board as a model of toy bricks that you can spin, with the cells deeper inside the shape standing up to three bricks tall. A free hint, Show a step, explains the next deduction instead of revealing a cell, as the section on the code below shows. Revealing a whole line or checking for mistakes costs a bulb: you start with three and earn one for each new puzzle you solve, up to five.

<figure>
  <img src="/images/games/toybox-games-stud-logic-balloon.webp" alt="A finished puzzle standing up from its board as a model of toy bricks: a hot-air balloon in red, orange, yellow, green, blue and purple stripes above a brown basket, on a cream baseplate. A card on the right says SOLVED!, Hot-Air Balloon, Town · 8 of 15, Time 5:15, Best 5:15 and +1 hint, above a row of 15 small squares, a Next button, a Shelves button and the line Drag to spin your mosaic." width="1440" height="810" loading="lazy" />
  <figcaption>A solved puzzle rises off the board as a brick model.</figcaption>
</figure>

## Daily Brick

Daily Brick fills a square plot with brick towers. Every row and column holds one tower of each height, and the numbers around the edge say how many towers you can see from that side, because a tall tower hides the shorter ones behind it. Each day brings three puzzles, an easy 4 × 4, a medium 5 × 5 and a hard 6 × 6, and a date's puzzles are the same everywhere. An archive goes back to January 1, 2026, and an endless mode keeps going.

The game makes its own puzzles. It tries removing each clue in a seeded order and keeps a removal only if a solver that only makes deductions, never guesses, can still finish the board, so every puzzle has exactly one answer. A clue turns green once its line is full and right, and red if it's full and wrong. A solved board lifts into a little brick town that turns slowly.

<figure>
  <img src="/images/games/toybox-games-daily-brick.webp" alt="Today's 6 × 6 Daily Brick puzzle at 4:26, over a dusk town of brick houses and castle towers. Towers of stacked bricks numbered 1 to 6, each height in its own color from red to purple, fill the top row and most of the two middle columns, and a few empty cells hold small penciled notes. Clue numbers stand around the edge, three of them green. Buttons on the right read 1 to 6, Notes, Erase, Undo and Hint." width="1440" height="810" loading="lazy" />
  <figcaption>The hard daily, partly filled in.</figcaption>
</figure>

## Gear Garden

Gear Garden is a machine puzzle. A windmill or a water wheel turns an axle on a wooden pegboard, and you fit small, medium and large gears and belts onto it to carry that motion to pumps, seed conveyors and garden gates. A gate only needs to turn the right way, but a pump or a conveyor works only at the exact speed it asks for, so gear sizes and crossed belts matter. Then you press Run and watch the water and seeds land, or miss.

There are 30 machines in three gardens, Sunny Meadow, Lily Pond and Autumn Orchard, plus a daily machine from a pool of 61. Gear speeds are worked out exactly, as fractions, and the water and seeds then move in a planck.js physics world stepped at a fixed 1/60 of a second, so a run never depends on the frame rate. Using no more parts than the level's par earns three stars.

<figure>
  <img src="/images/games/toybox-games-gear-garden.webp" alt="Seeds and Showers, level 6 of Autumn Orchard, while it runs. On a wooden pegboard, a windmill's gear turns a red gear beside it, and a green belt carries the motion down to two more red gears. They drive a conveyor with a seed on it and a green pump spraying water to the right, each under a tag with a turning arrow and ×1. The HUD reads 4 parts, a star for ≤ 4, Watch the garden… and Stop." width="1440" height="810" loading="lazy" />
  <figcaption>A windmill drives a seed conveyor and a pump through gears and a belt.</figcaption>
</figure>

## Fishbowl Express

In Fishbowl Express, you build a cart on a small grid from a kit of parts, press Go and roll a goldfish in an open bowl along a bumpy track. The parts are bricks, wheels, big wheels, a bowl holder, springs, balloons and fans, and each world adds new ones. The higher the bowl rides, the more it sloshes, and a spring under the holder soaks up bumps and landings.

The water isn't a fluid simulation. It's a damped pendulum for the slosh and a spring for the up-and-down heave, both pushed by the bowl's real acceleration on every physics step, and water spills while either goes past the rim. The cart itself runs on Rapier physics. There are 30 courses in the Backyard, the Playroom and the Boardwalk, plus 10 daily courses, and each gives up to three stars: for delivering the fish, for arriving with a fuller bowl and for using no more parts than par.

<figure>
  <img src="/images/games/toybox-games-fishbowl-express.webp" alt="A cart of green, red, orange, pink and yellow toy bricks on black wheels, with three balloons tied on, leaps the gap between two wooden piers with a goldfish bowl riding in the middle. Behind it are a pink sunset over a bay, sailboats and a checkered finish gate. The HUD shows 3-2 Pier Jump, a profile of the track, a water meter at 81%, goals of 40% water and 11 parts, and buttons for Edit, Fast and Skip." width="1440" height="810" loading="lazy" />
  <figcaption>Pier Jump: balloons make the cart's jumps longer and softer.</figcaption>
</figure>

## Unbuild

Unbuild takes things apart. You tap and hold to pop bricks off a giant sculpture, they tumble into color bins, and full bins turn into coins. Coins buy a bigger scoop, helper robots that pop bricks on their own, chain pops that spread to matching bricks, a magnet that charges as you pop and then rips out a chunk, and a turbo for the helpers. Each of the six sculptures hides a treasure inside, from a rubber duck of 1,397 bricks to a dragon of 20,403.

The README says it takes about 30 to 45 minutes to reach the ending. The repository has its own check, in which bots play the whole game by its rules. Run for this page, its eager, steady and relaxed bots finished all six sculptures in about 19, 27 and 38 minutes.

<figure>
  <img src="/images/games/toybox-games-unbuild.webp" alt="A tall rocket of red, white, gray, blue and orange toy bricks on a wooden turntable under a full moon, with gaps where bricks have popped off and little propeller robots flying around it. The top bar reads 33.5k, Rocket and 20%, a chest icon reads 3/6, and cards on the right offer Scoop, 7 bricks, 5,400; Helpers, 6 robots, 11k; Chain, 23% chance, 15k; Magnet, Lv 3, 25k; and Turbo, 1.3×, 28k. Six color bins at the bottom hold popped bricks." width="1440" height="810" loading="lazy" />
  <figcaption>The fourth sculpture, a rocket of 11,786 bricks.</figcaption>
</figure>

## Tumbler & Pin

In Tumbler & Pin, you're the town locksmith, and customers keep locking themselves out. There are 24 locks over five days, from Main Street to Masterworks, each shown as a 3D cutaway. The five lock families each follow their own rules in the code: pin tumblers, wafer locks you open with rakes, lever locks, disc detainers and combination dials. Each family comes on its own first, then with its twists, then mixed with the others, and the last day chains several mechanisms in one lock.

In a pin tumbler, tension is always on, so exactly one unset pin binds at a time. Each lift raises it a step and friction holds it there, until it reaches the shear line and sets. Lifting a pin that's already set jams the lock until you release the tension, which drops every pin, and spool pins catch at the shear line and need one more lift. A check in the repository replays a stored solution for every lock, and all 24 opened when run for this page.

<figure>
  <img src="/images/games/toybox-games-tumbler-and-pin.webp" alt="A cutaway of an orange pin tumbler lock with three stacks of springs, silver driver pins and gold key pins, in a sunny room with keys on a pegboard and in a blue cabinet. Green lights glow above the first two stacks, a pick with a teal handle reaches under the third pin, and a black tension wrench hangs below. A message says It stayed up: that pin is binding. Keep lifting it. Labels read Bakery back door, Mrs. Hale, the baker and 4 lifts · par 9, above Lift and Release buttons." width="1440" height="810" loading="lazy" />
  <figcaption>The first job, with two of the three pins set.</figcaption>
</figure>

## Overhang

Overhang is a side-view brick-fitting puzzle. You fill an outline exactly with the bricks in your tray, but a brick stays only if its bottom grips at least one stud directly below it, on the baseplate or on top of another brick. Tiles are smooth, water has no studs and tall bricks fill two rows, so ledges and bridges take planning.

There are 36 hand-made levels in five sets, First Bricks, Ledges, Bridges, Smooth Tiles and Tall Bricks, and an endless mode whose levels are generated from their number, so each one is the same for everyone. An exact solver proves every level can be built and also gives the hints. For Aqueduct, pictured here, the repository's checker finds 12 builds that obey the grip rule, out of 18 that would fill the outline without it.

<figure>
  <img src="/images/games/toybox-games-overhang.webp" alt="Level 3-6, Aqueduct: a side view of a brick bridge over water in a desert canyon. Red bricks stand on stone bases at both ends, and in the middle a long orange brick rests on a blue one, inside a dashed outline still to be filled. A see-through blue 3-stud brick in a dashed yellow frame sits at the top left, under the message Try the 3-stud brick here. The tray on the right holds a yellow 1-stud brick, a blue 3-stud brick marked ×2 and a green 4-stud brick, with two used-up bricks grayed out." width="1440" height="810" loading="lazy" />
  <figcaption>Aqueduct, from the Bridges set, with a hint showing.</figcaption>
</figure>

## Brick Box

Brick Box is a 3D puzzle box made of toy bricks, which you turn on a turntable. Almost every compartment is held shut by a latch on a string, pulled by a small machine that's missing a piece: a lever needs its handle, a slider needs a step, a crank needs gears. Pieces from one compartment open the next.

There are three boxes, and each one opens after the one before it: the Red Box ("Lever, gear, rail and balance"), the Blue Box ("Gears, marbles and a push rod") and the Gold Box ("Three bolts, one on each side"). The README puts all three at about half an hour. You hold up to three hints, and one comes back for every 75 seconds of play. The repository's checker confirms that each box's stored solution opens it and that the hints alone finish it from 400 scrambled states.

<figure>
  <img src="/images/games/toybox-games-brick-box.webp" alt="A cube of red, white and yellow toy bricks on a wooden turntable, in a playroom with a round window and shelves of toys. A white door on its front hangs open on a dark compartment, a yellow lever with a blue handle sits across the front, a red and a yellow gear turn on the right side, and a yellow drawer stands open with a green brick inside. Labels read The Red Box and 0:22, and the bar at the bottom says Pieces you find go here." width="1440" height="810" loading="lazy" />
  <figcaption>The Red Box, 22 seconds in, with a door and a drawer open.</figcaption>
</figure>

## Slot & Slide

Slot & Slide is a 3D assembly puzzle. Each interlocking piece slides into the frame along one straight path, and a path that's blocked stays blocked, so the order is everything. The gold key always goes in last. When you pick a piece, arrows show its open paths in the piece's color and its blocked ones in gray with a red ring.

There are 28 puzzles in four sets of seven, Workbench, Joinery, Towers and Master Locks, and each set opens once four puzzles in the set before it are solved. A daily puzzle opens after six solves: the date picks one of eight jigs, which is cut into random pieces and kept only if the solver finds a finish with the key last. Because pieces only ever go in, the solver can check every state, at most 2 to the power of the number of pieces. For Bell Tower, pictured here, it counts 22,464 orders that finish, but 873 of the 1,025 states a player can reach are dead ends.

<figure>
  <img src="/images/games/toybox-games-slot-and-slide.webp" alt="Puzzle 4-4, Bell Tower, from Master Locks: a frame of clear gray walls on a cream baseplate, partly filled with purple, teal, lime, red, blue and green brick pieces. A see-through light blue piece shows its slot in the middle, a blue arrow shows the open path it can slide in along, and a dark gray arrow with a red ring marks a blocked one. The tray at the bottom holds pieces 1 to 4: pink, light blue (selected), orange, and a gold piece with a key badge marked last." width="1440" height="810" loading="lazy" />
  <figcaption>Bell Tower, with seven of its eleven pieces in.</figcaption>
</figure>

## Snap Harbor

Snap Harbor begins with a harbor wrecked by a storm. Boats bring in bricks, and you tap glowing blueprints to snap them into place while helpers snap bricks in on their own. Some finished buildings bring a new boat, some another helper and others a small change in town, such as glowing street lamps. Bricks also buy upgrades: more pieces per tap, faster helpers and bigger boat loads. Tapping a boat on its way in hurries it, and driftwood crates bob past now and then.

There are 21 buildings with 2,912 pieces in three districts, The Wharf, Market Row and Lighthouse Point, and the goal is to light the lighthouse. While you're away, boats keep bringing bricks at half the usual rate, for up to ten minutes. The repository's simulation plays the whole game with scripted players. Run for this page, they lit the lighthouse in 22 to 33 minutes, or in about 30 without buying any upgrades.

<figure>
  <img src="/images/games/toybox-games-snap-harbor.webp" alt="A toy-brick harbor seen from above: a cream building with a green roof and a striped awning, a quay with lampposts and trees, a boat loaded with yellow crates, and gulls over blue water. In the middle, a bandstand is half built, with gray columns inside a glowing see-through outline, and little figures carry white bricks to it. The HUD shows 6 bricks · +73/min, Next boat 2s, 6 helpers, MARKET ROW · 6 OF 8, Bandstand, 102 / 194, and upgrade cards for Snap, Helpers and Cargo." width="1440" height="810" loading="lazy" />
  <figcaption>The Bandstand going up in Market Row.</figcaption>
</figure>

## Assembly Arm

Assembly Arm is a programming puzzle. You snap up to 12 command bricks into a program, press Run and watch a robot arm on a rail build the model shown on the blueprint. The commands are Grab, Drop, Left, Right and Turn, which stands a long brick up or lays it down, plus Home, End and Seek, which glide along the rail, and Repeat, which can hold other bricks, another Repeat included, two deep at most.

There are 26 levels in four workshops, Warm-Up, Loops, Long Bricks and Smart Moves, which add one idea at a time. Solving a level earns a star, and staying within its par for bricks and for steps earns one more each. You can also step through a run one command at a time.

<figure>
  <img src="/images/games/toybox-games-assembly-arm.webp" alt="Level 3-5, Bridge, at Step 10: an orange robot arm on a gantry carries an orange brick over a blue blueprint grid. Two white pillars stand on the grid, an orange brick already lies on the left one, and a dashed outline on the right one marks where the next goes. The panel on the right shows Program 10/12, a star target of 10 commands · 11 steps, and the program: Grab, Turn, Right, Drop, Left, Grab, Turn, a Repeat ×3 holding Right, and Drop. Buttons below read Stop, Step, 1x and Reset." width="1440" height="810" loading="lazy" />
  <figcaption>Bridge, from the Long Bricks workshop, mid-run.</figcaption>
</figure>

## What they share

Each game is a standalone Vite app in its own folder, built with relative paths, so any game's built folder runs on any static host. The picker is filled in at build time from each game's `card.json`, and a new folder with a card shows up in it by itself. A GitHub Actions workflow type-checks and builds everything and deploys it to GitHub Pages on every push to main.

The shared code is a small folder, `core/`. Its save store keeps one JSON document per game in the browser's local storage and gathers changes for up to 400 milliseconds before it writes, and its Web Audio mixer has separate buses for sound effects and music and goes quiet when the tab is hidden. There's also a storage helper that falls back to memory in private windows, and a rough guess at the kind of device. Every game saves through the shared store, and all but Tumbler & Pin use the shared mixer.

The guide to adding a game sets house rules: no ads, trackers or external requests, mouse, touch and keyboard all working, phones in portrait and landscape, a first-time player doing something within about 10 seconds, generic toy bricks with no brand names, and every level checked by code. Seven of the games carry their own checker or simulation, and all seven passed when run for this page. The games load nothing from other sites: fonts, models, pictures and sounds all ship with them.

## How Stud Logic picks a hint

Show a step, Stud Logic's free hint, is meant to teach. Instead of revealing a cell, it finds the next deduction a person could make and explains it in a sentence, naming the line and the reason.

<figure>
  <img src="/images/games/toybox-games-stud-logic-hint.webp" alt="A 15 × 15 board titled Ocean 11, with the timer at 5:25. Dark blue bricks and X's fill the top three rows and the bottom two, and three columns in the middle are bricks all the way down. Column 9 is highlighted, with ten cells outlined in light blue. A banner says: Column 9 has a brick touching the bottom edge, so its last run (14) starts right there. Make it 14 long and close it with an X. Buttons on the right read Brick, Mark, Undo and Hint, with 3 hints left." width="1440" height="810" loading="lazy" />
  <figcaption>A hint names the line, the reason and the cells it forces.</figcaption>
</figure>

For each row and column, the game runs its line solver over only the cells the player has right, so a hint never builds on a mistake, and collects the cells that must be bricks or must be empty. Each candidate gets a score. Steps that place bricks beat steps that only add X's, then the six kinds of reasoning are ranked, from a line the runs fill exactly down to general logic, and then bigger steps win, counting up to 20 cells. Each forced cell the player has wrong costs five points, and the hint ends by asking them to fix it.

<figure>
  <picture><source srcset="/images/games/toybox-games-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/games/toybox-games-code.webp" alt="TypeScript source, lines 22 to 46 of step.ts in Stud Logic. A table ranks the kinds of step: full 6, zero 5, overlap 4, edge 3, complete 2, logic 1. The findStep function counts only the player's correct cells as known, asks each row and column for the step it offers, and scores each one: 10,000 if it places bricks, plus 100 times its rank, plus its size up to 20, minus 5 for each cell the player has wrong. It keeps the best." width="1710" height="945" loading="lazy" /></picture>
  <figcaption>The function in <code>step.ts</code> that picks Stud Logic's next hint.</figcaption>
</figure>

## How it was made

The repository has ten commits, from December 10 to December 11, 2026. The first, "Toybox Games: four open-source browser puzzle games", adds the picker, the shared code and Stud Logic, Daily Brick, Gear Garden and Fishbowl Express. The second makes each game a drop-in folder that carries its own card and cover. The next seven add Overhang, Assembly Arm, Unbuild, Snap Harbor, Tumbler & Pin, Slot & Slide and Brick Box, in that order, within about 40 minutes. The tenth, from December 11, adds a Buy me a coffee link to the site's footer. All ten list Claude Opus 5.5 as a co-author.

The README says the games were built with AI tools: the code by Claude, from Anthropic; the sound effects and music with [ElevenLabs](https://elevenlabs.io/), plus some sounds synthesized in code; the cover and background art with Gemini (Nano Banana); and the 3D models made procedurally with Sculta and cleaned up with Hullyeah. The repository holds 83 model files, in six of the games.

Everything in the repository, including the art, sound and models, is under the MIT license. The third-party pieces keep their own licenses: three.js (MIT), planck.js (MIT), Rapier (Apache 2.0) and the Fredoka font (SIL Open Font License 1.1).

## Play it

[Play them in your browser](https://nearbycoder.github.io/toybox-games/). The picker downloaded about 1.1 MB in a test for this page, and each game loads only when you open it: about 0.7 MB for Overhang and about 2.8 MB for Fishbowl Express. Every game works with a mouse, a keyboard or touch, on desktop and phones, in either orientation, and each has its own switches for sound effects and music.

Progress, streaks and settings stay in your browser, and nothing is sent anywhere. To run the games yourself, you need Node.js 22.12 or newer: `npm install`, then `npm run dev -- stud-logic` (or any other folder under `games/`) for one game, or `npm run build` for the whole site.

[Browse the source on GitHub](https://github.com/nearbycoder/toybox-games). The creation date shown here is the GitHub repository's UTC creation date. The pictures were captured for this page from the repository's own build, served on this computer, in a browser without a window at 2560 × 1440 on an AMD Radeon 8060S, then scaled down. Tumbler & Pin and the Red Box come from fresh games, the Red Box moved on a few steps through the game's own action hook. For most of the others, a copy of a save was edited to skip ahead and mark earlier levels solved, and in Stud Logic and Daily Brick also to fill in part of a board. The machine, the cart and the program in Gear Garden, Fishbowl Express and Assembly Arm are those levels' stored solutions, and in Overhang and Slot & Slide the game's own solver made the first moves. Unbuild was moved to its fourth sculpture, with coins and upgrades, through the game's test hook, and 225 taps on random bricks then popped about a fifth of it. The Snap Harbor scene was played up to 14.6 minutes by the game's own simulation.
