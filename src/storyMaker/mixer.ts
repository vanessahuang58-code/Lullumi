import {
  ageGroups,
  readingLevels,
  type AgeGroup,
  type ChoiceMoment,
  type ReadingLevel,
  type StarterStory,
} from '@/stories/starter/types';
import { wovenFor, type WovenFact } from '@/facts/library';
import { loadDictionary, type Dictionary } from '@/words/dictionary';
import { schoolGrades, wordGrades, type SchoolGrade } from '@/words/grades';

import { pagesFor } from './bookPages';
import { readDetails, withoutLook, type FriendDetails } from './friendDetails';
import { readIdea, isNamedThing, type Idea, type IdeaFriend } from './ideas';
import {
  decks,
  group,
  habitatOfAnimal,
  staysHome,
  type Ingredient,
  type Setting,
} from './ingredients';
import { places } from './places';
import { newSeed, numberFrom, seededRandom, type Random } from './random';
import {
  mixerSkeletons,
  quirks,
  shapeSuits,
  twistSuits,
  type Quirk,
  type Skeleton,
  type Twist,
} from './skeletons';
import { plainThing, sizes } from './looks';
import { scenes, sceneSlots, sceneWhere, wayBack, type Scene, type SceneWhere } from './scenes';
import { storyText } from './storyText';
import {
  calmTones,
  cleverStarts,
  dayOpenings,
  dayWeather,
  extras,
  firstChoices,
  friendNames,
  lessons,
  nightOpenings,
  nightWeather,
  recipes,
  secondChoices,
  solutions,
  type ChoiceTemplate,
  type ExtraPool,
  type LeanSlot,
  type Premise,
  type Recipe,
  type SolutionStyle,
  type Tone,
  type Toned,
} from './recipes';
import {
  fill,
  line,
  Mentions,
  readsAsMany,
  slotsIn,
  withArticle,
  type Cast,
  type Line,
  type Mention,
} from './template';
import {
  mascotKinds,
  storyKinds,
  type Companion,
  type MadeStory,
  type StoryKind,
  type StoryMaker,
  type StoryRequest,
} from './types';

/** How the art of a mixed story is described, for a future painter. */
const artStyle =
  'Lullumi Storybook Galaxy: soft watercolour and ink, deep blue and violet night skies with gold stars, warm glowing light, gentle rounded shapes, calm and kind faces.';

/**
 * The free Story mixer: hand-written plots and story parts, filled with
 * ingredients from the child's idea and the ingredient lists.
 */
export const storyMixer: StoryMaker = {
  async make(request) {
    const seed = newSeed();
    return mixStory({ ...request, seed }, await loadDictionary());
  },
  prepare: loadDictionary,
};

/** A request with the seed that picks every random choice: the same seed makes the same story. */
export type MixRequest = StoryRequest & { readonly seed: number };

/** One page: its lines, and where its extra sentences for older readers come from. */
interface PagePlan {
  readonly lines: readonly Line[];
  readonly extras: readonly string[];
  /** The question asked after it, if any: the first starts them off, the others help them on. */
  readonly asks?: 'first' | 'next';
  /**
   * On the page that closes the story's threads, where a kind word fits: how many of its last lines
   * do that, which a true thing about the friend comes before.
   */
  readonly closes?: 1 | 2;
}

/** Keeps track of what this story uses and what is resting. */
class Picker {
  private readonly used = new Set<string>();
  /** How many stories ago each resting key was used: 0 for the last story. */
  private readonly storiesAgo = new Map<string, number>();

  /** `recent` holds each recent story's keys, newest story first. */
  constructor(
    readonly random: Random,
    recent: readonly (readonly string[])[],
  ) {
    recent.forEach((keys, ago) => {
      for (const key of keys) if (!this.storiesAgo.has(key)) this.storiesAgo.set(key, ago);
    });
  }

  isResting(key: string): boolean {
    return this.storiesAgo.has(key) || this.used.has(key);
  }

  /** How long a key has rested: used in this story is least, never used is most. */
  private rest(key: string): number {
    if (this.used.has(key)) return -1;
    return this.storiesAgo.get(key) ?? Infinity;
  }

  /**
   * One of the items whose key is not resting, else one of those that have
   * rested longest, without writing it down: for a try that may be thrown away.
   * Items with more weight come up more often.
   */
  draw<T>(items: readonly T[], key: (item: T) => string, weight?: (item: T) => number): T {
    const fresh = items.filter((item) => !this.isResting(key(item)));
    // When all are resting, one of the two that have rested longest: no plot comes straight
    // back, and the order of plots still changes from round to round.
    const rests = [...new Set(items.map((item) => this.rest(key(item))))].sort((a, b) => b - a);
    const secondLongest = rests[Math.min(1, rests.length - 1)]!;
    const pool = fresh.length
      ? fresh
      : items.filter((item) => this.rest(key(item)) >= secondLongest);
    if (!weight) return this.random.pick(pool);
    let roll = this.random.next() * pool.reduce((sum, item) => sum + weight(item), 0);
    for (const item of pool) {
      roll -= weight(item);
      if (roll < 0) return item;
    }
    return pool[pool.length - 1]!;
  }

  /** Like `draw`, and writes it down. */
  pick<T>(items: readonly T[], key: (item: T) => string, weight?: (item: T) => number): T {
    const item = this.draw(items, key, weight);
    this.used.add(key(item));
    return item;
  }

  /** Whether this story already used it. */
  hasUsed(key: string): boolean {
    return this.used.has(key);
  }

  /** Everything this story used. */
  keys(): readonly string[] {
    return [...this.used];
  }

  /** Writes down something used without picking: a part kept after a try, or the child's own word. */
  note(key: string): void {
    this.used.add(key);
  }
}

/** Makes one story. Exported for tests, which pass the dictionary in. */
export function mixStory(request: MixRequest, dictionary: Dictionary): MadeStory {
  const random = seededRandom(request.seed);
  const { spark } = request;
  const { idea, extraFriend } = understand(request, dictionary);
  const kind: StoryKind = spark?.kind ?? request.kind ?? idea.kindHint ?? random.pick(storyKinds);
  const recipe = recipes[kind];
  const night = kind === 'bedtime' || request.mood === 'bedtime';
  const picker = new Picker(
    random,
    request.notebook.recent.map((entry) => entry.keys),
  );
  const fits = gradeFilter(dictionary, request.grade);

  const { premise, tone, parts } = pickShape(
    { recipe, idea, night, picker, premiseId: spark?.premise },
    request.notebook.combos,
  );

  const place = pickPlace(kind, night, premise, idea, picker);
  // A mystery keeps someone hidden until its discovery. When the family's own idea names a
  // friend, that friend helps look from page 1, and someone else is found.
  const helpsLook = kind === 'mystery' && !spark && idea.friend !== undefined;
  const cast = castStory({
    night,
    premise,
    place,
    idea,
    extraFriend,
    helpsLook,
    picker,
    fits,
    request,
  });

  const length = request.length ?? 'medium';
  const plan = planPages({
    recipe,
    premise,
    where: place.habitat === 'space' ? 'space' : sceneWhere[kind],
    parts,
    tone,
    night,
    picker,
    idea,
    isShort: length === 'short',
    pages: pagesFor(length, request.idea, request.grade),
  });
  const pages = withSaid(weaveFact(plan, { place, cast, picker }), idea, {
    palAsked: helpsLook || extraFriend !== undefined,
    helpsLook,
    isMystery: kind === 'mystery',
  });
  const pageExtras = pickExtras(pages, cast, random);

  const choiceTemplates = pages.flatMap((page, i) =>
    page.asks
      ? {
          afterPage: i + 1,
          choice: pickKeyed(
            page.asks === 'first' ? firstChoices : secondChoices,
            picker,
            page.asks === 'first' ? 'choice:first' : 'choice:second',
          ),
        }
      : [],
  );

  const text = Object.fromEntries(
    ageGroups.map((age) => [
      age,
      Object.fromEntries(
        readingLevels.map((level) => [level, writeVersion(pages, pageExtras, cast, age, level)]),
      ),
    ]),
  ) as StarterStory['text'];

  // Titles and questions name everyone briefly ("Pip"), as if met already.
  const allSaid = Mentions.everyoneMet();
  const title = titleCase(fill(random.pick(premise.titles), cast, allSaid.copy()));
  const story: MadeStory['story'] = {
    title,
    mood: night ? 'bedtime' : 'daytime',
    blurb: premise.blurb,
    lesson: random.pick(lessons[parts.style]),
    artStyle,
    // What each page's picture shows: the plain full version of the page.
    scenes: text['4-5'].simple,
    text,
    choices: choiceTemplates.map(({ choice, afterPage }) =>
      choiceMoment(choice, afterPage, cast, allSaid),
    ),
  };

  // Only the words the story really uses, so "Lumi heard" never claims more.
  // A possessive counts for its word too: "the zebra's stripes" uses "zebra".
  const tokens =
    storyText(story)
      .join(' ')
      .toLowerCase()
      .match(/[a-z]+(?:['’][a-z]+)*/g) ?? [];
  const said = new Set(
    tokens.flatMap((t) => (contractions.has(t) ? [t] : [t, t.replace(/['’]s$/, '')])),
  );
  const isUsed = (word: string) =>
    word
      .toLowerCase()
      .split(' ')
      .every((w) => said.has(w));
  return {
    story,
    kind,
    heard: idea.heard.filter(isUsed),
    ...(place.habitat && { place: place.habitat }),
    friends: [cast.friend, cast.pal].flatMap(({ look, later, kind }) =>
      look ? [{ name: later, kind, look }] : [],
    ),
    entry: { keys: picker.keys(), combo: parts.combo },
  };
}

/** What the family's words ask for: the idea, how its friend looks, and a second friend. */
interface Understood {
  readonly idea: Idea & { readonly details?: FriendDetails };
  /** Another animal or creature the family added to a spark, who comes along too. */
  readonly extraFriend?: IdeaFriend;
}

/** "It's a dragon", "make it a dragon": the family swaps the spark's friend for another. */
const swapsFriend =
  /\b(?:it['’]?s|it is|he is|she is|make (?:it|him|her)|change (?:it|him|her) to) an? /i;

/** Reads the family's words, on top of the spark they built on, if any. */
function understand({ idea: text, spark }: StoryRequest, dictionary: Dictionary): Understood {
  const plain = readIdea(text, dictionary);
  // With a swapped friend, or a mystery's own, "it" is the friend the family named.
  const swapped = !spark?.friend || (plain.friend?.kind && swapsFriend.test(text));
  const about = swapped ? plain.friend : spark.friend;
  const second = plain.secondFriend && { extraFriend: plain.secondFriend };
  if (!about && !spark) return { idea: plain };
  const details = readDetails(text, about ?? {});
  if (!spark) {
    if (!details.heard.length) return { idea: plain, ...second };
    const rest = readIdea(details.rest, dictionary);
    // What the friend is and does was read with all the words there.
    const friend = { ...plain.friend, ...(details.name && { name: details.name }) };
    return {
      idea: { ...rest, friend, details, words: plain.words, ...heardOf(details, rest) },
      ...second,
    };
  }
  const own = swapped ? '' : `${spark.friend!.kind}|${spark.friend!.name}`;
  const rest = readIdea(
    own ? details.rest.replace(new RegExp(`\\b(?:${own})\\b`, 'gi'), '') : details.rest,
    dictionary,
  );
  const friend = swapped ? plain.friend : spark.friend;
  // "She is named Rosie": a name with no other animal is the friend's own.
  const given = details.name ?? (rest.friend?.kind ? undefined : rest.friend?.name);
  const name = given ?? friend?.name ?? spark.friend?.name;
  const slot = (theirs: string | undefined, added: readonly string[]) =>
    theirs ? [theirs, ...added] : added;
  const { friend: _added, ...others } = rest;
  return {
    idea: {
      ...others,
      ...((friend || name) && { friend: { ...friend, ...(name && { name }) } }),
      foods: slot(spark.food, rest.foods),
      things: slot(spark.thing, rest.things),
      toys: slot(spark.toy, rest.toys),
      instruments: slot(spark.instrument, rest.instruments),
      details,
      ...heardOf(details, rest),
    },
    ...(swapped ? second : rest.friend?.kind && { extraFriend: rest.friend }),
  };
}

const heardOf = (details: FriendDetails, rest: Idea) => ({
  heard: [...new Set([...details.heard, ...rest.heard])],
});

/**
 * The pages with lines that make sure what the family asked for is there, when
 * the plot itself has no room for it: who else came along and what was brought
 * (page 1), that friend again later on, and a kind word about how the asked-for friend looks.
 */
function withSaid(
  pages: readonly PagePlan[],
  idea: Understood['idea'],
  {
    palAsked,
    helpsLook,
    isMystery,
  }: {
    /** Whether the family asked for the pal, and it isn't one of our mascots. */
    readonly palAsked: boolean;
    /** Whether the pal is the friend the family's idea is about. */
    readonly helpsLook: boolean;
    /** A mystery's quirk is about the pal, so its pages name the pal already. */
    readonly isMystery: boolean;
  },
): readonly PagePlan[] {
  const plot = pages.flatMap((page) => page.lines.map((l) => l.core)).join(' ');
  /** What was said for a slot and the plot doesn't tell; the slot's own first one stays a slot. */
  const untold = (slot: string, said: readonly string[]) =>
    said.flatMap((text, i) => {
      if (i > 0) return readsAsMany(text) ? text : withArticle(text);
      return plot.includes(`{${slot}`) ? [] : `{${slot}}`;
    });
  const brought = [
    ...untold('thing', idea.things),
    ...untold('toy', idea.toys),
    ...untold('ride', idea.rides),
    ...untold('instrument', idea.instruments),
  ].slice(0, mostBrought);
  const packed = idea.foods.filter((_, i) => i > 0 || !plot.includes('{food'));
  const first = [
    ...(palAsked ? [line('{pal} came too!', '{pal} had come along to play, too.')] : []),
    ...(brought.length
      ? [
          line(
            `{name} had ${inWords(brought)}.`,
            `{name} had brought along ${inWords(brought)}, just in case.`,
          ),
        ]
      : []),
    ...(packed.length
      ? [line(`Yum, ${inWords(packed)}!`, `{name} had packed some ${inWords(packed)} to share.`)]
      : []),
  ];
  const palAgain = palAsked && !isMystery;
  const later = palAgain
    ? [line('{pal} stays close.', '{pal} stayed close to {name} the whole time.')]
    : [];
  const last = [
    ...(palAgain ? [line('{pal} hugs you!', '{pal} gave {name} a great big hug.')] : []),
    ...kindWord(idea.details, helpsLook ? '{pal}' : '{friend}'),
  ];
  return pages.map((page, i) => {
    if (i === 0) return { ...page, lines: [...page.lines, ...first] };
    if (i === halfway) return { ...page, lines: [...page.lines, ...later] };
    if (page.closes) return { ...page, lines: [...page.lines, ...last] };
    return page;
  });
}

/** The plot's own last page, by its place in the list: who came along is met again there. */
const halfway = 3;

/** How many things the child brings along at most, so page 1 stays a page. */
const mostBrought = 4;

/** "a kite", "a kite and a drum", "a kite, a drum and a teapot". */
const inWords = (items: readonly string[]) => items.join(', ').replace(/, ([^,]*)$/, ' and $1');

/** What the child says about how `friend` looks, near the end. */
function kindWord(details: FriendDetails | undefined, friend: '{friend}' | '{pal}'): Line[] {
  const feature = inWords((details?.features ?? []).map((f) => f.replace(/^an? /, '')));
  const praise = feature
    ? `I love your ${feature}`
    : details?.look && `You are my favorite ${details.look} friend`;
  if (!praise) return [];
  return [
    line(
      `“${praise}!”`,
      `“${praise},” {name} told ${friend}, and ${friend} smiled the biggest smile.`,
    ),
  ];
}

/** The lists a story's thing, toy, helper, ride and instrument come from. */
export const thingDecks = ['objects', 'play', 'music', 'travel', 'jobs'] as const;

let listed: ReadonlySet<string> | undefined;

/** Every thing on the lists a story's things come from, by its lowercase name, built once. */
function listedThings(): ReadonlySet<string> {
  listed ??= new Set(
    thingDecks.flatMap((deck) => decks[deck].map((item) => item.text.toLowerCase())),
  );
  return listed;
}

/** "It's", "let's": not possessives, so they never count as "it" or "let". */
const contractions = new Set(
  [
    "it's",
    "that's",
    "let's",
    "there's",
    "what's",
    "she's",
    "he's",
    "here's",
    "who's",
    "where's",
  ].flatMap((w) => [w, w.replace("'", '’')]),
);

/**
 * The plot, its story skeleton and its parts, together a shape (plot,
 * skeleton, solution, ending) the child has never had. Each try draws them all
 * again; only after thousands of stories of one kind could a shape come back.
 * Writes down what it keeps.
 */
function pickShape(
  {
    recipe,
    idea,
    night,
    picker,
    premiseId,
  }: {
    recipe: Recipe;
    idea: Idea;
    night: boolean;
    picker: Picker;
    /** The one plot to use, when the family built on a spark. */
    premiseId: string | undefined;
  },
  combos: readonly string[],
): { premise: Premise; tone: Tone; parts: Parts } {
  // A mystery's clever moment is its own (page 6), so it is solved another way.
  const styles: readonly SolutionStyle[] =
    recipe.kind === 'mystery' ? recipe.styles.filter((s) => s !== 'clever') : recipe.styles;
  const had = new Set(combos);
  // Skeletons this child has ever had: a fresh one is picked while any are left.
  const hadSkeletonIds = new Set(combos.map(skeletonOfCombo));
  const forKind = skeletonsFor(recipe.kind, night);
  const sparked = recipe.premises.find((p) => p.id === premiseId);
  const draw = () => {
    const premise = sparked ?? drawPremise(recipe, idea, picker);
    const tone = pickTone(recipe, night, picker.random);
    const skeleton = drawSkeleton(forKind, premise, picker, hadSkeletonIds);
    return {
      premise,
      tone,
      parts: pickParts(recipe, styles, tone, picker, premise, skeleton, night),
    };
  };
  let shape = draw();
  for (let tries = 0; tries < 30 && had.has(shape.parts.combo); tries++) shape = draw();
  picker.note(premiseKey(recipe, shape.premise));
  for (const key of shape.parts.keys) picker.note(key);
  return shape;
}

const skeletonKey = (s: Skeleton) => `skeleton:${s.id}`;
const shapeKey = (s: Skeleton) => `shape:${s.shape.id}`;
const twistKey = (s: Skeleton) => `twist:${s.twist.id}`;
const quirkKey = (q: Quirk) => `quirk:${q.id}`;

/** Whether a twist's page names the new friend. */
const namesFriend = (twist: Twist) => twist.lines.some((l) => l.core.includes('{friend}'));

/**
 * The skeletons a kind of story can use: at night, only calm twists and shapes
 * that suit a bedtime story. A mystery's twist comes before its reveal, so it
 * may not name the new friend. Mysteries and teamwork stories stay down to
 * earth, so they skip out-of-this-world twists.
 */
export function skeletonsFor(kind: StoryKind, night: boolean): readonly Skeleton[] {
  const grounded = kind === 'mystery' || kind === 'teamwork';
  return mixerSkeletons.filter(
    (s) =>
      s.shape.kinds.includes(kind) &&
      (!night || (s.twist.calm && s.shape.kinds.includes('bedtime'))) &&
      (kind !== 'mystery' || !namesFriend(s.twist)) &&
      (!grounded || s.twist.wildness !== 'cosmic'),
  );
}

/**
 * A story skeleton from `forKind` for this plot: one whose shape and twist
 * suit the plot's trouble, that this child has never had, and whose shape and
 * twist have both rested. Each rule is let go, least important first, when
 * nothing is left.
 */
function drawSkeleton(
  forKind: readonly Skeleton[],
  premise: Premise,
  picker: Picker,
  hadSkeletonIds: ReadonlySet<string>,
): Skeleton {
  const narrowings: ((s: Skeleton) => boolean)[] = [
    (s) => twistSuits(s.twist, premise.troubles) && shapeSuits(s.shape, premise.troubles),
    (s) => !hadSkeletonIds.has(s.id),
    (s) => !picker.isResting(twistKey(s)),
    // Some plots suit only a few shapes, so a shape's rest is let go first.
    (s) => !picker.isResting(shapeKey(s)),
  ];
  return picker.draw(narrowed(forKind, narrowings), skeletonKey);
}

/**
 * The pages: what each says, and where its extra sentences for older readers
 * come from. The plot starts the story (pages 2 to 4), the skeleton's shape
 * carries it on, its twist turns it, the solution fixes it, and the page after
 * settles the twist's own muddle (when it left one), closes the shape and pays
 * off the friend's quirk. A mystery reads only the shape's first page, and
 * makes its discovery before the solution.
 *
 * A short book has no shape: it goes from the plot to its solution, with a
 * twist or a small adventure (`scenes`) on the way, or both. Any other has two
 * pages more for each small adventure, and one more when it closes unhurried.
 */
function planPages({
  recipe,
  premise,
  where,
  parts,
  tone,
  night,
  picker,
  idea,
  isShort,
  pages,
}: {
  recipe: Recipe;
  premise: Premise;
  /** Where the book's scenes happen. */
  where: SceneWhere;
  parts: Parts;
  tone: Tone;
  night: boolean;
  picker: Picker;
  idea: Idea;
  isShort: boolean;
  /** How many pages to plan. */
  pages: number;
}): PagePlan[] {
  const isMystery = recipe.kind === 'mystery';
  const { shape, twist } = parts.skeleton;
  const openings = night ? nightOpenings : dayOpenings;
  const opening = pickToned(openings, tone, picker, `${night ? 'night' : 'day'}:opening`);
  // A mystery keeps its new friend hidden until the reveal, so its quirk belongs to the pal.
  const [slip, payoff] = parts.quirk.lines.map((l) => (isMystery ? quirkOfPal(l) : l)) as [
    Line,
    Line,
  ];
  const start: PagePlan[] = [
    { lines: [opening], extras: ['place', 'smell'] },
    { lines: [premise.trigger], extras: ['sound', 'buddy'], asks: 'first' },
    { lines: [premise.grow[0]], extras: ['buddy', 'worry'] },
    { lines: [premise.grow[1], slip], extras: ['worry', 'place'] },
  ];
  // A mystery's clever find, and the surprise it uncovers.
  const reveal: PagePlan[] =
    isMystery && premise.reveal
      ? [
          {
            lines: [picker.random.pick(cleverStarts), premise.clever, premise.reveal],
            extras: ['worry'],
          },
        ]
      : [];
  const solution: PagePlan = { lines: parts.solution, extras: ['happy'] };
  const ending: PagePlan = { lines: [parts.ending], extras: ['happy'] };

  const turn: PagePlan = { lines: twist.lines, extras: ['buddy', 'worry'] };
  const settled = twist.settles ? [twist.settles] : [];
  // The big moment is a mystery's reveal, and any other story's twist.
  const toBigMoment = (way: readonly PagePlan[]) =>
    reveal.length ? asking([...way, turn], 'next') : [...asking(way, 'next'), turn];
  const scenesFor = (count: number) =>
    pickScenes({ count, premise, where, night, isMystery, picker, idea });
  const close = { extras: ['food', 'happy'], closes: 1 } as const;

  if (isShort) {
    const extra = pages - barestPages;
    const way = [...start, ...scenesFor(Math.floor(extra / 2)).flat()];
    const turns = extra % 2 === 1;
    const lastLines = [...(turns ? settled : []), payoff];
    return [
      ...(turns ? toBigMoment(way) : asking(way, 'next')),
      ...reveal,
      ...(reveal.length
        ? [{ ...close, lines: [...parts.solution, ...lastLines] }]
        : [solution, { ...close, lines: lastLines }]),
      ending,
    ];
  }

  const middle: PagePlan[] = [
    { lines: [shape.pages[0]], extras: ['place', 'smell'] },
    ...(reveal.length ? [] : [{ lines: [shape.pages[1]], extras: ['buddy', 'worry'] }]),
  ];
  const extra = pages - shapedPages;
  const unhurried = extra % 2 === 1;
  const beforeEnd: PagePlan[] = [
    ...reveal,
    solution,
    ...(unhurried
      ? [
          { lines: [...settled, shape.pages[2]], extras: ['happy'] },
          { ...close, lines: [payoff] },
        ]
      : [{ ...close, lines: [...settled, shape.pages[2], payoff], closes: 2 as const }]),
    ending,
  ];
  const [first = [], ...others] = scenesFor(Math.floor(extra / 2));
  // With two more adventures before the big moment's question, there is room for one here.
  const shaped = others.length > 1 ? asking(middle, 'next') : middle;
  return [...start, ...first, ...toBigMoment([...shaped, ...others.flat()]), ...beforeEnd];
}

/** The pages of a short book with no twist and no small adventure. */
const barestPages = 7;

/** The pages of any other book with no small adventure. */
const shapedPages = 10;

/** The pages, with a question after the last one. */
function asking(pages: readonly PagePlan[], asks: 'first' | 'next'): PagePlan[] {
  return pages.map((page, i) => (i === pages.length - 1 ? { ...page, asks } : page));
}

/**
 * Small adventures for a book, two pages each, ones about what the family added first.
 * None is about something the plot already tells its own story of, and a
 * mystery's hidden friend stays hidden.
 */
function pickScenes({
  count,
  premise,
  where,
  night,
  isMystery,
  picker,
  idea,
}: {
  count: number;
  premise: Premise;
  where: SceneWhere;
  night: boolean;
  isMystery: boolean;
  picker: Picker;
  idea: Idea;
}): PagePlan[][] {
  const told = slotsIn(
    [premise.trigger, ...premise.grow, premise.clever, premise.reveal]
      .map((l) => l?.core)
      .join(' '),
  );
  const usable = scenes.filter(
    (scene) =>
      (scene.calm || !night) &&
      (!scene.where || scene.where === where) &&
      !scene.notWith?.includes(premise.id) &&
      sceneSlots(scene).every((slot) =>
        slot === 'friend' ? !isMystery : slot === 'pal' || !told.includes(slot),
      ),
  );
  // The friend and the pal are in every plot already, so a scene about them is not special.
  const added = (scene: Scene) =>
    sceneSlots(scene).some(
      (slot) => slot !== 'friend' && slot !== 'pal' && ideaHas(idea, slot as LeanSlot),
    );
  const key = (scene: Scene) => `scene:${scene.id}`;
  const backKey = (l: Line) => `back:${l.tiny}`;
  return Array.from({ length: count }, () => {
    const left = usable.filter((scene) => !picker.hasUsed(key(scene)));
    const asked = left.filter(added);
    const scene = picker.pick(asked.length ? asked : left, key);
    const [meets, turnsOut] = scene.lines;
    const back = picker.pick(
      wayBack.filter((l) => !picker.hasUsed(backKey(l))),
      backKey,
    );
    return [
      { lines: [meets], extras: ['buddy', 'place'] },
      { lines: [turnsOut, back], extras: ['buddy', 'place'] },
    ];
  });
}

/**
 * The pages with one true thing slipped in, when the fact library has one that
 * fits the place or the new friend and has rested. It happens in the story, so
 * the story never says that it is a fact.
 */
function weaveFact(
  pages: readonly PagePlan[],
  { place, cast, picker }: { place: Setting; cast: Cast; picker: Picker },
): readonly PagePlan[] {
  const key = ({ id }: WovenFact) => `fact:${id}`;
  const rested = wovenFor(place.id, cast.friend.kind).filter(
    (fact) => !picker.isResting(key(fact)),
  );
  if (!rested.length) return pages;
  const { line } = picker.pick(rested, key);
  // In the quiet moments, where nothing is at stake: a place's while the story looks around on
  // page 1, a friend's while everyone is happy near the end, before that page's closing lines.
  const at = line.when === 'friend' ? pages.findIndex((page) => page.closes) : 0;
  const linesAfter = pages[at]?.closes ?? 0;
  return pages.map((page, i) =>
    i === at
      ? {
          ...page,
          lines: [
            ...page.lines.slice(0, page.lines.length - linesAfter),
            line,
            ...page.lines.slice(page.lines.length - linesAfter),
          ],
        }
      : page,
  );
}

/** A quirk line about the pal instead of the new friend. */
function quirkOfPal(line: Line): Line {
  const swap = (text: string) => text.replaceAll('{friend}', '{pal}');
  return { tiny: swap(line.tiny), core: swap(line.core) };
}

/**
 * Draws a list item from those `usable` allows (any item when none is),
 * without writing it down. Its key is `prefix:` and a short fingerprint of the
 * item's words, so adding or moving a hand-written line never changes what a
 * child's notebook means.
 */
function drawKeyed<T>(
  items: readonly T[],
  picker: Picker,
  prefix: string,
  usable: (item: T) => boolean = () => true,
): readonly [T, string] {
  const keyed = items.map((item) => [item, `${prefix}:${fingerprint(item)}`] as const);
  const fitting = keyed.filter(([item]) => usable(item));
  return picker.draw(fitting.length ? fitting : keyed, ([, key]) => key);
}

/** A short, stable name for a story part, from its words. */
function fingerprint(item: unknown): string {
  return numberFrom(JSON.stringify(item)).toString(36);
}

/** Like `drawKeyed`, and writes it down. */
function pickKeyed<T>(
  items: readonly T[],
  picker: Picker,
  prefix: string,
  usable?: (item: T) => boolean,
): T {
  const [item, key] = drawKeyed(items, picker, prefix, usable);
  picker.note(key);
  return item;
}

/** Whether a template needs a detail of the place that this place doesn't have. */
function needsMissing(template: string, cast: Cast): boolean {
  return (['see', 'hear', 'smell', 'food'] as const).some(
    (field) => template.includes(`{place.${field}}`) && cast.place[field] === '',
  );
}

const fitsTone = (tone: Tone) => (item: Toned) => !item.tones || item.tones.includes(tone);

function pickToned(items: readonly Toned[], tone: Tone, picker: Picker, prefix: string): Line {
  return pickKeyed(items, picker, prefix, fitsTone(tone)).line;
}

function pickTone(recipe: Recipe, night: boolean, random: Random): Tone {
  const calm = recipe.tones.filter((t) => calmTones.includes(t));
  return random.pick(night && calm.length ? calm : recipe.tones);
}

interface Parts {
  readonly skeleton: Skeleton;
  readonly quirk: Quirk;
  readonly solution: readonly Line[];
  readonly style: SolutionStyle;
  readonly ending: Line;
  readonly combo: string;
  /** What to write down once this shape is kept. */
  readonly keys: readonly string[];
}

/** The skeleton id a combo starts with. */
export const skeletonOfCombo = (combo: string) => combo.split('|')[0]!;

/**
 * A quirk, solution and ending for the skeleton, preferring ones that are
 * resting least. The solution follows the twist when it can. Nothing is
 * written down: the caller keeps or throws away the shape.
 */
function pickParts(
  recipe: Recipe,
  styles: readonly SolutionStyle[],
  tone: Tone,
  picker: Picker,
  premise: Premise,
  skeleton: Skeleton,
  night: boolean,
): Parts {
  const { kind } = recipe;
  const quirk = picker.draw(night ? quirks.filter((q) => q.calm) : quirks, quirkKey);
  const followed = skeleton.twist.styles.filter((s) => styles.includes(s));
  const style = picker.random.pick(followed.length ? followed : styles);
  const [solutionLine, solutionKey] =
    style === 'clever'
      ? drawKeyed(cleverStarts, picker, 'solution:clever')
      : drawKeyed(solutions[style], picker, `solution:${style}`);
  const solution = style === 'clever' ? [solutionLine, premise.clever] : [solutionLine];
  const [ending, endingKey] = drawKeyed(recipe.endings, picker, `${kind}:ending`, fitsTone(tone));
  return {
    skeleton,
    quirk,
    solution,
    style,
    ending: ending.line,
    // The skeleton comes first: `skeletonOfCombo` reads it back.
    combo: [skeleton.id, premiseKey(recipe, premise), solutionKey, endingKey].join('|'),
    keys: [
      skeletonKey(skeleton),
      shapeKey(skeleton),
      twistKey(skeleton),
      quirkKey(quirk),
      solutionKey,
      endingKey,
    ],
  };
}

const premiseKey = (recipe: Recipe, premise: Premise) => `${recipe.kind}/${premise.id}`;

/** Plots that match the idea's words, or lean on what the idea named, come up more often. */
function drawPremise(recipe: Recipe, idea: Idea, picker: Picker): Premise {
  return picker.draw(
    recipe.premises,
    (p) => premiseKey(recipe, p),
    (p) => {
      const hits = p.words.filter((w) => idea.words.has(w)).length;
      const leans = (p.leansOn ?? []).filter((slot) => ideaHas(idea, slot)).length;
      return 1 + hits * 6 + leans * 2;
    },
  );
}

function ideaHas(idea: Idea, slot: LeanSlot): boolean {
  switch (slot) {
    case 'friend':
      return idea.friend !== undefined;
    case 'food':
      return idea.foods.length > 0;
    case 'thing':
      return idea.things.length > 0;
    case 'toy':
      return idea.toys.length > 0;
    case 'ride':
      return idea.rides.length > 0;
    case 'instrument':
      return idea.instruments.length > 0;
    case 'helper':
      return idea.helpers.length > 0;
  }
}

/**
 * The place: the one the idea named, else one that suits the story kind, the
 * time of day, the plot, and where the idea's animal lives.
 */
function pickPlace(
  kind: StoryKind,
  night: boolean,
  premise: Premise,
  idea: Idea,
  picker: Picker,
): Setting {
  if (idea.place) {
    picker.note(idea.place.id);
    return idea.place;
  }
  const friendAnimal =
    idea.friend?.ingredient?.deck === 'animals' ? idea.friend.ingredient : undefined;
  const home = friendAnimal ? habitatOfAnimal(friendAnimal) : undefined;
  const narrowings: ((p: Setting) => boolean)[] = [
    (p) => (home && staysHome(home) ? p.habitat === home : true),
    (p) =>
      premise.habitats ? p.habitat !== undefined && premise.habitats.includes(p.habitat) : true,
    (p) => p.fits.includes(kind),
    (p) => (night ? p.time !== 'day' : p.time !== 'night'),
  ];
  return picker.pick(narrowed(places, narrowings), (p) => p.id);
}

/**
 * The items that pass every test, dropping the last (least important) test
 * until some are left.
 */
function narrowed<T>(items: readonly T[], tests: readonly ((item: T) => boolean)[]): readonly T[] {
  for (let keep = tests.length; keep > 0; keep--) {
    const kept = tests.slice(0, keep);
    const pool = items.filter((item) => kept.every((test) => test(item)));
    if (pool.length) return pool;
  }
  return items;
}

/** Whether every word of an ingredient is one a child of this grade knows (or one grade up). */
function gradeFilter(dictionary: Dictionary, grade: SchoolGrade): (text: string) => boolean {
  const reach = Math.min(schoolGrades.indexOf(grade), wordGrades.length - 1);
  // Each story checks the same lists many times over.
  const checked = new Map<string, boolean>();
  return (text) => {
    let fits = checked.get(text);
    if (fits === undefined) {
      fits = text
        .toLowerCase()
        .split(/[\s-]+/)
        .every((word) => {
          const known = dictionary.lookup(word);
          if (!known?.grade || known.grade === 'stretch') return false;
          return wordGrades.indexOf(known.grade) <= reach;
        });
      checked.set(text, fits);
    }
    return fits;
  };
}

interface CastInputs {
  readonly night: boolean;
  readonly premise: Premise;
  readonly place: Setting;
  readonly idea: Understood['idea'];
  readonly extraFriend: IdeaFriend | undefined;
  /** Whether the idea's friend is the pal who helps look, and a mystery finds someone else. */
  readonly helpsLook: boolean;
  readonly picker: Picker;
  readonly fits: (text: string) => boolean;
  readonly request: StoryRequest;
}

function castStory({
  night,
  premise,
  place,
  idea,
  extraFriend,
  helpsLook,
  picker,
  fits,
  request,
}: CastInputs): Cast {
  const random = picker.random;
  const buddyName: Companion = request.companion ?? (night ? 'Luna' : 'Lumi');
  const palName = random.pick(
    (Object.keys(mascotKinds) as Companion[]).filter((c) => c !== buddyName),
  );

  /** An ingredient from the idea when it named one, else a fresh one that fits the child's grade. */
  const choose = (said: readonly string[], items: readonly Ingredient[], slot: string): string => {
    const asked = said.find((text) => !picker.hasUsed(`${slot}:${text.toLowerCase()}`));
    if (asked) {
      picker.note(`${slot}:${asked.toLowerCase()}`);
      return asked;
    }
    const readable = items.filter((item) => fits(item.text));
    const item = picker.pick(
      readable.length ? readable : items,
      (i) => `${slot}:${i.text.toLowerCase()}`,
    );
    return item.text;
  };
  const named = (text: string): Mention => {
    const many = listedThings().has(plainThing(text).toLowerCase()) && readsAsMany(text);
    return { first: many ? text : withArticle(text), later: `the ${text}`, kind: text, many };
  };

  const asked = castFriend(place, idea, picker, fits);
  const second = extraFriend && castExtraFriend(extraFriend, asked.later, picker);
  // Someone the family didn't ask for gets nothing the idea says about its own friend.
  const { friend: _asked, details: _details, ...noFriend } = idea;
  const friend = helpsLook ? (second ?? castFriend(place, noFriend, picker, fits)) : asked;
  const palAsked = helpsLook ? asked : second;
  const toys = group('play', 'Classic toys');
  const rides = decks.travel.filter(isNamedThing);
  const instruments = group('music', 'Instruments');
  const games = [
    ...group('play', 'Outdoor games and play'),
    ...group('play', night ? 'Calm bedtime activities' : 'Rainy day indoor games'),
  ];

  return {
    buddy: {
      first: `${buddyName} the ${mascotKinds[buddyName]}`,
      later: buddyName,
      kind: mascotKinds[buddyName],
    },
    pal: palAsked ?? {
      first: `${palName} the ${mascotKinds[palName]}`,
      later: palName,
      kind: mascotKinds[palName],
    },
    friend,
    // In the plot where it grows and grows, its size is the plot's to tell.
    thing: named(
      choose(
        premise.id === 'giant-thing' ? idea.things.map((t) => plainThing(t, sizes)) : idea.things,
        decks.objects,
        'thing',
      ),
    ),
    toy: named(choose(idea.toys, toys, 'toy')),
    // Not the friend's own job: "a firefighter named Sam" has no second firefighter.
    helper: named(
      choose(
        idea.helpers,
        decks.jobs.filter((job) => job.text !== idea.friend?.kind),
        'helper',
      ),
    ),
    ride: named(choose(idea.rides, rides, 'ride')),
    instrument: named(choose(idea.instruments, instruments, 'instrument')),
    food: choose(idea.foods, decks.foods, 'food'),
    place,
    sound: choose([], decks.sounds, 'sound'),
    game: choose([], games, 'game').toLowerCase(),
    plant: choose(
      idea.plants,
      [...group('plants', 'Trees'), ...group('plants', 'Flowers')],
      'plant',
    ),
    weather: random.pick(night ? nightWeather : dayWeather),
    feeling: random.pick(['happy', 'proud', 'cozy', 'joyful', 'thankful', 'peaceful', 'cheerful']),
    worry: random.pick(['nervous', 'worried', 'unsure', 'wobbly', 'shy']),
    problem: premise.problem,
    goal: premise.goal,
    fixed: premise.fixed,
  };
}

/**
 * The new friend: the one the idea asked for, else an animal or creature
 * that lives where the story is, with a fresh name.
 */
function castFriend(
  place: Setting,
  idea: Understood['idea'],
  picker: Picker,
  fits: (text: string) => boolean,
): Mention {
  const random = picker.random;
  let kind: string;
  if (idea.friend) {
    // Only a name ("a friend called Bo"): a new friend of no particular kind.
    kind = idea.friend.kind ?? 'new friend';
    picker.note(`friend:${kind.toLowerCase()}`);
  } else {
    const local = decks.animals.filter((a) => {
      const home = habitatOfAnimal(a);
      // At a place with no habitat (a town), anyone but sea and long-ago animals can visit;
      // animals that live in many places (birds) visit anywhere but under the sea.
      if (place.habitat === undefined) return !staysHome(home);
      return home === place.habitat || (home === undefined && place.habitat !== 'ocean');
    });
    const pool = random.chance(0.25) ? decks.creatures : local.length ? local : decks.animals;
    const readable = pool.filter((item) => fits(item.text));
    kind = picker.pick(
      readable.length ? readable : pool,
      (a) => `friend:${a.text.toLowerCase()}`,
    ).text;
  }
  const name = idea.friend?.name ?? picker.pick(friendNames, (n) => `name:${n}`);
  if (idea.friend?.name) picker.note(`name:${name}`);
  const { look, features = [], about: does } = idea.details ?? {};
  const has = features.length ? `with ${inWords(features)}` : '';
  const what = withArticle(look ? `${look} ${withoutLook(kind)}` : kind);
  const first = [what, `named ${name}`, has, idea.friend?.about ?? does];
  return {
    first: first.filter(Boolean).join(' '),
    later: name,
    kind,
    look: [what, has].filter(Boolean).join(' '),
  };
}

/** The second friend a family added, by the name they gave or a fresh one. */
function castExtraFriend(
  { kind, name: given, look, about }: IdeaFriend,
  taken: string,
  picker: Picker,
): Mention {
  const name =
    given ??
    picker.pick(
      // No shared first letter, so nobody mixes up "Mo" and "Momo".
      friendNames.filter((n) => n[0] !== taken[0]),
      (n) => `name:${n}`,
    );
  const what = withArticle([look, kind].filter(Boolean).join(' '));
  const first = [what, `named ${name}`, about].filter(Boolean).join(' ');
  return { first, later: name, kind: kind!, look: what };
}

/** Up to three extra sentences per page for older readers, none used twice in a story. */
function pickExtras(
  pages: readonly PagePlan[],
  cast: Cast,
  random: Random,
): readonly (readonly string[])[] {
  const usedTemplates = new Set<string>();
  return pages.map((page) => {
    const chosen: string[] = [];
    // Not what the page already says: a page about the sounds there gets no extra sound sentence.
    const said = page.lines.map((l) => l.core).join(' ');
    const repeats = (template: string) =>
      (['{place.see}', '{place.hear}', '{place.smell}', '{place.food}', '{sound}'] as const).some(
        (slot) => template.includes(slot) && said.includes(slot),
      );
    const pools = [...page.extras, 'buddy', 'happy'] as ExtraPool[];
    for (let round = 0; chosen.length < 3 && round < 6; round++) {
      const pool = pools[round % pools.length]!;
      const options = extras[pool].filter(
        (t) => !usedTemplates.has(t) && !needsMissing(t, cast) && !repeats(t),
      );
      if (options.length === 0) continue;
      const template = random.pick(options);
      usedTemplates.add(template);
      chosen.push(template);
    }
    return chosen;
  });
}

/** How each version reads: very short lines or full ones, and how many extra sentences per page. */
const versionShapes: Readonly<
  Record<AgeGroup, Readonly<Record<ReadingLevel, readonly ['tiny' | 'core', number]>>>
> = {
  '2-3': { simple: ['tiny', 0], harder: ['tiny', 0], challenging: ['core', 0] },
  '4-5': { simple: ['core', 0], harder: ['core', 0], challenging: ['core', 1] },
  '6-7': { simple: ['core', 1], harder: ['core', 1], challenging: ['core', 2] },
  '8-9': { simple: ['core', 2], harder: ['core', 2], challenging: ['core', 3] },
};

function writeVersion(
  pages: readonly PagePlan[],
  pageExtras: readonly (readonly string[])[],
  cast: Cast,
  age: AgeGroup,
  level: ReadingLevel,
): readonly string[] {
  const [form, extraCount] = versionShapes[age][level];
  const said = new Mentions();
  return pages.map((page, i) =>
    [
      ...page.lines.map((l) => fill(l[form], cast, said)),
      ...(pageExtras[i] ?? []).slice(0, extraCount).map((t) => fill(t, cast, said)),
    ].join(' '),
  );
}

function choiceMoment(
  choice: ChoiceTemplate,
  afterPage: number,
  cast: Cast,
  said: Mentions,
): ChoiceMoment {
  const write = (text: string) => fill(text, cast, said.copy());
  return {
    afterPage,
    ask: write(choice.ask),
    options: [
      {
        icon: choice.options[0].icon,
        label: write(choice.options[0].label),
        line: write(choice.options[0].line),
      },
      {
        icon: choice.options[1].icon,
        label: write(choice.options[1].label),
        line: write(choice.options[1].line),
      },
    ],
  };
}

/** Capital letters on the main words of a title. */
function titleCase(title: string): string {
  const small = new Set(['a', 'an', 'the', 'and', 'of', 'to', 'in', 'on', 'at', 'for', 'with']);
  return title
    .split(' ')
    .map((word, i) =>
      i > 0 && small.has(word) ? word : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ');
}
