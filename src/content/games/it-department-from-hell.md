---
title: "IT Department From Hell"
summary: "You're the whole IT department. The printer is possessed, the copier's on fire and somebody is calling about a mouse."
role: "Creator"
genre: "Office comedy"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T17:43:27Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebXR", "WebGL2", "JavaScript", "Node.js", "GitHub Pages"]
link: "https://nearbycoder.github.io/it-department-from-hell/play.html"
website: "https://nearbycoder.github.io/it-department-from-hell/"
githubLink: "https://github.com/nearbycoder/it-department-from-hell"
featured: false
accent: "orange"
draft: false
image: "/images/games/it-department-from-hell-overtime.webp"
imageAlt: "A copier burns on an office desk at night while a bald man with a mustache behind the partition holds his head in both hands. A tower of buttons beside it reads Desk, PC, Cables, Rack, Printer."
imageCaption: "Friday, 4:58 p.m."
demoVideos:
  - src: "/videos/games/it-department-from-hell-trailer.mp4"
    title: "A normal day"
    caption: "Thirty-three seconds of tickets, repairs and one fire, filmed in the game. English captions describe the sounds."
    captions: "/captions/it-department-from-hell.vtt"
    poster: "/images/games/it-department-from-hell-shift.webp"
    original: "https://nearbycoder.github.io/it-department-from-hell/media/launch.mp4"
listen:
  src: "/audio/games/it-department-from-hell-e8227b1233.mp3"
  caption: "The phone cuts off the hold music. A cable clicks in, a stamp comes down, and then it's Friday."
  transcript: "New ticket. It worked yesterday. Friday deployment. There goes the weekend."
---

"My wireless mouse isn't plugged in. I threw away the tiny USB thing because it seemed to defeat the point."

**IT Department From Hell** is a game about fixing other people's computers. You work in the basement at Hellcorp. There are 1,402 employees and one of you.

## New ticket

[Clock in](https://nearbycoder.github.io/it-department-from-hell/play.html). A ticket comes in and somebody leans over the partition to tell you about it. You can calm them down, ask them again or be rude, and then you find out what's really wrong. Usually it's a cable. When it's fixed, you stamp the paperwork and send it off.

<figure>
  <img src="/images/games/it-department-from-hell-handset.webp" alt="A gloved hand holds a red telephone receiver over an office desk with an old beige computer. A worker in purple glasses and a headset looks over the partition, and a rubber duck with a propeller floats above. A screen says: I have booked a daily fifteen to review this ticket." width="1280" height="720" loading="lazy" />
  <figcaption>Pam would like this to be a recurring conversation.</figcaption>
</figure>

There are 50 things that can break and 250 stories about how they broke. Somebody spilled a whole margarita into a laptop. Somebody made room for an air fryer by removing an unnecessary black cord. You can fix it properly, or you can do a workaround. For a dead mouse, that's assigning two interns to move the cursor. They disagree about the Y axis.

You're not completely alone. There's a rubber duck called Bill who has a propeller and shows you what to do.

## And another one

While you're doing that, the copier catches fire. There's an extinguisher on the desk. If you leave one problem for too long, it turns into two. If somebody hits Reply All, the envelopes come at you in a flock, and you have to swat them.

<div class="project-media-gallery">
  <figure><img src="/images/games/it-department-from-hell-swarm.webp" alt="White envelopes stamped RE:RE: fly around an old computer as two gloved hands swat at them. A worker holds her head, and a sign overhead reads This is not a drill. Drills cost money." width="1280" height="720" loading="lazy" /><figcaption>Please remove me from this list.</figcaption></figure>
  <figure><img src="/images/games/it-department-from-hell-patch.webp" alt="A patch panel with five colored cables crossing between numbered ports on top and lettered ports below. A gloved hand holds the red plug, and an unimpressed woman with gray hair watches." width="1280" height="720" loading="lazy" /><figcaption>June has a diagram. It's on a napkin.</figcaption></figure>
</div>

There are 15 modes. Career starts in the basement and ends with a job called Chief Executive Officer of Bad Decisions. Friday Deployment gives you four releases, eight minutes and one rollback button. Printer Exorcist is five spirits and one printer. In PC Building Simulator you put a computer together from an empty case, and in ASMR nobody files a ticket at all. You can also share the desk with a friend, if you want to keep them.

## The computers really don't work

The easy way to do this is to give every ticket a secret answer and wait for you to click it. A bit of that is fine. But the PCs here have real parts, and the game adds them up.

Turn one on and it [checks what's in the case](https://github.com/nearbycoder/it-department-from-hell/blob/fa2c85e/game/hardware.blood#L61-L85). Is anything missing? Does the memory fit the board? Are all four cables in? Is the power supply big enough for everything, with a bit to spare? Can the cooler keep up? You can build something new and get it wrong in a way I never planned.

The network goes the same way, [one link at a time](https://github.com/nearbycoder/it-department-from-hell/blob/fa2c85e/game/infrastructure.blood#L92-L107). Power, then the cable, then an address, then names, and so on up to the app everybody's shouting about. If something low down is out, everything above it goes out too. So you start at the bottom and work up, the same as in a real one, and it's DNS about as often.

## Use your hands

In a headset you pick up the phone, push the memory in until it clicks, turn the screws and bring the stamp down. You can also hit the computer. That works sometimes. If you let go of something, it falls.

That's been tested in an emulated headset with controllers and bare hands, and not on a real one. It works with a mouse or a touchscreen too, and that's a perfectly good way to be on hold.

There is hold music. It's called *Your Call Is Important* and it's 41 seconds long. That tune, the dispatcher's voice and the recorded sounds were made with AI tools. You can turn the music, voices and effects down separately, and the dispatcher has captions.

[Play it in your browser](https://nearbycoder.github.io/it-department-from-hell/play.html). The code is [on GitHub](https://github.com/nearbycoder/it-department-from-hell) under the MIT license, and it's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr).

Have you tried turning it off and leaving?
