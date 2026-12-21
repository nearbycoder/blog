import { site } from "../data/site";
import { capSets } from "../lib/cap-sets";
import {
  currentCaps,
  currentSwitch,
  gust,
  loadLaunchables,
  reducedMotion,
  remember,
  setCaps,
  setSwitch,
  switches,
  thock,
  type Launchable,
} from "../lib/keyboard-client";

const board = document.querySelector<HTMLElement>("[data-board]")!;
const plate = board.querySelector<HTMLElement>("[data-plate]")!;
const screen = board.querySelector<HTMLElement>("[data-screen]")!;
const part = <T extends HTMLElement = HTMLElement>(name: string) =>
  board.querySelector<T>(`[data-${name}]`)!;
const ui = {
  mode: part("mode"),
  count: part("count"),
  listen: part("listen"),
  buffer: part("buffer"),
  ghost: part("ghost"),
  open: part<HTMLAnchorElement>("open"),
  title: part("title"),
  note: part("note"),
  about: part("about"),
  shot: part("shot"),
  image: part<HTMLImageElement>("image"),
  next: part("next"),
  tape: part("tape"),
  say: part("say"),
  knob: part("knob"),
  knobLabel: part("knob-label"),
};
const keys = new Map(
  [...plate.querySelectorAll<HTMLElement>("[data-code]")].map((el) => [
    el.dataset.code!,
    el,
  ]),
);

/* ── State ── */
const kinds = [
  { label: "Everything", test: () => true },
  { label: "Games", test: (item: Item) => item.kind === "game" },
  { label: "Software", test: (item: Item) => item.kind === "software" },
  { label: "Stories", test: (item: Item) => item.kind === "story" },
];
type Item = Launchable & { plain: string; starts: number[] };
let items: Item[] = [];
let buffer = "";
let kind = 0;
let results: Item[] = [];
let selected = 0;
let listening = remember("listen") !== "off";
let onScreen = false;
let demo: AbortController | undefined;

const idle = {
  title: ui.title.textContent!,
  note: ui.note.textContent!,
  about: ui.about.textContent!,
  count: ui.count.textContent!,
  ghost: ui.ghost.textContent!,
};
const plain = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]/g, "");

let ready: Promise<void> | undefined;
function load() {
  ready ??= loadLaunchables()
    .then((list) => {
      items = list.map((item) => {
        // Compact offsets of each word, so "beet" finds "Super Beet Boy".
        let length = 0;
        const starts: number[] = [];
        for (const word of item.title.split(/[\s:\-.]+/)) {
          const compact = plain(word);
          if (compact) starts.push(length);
          length += compact.length;
        }
        return { ...item, plain: plain(item.title), starts };
      });
    })
    .catch(() => {
      ready = undefined;
      show({
        title: "The launcher didn’t load.",
        note: "Check the connection, then press a key to try again.",
        about: "Everything is still in Projects and Games below.",
      });
    });
  return ready;
}

/* ── Screen ── */
type Message = {
  title: string;
  note?: string;
  about?: string;
  href?: string;
  count?: string;
};
function setTarget(href?: string) {
  if (href) ui.open.href = href;
  else ui.open.removeAttribute("href");
  ui.open.target = href?.startsWith("http") ? "_blank" : "";
  ui.open.rel = href?.startsWith("http") ? "noreferrer" : "";
}
function show(message: Message, view = "message") {
  results = [];
  screen.dataset.view = view;
  ui.title.textContent = message.title;
  ui.note.textContent = message.note ?? "";
  ui.about.textContent = message.about ?? "";
  ui.count.textContent = message.count ?? idle.count;
  ui.buffer.textContent = buffer;
  ui.ghost.textContent = buffer || view !== "idle" ? "" : idle.ghost;
  ui.shot.hidden = true;
  ui.tape.hidden = true;
  ui.next.replaceChildren();
  setTarget(message.href);
  hint();
  if (view !== "idle" && !demo)
    ui.say.textContent = [message.title, message.note, message.about]
      .filter(Boolean)
      .join(" ");
}
const reset = () => {
  buffer = "";
  show(idle, "idle");
};

const month = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
/** The untyped rest of a title, for inline completion. */
function rest(title: string) {
  let need = plain(buffer).length;
  let at = 0;
  while (at < title.length && need > 0) if (plain(title[at++])) need--;
  return title.slice(at);
}
function render(count: string) {
  const item = results[selected];
  if (!item) return;
  screen.dataset.view = "result";
  ui.count.textContent = count;
  ui.buffer.textContent = buffer;
  ui.ghost.textContent =
    buffer && item.plain.startsWith(plain(buffer)) ? rest(item.title) : "";
  ui.title.textContent = item.title;
  ui.note.textContent = [
    { game: "Game", software: "Software", story: "Story" }[item.kind],
    item.note,
    item.date && month.format(new Date(item.date)),
  ]
    .filter(Boolean)
    .join(" · ");
  ui.about.textContent = item.about;
  ui.tape.hidden = true;
  ui.shot.hidden = !item.image;
  screen.style.setProperty("--shot", item.color);
  if (item.image && ui.image.getAttribute("src") !== item.image)
    ui.image.src = item.image;
  setTarget(item.url);
  ui.next.replaceChildren(
    ...results.slice(selected + 1, selected + 5).map((next, i) => {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = next.title;
      button.style.setProperty("--dot", next.color);
      button.addEventListener("click", () => {
        selected += i + 1;
        render(count);
      });
      li.append(button);
      return li;
    }),
  );
  if (!demo)
    ui.say.textContent = `${item.title}. ${selected + 1} of ${results.length}.`;
}

/* ── Searching ── */
function find(text: string) {
  const query = plain(text);
  if (!query) return [];
  const scored: [number, Item][] = [];
  for (const item of items) {
    if (!kinds[kind].test(item)) continue;
    let score = -1;
    if (item.plain.startsWith(query)) score = 0;
    else if (query.length > 1) {
      if (item.starts.some((start) => item.plain.startsWith(query, start)))
        score = 1;
      else if (
        query.length > 2 &&
        plain(`${item.note} ${item.tags}`).includes(query)
      )
        score = 2;
    }
    if (score >= 0) scored.push([score, item]);
  }
  // Lean towards builds; the list already runs newest first within each kind.
  const rank = ([score, item]: [number, Item]) =>
    score + (item.kind === "story" ? 1.5 : 0);
  return scored.sort((a, b) => rank(a) - rank(b)).map(([, item]) => item);
}
/** Light the letters that would keep narrowing the search. */
function hint() {
  const query = plain(buffer);
  const letters = new Set<string>();
  if (query && results.length > 1)
    for (const item of results)
      for (const start of item.starts)
        if (item.plain.startsWith(query, start)) {
          const next = item.plain[start + query.length];
          if (next) letters.add(next.toUpperCase());
        }
  plate.toggleAttribute("data-hinting", letters.size > 0);
  for (const [code, el] of keys)
    if (code.startsWith("Key"))
      el.toggleAttribute("data-lit", letters.has(code.slice(3)));
}
const words: Record<string, () => void> = {
  tulsa: () => {
    tornado();
    show({
      title: reducedMotion.matches
        ? "That’s just the siren test."
        : "Take cover!",
      note: "Tulsa, Oklahoma. We check the radar a lot.",
      about: reducedMotion.matches
        ? "Reduced motion is on, so the keys are staying put."
        : "Everyone else is on the porch watching.",
    });
  },
  rgb: () => {
    const on = plate.toggleAttribute("data-rgb");
    show({
      title: on ? "Frames per second: up 12%." : "Lights off.",
      note: on ? "That’s how RGB works." : "Back to being an adult.",
      about: "Type it again to change your mind.",
    });
  },
  hello: () =>
    show({
      title: "Hi, I’m Josh.",
      note: "I make software for a living and games because I can’t stop.",
      about: "Press Enter to read the longer version.",
      href: "/about",
    }),
  sudo: () =>
    show({
      title: "visitor is not in the sudoers file.",
      note: "This incident will be reported.",
      about: "It won’t. There’s nobody to report it to.",
    }),
  vim: () =>
    show({
      title: "You’re in vim now.",
      note: "Press Esc to get out.",
      about: "It actually works here.",
    }),
  coffee: () => coffee(),
};
function search() {
  const word = words[plain(buffer)];
  if (word) return word();
  if (!items.length) {
    ui.buffer.textContent = buffer;
    ui.ghost.textContent = "";
    void load().then(() => items.length && buffer && search());
    return;
  }
  results = find(buffer);
  selected = 0;
  if (!results.length) {
    show({
      title: `No “${buffer.toLowerCase()}” yet.`,
      note:
        kind === 0
          ? "I haven’t built that one."
          : `Nothing in ${kinds[kind].label.toLowerCase()}. Press Tab to widen the search.`,
      about: "Backspace takes a letter off.",
    });
    if (!reducedMotion.matches)
      screen.animate(
        [0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })),
        { duration: 260 },
      );
    return;
  }
  render(results.length === 1 ? "1 match" : `${results.length} matches`);
  hint();
}
function type(character: string) {
  if (buffer.length >= 22) return;
  buffer += character;
  search();
}
async function present(
  pick: (list: Item[]) => Item[],
  count: (n: number) => string,
  start = 0,
) {
  buffer = "";
  await load();
  if (!items.length) return;
  results = pick(items);
  selected = Math.min(start, results.length - 1);
  if (results.length) render(count(results.length));
  hint();
}
const builds = (list: Item[]) => list.filter((item) => item.kind !== "story");

/* ── What each key does ── */
function step(by: number) {
  if (!results.length) return;
  selected = (selected + by + results.length) % results.length;
  render(ui.count.textContent!);
}
function coffee() {
  show({
    title: "A comma is a short pause.",
    note: "So is a coffee. Press Enter to buy me one.",
    about: "Everything here stays free either way.",
    href: site.coffee,
  });
}
function job(index: number) {
  const entry = site.work[index];
  buffer = "";
  show(
    {
      title: entry.company,
      note: `${entry.role} · ${entry.range}`,
      about: "Press Enter for the whole résumé.",
      count: index === 0 ? "Where I work now" : `Job ${10 - index} of 10`,
      href: "/resume",
    },
    "job",
  );
  ui.tape.hidden = false;
  for (const bar of ui.tape.children as HTMLCollectionOf<HTMLElement>)
    bar.toggleAttribute("data-on", bar.dataset.company === entry.company);
}
function year(value: number) {
  const count = keys.get(`Year${value}`)!.querySelector("small")!.textContent;
  if (count === "0") {
    buffer = "";
    show({
      title: `${value} is a blank key.`,
      note: "No public builds from that year.",
      about: "I was at FireHydrant, building there instead.",
      count: `${value} · 0 builds`,
    });
    return;
  }
  void present(
    (list) => builds(list).filter((item) => item.year === value),
    (n) => `${value} · ${n} ${n === 1 ? "build" : "builds"}`,
  );
}
function surprise(from = builds) {
  void present(
    (list) => {
      const pool = from(list).filter((item) => item.image);
      const at = Math.floor(Math.random() * pool.length);
      return [...pool.slice(at), ...pool.slice(0, at)];
    },
    () => (from === builds ? "Picked for you" : "A story, at random"),
  );
}
function openSelected() {
  if (!ui.open.hasAttribute("href")) {
    if (screen.dataset.view === "idle") surprise();
    return;
  }
  ui.open.click();
}
function updateListen() {
  keys.get("CapsLock")!.toggleAttribute("data-led", listening);
  keys.get("CapsLock")!.setAttribute("aria-pressed", String(listening));
  ui.listen.textContent = listening ? "Real keys on" : "Real keys off";
}
function updateKnob() {
  const name = currentSwitch();
  ui.knobLabel.textContent = name;
  ui.knob.setAttribute("aria-label", `Switch sound: ${name}`);
  ui.knob.style.setProperty(
    "--turn",
    `${switches.indexOf(name) * 70 - 105}deg`,
  );
}
function updateSwatches() {
  const active = capSets[currentCaps()].id;
  for (const swatch of document.querySelectorAll<HTMLElement>("[data-cap-set]"))
    swatch.setAttribute(
      "aria-pressed",
      String(swatch.dataset.capSet === active),
    );
}
const actions: Record<string, () => void> = {
  Escape: reset,
  Backspace: () => {
    buffer = buffer.slice(0, -1);
    if (buffer) search();
    else reset();
  },
  Enter: openSelected,
  Space: () => surprise(),
  Tab: () => {
    kind = (kind + 1) % kinds.length;
    ui.mode.textContent = kinds[kind].label;
    if (buffer) search();
    else ui.say.textContent = `Searching ${kinds[kind].label.toLowerCase()}.`;
  },
  CapsLock: () => {
    listening = !listening;
    remember("listen", listening ? "on" : "off");
    updateListen();
  },
  ShiftLeft: () => {
    const next = capSets[(currentCaps() + 1) % capSets.length];
    setCaps(next.id);
    ui.say.textContent = `${next.label} keycaps.`;
  },
  ShiftRight: () =>
    document.querySelector<HTMLElement>("[data-keyboard-help]")?.click(),
  Backquote: () => {
    const root = document.documentElement;
    const dark = getComputedStyle(root).colorScheme.includes("dark");
    root.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem("theme-preference", root.dataset.theme);
    } catch {}
    document.dispatchEvent(new Event("themechange"));
  },
  Minus: () =>
    void present(
      (list) =>
        builds(list)
          .filter((item) => item.date)
          .reverse(),
      () => "Oldest first",
    ),
  Equal: () => void present(builds, () => "Newest first"),
  Backslash: () =>
    surprise((list) => list.filter((item) => item.kind === "story")),
  BracketLeft: () => step(-1),
  BracketRight: () => step(1),
  ArrowLeft: () => step(-1),
  ArrowUp: () => step(-1),
  ArrowRight: () => step(1),
  ArrowDown: () => step(1),
  Semicolon: () =>
    show({
      title: "Found it!",
      note: "That’s the semicolon that broke the build.",
      about: "It was on the line above the one in the error.",
    }),
  Quote: () => words.hello(),
  Comma: coffee,
  Period: () =>
    show({
      title: "What I’m up to lately",
      note: "Press Enter for the Now page.",
      href: "/now",
    }),
  Slash: () =>
    document.querySelector<HTMLElement>("[data-command-trigger]")?.click(),
};
function act(code: string) {
  if (code.startsWith("Key")) type(code.slice(3));
  else if (code.startsWith("Year")) year(Number(code.slice(4)));
  else if (code.startsWith("Digit")) job((Number(code.slice(5)) + 9) % 10);
  else actions[code]?.();
}

/* ── Feel ── */
const width = (el: HTMLElement) =>
  Number(el.style.getPropertyValue("--w")) || 4;
function down(el: HTMLElement) {
  if (el.hasAttribute("data-down")) return;
  el.setAttribute("data-down", "");
  thock({ width: width(el) });
}
function up(el: HTMLElement) {
  if (!el.hasAttribute("data-down")) return;
  el.removeAttribute("data-down");
  thock({ width: width(el), up: true });
}
const releaseAll = () => {
  for (const el of keys.values()) el.removeAttribute("data-down");
};

plate.addEventListener("pointerdown", (event) => {
  const el = (event.target as Element).closest<HTMLElement>("[data-code]");
  if (!el || event.button !== 0) return;
  down(el);
  const release = () => {
    up(el);
    removeEventListener("pointerup", release);
    removeEventListener("pointercancel", release);
  };
  addEventListener("pointerup", release);
  addEventListener("pointercancel", release);
});
plate.addEventListener("click", (event) => {
  const el = (event.target as Element).closest<HTMLElement>("[data-code]");
  if (!el) return;
  focusKey(el, false);
  if (el instanceof HTMLAnchorElement) return;
  // Clicks from Enter, Space or assistive tech never had a pointerdown.
  if (event.detail === 0) {
    down(el);
    setTimeout(() => up(el), 110);
  }
  act(el.dataset.code!);
});

/* One tab stop, then arrow keys move around the board. */
const stops = [...keys.values(), ui.knob];
function focusKey(el: HTMLElement, move = true) {
  for (const stop of stops) stop.tabIndex = stop === el ? 0 : -1;
  if (move) el.focus();
}
plate.addEventListener("keydown", (event) => {
  const from = document.activeElement as HTMLElement;
  if (!stops.includes(from) || event.altKey || event.ctrlKey || event.metaKey)
    return;
  const [dx, dy] = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  }[event.key] ?? [0, 0];
  if (!dx && !dy) return;
  event.preventDefault();
  event.stopPropagation();
  const a = from.getBoundingClientRect();
  const x = a.left + a.width / 2;
  const y = a.top + a.height / 2;
  let best: HTMLElement | undefined;
  let closest = Infinity;
  for (const stop of stops) {
    const b = stop.getBoundingClientRect();
    if (stop === from || !b.width) continue;
    const ox = b.left + b.width / 2 - x;
    const oy = b.top + b.height / 2 - y;
    if (dx ? ox * dx <= 2 : oy * dy <= 2) continue;
    const score = dx
      ? Math.abs(ox) + Math.abs(oy) * 6
      : Math.abs(oy) * 6 + Math.abs(ox);
    if (score < closest) [closest, best] = [score, stop];
  }
  if (best) focusKey(best);
});

/* ── The visitor’s own keyboard ── */
const typingInto = (target: EventTarget | null) =>
  target instanceof Element &&
  target.closest(
    'input,textarea,select,[contenteditable="true"],[role="combobox"]',
  );
document.addEventListener("keydown", (event) => {
  if (
    !listening ||
    !onScreen ||
    event.defaultPrevented ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    typingInto(event.target) ||
    document.querySelector("dialog[open]")
  )
    return;
  const { code, key } = event;
  const el = keys.get(code);
  if (!el || code === "Tab" || code === "CapsLock") return;
  const focused = (event.target as Element).closest?.("a,button");
  if (focused && (key === "Enter" || key === " ")) return;
  if (key === "?") return;
  const busy = screen.dataset.view !== "idle" || buffer;
  stopDemo();
  // Never take keys the page needs for itself.
  if (code === "Space" && !buffer) return;
  if (/^Arrow(Up|Down)$/.test(code)) return;
  if (/^(Arrow|Escape|Backspace|Enter)/.test(code) && !busy) return;
  if (code.startsWith("Shift")) return down(el);
  if (event.repeat && code !== "Backspace") return event.preventDefault();
  event.preventDefault();
  down(el);
  // Letters follow the visitor’s layout, not the physical position.
  if (/^[a-z]$/i.test(key)) type(key.toUpperCase());
  else if (/^[0-9]$/.test(key) && buffer) type(key);
  else if (code === "Space") {
    buffer += " ";
    ui.buffer.textContent = buffer;
    ui.ghost.textContent = "";
  } else act(code);
});
document.addEventListener("keyup", (event) => {
  const el = keys.get(event.code);
  if (el) up(el);
});
addEventListener("blur", releaseAll);
document.addEventListener("visibilitychange", releaseAll);

/* ── A twister ── */
function tornado() {
  if (reducedMotion.matches) return;
  const duration = 4200;
  gust(duration / 1000);
  const box = plate.getBoundingClientRect();
  const caps = [...plate.querySelectorAll<HTMLElement>(".key,.knob")].filter(
    (el) => el.offsetWidth,
  );
  plate.setAttribute("data-storm", "");
  const smooth = (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * (3 - 2 * x);
  };
  const runs = caps.map((el) => {
    const home = {
      x: el.offsetLeft + el.offsetWidth / 2,
      y: el.offsetTop + el.offsetHeight / 2,
    };
    const lift = Math.random();
    const phase = Math.random() * Math.PI * 2;
    const wait = Math.random() * 0.16;
    const frames = Array.from({ length: 37 }, (_, i) => {
      const t = i / 36;
      const pull =
        smooth((t - wait) / 0.2) * (1 - smooth((t - 0.72 - wait * 0.6) / 0.17));
      const angle = phase + t * Math.PI * (9 + (1 - lift) * 7);
      const radius = box.width * (0.03 + 0.34 * lift ** 1.6);
      const sway = Math.sin(t * Math.PI * 3) * box.width * 0.1;
      const x = box.width / 2 + sway * (0.4 + lift) + Math.cos(angle) * radius;
      const y =
        box.height * (1 - lift * 1.35) + Math.sin(angle) * radius * 0.16;
      const near = 0.72 + Math.sin(angle) * 0.2;
      return {
        transform: `translate(${((x - home.x) * pull).toFixed(1)}px,${((y - home.y) * pull).toFixed(1)}px) rotate(${(Math.sin(angle) * 70 * pull).toFixed(0)}deg) scale(${(1 + (near - 1) * pull).toFixed(2)})`,
      };
    });
    return el.animate(frames, { duration }).finished;
  });
  void Promise.allSettled(runs).then(() => {
    plate.removeAttribute("data-storm");
    thock({ width: 25 });
  });
}

/* ── Attract mode: a few names, once, until anyone touches anything ── */
const pause = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
async function attract() {
  if (reducedMotion.matches || demo) return;
  const run = (demo = new AbortController());
  const { signal } = run;
  try {
    await pause(1800, signal);
    await load();
    const names = ["bayshift", "midnight", "turfquake"].filter((name) =>
      items.some((item) => item.plain.startsWith(name)),
    );
    for (const name of names) {
      for (const letter of name.slice(0, 5).toUpperCase()) {
        while (!onScreen || document.hidden) await pause(400, signal);
        const el = keys.get(`Key${letter}`)!;
        el.setAttribute("data-down", "");
        type(letter);
        await pause(95, signal);
        el.removeAttribute("data-down");
        await pause(95, signal);
      }
      await pause(2600, signal);
      buffer = "";
      hint();
    }
    reset();
  } catch {
    return; // stopDemo() already put the board back.
  }
  if (demo === run) demo = undefined;
}
function stopDemo(keep = false) {
  if (!demo) return;
  const run = demo;
  demo = undefined;
  run.abort();
  releaseAll();
  buffer = "";
  // Someone reaching for the screen wants whatever it is showing.
  if (!keep) show(idle, "idle");
}
for (const type of ["pointerdown", "focusin"])
  board.addEventListener(
    type,
    (event) => stopDemo(screen.contains(event.target as Node)),
    { capture: true },
  );

/* ── Wiring ── */
ui.knob.addEventListener("click", () => {
  setSwitch(
    switches[(switches.indexOf(currentSwitch()) + 1) % switches.length],
  );
  updateKnob();
  thock();
  focusKey(ui.knob, false);
  ui.say.textContent = `${currentSwitch()} switches.`;
});
for (const swatch of document.querySelectorAll<HTMLElement>("[data-cap-set]"))
  swatch.addEventListener("click", () => setCaps(swatch.dataset.capSet!));
document.addEventListener("capschange", updateSwatches);
new IntersectionObserver(
  ([entry]) => {
    onScreen = entry.isIntersecting;
  },
  { threshold: 0.35 },
).observe(board);
board.addEventListener("pointerenter", () => void load(), { once: true });

updateListen();
updateKnob();
updateSwatches();
void attract();
