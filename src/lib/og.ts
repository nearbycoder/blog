import { accentHex } from "./accents";

const escape = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );
function wrap(text: string, max: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if (line && `${line} ${word}`.length > max) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}
/** Standalone SVG cards. The PNGs pages link to come from opengraph-renderer.js. */
export function renderOgSvg({
  title,
  description,
  eyebrow = "nearbycoder",
  footer = "Josh Hamilton",
  accent = "red",
}: {
  title: string;
  description: string;
  eyebrow?: string;
  footer?: string;
  accent?: string;
}) {
  const size = title.length > 60 ? 54 : 66;
  const lines = wrap(title, Math.floor(1010 / (size * 0.54))).slice(0, 4);
  const top = 196;
  const below = top + lines.length * (size + 6) + 8;
  const display = "'National Park',ui-rounded,system-ui,sans-serif";
  const body = "'Atkinson Hyperlegible Next',system-ui,sans-serif";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#ffc21a"/><rect x="44" y="36" width="1112" height="552" rx="58" fill="${accentHex(accent)}"/><rect x="44" y="36" width="1112" height="552" rx="58" fill="#000" fill-opacity=".34"/><rect x="72" y="46" width="1056" height="468" rx="46" fill="#fbfbf8"/><g fill="#17181c" font-family="${display}"><text x="112" y="116" font-size="30" font-weight="700" fill="#626773">${escape(eyebrow)}</text>${lines.map((line, index) => `<text x="112" y="${top + index * (size + 6)}" font-size="${size}" font-weight="800">${escape(line)}</text>`).join("")}<text x="112" y="562" font-size="28" font-weight="700" fill="#fff">${escape(footer)}</text><text x="1088" y="562" text-anchor="end" font-size="28" font-weight="700" fill="#fff">nearbycoder.com</text></g><g fill="#4a4e58" font-family="${body}" font-size="27">${wrap(
    description,
    76,
  )
    .slice(0, Math.max(0, Math.floor((506 - below) / 36)))
    .map(
      (line, index) =>
        `<text x="112" y="${below + index * 36}">${escape(line)}</text>`,
    )
    .join("")}</g></svg>`;
}
