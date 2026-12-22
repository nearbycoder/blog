---
title: "Blanket Fort"
summary: "A little internet just for kids. It has 114 places to poke at, no ads, no accounts and no strangers, and it keeps working when the internet doesn't."
role: "Creator"
createdAt: "2026-12-22T04:54:18Z"
year: "2026"
stack: ["JavaScript", "HTML", "CSS", "Node.js", "Electron"]
link: "https://blanketfort.online"
githubLink: "https://github.com/nearbycoder/blanket-fort"
featured: false
accent: "violet"
draft: false
image: "/images/projects/blanket-fort.webp"
imageAlt: "A pink and gold patchwork tent glows on a quilted hill under the northern lights. Above it are the words Blanket Fort, and below: a whole little internet, just for kids. No internet needed."
imageCaption: "The door's open."
---

A real blanket fort has a few good rules. It's yours. You can take anything you like inside. Nobody in there is trying to sell you something.

**Blanket Fort** is a website with the same rules. There are no ads and no accounts, and there's nobody to talk to that you don't already live with. [Come inside](https://blanketfort.online).

## 114 places

Each one is its own little website, and everything moves, sings or falls over when you poke it.

<figure>
  <img src="/images/projects/blanket-fort-home.webp" alt="The home page is a fairground at night. Signs on a lighthouse, a glowing tree, a striped tent and a small house say Wander, Wonder, Play and Make. A wooden sign says Wren's fort, and small round bunnies sit on the hills." width="1000" height="525" loading="lazy" />
  <figcaption>Five wings. The bunnies get everywhere.</figcaption>
</figure>

They're sorted into five wings. **Wander** has a globe, a submarine and tonight's real stars. **Wonder** has fourteen machines with the lid off, so you can see how a toilet works. **Play** has an arcade, golf on a very big bed and a dragon to raise. **Make** has paint, comics, stop motion and a beat box. **Together** has a string phone for sending notes, 24 recipes and 72 things to go and do that aren't on a screen.

<div class="project-media-gallery">
  <figure><img src="/images/projects/blanket-fort-arcade.webp" alt="A neon arcade with five cabinets: Pillow Breaker, Cloud Hop, Moon Pinball, Meteor Mop and Tickle Time. A bunny says: I polished all the buttons this morning." width="1000" height="525" loading="lazy" /><figcaption>Every machine is on free play.</figcaption></figure>
  <figure><img src="/images/projects/blanket-fort-machines.webp" alt="A wall of cards under the heading How It Works. They show a light bulb, a ballpoint pen, a zip, a bicycle, a toilet, a fridge, gears, a steam engine, a clock and a camera. The text says: we have already taken the lid off." width="1200" height="630" loading="lazy" /><figcaption>The toilet is a popular choice.</figcaption></figure>
</div>

There's a dust bunny hiding in every place, too. The one in the monster salon is named Fringe. "Cannot see a thing. Will not hear of a trim."

<div class="project-media-gallery">
  <figure><img src="/images/projects/blanket-fort-salon.webp" alt="A blue one-eyed monster with wild purple hair sits in a barber's chair. It says: I have a job interview. I want to be a cloud. Make me look soft. Below are a comb, scissors, soap, a dryer and hats." width="1000" height="525" loading="lazy" /><figcaption>Grumbold has an interview.</figcaption></figure>
  <figure><img src="/images/projects/blanket-fort-dragon.webp" alt="A spotted green egg sits in a crystal cave. The text says: somebody is in there. The choices are a hot stone, a shell of seawater, a moss blanket, a lost feather, a jar of moonlight and a joke book." width="1000" height="525" loading="lazy" /><figcaption>Somebody is in there. Try the joke book.</figcaption></figure>
</div>

## Nothing that tugs at your sleeve

Plenty of things for kids are very good at getting them to come back. I didn't want that. It's written into [the house rules](https://github.com/nearbycoder/blanket-fort/blob/main/docs/adding-a-place.md#house-rules) for adding a new place: no streaks, no countdown to come back and no guilt.

Set a bedtime and the lights go down gently before it. A page for grown-ups sets bedtimes and minutes per day, and chooses which places each child can open. On the website you can lock that page with a PIN. It'll stop a small child. It won't stop one who has found the browser's developer tools, and at that point you may have a new coworker.

## Keep the whole fort

Press **Keep the whole fort** once and it saves everything, about 20 MB with the music. After that it works in the car, on a plane or anywhere else with no signal.

Everything your child makes stays in that browser on that device. If you clear the browser's data, the fort empties too, so the grown-ups page can save a copy of it all to a file.

You can also run one for the whole house. You need [Node](https://nodejs.org) 22.15 or newer and nothing else.

```sh
git clone https://github.com/nearbycoder/blanket-fort
cd blanket-fort
npm start
```

It prints an address to open on the other tablets and laptops at home. This is the version where kids can send notes to each other and play board games from two screens. Keep it on your home network, because it trusts everyone who can reach it.

## The robot goes first

A level that can't be finished is bad in any game. It's worse when the player is six and thinks it's their fault.

So [a little robot plays them first](https://github.com/nearbycoder/blanket-fort/blob/main/test/levels.test.mjs). It has to sink a ball in every hole of Pillow Golf and get to the end of every level of Sock Jump. Sock Jump also makes surprise levels by joining chunks together, so the robot tries [every chunk after every other chunk](https://github.com/nearbycoder/blanket-fort/blob/main/test/levels.test.mjs#L32-L34). That's nearly a thousand pairs, and it takes four robots.

The puzzles get checked the other way as well. A marble puzzle has to work when you put the pieces in the right place, [and it has to fail if you do nothing](https://github.com/nearbycoder/blanket-fort/blob/main/test/levels.test.mjs#L45). Nobody wants to be congratulated for that.

## What I haven't tried yet

The website, the whole-house version and the Linux app have been run in Chrome on Linux. The Mac and Windows apps haven't been opened on real machines, and there aren't any app downloads yet. There's a setup script for a Raspberry Pi and a Docker setup too, and neither has been tried. If you try one, tell me how it went.

It was inspired by the small offline internets people have made for their own kids, and it isn't connected to KidNet. For now, [the website](https://blanketfort.online) is the way in. Watch your head.
