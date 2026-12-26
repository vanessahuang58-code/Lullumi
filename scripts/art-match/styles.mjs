// The style catalog: the portfolio's styles with the matcher's profile, picture prompt and fun
// fact for each. Used by match.mjs (the whole library) and recommend.mjs (one new story).
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

import { mediumWords } from '../../src/artStyles/bookDna.ts';
import { recipes } from './recipes/index.mjs';
import { inspiration, inspirationLine } from './recipes/inspiration.mjs';
import { profiles } from './style-profiles.mjs';
import { addedStyles, laterStyles } from './styles-added.mjs';

const here = dirname(fileURLToPath(import.meta.url));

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

function checkInspiration(numbers) {
  for (const [n, i] of Object.entries(inspiration)) {
    if (!numbers.has(Number(n))) throw new Error(`inspiration.mjs: style ${n} does not exist`);
    if (i.pd && !quotedTitle(n))
      throw new Error(`inspiration.mjs: style ${n} is public domain but quotes no artwork`);
  }
}

export function loadStyles() {
  const rows = [...loadPortfolio().map((r, i) => [...r, profiles[i + 1]]), ...addedStyles].map(
    (r, i) => [i + 1, r],
  );
  rows.push(...Object.entries(laterStyles).map(([n, r]) => [Number(n), r]));
  checkInspiration(new Set(rows.map(([n]) => n)));
  return rows.map(([n, r]) => {
    const [name, group, look, fits, when, palette, texture, search, watchOut, profile] = r;
    if (!profile) throw new Error(`Style ${n} (${name}) has no profile`);
    const style = {
      id: `STYLE_${String(n).padStart(3, '0')}`,
      number: n,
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
