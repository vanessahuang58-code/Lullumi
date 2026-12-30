import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'New case, {name}!',
  'Grumpy tree. Hmph.',
  'BONK! Who?',
  'Clue one: green nuts!',
  'Woodpecker? Rat-a-tat!',
  'No holes. Not him!',
  'Clue two: a scuff!',
  'Hide. Shh!',
  'THUMP! A kangaroo!',
  'BONK! POKE! More!',
  'Clue three: brown paws!',
  'All of you!',
  '“We were hurrying!”',
  '{name} asks, “Thank you?”',
  '“Thank you, tree!”',
  'Wait. Plonk!',
  '“Hmph. Welcome.” Case closed!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is a detective. A detective finds out who did it! Today, {name} is helping a grumpy old walnut tree.',
  '“Somebody hits me every morning!” says Mrs. Grumbleknot, the tree. “Who is it? Hmph!”',
  'The bus stops right by her. Every morning, before it comes, there’s a big BONK! And nuts fall down.',
  '{name} finds a clue. The nuts on the ground are still green. So they didn’t fall by themselves!',
  'Is it Tapwell the woodpecker? He taps on trees all day. Rat-a-tat!',
  'But a woodpecker makes little holes. There are no holes in this tree. So it’s not Tapwell!',
  'Here’s clue two. Something big rubbed on the tree. It looks like it had a tail!',
  '{name} and Tapwell hide by the bus stop. They stay very still, and they watch. Shh!',
  'Here comes a kangaroo. He’s late! He leans on his tail, and he kicks the tree. THUMP! Down come the nuts!',
  'Then two goats kick a ball at it. BONK! Then a giraffe pokes it too! They all want nuts!',
  'Here’s clue three. Green walnuts turn your hands brown! So {name} looks for brown paws and feet.',
  '{name} looks at everyone who’s waiting for the bus. They all have brown paws and feet. “It’s ALL of you!”',
  '“We love the nuts,” they say. “But we can’t wait for them to fall. We’ll miss the bus!”',
  '“She gives you nuts and shade,” says {name}. “Did you ever say thank you?” Nobody did.',
  'So they say it now, one by one. “Thank you, Mrs. Grumbleknot. We’re sorry we hit you!”',
  'They make a sign. It says, “Please wait for the nuts to fall.” And in the fall, they do! Plonk!',
  '“Hmph,” says the tree. But she’s smiling a little. “You’re welcome.” Case closed!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file: the bonked walnut tree. Detective: {name}. Client: Mrs. Grumbleknot, the oldest tree on the Little Moon.',
  'She stands by the Nutley Lane bus stop, wearing an old nest like a bun. “Somebody keeps BONKING me,” she creaks. “Hmph.”',
  'Every morning at five to nine, just before the moon bus comes: BONK! THUMP! Nuts rain down. Then everyone is gone.',
  'Clue one: green walnuts on the ground. Fact: walnuts fall by themselves when they’re ripe. These were knocked down too soon.',
  'Wrong guess: Tapwell the woodpecker, who drums on everything. Rat-a-tat-tat! “A drummer,” says Mrs. Grumbleknot. “Arrest him.”',
  'Fact: woodpeckers drum to find bugs and leave neat round holes. Mrs. Grumbleknot has no holes. Not Tapwell. He says please.',
  'Clue two: a long, flat scuff low on the trunk, like something big leaned back on it. Something with a tail.',
  'At six minutes to nine, {name} and Tapwell keep very still and watch the bus stop. Shh.',
  'Here comes Kendrick Bounceley, the kangaroo courier, late as usual. He leans back on his tail and kicks the trunk. THUMP!',
  'Then the goat twins kick their ball up. BONK! A tall giraffe pokes with her umbrella. POKE! Walnuts everywhere!',
  'Clue three: brown paws. Fact: the green walnut shell stains paws and hooves brown for days. Real detectives check hands.',
  '{name} looks along the bus queue. Brown paws. Brown hooves. Even the bus driver’s fingers! “It’s ALL of you!”',
  '“We’re in a hurry,” they mumble. “You eat my nuts,” says the tree, “and sit in my shade. And then you BONK me.”',
  '{name} asks one small question. “Has anyone ever said thank you to Mrs. Grumbleknot?” Nobody answers. Even the bus waits.',
  '“Thank you, Mrs. Grumbleknot,” says Kendrick. “Sorry.” “Sorry,” say the twins. The giraffe folds her umbrella.',
  'They put up a sign: “Nuts fall when ready. Please wait. Say thank you.” In autumn, ripe nuts plonk into their laps.',
  '“Hmph,” says Mrs. Grumbleknot, rustling happily. “You’re welcome.” Tapwell drums a little drumroll. Case closed!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file: the bonked walnut tree. Detective: {name}. Client: Mrs. Grumbleknot, the oldest, crinkliest walnut tree on the Little Moon, with moss for eyebrows.',
  'She stands by the Nutley Lane bus stop, wearing an old bird’s nest like a bun. “Somebody keeps BONKING me,” she creaks. “Every morning. Hmph. Cloudy, with bonks.”',
  'Every morning at five to nine, just before the moon bus comes, it happens: BONK! THUMP! Walnuts rain down. When she opens her eyes, everyone is gone.',
  'Clue one: green walnuts on the ground. Fact: walnuts fall all by themselves in autumn, when their green shells split open. These were knocked down too soon.',
  'Wrong guess: Tapwell the woodpecker, who drums on everything all day long. Rat-a-tat-tat! “A drummer,” says Mrs. Grumbleknot darkly. “Arrest him.”',
  'Fact: woodpeckers drum to find bugs and to talk to each other, and they leave neat round holes. Mrs. Grumbleknot has no holes. And Tapwell always says please.',
  'Clue two: a long, flat scuff, low down on the trunk, as if something big leaned back on it. Something heavy. Something with a very strong tail.',
  'At six minutes to nine, {name} and Tapwell keep perfectly still and watch the bus stop. Shh. Tapwell’s beak twitches. He really, really wants to drum.',
  'Here comes Kendrick Bounceley, the kangaroo courier, pouch stuffed with parcels, late as usual. Fact: kangaroos lean on their tails like a fifth leg. Kendrick leans back and kicks. THUMP!',
  'Then the goat twins kick their football up into the branches. BONK! A tall giraffe pokes with her umbrella. POKE! Walnuts tumble everywhere. Everybody grabs one and runs.',
  'Clue three: brown paws. Fact: the green walnut shell stains paws, hooves and fingers brown for days, and it won’t wash off. Real detectives always check hands.',
  '{name} looks along the bus queue. Brown paws. Brown hooves. Brown giraffe fingers. Even the bus driver has brown thumbs! “Case solved,” says {name}. “It’s ALL of you!”',
  '“We’re in a hurry,” everyone mumbles. “The bus!” “You eat my nuts,” creaks Mrs. Grumbleknot, “and you sit in my shade when it’s hot. Then you BONK me.”',
  '{name} asks one small question. “Has anyone ever said thank you to Mrs. Grumbleknot?” Nobody answers. Kendrick looks at his feet. Even the moon bus waits.',
  '“Thank you, Mrs. Grumbleknot,” says Kendrick quietly. “And sorry.” “Sorry,” say the twins, hugging their ball. The giraffe folds her umbrella and pats the bark.',
  'They put up a sign: “Nuts fall when ready. Please wait. Say thank you.” Tapwell taps in the nails. In autumn, ripe walnuts plonk gently into everyone’s laps.',
  '“Hmph,” says Mrs. Grumbleknot, rustling all over. “You’re welcome.” Her weather report: “Sunny, with thank-yous.” Tapwell drums a tiny drumroll. Case closed!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file: the bonked walnut tree. Detective: {name}. Client: Mrs. Grumbleknot, the oldest, crinkliest walnut tree on the Little Moon, with green moss for eyebrows and a very loud creak.',
  'She stands by the Nutley Lane bus stop, wearing an old bird’s nest like a bun. “Somebody keeps BONKING me,” she creaks. “Every single morning. Hmph. Weather report: cloudy, with bonks.”',
  'Every morning at five to nine, just before the moon bus comes, it happens: BONK! THUMP! Walnuts rain down. But when she opens her sleepy eyes, everyone has gone.',
  'Clue one: green walnuts lying on the ground. Fact: walnuts fall all by themselves in autumn, when their green shells split open. These were knocked down much too soon.',
  'Wrong guess: Tapwell the woodpecker, who drums on everything, all day long. Rat-a-tat-tat! On the bin. On the sign. “A drummer,” says Mrs. Grumbleknot darkly. “Arrest him.”',
  'Fact: woodpeckers drum to find bugs and to talk to each other, and they leave neat round holes. Mrs. Grumbleknot has no holes at all. And Tapwell always says please first.',
  'Clue two: a long, flat scuff, low down on the trunk, as if something big leaned back on it. Something heavy. Something with a very strong tail. {name} measures it carefully.',
  'At six minutes to nine, {name} and Tapwell keep perfectly still and watch the bus stop. Shh. Tapwell’s beak twitches. He really, truly wants to drum. He doesn’t. Very good, Tapwell.',
  'Here comes Kendrick Bounceley, the kangaroo courier, pouch stuffed with parcels, late as usual. Fact: kangaroos lean on their tails like a fifth leg. Kendrick leans back and kicks the trunk. THUMP!',
  'Then the goat twins kick their football up into the branches. BONK! A tall giraffe in a raincoat pokes with her umbrella. POKE! Walnuts tumble everywhere. Everybody grabs one and dashes.',
  'Clue three: brown paws. Fact: the green shell of a walnut stains paws, hooves and fingers brown for days, and it won’t wash off. That’s why real detectives always check hands.',
  '{name} looks along the bus queue. Brown paws. Brown hooves. Brown giraffe fingers. Even the bus driver has brown thumbs! “Case solved,” announces {name}. “It’s ALL of you!”',
  '“We’re in a hurry,” everyone mumbles. “The bus!” “You eat my nuts,” creaks Mrs. Grumbleknot, “and you sit in my shade when it’s hot, and under my leaves when it rains. Then you BONK me.”',
  '{name} asks one small question. “Has anyone ever said thank you to Mrs. Grumbleknot?” Nobody answers. Kendrick stares at his big feet. Even the moon bus waits, very quietly.',
  '“Thank you, Mrs. Grumbleknot,” says Kendrick at last. “And I’m sorry.” “Sorry,” say the twins, hugging their ball. The giraffe folds up her umbrella and gently pats the bark.',
  'Together they put up a sign: “Nuts fall when ready. Please wait. Say thank you.” Tapwell taps in the nails, finally. In autumn, ripe walnuts plonk gently into everybody’s laps.',
  '“Hmph,” says Mrs. Grumbleknot, rustling all over with pleasure. “You’re welcome.” Her weather report: “Sunny, with thank-yous.” Tapwell drums a tiny drumroll. Case closed!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Case file: the bonked walnut tree. Detective: {name}. Client: Mrs. Grumbleknot, the oldest, crinkliest walnut tree on the Little Moon, with green moss for eyebrows and the loudest, grumpiest creak in the whole neighbourhood. She does not like being bothered.',
  'She stands beside the Nutley Lane bus stop, wearing an old bird’s nest like a bun, as she has for a hundred years. “Somebody keeps BONKING me,” she creaks. “Every single morning. Hmph. Today’s weather report: cloudy, with bonks.”',
  'Every morning at five to nine, just before the round moon bus rolls in, the same thing happens: BONK! THUMP! Walnuts rain down. But by the time she opens her sleepy old eyes, everyone has gone.',
  'Clue one: green walnuts lying on the ground. Fact: walnuts fall all by themselves in autumn, when their green shells split open and the brown nut drops out. These were knocked down much too soon, before they were ready.',
  'Wrong guess: Tapwell the woodpecker, who drums on absolutely everything, all day long. Rat-a-tat-tat! On the bin. On the bus sign. “A drummer,” says Mrs. Grumbleknot darkly. “Obviously. Arrest him at once, Detective.”',
  'Fact: woodpeckers drum to find bugs and to talk to each other, and they leave neat round holes. Mrs. Grumbleknot has no holes at all. Besides, Tapwell is a very polite bird who always says please before he drums on anything.',
  'Clue two: a long, flat scuff, low down on the trunk, as if something big leaned back on it. Something heavy. Something with a very strong tail. {name} measures it carefully with a piece of string and writes it all down.',
  'At six minutes to nine, {name} and Tapwell keep perfectly still and watch the bus stop. Shh. Tapwell’s beak twitches. He really, truly, desperately wants to drum. He doesn’t. He holds his own beak shut. Very good, Tapwell.',
  'Here comes Kendrick Bounceley, the kangaroo courier, pouch stuffed with parcels, late as usual. Fact: kangaroos can lean back on their tails like a fifth leg. Kendrick leans back and kicks the trunk with both big feet. THUMP! A walnut drops into his paw.',
  'Then the goat twins kick their football high into the branches. BONK! A tall giraffe in a raincoat pokes with her umbrella. POKE! Walnuts tumble everywhere. Everybody grabs one and dashes for the bus without a single word.',
  'Clue three: brown paws. Fact: the green shell of a walnut stains paws, hooves and fingers brown for days, and no amount of scrubbing will wash it off. That’s why real detectives always, always check hands first.',
  '{name} looks slowly along the bus queue. Brown paws. Brown hooves. Brown giraffe fingers. Even the bus driver has brown thumbs! “Case solved,” announces {name}. “It wasn’t one culprit. It was never just one culprit. It’s ALL of you!”',
  '“We’re in a hurry,” everyone mumbles. “The bus!” “You eat my nuts,” creaks Mrs. Grumbleknot, “and you sit in my shade when it’s hot, and shelter under my leaves when it rains. And how do you thank me? You BONK me.”',
  '{name} asks one small question. “Has anyone ever said thank you to Mrs. Grumbleknot?” Nobody answers. Kendrick stares at his enormous feet. Even the moon bus waits, humming very quietly, with its doors wide open.',
  '“Thank you, Mrs. Grumbleknot,” says Kendrick at last. “And I’m truly sorry.” “Sorry,” say the twins, hugging their ball. The giraffe folds up her umbrella and gently pats the crinkly bark, which is a much nicer thing to do with it.',
  'Together they put up a sign: “Nuts fall when ready. Please wait. Say thank you.” Tapwell taps in the nails, finally allowed to drum. In autumn, ripe walnuts plonk gently, one at a time, into everybody’s waiting laps.',
  '“Hmph,” says Mrs. Grumbleknot, rustling all over with secret pleasure. “You’re welcome.” Her weather report: “Sunny, with a good chance of thank-yous.” Tapwell drums a tiny drumroll on the bus sign. Case closed!',
];

export default {
  id: 'the-case-of-the-bonked-walnut-tree',
  title: 'The Case of the Bonked Walnut Tree',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'case-file',
  touches: ['animal-detectives', 'grumpy-heart', 'ask-why'],
  source: { tale: 'The Walnut-Tree', origin: "Aesop's Fables (Townsend no. 197)" },
  blurb:
    'Every morning at five to nine, somebody BONKS Mrs. Grumbleknot, the crankiest walnut tree on the Little Moon. Detective {name} checks green nuts, a tail-shaped scuff and a lot of very brown paws, and the answer is much bigger than one culprit.',
  lesson: 'When someone gives you good things, say thank you and treat them kindly.',
  artStyle:
    'Crisp ink-and-watercolor detective style with clue cards drawn as little pinned notes, numbered tags and magnifying-glass close-ups, set at a tiny bus stop on a grassy little moon with a lilac sky and Earth hanging in the distance. Palette: walnut browns, leaf greens, bus-stop yellow and dusky lilac. Mrs. Grumbleknot is a huge, crinkly old walnut tree with a grumpy bark face, thick green moss eyebrows and an old bird’s nest perched on top like a bun. Tapwell is a small black-and-white woodpecker with a red cap of feathers and a twitchy beak. Kendrick Bounceley is a tall, lanky kangaroo courier in a blue cap, his pouch overflowing with parcels. The goat twins are two small white goats with a striped football; the giraffe wears a long yellow raincoat and carries a spotty umbrella. The moon bus is a round, cream-colored bus driven by a badger. Everyone’s paws, hooves and fingers turn walnut-brown. Clever, cosy and funny.',
  scenes: [
    'The child in a detective coat with a notebook beside a huge grumpy walnut tree at a little moon bus stop.',
    'Close-up of Mrs. Grumbleknot: moss eyebrows, a bird’s nest bun, a cross bark face.',
    'A clock at five to nine; walnuts raining down; blurry shapes dashing for a round cream bus.',
    'Clue card one: the child with a magnifying glass over green, unripe walnuts on the grass.',
    'Tapwell the woodpecker drumming on the bin and the bus sign; the tree glaring at him.',
    'A fact card showing a woodpecker hole; the tree’s smooth trunk with no holes; Tapwell bowing politely.',
    'Clue card two: a long flat scuff low on the trunk; the child measuring it with string.',
    'The child and Tapwell hiding and watching; Tapwell holding his own beak shut.',
    'Kendrick the kangaroo courier leaning back on his tail and kicking the trunk; parcels flying.',
    'Goat twins kicking a football into the branches; a giraffe poking with a spotty umbrella; walnuts everywhere.',
    'Clue card three: close-up of brown-stained paws and hooves.',
    'The whole bus queue holding up brown paws, hooves and fingers; even the badger bus driver’s thumbs are brown.',
    'Everyone looking sheepish while the tree creaks crossly, shade and rain drops drawn around her.',
    'The child asking the question; total silence; the bus waiting with its doors open.',
    'Kendrick saying sorry, the twins hugging their ball, the giraffe patting the bark.',
    'A new sign nailed up by Tapwell; autumn walnuts plonking into laps on the bench.',
    'The tree smiling under her moss eyebrows; Tapwell drumming; a big CASE CLOSED stamp.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'How should {name} look for clues: with a big magnifying glass, or nose down like a sniffer dog?',
      options: [
        {
          icon: '🔍',
          label: 'Magnifying glass',
          line: '{name} kneels down with a big magnifying glass.',
        },
        {
          icon: '👃',
          label: 'Sniff like a dog',
          line: '{name} gets down low and sniffs. Sniff, sniff!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Where should {name} hide for the stake-out: behind the bus stop sign, or inside an empty parcel box?',
      options: [
        {
          icon: '🚏',
          label: 'Behind the sign',
          line: '{name} and Tapwell squeeze behind the bus stop sign.',
        },
        {
          icon: '📦',
          label: 'In a parcel box',
          line: '{name} and Tapwell crouch inside an empty parcel box.',
        },
      ],
    },
  ],
} satisfies StarterStory;
