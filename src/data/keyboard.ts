/**
 * The homepage keyboard. Widths are in quarter units, so a normal key is 4 and
 * every row adds up to 60. Letters launch builds, the number row is work
 * history, and the top row is one key per year.
 */
export type Key = {
  /** A KeyboardEvent.code, so real key presses find the drawn key. */
  code: string;
  label: string;
  width?: number;
  /** Quarter units of empty plate before this key. */
  gap?: number;
  kind?: "alpha" | "mod" | "accent" | "year" | "job" | "space";
  /** Printed on the front face of the cap. */
  front?: string;
  /** What a screen reader hears. */
  name?: string;
  href?: string;
};

export const firstYear = 2015;
export const years = Array.from({ length: 12 }, (_, i) => firstYear + i);

/** Short enough for the front of a keycap, in the order of `site.work`. */
export const jobLegends = [
  "Harness",
  "Augment",
  "Token",
  "Hydrant",
  "Kodable",
  "Tempest",
  "Kazoo",
  "Munsters",
  "Fabricut",
  "Hostek",
];

const letters = (row: string): Key[] =>
  [...row].map((letter) => ({
    code: `Key${letter}`,
    label: letter,
    kind: "alpha",
  }));

export const rows: Key[][] = [
  [
    { code: "Escape", label: "Esc", kind: "accent", front: "clear" },
    ...years.map((year, i): Key => ({
      code: `Year${year}`,
      label: `’${String(year).slice(2)}`,
      kind: "year",
      gap: i % 4 === 0 ? 1 : 0,
    })),
  ],
  [
    { code: "Backquote", label: "`", front: "lights", name: "Lights" },
    ...jobLegends.map((front, i): Key => ({
      code: `Digit${(i + 1) % 10}`,
      label: String((i + 1) % 10),
      kind: "job",
      front,
    })),
    { code: "Minus", label: "-", front: "oldest", name: "Oldest build" },
    { code: "Equal", label: "=", front: "newest", name: "Newest build" },
    { code: "Backspace", label: "Back", width: 8, kind: "mod" },
  ],
  [
    {
      code: "Tab",
      label: "Tab",
      width: 6,
      kind: "mod",
      front: "kind",
      name: "Switch between everything, games, software and stories",
    },
    ...letters("QWERTYUIOP"),
    { code: "BracketLeft", label: "[", front: "prev", name: "Previous result" },
    { code: "BracketRight", label: "]", front: "next", name: "Next result" },
    {
      code: "Backslash",
      label: "\\",
      width: 6,
      kind: "mod",
      front: "story",
      name: "A random story",
    },
  ],
  [
    {
      code: "CapsLock",
      label: "Caps",
      width: 7,
      kind: "mod",
      front: "listen",
      name: "Listen to my real keyboard",
    },
    ...letters("ASDFGHJKL"),
    { code: "Semicolon", label: ";", name: "Semicolon" },
    { code: "Quote", label: "’", front: "about", name: "About Josh" },
    { code: "Enter", label: "Enter", width: 9, kind: "accent", front: "open" },
  ],
  [
    {
      code: "ShiftLeft",
      label: "Shift",
      width: 9,
      kind: "mod",
      front: "colors",
      name: "Change the keycap colors",
    },
    ...letters("ZXCVBNM"),
    { code: "Comma", label: ",", front: "coffee", name: "Buy me a coffee" },
    { code: "Period", label: ".", front: "now", name: "What I’m doing now" },
    { code: "Slash", label: "/", front: "search", name: "Search the site" },
    {
      code: "ShiftRight",
      label: "Shift",
      width: 7,
      kind: "mod",
      front: "help",
      name: "Keyboard help",
    },
    { code: "ArrowUp", label: "↑", kind: "mod", name: "Previous result" },
  ],
  [
    { code: "Go1", label: "Stories", width: 5, kind: "mod", href: "/articles" },
    {
      code: "Go2",
      label: "Projects",
      width: 5,
      kind: "mod",
      href: "/projects",
    },
    { code: "Go3", label: "Games", width: 5, kind: "mod", href: "/games" },
    {
      code: "Space",
      label: "surprise me",
      width: 25,
      kind: "space",
      name: "Surprise me",
    },
    { code: "Go4", label: "Lab", kind: "mod", href: "/lab" },
    {
      code: "Go5",
      label: "OS",
      kind: "mod",
      href: "/desktop",
      name: "Desktop",
    },
    { code: "ArrowLeft", label: "←", kind: "mod", name: "Previous result" },
    { code: "ArrowDown", label: "↓", kind: "mod", name: "Next result" },
    { code: "ArrowRight", label: "→", kind: "mod", name: "Next result" },
  ],
];
