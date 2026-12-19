// The child's own companion in a story: the friend they picked in the character
// builder, who can come along in any book that has no friend of its own.
//
// A book with a pet spot writes the friend as tokens, so one text fits every
// friend:
//   {pet}       the friend's name, mid-sentence ("Nova", "the Moonmoths")
//   {Pet}       the same at the start of a sentence ("Nova", "The Moonmoths")
//   {pet’s}     the friend's name as an owner ("Nova’s", "the Moonmoths’")
//   {pet:move}  the friend going along, its own way ("Nova pads along")
// Words between [[ and ]] are there only when the pet comes along; without the
// pet they drop out and the page reads exactly as the book was written. A book
// whose friend already tags along names that friend as its stand-in, who fills
// the tokens when the child's pet stays home.
//
// The Moonmoths are three, so a token is never followed by a verb that changes
// for one or many ("hops", "is"): write "{name} and {pet} hop", "{pet} can
// hop", or {pet:move}. A test checks for it.

/** One friend as a story writes it. */
export interface StoryPet {
  readonly name: string;
  readonly Name: string;
  readonly owner: string;
  readonly move: string;
}

/** How each kind of friend goes along, after its name. */
const moves: Readonly<Record<string, string>> = {
  cat: 'pad along on soft, quiet paws',
  bunny: 'hop along, ears bouncing',
  fox: 'trot along, tail swishing',
  'star pup': 'bound along, star twinkling',
  moths: 'flutter along, wings glowing',
  wolf: 'lope along, nose to the wind',
  'sleepy bear': 'plod along, yawning',
  'moon-cheese mouse': 'scurry along, sniffing for cheese',
  axolotl: 'paddle along in a little bubble of water',
  'red panda': 'scamper along, stripy tail up',
};

/**
 * A friend for the story's tokens, from its name and kind in the builder.
 * Its move reads as "{Name} pads along": the verb takes an "s" unless the
 * friend is many.
 */
export function storyPet(friend: { readonly name: string; readonly kind: string }): StoryPet {
  const many = friend.kind === 'moths';
  const Name = friend.name;
  const name = Name.startsWith('The ') ? `the ${Name.slice(4)}` : Name;
  const [verb = '', ...rest] = (moves[friend.kind] ?? 'come along').split(' ');
  const move = [many ? verb : `${verb}s`, ...rest].join(' ');
  return { name, Name, owner: many ? `${name}’` : `${name}’s`, move: `${name} ${move}` };
}

const tokens = /\{(pet|Pet|pet’s|pet:move)\}/g;
const petOnly = /\s*\[\[([^\]]*)\]\]/g;

/**
 * Story words with the friend filled in: the child's pet when it came along,
 * otherwise the book's stand-in, and with no stand-in the pet-only words drop
 * out. `{pet:move}` opens a sentence with a capital.
 */
export function withPet(text: string, pet: StoryPet | undefined, standIn?: StoryPet): string {
  const kept = pet
    ? text.replace(petOnly, (all, words: string) => all.slice(0, all.indexOf('[[')) + words)
    : text.replace(petOnly, '').trim();
  const who = pet ?? standIn;
  if (!who) return kept;
  return kept.replace(tokens, (_all, token: string, at: number) => {
    switch (token) {
      case 'Pet':
        return who.Name;
      case 'pet’s':
        return who.owner;
      case 'pet:move':
        return startsSentence(kept, at) ? capital(who.move) : who.move;
      default:
        return who.name;
    }
  });
}

function startsSentence(text: string, at: number): boolean {
  return /(^|[.!?…]\s+|[“‘]\s*)$/.test(text.slice(0, at));
}

function capital(words: string): string {
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Whether story words use the pet anywhere, so the book can ask to bring it. */
export function usesPet(text: string): boolean {
  return text.includes('[[') || /\{(pet|Pet|pet’s|pet:move)\}/.test(text);
}
