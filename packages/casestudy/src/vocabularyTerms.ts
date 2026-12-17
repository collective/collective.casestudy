/**
 * A term of one of the add-on's vocabulary settings records. Not the same
 * as `VocabularyTerm`, a serialized `Choice` value on a content item, whose
 * title is optional.
 */
export interface SettingsTerm {
  token: string;
  title: string;
}

/** The separator of the `token|title` form, before version 2100 of the profile. */
export const LEGACY_SEPARATOR = '|';

/**
 * One entry of a vocabulary record as a term.
 *
 * @param entry - An entry, in the object form or the `token|title` form.
 * @returns The term, or `undefined` when the entry has no token.
 */
export function termFromEntry(entry: unknown): SettingsTerm | undefined {
  if (typeof entry === 'string') {
    const at = entry.indexOf(LEGACY_SEPARATOR);
    const token = at === -1 ? entry : entry.slice(0, at);
    if (!token) return undefined;
    const title = at === -1 ? '' : entry.slice(at + 1);
    return { token, title: title || token };
  }
  if (entry && typeof entry === 'object') {
    const { token, title } = entry as Partial<SettingsTerm>;
    if (!token) return undefined;
    return { token, title: title || token };
  }
  return undefined;
}

/**
 * A term as a list widget edits it: each row needs an `@id` to be rendered.
 * The id is for the widget only: the backend record refuses it.
 */
export interface TermRow extends SettingsTerm {
  '@id': string;
}

/**
 * A settings record as rows to edit. Lenient: an unfinished row, such as a
 * row just added without a token, survives the round trip. The vocabulary
 * drops bad entries when it reads them.
 *
 * Ids are positional: a token would change as it's typed, and remount the
 * row.
 */
export function toRows(value: unknown): TermRow[] {
  if (!Array.isArray(value)) return [];
  return value.map((entry, index) => {
    const term = termFromEntry(entry);
    return {
      '@id': String(index),
      token: term?.token ?? '',
      title: term?.title ?? '',
    };
  });
}

/** The edited rows as the record stores them: without their `@id`. */
export function fromRows(rows: unknown): SettingsTerm[] {
  if (!Array.isArray(rows)) return [];
  return rows.map((row) => ({
    token: row?.token ?? '',
    title: row?.title ?? '',
  }));
}
