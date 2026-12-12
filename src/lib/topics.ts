import { getCollection, type CollectionEntry } from "astro:content";
import {
  isArticlePublished,
  compareArticlesByPublishDateDesc,
} from "./articles";

export const topicSlug = (tag: string) => encodeURIComponent(tag.toLowerCase());

type TopicGroup = {
  tag: string;
  slug: string;
  articles: CollectionEntry<"articles">[];
};

let topicsCache: Promise<TopicGroup[]> | null = null;

export function getTopics(): Promise<TopicGroup[]> {
  if (!import.meta.env.PROD || !topicsCache) {
    topicsCache = (async () => {
      const articles = (await getCollection("articles"))
        .filter((entry) => isArticlePublished(entry))
        .sort(compareArticlesByPublishDateDesc);
      const byTag = new Map<string, CollectionEntry<"articles">[]>();
      for (const entry of articles) {
        for (const tag of entry.data.tags) {
          let list = byTag.get(tag);
          if (!list) {
            list = [];
            byTag.set(tag, list);
          }
          list.push(entry);
        }
      }
      return [...byTag.keys()].sort().map((tag) => ({
        tag,
        slug: topicSlug(tag),
        articles: byTag.get(tag)!,
      }));
    })();
  }
  return topicsCache;
}
