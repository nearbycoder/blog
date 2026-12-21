import {
  loadLaunchables,
  reducedMotion,
  thock,
  type Launchable,
} from "../lib/keyboard-client";

const root = document.querySelector<HTMLElement>("[data-wall-root]")!;
const wall = root.querySelector<HTMLElement>("[data-wall]")!;
const peek = {
  link: root.querySelector<HTMLAnchorElement>("[data-peek]")!,
  image: root.querySelector<HTMLImageElement>("[data-peek-image]")!,
  title: root.querySelector<HTMLElement>("[data-peek-title]")!,
  note: root.querySelector<HTMLElement>("[data-peek-note]")!,
  about: root.querySelector<HTMLElement>("[data-peek-about]")!,
};
const orderButtons = [
  ...document.querySelectorAll<HTMLButtonElement>("[data-order]"),
];

type Tile = {
  item: Launchable;
  el: HTMLElement;
  x: number;
  y: number;
  dip: number;
};
let tiles: Tile[] = [];
let active: Tile | undefined;

const hue = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const max = Math.max(r, g, b);
  const range = max - Math.min(r, g, b);
  // Greys sort after the rainbow.
  if (range < 45) return 400 + max;
  const h =
    max === r
      ? (g - b) / range
      : max === g
        ? 2 + (b - r) / range
        : 4 + (r - g) / range;
  return (h * 60 + 360) % 360;
};
/** Dark lettering except on the caps too deep to carry it. */
const ink = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return (r * 299 + g * 587 + b * 114) / 1000 < 122 ? "#fff" : "#17181c";
};
const legend = (title: string) => {
  const words = title
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .split(/[\s-]+/)
    .filter(Boolean);
  return (
    words.length > 1 ? words[0][0] + words[1][0] : title.slice(0, 2)
  ).toUpperCase();
};
const byName = (a: Tile, b: Tile) => a.item.title.localeCompare(b.item.title);
const orders: Record<
  string,
  { sort: (a: Tile, b: Tile) => number; group?: (tile: Tile) => string }
> = {
  date: {
    sort: (a, b) =>
      (a.item.year || 9999) - (b.item.year || 9999) ||
      a.item.date.localeCompare(b.item.date),
    group: (tile) =>
      tile.item.year ? `’${String(tile.item.year).slice(2)}` : "Now",
  },
  name: { sort: byName, group: (tile) => tile.item.title[0].toUpperCase() },
  kind: {
    sort: (a, b) => a.item.kind.localeCompare(b.item.kind) || byName(a, b),
    group: (tile) => (tile.item.kind === "game" ? "Games" : "Tools"),
  },
  color: {
    sort: (a, b) => hue(a.item.color) - hue(b.item.color) || byName(a, b),
  },
};

function measure() {
  for (const tile of tiles) {
    tile.x = tile.el.offsetLeft + tile.el.offsetWidth / 2;
    tile.y = tile.el.offsetTop + tile.el.offsetHeight / 2;
  }
}
function arrange(id: string, animate = true) {
  const { sort, group } = orders[id];
  const before = tiles.map((tile) => [tile.x, tile.y]);
  const list: HTMLElement[] = [];
  let last: string | undefined;
  for (const tile of [...tiles].sort(sort)) {
    const name = group?.(tile);
    if (name && name !== last) {
      const marker = document.createElement("li");
      marker.className = "wall-marker";
      marker.textContent = last = name;
      list.push(marker);
    }
    list.push(tile.el);
  }
  wall.replaceChildren(...list);
  measure();
  for (const button of orderButtons)
    button.setAttribute("aria-pressed", String(button.dataset.order === id));
  if (!animate || reducedMotion.matches) return;
  tiles.forEach((tile, i) => {
    const x = before[i][0] - tile.x;
    const y = before[i][1] - tile.y;
    if (x || y)
      tile.el.animate(
        [{ transform: `translate(${x}px,${y}px)` }, { transform: "none" }],
        {
          duration: 520 + Math.random() * 260,
          delay: Math.random() * 140,
          easing: "cubic-bezier(.2,.9,.25,1.08)",
          fill: "backwards",
        },
      );
  });
}

function show(tile: Tile) {
  if (tile === active) return;
  active?.el.removeAttribute("data-active");
  active = tile;
  tile.el.setAttribute("data-active", "");
  const { item } = tile;
  peek.link.href = item.url;
  peek.link.style.setProperty("--cap", item.color);
  peek.title.textContent = item.title;
  peek.note.textContent = [
    item.kind === "game" ? "Game" : "Software",
    item.note,
    item.year || "",
  ]
    .filter(Boolean)
    .join(" · ");
  peek.about.textContent = item.about;
  peek.image.hidden = !item.image;
  if (item.image) peek.image.src = item.image;
}

/** Keys near the pointer sink, as if a hand were resting on them. */
function dip(px: number, py: number) {
  for (const tile of tiles) {
    const near = Math.max(0, 1 - Math.hypot(tile.x - px, tile.y - py) / 92);
    const amount = Math.round(near * near * 10) / 10;
    if (amount === tile.dip) continue;
    if (amount > 0.5 && tile.dip <= 0.5) thock({ soft: true });
    tile.dip = amount;
    tile.el.style.setProperty("--dip", String(amount));
  }
}

function build(items: Launchable[]) {
  tiles = items
    .filter((item) => item.kind !== "story")
    .map((item) => {
      const el = document.createElement("li");
      const link = document.createElement("a");
      link.href = item.url;
      link.textContent = legend(item.title);
      link.setAttribute("aria-label", item.title);
      el.style.setProperty("--cap", item.color);
      el.style.setProperty("--ink", ink(item.color));
      el.append(link);
      return { item, el, x: 0, y: 0, dip: 0 };
    });
  const find = (target: EventTarget | null) => {
    const el = (target as Element | null)?.closest?.("li");
    return el ? tiles.find((tile) => tile.el === el) : undefined;
  };
  arrange("date", false);
  wall.setAttribute("data-ready", "");

  let frame = 0;
  let touched = false;
  wall.addEventListener("pointerover", (event) => {
    if (event.pointerType === "touch") return;
    const tile = find(event.target);
    if (tile) show(tile);
  });
  wall.addEventListener("focusin", (event) => {
    const tile = find(event.target);
    if (tile && !touched) show(tile);
  });
  wall.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || reducedMotion.matches || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const box = wall.getBoundingClientRect();
      dip(event.clientX - box.left, event.clientY - box.top);
    });
  });
  wall.addEventListener("pointerleave", () => {
    cancelAnimationFrame(frame);
    frame = 0;
    dip(-999, -999);
  });
  // A finger can’t hover: the first tap shows the build, the second opens it.
  wall.addEventListener("pointerdown", (event) => {
    touched = event.pointerType === "touch";
  });
  wall.addEventListener("click", (event) => {
    const tile = find(event.target);
    if (!tile || !touched || tile === active) return;
    event.preventDefault();
    thock();
    show(tile);
  });
  for (const button of orderButtons)
    button.addEventListener("click", () => arrange(button.dataset.order!));
  new ResizeObserver(measure).observe(wall);
}

new IntersectionObserver(
  (entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    loadLaunchables()
      .then(build)
      .catch(() => {
        const note = document.createElement("li");
        note.className = "wall-marker";
        note.textContent = "The wall didn’t load. The links below still work.";
        wall.replaceChildren(note);
      });
  },
  { rootMargin: "600px" },
).observe(root);
