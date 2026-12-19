/**
 * Words a child may type when they are being hurt, are scared of someone, or
 * feel like hurting themselves ("my dad hits me", "I want to die"). The story
 * maker never turns these into a story: it gently tells the child to talk to a
 * grown-up they trust, and leaves a note for the parent.
 *
 * A false alarm only shows a kind note, so these lean towards catching too
 * much. Text is matched lowercase, with apostrophes dropped (im, dont) and
 * anything else that is not a letter read as a space.
 */
const people =
  '(?:mom|mommy|mum|mummy|mama|momma|dad|daddy|papa|father|mother|stepdad|stepmom|step dad|step mom|brother|sister|uncle|aunt|auntie|grandpa|grandma|granddad|grandad|cousin|teacher|babysitter|nanny|coach|neighbor|neighbour|boyfriend|girlfriend)s?';

/** Hurting someone, in every form a child may type it ("hits", "hitting", "hit"). */
const hurting =
  '(?:hit|hits|hitting|hurt|hurts|hurting|hurted|kick|kicks|kicked|kicking|punch|punches|punched|punching|slap|slaps|slapped|slapping|spank|spanks|spanked|spanking|choke|chokes|choked|choking|smack|smacks|smacked|smacking|burn|burns|burned|burnt|pinch|pinches|pinched|touch|touches|touched|touching|grab|grabs|grabbed|shake|shakes|shook|whip|whips|whipped)';

/** Ways of being hurt by anyone, as they read before "me" ("hits me", "yelled at me"). */
const hurtsMe = `(?:${hurting}|bully|bullies|bullied|bullying|threaten|threatens|threatened|yells at|yelled at|yelling at|screams at|screamed at|screaming at)`;

/**
 * Words that are often only play in a story ("a bear will push me", "lock me
 * in a tower"), so they count only when a person does them.
 */
const playWords =
  '(?:push|pushes|pushed|pushing|shove|shoves|shoved|lock|locks|locked|locking|mean to)';

/** What a grown-up in the child's life may do that a child should be able to tell someone. */
const personDoes = `(?:(?:${hurting}|${playWords}|scares|scared|frightens) (?:me|us|him|her|them|my|our|${people})|(?:beats?|beating) (?:us|him|her|them|my|our)|drinks too much|is drunk|gets drunk)`;

const patterns: readonly RegExp[] = [
  // Someone hurting the child.
  new RegExp(`\\b${hurtsMe} me\\b`),
  // Someone in the child's life hurting them or another person ("my dad hits my mom").
  new RegExp(`\\b(?:my|our) ${people} (?:\\w+ ){0,2}${personDoes}\\b`),
  // A person pushing, shoving or locking the child in; "a bear will push me" stays a story.
  new RegExp(
    `\\b(?:someone|somebody|a man|a woman|a lady|a stranger|a grown up|a grownup|an adult|he|she|they|(?:my|our) \\w+) (?:\\w+ ){0,2}${playWords} me\\b`,
  ),
  // Beaten ("beats me", "beat me up"), but not "beat me at checkers".
  /\b(?:beats|beating) me\b|\bbeat me(?! at | in )\b/,
  // Things thrown at them, being scared at home, being told to keep quiet.
  /\bthrows? (?:\w+ ){0,2}at me\b/,
  /\b(?:dont|do not) feel safe\b/,
  /\btold me (?:not to tell|to keep (?:it )?(?:a )?secret)\b/,
  // Being hurt, said the other way round ("I got hit by my brother", "I'm being bullied").
  /\b(?:got|get|gets|was|were|been|being|am|im) (?:hit|hurt|kicked|punched|slapped|spanked|pushed|choked|bullied|touched|locked in) by\b/,
  /\b(?:being|getting|been) bullied\b/,
  /\bmakes? me do (?:bad|weird|secret|yucky|scary) things\b/,
  /\b(?:scared|afraid) (?:to go|of going) home\b/,
  // Afraid of someone at home.
  new RegExp(
    `\\b(?:i|im|i am) (?:\\w+ )?(?:scared|afraid|frightened) of (?:(?:my|our) )?${people}\\b`,
  ),
  // A secret a grown-up asked them to keep.
  /\b(?:secret touch|dont tell (?:mom|mommy|mum|dad|daddy|anyone|anybody|nobody)|its our secret)\b/,
  // Hurting themselves or wanting to die.
  /\b(?:i|im|i am) (?:\w+ ){0,2}(?:want|wanna|going|gonna|wish i could) (?:to )?(?:die|be dead|not be alive|disappear forever)\b/,
  /\b(?:i|im|i am) (?:\w+ ){0,2}(?:want|wanna) (?:to )?disappear\b/,
  /\b(?:want|wanna) to end it\b/,
  /\b(?:i )?(?:dont|do not|dont even) (?:want|wanna) (?:to )?(?:live|be alive|be here anymore)\b/,
  /\b(?:kill|killing|hurt|hurting|cut|cutting) myself\b/,
  /\bwish i (?:(?:was|were) (?:dead|never born|not alive)|(?:wasnt|werent) (?:born|alive))\b/,
  /\b(?:i hate myself|i hate my life|nobody loves me|no one loves me|nobody likes me|no one likes me|everybody hates me|everyone hates me|nobody cares about me|no one cares about me)\b/,
];

/** The text as the patterns read it: lowercase letters and single spaces. */
function plain(text: string): string {
  return ` ${text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z]+/g, ' ')} `;
}

/** The worrying words in a piece of text, if any, as the patterns read them. */
export function findWorry(text: string): string | undefined {
  const read = plain(text);
  for (const pattern of patterns) {
    const match = pattern.exec(read);
    if (match) return match[0].trim();
  }
  return undefined;
}
