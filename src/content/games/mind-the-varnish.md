---
title: "Mind the Varnish"
summary: "You work nights in a gallery where all the paintings have gone brown, and you've got one cotton swab. Clean somebody's face and they climb out to help. Some of them have been waiting quite a while and they'd like you to know that."
role: "Creator"
genre: "Incremental cleaning"
platforms: ["Web"]
engine: "Blood and Three.js"
createdAt: "2026-12-28T03:58:33Z"
year: "2026"
stack: ["Blood", "WebAssembly", "Three.js", "WebGL2", "JavaScript", "Web Audio API", "Gamepad API", "GitHub Pages"]
link: "https://nearbycoder.github.io/mind-the-varnish/play/"
website: "https://nearbycoder.github.io/mind-the-varnish/"
githubLink: "https://github.com/nearbycoder/mind-the-varnish"
featured: false
accent: "violet"
draft: false
image: "/images/games/mind-the-varnish.webp"
imageAlt: "A duchess leans right out of her gold picture frame with both hands held out, looking down her nose at you. She has tall white hair with a pink feather and a small sailing ship in it, a lot of pearls and a pink silk dress. The park behind her is still brown in places."
imageCaption: "The Dowager Duchess has some feedback."
demoVideos:
  - src: "/videos/games/mind-the-varnish-trailer.mp4"
    title: "One swab and an awful lot of brown"
    caption: "A 74-second film with a narrator and English captions. It gives a bit of the story away near the end, but it doesn't show the ending."
    captions: "/captions/mind-the-varnish.vtt"
    poster: "/images/games/mind-the-varnish-poster.webp"
    original: "https://nearbycoder.github.io/mind-the-varnish/media/trailer-1080.mp4"
listen:
  src: "/audio/games/mind-the-varnish-4f66940d17.mp3"
  caption: "The Dowager Duchess, as soon as you've washed her face."
  transcript: "At last. Two hundred years behind other people's cigars. Don't gawp, child. There is a whole wall of us."
---

Every painting in the Halloway Collection has gone brown. It's two hundred years of soot and other people's cigars. You work nights, you've got one cotton swab, and [you can start with the big one](https://nearbycoder.github.io/mind-the-varnish/play/).

<figure>
  <img src="/images/games/mind-the-varnish-first.webp" alt="A dark gallery with purple wallpaper and candle lamps. A gloved hand holds a long cotton swab up to a very brown portrait of a duchess. The words over it say: Mind the Varnish. They've been waiting two hundred years for a wipe. Hold the button and draw." width="1600" height="900" loading="lazy" />
  <figcaption>She's under there somewhere.</figcaption>
</figure>

Hold the button and draw on her. The brown comes off, you get paid for it, and you spend it on a better swab. That's the job.

## Mind which way you wipe

There's a right way to do it, though. Somebody painted these with a brush, and [the dirt comes off best if you follow the brushwork](https://github.com/nearbycoder/mind-the-varnish/blob/7a24dd5/src/surface.blood#L217). Go straight across it and you'll lift less than a third as much.

The swab fills up as well. Flick it and it turns to a clean side. If you don't, [you're down to eight per cent](https://github.com/nearbycoder/mind-the-varnish/blob/7a24dd5/src/swab.blood#L97-L98) and mostly you're just moving it about.

Here's the same seaside three times, with 40 seconds of wiping each.

<div class="project-media-gallery">
  <figure>
    <img src="/images/games/mind-the-varnish-along.webp" alt="A framed seascape that's mostly clean, with blue sky, pink clouds and a small boat showing. Brown patches are left around the edges, and there's a brown shape like a standing person on the left." width="720" height="420" loading="lazy" />
    <figcaption>Along the brushwork, flicking when it's full: 73% clean.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/mind-the-varnish-across.webp" alt="The same seascape, still brown and orange nearly all over, with some paler streaks running up and down through the sky." width="720" height="420" loading="lazy" />
    <figcaption>Across it, flicking when it's full: 37%.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/mind-the-varnish-noroll.webp" alt="The same seascape, very dark and brown, with only the brightest bits of cloud starting to show." width="720" height="420" loading="lazy" />
    <figcaption>Along it, never flicking: 14%.</figcaption>
  </figure>
</div>

A script held the swab, so it went at the same speed every time and always used the right bottle. The helpers were told to have a rest first. Most of the brushwork in that one goes sideways, because it's the sea.

That smudge on the left isn't a bit that got missed. Somebody's been painted out of every picture in this house, and you'll want to know why.

## They get out

Get a face [about four fifths clean](https://github.com/nearbycoder/mind-the-varnish/blob/7a24dd5/src/night.blood#L485-L488) and its owner climbs down off the wall to help. The painting carries on without them.

<figure>
  <img src="/images/games/mind-the-varnish-away.webp" alt="The same portrait half cleaned, but now it only shows a garden and a stone railing with nobody in it. The duchess is sitting on the floor of the gallery beside it with one hand out. A caption says: Mr Pell, night porter. Ah. They do that. Nobody minds, if you don't." width="1600" height="900" loading="lazy" />
  <figcaption>She's gone out.</figcaption>
</figure>

The duchess points at the bit you should be doing. The lobster polishes the frame. There's a whole regiment that marches across the picture with tiny swabs, and there's a cat, who helps in the way that cats do. Some of them get on and some of them really don't, so think about who you sit next to who.

They bring their instruments too. At first the music's a harpsichord with a bit of bass under it. Then [everybody you wake up takes a chair in the band](https://github.com/nearbycoder/mind-the-varnish/blob/7a24dd5/client/score.js#L25-L26). The duchess is the cello and the lobster's the bassoon. It isn't a recording that gets louder. It's written out as notes and the game plays it live.

Landscapes haven't got anybody in them, so when you finish one you get a window instead, and it lights up the room.

## Don't mix those

It isn't all one kind of brown. Every picture's a grid of up to 512 by 512 little squares, and [each one remembers its own soot, nicotine, varnish and old paint](https://github.com/nearbycoder/mind-the-varnish/blob/7a24dd5/src/surface.blood#L3-L5). Spit does the soot. The rest need bottles, and [the wrong bottle hardly does anything](https://github.com/nearbycoder/mind-the-varnish/blob/7a24dd5/src/canvases.blood#L103-L109).

Then you get a mixing glass and all the advice goes out of the window.

<figure>
  <img src="/images/games/mind-the-varnish-mix.webp" alt="A picture of a room has turned completely green and is fizzing all over with bright specks. The duchess sits on one side of it and a cheerful maid in a yellow top reaches up with her own swab on the other. A lobster in a pointed hat is climbing along the top of the frame." width="1600" height="900" loading="lazy" />
  <figcaption>There's a cat under there. It's fine.</figcaption>
</figure>

Fizz stays where you put it and pops. Weep runs down the picture. [Smoulder feeds on dirt](https://github.com/nearbycoder/mind-the-varnish/blob/7a24dd5/src/surface.blood#L366-L370), so the worse the painting is the better it goes.

There are 92 upgrades and plenty of them rule each other out. You don't have to get it right, because at midnight everything on the trolley goes back for what you paid and you can try something else.

## Now pull

Some of the paint shouldn't be there at all. Swing the lamp round until the light skims across it and you'll find an edge. Get hold of that and pull.

<figure>
  <img src="/images/games/mind-the-varnish-peel.webp" alt="A long curl of pale old paint is being pulled off a bright winter scene of people skating on a frozen river. Behind it a windmill is still partly covered. The duchess sits at one side with a hand out." width="1600" height="900" loading="lazy" />
  <figcaption>Don't talk to me while I'm doing this.</figcaption>
</figure>

Go too fast and [it tears](https://github.com/nearbycoder/mind-the-varnish/blob/7a24dd5/src/peel.blood#L132-L139). You can always pick it up again from there, but one long pull pays up to three and a half times as much. If that sounds like a horrible way to spend an evening, there's a setting for films that never tear.

By the later rooms everybody's in, and it's a bit of a squash.

<figure>
  <img src="/images/games/mind-the-varnish-crew.webp" alt="A stormy painting of a lighthouse, half cleaned, with a crowd working on it. Rows of tiny soldiers march across the sky, a grey cat bats at a gold star from the top, a lobster hangs off the frame, and the duchess and an old astronomer in a starry dressing gown sit on either side." width="1600" height="900" loading="lazy" />
  <figcaption>Many hands, two of them claws.</figcaption>
</figure>

There are 19 pictures and there's an ending. Scripts that play it take between an hour and three quarters and three hours. No person's timed it yet.

## The one who never put an apron on

One of those scripts is a bit forgetful. It leaves its money lying about and it doesn't notice things, which is a very good thing to have in a test.

On later nights you can wear one of three aprons, and it's the biggest choice in the game. The forgetful one never saw them. They were in the shop, down a bit. So it scrubbed away at the late pictures for [up to half an hour each](https://github.com/nearbycoder/mind-the-varnish/commit/b3aed5f), mostly under a sign saying 0% clean, and it took more than five hours to get to the end.

Now the game just [asks you which apron you'd like](https://github.com/nearbycoder/mind-the-varnish/blob/7a24dd5/client/main.js#L77-L81) at the start of the night. The dirt also loosens a little if you've fallen a long way behind. The forgetful one still doesn't wear an apron, but it's home in three hours.

## Lend a hand

With a mouse you hold the button and draw, then flick, right click or use the wheel to turn the swab. On a touchscreen it's one finger, and a flick or a tap with a second one. On a keyboard hold **Space** and move with **W A S D** or the arrows, with **R** to turn the swab and **T** for the trolley. On a controller it's **A** and the left stick, then **X** and **Y**.

In the menu you can wipe without holding anything, have the swab turn itself, cut down the motion and the flashes, and make the letters bigger.

Touch and controllers have only been tested with simulated ones so far. If yours does something odd, [tell me](https://github.com/nearbycoder/mind-the-varnish/issues).

Mind the Varnish was built with Claude Code, and it's the seventh of eight games in a set called Idle Hands. The others are [Sweet Tether](/games/sweet-tether/), [Every Color Overboard](/games/every-color-overboard/), [Open Late](/games/open-late/), [No Stuffing Left Behind](/games/no-stuffing-left-behind/), [Hurry Hard](/games/hurry-hard/), [Short Wick, Long Night](/games/short-wick-long-night/) and [One Small Notch](/games/one-small-notch/). [Blood](https://blood-lang.org/) keeps track of all the dirt in WebAssembly. [Three.js](https://threejs.org/) hangs the pictures.

OpenAI's image tools made the paintings, the people in them and the wallpaper. None of them copies a real painting, a living artist's style or a real person. OpenAI's sound tools made the voices and most of the effects, and nobody's voice was cloned. The band plays samples from the [MuseScore General](https://ftp.osuosl.org/pub/musescore/soundfont/MuseScore_General/) soundfont by S. Christian Collins. The lettering is [IM Fell English](https://fonts.google.com/specimen/IM+Fell+English) by Igino Marini and [Alegreya Sans](https://www.huertatipografica.com/en/fonts/alegreya-sans-ht) by Juan Pablo del Peral.

[Mind the Varnish by nearbycoder](https://github.com/nearbycoder/mind-the-varnish) has MIT-licensed code. Its pictures, voices, sound, music and film are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The stills, poster and trailer are cropped, resized or compressed for this page. There's a [trailer transcript](https://nearbycoder.github.io/mind-the-varnish/media/transcript.txt).
