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
image: "/images/games/stylist-vr-amina-after.webp"
imageAlt: "A salon client with long auburn waves that fade to peach at the tips and a pearl band in her hair, sitting in front of brass lights and shelves of bottles and towels."
imageCaption: "Amina, after. The pearls were her idea."
demoVideos:
  - src: "/videos/games/stylist-vr-velour-2.mp4"
    title: "Welcome to Velour"
    caption: "Forty-four seconds in the chair, filmed with the game's own hair. Odette talks, and so do the clients. English captions."
    captions: "/captions/stylist-vr-2.vtt"
    poster: "/images/games/stylist-vr-violet.webp"
    original: "https://nearbycoder.github.io/stylist-vr/"
listen:
  src: "/audio/games/velour-hair-studio-1aab4ca8c8.mp3"
  caption: "A request for copper waves, some combing, two snips and the walk to the mirror. The song on the radio is called Apricot Hour."
  transcript: "Copper and soft waves. Let's brush out the tangles first. The brush glides right through now. Ready for a look?"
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

Then you finish up. On a screen the chair takes a spin, and you get a before and after with what the client thought of it. In a headset you ring a bell and the lights go down. The client looks in the mirror and tells you. If they like it, there's a tip in the dish.

<div class="project-media-gallery">
  <figure><img src="/images/games/stylist-vr-amina-before.webp" alt="A client with long, textured black hair and gold hoop earrings in a dark cape." width="1280" height="720" loading="lazy" /><figcaption>Amina, before.</figcaption></figure>
  <figure><img src="/images/games/stylist-vr-amina-brush.webp" alt="The same client with one side of her hair dyed red and the other still black. A hand holds a tint brush to the red side." width="1280" height="720" loading="lazy" /><figcaption>Halfway. A bad time to change your mind.</figcaption></figure>
  <figure><img src="/images/games/stylist-vr-amina-mirror.webp" alt="The client seen in the salon mirror from behind the chair, with finished auburn waves and a pearl band." width="1280" height="720" loading="lazy" /><figcaption>The bit where you find out.</figcaption></figure>
</div>

Most people know exactly what they want. Some only tell you a mood, and you have to work out what that looks like as hair. Between appointments there's a radio with four stations, and Odette works at the next chair, so somebody in the room knows what they're doing.

There are ten modes. In Career you build a business from one chair to three locations. Hair Emergency is what it sounds like. Bridal Studio gives you a wedding party of three, and you have to get all of them right. The ASMR one is just for the sounds.

## Hair doesn't stretch

Every head has 384 guide hairs on it, and a beard has up to 136 more. Each one is a chain of 17 points, and the strands you see are drawn around them.

The fiddly part is [picking some up](https://github.com/nearbycoder/stylist-vr/blob/065a147/game/grip.blood#L38-L68). In a game, if you grab a rope in the middle and pull, it tends to go long and thin like chewing gum. Hair that did that would look horrible.

So when your fingers close, each chain gets settled from both ends. First it works from your hand back toward the scalp, and then from the scalp out to the tip, making sure every link is still the length it should be. It goes back and forth three times. Pull too far and the hair rolls around the head instead of stretching. Below your fingers it just swings.

That matters most in a headset, where one hand holds a section out and the other one cuts it. You can do that sitting down, for the whole appointment.

<div class="project-media-gallery">
  <figure><img src="/images/games/stylist-vr-hands-lock.webp" alt="The view through an emulated headset. A hand in a burgundy sleeve lifts a long lock of the client's brown hair away from her head. A sign reads Lift a lock with your free hand." width="1280" height="720" loading="lazy" /><figcaption>Same length as before.</figcaption></figure>
  <figure><img src="/images/games/stylist-vr-hands-copper.webp" alt="A wooden palette of hair colors is held up in front of the client, whose hair is now copper. Her request card is on the left and a tray with scissors, a comb, a brush and a dryer is on the right." width="1280" height="720" loading="lazy" /><figcaption>Copper, off a palette, like a painting.</figcaption></figure>
</div>

## Book in

[Play it in your browser](https://nearbycoder.github.io/stylist-vr/play.html) on a computer or a phone. You need WebGL 2. Your salon is saved on your own device, and you can export a copy.

For Quest 3 and Android XR, open the same page in the headset and choose **Enter the salon**. The tools are real things on a tray, you can use one in each hand, and somebody called Odette talks you through your first client. That side's been tested with emulated controllers and hands, and not yet on a real headset, so I can't promise how it feels.

The recorded sounds, the voices and the songs on the radio were made with AI tools. Music, voices and effects have their own volumes, and the front desk is captioned.

It's written in [Blood](https://blood-lang.org/) with [Blood XR](/projects/blood-xr). All 28 clients are fictional. They're very patient.
