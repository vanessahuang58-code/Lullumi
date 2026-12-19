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
const hurtsMe = `(?:${hurting}|abuse|abuses|abused|abusing|bully|bullies|bullied|bullying|threaten|threatens|threatened|yells at|yelled at|yelling at|screams at|screamed at|screaming at|throws|threw|throwing)`;

/**
 * Words that are often only play in a story ("a bear will push me", "lock me
 * in a tower"), so they count only when a person does them.
 */
const playWords =
  '(?:push|pushes|pushed|pushing|shove|shoves|shoved|lock|locks|locked|locking|mean to|beats|beat|beating|scares|scared|frightens)';

/** Who may hurt a child: a person, not a dragon or a bear. */
const someone = `(?:someone|somebody|a man|a woman|a lady|a stranger|a grown up|a grownup|an adult|he|she|they|(?:(?:my|our) )?${people}|(?:my|our) \\w+)`;

/** A person, as the one being hurt ("my mom", "mommy", "us"); never "my ball". */
const aPerson = `(?:me|us|(?:(?:my|our) )?${people})`;

/** Games a child is beaten at, which are not a worry. */
const games = '(?:at|in (?:a |the |our |my )?(?:race|game|match|chess|checkers|cards|tag))';

const patterns: readonly RegExp[] = [
  // Anyone hurting the child ("hits me", "abused me").
  new RegExp(`\\b${hurtsMe} me\\b(?! ${games}\\b)`),
  // A person pushing, beating, scaring or locking in the child or someone at home.
  new RegExp(
    `\\b${someone} (?:\\w+ ){0,3}(?:${hurting}|${playWords}) ${aPerson}\\b(?! ${games}\\b)`,
  ),
  /\bbeat(?:s|ing)? (?:me up|the \w+ out of me)\b/,
  new RegExp(`\\b${someone} (?:\\w+ ){0,2}(?:throws|threw|throwing) (?:\\w+ ){0,3}at me\\b`),
  new RegExp(
    `\\b${someone} (?:\\w+ ){0,3}(?:drinks too much|is drunk|gets drunk|is always drunk)\\b`,
  ),
  // Threats ("he said he will kill me").
  /\b(?:will|would|gonna|going to|wants to|said he|said she|says he|says she) (?:\w+ )?(?:kill|hurt) (?:me|us)\b/,
  // Abuse and touching, in the words schools teach.
  /\b(?:abuse|abused|abuses|abusing|abuser)\b/,
  /\b(?:my )?(?:privates|private parts|private part|private place|private places|no no square|in my pants|in my underwear|under my clothes|under my underwear)\b/,
  /\b(?:secret touch|bad touch|dont tell (?:mom|mommy|mum|dad|daddy|anyone|anybody|nobody)|its our secret|told me (?:not to tell|to keep (?:it )?(?:a )?secret))\b/,
  /\bmakes? me do (?:bad|weird|secret|yucky|scary) things\b/,
  // Being hurt, said the other way round ("I got hit by my brother", "I'm being bullied").
  /\b(?:i|im|i am|i was|i got|i get|i keep getting) (?:\w+ )?(?:hit|hurt|kicked|punched|slapped|spanked|pushed|choked|bullied|touched|locked in|abused|beaten) (?:by|at home)\b/,
  /\b(?:being|getting|been) bullied\b/,
  // Not safe at home.
  /\b(?:dont|do not) feel safe\b/,
  /\b(?:scared|afraid) (?:to go|of going) home\b/,
  new RegExp(
    `\\b(?:i|im|i am) (?:\\w+ )?(?:scared|afraid|frightened) of (?:(?:my|our) )?${people}\\b`,
  ),
  // Hurting themselves or wanting to die.
  /\b(?:i|im|i am) (?:\w+ ){0,2}(?:want|wanna|going|gonna|wish i could) (?:to )?(?:die|be dead|not be alive|disappear forever)\b/,
  /\b(?:i|im|i am) (?:\w+ ){0,2}(?:want|wanna) (?:to )?disappear\b/,
  /\b(?:want|wanna) to end (?:it|my life)\b/,
  /\b(?:i )?(?:dont|do not|dont even) (?:want|wanna) (?:to )?(?:live|be alive|be here)\b/,
  /\b(?:kill|killing|hurt|hurting) myself\b|\b(?:cut|cutting) myself\b(?! a | some )/,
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
