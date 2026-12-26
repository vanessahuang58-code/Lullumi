// Scores one book's DNA against one style with the owner's weights (12-21 plan).
// Used by match.mjs (the whole library) and recommend.mjs (one new story).
import { shelfKey } from './book-dna.mjs';

/** The owner's weights (12-21 plan). */
export const weights = {
  emotion: 25,
  atmosphere: 20,
  genre: 15,
  visual: 15,
  palette: 10,
  audience: 10,
  character: 5,
};

/** Each shelf also counts as a topic, so a fable leans to fable-friendly styles. */
const shelfTopics = {
  sleepy: ['bedtime', 'night'],
  cultures: ['festival'],
  learn: ['learn', 'science'],
  mysteries: ['mystery'],
  heroes: ['superhero'],
  robots: ['robot', 'invention'],
  sparkle: ['fairy', 'princess', 'magic'],
  fairytales: ['legend', 'castle', 'fairy'],
  friends: ['companion', 'friendship'],
  seasons: ['holiday', 'festival'],
  magic: ['magic'],
  adventure: ['adventure', 'travel'],
  feelings: ['feelings'],
  funny: ['joke'],
  fables: ['fable', 'legend', 'animal'],
};

const clamp01 = (n) => Math.max(0, Math.min(1, n));
const closeness = (a, b, range = 4) => clamp01(1 - Math.abs(a - b) / range);
const rankWeight = (i) => [1, 0.85, 0.72, 0.62, 0.55][i] ?? 0.5;

export function bookTopics(dna) {
  const topics = { ...dna.topics };
  const key = shelfKey(dna.shelf);
  for (const t of shelfTopics[key] ?? []) topics[t] = (topics[t] ?? 0) + 0.3;
  if (dna.mood === 'bedtime') topics.bedtime = (topics.bedtime ?? 0) + 0.3;
  return topics;
}

/** Each factor scored 0-1, with the reasons a person would give. */
function factors(dna, style) {
  const p = style.profile;
  const why = [];

  // Emotion: does the style carry the book's main feelings, start to finish?
  let emotion = 0;
  const em = Object.entries(dna.emotions);
  for (const [mood, w] of em) {
    const i = p.moods.indexOf(mood);
    if (i !== -1) emotion += w * rankWeight(i);
    if (p.avoid.includes(mood)) emotion -= w * 1.2;
  }
  const ending = Object.keys(dna.journey.ending)[0];
  if (ending && p.moods.includes(ending)) emotion += 0.1;
  emotion = clamp01(emotion * 1.25);
  const shared = em.map(([m]) => m).filter((m) => p.moods.includes(m));
  if (shared.length) why.push(`feels ${shared.slice(0, 3).join(', ')}`);

  // Atmosphere: energy, brightness, and day or night.
  const bedtime = dna.mood === 'bedtime';
  let whenFit = 1;
  if (bedtime) whenFit = style.when === 'night' ? 1 : style.when === 'both' ? 0.75 : 0;
  else if (style.when === 'night') whenFit = dna.look.nightShare > 0.4 ? 0.95 : 0.55;
  const atmosphere =
    0.4 * closeness(dna.look.energy, p.energy) +
    0.25 * closeness(dna.look.brightness, p.brightness) +
    0.35 * whenFit;
  if (bedtime && style.when !== 'day') why.push('calm enough for bedtime');

  // Genre: the book's topics and shelf against what the style suits.
  const topics = dna.allTopics;
  let topicHit = 0;
  let avoidHit = 0;
  const hits = [];
  for (const [t, w] of Object.entries(topics)) {
    if (p.topics.includes(t)) {
      topicHit += w;
      hits.push(t);
    }
    if (p.avoid.includes(t)) avoidHit += w;
  }
  const genre = clamp01(0.25 + topicHit * 1.3 - avoidHit * 1.5);
  if (hits.length) why.push(`suits ${hits.slice(0, 3).join(', ')}`);

  // Visual storytelling: how busy the pages are, the medium the story's notes ask for,
  // and simple pictures for the youngest readers.
  const mediumHit = dna.mediums.some((m) => style.mediums.has(m));
  const youngPenalty = dna.ages[0] <= 2 && p.detail >= 4 ? 0.3 : 0;
  const visual = clamp01(
    0.6 * closeness(dna.look.detail, p.detail) + 0.4 * (mediumHit ? 1 : 0.45) - youngPenalty,
  );

  // Palette: warm or cool, soft or strong, light or dark.
  const tempFit = p.temp === 'n' ? 0.8 : p.temp === dna.palette.temp ? 1 : 0.5;
  const palette =
    0.4 * tempFit +
    0.3 * closeness(dna.palette.strength, p.strength) +
    0.3 * closeness(dna.look.brightness, p.brightness);

  // Audience: how much of the book's age range the style suits.
  const [a0, a1] = dna.ages;
  const overlap = Math.max(0, Math.min(a1, p.ages[1]) - Math.max(a0, p.ages[0]));
  const audience = clamp01(overlap / Math.max(1, a1 - a0) + (p.ages[0] <= a0 ? 0.1 : 0));

  // Characters: can the style draw who is in the story?
  const need = dna.characters.filter((c) => c !== 'h');
  const character =
    need.length === 0 ? 0.9 : need.filter((c) => p.characters.includes(c)).length / need.length;

  return { parts: { emotion, atmosphere, genre, visual, palette, audience, character }, why };
}

/** 0-100 compatibility, or null when the style may never be used for this book. */
export function score(dna, style) {
  const p = style.profile;
  if (p.off) return null;
  if (p.culture && !p.culture.includes(dna.region)) return null;
  if (dna.mood === 'bedtime' && style.when === 'day') return null; // hard rule: calm styles only at bedtime
  const { parts, why } = factors(dna, style);
  let total = 0;
  for (const [k, w] of Object.entries(weights)) total += parts[k] * w;
  let value = 30 + total * 0.72;
  if (p.home && p.home.includes(dna.region)) {
    value += 8;
    why.push('made for books set there');
  }
  if (p.culture) {
    value += 10;
    why.push('from the culture the book celebrates');
  }
  // A book set in one place shouldn't wear another culture's art.
  const tied = [...(p.culture ?? []), ...(p.home ?? [])];
  if ((dna.region || dna.shelf === 'cultures') && tied.length && !tied.includes(dna.region))
    value -= 15;
  // Animal stories need a style that draws animals well.
  if (dna.characters.includes('a') && !p.characters.includes('a')) value -= 8;
  return { score: Math.round(Math.min(99, value)), parts, why };
}
