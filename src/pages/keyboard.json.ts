import { getCollection } from "astro:content";
import { accentHex } from "../lib/accents";
import {
  compareArticlesByPublishDateDesc,
  isArticlePublished,
} from "../lib/articles";
import { articleImage, projectImage } from "../lib/media";
import {
  compareWorkByDate,
  getPublishedWork,
  isGame,
  workHref,
} from "../lib/work";

/** Everything the homepage keyboard and build wall can launch. */
export async function GET() {
  const includeScheduled = !import.meta.env.PROD;
  const builds = (await getPublishedWork()).sort(compareWorkByDate);
  const stories = (await getCollection("articles"))
    .filter((entry) => isArticlePublished(entry, { includeScheduled }))
    .sort(compareArticlesByPublishDateDesc);
  return new Response(
    JSON.stringify([
      ...builds.map((entry) => ({
        kind: isGame(entry) ? "game" : "software",
        title: entry.data.title,
        url: workHref(entry),
        image: projectImage(entry),
        date: entry.data.createdAt ?? "",
        year:
          Number((entry.data.createdAt ?? entry.data.year).slice(0, 4)) || 0,
        about: entry.data.summary,
        note:
          entry.collection === "games"
            ? entry.data.genre
            : entry.data.stack.slice(0, 3).join(", "),
        tags: entry.data.stack.join(" "),
        color: accentHex(entry.data.accent),
      })),
      ...stories.map((entry) => ({
        kind: "story",
        title: entry.data.title,
        url: `/articles/${entry.id}`,
        image: articleImage(entry),
        date: entry.data.date,
        year: Number(entry.data.date.slice(0, 4)),
        about: entry.data.description,
        note: entry.data.readTime ?? "Story",
        tags: (entry.data.tags ?? []).join(" "),
        color: "#f5a623",
      })),
    ]),
    { headers: { "Content-Type": "application/json; charset=utf-8" } },
  );
}
