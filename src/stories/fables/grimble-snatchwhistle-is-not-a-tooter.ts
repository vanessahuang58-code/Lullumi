import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'BOING! Hi, {name}!',
  'Boing, boing… bye!',
  'SNATCH! Mine!',
  'Toot? Pleeease?',
  'TOOOT! Tippy-tap!',
  'Again! TOOT! Boing!',
  'Toot? Woof, {name}!',
  'TOOOT! Patter, patter…',
  'WOOF! EEP!',
  'Hmph. Not a tooter.',
  'Found you, Pipsy!',
  'Cake? Sniff, sniff.',
  'Toot! Boing! Woof!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is taking care of some goats on a hill. Pipsy is the smallest goat, and she can’t stop jumping. BOING! BOING!',
  'Boing, boing, boing! Oops! The picnic basket gets stuck on her horns. She jumps right into the woods with it!',
  'Grimble the wolf jumps out. SNATCH! He grabs the basket. “These are my snacks now!” he says.',
  'Pipsy sees that he has a flute. She thinks of a trick. “Okay,” she says. “But can you play a song first, so I can dance?”',
  'Grimble loves to play his flute! He plays it very loud. TOOOOT! Pipsy dances. Tippy-tap, BOING!',
  '“Play it again!” says Pipsy. TOOT, TOOT, TOOOT! She wants somebody to hear it. She dances on his foot. Ow!',
  'Up on the hill, {name} hears the flute. “Something’s wrong! Come on, dogs! Run to that sound!” Woof!',
  'Grimble plays with his eyes shut. He’s so loud that he can’t hear the dogs coming.',
  'WOOF! WOOF! “EEP!” Grimble drops the basket, and he runs up a tree!',
  '“I should have run away with the snacks,” says Grimble. “But I stopped to show off!”',
  '{name} gives Pipsy a big hug. The basket is safe too. But there’s a sad wolf up in the tree.',
  '{name} holds up some food for him. “Is it for me?” asks Grimble. “Yes,” says {name}. “We like to share. You don’t have to grab.”',
  'Now they all have a picnic together! Grimble plays his flute. Toot! Pipsy dances. Boing! The dogs sing too. Woof!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Up on Clatterbell Hill, {name} is minding the goats. The tiniest goat, Pipsy, cannot stop bouncing. BOING! BOING!',
  'Boing, boing, boing! Off she goes, with the picnic basket stuck on her horns, over the stile and into Tangletop Wood. Oops!',
  'Snap! Out jumps Grimble Snatchwhistle, a tall grey wolf with a giant pocket and wiggly eyebrows. SNATCH! “My snacks now!”',
  'Pipsy thinks fast. “Okay. But first, please play me one tune on your flute? For my best dance?” Grimble’s eyebrows wiggle. He LOVES his flute.',
  'Grimble is a bit deaf in one ear, so he plays VERY loud. TOOOOOT! Pipsy dances. Tippy-tap, twirl, BOING!',
  '“Again!” says Pipsy. TOOT! TOOT! TOOOT! She dances on a stump. She dances on a log. She dances on his foot. “Ow. Again?”',
  'Far up on the hill, {name} hears it. TOOOT! “That’s no bird!” {name} whistles for the sheepdogs. “Pogo! Truffle! Follow that toot!” Woof!',
  'Grimble plays with his eyes shut, very happy and very loud. He does not hear the paws. Patter, patter, patter…',
  'WOOF! WOOF! “EEP!” Grimble drops the basket. His flute goes TWEEP! Up a tree he scrambles, quick as anything.',
  'On his branch, Grimble sulks. “I am a snatcher, not a tooter! I should have snatched and gone. Never stop to show off!”',
  '{name} runs in. Pipsy boings into a big hug. The basket is safe. The dogs sit. Up the tree sits one grumpy wolf.',
  'Grimble sniffs. “For me? Not snatched?” “Shared,” says {name}. He climbs down, bump. Pipsy asks, “One more tune?” “Not falling for THAT again!”',
  'But his eyebrows wiggle anyway. So up on the hill, there is a picnic. Toot, goes the flute, softly. Boing, goes Pipsy. Woof, go the dogs.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Up on Clatterbell Hill, {name} is minding the goats. The tiniest goat, Pipsy, cannot stop bouncing. BOING! Real goat kids do that when they are happy. Pipsy is ALWAYS happy. BOING! BOING!',
  'Boing, boing, boing! Off she goes, with the picnic basket stuck on her little horns. Over the stile. Past the stream. Into dark, twiggy Tangletop Wood. Oops!',
  'Snap! Out jumps Grimble Snatchwhistle, a tall grey wolf with a patchwork waistcoat, a giant pocket and very wiggly eyebrows. SNATCH! The basket goes into his pocket. “My snacks now! Mine, mine, mine!”',
  'Pipsy thinks fast. “Okay. But first, please, please play me one tune on your flute? I want to do my best dance.” Grimble’s eyebrows wiggle. He LOVES his flute. “Well… just one.”',
  'Grimble is a bit deaf in one ear, so he always plays VERY loud. TOOOOOT! The leaves shake. Pipsy dances. Tippy-tap, tippy-tap, twirl, BOING!',
  '“Again!” says Pipsy. TOOT! TOOT! TOOOOT! She dances on a stump. She dances on a log. She dances right on Grimble’s big foot. “Ow,” he says. “Again?” “Again!”',
  'Far away on the hill, {name} hears it. TOOOOT! “That’s no bird!” {name} whistles for the sheepdogs, old Pogo and little Truffle. “Follow that toot!” Woof! Off they run!',
  'Grimble plays with his eyes shut, very happy and very, very loud. TOOOT! He does not hear the paws coming through the wood. Patter, patter, patter, patter…',
  'WOOF! WOOF! “EEP!” Grimble drops the basket. His flute squeaks TWEEP! Up the nearest tree he scrambles, quick as anything, even though wolves are not supposed to climb.',
  'On his branch, Grimble sulks. “I am a snack snatcher, not a flute tooter! I should have snatched and gone. Never, ever stop to show off!” His eyebrows droop.',
  '{name} runs into the wood. Pipsy boings straight into a big hug. The picnic basket is safe. The dogs sit, tails wagging. And up the tree sits one very grumpy wolf.',
  'Grimble sniffs the air. “For me? Not snatched?” “Shared,” says {name}. Grimble climbs down. Bump. Pipsy asks, “Play one more tune?” “Oh no. Not falling for THAT again!”',
  'But his eyebrows wiggle anyway. So up on Clatterbell Hill, there is a picnic. Toot, goes the flute, softly this time. Boing, goes Pipsy. Woof, go the dogs. And the wolf eats cake, shared, not snatched.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Up on Clatterbell Hill, {name} is minding the goats. The tiniest goat, Pipsy, cannot stop bouncing. BOING! Real fact: goat kids jump straight up when they are happy. Pipsy is ALWAYS happy. BOING! BOING! BOING!',
  'Boing, boing, boing! Off she goes, with the picnic basket stuck on her little horns. Over the stile. Past the stream. Into dark, twiggy Tangletop Wood. Oops! Turnip cake, cheese and buns, all bouncing away.',
  'Snap! Out jumps Grimble Snatchwhistle, a tall grey wolf with a patchwork waistcoat, a giant pocket and very wiggly eyebrows. SNATCH! The basket goes into his pocket. “My snacks now! Mine, mine, mine!”',
  'Pipsy thinks fast. “Okay. But first, please, please play me one tune on your flute? I want to do my very best dance.” Grimble’s eyebrows wiggle. He LOVES his flute. “Well… just one. A short one.”',
  'Grimble is a bit deaf in one ear, so he always plays VERY loud. TOOOOOT! The leaves shake. A squirrel covers its ears. Pipsy dances. Tippy-tap, tippy-tap, twirl, BOING!',
  '“Again!” says Pipsy. TOOT! TOOT! TOOOOT! She dances on a stump. She dances on a log. She dances right on Grimble’s big hairy foot. “Ow,” he says. “Again?” “Again!” TOOT!',
  'Far away on the hill, {name} hears it. TOOOOT! “That’s no bird!” {name} whistles for the sheepdogs, old Pogo and little Truffle. “Follow that toot!” Woof! Woof! Off they run, ears flapping!',
  'Grimble plays with his eyes shut, very happy and very, very loud. TOOOT! TOOOT! He does not hear the paws coming through the wood. Patter, patter, patter, patter… PATTER.',
  'WOOF! WOOF! “EEP!” Grimble drops the basket. His flute squeaks TWEEP! Up the nearest tree he scrambles, quick as anything, even though everybody knows wolves are not supposed to climb trees.',
  'On his branch, Grimble sulks. “I am a snack snatcher, not a flute tooter! I should have snatched and gone. Never, ever stop to show off!” His eyebrows droop. His flute dangles.',
  '{name} runs into the wood. Pipsy boings straight into a big hug. The picnic basket is safe, every bun. The dogs sit, tails thumping. And up the tree sits one very grumpy, very hungry wolf.',
  'Grimble sniffs the air. “For me? Not snatched?” “Shared,” says {name}. Grimble climbs down very carefully. Bump. Pipsy asks, “Play one more tune?” “Oh no. I am not falling for THAT again!”',
  'But his eyebrows wiggle anyway. So up on Clatterbell Hill, there is a picnic. Toot, goes the flute, softly this time. Boing, goes Pipsy. Woof, go the dogs. And Grimble eats cake that was shared, not snatched.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Up on Clatterbell Hill, {name} is minding the goats. The tiniest goat, Pipsy, cannot stop bouncing. BOING! Real fact: goat kids spring straight up into the air when they are happy. And Pipsy is ALWAYS happy. BOING! BOING! BOING!',
  'Boing, boing, boing! Off she goes, with the picnic basket stuck on her little horns. Over the stile. Past the stream. Into dark, twiggy Tangletop Wood. Oops! Turnip cake, cheese and sticky buns, all bouncing away together.',
  'Snap! Out jumps Grimble Snatchwhistle, a tall grey wolf with a patchwork waistcoat, a pocket big enough for a pumpkin and very wiggly eyebrows. SNATCH! The basket vanishes into his pocket. “My snacks now! Mine, mine, mine!”',
  'Pipsy thinks fast. “Okay. But first, please, please play me one tune on your flute? I want to do my very best dance.” Grimble’s eyebrows wiggle. He LOVES his dented tin flute more than anything. “Well… just one. A short one.”',
  'Grimble is a bit deaf in one ear, so he always plays VERY loud. TOOOOOT! The leaves shake. A squirrel covers its ears. A pine cone falls off. Pipsy dances. Tippy-tap, tippy-tap, twirl, BOING!',
  '“Again!” says Pipsy. TOOT! TOOT! TOOOOT! She dances on a stump. She dances on a log. She dances right on Grimble’s big hairy foot. “Ow,” he says. “Again?” “Again!” TOOT! TOOT! He is having a wonderful time.',
  'Far away on the hill, {name} hears it. TOOOOT! “That’s no bird!” {name} blows the shepherd’s whistle, PHWEEET, for the sheepdogs, old Pogo and little Truffle. “Follow that toot!” Woof! Woof! Off they run, ears flapping!',
  'Grimble plays with his eyes shut, very happy and very, very loud. TOOOT! TOOOT! He does not hear the paws coming through the wood, closer and closer. Patter, patter, patter, patter… PATTER.',
  'WOOF! WOOF! “EEP!” Grimble drops the basket. His flute squeaks TWEEP! Up the nearest tree he scrambles, quick as anything, even though everybody knows that wolves are absolutely not supposed to climb trees.',
  'On his branch, Grimble sulks. “I am a snack snatcher, not a flute tooter! I should have snatched and gone. What was I thinking? Never, ever stop to show off!” His eyebrows droop. His flute dangles.',
  '{name} runs into the wood. Pipsy boings straight into a big hug. The picnic basket is safe, every single bun. The dogs sit, tails thumping. And up the tree sits one very grumpy, very hungry, slightly embarrassed wolf.',
  'Grimble sniffs the air. “For me? Not snatched?” “Shared,” says {name}. Grimble climbs down very carefully. Bump. Pipsy asks sweetly, “Play one more tune?” “Oh no,” says Grimble. “I am NOT falling for that again!”',
  'But his eyebrows wiggle anyway. So up on Clatterbell Hill, there is a picnic. Toot, goes the flute, softly this time. Boing, goes Pipsy. Woof, go the dogs, keeping one eye on him. And Grimble eats cake that was shared, not snatched.',
];

export default {
  id: 'grimble-snatchwhistle-is-not-a-tooter',
  title: 'Grimble Snatchwhistle Is NOT a Tooter (TOOT!)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'dance-break', 'small-outsmarts-big'],
  source: {
    tale: 'The Kid and the Wolf (the flute)',
    origin: 'Aesop’s Fables (Townsend no. 198)',
  },
  blurb:
    'Bouncy little Pipsy boings off with the whole picnic, straight into Grimble Snatchwhistle, a snack-snatching wolf who loves his flute a bit too much. One tune, one dance, one more… and {name} hears the TOOT.',
  lesson:
    'Keep your mind on what you are doing, and a quick, clever idea can get you out of a fix.',
  artStyle:
    'Bouncy wax-crayon and soft pastel drawings on toothy cream paper, with big hand-lettered sound words (BOING, TOOT, WOOF, EEP) bursting across the pages in bold colors and squiggly motion lines. Clatterbell Hill is a round sunny green hill dotted with goats and a picnic blanket; Tangletop Wood is dark green and twiggy with dappled light. Pipsy is a tiny white goat kid with a pale pink nose, two stubby little horns, a ginger tuft between them and a tiny bell, usually drawn mid-air with all four hooves off the ground; the wicker picnic basket hooks on her horns. Grimble Snatchwhistle is a tall, lanky grey wolf with huge bushy black eyebrows that wiggle, one ear that flops over (his deaf ear), a red-and-green patchwork waistcoat with one enormous front pocket, and a dented tin flute; he is goofy rather than scary, never shows teeth. Pogo is an old, shaggy black-and-white sheepdog with a grey muzzle; Truffle is a small, speedy brown pup with oversized ears. The child wears a shepherd’s whistle on a string.',
  scenes: [
    'Sunny Clatterbell Hill: the child minding the goats while tiny Pipsy bounces high with all four hooves off the ground.',
    'Pipsy boinging away over a stile with the picnic basket hooked on her horns, buns flying; the child calling after her.',
    'In twiggy Tangletop Wood, Grimble the lanky grey wolf popping out and stuffing the basket into his enormous waistcoat pocket, eyebrows high.',
    'Pipsy asking sweetly; Grimble’s eyebrows wiggling as he pulls out his dented tin flute.',
    'Grimble blasting a huge TOOOOT, leaves shaking; Pipsy twirling mid-air.',
    'Pipsy dancing on a stump, a log, then on Grimble’s big foot; Grimble wincing but still playing.',
    'Far up on the hill, the child hearing the TOOT and whistling; Pogo and Truffle racing off, ears flapping.',
    'Grimble playing with eyes shut and a blissful smile while two dog noses peek round a tree behind him.',
    'WOOF: Grimble leaping, basket dropping, flute squeaking TWEEP, Grimble scrambling up a tree.',
    'Grimble sulking on a branch, eyebrows drooping, flute dangling from one claw.',
    'The child hugging Pipsy; the basket safe; the dogs sitting, tails thumping; one grumpy wolf in the tree.',
    'The child holding up a snack to Grimble, who sniffs; Grimble climbing down with a bump; Pipsy asking for one more tune.',
    'A picnic on the hill: Grimble playing softly, Pipsy boinging, dogs dancing but keeping one eye on him, Grimble eating shared cake.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'Which dance should Pipsy do to keep Grimble busy, {name}: a spinny one or a hoppy one?',
      options: [
        {
          icon: '🌀',
          label: 'A spinny dance',
          line: 'Pipsy spins round and round. Whirl, whirl!',
        },
        {
          icon: '🦘',
          label: 'A hoppy dance',
          line: 'Pipsy hops up and down. Hop, hop, hop!',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Grimble is grumpy and hungry up the tree. What should {name} share with him: turnip cake, or a sticky bun?',
      options: [
        {
          icon: '🍰',
          label: 'Turnip cake',
          line: '{name} holds up a slice of turnip cake.',
        },
        {
          icon: '🥯',
          label: 'A sticky bun',
          line: '{name} holds up a sticky bun.',
        },
      ],
    },
  ],
} satisfies StarterStory;
