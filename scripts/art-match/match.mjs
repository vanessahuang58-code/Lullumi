// The art director: gives every library book one art style from the portfolio.
//
//   node scripts/art-match/match.mjs [--pilot 50] [--diversity 40]
//
// 1. Style catalog: the portfolio's styles with the matcher's profile of each.
// 2. Book DNA: what each story is about and how it feels (book-dna.mjs).
// 3. Scores every book against every style with the owner's weights.
// 4. Shares styles out across the whole library: no style takes over, similar books
//    look different, series keep one style, and no book gets a poor fit to fill a gap.
// 5. Checks every pick a second time and flags weak or risky ones.
// 6. Writes data/art-styles/: styles.json, book-dna.json, assignments.json.
// Feedback in scripts/art-match/feedback.json is applied on every run.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

import { bookDna, mediumWords, shelfKey } from './book-dna.mjs';
import { recipes } from './recipes/index.mjs';
import { inspiration, inspirationLine } from './recipes/inspiration.mjs';
import { profiles } from './style-profiles.mjs';
import { addedStyles } from './styles-added.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const outDir = join(root, 'data/art-styles');

const args = process.argv.slice(2);
const option = (name, fallback, max) => {
  const i = args.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const value = Number(args[i + 1]);
  if (!Number.isFinite(value) || value < 0 || value > max)
    throw new Error(`--${name} needs a number from 0 to ${max}`);
  return value;
};
/** 0-100: how far the director may stray from the obvious best match for variety. */
const diversityPercent = option('diversity', 40, 100);
const creativeDiversity = diversityPercent / 100;
const pilot = option('pilot', 0, 100000);
if (!Number.isInteger(pilot)) throw new Error('--pilot needs a whole number');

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

/** Books already painted in their own reference style: they keep it. */
// Keep in step with the painted books in src/reader/books.ts (plus books painted but not yet in the app).
const painted = new Set([
  'night-the-stars-fell-down',
  'collected-clouds',
  'mermaid-who-lost-her-voice',
]);

/** Book series share one style; a universe shares a small family of related styles. */
const seriesRules = [
  {
    id: 'case-files',
    kind: 'series',
    test: (b) => b.genre === 'mysteries' && b.title.startsWith('The Case of'),
  },
  { id: 'pom-pom', kind: 'series', test: (b) => b.title.startsWith('Pom-Pom') },
  {
    id: 'lullumi-friends',
    kind: 'universe',
    test: (b) => b.genre === 'friends',
    // Our own friends always have the brand's two styles in their family.
    family: ['Storybook Galaxy', 'Low-Poly Galaxy'],
  },
];

// ---------------------------------------------------------------- style catalog

function parseProfile(line) {
  const [moods, topics, avoid, look, ages, chars, flags] = line.split('|').map((p) => p.trim());
  const [energy, detail, brightness, temp, strength, versatility] = look.split(/\s+/);
  const [ageMin, ageMax] = ages.split('-').map(Number);
  const list = (s) =>
    s
      .split(',')
      .map((x) => x.trim())
      .filter(Boolean);
  const flag = (name) =>
    list(flags)
      .find((f) => f.startsWith(name))
      ?.slice(name.length + 1);
  return {
    moods: list(moods),
    topics: list(topics),
    avoid: list(avoid),
    energy: Number(energy),
    detail: Number(detail),
    brightness: Number(brightness),
    temp,
    strength: Number(strength),
    versatility: Number(versatility),
    ages: [ageMin, ageMax],
    characters: list(chars),
    off: list(flags).includes('off'),
    culture: flag('culture')?.split(',') ?? null,
    home: flag('home')?.split(',') ?? null,
  };
}

function loadPortfolio() {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(join(here, 'portfolio-styles.js'), 'utf8'), sandbox);
  return sandbox.window.STYLES;
}

/**
 * The words an image generator gets for a style (the "style prompt"), built from its in-depth
 * recipe. Artist and studio care notes stay on the review page; the recipe's "avoid" carries the
 * picture rules (no religious images, no lettering and so on). Switched-off styles get none.
 */
function stylePrompt(s) {
  const r = recipes[s.number];
  if (!r) throw new Error(`Style ${s.number} (${s.name}) has no recipe`);
  if (s.profile.off) return '';
  return [
    "Children's picture-book illustration of [SCENE: describe what happens on this page].",
    `Art style: ${r.medium}.`,
    `Texture: ${r.texture}.`,
    `Line: ${r.line}.`,
    `Characters: ${r.characters}. Faces: ${r.faces}.`,
    `Colours: ${r.colours}; key colours ${s.palette.join(', ')}.`,
    `Light: ${r.light}.`,
    `Backgrounds: ${r.backgrounds}.`,
    `Composition: ${r.layout}.`,
    `Mood: ${r.mood}.`,
    r.craft && `Signature details: ${r.craft}`,
    ...drawingRules(s),
    'Keep it consistent on every page: the same medium, line, colours and character designs, and the child hero drawn in this same style with the same face, hair and clothes each time. Original characters only. Friendly and safe for children aged 2 to 8. No words, letters, numbers, signatures or watermarks anywhere in the picture.',
    `Avoid: ${r.avoid}; anything scary, violent or sad-looking; text in the picture; copying any existing character or artwork.`,
  ]
    .filter(Boolean)
    .join('\n');
}

// Extra drawing rules worked out from the style's profile, so every prompt also says how
// busy, how bright and how lively its pages are, and how to use its four key colours.
const detailRule = [
  'one to three big, simple things per page, nothing small or fiddly',
  'a few clear things per page with plenty of empty space around them',
  'a main subject with a little supporting detail, and calm areas for the eye to rest',
  'a rich scene with small things to discover, while the main subject stays easy to spot',
  'a packed, busy scene full of little things to find, with the main subject still clearly placed',
];
const energyRule = [
  'still and hushed: resting, sleeping or slow poses, soft curves, nothing moving fast',
  'gentle: relaxed poses and slow movement',
  'lively but calm: friendly action with clear, readable poses',
  'energetic: bouncy poses, diagonal lines and a sense of movement',
  'big and bold: dramatic movement, strong diagonals and lots of action (never frightening)',
];
const brightnessRule = [
  'mostly dark, with small warm glowing spots of light',
  'dim and soft, with deep colours and gentle glows',
  'balanced light and shadow',
  'bright and clear',
  'very bright and airy, with lots of light colour and white space',
];
const tempWords = { w: 'warm', c: 'cool', n: 'a balance of warm and cool' };
const castWords = {
  a: 'animals',
  h: 'children and grown-ups of many skin tones and hair types',
  c: 'friendly made-up creatures',
  o: 'everyday things that come alive',
  r: 'friendly robots',
};

function drawingRules(s) {
  const p = s.profile;
  const [young, old] = p.ages;
  const rules = [
    `How busy: ${detailRule[p.detail - 1]}.`,
    `Movement: ${energyRule[p.energy - 1]}.`,
    `Brightness and colour temperature: ${brightnessRule[p.brightness - 1]}, overall ${tempWords[p.temp]}.`,
    `Using the key colours: let one key colour lead over the biggest areas, use the second for main shapes and the others as small accents; keep this balance the same on every page.`,
    `Cast that suits it: ${p.characters.map((c) => castWords[c]).join(', ')}.`,
    young <= 3
      ? 'Proportions for little children: big heads, round bodies and large clear eyes, with every shape simple enough for a toddler to name.'
      : `Proportions: friendly, rounded characters suited to children about ${young} to ${old}, with clear silhouettes and readable expressions.`,
  ];
  if (s.when === 'night')
    rules.push(
      'Night pages: keep the whole picture dim and warm, no pure white and no bright blue light; the brightest spot is no bigger than a lamp or the moon; soft edges so it feels sleepy.',
    );
  else if (s.when === 'day')
    rules.push('Day pages: clear, cheerful light with one main light direction and soft shadows.');
  return rules;
}

const quotedTitle = (n) => inspiration[n]?.by.match(/"([^"]+)"/)?.[1];

// The star-page fun fact, plus where the style came from unless the fact already names it.
function funFact(n) {
  const fact = recipes[n].fact;
  const title = quotedTitle(n);
  return title && fact.includes(title) ? fact : `${fact} ${inspirationLine(n)}`.trim();
}

function checkInspiration(count) {
  for (const [n, i] of Object.entries(inspiration)) {
    if (n < 1 || n > count) throw new Error(`inspiration.mjs: style ${n} does not exist`);
    if (i.pd && !quotedTitle(n))
      throw new Error(`inspiration.mjs: style ${n} is public domain but quotes no artwork`);
  }
}

export function loadStyles() {
  const rows = [...loadPortfolio().map((r, i) => [...r, profiles[i + 1]]), ...addedStyles];
  checkInspiration(rows.length);
  return rows.map((r, i) => {
    const [name, group, look, fits, when, palette, texture, search, watchOut, profile] = r;
    if (!profile) throw new Error(`Style ${i + 1} (${name}) has no profile`);
    const style = {
      id: `STYLE_${String(i + 1).padStart(3, '0')}`,
      number: i + 1,
      name,
      group,
      look,
      fits,
      when,
      palette: palette.split(' '),
      texture,
      search,
      watchOut,
      profile: parseProfile(profile),
    };
    const text = `${name} ${look} ${texture}`.toLowerCase();
    const mediums = new Set(
      Object.entries(mediumWords)
        .filter(([, words]) => words.some((w) => text.includes(w)))
        .map(([m]) => m),
    );
    const n = i + 1;
    return {
      ...style,
      prompt: stylePrompt(style),
      fun_fact: funFact(n),
      inspired_by: inspiration[n]?.by ?? null,
      // public-domain-artwork (may be shown), copyrighted-artist (never show their work),
      // kind-of-art (no one named), or null (the style grew from a technique or craft).
      inspiration_kind: !inspiration[n]
        ? null
        : inspiration[n].pd
          ? 'public-domain-artwork'
          : inspiration[n].pd === false
            ? 'copyrighted-artist'
            : 'kind-of-art',
      // true: the quoted artwork is public domain and may be shown; otherwise never show one.
      inspiration_public_domain: inspiration[n]?.pd === true,
      mediums,
    };
  });
}

// ---------------------------------------------------------------- books

async function loadBooks() {
  registerHooks({
    resolve(specifier, context, next) {
      if (specifier.startsWith('.') && context.parentURL?.endsWith('.ts')) {
        const base = fileURLToPath(new URL(specifier, context.parentURL));
        for (const file of [`${base}.ts`, join(base, 'index.ts')]) {
          if (existsSync(file)) return next(pathToFileURL(file).href, context);
        }
      }
      return next(specifier, context);
    },
  });
  const { starterStories, genres } = await import(
    pathToFileURL(join(root, 'src/stories/starter/index.ts')).href
  );
  const books = starterStories.map((s) => ({
    id: s.id,
    title: s.title,
    mood: s.mood,
    genre: s.genre ?? null,
    blurb: s.blurb,
    lesson: s.lesson,
    artStyle: s.artStyle,
    scenes: s.scenes,
    text: (s.text['4-5']?.simple ?? []).join(' '),
  }));
  return { books, shelfNames: { starter: 'First books', ...genres } };
}

const seriesOf = (book) => {
  const rule = seriesRules.find((r) => r.test(book));
  return rule ? { id: rule.id, kind: rule.kind, family: rule.family } : null;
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

// ---------------------------------------------------------------- scoring

const clamp01 = (n) => Math.max(0, Math.min(1, n));
const closeness = (a, b, range = 4) => clamp01(1 - Math.abs(a - b) / range);
const rankWeight = (i) => [1, 0.85, 0.72, 0.62, 0.55][i] ?? 0.5;

function bookTopics(dna) {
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
function score(dna, style) {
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

// ---------------------------------------------------------------- feedback

/**
 * feedback.json:
 * { "books": { "<id>": { "pin": "STYLE_013", "never": ["STYLE_004"], "notes": ["too dark"], "about": "STYLE_025" } },
 *   "styles": { "STYLE_004": { "never": true, "avoidTopics": ["bedtime"], "boost": 5 } } }
 * Book notes: too dark, too bright, too childish, too grown-up, too busy, too plain,
 * too generic, too similar, wrong colours, perfect.
 * "perfect", "too similar" and "wrong colours" are about the previous run's pick, so the first run
 * that sees them turns them into lasting entries ("pin", "never", "wrongColours") and saves the file.
 */
function loadFeedback() {
  const file = join(here, 'feedback.json');
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { books: {}, styles: {} };
}

/** The previous run's pick for each book, which "perfect", "too similar" and "wrong colours" refer to. */
const previous = (() => {
  const file = join(outDir, 'assignments.json');
  if (!existsSync(file)) return new Map();
  const run = JSON.parse(readFileSync(file, 'utf8'));
  return new Map(
    run.assignments.filter((a) => a.assigned_style_id).map((a) => [a.book_id, a.assigned_style_id]),
  );
})();

/** A book note moves every style's score by how far one of its traits is from the middle (3). */
const noteNudges = {
  'too dark': [(p) => p.brightness, 1],
  'too bright': [(p) => p.brightness, -1],
  'too childish': [(p) => p.ages[0], 1],
  'too grown-up': [(p) => p.ages[0], -1],
  'too busy': [(p) => p.detail, -1],
  'too plain': [(p) => p.detail, 1],
  'too generic': [(p) => p.versatility, -1],
};

/** Notes about the previous pick become lasting entries, so the next run can't undo them. */
function settleFeedback(feedback) {
  let changed = false;
  for (const [id, b] of Object.entries(feedback.books ?? {})) {
    const before = previous.get(id);
    if (!before || !b.notes) continue;
    // Notes from the review page name the pick they were about; skip them once it has changed.
    const stale = b.about && b.about !== before;
    const keep = [];
    for (const note of b.notes) {
      if (stale && ['perfect', 'too similar', 'wrong colours'].includes(note)) continue;
      if (note === 'perfect') b.pin ??= before;
      else if (note === 'too similar') b.never = [...new Set([...(b.never ?? []), before])];
      else if (note === 'wrong colours')
        b.wrongColours = [...new Set([...(b.wrongColours ?? []), before])];
      else keep.push(note);
    }
    if (keep.length !== b.notes.length) {
      b.notes = keep;
      delete b.about;
      changed = true;
    }
  }
  if (changed) writeFileSync(join(here, 'feedback.json'), JSON.stringify(feedback, null, 2) + '\n');
  return feedback;
}

function applyFeedback(dna, style, result, feedback, styleById) {
  if (!result) return result;
  const b = feedback.books?.[dna.id];
  const s = feedback.styles?.[style.id];
  if (s?.never || b?.never?.includes(style.id)) return null;
  let v = result.score + (s?.boost ?? 0);
  if (s?.avoidTopics?.some((t) => dna.allTopics[t])) v -= 15;
  const p = style.profile;
  for (const note of b?.notes ?? []) {
    const nudge = noteNudges[note];
    if (nudge) v += nudge[1] * (nudge[0](p) - 3) * 3;
  }
  for (const id of b?.wrongColours ?? []) if (p.temp === styleById.get(id)?.profile.temp) v -= 6;
  return { ...result, score: Math.round(Math.max(0, Math.min(99, v))) };
}

// ---------------------------------------------------------------- variety engine

/** Two different books that aren't in the same series, so their looks should differ. */
const independent = (a, b) => a.id !== b.id && !(a.series && a.series.id === b.series?.id);

function vector(dna) {
  return {
    ...Object.fromEntries(Object.entries(dna.topics).map(([k, v]) => [`t:${k}`, v])),
    ...Object.fromEntries(Object.entries(dna.emotions).map(([k, v]) => [`m:${k}`, v])),
  };
}
function cosine(a, b) {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (const [k, v] of Object.entries(a)) {
    na += v * v;
    if (b[k]) dot += v * b[k];
  }
  for (const v of Object.values(b)) nb += v * v;
  return dot / (Math.sqrt(na * nb) || 1);
}

function allocate(dnas, styles, table) {
  const n = dnas.length;
  const usable = styles.filter((s) => !s.profile.off).length;
  const average = n / usable;
  const target = (s) => average * (0.6 + 0.2 * s.profile.versatility);
  const load = new Map(styles.map((s) => [s.id, 0]));
  const byStyle = new Map(styles.map((s) => [s.id, []]));
  const vectors = new Map(dnas.map((d) => [d.id, vector(d)]));
  const order = new Map(dnas.map((d, i) => [d.id, i]));
  const pick = new Map();
  const d = creativeDiversity;
  const slack = 4 + 20 * d; // how many points below the best a varied pick may be

  const pressure = (dna, style, weight = 1) => {
    const over = load.get(style.id) + weight - target(style);
    let p = over > 0 ? d * (6 * over + 1.5 * over * over) : 0;
    if (load.get(style.id) < 2) p -= d * 4;
    for (const other of byStyle.get(style.id)) {
      if (!independent(dna, other)) continue;
      const sim = cosine(vectors.get(dna.id), vectors.get(other.id));
      if (sim > 0.55) p += d * 25 * (sim - 0.55) + (sim > 0.8 ? d * 40 : 0);
      if (Math.abs(order.get(other.id) - order.get(dna.id)) === 1) p += d * 6;
    }
    return p;
  };

  const place = (dna, style) => {
    pick.set(dna.id, style.id);
    load.set(style.id, load.get(style.id) + 1);
    byStyle.get(style.id).push(dna);
  };
  const unplace = (dna) => {
    const id = pick.get(dna.id);
    if (!id) return;
    pick.delete(dna.id);
    load.set(id, load.get(id) - 1);
    byStyle.set(
      id,
      byStyle.get(id).filter((x) => x.id !== dna.id),
    );
  };

  const choose = (dna, allowed = null) => {
    const row = table.get(dna.id);
    const best = row[0].score;
    let top = null;
    for (const r of row) {
      if (allowed && !allowed.has(r.style.id)) continue;
      // Never force a poor fit: stay at 80+ (the owner's approval line) when the book has 80+ options.
      const floor = allowed ? 75 : best >= 80 ? Math.max(80, best - slack) : best - 2;
      if (r.score < floor) continue;
      const v = r.score - pressure(dna, r.style);
      if (!top || v > top.v) top = { v, style: r.style };
    }
    if (top) return top.style;
    // Nothing clears the floor: the best fit, still inside the family when there is one.
    return (row.find((r) => !allowed || allowed.has(r.style.id)) ?? row[0]).style;
  };

  // Series first: one style for the whole series, chosen by its average fit.
  const groups = new Map();
  for (const dna of dnas)
    if (dna.series) groups.set(dna.series.id, [...(groups.get(dna.series.id) ?? []), dna]);
  const families = new Map();
  for (const [id, members] of groups) {
    const scoreMaps = members.map(
      (m) => new Map(table.get(m.id).map((r) => [r.style.id, r.score])),
    );
    const avg = styles
      .map((s) => {
        const scores = scoreMaps.map((byId) => byId.get(s.id) ?? 0);
        return {
          style: s,
          avg: scores.reduce((a, b) => a + b, 0) / scores.length,
          min: Math.min(...scores),
        };
      })
      .sort((a, b) => b.avg - a.avg);
    // Prefer styles that fit every member at 70+, else the best average.
    const fitting = avg.filter((x) => x.min >= 70);
    const ranked = fitting.length ? fitting : avg;
    if (members[0].series.kind === 'series') {
      const chosen = ranked[0].style;
      for (const m of members) place(m, chosen);
    } else {
      // A universe: a family of 5 related styles; each book picks inside it.
      const brand = (members[0].series.family ?? []).map(
        (name) => styles.find((s) => s.name === name).id,
      );
      families.set(
        id,
        new Set([
          ...brand,
          ...ranked
            .filter((x) => !brand.includes(x.style.id))
            .slice(0, 5 - brand.length)
            .map((x) => x.style.id),
        ]),
      );
    }
  }

  // Then the rest, books with the fewest good options first.
  const rest = dnas.filter((x) => !pick.has(x.id));
  const options = new Map(
    rest.map((x) => [x.id, table.get(x.id).filter((r) => r.score >= 80).length]),
  );
  rest.sort((a, b) => options.get(a.id) - options.get(b.id));
  const familyOf = (dna) => (dna.series ? families.get(dna.series.id) : null);
  for (const dna of rest) place(dna, choose(dna, familyOf(dna)));

  // Improve: take each book out and put it back where it now fits best.
  for (let pass = 0; pass < 3; pass++) {
    for (const dna of rest) {
      unplace(dna);
      place(dna, choose(dna, familyOf(dna)));
    }
  }
  return { pick, load, target, pressure, byStyle, vectors };
}

// ---------------------------------------------------------------- quality control

function review(dna, chosen, row, ctx) {
  const r = row.find((x) => x.style.id === chosen.id);
  const warnings = [];
  const p = chosen.profile;
  const daytimeAtBedtime = dna.mood === 'bedtime' && chosen.when === 'day';
  if (daytimeAtBedtime) warnings.push('Bedtime book with a daytime style');
  if (dna.mood === 'bedtime' && p.energy >= 4) warnings.push('Style may be too lively for bedtime');
  if (dna.ages[0] <= 2 && p.detail >= 4) warnings.push('Busy style for the youngest readers');
  if (p.ages[0] > dna.ages[0] + 1) warnings.push('Style is aimed at older children');
  const clash = p.avoid.filter((a) => dna.emotions[a] >= 0.2);
  if (clash.length) warnings.push(`Style is not meant for ${clash.join(', ')} stories`);
  // Similar independent books sharing the style.
  for (const other of ctx.byStyle.get(chosen.id)) {
    if (!independent(dna, other)) continue;
    if (cosine(ctx.vectors.get(dna.id), ctx.vectors.get(other.id)) > 0.8)
      warnings.push(`Looks a lot like "${other.title}", which has the same style`);
  }
  const best = row[0];
  let status;
  if (r.score >= 90) status = 'approved';
  else if (r.score >= 80) status = best.score - r.score >= 8 ? 'check' : 'approved';
  else if (r.score >= 70) status = 'reconsider';
  else status = 'reassign';
  if (daytimeAtBedtime) status = 'reassign';
  const confidence =
    r.score >= 88 && status === 'approved' ? 'High' : r.score >= 80 ? 'Medium' : 'Low';

  const diversity = Math.round(Math.max(0, Math.min(100, 100 - ctx.pressure(dna, chosen, 0) * 4)));
  return { r, status, confidence, warnings, diversity };
}

function explain(r) {
  const parts = r.why.slice(0, 3).join('; ');
  const top = Object.entries(r.parts)
    .map(([k, v]) => [k, v * weights[k]])
    .sort((a, b) => b[1] - a[1])[0][0];
  const lead = {
    emotion: 'its feeling matches the story',
    atmosphere: 'its atmosphere fits the story',
    genre: 'it suits what the story is about',
    visual: 'it can tell this story in pictures',
    palette: 'its colours fit the story',
    audience: 'it fits the readers this book is for',
    character: 'it draws these characters well',
  }[top];
  return `Picked because ${lead}${parts ? ` (${parts})` : ''}.`;
}

// ---------------------------------------------------------------- run

const styles = loadStyles();
const styleById = new Map(styles.map((s) => [s.id, s]));
const feedback = settleFeedback(loadFeedback());
const { books, shelfNames } = await loadBooks();
if (pilot > books.length) throw new Error(`--pilot can be at most ${books.length}`);
// A pilot is a spread of shelves (every nth book) cut from the full run, so its picks are the
// real ones.
const step = books.length / pilot;
const pilotIds = new Set(Array.from({ length: pilot }, (_, i) => books[Math.floor(i * step)].id));
const dnas = books.map((b) => {
  const dna = bookDna(b, seriesOf);
  return { ...dna, allTopics: bookTopics(dna) };
});
const scored = dnas.filter((d) => !painted.has(d.id));

const table = new Map();
for (const dna of dnas) {
  const row = [];
  for (const style of styles) {
    const r = applyFeedback(dna, style, score(dna, style), feedback, styleById);
    if (r) row.push({ style, ...r });
  }
  row.sort((a, b) => b.score - a.score);
  table.set(dna.id, row);
}

const ctx = allocate(scored, styles, table);
// Pins from feedback win over the engine.
const pinned = new Set();
for (const [id, fb] of Object.entries(feedback.books ?? {})) {
  if (!fb.pin || !ctx.pick.has(id)) continue;
  if (table.get(id).some((r) => r.style.id === fb.pin)) {
    ctx.pick.set(id, fb.pin);
    pinned.add(id);
  } else
    console.warn(
      `Pin ${fb.pin} for ${id} ignored: ${styles.some((s) => s.id === fb.pin) ? 'that style breaks a hard rule for this book' : 'no style has that id'}`,
    );
}

const allAssignments = dnas.map((dna) => {
  const row = table.get(dna.id);
  if (painted.has(dna.id)) {
    return {
      book_id: dna.id,
      title: dna.title,
      shelf: dna.shelf,
      assigned_style_id: null,
      assigned_style_name: 'Its own painted style (already painted)',
      assignment_status: 'painted',
      closest_styles: row.slice(0, 3).map((r) => r.style.id),
    };
  }
  const chosen = styleById.get(ctx.pick.get(dna.id));
  const q = review(dna, chosen, row, ctx);
  const others = row.filter((r) => r.style.id !== chosen.id);
  const second = others[0];
  const third =
    others.find(
      (r) =>
        r !== second &&
        r.score >= Math.max(75, q.r.score - 15) &&
        r.style.group !== chosen.group &&
        r.style.group !== second?.style.group &&
        ctx.load.get(r.style.id) < ctx.target(r.style),
    ) ?? others[1];
  return {
    book_id: dna.id,
    title: dna.title,
    shelf: dna.shelf,
    mood: dna.mood,
    series: dna.series?.id ?? null,
    assigned_style_id: chosen.id,
    assigned_style_name: chosen.name,
    compatibility_score: q.r.score,
    diversity_score: q.diversity,
    confidence: q.confidence,
    explanation: explain(q.r),
    factor_scores: Object.fromEntries(
      Object.entries(q.r.parts).map(([k, v]) => [k, Math.round(v * 100)]),
    ),
    assignment_status: pinned.has(dna.id) ? 'pinned' : q.status,
    alternative_styles: [second, third].filter(Boolean).map((r) => ({
      id: r.style.id,
      name: r.style.name,
      score: r.score,
      kind: r === second ? 'strong alternative' : 'adventurous',
    })),
    best_possible: { id: row[0].style.id, score: row[0].score },
    warnings: q.warnings,
    care_note: chosen.watchOut || null,
  };
});

const assignments = pilot ? allAssignments.filter((a) => pilotIds.has(a.book_id)) : allAssignments;

/** What picking each book's single best style would do, without the variety engine. */
function bestOnly() {
  const counts = {};
  for (const dna of scored) {
    if (pilot && !pilotIds.has(dna.id)) continue;
    const id = table.get(dna.id)[0].style.id;
    counts[id] = (counts[id] ?? 0) + 1;
  }
  return counts;
}

mkdirSync(outDir, { recursive: true });
// Pilot and "what if" diversity runs go to their own files, so the real picks stay put.
const suffix =
  (pilot ? `-pilot-${pilot}` : '') +
  (diversityPercent === 40 ? '' : `-diversity-${diversityPercent}`);
writeFileSync(
  join(outDir, 'styles.json'),
  `${JSON.stringify(styles, (key, value) => (value instanceof Set ? undefined : value), 1)}\n`,
);
const outDnas = pilot ? dnas.filter((d) => pilotIds.has(d.id)) : dnas;
writeFileSync(join(outDir, `book-dna${suffix}.json`), `${JSON.stringify(outDnas, null, 1)}\n`);
writeFileSync(
  join(outDir, `assignments${suffix}.json`),
  `${JSON.stringify({ creative_diversity: diversityPercent, weights, books: assignments.length, styles: styles.filter((s) => !s.profile.off).length, shelf_names: shelfNames, best_only: bestOnly(), assignments }, null, 1)}\n`,
);

// Summary
const done = assignments.filter((a) => a.assigned_style_id);
const used = new Map();
for (const a of done) used.set(a.assigned_style_id, (used.get(a.assigned_style_id) ?? 0) + 1);
const statuses = {};
for (const a of assignments)
  statuses[a.assignment_status] = (statuses[a.assignment_status] ?? 0) + 1;
const avg = done.reduce((s, a) => s + a.compatibility_score, 0) / done.length;
const avgBest = done.reduce((s, a) => s + a.best_possible.score, 0) / done.length;
console.log(
  `${assignments.length} books, ${styles.length} styles (${used.size} used), creative diversity ${diversityPercent}%`,
);
console.log(
  `Average fit ${avg.toFixed(1)} (best possible on average ${avgBest.toFixed(1)})`,
  statuses,
);
console.log(
  'Most used:',
  [...used]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([id, n]) => `${styleById.get(id).name} ${n}`)
    .join(', '),
);
