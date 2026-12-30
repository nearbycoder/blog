---
title: "Down by Friday"
summary: "You're the daughter in Halloran & Daughter, Demolition. Mr Bickerstaff wants the shed down by Friday. Mind the bench. He has his tea on it."
role: "Creator"
genre: "Physics demolition"
platforms: ["Web", "Windows", "macOS", "Linux", "Android"]
engine: "Unity 7"
createdAt: "2026-12-29T17:12:53Z"
year: "2026"
stack: ["Unity", "C#", "Bloodshot", "Universal Render Pipeline", "WebGL", "Python", "GitHub Pages"]
link: "https://nearbycoder.github.io/down-by-friday/play/"
download: "https://github.com/nearbycoder/down-by-friday/releases/tag/v1.0.2"
series: "numbers-go-up"
website: "https://nearbycoder.github.io/down-by-friday/"
githubLink: "https://github.com/nearbycoder/down-by-friday"
featured: false
accent: "amber"
draft: false
image: "/images/games/down-by-friday.webp"
imageAlt: "A yellow crawler crane beside a row of houses sliced open to show the rooms. A great cloud of brick dust hangs where a house used to be. The whole street is reflected in the wet ground."
imageCaption: "A gap in Tanner's Row."
demoVideos:
  - src: "/videos/games/down-by-friday-trailer.mp4"
    title: "One crane and a very heavy ball"
    caption: "The 35-second trailer. Music, creaking, quite a lot of crashing and English captions. It stops short of the last job."
    captions: "/captions/down-by-friday.vtt"
    poster: "/images/games/down-by-friday-poster.webp"
    original: "https://nearbycoder.github.io/down-by-friday/media/trailer.mp4"
---

The shed on Plot 9 has leaned since the Jubilee. Mr Bickerstaff wants it gone. The bench beside it is another matter. That's where he has his tea.

[Move the crane to the left](https://nearbycoder.github.io/down-by-friday/play/). The ball comes after it. Just as the ball catches up, go the other way.

<figure>
  <img src="/images/games/down-by-friday-shed.webp" alt="A yellow crane marked Halloran stands on the allotments beside a timber shed. There are cottages and green fields behind the fence." width="1600" height="900" loading="lazy" />
  <figcaption>Plot 9, Nether Wallop Lane. One shed, one bench.</figcaption>
</figure>

When you've done the job [he writes to you](https://github.com/nearbycoder/down-by-friday/blob/c98923d210/game/Assets/Rules/Jobs.cs#L31-L40). It turns out you can see the church from there.

## Then wait

Look upstairs in the houses on Tanner's Row. There's wallpaper and furniture, and somebody's gone to the trouble of getting a piano up there. All that weight has to come down through something.

<figure>
  <img src="/images/games/down-by-friday-row.webp" alt="Several terraced houses seen in cross-section, their lamps on. A black wrecking ball hangs to the left of the row. The rooms are reflected in the rain." width="1600" height="900" loading="lazy" />
  <figcaption>All those little rooms are holding each other up.</figcaption>
</figure>

When you take a wall out the weight moves onto whatever's left. A joint can take a bit too much for a little while. The more it's carrying, [the faster that grace period runs out](https://github.com/nearbycoder/down-by-friday/blob/c98923d210/game/Assets/Sim/Site.Structure.cs#L400-L414). If the load shifts off it again it can recover.

That creak you hear comes from the joint in the most trouble. Give it a moment. You might get the whole top floor for the price of the ground one.

<figure>
  <img src="/images/games/down-by-friday-pier.webp" alt="A wrecking ball and a chunk of masonry swing high above a seaside building. White cliffs, a pier and a painted roundabout are visible behind the crane." width="1600" height="900" loading="lazy" />
  <figcaption>Lovely sea view. Several more rooms have it now.</figcaption>
</figure>

You're paid by the tonne. Back in the yard you can spend the money on a heavier ball, or [replace it with a piano](https://github.com/nearbycoder/down-by-friday/blob/c98923d210/game/Assets/Rules/Upgrades.cs#L38-L39). It plays a chord when it hits. There's a chapel bell too. You have to choose.

## What if it's still up on Friday?

You miss out on the bonus for finishing on time. The wall stays as you left it. Then [something happens over the weekend](https://github.com/nearbycoder/down-by-friday/blob/c98923d210/game/Assets/Rules/GameRules.cs#L162-L173).

The council might send sweepers. The hire shop might send a ball a size bigger than you paid for. Barbara, the goose who fetches loose bits of building, might bring a friend.

<figure>
  <img src="/images/games/down-by-friday-city.webp" alt="A tall narrow building in front of a pink city skyline. Three wrecking balls hang at different heights beside the lit rooms. A neon sign reads Palace." width="1600" height="900" loading="lazy" />
  <figcaption>It's getting on for Thursday.</figcaption>
</figure>

You can also buy [a Saturday permit](https://github.com/nearbycoder/down-by-friday/blob/c98923d210/game/Assets/Rules/Upgrades.cs#L99-L101). Under the terms of the permit, Saturday counts as Friday.

## Your first shift

Move the mouse, drag a finger, use the left stick or press **A** and **D**. When you buy the winch you can move up and down too. Pause to see what else is fitted. There are twenty-five buildings in five towns, and the game saves between visits.

[Play online](https://nearbycoder.github.io/down-by-friday/play/) or [download it](https://github.com/nearbycoder/down-by-friday/releases/tag/v1.0.2) for Windows, Mac, Linux or Android.

[Down by Friday by Josh Hamilton](https://github.com/nearbycoder/down-by-friday) was built with Claude in Unity 7. The buildings stand up, more or less, in [plain C#](https://github.com/nearbycoder/down-by-friday/blob/c98923d210/game/Assets/Sim/Site.Structure.cs). [Bloodshot](https://github.com/anomalyco/bloodshot) built the models and Python made the sounds. These are the [game's own pictures and trailer](https://github.com/nearbycoder/down-by-friday/blob/c98923d210/CREDITS.md), resized and compressed with captions added. The game is under the MIT licence.
