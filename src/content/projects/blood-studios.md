---
title: "Blood Studios"
summary: "An animation studio for making short films on your own computer. Give it an idea or a script and you get a cast, a set and a timeline you can still change."
role: "Creator"
createdAt: "2026-12-23T05:49:56Z"
year: "2026"
stack: ["TypeScript", "React", "Blood", "WebAssembly", "WebGL2", "FFmpeg", "Node.js", "Python", "MCP"]
githubLink: "https://github.com/nearbycoder/blood-studios"
featured: false
accent: "rose"
draft: false
image: "/images/projects/blood-studios.webp"
imageAlt: "The Storyboard view of Blood Studios. A cartoon man with white curls and a hatchet stands by an apple tree in a sunny orchard, with scene cards below and an AI Director panel on the right."
imageCaption: "This is Silas. He's got a hatchet and a story."
---

You type "A tiny robot loses its shadow on the Moon. Give it a funny ending." A minute or so later there's a cartoon.

There are plenty of ways to get a video like that now, and what you get is a video. If the robot's waving the wrong hand, you can throw it away and ask again.

**Blood Studios** gives you the whole set instead. The robot has joints. The camera's where you left it. You can go in and move the arm.

## Two ways in

**Storyboard** is the simple view. Write what you want, or paste your own script and it'll keep every word. You get scene cards, a cast and a narrator. Pick a scene and tell it things like "move closer, use warmer light, and make the robot wave."

**Advanced** is for when you want to do it yourself. There's a timeline, joints to pose, layers to draw on, lights, a camera and the sound mix.

<figure>
  <img src="/images/projects/blood-studios-advanced.webp" alt="The Advanced view, with Silas's skeleton drawn over him, a list of objects on the left, controls for his head joint on the right, and a timeline of scenes, poses, camera moves and sound at the bottom." width="1360" height="850" loading="lazy" />
  <figcaption>He's 24 joints and a mustache.</figcaption>
</figure>

It does flat films too. **Night Mail** is one of the two that come with it, about an owl with one last letter to deliver.

<div class="project-media-gallery">
  <figure><img src="/images/projects/blood-studios-night-mail.webp" alt="A flat cartoon owl in a red scarf carries a sealed letter over a sleeping town under a crescent moon, in the Storyboard view." width="1360" height="850" loading="lazy" /><figcaption>Nori, on the night shift.</figcaption></figure>
  <figure><img src="/images/projects/blood-studios-sets.webp" alt="The same yellow robot in front of twelve sets: orchard, forest, moon, ocean, city, desert, studio, snow, sunset, space, library and field." width="1140" height="676" loading="lazy" /><figcaption>One robot, twelve vacations.</figcaption></figure>
</div>

When it's done, you export an MP4, or an animated model you can open in Blender.

## The film matches the preview

Export is where these things usually let you down. The preview runs in the browser, the final film is drawn by something else, and an elbow ends up somewhere new.

Here [one small program](https://github.com/nearbycoder/blood-studios/blob/main/engine/lib.blood#L3-L4) works out where every joint is at every moment, and both sides use it. The editor asks it while you drag the timeline. The exporter [loads the same file](https://github.com/nearbycoder/blood-studios/blob/main/server/offline.ts#L10-L25), and the same drawing code, with no browser at all. So your tab stays free while the film renders.

It's also quick. On a laptop-class AMD chip with built-in graphics, going from a sentence to a finished 90-second film [took about 37 seconds](https://github.com/nearbycoder/blood-studios/blob/main/docs/performance.md), and most of that was spent writing the script. That was one prompt, run three times, so your robot may vary.

## Your computer does the work

The writing and the voices are optional. If you want them, a setup step downloads about 2.6 GB of models and they run on your machine. Without them you can still edit the samples, use your own script and make films with captions and music.

It also has 16 tools for coding agents, so yours can make a film while you do something else.

## Making one

There's no website for this one. You [run it from the source](https://github.com/nearbycoder/blood-studios#run-the-studio), on Linux with a 64-bit Intel or AMD chip, with Node and FFmpeg installed.

If you ask for something it's never seen, you may get a brave attempt made of basic shapes. The optional voices come with their own terms, so read those before you sell a film.

The joints are worked out in [Blood](https://blood-lang.org/), somebody else's programming language. Nobody in the films is harmed. The apple tree isn't so lucky.
