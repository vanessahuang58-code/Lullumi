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
  '(?:mom|mommy|mum|mummy|mama|momma|dad|daddy|papa|father|mother|stepdad|stepmom|step dad|step mom|stepfather|stepmother|step father|step mother|stepbrother|stepsister|brother|sister|uncle|aunt|auntie|grandpa|grandma|granddad|grandad|grandfather|grandmother|granny|grannie|gran|nan|nana|nanna|cousin|husband|wife|godfather|godmother|foster mom|foster dad|foster mum|foster parent|carer|caregiver|teacher|tutor|babysitter|nanny|coach|neighbor|neighbour|boyfriend|girlfriend|pastor|priest)s?';

/** Hurting, in every form a child may type it ("hits", "hitting", "hit"); never a kind touch. */
const harmingWords =
  'hit|hits|hitting|hurt|hurts|hurting|hurted|kick|kicks|kicked|kicking|punch|punches|punched|punching|slap|slaps|slapped|slapping|spank|spanks|spanked|spanking|choke|chokes|choked|choking|smack|smacks|smacked|smacking|burn|burns|burned|burnt|pinch|pinches|pinched|whip|whips|whipped';
const harming = `(?:${harmingWords})`;

/** Hurting, or touching and grabbing, which hurt a child but not "my hair" or "my hand". */
const hurting = `(?:${harmingWords}|touch|touches|touched|touching|grab|grabs|grabbed|shake|shakes|shook)`;

/** Ways of being hurt by anyone, as they read before "me" ("hits me", "yelled at me"). */
const hurtsMe = `(?:${hurting}|abuse|abuses|abused|abusing|bully|bullies|bullied|bullying|threaten|threatens|threatened|yells at|yelled at|yelling at|screams at|screamed at|screaming at|shouts at|shouted at|shouting at)`;

/**
 * Words that are often only play in a story ("a bear will push me", "lock me
 * in a tower"), so they count only when a person does them.
 */
const playWords =
  '(?:push|pushes|pushed|pushing|shove|shoves|shoved|lock|locks|locked|locking|mean to|beats|beat|beating|scares|scared|frightens|throws|threw|throwing)';

/** People outside the family who may hurt a child ("the bully", "a big kid"). */
const others =
  '(?:man|men|woman|women|lady|ladies|guy|guys|stranger|strangers|grown up|grownup|grownups|adult|adults|bully|bullies|kid|kids|boy|boys|girl|girls|friend|friends|classmate|classmates)';

/** Who may hurt a child: a person, not a dragon, a bear or "my dog". */
const someone = `(?:someone|somebody|he|she|they|(?:(?:my|our|the|a|an|some|that|this|those|these) )?(?:(?:big|older|mean|other) )?(?:${people}|${others}))`;

/** Where a person may be hurt ("hits my face"). */
const body = '(?:face|head|arm|arms|leg|legs|back|tummy|belly|neck|bottom|butt|bum|body)';

/** A person, as the one being hurt ("my mom", "mommy", "us"); never "my ball". */
const aPerson = `(?:me|us|(?:(?:my|our) )?${people})`;

/** Things a grown-up gives a child ("grabs me a snack", "threw me the ball", "hit me a high five"). */
const gifts =
  '(?:snack|snacks|toy|toys|treat|treats|ball|balls|party|present|presents|gift|gifts|drink|cookie|cookies|sandwich|book|surprise|frisbee|towel|blanket|pillow|pillows|kiss|kisses|high five|high fives)';

/** Things thrown at a child in play ("threw a snowball at me"); never a drink or a book. */
const thrownInPlay =
  '(?:ball|balls|toy|toys|frisbee|frisbees|pillow|pillows|snowball|snowballs|water balloon|water balloons|beanbag|beanbags)';

/** Games a child is beaten at ("beat me at chess"). */
const games =
  '(?:at|in) (?:a |an |the |our |my )?(?:\\w+ )?(?:race|races|game|games|match|chess|checkers|cards|tag|bee|contest|quiz|monopoly|uno|soccer|football|basketball|baseball|tennis|hide and seek)\\b';

/** Stories a child is scared in ("she scared me in the story"). */
const stories =
  '(?:at|in) (?:a |an |the |our |my )?(?:\\w+ )?(?:story|stories|book|books|movie|movies|film|show|cartoon)\\b(?! (?:room|theater|theatre|store|shop|place|house|club))';

/**
 * Play right after "me" ("pushes me on the swing", "shook me awake"), which is
 * not a worry. Games and stories count only after play words ("beat me at
 * chess"): being hit at a game or a show is still being hit.
 */
const play =
  '(?:(?:on|in|into|around|up|down) (?:a |the |my |our )?(?:swing|swings|wagon|stroller|pram|wheelbarrow|sled|sledge|slide)\\b' +
  `|(?:(?:a|an|some) (?:\\w+ )?|the )${gifts}\\b|awake|up high|up in the air|into the air|in the air|with a (?:pillow|mask|costume)\\b)`;

const patterns: readonly RegExp[] = [
  // Anyone hurting the child ("hits me", "abused me").
  new RegExp(`\\b${hurtsMe} me\\b(?! ${play})`),
  // A person hurting the child or someone at home ("my dad hits my mom").
  new RegExp(`\\b${someone} (?:\\w+ ){0,3}${hurting} ${aPerson}\\b(?! ${play})`),
  // A person pushing, beating, scaring or locking in the child, unless it is play.
  new RegExp(
    `\\b${someone} (?:\\w+ ){0,3}${playWords} ${aPerson}\\b(?! (?:${play}|${games}|${stories}))`,
  ),
  // A person hurting the child's body ("hits my face"), even in a game.
  new RegExp(`\\b${someone} (?:\\w+ ){0,3}${harming} my ${body}\\b`),
  /\bbeat(?:s|ing)? (?:me up|the \w+ out of me)\b/,
  new RegExp(
    `\\b${someone} (?:\\w+ ){0,2}(?:throws|threw|throwing) (?!(?:\\w+ ){0,2}${thrownInPlay} )(?:\\w+ ){0,3}at me\\b`,
  ),
  new RegExp(
    `\\b${someone} (?:\\w+ ){0,3}(?:drinks too much(?! (?:juice|milk|water|soda|pop|lemonade|coffee|tea))|is drunk|gets drunk|is always drunk)\\b`,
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
  /\b(?:being|getting|been) (?:bullied|hurt|hit|beaten|abused)\b/,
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

/** Text as the patterns read it: lowercase words and single spaces. */
function plain(text: string): string {
  return ` ${text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z]+/g, ' ')} `;
}

/** Marks that may end a sentence or set words apart ("hits me. my toys", "hits me - my toys"). */
const sentenceEnd = /(?:[.,!?;:…—–()[\]\n\r\u3002\uff0c\uff01\uff1f]|\s-+\s)+/u;

/**
 * The worrying words in a piece of text, if any, as the patterns read them.
 * The text is read whole ("i want to... die") and a sentence at a time, so a
 * second sentence never makes a worry look like play ("hits me. my toys").
 */
export function findWorry(text: string): string | undefined {
  const readings = [text, ...text.split(sentenceEnd)].map(plain);
  for (const pattern of patterns) {
    for (const read of readings) {
      const match = pattern.exec(read);
      if (match) return match[0].trim();
    }
  }
  return undefined;
}
