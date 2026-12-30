---
title: "bloodhog"
summary: "Self-hosted analytics for all your sites. See which one had a busy Tuesday, where the visitors came from and how many of them signed up."
role: "Creator"
createdAt: "2026-12-30T12:29:42Z"
year: "2026"
stack: ["Blood", "SQLite", "WebAssembly", "JavaScript", "Docker", "MCP"]
link: "https://bloodhog.com/"
githubLink: "https://github.com/nearbycoder/bloodhog"
featured: false
accent: "red"
draft: false
image: "/images/projects/bloodhog.webp"
imageAlt: "The bloodhog overview lists six sites and graphs their combined daily visitors. The red line jumps just after December 20, well above the gray line for the previous four weeks."
imageCaption: "Six made-up sites in the real dashboard. Something happened on Tuesday."
---

If you read about [Aura Pulse](/games/aura-pulse/) and hit **Play in your browser**, I can count the click. Whether you caught the first four lights is your business.

**bloodhog** is the counter on this blog. It [counts the click](https://github.com/nearbycoder/bloodhog/blob/93a634832ea7eb60aa5bae0da44aa9e0a84359ca/docs/install.md#count-who-goes-on-to-a-page-or-an-app) on the page with the link, so I can [leave the counter out of the game](https://github.com/nearbycoder/blog/blob/fe162b5998e8f91453c4c0c82937dd37f377d7dc/src/layouts/BaseLayout.astro#L36-L37).

You choose a goal for each site. For a ferry timetable it's a click on **Book**. For a shop it's a sale. One copy of bloodhog keeps all the sites in one SQLite file and can put up to eight of them on the same chart.

## What happened on Tuesday?

The red line at the top adds up visitors across six sites. Which one had the big day? Open **Compare** and pick the five busiest.

<figure>
  <picture><source srcset="/images/projects/bloodhog-compare-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/bloodhog-compare.webp" alt="The teal line for Fieldnotes jumps to 1,249 visitors on December 22. Ferry Times, Paper Lantern, Harbor Shop and Quiz Evening stay close to their usual numbers." width="2360" height="2686" loading="lazy" /></picture>
  <figcaption>Fieldnotes had 402 visitors on Monday, 1,249 on Tuesday and 807 on Wednesday.</figcaption>
</figure>

I ran bloodhog locally with the [sample traffic](https://github.com/nearbycoder/bloodhog/blob/93a634832ea7eb60aa5bae0da44aa9e0a84359ca/tests/ui/sample.mjs#L137-L150) behind these pictures. On Tuesday alone, 793 people came from Hacker News. All 793 landed on [a post about plain text](https://github.com/nearbycoder/bloodhog/blob/93a634832ea7eb60aa5bae0da44aa9e0a84359ca/tests/ui/sample.mjs#L110-L115). Twenty of them signed up.

## Who signed up?

On the Fieldnotes page, pick `@signup` under **Goals** and **Source** under **Where they come from**. Here's what that looks like for the whole 28 days.

<figure>
  <picture><source srcset="/images/projects/bloodhog-sources-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/bloodhog-sources.webp" alt="Fieldnotes lists visitors and sign-ups by source. Hacker News has 44 sign-ups from 1,675 visitors, or 2.6%. GitHub has 52 from 1,038, or 5%." width="1120" height="720" loading="lazy" /></picture>
  <figcaption>The bars show visitors. Read one column farther over for sign-ups.</figcaption>
</figure>

GitHub sent 637 fewer visitors than Hacker News and **eight more sign-ups**. I'd have missed that one looking at the graph.

Here's the same question in a terminal.

```sh
bloodhog query web --sites fieldnotes \
  --by referrer --events @signup --from 28d
```

The [answer](https://github.com/nearbycoder/bloodhog/blob/93a634832ea7eb60aa5bae0da44aa9e0a84359ca/README.md#L84-L95) comes with a small warning about adding up the rows. Fieldnotes is [set up to remember visitors across days](https://github.com/nearbycoder/bloodhog/blob/93a634832ea7eb60aa5bae0da44aa9e0a84359ca/tests/ui/sample.mjs#L164-L170). Come from GitHub on Monday and Hacker News on Tuesday and you'll be in both rows. You count once in the total.

## Run your own

bloodhog is written in Blood and released under the [MIT license](https://github.com/nearbycoder/bloodhog/blob/93a634832ea7eb60aa5bae0da44aa9e0a84359ca/LICENSE). Whether you use the dashboard, run that command, call the REST API or ask a coding agent through MCP, [the same code does the counting](https://github.com/nearbycoder/bloodhog/blob/93a634832ea7eb60aa5bae0da44aa9e0a84359ca/docs/DESIGN.md#L7-L12).

[Start it with Docker](https://bloodhog.com/#install) and add the script it gives you to your site. If all you want to know is which pages people open, [choose `views`](https://github.com/nearbycoder/bloodhog/blob/93a634832ea7eb60aa5bae0da44aa9e0a84359ca/docs/install.md#who-is-counted-four-modes). It counts page views and where they came from without giving anybody an ID.
