import { getCollection } from "astro:content";
import { labs } from "../data/labs";
import { site } from "../data/site";
import {
  compareArticlesByPublishDateDesc,
  isArticlePublished,
} from "../lib/articles";
import { getReadingPaths } from "../lib/discovery";

export type CommandItem = {
  type: string;
  title: string;
  url: string;
  subtitle?: string;
  keywords?: string;
};

export async function GET() {
  const includeScheduled = !import.meta.env.PROD;
  const [articles, projects, games, layoffEntries, readingPaths, postmortems] =
    await Promise.all([
      getCollection("articles"),
      getCollection("projects"),
      getCollection("games"),
      getCollection("layoff"),
      getReadingPaths(),
      getCollection("postmortems"),
    ]);

  const items: CommandItem[] = [
    ...labs.map((lab) => ({
      type: "Experiment",
      title: lab.title,
      url: `/lab/${lab.slug}`,
      subtitle: lab.kind,
      keywords: lab.description,
    })),
    ...readingPaths.map((path) => ({
      type: "Reading path",
      title: path.title,
      url: `/start-here/${path.slug}`,
      subtitle: `${path.entries.length} stories`,
      keywords: path.description,
    })),
    ...postmortems
      .filter((entry) => !entry.data.draft)
      .map((entry) => ({
        type: "Postmortem",
        title: entry.data.title,
        url: `/postmortems/${entry.id}`,
        subtitle: entry.data.date,
        keywords: entry.data.description,
      })),
    { type: "Page", title: "Home", url: "/", subtitle: "Navigation" },
    ...[...site.nav, ...site.explore].map((item) => ({
      type: "Page",
      title: item.label,
      url: item.href,
      subtitle: "Navigation",
    })),
    {
      type: "Theme",
      title: "Light mode",
      url: "theme:light",
      subtitle: "Appearance",
      keywords: "theme appearance light mode",
    },
    {
      type: "Theme",
      title: "Dark mode",
      url: "theme:dark",
      subtitle: "Appearance",
      keywords: "theme appearance dark mode",
    },
    {
      type: "Theme",
      title: "System theme",
      url: "theme:system",
      subtitle: "Appearance",
      keywords: "theme appearance system mode",
    },
    ...articles
      .filter((entry) => isArticlePublished(entry, { includeScheduled }))
      .sort(compareArticlesByPublishDateDesc)
      .map((entry) => ({
        type: "Article",
        title: entry.data.title,
        url: `/articles/${entry.id}`,
        subtitle: [entry.data.date, entry.data.readTime]
          .filter(Boolean)
          .join(" · "),
        keywords: [entry.data.description, ...(entry.data.tags ?? [])].join(
          " ",
        ),
      })),
    ...projects
      .filter((entry) => !entry.data.draft)
      .map((entry) => ({
        type: "Project",
        title: entry.data.title,
        url: `/projects/${entry.id}`,
        subtitle: [entry.data.year, entry.data.role].filter(Boolean).join(" · "),
        keywords: [entry.data.summary, ...(entry.data.stack ?? [])].join(" "),
      })),
    ...games
      .filter((entry) => !entry.data.draft)
      .map((entry) => ({
        type: "Game",
        title: entry.data.title,
        url: `/games/${entry.id}`,
        subtitle: [entry.data.genre, entry.data.platforms.join(", ")]
          .filter(Boolean)
          .join(" · "),
        keywords: [
          entry.data.summary,
          entry.data.engine,
          ...(entry.data.stack ?? []),
        ].join(" "),
      })),
    ...layoffEntries
      .filter((entry) => !entry.data.draft)
      .map((entry) => ({
        type: "Layoff Build",
        title: entry.data.title,
        url: `/layoff/${entry.id}`,
        subtitle: [
          entry.data.date,
          entry.data.week
            ? `Week ${entry.data.week}`
            : entry.data.day
              ? `Day ${entry.data.day}`
              : null,
          entry.data.status,
        ]
          .filter(Boolean)
          .join(" · "),
        keywords: [entry.data.summary, ...(entry.data.stack ?? [])].join(" "),
      })),
  ];

  return Response.json(items);
}
