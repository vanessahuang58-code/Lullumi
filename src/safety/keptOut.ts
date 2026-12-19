/**
 * Words that are fine to read but never come into a made story from a child's
 * idea: weapons and sharp tools, crime and prisons, death and graves, doctors'
 * needles and medicine, grown-up drinks and smoking, scary or rude names. A
 * child who types "a bear who loves a razor" gets a story about a bear, not a
 * razor. Blocked words (src/safety/blockedWords.ts) are dropped everywhere;
 * these only stay out of what the Story mixer casts from the idea.
 *
 * Plurals are listed too, since the idea reader may keep a plural as typed.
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

/** Every kept-out word, lowercase. */
export const keptOut: ReadonlySet<string> = new Set(words.split(/\s+/).filter(Boolean));

/** Whether a word from a child's idea may become a friend, a thing or a place in a story. */
export function isKeptOut(word: string): boolean {
  const w = word.toLowerCase().replace(/’/g, "'");
  return w.split(/[\s-]+/).some((part) => keptOut.has(part));
}
