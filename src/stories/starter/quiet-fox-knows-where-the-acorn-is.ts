import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tibbet lost an acorn.',
  'The fox knows.',
  'Not in the log.',
  'Sniff, sniff. Sandwich.',
  'The fox looks… down.',
  'Drip, drip. Water.',
  'LOST: ACORN.',
  '{name} sees mud.',
  'A tiny tree!',
  '“Oak,” says the fox.',
  'Wait, Tibbet. Wait.',
  'The fox knows.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Tibbet the squirrel. Tibbet hid a giant golden acorn in the ground. But now Tibbet can’t find it! {name} is helping look.',
  'And this is the fox. The fox knows where the acorn is. But the fox doesn’t say so. Shh!',
  'Tibbet looks inside a log. There is no acorn. The fox walks by with a little shovel. Hmm!',
  'Squirrels can smell nuts under the ground. So Tibbet sniffs. Sniff, sniff! But Tibbet only finds the fox’s sandwich.',
  '“Fox, have you seen my acorn?” asks Tibbet. The fox looks up. The fox looks down. The fox doesn’t say a thing.',
  'Every day, the fox pours water on the same spot of dirt. Drip, drip. Why does the fox do that?',
  'Tibbet hangs up a sign. It says: LOST, ONE GOLDEN ACORN. The fox reads it and nods.',
  '{name} looks for clues. The fox has muddy paws. The fox has a can of water. And here is a spot of soft dirt with a little fence.',
  '{name} looks very closely at the dirt. A tiny green plant is growing there! Next to it is the golden shell of the acorn. It cracked open!',
  'The fox says just one word. “Oak.” An acorn is a seed! Tibbet’s acorn is growing into an oak tree. The fox was taking care of it.',
  'A big oak tree will make lots of new acorns. But trees grow very, very slowly. So Tibbet sits down to wait.',
  '{name} and the fox sit down to wait too. The little tree grows a tiny bit. And the fox still knows things. Shh!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Tibbet. Tibbet is a squirrel who does everything in a hurry. Tibbet buried the giant golden acorn in a hurry, and lost it. {name} is helping look.',
  'And this is the fox. The fox knows where the acorn is. Look at the fox. Do not tell Tibbet yet.',
  'Tibbet looks in the hollow log. No acorn. The fox walks past, carrying a little shovel. The fox says nothing.',
  'Squirrels can smell nuts under the ground. Tibbet sniffs. Sniff, sniff, sniff. Tibbet finds the fox’s cheese sandwich.',
  '“Fox,” says Tibbet, “have you seen my acorn?” The fox looks at the sky. Then at the ground. Then at the sky.',
  'Days go by. Every morning the fox waters one small patch of dirt with a little blue can. The fox says nothing.',
  'Tibbet hangs up a sign. LOST: ONE GIANT GOLDEN ACORN. VERY SHINY. The fox reads the sign. The fox nods.',
  '{name} looks at the clues. Muddy fox paws. A little blue can. A patch of soft dirt with a tiny fence.',
  '{name} kneels by the fence. Look. A small green shoot with two leaves. Next to it, a cracked golden shell. The acorn split open and started to grow!',
  'Tibbet stares. {name} stares. Finally, for the first time in this whole book, the fox says something. “Oak.” The fox was looking after Tibbet’s acorn all along.',
  'An oak tree takes many, many years to grow acorns. Tibbet sits down to wait. Tibbet is very patient. (Not really.)',
  'Tibbet waits. {name} waits. The fox waits. The little oak grows a tiny bit. The fox still knows things. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Tibbet. Tibbet is a squirrel who does everything in a hurry. Tibbet buried the giant golden acorn in a hurry, and lost it: the biggest acorn in Fernbottom Wood. {name} has come to help look. It will be easy, says Tibbet.',
  'And this is the fox. The fox knows where the acorn is. You can tell. Look at the fox’s face. Do not say anything to Tibbet. The fox would like it kept quiet.',
  'Tibbet looks in the hollow log. Spiders. Leaves. No acorn. Behind Tibbet, the fox walks past carrying a little shovel. The fox says nothing. The fox is very good at nothing.',
  'Here is a true thing: squirrels can smell nuts buried under the ground. So Tibbet sniffs. Sniff. Sniff, sniff, sniff. Tibbet digs and finds the fox’s cheese sandwich.',
  '“Fox,” says Tibbet, “have you seen my acorn?” The fox looks up at the sky. Then down at the ground. Then up at the sky again. Did you see where the fox looked?',
  'Days go by. Every morning the fox carries a little blue watering can to one small patch of dirt and waters it. Drip, drip, drip. The fox still says nothing.',
  'Tibbet hangs up a sign on the tallest tree. LOST: ONE GIANT GOLDEN ACORN. VERY SHINY. VERY IMPORTANT. The fox reads the sign carefully. The fox nods. Then walks away.',
  '{name} looks at the clues, one by one. Muddy fox paws. A little blue can. A shovel. And a patch of soft, dark dirt with a tiny twig fence around it.',
  '{name} kneels down by the fence. Look closely. A small green shoot is poking up, with two crinkly leaves. Beside it lies a cracked golden shell. Foxes bury things to save them.',
  'Tibbet stares. {name} stares. And finally, for the very first time in this whole book, the fox says something. Just one word. The fox points at the shoot. “Oak.”',
  'Here is another true thing: an oak tree takes many, many years to grow acorns of its own. So Tibbet sits down to wait. Tibbet is very patient. (Tibbet is not very patient.)',
  'Tibbet waits. {name} waits. The fox waits. The little oak grows a tiny bit. One day there will be hundreds of acorns. The fox knew that all along. The fox is still not saying.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Tibbet. Tibbet is a squirrel who does everything in a hurry. Tibbet buried the giant golden acorn in a hurry, and lost it: the biggest and shiniest acorn in all of Fernbottom Wood. {name} has come to help look. “It will be easy,” says Tibbet.',
  'And this is the fox. The fox knows where the acorn is. You can tell. Look at the fox’s face. Look at the fox’s paws. Do not say anything to Tibbet. The fox would like it kept quiet.',
  'Tibbet looks inside the hollow log. Spiders. Leaves. A lost mitten. No acorn. Behind Tibbet, the fox strolls past carrying a little shovel. The fox says nothing. The fox is very good at nothing.',
  'Here is a true thing: squirrels can smell nuts buried under the ground, even under snow. So Tibbet sniffs. Sniff. Sniff, sniff, sniff. Tibbet digs very fast and finds the fox’s cheese sandwich.',
  '“Fox,” says Tibbet, “have you seen my acorn?” The fox looks up at the sky. Then down at the ground, near that little fence. Then up at the sky again. Did you see where the fox looked?',
  'Days go by. Every morning the fox carries a little blue watering can to one small patch of dirt and waters it carefully. Drip, drip, drip. The fox still says nothing. You know why. Shh.',
  'Tibbet hangs a sign on the tallest tree. LOST: ONE GIANT GOLDEN ACORN. VERY SHINY. VERY IMPORTANT. PLEASE. The fox reads the sign carefully, twice. The fox nods. Then the fox walks away.',
  '{name} looks at the clues, one by one. Muddy fox paws. A little blue can. A small shovel. And a patch of soft, dark dirt with a tiny twig fence around it, like a very small garden.',
  '{name} kneels down beside the fence. Look closely. A small green shoot is poking up through the dirt, with two crinkly leaves. Beside it lies a cracked golden shell. Foxes bury food to save it for later.',
  'Tibbet stares. {name} stares. And finally, for the very first time in this whole book, the fox says something. Just one word. The fox points one paw at the little green shoot. “Oak.”',
  'Here is another true thing: an oak tree takes many, many years before it grows acorns of its own. So Tibbet sits down to wait. Tibbet is very patient. (Tibbet is not very patient. Tibbet checks every minute.)',
  'Tibbet waits. {name} waits. The fox waits. The little oak grows a tiny bit taller. One day it will drop hundreds and hundreds of acorns. The fox knew that all along. The fox is still not saying.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Tibbet. Tibbet is a squirrel who does everything in a hurry. Tibbet buried the giant golden acorn in a hurry, and lost it: the biggest and shiniest acorn in all of Fernbottom Wood. {name} has come to help look. “It will be easy,” says Tibbet. “Acorns do not walk.”',
  'And this is the fox. The fox knows where the acorn is. You can tell. Look at the fox’s face. Look at the fox’s muddy paws. Do not say anything to Tibbet just yet. The fox would like it kept quiet, please.',
  'Tibbet looks inside the hollow log. Spiders. Leaves. One lost mitten. No acorn. Behind Tibbet, the fox strolls past, carrying a little shovel over one shoulder. The fox says nothing. The fox is extremely good at nothing.',
  'Here is a true thing: squirrels can smell nuts buried under the ground, even under a blanket of snow. So Tibbet sniffs. Sniff. Sniff, sniff, sniff. Tibbet digs very fast and very deep and finds the fox’s cheese sandwich.',
  '“Fox,” says Tibbet, “have you seen my acorn?” The fox looks up at the sky. Then down at the ground, right near that little twig fence. Then up at the sky again, as if nothing happened. Did you see where the fox looked?',
  'Days go by. Every morning, the fox carries a little blue watering can to one small patch of dirt and waters it, carefully and evenly. Drip, drip, drip. The fox still says nothing at all. You know why. Shh.',
  'Tibbet hangs a sign on the tallest tree. LOST: ONE GIANT GOLDEN ACORN. VERY SHINY. VERY IMPORTANT. PLEASE. The fox reads the sign carefully, twice, from top to bottom. The fox nods. Then the fox walks away.',
  '{name} looks at the clues, one by one, like a real detective. Muddy fox paws. A little blue watering can. A small shovel. And a patch of soft, dark dirt with a tiny twig fence around it, like a garden for one.',
  '{name} kneels down beside the fence. Look closely. A small green shoot is poking up through the dirt, with two crinkly leaves. Beside it lies a cracked golden shell. Here is a third true thing: foxes bury food to save it for later.',
  'Tibbet stares. {name} stares. And finally, for the very first time in this whole entire book, the fox says something. Just one word. The fox points one tidy paw at the little green shoot, and says, quietly, “Oak.”',
  'Here is another true thing: an oak tree takes many, many years before it grows acorns of its own. So Tibbet sits down to wait. Tibbet is very patient. (Tibbet is not very patient. Tibbet checks the tree every single minute.)',
  'Tibbet waits. {name} waits. The fox waits. The little oak grows a tiny bit taller. One day it will drop hundreds and hundreds of acorns, enough for everyone in Fernbottom Wood. The fox knew that all along. The fox is still not saying.',
];

export default {
  id: 'quiet-fox-knows-where-the-acorn-is',
  title: 'The Quiet Fox Knows Where the Acorn Is',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'deadpan',
  touches: ['animal-detectives', 'talks-to-reader'],
  blurb:
    'Tibbet the squirrel has lost the giant golden acorn. The fox knows where it is. The fox is not saying. Can {name} read the clues before Tibbet digs up another sandwich?',
  lesson: 'Some good things are worth waiting for, and patience grows them.',
  artStyle:
    'Dry, sly picture-book art in flat cut-paper shapes with pencil texture and lots of calm empty space, so readers spot the secret before the characters do: an autumn wood of tall gray trunks and rust-orange leaves, a busy little red-brown squirrel with a huge question-mark tail, and a still, slender fox (cream and soft red, not orange, with a narrow sideways look) who is always somewhere in the corner holding a tiny shovel or a small blue watering can. A patch of dark dirt with a little twig fence appears in the background of every page, and in it a green shoot slowly appears. One shiny gold for the acorn shell. Autumn rust, oatmeal, moss green and slate, with the fox’s blue can as the only cool spot.',
  scenes: [
    'Fernbottom Wood: Tibbet the squirrel looking frantic; the child beside him; the fox far behind, hiding something gold.',
    'Close-up of the fox’s calm, sideways face; a tiny twig fence in the background.',
    'Tibbet head-first in a hollow log; the fox strolling past with a small shovel.',
    'Tibbet digging hard and holding up a cheese sandwich; the fox watching.',
    'The fox looking up at the sky, then down at the fenced patch of dirt.',
    'The fox watering a fenced patch of dirt with a little blue can; rain clouds; days passing.',
    'A big hand-lettered LOST sign on a tree; the fox reading it with a nod.',
    'The child studying clues: muddy paw prints, the blue can, the shovel, the twig fence.',
    'The child kneeling: a green oak shoot with two leaves beside a cracked golden acorn shell.',
    'The fox pointing one paw at the shoot; Tibbet and the child staring.',
    'Tibbet sitting very upright beside the sapling, clearly not patient.',
    'Tibbet, the child and the fox sitting in a row beside a slightly taller oak sapling.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'The fox knows. Should {name} keep the secret, or tell Tibbet to watch the fox?',
      options: [
        {
          icon: '🤫',
          label: 'Keep the secret',
          line: '{name} keeps quiet, for now. The fox gives {name} a tiny nod.',
        },
        {
          icon: '👀',
          label: 'Watch the fox',
          line: '“Watch the fox,” whispers {name}. Tibbet does not listen. Tibbet is busy.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} do with the cracked golden shell?',
      options: [
        {
          icon: '✨',
          label: 'Give it to Tibbet',
          line: '{name} hands the shell to Tibbet. It is still very shiny.',
        },
        {
          icon: '🌱',
          label: 'Leave it by the shoot',
          line: '{name} leaves the shell by the shoot, like a little golden sign.',
        },
      ],
    },
  ],
} satisfies StarterStory;
