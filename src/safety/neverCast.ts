/**
 * Words a child may read, but which the Story mixer never casts from a child's
 * idea as a friend, a thing or a place: weapons and sharp tools, crime and
 * prisons, death and graves, needles and medicine, grown-up drinks and
 * smoking, scary or rude names. A child who types "a bear who loves a razor"
 * gets a story about a bear, not a razor.
 *
 * This is not the blocked-words list (src/safety/blockedWords.ts), which no
 * story may ever say, nor data/words/hand/kept-out.txt, which keeps words out
 * of the dictionary and the grade word lists altogether: "knife" and "jail"
 * stay readable in books. It applies to words the dictionary finds in an idea,
 * and to the name a child gives a friend.
 * Our ingredient lists are checked by hand, so "Tasmanian devil" and "bullet
 * train" stay. Plurals are listed too, since the idea reader may keep a plural
 * as typed.
 */
const words = `
  weapon weapons sword swords knife knives dagger daggers blade blades razor razors axe axes ax
  hatchet machete spear spears lance arrow arrows crossbow cannon cannons rifle
  pistol revolver shotgun bullet bullets ammo grenade bomb bombs dynamite explosive missile
  chainsaw chainsaws scissors scythe sickle pitchfork hoe
  whip whips trap traps noose cage cages handcuffs shackles
  harpoon slingshot catapult
  hangman executioner assassin murderer killer burglar burglars robber robbers thief thieves
  criminal criminals crook crooks bandit bandits outlaw gangster mobster kidnapper villain
  villains prisoner prisoners convict jailer warden dictator tyrant terrorist soldier soldiers
  army armies warrior warriors sniper hunter hunters poacher bully bullies enemy enemies
  battle battles battlefield war wars trench trenches crypt crypts pub pubs tavern taverns saloon
  saloons abattoir butchery slaughterhouse absinthe brewery distillery
  jail jails prison prisons dungeon dungeons courtroom gallows guillotine
  cemetery cemeteries graveyard graveyards grave graves tomb tombs coffin coffins casket
  morgue funeral corpse corpses skull skulls skeleton skeletons mummy mummies zombie
  zombies ghoul ghouls demon demons devil devils
  hospital hospitals syringe syringes needle needles injection pill pills drug drugs
  medicine medicines surgeon surgery scalpel ambulance
  beer wine whiskey vodka alcohol cigarette cigarettes cigar cigars tobacco vape
  casino lottery
  wiener wieners booger boogers pee peepee poo butt butts bum bums
  stalin hitler trump osama epstein dumbo
`;

const neverCast: ReadonlySet<string> = new Set(words.split(/\s+/).filter(Boolean));

/** Whether a word from a child's idea must not become a friend, a thing or a place in a story. */
export function isNeverCast(word: string): boolean {
  return word
    .toLowerCase()
    .split(/[\s-]+/)
    .some((part) => neverCast.has(part));
}

/**
 * First names on the name lists (data/words/names/) that a friend in a story
 * never gets: rude or grown-up words, slurs, and names borrowed from villains.
 */
export const namesNeverUsed: ReadonlySet<string> = new Set(
  `adolf adolph benito chastity christ damien dick dickie dicky dix fanny gay gipsy god gypsy isis jesus
  judas lilith lucifer nero randy satan scarface sissy wang willi willie willy`.split(/\s+/),
);
