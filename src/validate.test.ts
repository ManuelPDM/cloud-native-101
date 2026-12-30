import { describe, expect, it } from 'vitest';
import { MAX_NOTE_LENGTH, validateNote } from './validate';

describe('validateNote', () => {
  it('accepts a note and trims its text', () => {
    expect(validateNote({ text: '  buy milk  ' })).toEqual({ ok: true, text: 'buy milk' });
  });

  it('rejects a body that is not an object', () => {
    expect(validateNote('buy milk').ok).toBe(false);
    expect(validateNote(null).ok).toBe(false);
  });

  it('rejects missing or empty text', () => {
    expect(validateNote({}).ok).toBe(false);
    expect(validateNote({ text: '   ' }).ok).toBe(false);
    expect(validateNote({ text: 42 }).ok).toBe(false);
  });

  it('rejects text that is too long', () => {
    expect(validateNote({ text: 'a'.repeat(MAX_NOTE_LENGTH + 1) }).ok).toBe(false);
    expect(validateNote({ text: 'a'.repeat(MAX_NOTE_LENGTH) }).ok).toBe(true);
  });
});
