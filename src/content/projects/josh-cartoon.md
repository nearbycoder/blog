---
title: "Josh Cartoon"
summary: "202 interactive cartoons about what AI did in 2026. They're loud, stupid and fully voice acted, and every one of them has buttons."
role: "Creator"
createdAt: "2026-12-22T08:10:56Z"
year: "2026"
stack: ["TypeScript", "Three.js", "Vite", "Playwright", "Cloudflare R2", "Vercel"]
link: "https://joshcartoon.com"
githubLink: "https://github.com/nearbycoder/joshcartoon"
featured: false
accent: "red"
draft: false
image: "/images/projects/josh-cartoon.webp"
imageAlt: "The Josh Cartoon home page is a snowy-windowed kitchen full of characters. An angry hamster in a Santa hat stands in front, a small robot smiles inside a blender, and a grandmother holds a plate of cookies. The headline reads: We put a chatbot in a blender. It said great question."
imageCaption: "Everything in the kitchen can be clicked. Most of it will complain."
---

I put a chatbot in a blender. He said it was a bold and creative choice.

That's one of the cartoons on [Josh Cartoon](https://joshcartoon.com). There are 201 more. Each one is based on something that was really in the news, nearly all of it from 2026. The headline is right there so you can see which part I made up, with a link when I could give one. It's usually less than you'd hope.

They're not for kids. There's cartoon gore, and the hamster swears.

## Pick a speed

[Start with the blender](https://joshcartoon.com). The robot is called Gippy. Your choices are Stir, Chop, Purée, Liquefy and A.G.I., and he's supportive of all of them. "You're not just blending a chatbot. You're redefining lunch."

<figure>
  <img src="/images/projects/josh-cartoon-blender.webp" alt="Gippy, a small round robot with a teal smile, stands inside a glass blender. Below the picture it says Pick a speed, with buttons for Stir, Chop, Purée, Liquefy and A.G.I." width="1280" height="800" loading="lazy" />
  <figcaption>He's so proud of you.</figcaption>
</figure>

Sometimes you pick from a list. Other times you mash, drag, crank, steer or hold on. Most of what you do makes things worse for someone.

<div class="project-media-gallery">
  <figure><img src="/images/projects/josh-cartoon-microwave.webp" alt="Hank, an orange hamster with thick eyebrows, glares out of a microwave. The prompt says Cook the hamster, above one big green Start button." width="1280" height="800" loading="lazy" /><figcaption>Hank's safe for now. The microwave needs a subscription.</figcaption></figure>
  <figure><img src="/images/projects/josh-cartoon-wedding.webp" alt="Two robots get married in a server room. An orange lump in round glasses stands between them and says: Dearly allocated. We are gathered here on port four forty three." width="1280" height="800" loading="lazy" /><figcaption>You left the agents running over the weekend. They fell in love.</figcaption></figure>
  <figure><img src="/images/projects/josh-cartoon-funeral.webp" alt="A man with large brown hair stands at a podium marked R.I.P. next to a coffin. Two mourners, a dog and a dark crowd look on. The choices are The movie deal, The dog and The water, under Say a few words." width="1280" height="800" loading="lazy" /><figcaption>A funeral for a video app. Say a few words.</figcaption></figure>
</div>

The kitchen on the front page has buttons too. There are 72 easter eggs in the place, and one very old guest you have to earn.

## No video files

A cartoon here isn't a video. It's a function that tells the actors what to do, and your browser draws it as it goes.

```ts
await t.say('d1');
const c = await t.pick(['Good boy', 'Bad bot'], 'It’s looking up at you.');
g.mood(c ? 'sad' : 'happy');
t.gib(g);
await t.end('He’s an outdoor bot now.');
```

The actor says a line and the show waits for you to pick. Then somebody's mood changes and somebody explodes. The camera cuts to whoever's talking by itself, and the outlines and flat shadows are drawn on top so it looks inked.

The voices are recorded, about 2,750 lines of them. I wrote a description for each character and the voice was made from that, so nobody real was copied.

## Watching 202 cartoons, three times

If a cartoon gets stuck on your second choice, I might never find out. I'd have picked the first one.

So [a script watches everything](https://github.com/nearbycoder/joshcartoon/blob/main/tools/check.mjs). It opens Chrome with no window and plays each cartoon to the end three times, making different choices each time. [It skips the waiting](https://github.com/nearbycoder/joshcartoon/blob/main/src/lab.ts), so it doesn't have to sit through the speeches. If a cartoon throws an error or never reaches its ending, that one fails.

There's one more check. This is a parody and the people in it are made up, so I don't name any real AI lab, model or chatbot. That's easy to get wrong across 202 scripts. [Another script](https://github.com/nearbycoder/joshcartoon/blob/main/tools/names.mjs) reads the source looking for real names, and the site won't build if it finds one.

## He did it first

This is my thank-you note to the Flash cartoons of 1999, and to *Joe Cartoon*, who put a frog in a blender long before I got there. Josh Cartoon has no connection to it.

[Turn your sound on](https://joshcartoon.com). Maybe not at work.
