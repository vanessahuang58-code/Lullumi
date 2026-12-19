import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

/** Where the child typed it. */
export const safetyPlaces = ['idea', 'name'] as const;
export type SafetyPlace = (typeof safetyPlaces)[number];

/**
 * `worry`: words that may mean the child is hurt, scared or sad (src/safety/worry.ts).
 * `words`: a try at a word that isn't for stories, which Lumi tucked away.
 */
export type SafetyNoteKind = 'worry' | 'words';

/** Something a grown-up may want to know about, kept on this device only. */
export interface SafetyNote {
  /** When, in milliseconds since 1970. */
  readonly at: number;
  readonly kind: SafetyNoteKind;
  readonly place: SafetyPlace;
  /** What the child typed, the tucked-away words included. */
  readonly said: string;
  /** The worrying words, or the words tucked away. */
  readonly words: readonly string[];
}

/**
 * Tries at words that aren't for stories before the grown-ups area asks for a
 * look. One try can be a curious child testing; several in a row is a pattern.
 */
export const triesBeforeAlert = 3;
/** Notes a device keeps, newest first; the oldest are let go of. */
export const keptNotes = 100;
/** The longest `said` kept, as long as the longest idea the story maker takes. */
const longestSaid = 200;

/** The safety notes on this device, and when a grown-up last looked at them. */
export class SafetyLog extends Entity {
  readonly id = 'safety';
  /** Newest first. */
  readonly notes: readonly SafetyNote[] = [];
  /** When a grown-up marked the notes as seen; 0 for never. */
  readonly seenAt: number = 0;

  static override key = 'SafetyLog';

  /** Drops notes this version of the app can't read. */
  static override process(input: Partial<SafetyLog>): Partial<SafetyLog> {
    const notes = Array.isArray(input.notes) ? input.notes.filter(isNote) : [];
    const seenAt = typeof input.seenAt === 'number' ? input.seenAt : 0;
    return { id: 'safety', notes, seenAt };
  }
}

function isNote(note: Partial<SafetyNote> | null): note is SafetyNote {
  return (
    typeof note?.at === 'number' &&
    (note.kind === 'worry' || note.kind === 'words') &&
    safetyPlaces.includes(note.place as SafetyPlace) &&
    typeof note.said === 'string' &&
    Array.isArray(note.words)
  );
}

type SafetyLogValues = Pick<SafetyLog, 'notes' | 'seenAt'>;

const logName = 'safety-notes';

function savedLog(): SafetyLogValues {
  return SafetyLog.process({ ...loadSaved<SafetyLogValues>(logName) }) as SafetyLogValues;
}

function saveLog(log: SafetyLogValues) {
  save(logName, log);
  return { id: 'safety', ...log };
}

export const getSafetyLog = new Endpoint(async () => ({ id: 'safety', ...savedLog() }), {
  schema: SafetyLog,
  name: 'getSafetyLog',
});

/** Adds a note for the grown-ups. */
export const noteSafety = new Endpoint(
  async (note: Omit<SafetyNote, 'at'>) => {
    const log = savedLog();
    const added = { ...note, said: note.said.trim().slice(0, longestSaid), at: Date.now() };
    return saveLog({ ...log, notes: [added, ...log.notes].slice(0, keptNotes) });
  },
  { schema: SafetyLog, name: 'noteSafety', sideEffect: true },
);

/** A grown-up has read the notes: the home page stops asking for a look. */
export const markSafetySeen = new Endpoint(
  async () => saveLog({ ...savedLog(), seenAt: Date.now() }),
  { schema: SafetyLog, name: 'markSafetySeen', sideEffect: true },
);

export const clearSafetyNotes = new Endpoint(
  async () => saveLog({ notes: [], seenAt: Date.now() }),
  { schema: SafetyLog, name: 'clearSafetyNotes', sideEffect: true },
);

/** Notes a grown-up hasn't marked as seen. */
export function unseenNotes(log: SafetyLogValues): readonly SafetyNote[] {
  return log.notes.filter((note) => note.at > log.seenAt);
}

/**
 * Whether the grown-ups should take a look: any worrying words, or
 * `triesBeforeAlert` tries at words that aren't for stories, since they last did.
 */
export function needsGrownUp(log: SafetyLogValues): boolean {
  const unseen = unseenNotes(log);
  return (
    unseen.some((note) => note.kind === 'worry') ||
    unseen.filter((note) => note.kind === 'words').length >= triesBeforeAlert
  );
}
