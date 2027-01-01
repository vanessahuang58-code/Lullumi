import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

/** Where the child typed it. */
const safetyPlaces = ['idea', 'name'] as const;
export type SafetyPlace = (typeof safetyPlaces)[number];

/**
 * `worry`: words that may mean the child is hurt, scared or sad (src/safety/worry.ts).
 * `words`: a try at a word that isn't for stories, which Lumi tucked away.
 */
const safetyNoteKinds = ['worry', 'words'] as const;
export type SafetyNoteKind = (typeof safetyNoteKinds)[number];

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
/**
 * Notes of each kind a device keeps, newest first; older ones are let go of.
 * Kept by kind, so many tries at blocked words never push a worry note out.
 */
const keptPerKind = 100;
/**
 * Worry notes a grown-up hasn't seen are kept past `keptPerKind`, up to this
 * many (about 150 KB), so storage still never fills.
 */
const keptUnseenWorries = 500;
/** The longest `said` kept, as long as the longest idea the story maker takes. */
export const longestSaid = 300;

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

const isKind = (kind: unknown): kind is SafetyNoteKind =>
  safetyNoteKinds.includes(kind as SafetyNoteKind);
const isPlace = (place: unknown): place is SafetyPlace =>
  safetyPlaces.includes(place as SafetyPlace);

function isNote(note: Partial<SafetyNote> | null): note is SafetyNote {
  return (
    typeof note?.at === 'number' &&
    isKind(note.kind) &&
    isPlace(note.place) &&
    typeof note.said === 'string' &&
    Array.isArray(note.words)
  );
}

type SafetyLogValues = Pick<SafetyLog, 'notes' | 'seenAt'>;

const logName = 'safety-notes';

/** The saved log, with what this version can't read dropped. */
function savedLog(): SafetyLogValues {
  const { notes = [], seenAt = 0 } = SafetyLog.process({ ...loadSaved<SafetyLogValues>(logName) });
  return { notes, seenAt };
}

function saveLog(log: SafetyLogValues) {
  save(logName, { notes: log.notes, seenAt: log.seenAt });
  return { id: 'safety', ...log };
}

export const getSafetyLog = new Endpoint(async () => ({ id: 'safety', ...savedLog() }), {
  schema: SafetyLog,
  name: 'getSafetyLog',
});

/** Adds a note for the grown-ups. */
export const noteSafety = new Endpoint(
  async (note: Omit<SafetyNote, 'at'>) => {
    const { notes, seenAt } = savedLog();
    const added = { ...note, said: note.said.trim().slice(0, longestSaid), at: Date.now() };
    return saveLog({ seenAt, notes: keepNewest([added, ...notes], seenAt) });
  },
  { schema: SafetyLog, name: 'noteSafety', sideEffect: true },
);

/**
 * The newest `keptPerKind` notes of each kind, and unseen worry notes up to
 * `keptUnseenWorries`, in their order.
 */
function keepNewest(notes: readonly SafetyNote[], seenAt: number): SafetyNote[] {
  const counts = new Map<SafetyNoteKind, number>();
  const kept: SafetyNote[] = [];
  for (const note of notes) {
    const count = (counts.get(note.kind) ?? 0) + 1;
    counts.set(note.kind, count);
    const unseenWorry =
      note.kind === 'worry' && isUnseen(note, { seenAt }) && count <= keptUnseenWorries;
    if (count <= keptPerKind || unseenWorry) kept.push(note);
  }
  return kept;
}

/** A grown-up has read the notes: the home page stops asking for a look. */
export const markSafetySeen = new Endpoint(
  async () => saveLog({ notes: savedLog().notes, seenAt: Date.now() }),
  { schema: SafetyLog, name: 'markSafetySeen', sideEffect: true },
);

export const clearSafetyNotes = new Endpoint(
  async () => saveLog({ notes: [], seenAt: Date.now() }),
  { schema: SafetyLog, name: 'clearSafetyNotes', sideEffect: true },
);

/** Whether a note came after a grown-up last marked the notes as seen. */
export function isUnseen(note: SafetyNote, log: Pick<SafetyLog, 'seenAt'>): boolean {
  return note.at > log.seenAt;
}

/** Notes a grown-up hasn't marked as seen. */
export function unseenNotes(log: SafetyLogValues): readonly SafetyNote[] {
  return log.notes.filter((note) => isUnseen(note, log));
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
