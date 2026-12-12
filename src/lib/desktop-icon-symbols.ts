import files from "@tabler/icons/outline/files.svg?raw";
import folder from "@tabler/icons/outline/folder.svg?raw";
import writing from "@tabler/icons/outline/file-text.svg?raw";
import code from "@tabler/icons/outline/code.svg?raw";
import journal from "@tabler/icons/outline/notebook.svg?raw";
import lab from "@tabler/icons/outline/flask.svg?raw";
import globe from "@tabler/icons/outline/world.svg?raw";
import close from "@tabler/icons/outline/x.svg?raw";
import minimize from "@tabler/icons/outline/minus.svg?raw";
import maximize from "@tabler/icons/outline/square.svg?raw";
import search from "@tabler/icons/outline/search.svg?raw";
import external from "@tabler/icons/outline/arrow-up-right.svg?raw";
import desktop from "@tabler/icons/outline/device-desktop.svg?raw";
import reset from "@tabler/icons/outline/layout.svg?raw";
import moon from "@tabler/icons/outline/sun-moon.svg?raw";
import game from "@tabler/icons/outline/device-gamepad-2.svg?raw";
import cards from "@tabler/icons/outline/cards.svg?raw";
import bug from "@tabler/icons/outline/bug.svg?raw";
import terminal from "@tabler/icons/outline/terminal-2.svg?raw";
import flag from "@tabler/icons/outline/flag.svg?raw";
import home from "@tabler/icons/outline/home.svg?raw";
import list from "@tabler/icons/outline/list.svg?raw";
import grid from "@tabler/icons/outline/layout-grid.svg?raw";
import apps from "@tabler/icons/outline/apps.svg?raw";
import chevronRight from "@tabler/icons/outline/chevron-right.svg?raw";
import chevronLeft from "@tabler/icons/outline/chevron-left.svg?raw";
import logout from "@tabler/icons/outline/logout.svg?raw";
import drive from "@tabler/icons/outline/device-sd-card.svg?raw";
import snake from "@tabler/icons/outline/route.svg?raw";
import pong from "@tabler/icons/outline/ball-tennis.svg?raw";
import puzzle from "@tabler/icons/outline/puzzle.svg?raw";
import calculator from "@tabler/icons/outline/calculator.svg?raw";
import palette from "@tabler/icons/outline/palette.svg?raw";
import timer from "@tabler/icons/outline/hourglass.svg?raw";
import checklist from "@tabler/icons/outline/checklist.svg?raw";
import markdown from "@tabler/icons/outline/markdown.svg?raw";
import braces from "@tabler/icons/outline/braces.svg?raw";
import exchange from "@tabler/icons/outline/arrows-exchange.svg?raw";
import clock from "@tabler/icons/outline/clock-hour-4.svg?raw";
import swatch from "@tabler/icons/outline/color-swatch.svg?raw";
import music from "@tabler/icons/outline/music.svg?raw";
import headphones from "@tabler/icons/outline/headphones.svg?raw";
import dice from "@tabler/icons/outline/dice.svg?raw";
import sudoku from "@tabler/icons/outline/grid-3x3.svg?raw";
import circles from "@tabler/icons/outline/circles.svg?raw";
import reversi from "@tabler/icons/outline/circle-half-2.svg?raw";
import letters from "@tabler/icons/outline/letter-case.svg?raw";
import keyboard from "@tabler/icons/outline/keyboard.svg?raw";
import cells from "@tabler/icons/outline/circles-relation.svg?raw";
import spiral from "@tabler/icons/outline/spiral.svg?raw";
import stopwatch from "@tabler/icons/outline/stopwatch.svg?raw";
import text from "@tabler/icons/outline/text-size.svg?raw";
import wheel from "@tabler/icons/outline/wheel.svg?raw";
import { svgSymbolBody } from "./icons";

/* Sculpted liquid-glass prism glyph for the Obsidian Atelier launcher. */
const sunburst =
  '<svg viewBox="0 0 24 24"><path d="M12 2.8 20.5 12 12 21.2 3.5 12Z"/><path d="M12 6.8 16.8 12 12 17.2 7.2 12Z" opacity="0.6"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg>';

const rawIcons = {
  sunburst,
  checklist,
  markdown,
  braces,
  exchange,
  clock,
  swatch,
  music,
  headphones,
  dice,
  sudoku,
  circles,
  reversi,
  letters,
  keyboard,
  cells,
  spiral,
  stopwatch,
  text,
  wheel,
  calculator,
  palette,
  timer,
  snake,
  pong,
  puzzle,
  home,
  list,
  grid,
  apps,
  chevronRight,
  chevronLeft,
  logout,
  drive,
  game,
  cards,
  bug,
  terminal,
  flag,
  files,
  folder,
  writing,
  code,
  journal,
  lab,
  globe,
  close,
  minimize,
  maximize,
  search,
  external,
  desktop,
  reset,
  moon,
} as const;

export type DesktopIconName = keyof typeof rawIcons;

export const desktopIconSymbols: Record<DesktopIconName, string> =
  Object.fromEntries(
    Object.entries(rawIcons).map(([name, raw]) => [name, svgSymbolBody(raw)]),
  ) as Record<DesktopIconName, string>;
