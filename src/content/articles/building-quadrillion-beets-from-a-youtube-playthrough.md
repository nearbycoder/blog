---
title: "Building Quadrillion Beets from a YouTube playthrough in 16 prompts"
description: "I sent an AI agent a link to a 100% playthrough and asked for the same game with beets. Here's how the video became the foundation, every prompt it took to get the game out, and a spoiler about Xbox."
date: "2026-12-04"
tags: ["ai", "games", "unity", "agents", "claude", "t3-code"]
readTime: "9 min read"
featured: false
accent: "fuchsia"
draft: false
---

[Quadrillion Beets](https://nearbycoder.github.io/quadrillion-beets/) started as one message, sent from my phone at 1:35 on Friday morning. It had a link to a YouTube video and a request:

> Build out a clone o& th3 game in this video https://youtu.be/V3VRE8OlM1Y but instead of carrots we want it to be beets use unity and blender to model everything

By 3:26 AM there was a game you could play from start to finish. By 12:47 PM it was public. It's free and open source, it runs on Windows, Mac, Linux and in the browser, and it has its own trailer.

That took 16 prompts. They're all here, typos included, with what each one changed.

## The video was the design document

The video is [I Played 100% of Quadrillion Carrots](https://www.youtube.com/watch?v=V3VRE8OlM1Y) by [Skoottie](https://www.youtube.com/@Skoottie), and it's almost two hours long. The game, [_Quadrillion Carrots_](https://store.steampowered.com/app/5152560/Quadrillion_Carrots/), had come out on Steam the day before.

A 100% playthrough shows every tool, price and secret, and the ending, in the order a player gets to them. Someone also explains it all as they go. For an agent, that's most of a design document.

Mine was Claude Opus 5.5, running in [T3 Code](https://t3.codes) on a Mac with Unity and Blender installed. This is what it did with the video:

1. **It read the transcript.** All 12,833 words, split into 30-second blocks so it knew when everything happened. A minute after my message, it had "the whole game's structure mapped out, from the skylight cave to the final gate."
2. **It looked at 192 frames**, on contact sheets of 12. The first six sheets covered the whole video. The rest went to moments the transcript had pointed to, like the upgrade menus, where it could read the names and prices.
3. **It kept the mechanics and made everything else.** The map, models, names, text and sound are its own.

![A contact sheet of twelve frames from the Quadrillion Beets trailer: a sprouting beet, a field at dawn, the vacuum, the launcher, flying robots, a locked gate, the hay maze, the cave lift, the glowing well, the Great Gate, a target under a balloon and a screaming Mandrake.](/images/articles/quadrillion-beets-contact-sheet.webp)

_A contact sheet in the same layout, made from the Quadrillion Beets trailer._

Four and a half minutes in, it was setting up the Unity project.

## 3:26 AM: a whole game from one prompt

It wrote Python scripts that build the models and the island in Blender, then built the game around them in Unity. The first pictures of it running came at 2:17 AM.

![A field of beets with pink-veined leaves, seen over a yellow work glove. Behind it are a white windmill with a red roof, a red barn and gray cliffs. Labels on the screen say Barnside Meadow and Left-click to pull beets, 0/5.](/images/articles/quadrillion-beets-first-picture.webp)

_Quadrillion Beets at 2:17 AM, 42 minutes after the first prompt. It's the earliest picture I still have._

To check that the game could be finished, it wrote a bot to play it. The bot turned up some real problems:

- The pitchfork was weaker than upgraded hands.
- Beets flying into a robot or a bag could circle it instead of landing.
- A fleeing Mandrake, which is a beet with legs, could slip through a locked gate.
- The cave lift was hard to aim at.

On its last run, the bot sold all 85,619 beets in the 25 main fields and reached the ending. The report waiting for me said the agent had made all the music and sound effects "but can't hear them, so check the volume and whether any of it grates."

## 9:49 AM: I played it

> Overall, the game is very strong. I played it. Can we spend some time making polish to all of the models within the game? We want them to look very polished. And then on top of that, one thing that I found that was missing after beating the game is I was able to get the first key, but then I had to jump the fences for the rest of the keys. We need to make sure we have proper progression when it comes down to getting the keys and unlocks. Also make sure that this works across the board on any of the devices. Yeah, just keep polishing the game.

The agent opened my save file to see what had happened. The invisible walls between areas were 40 meters tall, but the ones at the gates were only 4. I'd gone right over them and left three keys behind.

> Another thing is there's targets in the sky. I have no clue what they do or how they're supposed to work. It seems like they're kind of broken as well. Can we make sure that we have a proper maybe tutorial phase for things that look out of the place?

> Another thing is the water fountains have the water going through them. Can we fix that animation

> Also, if you look at the playthrough again, the game looks a lot more polished than what this game is. Can we go through and make sure that there's proper animations for things like opening up the portal and all of that and going down into the cave system

> Additionally, things like unlocking the gates had an animation for the key that we don't have currently in this game

So it went back to the video. This time it was watching for what happens when you unlock something, and it found that the original had "fences, hedges, stone walls and a performance for every unlock." Its targets hung on walls and posts. Ours floated in mid-air.

By 10:27 there was a new version with rebuilt models and new animations for the gates, the well and the cave lift. Every gate now tells you where its key is, new things come with a card that explains them, and the fountains hold their water.

![Two pictures of a padlocked wooden gate. On the left, it has rough brown planks and a chain made of separate rings that don't touch. On the right, the planks are even and golden, the chain is linked, and the posts have iron bands and pink caps.](/images/articles/quadrillion-beets-gate.webp)

_A locked gate at around 3 AM, and in the finished trailer. The first chain was just a row of rings._

> Another thing is when I have a controller plugged in, I want to show the Xbox style buttons for everything, and I want to make sure all the menus work properly for controller

> I just got this notification as well when opening the game. https://support.apple.com/en-us/102527 Probably need to figure out how we're gonna handle this

With a controller connected, every hint now shows Xbox buttons. The notification was Apple's warning about old Intel apps, and it was a false alarm. The agent had set it off by running an old Unity tool.

## 10:46 AM: "Yeah, do all that"

> We want to create an amazing game trailer for this game. We're going to use 11 labs audio. I'll give you the API key when you ask for generating the sound or I should say the voice acting for the trailer, but the trailer should look amazing. We should have an amazing logo for this game. It should be almost like a AAA type of trailer for a video game. And then once we have the trailer set up, we're going to push this up to GitHub and then we will This is all going to be open source. We're going to make a marketing site using GitHub pages for this entire game. The game is entirely free for anyone to choose to play. It should just work exactly like anything that somebody's playing for like a game. On the marketing site, we want to, or at least in GitHub, we want to add actions for building out different variants of the game from Linux to Windows to Mac so anyone can play it. As well as let's have like a embedded game that you can play within the site itself. So we'll build a web version of the game Yeah, do all that

> That logo on that menu kind of sucks. Let's go through ImageGen and create like an amazing logo for this game

> Let's take another pass at all of those menus to make them more polished before we create the trailer and all of that

> Make sure there's no overlap in like some of the menus. You can see like the buttons that we're putting inside of the tutorial menus, like the text is very close and overlaps

Codex drew a few logos. In the one we used, the B is a beet. Every menu was redesigned, with more space around the text.

![Two title screens. On the left, the word Beets is in flat pink letters above a stack of six buttons. On the right, the logo has glossy red letters with a B shaped like a beet, above a plain list: New game, Settings, Buy me a coffee and Quit.](/images/articles/quadrillion-beets-menu.webp)

_The menu a minute before I said the logo kind of sucks, and the one it launched with._

> Of this while you're doing all that, just go ahead and give me a small prompt for doing the API key so I can worry about having to come back for that.

> Make sure we use a really enthusiastic trailer-style voice and make sure that we have proper emotion throughout the trailer.

> Okay, I updated the key to have music as well as sound effects. So if you want to go through and create proper sound effects for the game as well, feel free

ElevenLabs provided the trailer's voice and music, and new sound effects for the game. The agent can't hear, so it checked the trailer by transcribing it. The transcriber wrote down a Mandrake's scream as "AHHH!"

<video controls preload="none" playsinline poster="/images/games/quadrillion-beets-trailer-poster.webp" style="width: 100%; height: auto;" src="https://nearbycoder.github.io/quadrillion-beets/trailer.mp4">
  Your browser does not support the video tag.
</video>

I sent all seven of those in under eleven minutes, and the work took about two hours. The last round of testing found that the upgrades menu had no close button on a touchscreen, so anyone playing on a phone would have been stuck in it.

## 12:35 PM: the last one

> Can we add this to the site and game https://buymeacoffee.com/nearbycoder

Twelve minutes later, the game was public. From the first prompt to launch took 11 hours and 12 minutes. The agent was working for less than five of those hours.

I kept going after that. By four in the afternoon the game had a signed Mac app, music that changes with the area you're in, and a [48-page strategy guide](https://nearbycoder.github.io/quadrillion-beets/#guide). I'd asked it to remember "the old school like Nintendo strategy guides that you could get."

![Three pages of the Quadrillion Beets strategy guide: a magazine cover with a laughing farmer pulling up a screaming beet, a map of the meadow, and a page about Mandrakes, boom beets and the giant beet.](/images/articles/quadrillion-beets-strategy-guide.webp)

_The strategy guide. The game takes the photos for it, 148 of them, by itself._

You can [play it in your browser](https://nearbycoder.github.io/quadrillion-beets/#play), [download it](https://github.com/nearbycoder/quadrillion-beets/releases/latest) or [read the code](https://github.com/nearbycoder/quadrillion-beets), and there's more about the game on [its page here](/games/quadrillion-beets/). It's a tribute to _Quadrillion Carrots_ and has no connection to the people who made it. If you like this one, theirs is [on Steam](https://store.steampowered.com/app/5152560/Quadrillion_Carrots/).

## Spoiler: Xbox

<details>
<summary>Show the spoiler</summary>

Quadrillion Beets runs on my Xbox. At 3:41 that afternoon, I'd asked for this:

> Next thing I want you to do is experiment on creating an Xbox build. I have the Xbox CLI installed. You should be able to use that. It should be also logged in. Basically, I want to see if we can port this to the Xbox

The agent's first plans were the browser version in Xbox's web browser, then the browser version wrapped in an app. I wrote back from my phone:

> For xbox we don’t want browser we want native unity

> I have an xbox I can use retail ad a dev kit

The part of Unity that builds for Xbox only comes with the Windows version, and I was on a Mac. So the builds run on GitHub's Windows machines, which have to download about 4.6 GB of Unity first. For the TV, the game now starts in controller mode, keeps its text away from the edges of the screen and saves when the console suspends it.

It compiled for Xbox on the first try. Then the packaging failed, because one of the pictures for its home screen tile was over Microsoft's 200 KB limit.

The second build worked. At 5:25 PM, the game was running on my Xbox Series X. By the time the agent checked the screen, I was already selling beets.

![The game's upgrades menu, with 1.25 coins in the corner and Xbox buttons for buying, changing pages and closing.](/images/articles/quadrillion-beets-xbox.webp)

_The upgrades menu on my Series X. I had 1.25 coins._

Putting it in the Xbox store would take Microsoft's approval. For now, it only runs on consoles in Developer Mode.

</details>
