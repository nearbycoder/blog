import search from "@tabler/icons/outline/search.svg?raw";
import theme from "@tabler/icons/outline/sun-moon.svg?raw";
import menu from "@tabler/icons/outline/menu-2.svg?raw";
import close from "@tabler/icons/outline/x.svg?raw";
import arrow from "@tabler/icons/outline/arrow-right.svg?raw";
import external from "@tabler/icons/outline/arrow-up-right.svg?raw";
import copy from "@tabler/icons/outline/copy.svg?raw";
import rss from "@tabler/icons/outline/rss.svg?raw";
import chevronDown from "@tabler/icons/outline/chevron-down.svg?raw";
import check from "@tabler/icons/outline/check.svg?raw";
import coffee from "@tabler/icons/outline/coffee.svg?raw";

/** Extract inner SVG geometry and strip Tabler's empty 24x24 bounding path. */
export function svgSymbolBody(raw: string): string {
  const inner = raw
    .replace(/^[\s\S]*?<svg[^>]*>/i, "")
    .replace(/<\/svg>\s*$/i, "")
    .replace(/<path\s+stroke="none"\s+d="M0 0h24v24H0z"\s+fill="none"\s*\/>/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return inner;
}

export const siteIcons = {
  search: svgSymbolBody(search),
  theme: svgSymbolBody(theme),
  menu: svgSymbolBody(menu),
  close: svgSymbolBody(close),
  arrow: svgSymbolBody(arrow),
  external: svgSymbolBody(external),
  copy: svgSymbolBody(copy),
  rss: svgSymbolBody(rss),
  chevronDown: svgSymbolBody(chevronDown),
  check: svgSymbolBody(check),
  coffee: svgSymbolBody(coffee),
} as const;

export type SiteIconName = keyof typeof siteIcons;
