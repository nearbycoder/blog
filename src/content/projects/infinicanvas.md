---
title: "InfiniCanvas"
summary: "A shared whiteboard for people and their AI agents. It adds accounts, private boards, live editing, comments and saved versions to the Excalidraw editor, plus an MCP server that lets an agent draw on the same boards."
role: "Creator"
createdAt: "2026-12-01T18:01:24Z"
year: "2026"
stack:
  [
    "TypeScript",
    "Excalidraw",
    "React",
    "Cloudflare Workers",
    "Durable Objects",
    "Cloudflare D1",
    "WebSockets",
    "MCP",
    "SQLite",
    "Vite",
    "Vercel",
  ]
link: "https://infinicanvas.click/"
githubLink: "https://github.com/nearbycoder/infinicanvas"
image: "/images/projects/infinicanvas.webp"
imageAlt: "The InfiniCanvas editor with a board named How edits travel. Under the title How an edit reaches everyone, boxes reading A person draws and An agent draws point to a green oval, Board room, with the arrows labeled WebSocket and MCP. The oval points to Saved to SQLite and Sent to everyone. Another person's green pointer sits below the last box, which has a dashed outline."
imageCaption: "A diagram of InfiniCanvas itself, drawn through its MCP server on a local copy. The green pointer belongs to a second person on the board."
featured: false
accent: "purple"
draft: false
---

InfiniCanvas is an online whiteboard where people and AI agents work on the same drawing. Sketch by hand, start from a template, or ask an agent to turn a written process into a diagram and then edit it yourself.

The drawing editor is [Excalidraw](https://github.com/excalidraw/excalidraw), an MIT-licensed React component. InfiniCanvas adds the accounts, shared boards, live editing and agent tools around it.

<figure>
  <img src="/images/projects/infinicanvas-workspace.webp" alt="Under Start a board are five cards: Blank canvas, Flowchart, Mind map, Kanban and Architecture. Under All boards, with a search box, a sort menu and grid and list buttons, are thumbnails of four boards: Delivery board, Platform architecture, Customer journey and Release playbook." width="1074" height="488" loading="lazy" />
  <figcaption>The workspace, from the repository's docs. The boards are samples.</figcaption>
</figure>

## What InfiniCanvas adds

Excalidraw provides the drawing tools, Mermaid import, and export to PNG, SVG and editable files. InfiniCanvas adds:

- **Private boards you can share.** To invite someone, the owner enters their email address, chooses editor or viewer, and sends them the link.
- **Live editing.** Everyone on a board sees each other's pointers and changes as they happen.
- **Comments and versions.** Everyone on a board can discuss the drawing in threads, and the owner and editors can save named versions of it. A board keeps its 12 newest versions, and restoring one saves the current drawing first.
- **Starting points.** There are flowchart, mind map, kanban and architecture templates, and 12 symbols such as a database, a server rack and a UML class.
- **A navigator.** It has an overview map, a search for objects, and a way to jump to exact coordinates.
- **Twenty palettes.** Each comes in light and dark, and everyone picks their own. The colors saved in the drawing stay the same.

<figure>
  <img src="/images/projects/infinicanvas-palettes.webp" alt="The Appearance dialog, with System, Light and Dark modes and a grid of 20 small palette previews, from Studio (selected), Tidepool, Saffron, Blueprint and Sakura to Espresso, Peacock, Ember, Indigo and Graphite." width="704" height="596" loading="lazy" />
  <figcaption>Choosing a palette, from the repository's docs.</figcaption>
</figure>

## How an edit reaches everyone

Each board has its own room on the server, a Cloudflare Durable Object with its own SQLite database. Every change to the drawing goes through it. When you open a board, your browser connects to its room over a WebSocket.

Move a shape, and your browser sends the changed shape to the room. The room checks it, saves it, and sends it to everyone who has the board open.

<figure>
  <img src="/images/projects/infinicanvas-live.webp" alt="A flowchart titled Request review in a dark theme with gold buttons. Request leads to Review request, then to a Ready? diamond, which leads to Publish for Yes and Revise for No. Another person's red pointer is over the Revise box, which has a dashed outline, and the arrow still reaches it." width="1400" height="800" loading="lazy" />
  <figcaption>The flowchart template on a local copy, in the dark Saffron palette, while another person drags the Revise box.</figcaption>
</figure>

Two people might change the same shape at the same moment. Every shape has a version number that goes up with each change, and the higher number wins. If the numbers are equal, a random number attached to each change decides. Excalidraw uses the same rule in the browser, so everyone ends up with the same drawing, whatever order the changes arrive in.

<figure>
  <picture><source srcset="/images/projects/infinicanvas-sync-code-dark.webp" media="(prefers-color-scheme: dark)" data-theme-dark /><img src="/images/projects/infinicanvas-sync-code.webp" alt="Lines 69 to 85 of infinicanvas/worker/scene.ts. For each incoming shape, the code checks that it's valid, looks up the stored version and nonce for the same ID, and skips the shape if the stored version is higher, or if the versions are equal and the stored nonce is not higher than the new one." width="1290" height="717" loading="lazy" /></picture>
  <figcaption>How a room decides whether a change is out of date, in <code>worker/scene.ts</code>.</figcaption>
</figure>

If your connection drops, you can keep drawing. Unsent changes are stored in your browser and sent when the board reconnects, or the next time you open it there.

## How an agent draws

Agents connect over [MCP](https://modelcontextprotocol.io/), the Model Context Protocol, at `https://infinicanvas.click/mcp`. You sign in and choose whether the agent can edit or only read. It never gets more access to a board than you have, and you can disconnect it at any time.

<figure>
  <img src="/images/projects/infinicanvas-consent.webp" alt="A card titled Connect an agent. Diagram helper is asking to use InfiniCanvas as a sample account. It lists reading boards you own or can access, and a ticked box allows the agent to create boards, rename them and edit drawings where you have edit access. Below are Deny and Authorize agent buttons." width="560" height="396" loading="lazy" />
  <figcaption>Approving an agent on a local copy. The account and the agent are made up.</figcaption>
</figure>

There are tools to list, create, read and rename boards, and one to draw on them. This `draw_elements` call, from the README, makes two boxes and an arrow between them:

```json
{
  "boardId": "<board UUID>",
  "requestId": "release-flow-1",
  "operations": [
    { "op": "create", "id": "plan", "type": "rectangle", "label": "Plan", "x": 0, "y": 0 },
    { "op": "create", "id": "ship", "type": "rectangle", "label": "Ship", "x": 320, "y": 0 },
    { "op": "create", "id": "plan-to-ship", "type": "arrow", "fromId": "plan", "toId": "ship" }
  ]
}
```

- **All or nothing.** A call can hold up to 100 changes. If one is refused, none are made.
- **Safe to retry.** If an agent isn't sure a call worked, it can send it again with the same `requestId`. For seven days, the board answers with the first result and doesn't draw anything twice.
- **Checks for newer edits.** An agent can include the version of a shape it last read. If someone has changed the shape since, the call is refused. Changing only the text inside it usually doesn't count.

An agent's changes go through the same room as everyone else's, so people with the board open see them right away.

<figure>
  <img src="/images/projects/infinicanvas-release-map.webp" alt="A diagram titled Release decision map, From a preview build to a production rollout, under the editor's toolbar. Columns named Prepare, Validate and Publish hold Preview build, Smoke tests, a Ready? diamond and Roll out, joined by arrows. No leads to Fix + retry and back to Smoke tests. Below are two notes, Release gate and First 30 minutes." width="1092" height="698" loading="lazy" />
  <figcaption>A release map that an agent drew through MCP, from the repository's docs.</figcaption>
</figure>

## How it's built

The front end is React and TypeScript, built with Vite and hosted on Vercel. A Cloudflare Worker handles accounts, permissions and agent requests with a Cloudflare D1 database, and passes each board's changes to its room.

The build also makes one change to Excalidraw. Its right-angled arrows normally stop one million units out, so the build raises that limit, after checking that Excalidraw's code is exactly the version it expects.

## How it was made

The code went up in eight commits, all dated December 1, 2026. After a short README and an icon came the whiteboard, with accounts, live editing, comments and versions. Agent drawing followed, then the twenty palettes, and last the full README with its screenshots.

## Try it

Create an account at [infinicanvas.click](https://infinicanvas.click/) with an email address and a password. Then make a recovery code in **Account settings**, because there's no password reset by email.

To connect an agent, add the MCP address to any client that supports Streamable HTTP servers. In the Codex CLI:

```sh
codex mcp add infinicanvas --url https://infinicanvas.click/mcp
codex mcp login infinicanvas
```

To run a copy on your own computer, you need Node.js 22.12 or newer and no Cloudflare account. Clone the repository, run `npm ci`, copy `.dev.vars.example` to `.dev.vars`, run `npm run dev`, and open `http://localhost:8787`.

[Browse the source on GitHub](https://github.com/nearbycoder/infinicanvas). The creation date shown here is the GitHub repository's UTC creation date. The cover, the flowchart and the approval screen were captured from a local copy with invented accounts. The other screenshots come from the repository's docs and were cropped for this page. The code excerpt follows this site's light or dark theme.
