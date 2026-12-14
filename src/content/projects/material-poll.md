---
title: "Material Poll"
summary: "A 2015 AngularJS polling app. Share a short link, vote in another tab and watch the pie chart change as the votes come in."
role: "Creator"
createdAt: "2015-06-26T02:10:37Z"
year: "2015"
stack: ["AngularJS", "Node.js", "Express", "MongoDB", "Socket.IO", "Mongoose", "Materialize", "Chart.js", "Grunt", "Bower"]
githubLink: "https://github.com/nearbycoder/materialpoll"
featured: false
accent: "blue"
draft: false
image: "/images/projects/material-poll.webp"
imageAlt: "The question “Is this repo awesome?” above three bars and a pie chart. Two votes for yes fill half the circle in pink. No and maybe have one vote each."
imageCaption: "Four votes in the original demo. The result was a qualified yes."
---

I put Material Poll to work inside [my old portfolio](/projects/nearbycoder-tk/). Open the Fun Stuff panel and you could vote without leaving the page. The Open Source Projects panel above it linked to the code.

## Three screens and a short link

The form starts with three empty rows. Fill in the choices and it makes room for another. Two checkboxes let the person asking the question allow multiple answers or limit voting by IP address.

<figure>
  <img src="/images/projects/material-poll-create.webp" alt="The blue poll form with a question field, three possible answers, two unchecked boxes and a coral Create Poll button." width="1366" height="657" loading="lazy" />
  <figcaption>The creation form from the original README.</figcaption>
</figure>

The Express server gives a poll a five-character ID. If the ID were `abc12`, the ballot would live at `/abc12` and the results at `/abc12/v`. AngularJS and UI-Router handle all three screens.

<figure>
  <img src="/images/projects/material-poll-vote.webp" alt="The ballot asks “Is this repo awesome?” with boxes for no, yes and maybe above Submit Vote." width="1365" height="655" loading="lazy" />
  <figcaption>The link people would share went straight to the ballot.</figcaption>
</figure>

## Making the chart move

The [results controller](https://github.com/nearbycoder/materialpoll/blob/master/client/app/scripts/controllers/results.js) gets the initial counts over HTTP. It uses the same set of colors for the answer bars and the slices of a Chart.js pie. Then it listens for a Socket.IO event named `chat` followed by the poll ID.

When a vote comes in, [the server](https://github.com/nearbycoder/materialpoll/blob/master/server/server.js) updates the MongoDB document and broadcasts the poll. The controller adds up the votes again, recalculates the percentages and changes the values of the existing pie slices. You could leave that page up on a projector while people voted on their phones.

The app dates to June and July 2015. The last of its 26 commits added an MIT license in September 2016. These are the three pictures from the [original repository](https://github.com/nearbycoder/materialpoll). The old demo is offline.
