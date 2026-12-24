---
title: "Velour Hair Studio"
summary: "Sofia would like copper, with soft waves, and she's trusting you with scissors. A hair salon where every lock hangs, tangles, cuts and burns on its own."
role: "Creator"
genre: "Salon simulation"
platforms: ["Web"]
engine: "Blood XR"
createdAt: "2026-12-24T02:38:10Z"
year: "2026"
stack: ["Blood", "Blood XR", "WebAssembly", "WebGL2", "WebXR", "JavaScript", "GitHub Pages"]
link: "https://nearbycoder.github.io/stylist-vr/play.html"
website: "https://nearbycoder.github.io/stylist-vr/"
githubLink: "https://github.com/nearbycoder/stylist-vr"
featured: false
accent: "fuchsia"
draft: false
image: "/images/games/stylist-vr.webp"
imageAlt: "A salon client with long copper hair in soft waves sits in a dark cape. Behind are brass lights, a round brass sign and a shelf of towels and bottles."
imageCaption: "Copper, soft waves. No refunds."
demoVideos:
  - src: "/videos/games/stylist-vr-velour.mp4"
    title: "Welcome to Velour"
    caption: "Thirty-seven seconds of washing, cutting, coloring and braiding, filmed with the game's own hair. Salon sounds and no talking. English captions describe them."
    captions: "/captions/stylist-vr.vtt"
    poster: "/images/games/stylist-vr-violet.webp"
    original: "https://nearbycoder.github.io/stylist-vr/"
---

Sofia is your first client. She'd like copper, some soft waves, and the tangles out. She doesn't know it's your first day.

**Velour Hair Studio** is a salon where you do the hair yourself, a lock at a time. The repo's called stylist-vr, but you don't need a headset.

## Take a seat

[Open the salon](https://nearbycoder.github.io/stylist-vr/play.html). Drag the brush over her hair to brush it, and drag anywhere else to turn the chair. Pick something from the list of requests and you're handed the right tool.

<div class="project-media-gallery">
  <figure><img src="/images/games/stylist-vr-before.webp" alt="The client before the appointment, with long, straight dark brown hair." width="600" height="720" loading="lazy" /><figcaption>Before.</figcaption></figure>
  <figure><img src="/images/games/stylist-vr-after.webp" alt="The same client afterward, with copper hair curled into loose waves." width="600" height="720" loading="lazy" /><figcaption>After. She tipped.</figcaption></figure>
</div>

If you missed a bit, press **I** and the spots you missed light up gold. If you'd rather not do the whole head, **Apply to all** finishes the job, and nobody will know but you.

You can wash, cut, layer, fade, dye, braid and curl it. There are 24 tools. Leave the iron on too long and it does damage. Cut too much and that's it, it's cut. There's an undo button, which real salons should look into.

<div class="project-media-gallery">
  <figure><img src="/images/games/stylist-vr-bob.webp" alt="A client with a sharp, neck-length blonde bob and a center part." width="1300" height="880" loading="lazy" /><figcaption>The bob.</figcaption></figure>
  <figure><img src="/images/games/stylist-vr-violet.webp" alt="A client turned to the side with long hair that fades from black roots to bright violet." width="1300" height="880" loading="lazy" /><figcaption>The ombré.</figcaption></figure>
</div>
<div class="project-media-gallery">
  <figure><img src="/images/games/stylist-vr-pearls.webp" alt="A client in profile with dark hair gathered into a bun under a band of pearls, and a gold hoop earring." width="1300" height="880" loading="lazy" /><figcaption>The wedding.</figcaption></figure>
  <figure><img src="/images/games/stylist-vr-beard.webp" alt="A client with short gray hair faded at the sides and a trimmed gray beard." width="1300" height="880" loading="lazy" /><figcaption>The silver fox.</figcaption></figure>
</div>

There are ten modes. In Career you build a business from one chair to three locations. Hair Emergency is what it sounds like. Bridal Studio gives you a wedding party of three, and you have to get all of them right. The ASMR one is just for the sounds.

## Hair doesn't stretch

Every head has 384 guide hairs on it, and a beard has up to 136 more. Each one is a chain of 17 points, and the strands you see are drawn around them.

The fiddly part is [picking some up](https://github.com/nearbycoder/stylist-vr/blob/main/game/grip.blood#L38-L68). In a game, if you grab a rope in the middle and pull, it tends to go long and thin like chewing gum. Hair that did that would look horrible.

So when your fingers close, each chain gets settled from both ends. First it works from your hand back toward the scalp, and then from the scalp out to the tip, making sure every link is still the length it should be. It goes back and forth three times. Pull too far and the hair rolls around the head instead of stretching. Below your fingers it just swings.

That matters most in a headset, where one hand holds a section out and the other one cuts it. You can do that sitting down, for the whole appointment.

<div class="project-media-gallery">
  <figure><img src="/images/games/stylist-vr-hands-lock.webp" alt="The view through an emulated headset. A hand in a burgundy sleeve lifts a long lock of the client's brown hair away from her head. A sign reads Lift a lock with your free hand." width="1280" height="720" loading="lazy" /><figcaption>Same length as before.</figcaption></figure>
  <figure><img src="/images/games/stylist-vr-hands-copper.webp" alt="A wooden palette of hair colors is held up in front of the client, whose hair is now copper. Her request card is on the left and a tray with scissors, a comb, a brush and a dryer is on the right." width="1280" height="720" loading="lazy" /><figcaption>Copper, off a palette, like a painting.</figcaption></figure>
</div>

## Book in

[Play it in your browser](https://nearbycoder.github.io/stylist-vr/play.html) on a computer or a phone. You need WebGL 2. Your salon is saved on your own device, and you can export a copy.

For Quest 3 and Android XR, open the same page in the headset and choose **Enter the salon**. The tools are real things on a tray, you can use one in each hand, and somebody called Odette talks you through your first client. That side's been tested with emulated controllers and hands, and not yet on a real headset, so I can't promise how it feels.

It's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr). All 28 clients are fictional. They're very patient.
