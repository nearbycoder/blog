import { getPublishedWork, isGame, type WorkEntry } from "./work";

export const technologySlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/#/g, "-sharp")
    .replace(/\+/g, "-plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type TechnologyGroup = {
  name: string;
  slug: string;
  entries: WorkEntry[];
  projects: WorkEntry[];
  games: WorkEntry[];
};

let technologiesCache: Promise<TechnologyGroup[]> | null = null;

export function getTechnologies(): Promise<TechnologyGroup[]> {
  if (!import.meta.env.PROD || !technologiesCache) {
    technologiesCache = (async () => {
      const work = (await getPublishedWork()).sort(
        (a, b) =>
          b.data.year.localeCompare(a.data.year) ||
          a.data.title.localeCompare(b.data.title),
      );
      const byName = new Map<
        string,
        { entries: WorkEntry[]; projects: WorkEntry[]; games: WorkEntry[] }
      >();
      for (const entry of work) {
        const game = isGame(entry);
        for (const name of new Set(entry.data.stack)) {
          let group = byName.get(name);
          if (!group) {
            group = { entries: [], projects: [], games: [] };
            byName.set(name, group);
          }
          group.entries.push(entry);
          if (game) group.games.push(entry);
          else group.projects.push(entry);
        }
      }
      const slugs = new Set<string>();
      return [...byName.keys()].sort().map((name) => {
        const slug = technologySlug(name);
        if (!slug || slugs.has(slug))
          throw Error(`Technology slug collision: ${name}`);
        slugs.add(slug);
        const group = byName.get(name)!;
        return {
          name,
          slug,
          entries: group.entries,
          projects: group.projects,
          games: group.games,
        };
      });
    })();
  }
  return technologiesCache;
}

/** "3 projects and 2 games", leaving out whichever is empty. */
export function describeTechnologyCount(technology: {
  projects: unknown[];
  games: unknown[];
}) {
  const count = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;
  return [
    technology.projects.length && count(technology.projects.length, "project"),
    technology.games.length && count(technology.games.length, "game"),
  ]
    .filter(Boolean)
    .join(" and ");
}
