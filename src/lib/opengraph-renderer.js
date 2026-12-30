// Social cards that look like the site: a marigold desk, and the page's picture
// on one enormous keycap. The home card is the real keyboard, and a page without
// a picture gets a close-up of the key for its first letter.
import React from "react";
import { readFileSync, readdirSync } from "node:fs";
import sharp from "sharp";
import artwork from "../data/article-artwork.json" with { type: "json" };
import projectImages from "../data/project-images.json" with { type: "json" };
import { rows } from "../data/keyboard.ts";
import { accentHex } from "./accents.ts";

const h = React.createElement;
const W = 1200,
  H = 630;
// The marigold set, copied from src/styles/keys.css.
const DESK = "#ffc21a",
  INK = "#17181c",
  CASE = "#24262d",
  RED = "#d9341a",
  SLATE = "#59637a",
  WHITE = "#fbfbf8";
/** @type {Record<string, string>} */
const KEY_COLORS = { accent: RED, mod: SLATE, year: "#fbd976" };

/** Darkens a color, like color-mix(in srgb, hex amount, black). */
const shade = (/** @type {string} */ hex, /** @type {number} */ amount) =>
  "#" +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(hex.slice(i, i + 2), 16) * amount)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");

// ── What each page's card is drawn from ──
const contentDir = (/** @type {string} */ name) =>
  new URL(`../../src/content/${name}/`, import.meta.url);
/** @param {string} collection @param {string} file */
function frontmatter(collection, file) {
  const source = readFileSync(new URL(file, contentDir(collection)), "utf8");
  const field = (/** @type {string} */ name) =>
    source.match(new RegExp(`^${name}:\\s*"([^"]+)"`, "m"))?.[1];
  return {
    image: field("image"),
    accent: field("accent"),
    createdAt: field("createdAt") ?? "",
  };
}
/** @param {string} collection @param {string} slug */
function build(collection, slug) {
  try {
    const { image, accent, createdAt } = frontmatter(collection, `${slug}.md`);
    const mapped = /** @type {Record<string, string>} */ (projectImages)[slug]
      ?.replace("/images/", "/images/optimized/")
      .replace(/\.(png|jpe?g)$/, ".webp");
    const src = image && !image.endsWith(".svg") ? image : mapped;
    return { src, color: accentHex(accent), createdAt };
  } catch {
    return undefined;
  }
}
function newestBuilds(/** @type {string} */ collection) {
  return readdirSync(contentDir(collection))
    .filter((file) => file.endsWith(".md"))
    .map((file) => build(collection, file.slice(0, -3)))
    .filter((item) => item?.src)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 9);
}

const cardPath = (/** @type {string} */ pathname) =>
  "/" + (pathname || "").replace(/^\/+/, "").replace(/index\.html$/, "");

/** The parts of a card that aren't its words. The build caches cards by this. */
export function cardArt(/** @type {string} */ pathname) {
  // A playable view shares its game’s cover and keeps its own page title.
  const path = cardPath(pathname).replace(/^(\/games\/[^/]+)\/play\/?$/, "$1/");
  if (path === "/") return { kind: "board", srcs: [], colors: [] };
  const list = path.match(/^\/(games|projects)\/$/)?.[1];
  if (list) {
    const items = newestBuilds(list);
    return {
      kind: "wall",
      srcs: items.map((item) => item.src),
      colors: items.map((item) => item.color),
    };
  }
  const [, collection, slug] =
    path.match(/^\/(games|projects|articles)\/([^/]+)\/?$/) ?? [];
  if (collection === "articles") {
    const art = /** @type {Record<string, any>} */ (artwork)[
      decodeURIComponent(slug)
    ];
    if (art)
      return {
        kind: "picture",
        srcs: [art.src],
        colors: [RED],
        position: art.socialPosition,
      };
  } else if (collection) {
    const item = build(collection, decodeURIComponent(slug));
    if (item?.src)
      return {
        kind: "picture",
        srcs: [item.src],
        colors: [item.color],
        position: collection === "projects" ? "top" : undefined,
      };
  }
  if (path.startsWith("/about") || path.startsWith("/resume"))
    return {
      kind: "picture",
      srcs: ["/images/portrait.webp"],
      colors: [RED],
      position: "top",
    };
  return { kind: "letter", srcs: [], colors: [] };
}

/** @type {Map<string, Promise<string>>} */
const pictures = new Map();
function picture(
  /** @type {string} */ src,
  /** @type {number} */ width,
  /** @type {number} */ height,
  position = "centre",
) {
  const key = [src, width, height, position].join();
  let data = pictures.get(key);
  if (!data) {
    data = sharp(readFileSync(new URL(`../../public${src}`, import.meta.url)))
      .resize(width, height, { fit: "cover", position })
      .flatten({ background: WHITE })
      .jpeg({ quality: 92 })
      .toBuffer()
      .then((buffer) => `data:image/jpeg;base64,${buffer.toString("base64")}`);
    pictures.set(key, data);
  }
  return data;
}

// ── Drawing ──
const box = (
  /** @type {number} */ left,
  /** @type {number} */ top,
  /** @type {number} */ width,
  /** @type {number} */ height,
  style = {},
) => ({ position: "absolute", left, top, width, height, display: "flex", ...style });

/**
 * One keycap: a darker skirt with the face sitting on it, a little high.
 * @param {{ x: number, y: number, w: number, h: number, color?: string,
 *   label?: string, front?: string, image?: string, size?: number }} key
 */
function cap({ x, y, w, h: height, color = WHITE, label, front, image, size }) {
  const u = Math.min(w, height);
  const side = Math.round(u * (image ? 0.055 : 0.085));
  const face = { w: w - side * 2, h: Math.round(height * (image ? 0.85 : 0.74)) };
  const dark = color === SLATE || color === RED;
  return h(
    "div",
    {
      key: `${x},${y}`,
      style: box(x, y, w, height, {
        borderRadius: u * 0.13,
        background: `linear-gradient(${shade(color, 0.74)} 60%, ${shade(color, 0.58)})`,
      }),
    },
    h(
      "div",
      {
        key: "face",
        style: box(side, Math.round(height * 0.025), face.w, face.h, {
          overflow: "hidden",
          boxSizing: "border-box",
          borderRadius: u * 0.11,
          padding: image ? 0 : `${u * 0.03}px ${u * 0.11}px`,
          background: `linear-gradient(90deg, ${shade(color, 0.93)}, ${color} 22%, ${color} 78%, ${shade(color, 0.93)})`,
          color: dark ? "#fff" : INK,
          fontWeight: 700,
          fontSize: size ?? u * 0.31,
          lineHeight: 1.15,
        }),
      },
      image
        ? h("img", {
            src: image,
            width: face.w,
            height: face.h,
            style: { position: "absolute", left: 0, top: 0 },
          })
        : label,
    ),
    front &&
      h(
        "div",
        {
          key: "front",
          style: box(0, Math.round(height * 0.775), w, height * 0.2, {
            justifyContent: "center",
            color: dark ? "#fff" : INK,
            fontWeight: 700,
            fontSize: u * 0.17,
            lineHeight: 1,
          }),
        },
        front,
      ),
  );
}

/** Every key on the homepage keyboard, `u` pixels to a normal key. */
function keys(/** @type {number} */ u, /** @type {string | undefined} */ lit) {
  return rows.flatMap((row, r) => {
    let x = 0;
    return row.map((key) => {
      x += ((key.gap ?? 0) * u) / 4;
      const w = ((key.width ?? 4) * u) / 4;
      const left = x;
      x += w;
      const wordy = key.label.length > 1 && key.kind !== "year";
      return {
        code: key.code,
        x: left,
        y: r * u,
        w,
        node: (/** @type {number} */ dx, /** @type {number} */ dy) =>
          cap({
            x: left + dx + u * 0.03,
            y: r * u + dy + u * 0.03,
            w: w - u * 0.06,
            h: u * 0.94,
            color: key.code === lit ? RED : (KEY_COLORS[key.kind ?? ""] ?? WHITE),
            label: key.label,
            front: key.front,
            size: wordy ? u * 0.2 : undefined,
          }),
      };
    });
  });
}

const plate = (
  /** @type {number} */ left,
  /** @type {number} */ top,
  /** @type {number} */ width,
  /** @type {number} */ height,
  /** @type {React.ReactNode} */ children,
) =>
  h(
    "div",
    {
      key: "plate",
      style: box(left, top, width, height, {
        overflow: "hidden",
        borderRadius: 34,
        background: CASE,
      }),
    },
    children,
  );

/** @param {ReturnType<typeof cardArt>} art @param {string} title */
async function drawArt({ kind, srcs, colors, position }, title) {
  if (kind === "board") {
    const u = 72,
      edge = 26;
    return plate(
      (W - u * 15) / 2 - edge,
      258,
      u * 15 + edge * 2,
      u * 6 + edge * 2,
      keys(u, undefined).map((key) => key.node(edge, edge)),
    );
  }
  if (kind === "wall")
    return Promise.all(
      srcs.map(async (src, i) =>
        cap({
          x: 584 + (i % 3) * 196,
          y: 56 + Math.floor(i / 3) * 176,
          w: 186,
          h: 166,
          color: colors[i],
          image: await picture(src, 168, 141),
        }),
      ),
    );
  if (kind === "picture")
    return cap({
      x: 584,
      y: 76,
      w: 568,
      h: 478,
      color: colors[0],
      image: await picture(srcs[0], 516, 406, position),
    });
  const letter = title.toUpperCase().match(/[A-Z0-9]/)?.[0] ?? "N";
  const code = /\d/.test(letter) ? `Digit${letter}` : `Key${letter}`;
  const u = 270;
  const all = keys(u, code);
  const lit = all.find((key) => key.code === code) ?? all[0];
  const panel = { x: 620, y: -40, w: 640, h: 710 };
  const dx = 285 - (lit.x + lit.w / 2),
    dy = panel.h / 2 - (lit.y + u / 2);
  return plate(
    panel.x,
    panel.y,
    panel.w,
    panel.h,
    all
      .filter(
        (key) =>
          key.x + key.w + dx > 0 &&
          key.x + dx < panel.w &&
          key.y + u + dy > 0 &&
          key.y + dy < panel.h,
      )
      .map((key) => key.node(dx, dy)),
  );
}

const mark = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="104" height="104"><rect x="1" y="1" width="30" height="30" rx="7" fill="${shade(RED, 0.62)}"/><rect x="4" y="2.5" width="24" height="22" rx="5" fill="${RED}"/><path d="M11.5 19V9.5M11.5 13.4c0-2.2 1.8-3.9 4.2-3.9 2.7 0 4.3 1.7 4.3 4.3V19" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
).toString("base64")}`;
const brand = h(
  "div",
  {
    key: "brand",
    style: {
      display: "flex",
      alignItems: "center",
      fontSize: 34,
      fontWeight: 800,
      letterSpacing: "-0.7px",
    },
  },
  h("img", { key: "mark", src: mark, width: 52, height: 52, style: { marginRight: 15 } }),
  "nearbycoder",
);

/** The word on the little key at the bottom of a card. */
function sectionFor(/** @type {string} */ path) {
  const [, root] = path.split("/");
  /** @type {Record<string, string>} */
  const names = {
    articles: "Stories",
    projects: "Projects",
    games: "Games",
    layoff: "Layoff Log",
    lab: "Lab",
    technologies: "Technologies",
    topics: "Topics",
    postmortems: "Postmortems",
  };
  return names[root];
}

/** Keeps the sentences that fit, or cuts the first one at a word. */
function shorten(/** @type {string} */ text, /** @type {number} */ max) {
  if (text.length <= max) return text;
  const whole = text.slice(0, max + 1).match(/^.*[.!?](?= )/)?.[0];
  if (whole && whole.length > 30) return whole;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "")}…`;
}

/** @type {import("astro-opengraph-images").RenderFunction} */
export async function renderNearbycoderOg({ title, description, pathname }) {
  const path = cardPath(pathname);
  const name = title.replace(/ · Josh Hamilton$/, "");
  const art = await drawArt(cardArt(pathname), name);
  const root = {
    width: W,
    height: H,
    display: "flex",
    position: "relative",
    overflow: "hidden",
    background: DESK,
    color: INK,
    fontFamily: "National Park",
  };
  if (path === "/")
    return h("div", { style: root }, [
      h(
        "div",
        { key: "words", style: box(60, 46, 1080, 190, { flexDirection: "column" }) },
        brand,
        h(
          "div",
          {
            key: "title",
            style: {
              marginTop: 18,
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: "-3px",
              lineHeight: 1,
            },
          },
          "Go on. Press something.",
        ),
      ),
      art,
    ]);

  const longest = Math.max(...name.split(/[\s-]+/).map((word) => word.length));
  const size = Math.min(
    name.length > 52 ? 54 : name.length > 26 ? 64 : 84,
    Math.floor(490 / (longest * 0.6)),
  );
  const section = sectionFor(path);
  return h("div", { style: root }, [
    h(
      "div",
      {
        key: "words",
        style: box(56, 50, 496, H - 104, {
          flexDirection: "column",
          justifyContent: "space-between",
        }),
      },
      brand,
      h(
        "div",
        { key: "copy", style: { display: "flex", flexDirection: "column" } },
        h(
          "div",
          {
            key: "title",
            style: {
              display: "flex",
              fontSize: size,
              fontWeight: 800,
              letterSpacing: `${-size / 45}px`,
              lineHeight: 1.03,
            },
          },
          name,
        ),
        description &&
          name.length <= 52 &&
          h(
            "div",
            {
              key: "description",
              style: {
                display: "flex",
                marginTop: 18,
                fontFamily: "Atkinson",
                fontSize: 27,
                lineHeight: 1.36,
                color: "#3a3115",
              },
            },
            shorten(description, 140),
          ),
      ),
      h(
        "div",
        {
          key: "footer",
          style: {
            display: "flex",
            alignItems: "center",
            fontFamily: "Atkinson",
            fontSize: 25,
            fontWeight: 600,
          },
        },
        section &&
          h(
            "div",
            {
              key: "section",
              style: {
                display: "flex",
                marginRight: 18,
                padding: "7px 18px 9px",
                borderRadius: 11,
                background: SLATE,
                boxShadow: `0 6px 0 ${shade(SLATE, 0.55)}`,
                color: "#fff",
                fontFamily: "National Park",
                fontWeight: 700,
              },
            },
            section,
          ),
        "nearbycoder.com",
      ),
    ),
    art,
  ]);
}
