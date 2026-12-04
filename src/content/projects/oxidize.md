---
title: "Oxidize"
summary: "A microblogging app in the style of Twitter/X, built with Laravel for Rust and React. It has threads, polls, lists, direct messages and scheduled posts, draws its own share cards in Rust, and gives AI agents 28 tools for reading and posting through an MCP server."
role: "Creator"
createdAt: "2026-12-01T20:38:52Z"
year: "2026"
stack:
  [
    "Rust",
    "Laravel for Rust",
    "React 19",
    "Inertia.js",
    "TypeScript",
    "Tailwind CSS 4",
    "SQLite",
    "PostgreSQL",
    "Laravel Reverb",
    "MCP",
    "Vite+",
  ]
link: "https://rust.yeeet.dev/"
githubLink: "https://github.com/nearbycoder/oxidize"
image: "/images/projects/oxidize.webp"
imageAlt: "Oxidize's home page on a black background. A sidebar lists Home, Explore, Notifications with 11 unread, Messages with 1, Bookmarks, Lists, Scheduled, Profile, and Settings & MCP. Beside it are For you and Following tabs, a What's happening? box set to Everyone can reply, and a pinned post by Ferris Core, @ferris, that starts Welcome to Oxidize! above the top of a pixel-art GIF."
imageCaption: "The home page, signed in as the demo account @ferris. From the repository's README."
featured: false
accent: "orange"
draft: false
---

Oxidize is a small social network. You post short updates, reply, repost, follow people and message them, and an AI agent can do the same for you through an MCP server. The server code is Rust, and the pages are React.

It's built on [Laravel for Rust](https://laravel.com/rust), Laravel's open-source (MIT) web framework, which was in beta when Oxidize was written. The README presents Oxidize as a demonstration of that framework, so it's also a working example for anyone curious about building web apps in Rust.

## What you can do

- **Post.** Write up to 280 characters, or 4,000 for verified accounts, and add a poll and up to four images or GIFs. A thread can hold up to 25 posts.
- **Choose who can reply.** Everyone, people you follow, or only the accounts you mention.
- **Schedule.** Pick a time, and Oxidize publishes the post then.
- **Keep track.** Save bookmarks, and make lists of people, each with its own timeline.
- **Message.** Talk one to one, with images and GIFs. When you start a new message, people who follow you back come first.
- **Read without an account.** The timeline, posts, profiles and public lists are open to everyone.

<div class="project-media-gallery">
  <figure><img src="/images/projects/oxidize-profile.webp" alt="The profile of Ferris Core, @ferris, with a red-to-blue banner and a round FC avatar. The bio starts Building Oxidize on Laravel for Rust. Below are 3 following and 3 followers, a row with 0 views, 3 likes, 1 repost and 0% engagement, and tabs for Posts, Replies, Media and Likes." width="1194" height="1102" loading="lazy" /><figcaption>The demo account's profile.</figcaption></figure>
  <figure><img src="/images/projects/oxidize-message-search.webp" alt="A New direct message window on a phone, with a search field and filters for All, Following, Mutual and Followers, each showing 3. Below, Ada Systems, Nova Pixel and Taylor Rustwell are each marked Mutual." width="780" height="844" loading="lazy" /><figcaption>Choosing who to message on a phone, with the other demo accounts.</figcaption></figure>
</div>

## How the For you feed is sorted

The home page has two feeds. **Following** is newest first. **For you** takes the newest posts from everyone, 75 of them for the first page of 25, and gives each one a score:

- A like is worth 2 points, a bookmark 2.5, a reply 3, a quote 3.5 and a repost 4.
- Your own posts, and posts by people you follow, count 2.2 times as much.
- The score drops as a post gets older.

Replies are left out, and so are posts by anyone you've blocked or muted, or who has blocked you, unless someone else reposts or quotes them.

<figure>
  <picture><source srcset="/images/projects/oxidize-ranking-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/oxidize-ranking.webp" alt="Lines 67 to 89 of oxidize/src/actions/feeds.rs. For each post, the code adds up likes times 2, reposts times 4, replies times 3, quotes times 3.5 and bookmarks times 2.5, plus 1. It multiplies that by 2.2 if you follow the author or wrote the post, divides it by the age in hours plus 2, raised to the power 1.35, and then sorts the posts by score." width="1440" height="851" loading="lazy" /></picture>
  <figcaption>The scoring code, from <code>src/actions/feeds.rs</code>. Every post starts with one point.</figcaption>
</figure>

## An MCP server with 28 tools

MCP, the Model Context Protocol, lets AI agents use other software through a list of tools. Oxidize has 28 of them, for things like reading a timeline, writing a thread, voting in a poll or sending a message. Posting, liking, voting, following and messaging use the same Rust functions as the web app.

An agent connects over HTTP with a personal token you create in the settings, or on the same computer with `laravel mcp:serve`. The settings page has the setup text for both, and a playground where you can run any tool by hand.

<figure>
  <img src="/images/projects/oxidize-mcp.webp" alt="Part of the settings page. Two boxes hold setup text to copy: Remote HTTP MCP, with a localhost address and the placeholder token ox_YOUR_TOKEN_HERE, and Local Stdio MCP, which runs laravel mcp:serve --user ferris. Below, Live MCP Tool Playground says Test any of the 28 Oxidize MCP tools live over JSON-RPC 2.0, with buttons from get_me to list_notifications, a Run MCP Tool button and a box for the response." width="1440" height="925" loading="lazy" />
  <figcaption>Setup text for an agent, and the tool playground below it.</figcaption>
</figure>

## Share cards drawn in Rust

When someone shares a link to a post, profile, hashtag or public list, the preview picture comes from Oxidize too. The server draws each card in Rust, pixel by pixel, without a browser.

A post's card has the author, the text with its hashtags and mentions in blue, and the counts. There's also room for a picture, a poll's results or a quoted post. If the author marked the picture as sensitive, a label takes its place.

<figure>
  <img src="/images/projects/oxidize-post-card.webp" alt="A dark card for a post by Ferris Core, @ferris, dated 2026-12-01. The text starts Welcome to Oxidize! Built end-to-end with #LaravelRust, with hashtags and mentions in blue, next to a pixel-art picture that reads SHIP IT! Along the bottom are 1 reply, 2 reposts, 3 likes, 0 views and the address rust.yeeet.dev/posts/1." width="1200" height="630" loading="lazy" />
  <figcaption>The card for the pinned post on the home page.</figcaption>
</figure>

## What the framework does

Laravel for Rust handles routing, database models, queues, scheduled tasks and file storage, and uses [Inertia](https://inertiajs.com/) to pass data from Rust to the React pages. The feeds, the MCP server, the share cards and the pages themselves are Oxidize's own: about 9,400 lines of Rust in `src/` and 6,000 lines of TypeScript.

Four more of the framework's features have specific jobs:

- **Durable workflows** publish scheduled posts. Each one sleeps until the chosen time, and the framework saves its progress, so it carries on after a restart.
- **Reverb**, the WebSocket server, tells the home page about new posts and keeps open conversations up to date. It's off by default.
- **Search** matches text in the database by default, and can use Meilisearch, Typesense or Turbopuffer instead.
- **Social sign-in** supports Google, GitHub and Microsoft, and Oxidize adds Discord.

## How it was made

All nine commits are dated December 1, 2026. The first holds a README and an icon, and the second adds the whole app, which started from Laravel's official starter project. The other seven fixed deployment and uploads, polished the phone layout, added message search, the logo and the share cards, and updated the README.

## Try it

Look around the [live demo](https://rust.yeeet.dev/) without an account, or run your own copy. You need Rust 1.99.1, Node.js (22.18+, 24.11+ or 26+) and the [Laravel CLI](https://laravel.com/rust/docs/installation), which is available for macOS, Linux and Windows.

```bash
git clone https://github.com/nearbycoder/oxidize && cd oxidize
npm install
laravel key:generate
laravel migrate:fresh --seed
laravel dev
```

Then open `http://localhost:8000` and sign in with the demo account from the README. Your data is kept in a SQLite file unless you set up PostgreSQL. The repository also has a Dockerfile and a Compose file for hosting it with Coolify. If you put a copy online, set `SEED_DEMO=false` to leave out the demo accounts.

[Browse the source on GitHub](https://github.com/nearbycoder/oxidize). The creation date shown here is the GitHub repository's UTC creation date. The screenshots and the share card come from the repository's README and show the app with its demo accounts. They were converted to WebP for this page, and the screenshots were cropped. The code excerpt follows this site's light or dark theme.
