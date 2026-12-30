export const MAX_NOTE_LENGTH = 500;

export type NoteResult =
  | { ok: true; text: string }
  | { ok: false; error: string };

export function validateNote(body: unknown): NoteResult {
  if (typeof body !== 'object' || body === null) {
    return { ok: false, error: 'Send a JSON object with a "text" field' };
  }
  const text = (body as { text?: unknown }).text;
  if (typeof text !== 'string' || text.trim() === '') {
    return { ok: false, error: '"text" must be a non-empty string' };
  }
  if (text.length > MAX_NOTE_LENGTH) {
    return { ok: false, error: `"text" must be at most ${MAX_NOTE_LENGTH} characters` };
  }
  return { ok: true, text: text.trim() };
}
