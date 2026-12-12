let corpus: Record<string, string> | null = null;
let pending: Promise<Record<string, string> | null> | null = null;

/**
 * Lazy-load full-body desktop file text once on the first search interaction,
 * keeping /desktop/ initial HTML small while preserving full-text file search.
 */
export function loadDesktopSearchCorpus(): Promise<
  Record<string, string> | null
> {
  if (corpus) return Promise.resolve(corpus);
  if (pending) return pending;
  pending = fetch("/desktop-search.json", {
    signal: AbortSignal.timeout(10000),
  })
    .then((response) => (response.ok ? response.json() : null))
    .then((data: Record<string, string> | null) => {
      if (data && typeof data === "object") {
        corpus = data;
        return corpus;
      }
      pending = null;
      return null;
    })
    .catch(() => {
      pending = null;
      return null;
    });
  return pending;
}
