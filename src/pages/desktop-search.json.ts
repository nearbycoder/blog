import { getDesktopSearchCorpus } from "../lib/desktop";

export async function GET() {
  return Response.json(await getDesktopSearchCorpus());
}
