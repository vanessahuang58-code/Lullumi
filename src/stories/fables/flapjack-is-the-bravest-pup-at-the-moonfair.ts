import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Look, {name}! A lion!',
  'Woof! Bark, bark!',
  'Tug, tug, tug!',
  'Chomp! Whiskers!',
  'Boing, boing! Hic!',
  '“Me too!” Sit!',
  '“Real lion? Run!”',
  'PFFFT! Tumble down!',
  'Big lion! Hide!',
  '{name}: “Say sorry!”',
  'Pump, patch, puff!',
  'Parade! Hooray, pups!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is at a fair with five puppies: Flapjack, Tumbler, Rascal, Hicks and Scruff. They see a big lion lying flat on the grass! It’s a balloon.',
  '“It’s just a balloon. It can’t hurt me!” says Flapjack. He barks at its nose. “I’m SO brave!”',
  'Then Tumbler pulls its tail, and Flapjack barks at its nose. Woof, woof!',
  'Then Rascal chews on its whiskers, and Tumbler pulls its tail, and Flapjack barks at its nose.',
  'Then Hicks jumps on its tummy, and Rascal chews, and Tumbler pulls, and Flapjack barks!',
  'Then little Scruff sits on its head. “Me too!” And Hicks jumps, and Rascal chews, and Tumbler pulls, and Flapjack barks!',
  'Fennet the fox is watching. “You’re very brave with a balloon,” she says. “But you’d run away from a real lion!”',
  'PFFFT! Rascal chewed a hole in it! All the air comes out, and the pups fall in a heap.',
  'Uh-oh! Here comes a REAL lion! The pups run and hide under a cart.',
  '{name} looks at the lion’s face. “He isn’t mad. He’s sad! That’s his balloon for the parade. We should say sorry.”',
  '“We’re sorry!” say the pups. They put tape on the hole. They pump, and the balloon gets big again!',
  'It’s time for the parade! The pups ride on the lion balloon. “It was hard to say sorry,” says Flapjack. “That was the brave part!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the Moonfair on Lantern Common, {name} and five puppies find a big lion lying flat and floppy on the grass.',
  '“It’s just a lion balloon. It can’t do a thing,” says Flapjack. He barks at its nose. “I’m SO brave!”',
  'Then Tumbler tugs its tail, and Flapjack barks at its nose. “We are the bravest pups ever!”',
  'Then Rascal chews its whiskers, and Tumbler tugs its tail, and Flapjack barks at its nose. Woof!',
  'Then Hicks bounces on its tummy, and Rascal chews its whiskers, and Tumbler tugs its tail, and Flapjack barks.',
  'Then tiny Scruff sits on its head. “Me too!” And Hicks bounces, Rascal chews, Tumbler tugs, and Flapjack barks!',
  'Fennet the fox watches from the hedge. “Very brave,” she says. “But if it were a real lion, you would run.”',
  'PFFFFT! Air hisses out of a hole Rascal chewed. The balloon goes flat, and all the pups tumble in a heap.',
  'Then a big shadow falls. It’s Moonsop, a REAL lion! The pups yelp and hide under the candyfloss cart.',
  '{name} looks closely. “He isn’t cross, he’s sad. That’s his parade balloon. We should say sorry.” “Told you,” says Fennet.',
  'Out come the pups. “Sorry!” Flapjack holds the pump, Tumbler finds tape, Scruff patches, and everyone puffs.',
  'The lion balloon stands tall for the parade, with pups on its back. “Saying sorry was the brave bit,” says Flapjack.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the Moonfair on Lantern Common, under a bright pink moon, {name} and five puppies find a big lion lying flat and floppy on the grass behind the candyfloss cart.',
  '“It’s only a lion balloon,” says Flapjack, the loudest pup, puffing out his chest. “It can’t do a thing.” He barks at its nose. “Look how brave I am!”',
  'Then Tumbler, who trips over everything, tugs its tail. And Flapjack barks at its nose. “We are the bravest pups in the whole fair!” they yap.',
  'Then Rascal, who chews everything, chomps its whiskers. And Tumbler tugs its tail, and Flapjack barks at its nose. Woof! Tug! Chomp! Nobody stops to look.',
  'Then Hicks, who has hiccups, bounces on its tummy. Hic! And Rascal chews its whiskers, and Tumbler tugs its tail, and Flapjack barks at its nose.',
  'Then tiny Scruff climbs up and sits on its head. “Me too!” And Hicks bounces, and Rascal chews, and Tumbler tugs, and Flapjack barks, louder than ever!',
  'Fennet the fox watches from the hedge, nibbling a toffee apple. “Very brave,” she says. “But if that were a real lion, you would all run a mile.”',
  'PFFFFFT! Air hisses out of the hole Rascal chewed. The balloon lion sags and flops, and the whole pile of pups tumbles down in a wriggly heap.',
  'Then a big shadow falls across the grass. It’s Moonsop, a REAL lion, in a red parade jacket! The pups yelp and dive under the candyfloss cart.',
  '{name} looks closely at Moonsop’s face. “He isn’t cross. He’s sad. That was his balloon for the parade. We should say sorry.” “Told you,” says Fennet.',
  'Out creep the pups. “Sorry, Mr Moonsop.” Then Flapjack holds the pump, and Tumbler fetches tape, and Rascal patches the hole, and Hicks and Scruff puff and puff.',
  'The lion balloon stands tall again, and the pups ride on its back in the parade. “Barking at a flat balloon wasn’t brave,” says Flapjack. “Saying sorry was.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the Moonfair on Lantern Common, under a bright pink moon, {name} and five puppies find an enormous lion lying flat and floppy on the grass, right behind the candyfloss cart. It isn’t moving at all.',
  '“Pish! It’s only a lion balloon,” says Flapjack, the loudest pup, puffing out his chest. “It can’t do a thing.” He barks right at its nose. “Look how brave I am! Woof!”',
  'Then Tumbler, who trips over everything, grabs its tail and tugs. And Flapjack barks at its nose. “We are the bravest pups in the whole fair!” they yap together, wagging hard.',
  'Then Rascal, who chews absolutely everything, chomps its long whiskers. And Tumbler tugs its tail, and Flapjack barks at its nose. Woof! Tug! Chomp! Nobody stops to look closely.',
  'Then Hicks, who always has hiccups, bounces up and down on its tummy. Boing! Hic! And Rascal chews its whiskers, and Tumbler tugs its tail, and Flapjack barks at its nose, prouder by the minute.',
  'Then tiny Scruff scrambles up and sits on its head. “Me too!” And Hicks bounces, and Rascal chews, and Tumbler tugs, and Flapjack barks, louder and prouder than ever!',
  'Fennet the fox watches from the hedge, nibbling a toffee apple. “Oh, very brave,” she says. “But if that were a real lion, you would all run a mile, wouldn’t you?”',
  'PFFFFFFT! Air hisses out of the little hole Rascal chewed. The balloon lion sags and flops, and the whole tottering pile of pups tumbles down in a wriggly, yelping heap.',
  'Then a big shadow falls across the grass. It’s Moonsop, a REAL lion, in a red parade jacket with gold buttons! The pups yelp and dive under the candyfloss cart, shaking.',
  '{name} looks closely at Moonsop’s face. “He isn’t cross. He’s sad. That was his balloon for tonight’s parade. We should say sorry.” “Told you so,” says Fennet, munching her toffee apple.',
  'Out creep the pups, tails low. “Sorry, Mr Moonsop.” Then Flapjack holds the pump, and Tumbler fetches tape, and Rascal patches the hole, and Hicks and Scruff puff and puff.',
  'The lion balloon stands tall again, and the pups ride on its back in the parade. “Barking at a flat balloon wasn’t brave at all,” says Flapjack. “Saying sorry was the brave bit.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the Moonfair on Lantern Common, under a bright pink moon, {name} and five scampering puppies find an enormous lion lying flat and floppy on the grass, right behind the candyfloss cart. It isn’t moving at all. Not even a whisker.',
  '“Pish! It’s only a lion balloon,” says Flapjack, the loudest pup, puffing out his speckled chest. “It can’t do a thing.” He barks right up its painted nose. “Look how brave I am! Woof!”',
  'Then Tumbler, who trips over absolutely everything, grabs its tail and tugs. And Flapjack barks at its nose. “We are the bravest, boldest pups in the whole fair!” they yap together, wagging as hard as they can.',
  'Then Rascal, who chews absolutely everything, chomps its long rubbery whiskers. And Tumbler tugs its tail, and Flapjack barks at its nose. Woof! Tug! Chomp! Nobody stops to look closely at anything, especially not at the little hole Rascal is making.',
  'Then Hicks, who always has hiccups, bounces up and down on its squashy tummy. Boing! Hic! Boing! And Rascal chews its whiskers, and Tumbler tugs its tail, and Flapjack barks at its nose, prouder by the minute.',
  'Then tiny Scruff scrambles all the way up and sits on its head like a crown. “Me too!” And Hicks bounces, and Rascal chews, and Tumbler tugs, and Flapjack barks, louder and prouder than ever!',
  'Fennet the fox watches from the hedge, nibbling a sticky toffee apple. “Oh, very brave indeed,” she says. “But if that were a real lion, you would all run a mile, wouldn’t you, pups?”',
  'PFFFFFFFT! Air hisses out of the little hole Rascal chewed. The balloon lion sags and wobbles and flops, and the whole tottering pile of pups tumbles down in one wriggly, yelping, tangled heap on the grass. Oof!',
  'Then a big shadow falls across the grass. It’s Moonsop, a REAL lion, in a red parade jacket with shiny gold buttons! The pups yelp and dive under the candyfloss cart, shaking from ears to tails.',
  '{name} looks closely at Moonsop’s face. “He isn’t cross. He’s sad. That was his special balloon for tonight’s parade. We should say sorry.” “Told you so,” says Fennet, still munching her toffee apple.',
  'Out creep the pups, tails low and ears flat. “Sorry, Mr Moonsop.” Then Flapjack holds the pump, and Tumbler fetches tape, and Rascal patches the hole, and Hicks and Scruff puff and puff and puff until their cheeks are round.',
  'The lion balloon stands tall and proud again, and the pups ride on its back at the front of the parade. “Barking at a flat balloon wasn’t brave at all,” says Flapjack. “Saying sorry was the brave bit.”',
];

export default {
  id: 'flapjack-is-the-bravest-pup-at-the-moonfair',
  title: 'Flapjack Is the Bravest Pup at the Moonfair',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'cumulative',
  touches: ['pile-up', 'kind-heroes'],
  source: { tale: 'The Dogs and the Fox', origin: "Aesop's Fables (Townsend no. 233)" },
  blurb:
    'Five puppies are VERY brave at barking, tugging, chewing and bouncing on a flat lion balloon. Then the real lion turns up. Pile it up with {name} until it all goes PFFFT, and find out what being brave really means.',
  lesson: 'Picking on someone who can’t stand up for themselves isn’t brave, but saying sorry is.',
  artStyle:
    'Lively crayon and watercolour with loose, scribbly outlines and lots of white space, in candyfloss pink, fairground red, grass green and toffee gold. The Moonfair on Lantern Common is a grassy fairground at dusk under a big pink moon, with strings of paper lanterns, a striped candyfloss cart and a little helter-skelter in the background. The lion balloon is a huge, cheerful, painted orange lion with a yellow yarn-like mane, rubbery whiskers and a stitched smile, drawn floppy and creased when flat and round and proud when full. Flapjack is a stocky tan pup with a speckled chest and a tail that never stops wagging. Tumbler is a fluffy grey pup who is always mid-trip. Rascal is a scruffy brown pup with something in his mouth on every page. Hicks is a spotty white pup with a little “hic!” bubble floating above him. Scruff is a tiny black pup, half the size of the others. Fennet is a slim red fox with a white-tipped tail, always holding a toffee apple. Moonsop is a big, soft-faced golden lion with a fluffy mane, a red parade jacket with gold buttons and very kind, droopy eyes.',
  scenes: [
    'The Moonfair at dusk under a pink moon: the child and five puppies discovering a huge flat lion balloon behind the candyfloss cart.',
    'Flapjack barking up the balloon’s painted nose, chest puffed out.',
    'Tumbler tripping as he tugs the tail; Flapjack still barking.',
    'Rascal chomping a rubbery whisker; Tumbler tugging; Flapjack barking.',
    'Hicks bouncing on the squashy tummy with a hiccup bubble; the others still at it.',
    'Tiny Scruff perched on the lion’s head like a crown; a tottering pile of busy pups below.',
    'Fennet the fox in the hedge nibbling a toffee apple, one eyebrow raised.',
    'Air hissing from a tiny hole; the balloon sagging; puppies tumbling into a tangled heap.',
    'A big shadow; Moonsop the real lion in his red parade jacket; puppies diving under the candyfloss cart.',
    'The child looking up at Moonsop’s sad, droopy face; the puppies peeking out; Fennet munching.',
    'Everyone working together: Flapjack on the pump, Tumbler with tape, Rascal patching, Hicks and Scruff puffing.',
    'The lion balloon standing tall at the front of the lantern parade, puppies on its back, Moonsop and the child marching alongside, Fennet waving.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} do with the big flat lion: look at it closely, or call the pups over?',
      options: [
        {
          icon: '🔍',
          label: 'Look closely',
          line: '{name} peers at the flat lion. But the pups don’t wait.',
        },
        {
          icon: '🐶',
          label: 'Call the pups',
          line: '{name} calls the pups over. They come racing.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} help the scared pups: hold out a hand, or whisper it will be okay?',
      options: [
        {
          icon: '🤚',
          label: 'Hold out a hand',
          line: '{name} kneels down and holds out a hand to the pups.',
        },
        {
          icon: '🤫',
          label: 'Whisper “It’s okay”',
          line: '{name} whispers, “It’s okay, pups.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
