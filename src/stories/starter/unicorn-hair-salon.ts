import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A unicorn hair salon!',
  'Hello, Duchess! Fancy!',
  'Squirt! Oops! Grow-Tonic!',
  'Whoosh! It grows!',
  'Birds! A squirrel! Wheee!',
  '“The party! Oh no!”',
  'Snip? Nope! Roll? Nope!',
  '“Bunnies!” says {name}.',
  'Braid, braid! Flowers!',
  'A long, long braid!',
  '“So fancy!” Hooray!',
  'Braids for everyone!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Nova the cat open a hair salon for unicorns. A salon is a place where you get your hair done. They have brushes, ribbons and glitter!',
  'In comes a very fancy unicorn. Her name is the Duchess, and she has a long, pretty mane. That’s what a unicorn’s hair is called. “I’m going to a big party tonight,” she says. “I want the fanciest hair EVER!”',
  'First, {name} washes her hair. {name} picks up a pink bottle. Squirt! Scrub, scrub! But wait. This isn’t shampoo. The bottle says it makes hair GROW!',
  'Whoosh! The Duchess’s hair starts to grow. It goes down to her feet. It goes across the floor. It goes right out the door!',
  'It won’t stop growing! Birds make a nest in it. A squirrel uses it for a slide. Whee!',
  '“The party starts in ten minutes!” cries the Duchess. “I can’t go like THIS!”',
  'They try to cut it. But it’s magic hair, and the scissors just bend! They try to roll it up. But the ball is as big as a house!',
  'Then {name} sees some bunnies going by. They have baskets of flowers for the party. “I have an idea!” says {name}.',
  '{name}, Nova and all the bunnies braid the long, long hair. Over and under, over and under! They put in flowers and ribbons.',
  'Now it’s one very long braid, as long as a train! The Duchess can’t carry it all. So twenty bunnies walk behind her and hold it up.',
  'The Duchess walks into the party. Everyone stops to look. “That’s the fanciest hair EVER!” they say. The Duchess is so happy!',
  'Now all the unicorns want a long braid with flowers in it. And {name} puts a big sign on the pink bottle. It says NOT SHAMPOO!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the Spring Fair, {name} and Nova the cat open a hair salon for unicorns, with brushes, ribbons, bows and a very big jar of glitter.',
  'In trots Duchess Fluffington, the fanciest unicorn in the land, tossing her long, pretty mane. “Darlings, tonight is the Spring Gala, a very grand party. I want the fanciest hairdo EVER!”',
  '{name} grabs a pink bottle. Squirt, scrub, rinse! But wait. In tiny letters, the bottle says GROW-TONIC. It isn’t shampoo at all! It makes hair grow!',
  'WHOOSH! The Duchess’s mane begins to grow. Down to her hooves. Across the floor. Out the door and down the path!',
  'It keeps on growing. Birds build a nest in it. A squirrel uses it as a slide. It wraps around the tea cart and the maypole!',
  '“The Gala starts in ten minutes!” cries the Duchess. “I can’t go like THIS! I look like a haystack!”',
  'Nova tries to cut the mane, but it’s magic hair, and the scissors bend like noodles. They try rolling it up like yarn, but the ball gets as big as a house!',
  'Then {name} spots the bunny family hopping by with baskets of flowers for the Gala. And {name} has an idea. “I’ve got it!”',
  '{name}, Nova and all the bunnies braid the long, long mane together, over and under, weaving in daisies, roses and ribbons all the way along.',
  'The finished braid is as long as a train! It’s much too heavy for the Duchess to carry alone. So twenty bunnies walk behind her and hold it up.',
  'The Duchess sweeps into the Spring Gala. Everyone gasps. “The fanciest hairdo EVER!” The Duchess beams. “Thank you, darlings!”',
  'Now everyone wants a Fluffington Braid, and the salon is the busiest in the land. And the Grow-Tonic has a big new label: NOT SHAMPOO!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the Spring Fair, {name} and Nova the cat open a hair salon for unicorns in a striped tent, with brushes, ribbons, bows, curlers and a big jar of rainbow glitter.',
  'In trots Duchess Fluffington, the fanciest unicorn in the whole land, with a pearl necklace and her nose in the air. “Darlings, tonight is the Spring Gala. I want the fanciest hairdo EVER!”',
  '{name} grabs a pink bottle from the shelf. Squirt, scrub, rinse! But wait. In tiny, tiny letters, the bottle says GROW-TONIC. It isn’t shampoo at all! Uh-oh.',
  'WHOOSH! The Duchess’s mane begins to grow. Down past her shoulders. Down to her hooves. Across the floor of the tent. Out the door and all the way down the path!',
  'It keeps on growing and growing. Birds build a nest in it. A squirrel uses it as a slide. It wraps three times around the tea cart and twice around the maypole!',
  '“The Gala starts in ten minutes!” cries the Duchess, stamping her hoof. “I can’t go like THIS! I look like a haystack in a hurricane!”',
  'Nova tries the scissors, but they bend like noodles on magic hair. Then they try rolling the mane up like yarn, but the ball gets as big as a house and rolls away!',
  'Then {name} spots the bunny family hopping by, carrying baskets of flowers for the Gala. {name} looks at the flowers, then at the long, long mane. “I’ve got it!”',
  '{name}, Nova and all the bunnies get to work, braiding the long mane together, over and under, over and under, weaving in daisies, roses and ribbons all the way along.',
  'The finished braid is as long as a train, full of flowers from top to bottom! Twenty bunnies hold it up behind the Duchess, like the train of a royal gown.',
  'The Duchess sweeps into the Spring Gala with her head held high. Everyone gasps. “The fanciest hairdo EVER!” The Duchess beams. “Thank you, darlings! You’re geniuses!”',
  'Now everyone wants a Fluffington Braid, and the little salon is the busiest in the land. And the Grow-Tonic has a big new label on it: NOT SHAMPOO! REALLY!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the Spring Fair, {name} and Nova the cat open a hair salon for unicorns in a pink-and-white striped tent, with brushes, ribbons, bows, curlers and a big jar of rainbow glitter.',
  'In trots Duchess Fluffington, the fanciest unicorn in the whole land, with a pearl necklace and her nose in the air. “Darlings, tonight is the Spring Gala. I want the fanciest hairdo EVER!”',
  '{name} grabs a pink bottle from the shelf. Squirt, scrub, rinse! But wait. In tiny, tiny letters, the bottle says GROW-TONIC. It isn’t shampoo at all! Uh-oh, uh-oh.',
  'WHOOSH! The Duchess’s mane begins to grow. Down past her shoulders. Down to her hooves. Across the floor of the tent. Out the door and all the way down the path, past the lemonade stand!',
  'It keeps on growing and growing. Birds build a nest in it. A squirrel uses it as a slide. It wraps three times around the tea cart and twice around the maypole, and the fair-goers have to step over it!',
  '“The Gala starts in ten minutes!” cries the Duchess, stamping her hoof. “I can’t go like THIS! I look like a haystack in a hurricane!”',
  'Nova tries the scissors, but they bend like noodles on magic hair. Then they try rolling the mane up like yarn, but the ball gets as big as a house and rolls away down the hill!',
  'Then {name} spots the bunny family hopping by, carrying baskets of flowers for the Gala. {name} looks at the flowers, then at the long, long mane, and has a brilliant idea. “I’ve got it!”',
  '{name}, Nova and all the bunnies get to work, braiding the long mane together, over and under, over and under, weaving in daisies, roses and ribbons all the way along.',
  'The finished braid is as long as a train, full of flowers from top to bottom! Twenty bunnies line up and hold it up behind the Duchess, like the train of a royal gown.',
  'The Duchess sweeps into the Spring Gala with her head held high. Everyone gasps. “The fanciest hairdo EVER!” The Duchess beams. “Thank you, darlings! You’re absolute geniuses!”',
  'Now everyone wants a Fluffington Braid, and the little striped salon is the busiest in the land. And the Grow-Tonic has a big new label on it: NOT SHAMPOO! REALLY!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the Spring Fair, {name} and Nova the cat open a hair salon for unicorns in a pink-and-white striped tent, with brushes, ribbons, bows, curlers and a big jar of rainbow glitter. Nova even has a little name tag.',
  'In trots Duchess Fluffington, the fanciest unicorn in the whole land, with a pearl necklace and her nose in the air. “Darlings, tonight is the Spring Gala. I want the fanciest, most magnificent hairdo EVER!”',
  '{name} grabs a pink bottle from the shelf. Squirt, scrub, rinse! But wait. In tiny, tiny letters on the back, the bottle says GROW-TONIC. It isn’t shampoo at all! Uh-oh, uh-oh, uh-oh.',
  'WHOOSH! The Duchess’s mane begins to grow. Down past her shoulders. Down to her hooves. Across the floor of the tent. Out the door and all the way down the path, past the lemonade stand and the pony rides!',
  'It keeps on growing and growing. Birds build a nest in it. A squirrel uses it as a slide. It wraps three times around the tea cart and twice around the maypole, and the fair-goers have to step carefully over it!',
  '“The Gala starts in ten minutes!” cries the Duchess, stamping her hoof. “I can’t go like THIS! I look like a haystack in a hurricane! A haystack, darlings!”',
  'Nova tries the scissors, but they bend like noodles on magic hair. Then they try rolling the mane up like yarn, but the ball gets as big as a house and rolls away down the hill, with the squirrel still on top!',
  'Then {name} spots the bunny family hopping by, carrying baskets of flowers for the Gala. {name} looks at the flowers, then at the long, long mane, and has a brilliant idea. “I’ve got it! Everybody, grab a strand!”',
  '{name}, Nova and all the bunnies get to work, braiding the long mane together, over and under, over and under, weaving in daisies, roses, sweet peas and ribbons all the way along.',
  'The finished braid is as long as a train, full of flowers from top to bottom and smelling like a garden! Twenty bunnies line up and hold it up behind the Duchess, like the train of a royal gown.',
  'The Duchess sweeps into the Spring Gala with her head held high. Everyone gasps. “The fanciest hairdo EVER!” The Duchess beams. “Thank you, darlings! You’re absolute geniuses! I shall tell everyone!”',
  'Now everyone wants a Fluffington Braid, and the little striped salon is the busiest in the land. And the Grow-Tonic has a big new label on it in bright red letters: NOT SHAMPOO! REALLY!',
];

export default {
  id: 'unicorn-hair-salon',
  title: 'The Unicorn Hair Salon',
  mood: 'daytime',
  genre: 'sparkle',
  blurb:
    '{name} and Nova open a hair salon for unicorns, and the fancy Duchess Fluffington wants the fanciest hairdo ever. Then {name} grabs the wrong bottle, and her mane grows… and grows… and GROWS!',
  lesson:
    'Read labels carefully, and when things go wrong, a creative idea and a lot of helping hands can make something wonderful.',
  artStyle:
    'Dreamy, sparkly picture-book art in glowing watercolor and gouache with a soft galaxy shimmer: a spring fair with a pink-and-white striped salon tent, brushes, curlers, ribbons and a jar of rainbow glitter, a grand white unicorn duchess with a pearl necklace and a lavender mane that grows impossibly long across the fair, birds nesting in it, a squirrel sliding down it, a maypole, a family of bunnies with flower baskets, a train-long braid full of flowers, a glamorous gala, funny and bright, pinks, lilacs and mint. Nova is a fluffy grey cat with a little name tag.',
  scenes: [
    'The child and Nova opening a unicorn hair salon in a striped tent.',
    'Duchess Fluffington trotting in with her nose in the air.',
    'The child squirting from a pink bottle labeled GROW-TONIC in tiny letters.',
    'The mane growing across the floor and out the tent door.',
    'Birds nesting in the mane; a squirrel sliding; mane wrapped around the maypole.',
    'The Duchess stamping her hoof, looking like a haystack.',
    'Scissors bending like noodles; a giant ball of mane rolling away.',
    'The child spotting bunnies with flower baskets, with a bright idea.',
    'Everyone braiding the mane with daisies, roses and ribbons.',
    'Twenty bunnies carrying a train-long flower braid behind the Duchess.',
    'The Duchess sweeping into the gala; everyone gasping.',
    'A long line of unicorns waiting for Fluffington Braids; a NOT SHAMPOO label.',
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
      ask: 'What should {name} offer the Duchess while she waits: a cup of rose tea, or a fashion magazine?',
      options: [
        {
          icon: '🌹',
          label: 'Rose tea',
          line: '{name} brings the Duchess a cup of rose tea. “Lovely, darling.” Now, time to wash that mane!',
        },
        {
          icon: '📖',
          label: 'Fashion magazine',
          line: '{name} hands the Duchess a fashion magazine. “Lovely, darling.” Now, time to wash that mane!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} and Nova try next: wear the mane like a giant scarf, or tie it in an enormous bow?',
      options: [
        {
          icon: '🧣',
          label: 'Giant scarf',
          line: '{name} and Nova wrap it around her like a giant scarf. She can’t even see! Hmm.',
        },
        {
          icon: '🎀',
          label: 'Enormous bow',
          line: '{name} and Nova tie it in an enormous bow. It’s bigger than the tent! Hmm.',
        },
      ],
    },
  ],
} satisfies StarterStory;
