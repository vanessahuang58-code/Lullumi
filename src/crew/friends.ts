import barnaby from '@/assets/crew/cutout/barnaby.webp';
import braille from '@/assets/crew/cutout/braille.webp';
import bramble from '@/assets/crew/cutout/bramble.webp';
import cheddar from '@/assets/crew/cutout/cheddar.webp';
import dream from '@/assets/crew/cutout/dream.webp';
import fizz from '@/assets/crew/cutout/fizz.webp';
import gumdrop from '@/assets/crew/cutout/gumdrop.webp';
import hazel from '@/assets/crew/cutout/hazel.webp';
import homer from '@/assets/crew/cutout/homer.webp';
import hypa from '@/assets/crew/cutout/hypa.webp';
import lulu from '@/assets/crew/cutout/lulu.webp';
import lumi from '@/assets/crew/cutout/lumi.webp';
import luna from '@/assets/crew/cutout/luna.webp';
import maple from '@/assets/crew/cutout/maple.webp';
import merlin from '@/assets/crew/cutout/merlin.webp';
import mimi from '@/assets/crew/cutout/mimi.webp';
import mochi from '@/assets/crew/cutout/mochi.webp';
import moonmoths from '@/assets/crew/cutout/moonmoths.webp';
import nori from '@/assets/crew/cutout/nori.webp';
import nova from '@/assets/crew/cutout/nova.webp';
import opal from '@/assets/crew/cutout/opal.webp';
import pip from '@/assets/crew/cutout/pip.webp';
import rascal from '@/assets/crew/cutout/rascal.webp';
import rory from '@/assets/crew/cutout/rory.webp';
import stretch from '@/assets/crew/cutout/stretch.webp';
import tiny from '@/assets/crew/cutout/tiny.webp';

/** When a friend is about: Day mode, Night mode, or both. */
export type CrewTime = 'day' | 'night' | 'both';

export const crewTimes: Readonly<Record<CrewTime, string>> = {
  day: '☀️ Day friend',
  night: '🌙 Night friend',
  both: '☀️🌙 Day & night',
};

export interface CrewFriend {
  readonly id: string;
  /** The starter friends say hello in their own words. */
  readonly hello?: string;
  readonly name: string;
  readonly animal: string;
  readonly time: CrewTime;
  /** Only the rare guests have one. */
  readonly rarity?: string;
  readonly home: string;
  /** Their main fur or feather color, for the name tag's dot. */
  readonly color: string;
  readonly about: string;
  readonly skill: string;
  readonly team: string;
  /** What is hard for them... */
  readonly hard: string;
  /** ...and the gift hidden inside it. */
  readonly gift: string;
  /** A true animal fact, said by the friend. */
  readonly fact: string;
  /** Story ids of the books about them, first one first. */
  readonly books: readonly string[];
}

/**
 * The Lullumi crew, from Vanessa's crew sheet (project file companions/lullumi-crew.html),
 * with the friends' final names.
 */
export const crew: readonly CrewFriend[] = [
  {
    id: 'lumi',
    hello:
      'Hi, I’m Lumi! I’m a curious fox, and I’m always the first to say “Let’s go!” My tail glows brighter when we get close to something important.',
    name: 'Lumi',
    animal: 'Fox',
    time: 'day',
    home: 'Aurora Woods',
    color: '#e8894a',
    about: 'Curious and eager, always the first to say “Let’s go!”',
    skill:
      'His tail-light glows brighter the closer the team gets to something important, like a game of “warmer, warmer”.',
    team: 'The explorer and leader who gets everyone started.',
    hard: 'Wants to do everything himself and forgets to ask for help.',
    gift: 'Learns that the best leaders say “Can you help me?”, and the team gets stronger every time he does.',
    fact: '“Shh, something’s wiggling under the snow. I can hear it! Watch my snow-pounce!”',
    books: [
      'how-lumis-tail-learned-to-glow',
      'lumi-can-do-it-all-by-myself',
      'the-day-lumi-met-luna',
      'the-day-lumi-was-brave-ish',
    ],
  },
  {
    id: 'luna',
    hello:
      'Hi, I’m Luna! I’m a little wolf pup with a star on my head. I’m calm and brave, and I count everyone so nobody gets left behind.',
    name: 'Luna',
    animal: 'Wolf pup',
    time: 'night',
    home: 'Starlight Meadow (her wolf family lives in the Howling Peaks)',
    color: '#9ea3b0',
    about:
      'Soft-spoken and calm, with a sleepy little hum. Small but brave, and always counts everyone so nobody gets left behind.',
    skill: 'Joins stars into pictures in the sky to show everyone the way home.',
    team: 'The night guide who leads the gentle wind-down at the end of a story.',
    hard: 'Endings are hard for her: saying goodbye when a fun day is over makes her sad. And she says she is NOT scared of thunder (she is, a little).',
    gift: 'Discovers that every goodnight is really a “see you tomorrow”, so she’s the best at helping friends settle for bed.',
    fact: '“Every star is a sun, did you know? Mine is just very, very far away, so it looks tiny from here.”',
    books: [
      'luna-fell-out-of-the-sky',
      'just-one-more-minute-luna',
      'luna-is-not-scared-of-thunder',
      'im-here-where-are-you',
      'star-in-the-lost-and-found',
    ],
  },
  {
    id: 'dream',
    hello:
      'Hi, I’m Dream! I’m a bunny who throws the best parties. My cousin lives way up on the moon!',
    name: 'Dream',
    animal: 'Bunny',
    time: 'both',
    home: 'Jade Moon Garden',
    color: '#f1e4ee',
    about: 'Warm and welcoming, the friend who throws the best celebrations.',
    skill: 'Hops moon-high, and bakes mooncakes for every friend at the Mid-Autumn Festival.',
    team: 'The heart of the crew, who brings in traditions and stories from her family. Her cousin is the Moon Rabbit.',
    hard: 'Misses family who live far away, like her cousin up on the moon.',
    gift: 'Knows how to make faraway people feel close: “We’re looking at the same moon right now.”',
    fact: '“When I’m SO happy I can’t help it: I jump and twist in the air. Bunnies call that a binky!”',
    books: ['letters-to-the-moon', 'dreams-biggest-binky'],
  },
  {
    id: 'nova',
    hello:
      'Hi, I’m Nova! I’m a cool cat from the rooftops of Lantern Town. I love cuddles, but please ask me first!',
    name: 'Nova',
    animal: 'Cat',
    time: 'both',
    home: 'Rooftops of Lantern Town',
    color: '#9aa3c9',
    about: 'Cool, independent and a bit mysterious, with a secretly huge heart.',
    skill: 'Squeezes through the tiniest gaps and always lands on her feet.',
    team: 'The scout who finds the hidden way in.',
    hard: 'Doesn’t like surprise hugs or being picked up. She needs her space.',
    gift: 'Teaches everyone to “ask first”, and when she chooses to cuddle, it means the world.',
    fact: '“My whiskers are about as wide as I am. If my whiskers fit, I fit!”',
    books: [
      'please-do-not-hug-nova',
      'nova-of-the-rooftops',
      'nova-does-not-fall',
      'case-of-the-green-moon',
    ],
  },
  {
    id: 'moonmoths',
    hello:
      'Hi, we’re Dot, Dash and Dusk! We’re three little moonmoths who do everything together, and our wings glow like a soft night-light.',
    name: 'Dot, Dash & Dusk',
    animal: 'Moonmoths',
    time: 'night',
    home: 'The Moonflower patch',
    color: '#cfe7c6',
    about: 'Giggly little siblings who flutter together and finish each other’s sentences.',
    skill: 'Their wings shimmer into a soft night-light, and they steer by the moon.',
    team: 'Night lookouts and message carriers.',
    hard: 'Being the little ones who always get lumped together. Each wants to be seen as themselves.',
    gift: 'Each discovers their own thing (one hums, one counts, one notices colors), and they’re still a team.',
    fact: '“Our long twirly tails spin when we fly, so bats get mixed up and can’t catch us!”',
    books: ['we-are-not-the-same-moth'],
  },
  {
    id: 'barnaby',
    hello:
      'Hi, I’m Barnaby! I’m a sleepy bear in a nightcap. I can fall asleep anywhere, and I give the biggest hugs.',
    name: 'Barnaby',
    animal: 'Bear',
    time: 'night',
    home: 'Honey Hollow',
    color: '#a2714b',
    about: 'Slow, cozy and gentle. Yawns in the middle of sentences. Wears only his nightcap.',
    skill: 'Can fall asleep anywhere: standing up, upside down, mid-snack. Gives the biggest hugs.',
    team: 'The strong one when it counts, and the friend who reminds everyone that rest matters.',
    hard: 'Very hard to get going in the morning, and a little grumpy when he’s tired.',
    gift: 'Once he’s rested, nobody is stronger. He shows kids that sleep is a superpower.',
    fact: '“I’m eating extra berries so my tummy stays full all winter. Then I’ll sleep until the flowers come back.”',
    books: ['barnaby-is-awake-almost', 'the-grumpy-morning-club', 'barnabys-dream-got-out'],
  },
  {
    id: 'cheddar',
    hello:
      'Hi, I’m Cheddar! I’m a mouse, and I’m SURE the moon is a giant cheese. One day I’ll get up there!',
    name: 'Cheddar',
    animal: 'Mouse',
    time: 'both',
    home: 'Under the old windmill',
    color: '#c9b9a6',
    about: 'The funny one. A huge dreamer who is SURE the moon is a giant piece of cheese.',
    skill: 'Builds wobbly inventions (kites, catapults, ladders of spoons) to reach the moon.',
    team: 'Comic relief and the biggest ideas in the crew.',
    hard: 'Big hopes mean big disappointments when things don’t go the way he planned.',
    gift: 'Learns the best part of any adventure is the friends who come along.',
    fact: '“Grandma says mice actually like seeds and berries more than cheese. Grandma is WRONG.”',
    books: ['cheddars-grand-plan-to-eat-the-moon', 'grandma-says-the-moon-is-not-cheese'],
  },
  {
    id: 'braille',
    name: 'Braille',
    animal: 'Axolotl',
    time: 'day',
    home: 'Glimmer Lake',
    color: '#f5a8c4',
    about: 'Always smiling, bubbly and upbeat.',
    skill: 'The feathery frills around her head glow when she’s excited.',
    team: 'The “try again!” cheerleader.',
    hard: 'Letters wiggle around when she reads, so reading takes her longer.',
    gift: 'She never gives up. She practices a little every day, and her friends cheer at every new word.',
    fact: '“If I hurt my leg, a brand-new one grows back. That’s just how axolotls are!”',
    books: ['braille-and-the-wiggly-letters'],
  },
  {
    id: 'merlin',
    name: 'Merlin',
    animal: 'Eagle',
    time: 'day',
    home: 'A nest of old storybooks on Eagle Cliff',
    color: '#f2efe6',
    about:
      'A storybook eagle in a starry wizard hat. Proud and confident, reads his plans aloud from his Big Book of Plans like spells.',
    skill: 'Sees for miles and spots tiny things from up in the clouds.',
    team: 'The sky lookout who sees the big picture and the way ahead.',
    hard: 'Likes being in charge, and can be bossy about taking turns leading.',
    gift: 'Learns that great leaders listen. His far-away eyes plus friends’ close-up eyes make the whole picture. He writes it on page one of his book.',
    fact: '“Eagles can see four times farther than people. I can spot a ladybug from the top of a tree, and read a book from across the meadow!”',
    books: ['merlin-is-in-charge', 'merlin-is-not-lost'],
  },
  {
    id: 'stretch',
    name: 'Stretch',
    animal: 'Giraffe',
    time: 'day',
    home: 'The tall acacia grove',
    color: '#e8c06a',
    about: 'Very tall, very gentle and very shy. Would rather nobody looked at him.',
    skill: 'Sees over every hill and treetop, and can reach the highest branch, kite or lantern.',
    team: 'The lookout and the ladder.',
    hard: 'Hates being stared at for being so tall, so he scrunches down and hides behind trees (it does not work).',
    gift: 'Learns his height helps everyone, and that friends look at him because they like him.',
    fact: '“My tongue is so long I can clean my own ears with it. Please do not try this at home.”',
    books: ['stretch-is-not-a-tree', 'cloud-on-stretchs-head'],
  },
  {
    id: 'rascal',
    name: 'Rascal',
    animal: 'Raccoon',
    time: 'both',
    home: 'The junkyard workshop by the creek',
    color: '#9a96a8',
    about: 'A busy little tinkerer with clever paws and pockets full of bolts, buttons and string.',
    skill:
      'Builds gadgets out of anything: a spoon catapult, a bottle-cap boat, a teapot alarm clock.',
    team: 'The fixer who builds what the team needs.',
    hard: 'Gets frustrated and wants to give up when his gadgets break.',
    gift: 'Learns that every broken gadget teaches him something, so he tries again (and again).',
    fact: '“My paws are super sensitive. I can feel what something is just by touching it, even in the dark!”',
    books: ['rascal-never-loses'],
  },
  {
    id: 'rory',
    name: 'Rory',
    animal: 'Lion',
    time: 'day',
    home: 'Golden Grasslands',
    color: '#e6b25a',
    about: 'Big, warm-hearted, with the loudest laugh.',
    skill: 'His roar can be heard miles away.',
    team: 'The brave voice who speaks up for friends.',
    hard: 'Big feelings: when he’s frustrated, a ROAR bursts out before he can stop it.',
    gift: 'Learns belly breaths from Mochi, and uses his big voice to stand up for others instead.',
    fact: '“My family is called a pride. We nap in a big heap in the sun, all together.”',
    books: ['the-roar-that-got-away'],
  },
  {
    id: 'hazel',
    name: 'Hazel',
    animal: 'Owl',
    time: 'night',
    home: 'Whispering Woods',
    color: '#b48a64',
    about: 'Endlessly curious. “Who? Why? How?” are her favorite words.',
    skill: 'Flies without a sound and turns her head almost all the way around.',
    team: 'The listener and detective in mystery stories.',
    hard: 'Loud noises, bright lights and scratchy things feel like too much. She wears earmuffs at parties.',
    gift: 'Her sensitive ears hear the tiny cry for help that nobody else notices.',
    fact: '“My feathers are so soft I can fly right past you and you won’t hear a thing. Boo!”',
    books: ['hazel-hears-a-tiny-something'],
  },
  {
    id: 'homer',
    name: 'Homer',
    animal: 'Otter',
    time: 'day',
    home: 'Where the river meets the sea',
    color: '#8a5a3c',
    about: 'Bouncy, funny, full of energy, with ten ideas at once.',
    skill: 'Juggles pebbles, swims like a rocket, and cracks shells with his favorite rock.',
    team: 'Energy, fun and fast thinking when plans go wrong.',
    hard: 'His busy brain makes it hard to sit still, wait his turn, or finish one thing before starting the next.',
    gift: 'His busy brain spots the sparkly clue everyone missed. Friends help with little tricks, like a checklist on his paw and wiggle breaks.',
    fact: '“Will you hold my paw so I don’t float away while I sleep? That’s what otters do.”',
    books: ['homer-has-ten-ideas'],
  },
  {
    id: 'pip',
    name: 'Pip',
    animal: 'Penguin',
    time: 'day',
    home: 'Frost Bay',
    color: '#3d4566',
    about: 'Polite, a little formal, curious about everything new.',
    skill: '“Flies” underwater and belly-slides across the ice super fast.',
    team: 'The water and ice expert, and the best huddle-warmer.',
    hard: 'She’s the new kid. She misses her old home and feels odd being a bird who can’t fly.',
    gift: 'Shows everyone that different is cool: she flies, just underwater!',
    fact: '“When it’s freezing, we huddle together and take turns standing in the warm middle. Nobody stays cold for long.”',
    books: ['a-very-proper-guide-to-being-new'],
  },
  {
    id: 'maple',
    name: 'Maple',
    animal: 'Red panda',
    time: 'day',
    home: 'Misty Bamboo Mountains',
    color: '#c8562e',
    about: 'A crafty tinkerer and collector of tiny treasures.',
    skill:
      'Always has exactly the right thing in his bag: string, a button, a bottle cap. He builds fixes from them.',
    team: 'The maker and fixer.',
    hard: 'Sharing his treasures is really, really hard.',
    gift: 'Discovers his collection is most special when it helps a friend.',
    fact: '“I was called a panda first, you know! Long before the big black-and-white one.” (Mochi: “We share the name!”)',
    books: ['whats-in-maples-bag', 'all-the-way-down-in-maples-bag'],
  },
  {
    id: 'mochi',
    hello:
      'Hi, I’m Mochi! I’m a calm panda. When you feel wobbly, smell the flower and blow out the candle with me.',
    name: 'Mochi',
    animal: 'Panda',
    time: 'night',
    home: 'Misty Bamboo Mountains',
    color: '#ece9e2',
    about: 'Calm, gentle and peaceful, with a giggly roly-poly side.',
    skill: 'The breathing buddy: “smell the flower, blow out the candle.” Can balance on anything.',
    team: 'The calm-down friend.',
    hard: 'Big groups wear her out. She needs quiet time to recharge, and sometimes others think she isn’t having fun.',
    gift: 'Her quiet time makes her the best listener, the one who notices when someone feels sad.',
    fact: '“I munch bamboo for about half the day! I hold it with a special wrist bone that works like an extra thumb.”',
    books: ['mochis-quiet-minute'],
  },
  {
    id: 'mimi',
    name: 'Mimi',
    animal: 'Turtle',
    time: 'night',
    home: 'Old Mossy Pond',
    color: '#6e9a5a',
    about: 'Patient, thoughtful, slow and steady. Remembers everything.',
    skill: 'Knows every path and carries his home wherever he goes.',
    team: 'The memory and map keeper, and the most patient friend.',
    hard: 'He takes longer to walk, answer and learn, and sometimes feels left behind when others rush.',
    gift: 'Going slow means he sees the details others miss. Friends learn to wait for him.',
    fact: '“My shell isn’t a coat I can take off. It’s part of me. It’s where I nap, and it grows bigger as I grow.”',
    books: ['mimi-takes-the-long-way', 'town-on-mimis-back'],
  },
  {
    id: 'bramble',
    hello:
      'Hi, I’m Bramble! I’m a hedgehog, and my little backpack has everything: snacks, bandages, even an umbrella.',
    name: 'Bramble',
    animal: 'Hedgehog',
    time: 'both',
    home: 'The garden hedgerow',
    color: '#9c7d62',
    about: 'A careful planner and a “what if...?” worrier.',
    skill: 'Her little backpack has everything: snacks, bandages, an umbrella.',
    team: 'The prepared one who always has what the team needs.',
    hard: 'Worries a lot. When she’s scared she curls up and can’t move.',
    gift: 'Her worrying makes her prepared, and friends’ kind words help her uncurl, one brave step at a time.',
    fact: '“When I get scared, I curl into a tight prickly ball. Then I peek out, one nose-wiggle at a time.”',
    books: ['what-if-said-bramble', 'bramble-goes-to-the-end-of-the-world'],
  },
  {
    id: 'gumdrop',
    name: 'Gumdrop',
    animal: 'Koala',
    time: 'night',
    home: 'Gumtree Grove',
    color: '#a7a9ad',
    about: 'Sweet, cuddly and the most loyal friend.',
    skill: 'The best climber, and gives the hug that fixes everything.',
    team: 'The comfort friend who reaches the highest branches.',
    hard: 'A very picky eater who needs his comfort blanket. New foods and places feel scary.',
    gift: 'Tries one tiny new thing at a time, and sometimes lends his blanket to a friend who needs it more.',
    fact: '“I only eat gum leaves. They’re my favorite. I’m a little picky... okay, a LOT picky.”',
    books: ['gumdrop-will-not-eat-that', 'blanket-that-wanted-a-day-off'],
  },
  {
    id: 'lulu',
    hello:
      'Hi, I’m Lulu! I’m a sparkly firefly. I blink my light in secret patterns to send messages in the night.',
    name: 'Lulu',
    animal: 'Firefly',
    time: 'night',
    home: 'Lantern Mangrove',
    color: '#f3dd7a',
    about: 'Dreamy, sparkly and sweet.',
    skill: 'Blinks her light in patterns to send secret messages.',
    team: 'The light-bringer and signaler at night.',
    hard: 'She is secretly afraid of the dark, even though she glows.',
    gift: 'Discovers her own little light is enough to help herself and her friends feel safe.',
    fact: '“We fireflies talk by blinking! Blink, blink, pause means: Hello, friend!”',
    books: ['lulus-secret-blinks'],
  },
  {
    id: 'hypa',
    name: 'Hypa',
    animal: 'Dolphin',
    time: 'day',
    home: 'Coral Cove',
    color: '#7fa9c9',
    about: 'Super chatty and social. Best friends with everyone in the sea.',
    skill: 'Clicks to “see” with sound, and does triple flips.',
    team: 'The connector who knows everyone and makes introductions.',
    hard: 'Talks so much he interrupts and forgets to listen.',
    gift: 'Learns to listen, and his friendliness makes the new kid (Pip) feel at home.',
    fact: '“Every dolphin has a special whistle that’s their name. Mine goes wheee-oo! What’s your name whistle?”',
    books: ['hypa-has-something-to-say'],
  },
  {
    id: 'nori',
    name: 'Nori',
    animal: 'Narwhal',
    time: 'night',
    home: 'The icy northern sea',
    color: '#b7c6d6',
    about: 'Gentle, a bit shy, and quietly funny.',
    skill: 'Her long spiral tusk feels the water and works like a compass.',
    team: 'The guide through icy waters.',
    hard: 'Feels like the odd one out. Everyone stares at her tusk.',
    gift: 'Learns that the thing that makes her different is what makes her special. (Wait until she meets Opal the unicorn!)',
    fact: '“My tusk is actually a tooth! A super-long, swirly tooth.”',
    books: ['nori-and-the-staring-fish'],
  },
  {
    id: 'tiny',
    name: 'Tiny',
    animal: 'Dinosaur',
    time: 'both',
    rarity: 'Rare',
    home: 'Fern Valley',
    color: '#7fb08a',
    about: 'A gentle giant long-neck: giggly and a little apologetic.',
    skill: 'Reaches the tallest treetops, and his neck makes a great slide.',
    team: 'The big lift: a bridge, a ladder, an umbrella.',
    hard: 'Clumsy and embarrassed about being so big. Things keep getting knocked over.',
    gift: 'His size makes him the perfect bridge when friends need to cross.',
    fact: '“Birds are the dinosaurs that are still here today. So Merlin is basically my cousin!”',
    books: ['tiny-is-not-tiny', 'tinys-egg-hatches-a-moon'],
  },
  {
    id: 'fizz',
    name: 'Sparky',
    animal: 'Dragon',
    time: 'both',
    rarity: 'Super rare',
    home: 'Pops out of the clouds',
    color: '#e46b6b',
    about: 'Shy and giggly. Appears for a moment, then poof!',
    skill: 'Brings gentle rain to thirsty gardens and sneezes sparkles.',
    team: 'A rare magic helper who shows up after friends have tried their best.',
    hard: 'Hiccups sparks when he’s nervous. Accidents he can’t control, and he’s embarrassed.',
    gift: 'Learns accidents happen to everyone, and friends just help clean up.',
    fact: '“In the land where Dream’s family comes from, dragons bring rain and good luck. That’s why there’s a dragon dance at New Year!”',
    books: ['sparkys-great-big-tale', 'finally-the-story-about-the-goat'],
  },
  {
    id: 'opal',
    name: 'Opal',
    animal: 'Unicorn',
    time: 'both',
    rarity: 'Super rare',
    home: 'The moonlit glade',
    color: '#e7c8f0',
    about: 'Everyone thinks she’s perfect. She’s actually goofy and snorts when she laughs.',
    skill: 'Makes rainbow bridges to places nobody else can reach.',
    team: 'Rare magic for the impossible moments.',
    hard: 'Feels pressure to be perfect and is afraid of making mistakes.',
    gift: 'Shows that even magical friends mess up, and that’s okay.',
    fact: '“I’m the national animal of Scotland! It’s true, look it up!”',
    books: ['opal-and-the-grey-day', 'asked-for-a-plumber-got-a-unicorn'],
  },
];

/** The ten starter friends, in the order the crew page shows them. */
export const starterIds = [
  'lumi',
  'luna',
  'dream',
  'nova',
  'moonmoths',
  'lulu',
  'barnaby',
  'cheddar',
  'mochi',
  'bramble',
] as const;

/**
 * Every friend's picture, by id: cut from Vanessa's "Meet the Lullumi Crew!" poster
 * (project file meet-the-crew/reference-crew-poster.png) and traced along each friend's
 * own outline, with no background (scripts/crew/cutout.md says how).
 */
export const crewPictures: Readonly<Record<string, number>> = {
  barnaby,
  braille,
  bramble,
  cheddar,
  dream,
  fizz,
  gumdrop,
  hazel,
  homer,
  hypa,
  lulu,
  lumi,
  luna,
  maple,
  merlin,
  mimi,
  mochi,
  moonmoths,
  nori,
  nova,
  opal,
  pip,
  rascal,
  rory,
  stretch,
  tiny,
};

const byId = new Map(crew.map((friend) => [friend.id, friend]));

export function findFriend(id: unknown): CrewFriend | undefined {
  return typeof id === 'string' ? byId.get(id) : undefined;
}

/** The book where the whole crew first meets. */
export const crewStoryId = 'how-the-lullumi-friends-found-each-other';

/** The four main friends, shown big at the top of the crew page (Vanessa, 12-18 and 12-23). */
export const mainIds = ['lumi', 'luna', 'dream', 'nova'] as const;

/**
 * Everyone in the order kids meet them in the stories (Vanessa's crew list,
 * 12-25): the ten starters, then the friends met later.
 */
export const meetOrder = [
  'lumi',
  'luna',
  'lulu',
  'moonmoths',
  'dream',
  'nova',
  'barnaby',
  'cheddar',
  'mochi',
  'bramble',
  'hazel',
  'mimi',
  'maple',
  'braille',
  'merlin',
  'rory',
  'gumdrop',
  'pip',
  'homer',
  'hypa',
  'nori',
  'tiny',
  'fizz',
  'opal',
  'stretch',
  'rascal',
] as const;

/** Where the other friends are met on the crew page. */
export type CrewPlace = 'air' | 'water' | 'land';

export const crewPlaces: Readonly<Record<CrewPlace, string>> = {
  air: '☁️ Up in the air',
  water: '🌊 In the water',
  land: '🌳 On the ground',
};

/** Where each kind of animal lives, and what kind of animal it is. */
export const animalKinds: Readonly<Record<string, { place: CrewPlace; kind: string }>> = {
  Fox: { place: 'land', kind: 'Mammal' },
  'Wolf pup': { place: 'land', kind: 'Mammal' },
  Bunny: { place: 'land', kind: 'Mammal' },
  Cat: { place: 'land', kind: 'Mammal' },
  Moonmoths: { place: 'air', kind: 'Insect' },
  Bear: { place: 'land', kind: 'Mammal' },
  Mouse: { place: 'land', kind: 'Mammal' },
  Axolotl: { place: 'water', kind: 'Amphibian' },
  Eagle: { place: 'air', kind: 'Bird' },
  Giraffe: { place: 'land', kind: 'Mammal' },
  Raccoon: { place: 'land', kind: 'Mammal' },
  Lion: { place: 'land', kind: 'Mammal' },
  Owl: { place: 'air', kind: 'Bird' },
  Otter: { place: 'water', kind: 'Mammal' },
  Penguin: { place: 'water', kind: 'Bird' },
  'Red panda': { place: 'land', kind: 'Mammal' },
  Panda: { place: 'land', kind: 'Mammal' },
  Turtle: { place: 'water', kind: 'Reptile' },
  Hedgehog: { place: 'land', kind: 'Mammal' },
  Koala: { place: 'land', kind: 'Mammal' },
  Firefly: { place: 'air', kind: 'Insect' },
  Dolphin: { place: 'water', kind: 'Mammal' },
  Narwhal: { place: 'water', kind: 'Mammal' },
  Dinosaur: { place: 'land', kind: 'Reptile' },
  Dragon: { place: 'air', kind: 'Magical' },
  Unicorn: { place: 'land', kind: 'Magical' },
};

/**
 * The friends besides the main four, in the order kids meet them; only those
 * who live in `place`, if given.
 */
export function friendsIn(place?: CrewPlace): readonly CrewFriend[] {
  return meetOrder
    .filter((id) => !(mainIds as readonly string[]).includes(id))
    .map((id) => byId.get(id)!)
    .filter((friend) => !place || animalKinds[friend.animal]?.place === place);
}
