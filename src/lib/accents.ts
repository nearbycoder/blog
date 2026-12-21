/** Keycap colors for the `accent` names used in project and game frontmatter. */
const accents: Record<string, string> = {
  amber: "#f5a623",
  orange: "#f47b20",
  sky: "#5bb8f0",
  violet: "#8b6cf0",
  indigo: "#5a63e8",
  lime: "#a4d433",
  yellow: "#f7d038",
  cyan: "#35c4d7",
  teal: "#1fa896",
  emerald: "#25b57a",
  pink: "#f277b5",
  red: "#e5432f",
  blue: "#3b7cf0",
  rose: "#f0567a",
  purple: "#a15be0",
  green: "#4cb04f",
  stone: "#a69c8d",
  fuchsia: "#d94fd0",
  slate: "#6b7a90",
  mist: "#b9c6d3",
};
export const accentHex = (name?: string) => accents[name ?? ""] ?? "#a69c8d";
