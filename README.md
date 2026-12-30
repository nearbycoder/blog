# nearbycoder.com

Personal site for Josh Hamilton (`nearbycoder`) built with Astro. The app combines a portfolio, writing hub, layoff-era build log, and a `/uses` page into one static site.

## What the app includes

- Three site sections — **01 Read**, **02 Workshop**, and **03 About** — that group every destination. The header opens each section as a menu with one-line descriptions, section pages show a strip of sibling pages under the header, and the mobile menu and footer use the same groups
- Home page with a hero, latest articles, a "Three ways in" overview of the sections with live counts, selected projects, recent layoff-log entries, and work history
- Article index and article detail pages powered by Astro content collections
- Project index and project detail pages with external links and stack metadata
- A separate Games section: a newest-first `/games` index, and game pages with genre, platforms, engine, screenshots, and trailers
- Layoff log index grouped by week plus detail pages for each shipped build update
- About and Uses pages driven by local data files
- Global command palette (`Cmd/Ctrl + K`) for pages, articles, projects, and theme switching
- Light, dark, and system theme support
- Automatically generated 1200 × 630 PNG social images, with existing SVG endpoints retained
- Article topic filters, heading navigation, related stories, and copy-link sharing
- Mobile navigation and an accessible search dialog, including layoff entries
- Optimized WebP cover images and a custom 404 page
- Experimental `/desktop` workspace with searchable content folders, movable and resizable reading windows, and a dock

## Stack

- Astro 7
- Tailwind CSS 4 via Vite
- React 19
- `astro:content` collections for structured Markdown content
- `astro-opengraph-images` for generated OG assets

## Content model

Most of the site is driven by content files and a couple of local data modules:

- `src/content/articles`
  Article posts with `title`, `description`, `date`, optional `publishedAt`, `tags`, `readTime`, `featured`, `accent`, and `draft`.
- `src/content/projects`
  Portfolio entries with `title`, `summary`, `role`, `year`, `stack`, optional `createdAt`, `image`, `imageAlt`, `imageCaption`, `impact`, `link`, `githubLink`, `featured`, `accent`, and `draft`. `createdAt` is the GitHub repository's creation date in UTC (`YYYY-MM-DD`), validated as a real calendar date and displayed as "Repository created"; it is not the product's launch date. Existing entries without it keep their `year` label. Dated entries sort newest first in the archive, with the existing EasyAccessQR placement preserved.
  Optional `image` paths are used as supplied (for example `/images/projects/project-name.webp`); prepare those assets before publishing and describe the visible image with `imageAlt`. Existing entries retain their screenshot lookup and image optimization. Optional `demoVideos` contain real project recordings with `src` (an absolute URL, or a `.mp4`/`.webm` path under `/videos/` that is served from the media CDN; see [Large media](#large-media)), `title`, `caption`, and optional `poster`, `original` and `captions`. Use a local WebVTT path such as `/captions/otter-rush.vtt` for an English caption track. The project page renders them as responsive, user-controlled videos without preloading. Describe silent recordings in the caption; recordings with spoken content need an accessible transcript or captions before publishing.
  Optional `listen` adds a short sound preview with `src`, `caption` and `transcript`. The player has controls, never starts by itself and loads nothing until someone presses play. Files live in `public/audio/games/` and are named after a hash of their contents, because they are cached for a year and other sites may play them: publish a changed recording under a new name. `src/components/AudioPreview.astro` holds the markup and styles. A page about several games repeats that markup in its Markdown.
- `src/content/games`
  Games use the project fields plus required `genre`, `platforms` (for example `["Linux", "Web"]`), and `engine`, and an optional `download` URL for release builds. `/games` lists every game newest first; `createdAt` may be a full UTC timestamp (`YYYY-MM-DDTHH:MM:SSZ`) so repositories created on the same day keep their order. Cards link to **Play** when a game has `link`, or to **Download** when it has a release. Featured games appear on the home page. Game pages live at `/games/[slug]`; `src/lib/work.ts` builds the right URL for a project or game, and technology pages, search, the desktop Library, labs, and postmortems list both. Games that used to be projects redirect from `/projects/<slug>` in `vercel.json`. A `demoVideos` entry may add `original`, a link to the full-resolution source (for example the trailer on GitHub). For a game with only gameplay clips, set `kind: "gameplay"` on each clip to label the button **Watch gameplay**. Other games keep **Watch the trailer**. Trailers are re-encoded to 540p H.264/AAC.
  Set `series` to `numbers-go-up` for the eight Unity games in [Numbers Go Up](https://www.nearbycoder.com/games/?q=Numbers+Go+Up). Their footers link to the filtered collection and to each game's section on the collection website.

  Aura Pulse and Aura Tabletop also have local players at `/games/[slug]/play/`. The two WebAssembly files and the bundled Blood XR renderer in `public/games/blood-aura/` come from [Blood Aura](https://github.com/nearbycoder/blood-aura). To refresh them, update the pinned revision in `scripts/vendor-blood-aura.mjs` and run `node scripts/vendor-blood-aura.mjs /path/to/blood-aura` with a local clone. Check the input and state layouts in `player.js` against the new revision and run `npm run verify`.
- `src/content/layoff`
  Weekly build-log entries with `title`, `summary`, `date`, optional `week` or `day`, `status`, `stack`, `repoUrl`, `siteUrl`, `accent`, and `draft`.
- `src/data/site.ts`
  Site metadata, navigation, section structure, socials, hero copy, newsletter copy, and work timeline. `nav` and `explore` list every destination; `sections` groups them and adds a short note for each link. Section hrefs must match `nav`/`explore` exactly — `src/lib/sections.ts` resolves labels from them and fails the build if one is missing. To add a page, add it to `explore` and to one section.
- `src/data/uses.ts`
  The `/uses` page data for workstation, development, productivity, and AI tooling.

## Large media

Videos are not deployed with the site. They live in `media/` (for example `media/videos/games/jeste-trailer.mp4`) and are served from a Cloudflare R2 bucket, `nearbycoder-media`, at `https://media.nerb.dev`, which keeps each Vercel deployment small and serves them with free egress. Content refers to them by path (`/videos/games/jeste-trailer.mp4`), and `mediaUrl` in `src/lib/media.ts` adds the origin.

To add or replace a video, put it under `media/`, run `npx wrangler login` once, then `npm run media:upload` (or pass specific files: `npm run media:upload -- media/videos/games/jeste-trailer.mp4`). Upload before deploying the content that uses it. The generated social cards are also palette-compressed at the end of each build.

Game and project screenshots and article artwork keep their usual URLs under `/images/games/`, `/images/projects/` and `/images/articles/`. Keep their source files in `public/` for local development and social cards. After Astro builds, Vercel omits images whose bytes match the verified R2 copies in `scripts/r2-screenshots.jsonl`. Requests for those files go to `media.nerb.dev`. New or edited files are served from the deployment until published to R2.

To offload a new screenshot, run `npm run screenshots:upload -- public/images/games/example.webp` after signing in to Wrangler and commit the updated checksum file. Use a new filename when publishing a replacement to R2 so older previews can still load their original image.

## Publishing behavior

- `draft: true` hides articles, projects, and layoff entries from the built site.
- Articles can be scheduled. In production, an article is published only when its `publishedAt` value is in the past, or when `date` is in the past if `publishedAt` is not set.
- In local development, scheduled articles are still visible so they can be previewed before launch.

## Important routes

- `/`
- `/about`
- `/articles`
- `/articles/[slug]`
- `/projects`
- `/projects/[slug]`
- `/games`
- `/games/[slug]`
- `/layoff`
- `/layoff/[slug]`
- `/uses`
- `/og/site.svg`
- `/og/[slug].svg`
- `/card-art/[slug].svg`

## Runtime and security notes

Use Node 24 (see `.nvmrc` and `engines`); configure the Vercel project and any
external CI to use Node 24 as well. This repository has no checked-in CI workflow
or Vercel Node-version setting, so the deployed setting must be verified in the
Vercel dashboard before integration. TypeScript 7 is deferred: `@astrojs/check`
currently declares support for TypeScript 5 or 6, so this project uses 6.

Astro uses its default static output with no server adapter; the built pages and
social cards are prerendered. The separate `api/` Vercel functions handle the
newsletter, and media is served from R2. This configuration does not imply an
Astro runtime image-optimization endpoint is deployed, which reduces likely
exposure to GHSA-26w7-cxv4-gfx2. Dashboard settings, rewrites and the deployed
artifacts were not independently verified, so actual exposure cannot be ruled
out. No deployment or newsletter send is part of dependency verification.

`fflate`, `postcss` and `postcss-selector-parser` overrides patch vulnerable
transitive dependencies of the social-card tooling, including dependencies
pinned by `tw-to-css`; revisit them as upstream releases fixes. Social-card
generation is batched because the integration otherwise renders all pages
concurrently and can exhaust build memory.

Drawing and compressing about 500 social cards used to be nearly all of the
build time, so cards are cached in `node_modules/.cache/social-cards`. Each card
is stored under a hash of everything it's drawn from: the page's path, title and
summary, the images it embeds, the renderer and its data, the config and fonts,
and the locked dependency versions. A build then draws only the cards whose
inputs changed. Vercel keeps `node_modules` between builds, so the cache carries
over from one deploy to the next. To draw every card again, delete that folder,
or redeploy on Vercel without the build cache. See
[`src/lib/social-card-cache.js`](src/lib/social-card-cache.js).

The Vite build emits font subsets as separate cacheable files instead of inlining
small WOFF subsets in shared CSS. Rolldown's entry-aware chunk grouping keeps
the desktop shell, app registry and lazy apps from pulling in unrelated code;
the Activity store is separate from its shell UI, and task-backup CSS loads
only with backup tools.

## Local development

```sh
npm install
npm run dev
```

The dev server runs on `0.0.0.0:4321`.

## Commands

| Command                   | Action                               |
| :------------------------ | :----------------------------------- |
| `npm run dev`             | Start the local Astro dev server     |
| `npm run build`           | Build the production site            |
| `npm run preview`         | Preview the production build locally |
| `npm run astro -- --help` | Run Astro CLI commands               |

## Project structure

```text
/
├── public/                 # static assets, images, resume, favicon
├── src/
│   ├── components/         # shared UI components
│   ├── content/            # markdown content collections
│   ├── data/               # site metadata and uses-page data
│   ├── layouts/            # shared page layout
│   ├── lib/                # article helpers and SVG renderers
│   ├── pages/              # routes, including dynamic content pages and SVG endpoints
│   └── styles/             # global styles
├── astro.config.mjs
└── package.json
```

## Notes

### Experimental desktop

Visit `/desktop` (also linked in the footer and command palette) to browse the same published content as a desktop. The Library indexes articles, projects, layoff logs, postmortems, labs, reading paths, topics, technologies, and site pages at build time. It follows the existing draft and scheduled-publication rules; article and project bodies are searchable too.

Click a file to read the original interactive page in a window. Drag a title bar to move, drag an edge or corner to resize, or use the minimize, maximize, and close controls. The bottom panel restores open pages, `Cmd/Ctrl + K` opens Desktop commands, and **Arrange windows** recovers the layout. In Markdown Pad's focused source editor, `Cmd/Ctrl + K` inserts a link; Commands remains available from the launcher footer. On phones, the panel switches between full-width windows. **Open in a tab** and **Back to blog** provide ordinary browsing at any time.

The CachyOS/KDE-inspired shell opens onto an empty desktop. Open **Files** from the panel or use **Ctrl + Esc** for the application launcher. Search apps and all blog content, choose **Details** or **Icons** in Library, open the clock for a local calendar, or use **Show desktop** to hide and restore visible windows. The Terminal is also pinned to the panel on larger screens and available in the launcher everywhere. [Design and wallpaper notes](docs/desktop-design.md).

Window arrangements, named virtual desktops, and supported app data are saved in this browser. The launcher now includes 30 apps. **Window Overview** offers a switcher, pinning, snap choices, and reopening closed windows; **Ctrl+Shift+Space** opens the switcher directly. **Workspaces** manages up to eight desktops; **Ctrl+Alt+Page Up/Down** switches them and adding Shift moves the active window. The small desktop toolbar opens Workspaces, Window Overview, Activity, and Settings. Its **Tile** button enables nested [Trellis](https://trellisui.com/) panels with tabs, adjustable dividers, and a canvas that scrolls horizontally and vertically. Each desktop remembers its own layout; the existing floating and phone modes remain available. See the [tiling guide and license attribution](docs/desktop.md#tiled-workspaces).

**Settings** controls appearance and readability. **Activity** holds notifications, Do Not Disturb, launcher favorites, and recent apps. **Data Center** previews local backups and restores selected categories with confirmation and a reload; terminal credentials are excluded. **Agenda** keeps local events, exports ICS calendars, and reminds you while its window remains open. Notes, Tasks, Markdown Pad, and Library have expanded editing and organization tools. See the [60-feature ledger](docs/desktop-expansion-2026-10.md) and [desktop guide](docs/desktop.md).

Without JavaScript, Library still provides ordinary links to every indexed page. Run `npm run verify` for type checks, the production build and the smoke test.

### Arcade and desktop secrets

Open **Arcade** from the desktop shortcut or the gamepad in the dock. **Memory** has six pairs, a move counter, and a fresh-deal button. **Bug Sweep** is an 8×8 board with ten bugs, a safe first reveal, flood clearing, and flags via right-click or the touch-friendly Flag mode. Arrow keys move between squares; Enter plays. Games retain their state when minimized or switched, and reset when the Arcade window closes or the page reloads.

**Snake**, **Pong**, and **15 Puzzle** are also available in Arcade and launcher search. Snake uses arrow keys or direction buttons; Pong uses up/down keys or held buttons and ends at seven points. Start explicitly, use Space or Pause to pause, and choose New game to reset. Both pause when their activity or window becomes hidden/inactive, the tab is hidden, or the browser loses focus. The sliding puzzle supports tap/click, arrow keys to move the gap, undo, and solvable shuffled deals. These three games run locally without downloads from external services.

Loading stays inside `/desktop`: its route script dynamically imports Arcade when the window opens, then imports Snake, Pong, 15 Puzzle, or the DOOM player only when selected. DOOM's emulator and shareware still wait for Play. Keep game imports out of shared layouts and site-wide scripts. Game CSS belongs to the desktop route too.

The **Terminal** is a pretend shell: it never runs system commands or sends input anywhere. Try `help`, `sudo make coffee`, `cat README.txt`, `42`, or `party`. The last command toggles the after-hours wallpaper. The classic **↑ ↑ ↓ ↓ ← → ← → B A** sequence also toggles it on the desktop, outside inputs and games. The terminal’s expandable hint makes the surprises available to touch and assistive-technology users too. Memory, Bug Sweep, and the terminal secrets use no sound, flashing effects, or background game loops.

### Content

- `easyaccessqr-com` is placed last in the projects archive, preserving the existing archive order.
- The articles page has its own client-side search input in addition to the global command palette.
- Site metadata and canonical URL settings are configured for `https://nearbycoder.com`.

## Verification and redesign

```sh
npx playwright install chromium
npm run verify
```

`verify` runs Astro type checks, a production build, and a smoke test against the built site. `npm test` expects an existing production build and finishes in a few seconds. The smoke test, [`tests/smoke.spec.ts`](tests/smoke.spec.ts), checks that every built page has one heading, a social card and local links and images that resolve. It also loads one page of each kind in Chromium at desktop and phone widths and checks for script errors, failed requests and horizontal overflow. It doesn't test interactive behavior, such as the desktop apps, so check those by hand. Images are optimized automatically before development and production builds.

The current look is [the Nearby Building theme](docs/nearby-building-theme.md): an Art Deco tower in Tulsa, limestone by day and neon at night. See [the earlier redesign notes and screenshot gallery](docs/redesign.md) for the visual direction, route coverage, accessibility scope, and measured performance.

### DOOM in the desktop

Open **Arcade → DOOM → Play DOOM**, or search **DOOM** in the desktop launcher. This runs the original v1.9 shareware Episode One through js-dos 8.4.1. The emulator is loaded from jsDelivr only after Play; the complete shareware bundle is hosted with the site. The first launch needs an internet connection.

Arrow keys move/turn, Ctrl fires, Space opens doors, Shift runs, 1–7 select weapons, and Escape opens the game menu. On-screen buttons support touch controls. Sound starts muted and can be enabled with **Sound on**. Switching activities, minimizing, switching windows, or hiding the browser tab pauses the game; **Resume** continues. **Stop game**, closing Arcade, or reloading discards the game session and releases the emulator. In-game saves are limited to that session.

Source, credits, release checksum, and reproduction notes are in [`public/games/doom/README.txt`](public/games/doom/README.txt). Check emulator boot, gameplay, controls and lifecycle by hand in a browser before release.

### Connected Ghostty terminal

Open **Ghostty** from the `/desktop` shortcut or launcher search for a real terminal with tabs and split panes. It connects over authenticated WebSockets to the included shell/SSH bridge; its engine and WASM load only when opened. Each pane has independent input, output, and sizing. Tokens stay in memory, and closing ends connections. A production endpoint must be configured before connecting to your own server. See [terminal setup and verification](docs/desktop-terminal.md).
