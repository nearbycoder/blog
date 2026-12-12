export const NOTES_KEY = "nearbycoder:notes:v1";
export type Notes = Record<string, { text: string; updated: number }>;

const SAFE_NOTE_ID = /^[a-z0-9][a-z0-9-]{0,199}$/;

export function parseNotes(raw: string | null): Notes {
  const clean: Notes = Object.create(null);
  try {
    if (!raw || raw.length > 1200000) return clean;
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) return clean;
    for (const [id, note] of Object.entries(data).slice(0, 100)) {
      const n = note as Partial<{ text: unknown; updated: unknown }> | null;
      if (
        SAFE_NOTE_ID.test(id) &&
        n &&
        typeof n.text === "string" &&
        n.text.length <= 10000 &&
        typeof n.updated === "number" &&
        Number.isFinite(n.updated) &&
        n.updated >= 0
      )
        clean[id] = { text: n.text, updated: n.updated };
    }
  } catch {}
  return clean;
}

let cachedNotesRaw: string | null | undefined;
let cachedNotes: Notes | undefined;

export function readNotes(): Notes {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    if (raw === cachedNotesRaw && cachedNotes) return { ...cachedNotes };
    cachedNotesRaw = raw;
    cachedNotes = parseNotes(raw);
    return { ...cachedNotes };
  } catch {
    return Object.create(null);
  }
}

export function saveNote(id: string, text: string): boolean {
  if (!SAFE_NOTE_ID.test(id) || text.length > 10000) return false;
  const notes = readNotes();
  if (text.trim()) notes[id] = { text, updated: Date.now() };
  else delete notes[id];
  if (Object.keys(notes).length > 100) return false;
  const bounded = Object.fromEntries(
    Object.entries(notes)
      .sort((a, b) => b[1].updated - a[1].updated)
      .slice(0, 100),
  );
  const serialized = JSON.stringify(bounded);
  if (serialized.length > 1000000) return false;
  try {
    localStorage.setItem(NOTES_KEY, serialized);
    cachedNotesRaw = serialized;
    cachedNotes = bounded;
    window.dispatchEvent(new CustomEvent("noteschange"));
    return true;
  } catch {
    return false;
  }
}
