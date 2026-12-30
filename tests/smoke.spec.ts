import { test, expect } from "@playwright/test";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

// A quick check that the built site renders. Run `npm run build` first.

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? files(join(dir, entry.name))
      : [join(dir, entry.name)],
  );
}

// A local URL path resolves the way the static host serves it.
function served(path: string) {
  const file = join("dist", decodeURIComponent(path));
  return (
    (existsSync(file) && statSync(file).isFile()) ||
    existsSync(join(file, "index.html")) ||
    existsSync(`${file}.html`)
  );
}

// Tests are not visitors, and must not wait for the counter either.
test.beforeEach(async ({ page }) => {
  await page.route("https://app.bloodhog.com/**", (route) => route.abort());
});

test("every page has one heading, a social card, and local links that resolve", () => {
  const problems: string[] = [];
  const links = new Map<string, string>();
  const pages = files("dist").filter((name) => name.endsWith(".html"));
  expect(pages.length, "built pages").toBeGreaterThan(100);
  for (const file of pages) {
    const route = file.slice("dist".length).replace(/index\.html$/, "");
    const html = readFileSync(file, "utf8");
    const headings = html.match(/<h1[\s>]/g)?.length ?? 0;
    if (headings !== 1) problems.push(`${route}: ${headings} <h1> elements`);
    const card = html.match(
      /<meta property="og:image" content="https:\/\/nearbycoder\.com(\/[^"]+\.png)"/,
    )?.[1];
    if (!card || !served(card))
      problems.push(`${route}: no social card (${card})`);
    for (const [, path] of html.matchAll(
      /(?:href|src|srcset|poster)="(\/(?!\/)[^"#?\s,]*)/g,
    ))
      if (!links.has(path)) links.set(path, route);
  }
  for (const [path, route] of links)
    if (!served(path)) problems.push(`${route}: broken local link ${path}`);
  expect(problems).toEqual([]);
});

test("HTML payload budgets stay lean and JSON indexes are emitted", () => {
  expect(statSync("dist/index.html").size).toBeLessThan(80_000);
  expect(statSync("dist/desktop/index.html").size).toBeLessThan(500_000);
  expect(served("/command-palette.json")).toBe(true);
  expect(served("/desktop-search.json")).toBe(true);
  expect(served("/search-index.json")).toBe(true);
  expect(served("/robots.txt")).toBe(true);
});

test("the newsletter card renders text in its section label", async () => {
  // A missing font can still produce a valid PNG with a completely blank label.
  const posts: Array<{ publishedAt: string; image: string }> = JSON.parse(
    readFileSync("dist/newsletter-feed.json", "utf8"),
  );
  const [latest] = posts.sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
  const card = sharp(join("dist", new URL(latest.image).pathname));
  const { width, height } = await card.metadata();
  expect([width, height]).toEqual([1200, 630]);
  // Sample inside the Read label, excluding its border.
  const label = await card
    .extract({ left: 78, top: 130, width: 160, height: 20 })
    .greyscale()
    .raw()
    .toBuffer();
  expect(label.filter((pixel) => pixel > 150).length).toBeGreaterThan(50);
});

// One page of each kind, in a real browser.
const samples = [
  "/",
  "/about/",
  "/resume/",
  "/articles/",
  "/articles/building-agfs-dev-on-my-wifes-green-macbook-neo-with-ai/",
  "/projects/",
  "/projects/soloagent-dev/",
  "/games/",
  "/games/dusk-station/",
  "/technologies/webgl2/",
  "/topics/ai/",
  "/start-here/",
  "/lab/roomba/",
  "/postmortems/roomba-wars/",
  "/layoff/",
  "/search/",
  "/subscribe/",
  "/desktop/",
  "/404.html",
];

for (const path of samples) {
  test(`${path} renders without errors at desktop and phone widths`, async ({
    page,
    baseURL,
  }) => {
    const problems: string[] = [];
    // Stub third-party analytics so local smoke tests never stall on external TLS.
    await page.route("https://tic.nrby.xyz/**", (route) =>
      route.fulfill({ status: 204, body: "" }),
    );
    page.on("pageerror", (error) =>
      problems.push(`script error: ${error.message}`),
    );
    page.on("response", (response) => {
      if (response.status() >= 400 && response.url().startsWith(baseURL!))
        problems.push(`${response.status()} ${response.url()}`);
    });
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toBeVisible();
    for (const width of [1280, 390]) {
      await page.setViewportSize({ width, height: 844 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      );
      expect(overflow, `wider than ${width}px`).toBe(false);
    }
    expect(problems).toEqual([]);
  });
}

test("command palette lazily fetches its index and filters results", async ({
  page,
}) => {
  await page.route("https://tic.nrby.xyz/**", (route) =>
    route.fulfill({ status: 204, body: "" }),
  );
  await page.goto("/");
  await page.locator("[data-command-trigger]").first().click();
  const input = page.locator("#command-input");
  await expect(input).toBeVisible();
  await input.fill("Roomba");
  await expect(page.locator("#command-results [role='option']").first()).toBeVisible();
});

test("projects filtering and sorting work interactively", async ({ page }) => {
  await page.route("https://tic.nrby.xyz/**", (route) =>
    route.fulfill({ status: 204, body: "" }),
  );
  await page.goto("/projects/");
  const count = page.locator("#project-count");
  const initialText = await count.textContent();
  await page.locator("#project-search").fill("easyaccessqr");
  await expect(count).not.toHaveText(initialText ?? "");
  await expect(count).toContainText("1 project");
});

test("bloodhog fits a small phone and its reports follow the theme", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/projects/bloodhog/");
  const reports = page.locator("article picture img");
  await expect(reports).toHaveCount(2);
  for (const theme of ["dark", "light"]) {
    await page.locator("[data-theme-trigger]").click();
    await page.locator(`[data-theme-option="${theme}"]`).click();
    for (const report of await reports.all()) {
      await report.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          report.evaluate((img: HTMLImageElement) => {
            if (!img.complete || !img.naturalWidth) return "loading";
            return img.currentSrc.endsWith("-dark.webp") ? "dark" : "light";
          }),
        )
        .toBe(theme);
    }
    const overflow = await page.evaluate(() => {
      const root = document.documentElement;
      return root.scrollWidth > root.clientWidth;
    });
    expect(overflow).toBe(false);
  }
});

test("the Oil filter and article lead to all four builds", async ({ page }) => {
  await page.route("https://tic.nrby.xyz/**", (route) => route.abort());
  const story = "/articles/writing-oil-crude-slick-and-pomodora";
  const builds = ["oil", "crude", "slick", "pomodora"];
  await page.goto("/projects/?filter=oil");
  await expect(page.locator('[data-project-filter="oil"]')).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  for (const slug of builds) {
    await expect(
      page.locator(`[data-project] h2 a[href="/projects/${slug}"]`),
    ).toBeVisible();
  }
  await page.locator("#project-search").fill("Pomodoro");
  await expect(page.locator("[data-project]:visible h2")).toHaveText([
    "Pomodora",
  ]);
  await page.locator("[data-project]:visible h2 a").click();
  await page.locator(`.story-connections a[href="${story}"]`).click();
  for (const slug of builds) {
    await expect(
      page.locator(`.context-projects a[href="/projects/${slug}"]`),
    ).toBeVisible();
  }
});

test("mobile filters and Unity search lead to playable, captioned games", async ({
  page,
}) => {
  await page.route("https://tic.nrby.xyz/**", (route) => route.abort());
  await page.goto("/games/?q=Unity+7&platform=ios");
  const platform = page.getByRole("combobox", { name: "Platform" });
  await expect(platform).toHaveText("iOS");
  const games = [
    "ebbfall",
    "bumbershooter",
    "hot-mitts",
    "the-hills-are-snoring",
    "big-tangle",
    "there-was-traffic",
  ];
  for (const slug of games) {
    await expect(
      page.locator(`[data-game] h2 a[href="/games/${slug}"]`),
    ).toBeVisible();
  }
  await platform.click();
  await page.getByRole("option", { name: "Android" }).click();
  await expect(page).toHaveURL(/platform=android/);
  await page.reload();
  await expect(platform).toHaveText("Android");
  await expect(page.locator("#game-search")).toHaveValue("Unity 7");
  await page.getByRole("link", { name: "Hot Mitts", exact: true }).click();
  await expect(page.locator("h1")).toHaveText("Hot Mitts");
  await expect(
    page.getByRole("link", { name: "Watch the trailer" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Play in your browser" }),
  ).toHaveAttribute("href", "https://nearbycoder.github.io/hot-mitts/play/");
  await expect(
    page.locator('video track[kind="captions"][srclang="en"]'),
  ).toHaveAttribute("src", "/captions/hot-mitts.vtt");
});

test("a Numbers Go Up article leads back to all eight games", async ({
  page,
}) => {
  await page.route("https://tic.nrby.xyz/**", (route) => route.abort());
  await page.goto("/games/one-good-breath/");
  await page.getByRole("link", { name: "Numbers Go Up", exact: true }).click();
  await expect(page.locator("#game-search")).toHaveValue("Numbers Go Up");
  await expect(page.locator("[data-game]:visible")).toHaveCount(8);
  await expect(
    page.locator('[data-game]:visible[data-download="true"]'),
  ).toHaveCount(8);
  await expect(
    page.getByRole("link", { name: "Ten Foot Drifts", exact: true }),
  ).toBeVisible();
});

test("WebGPU filtering survives reload and Unreal includes download-only games", async ({
  page,
}) => {
  await page.route("https://tic.nrby.xyz/**", (route) => route.abort());
  await page.goto("/games/");
  const filter = page.getByRole("button", { name: "WebGPU", exact: true });
  await filter.click();
  await expect(page).toHaveURL(/engine=webgpu/);
  await page.reload();
  await expect(filter).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("link", { name: "Sky Relay", exact: true }),
  ).toBeVisible();
  await expect(page.locator('[data-game][data-title="Beet 64"]')).toBeHidden();
  await page.getByRole("button", { name: "Unreal", exact: true }).click();
  await page.getByRole("link", { name: "Beet 64", exact: true }).click();
  await expect(
    page.getByRole("link", { name: "Play in your browser" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Download", exact: true }),
  ).toHaveAttribute("href", /github\.com\/nearbycoder\/beet-64\/releases\//);
  await expect(page.locator('video track[kind="captions"]')).toHaveAttribute(
    "src",
    "/captions/beet-64.vtt",
  );
});

test("EBBFALL offers a gameplay preview and a playable build", async ({
  page,
}) => {
  await page.route("https://tic.nrby.xyz/**", (route) => route.abort());
  await page.goto("/games/ebbfall/");
  await expect(
    page.getByRole("heading", { name: "EBBFALL", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Play in your browser" }),
  ).toHaveAttribute("href", "https://nearbycoder.github.io/ebbfall/play/");
  await expect(
    page.getByRole("link", { name: "Download", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://github.com/nearbycoder/ebbfall/releases/latest",
  );
  await page.getByRole("link", { name: "Watch gameplay" }).click();
  await expect(page).toHaveURL(/#project-demos-heading$/);
  const preview = page.locator(".project-demos video");
  await expect(preview).toHaveAttribute(
    "src",
    "https://nearbycoder.github.io/ebbfall/clips/flood.mp4",
  );
  await expect(preview.locator('track[srclang="en"]')).toHaveAttribute(
    "src",
    "/captions/ebbfall-flood.vtt",
  );
});

test("desktop search finds game titles, summaries and keywords without the full-text index", async ({
  page,
}) => {
  await page.route("https://tic.nrby.xyz/**", (route) => route.abort());
  await page.route("**/desktop-search.json", (route) => route.abort());
  await page.goto("/desktop/");
  await page.locator("[data-show-library]").click();
  await page.locator('[data-folder="games"]').click();
  const search = page.locator("[data-desktop-search]");
  await search.fill("Bumbershooter umbrellas Unity");
  await expect(
    page.locator("[data-file]:visible .file-copy strong"),
  ).toHaveText(["Bumbershooter"]);
  await search.fill("Numbers Go Up");
  await expect(
    page.locator("[data-file]:visible .file-copy strong"),
  ).toHaveCount(8);
});

test("Aura Tabletop accepts a keyboard move, switches games and resets", async ({
  page,
}) => {
  await page.route("https://tic.nrby.xyz/**", (route) => route.abort());
  await page.goto("/games/aura-tabletop/play/");
  const status = page.locator("#readout");
  await expect(status).toContainText("Cyan to move");
  const board = page.locator("#world");
  await board.focus();
  for (const key of ["Space", "ArrowUp", "ArrowUp", "Space"]) {
    await page.keyboard.press(key);
  }
  await expect(status).toContainText("Crimson to move · 1 move");
  const checkers = page.getByRole("button", { name: "Checkers" });
  await checkers.click();
  await expect(checkers).toHaveAttribute("aria-pressed", "true");
  await expect(status).toContainText("Cyan to move · 0 moves");
  await board.focus();
  for (const key of [
    "ArrowUp",
    "ArrowLeft",
    "ArrowLeft",
    "ArrowLeft",
    "Space",
    "ArrowUp",
    "ArrowLeft",
    "Space",
  ]) {
    await page.keyboard.press(key);
  }
  await expect(status).toContainText("Crimson to move · 1 move");
  await page.getByRole("button", { name: "Restart" }).click();
  await expect(checkers).toHaveAttribute("aria-pressed", "true");
  await expect(status).toContainText("Cyan to move · 0 moves");
});

test("Aura Pulse scores, pauses and resets in the flat player", async ({
  page,
}) => {
  await page.route("https://tic.nrby.xyz/**", (route) => route.abort());
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/games/aura-pulse/play/");
  const status = page.locator("#readout");
  await expect(status).toContainText("Wave 1 · 0 points");
  await page.locator("#toggle").click();
  await page.keyboard.down("Space");
  await expect(status).toContainText(/[1-9]\d* points/);
  await page.keyboard.up("Space");
  await page.keyboard.press("Escape");
  await expect(status).toContainText("Paused");
  await page.locator("#reset").click();
  await expect(status).toContainText("Wave 1 · 0 points");
  await expect(page.locator("#toggle")).toHaveText("Start");
  expect(errors).toEqual([]);
});
