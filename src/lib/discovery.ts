import { getCollection, type CollectionEntry } from "astro:content";
import { isArticlePublished } from "./articles";
import { readingPaths } from "../data/reading-paths";

type ResolvedReadingPath = (typeof readingPaths)[number] & {
  entries: { entry: CollectionEntry<"articles">; note: string }[];
};

let readingPathsCache: Promise<ResolvedReadingPath[]> | null = null;

export function getReadingPaths(): Promise<ResolvedReadingPath[]> {
  if (!import.meta.env.PROD || !readingPathsCache) {
    readingPathsCache = (async () => {
      const articles = await getCollection("articles");
      const byId = new Map(articles.map((article) => [article.id, article]));
      const includeScheduled = !import.meta.env.PROD;
      return readingPaths
        .map((path) => ({
          ...path,
          entries: path.articles.flatMap((item) => {
            const entry = byId.get(item.id);
            if (!entry)
              throw new Error(`Missing reading-path article: ${item.id}`);
            return isArticlePublished(entry, { includeScheduled })
              ? [{ entry, note: item.note }]
              : [];
          }),
        }))
        .filter((path) => path.entries.length > 0);
    })();
  }
  return readingPathsCache;
}
