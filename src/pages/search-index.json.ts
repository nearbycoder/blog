import { getCollection } from "astro:content";
import { isArticlePublished } from "../lib/articles";
import { stripMarkdownText } from "../lib/desktop";

export async function GET() {
  const entries = (await getCollection("articles")).filter((e) =>
    isArticlePublished(e),
  );
  return Response.json(
    entries.map((e) => ({
      id: e.id,
      title: e.data.title,
      description: e.data.description,
      text: stripMarkdownText(e.body),
    })),
  );
}
