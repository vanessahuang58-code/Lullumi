import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Case file! {name}!',
  'Straight rows. Gone!',
  'Clue! Big toes.',
  'Hop! Twirl! Bow!',
  'Clack-clack! Stork?',
  'Shh. Net. Wait.',
  'Hop! Twirl! Gobble!',
  'FWUMP! Caught!',
  '“Not me!” Clack!',
  'Glow, glow, glow… dark!',
  '“I wanted friends.”',
  '{name}: “Eat bugs!”',
  'Case closed! Clack-clack!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is a detective. That means {name} solves mysteries. “Help!” says the farmer. “Somebody is eating my seeds!”',
  'The farmer plants his seeds in very straight rows. Now there are holes where the seeds were. Somebody ate them one by one!',
  'Look, a clue! There are footprints in the mud. Each one has three long toes and one tiny toe. A big bird did this!',
  'Here’s another clue. The footprints go round and round, with little hops. Somebody was dancing here!',
  '{name} finds a white feather. And at night, the farmer hears a clack-clack sound. “That’s the stork!” he says. “The stork ate my seeds!”',
  'They want to catch him. So the farmer hangs up a soft net. Then they hide and wait. It gets dark. These are magic seeds, so they glow green at night!',
  'Three birds called cranes come dancing in. They gobble up the glowing seeds! The stork is there too. Clack-clack goes his beak.',
  'FWUMP! The net falls down on all four birds! It’s soft, so nobody gets hurt.',
  '“Clack-clack! It wasn’t me!” says the stork. “I’m not a crane. I didn’t eat one single seed!” Is that true?',
  '{name} knows how to find out. The seeds glow, so look at their tummies in the dark! The three cranes’ tummies glow green. The stork’s tummy is dark. He didn’t eat any!',
  '“Then why were you here?” asks the farmer. “I just wanted friends,” says the stork. “The cranes said I could dance with them if I watched out for you.”',
  '{name} has an idea. “Cranes like to eat bugs too! Bugs are bad for your plants. The cranes can eat the bugs and leave the seeds!”',
  'So the cranes dance and eat the bugs. The stork goes clack-clack when he sees one. Even the farmer dances! The mystery is solved!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Detective {name} has a new case. “Somebody is eating my seeds,” grumbles Farmer Mudgeworth the capybara. “In ORDER.” Who could it be?',
  'The farmer plants every row with a ruler, very straight. Now each row has gaps where the seeds were. Somebody ate them, one after another!',
  'CLUE TWO: footprints in the mud. Three long toes point forward, and one tiny toe points back. A big bird!',
  'CLUE THREE: the footprints go round in circles, with hops and little bows. “Someone was DANCING in my beans!”',
  'CLUE FOUR: a white feather with a black tip, and a clack-clack-clack at night. “The stork!” huffs the farmer. “Got him!”',
  'At night the farmer hangs a soft old strawberry net over row seven. The seeds are magic moonbeans, so they glow green in the dark. Everyone waits. Shh.',
  'At midnight, three grey cranes dance down row seven, gobbling seeds in a line. The stork stands at the end. Clack-clack-clack!',
  'FWUMP! The farmer pulls the string. The soft net drops on four birds in a wiggly, feathery heap. Nobody is hurt.',
  '“Clack-clack! Not me!” says the stork. “I’m a stork, not a crane. I never ate one single seed!” The farmer frowns. Is that true?',
  '{name} has an idea. “Moonbeans glow! Look at their tummies!” In the dark, three crane tummies glow green. The stork’s tummy stays dark. WRONG GUESS! He ate nothing.',
  '“Then why were you here?” asks the farmer. The stork droops. “They said I could join their dance club if I kept lookout.”',
  '{name} has an idea. “REAL FACT: cranes eat beetles too! Bean beetles are bad for your plants. The cranes could dance down the rows and eat the beetles instead!”',
  'Now the cranes dance and eat beetles, the stork clacks when beetles come, and the farmer plants one wiggly row for the birds. Case closed!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'CASE FILE: Moonbean Farm. Detective {name} is called to Glimmerglow Lane by Farmer Pennington Mudgeworth, a round capybara in very ironed overalls. “Somebody is eating my seeds,” he grumbles. “In ORDER.”',
  'Farmer Mudgeworth measures every row with his long wooden ruler, so they are perfectly straight. Now each row has a gap, seed after seed after seed, as neat as a necklace. CLUE ONE!',
  'CLUE TWO: footprints in the soft mud. Three long toes point forward, and one tiny toe points backward. REAL FACT: tall wading birds have feet like that, for walking in squelchy places.',
  'CLUE THREE: the footprints go round in circles, with hops and little bows. “Someone was DANCING in my beans!” gasps the farmer. REAL FACT: cranes dance! They bow, leap and twirl.',
  'CLUE FOUR: a white feather with a black tip, caught on the fence. And every night, a sound: clack-clack-clack. “That’s Lancelot Clatterbill, the stork,” huffs the farmer. “Long beak. Very suspicious. Got him!”',
  'That night the farmer hangs a soft old strawberry net over row seven, measured exactly. The moonbean seeds glow pale green in the dark, like tiny night-lights. {name} and the farmer wait. Shh.',
  'At midnight, three grey cranes with red caps come dancing down row seven, hopping and twirling and gobbling seeds in a perfect line. Lancelot the stork stands at the end of the row. Clack-clack-clack!',
  'FWUMP! The farmer pulls the string, and the soft net drops on four birds in one wiggly, feathery heap. Nobody is hurt, just very tangled. “Caught together, in trouble together!” says the farmer.',
  '“Clack-clack! Not me!” says Lancelot. “I am a stork, not a crane! I am a very GOOD stork, and I never ate one single seed!” The farmer frowns. “Then why are you in my net?”',
  'In the dark, three crane tummies glow green, full of moonbeans, like lanterns under their feathers! Lancelot’s tummy stays dark. REAL FACT: storks eat frogs, worms and bugs, not seeds. WRONG GUESS!',
  '“Then why were you here?” asks the farmer. Lancelot droops. “They said I could join their dance club if I kept lookout. Clack-clack means ‘All clear!’ I just wanted to be in the gang.”',
  '{name} has an idea. “REAL FACT: cranes eat beetles too! What if they dance down the rows eating the bean beetles instead? And Lancelot can clack when the beetles come!”',
  'So now the cranes dance and eat beetles, Lancelot clacks for good things, and the farmer plants one wiggly row just for the birds. “I do not dance,” he says, dancing. CASE CLOSED!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'CASE FILE: Moonbean Farm. Detective {name} is called to the end of Glimmerglow Lane by Farmer Pennington Mudgeworth, a round brown capybara in very, very ironed overalls. “Somebody is eating my seeds,” he grumbles. “In ORDER.”',
  'Farmer Mudgeworth measures every row with his long wooden ruler, so they are perfectly, beautifully straight. Now each row has a gap, seed after seed after seed, as neat as a necklace. CLUE ONE: these thieves march in a line.',
  'CLUE TWO: footprints in the soft mud. Three long toes point forward, and one tiny toe points backward. REAL FACT: tall wading birds have feet like that, so they can walk in squelchy places without sinking.',
  'CLUE THREE: the footprints go round in circles, with hops, skips and little bows. “Someone was DANCING in my beans!” gasps the farmer. REAL FACT: cranes really do dance! They bow, leap, twirl and flap.',
  'CLUE FOUR: a white feather with a black tip, caught on the fence. And every night, a sound: clack-clack-clack. “That’s Lancelot Clatterbill, the stork who lives on the barn roof,” huffs the farmer. “Long beak. Very suspicious. Got him!”',
  'That night the farmer hangs a soft old strawberry net over row seven, measured exactly to the inch. The moonbean seeds glow pale green in the dark, like tiny night-lights. {name} and the farmer wait, very still. Shh.',
  'At midnight, the Highstep Sisters arrive: three grey cranes with red caps, hopping and twirling down row seven, gobbling seeds in a perfect line. Lancelot the stork stands at the very end of the row. Clack-clack-clack!',
  'FWUMP! The farmer pulls the string, and the soft net drops on four birds in one wiggly, feathery, squawking heap. Nobody is hurt, just very tangled. “Caught together, in trouble together!” declares the farmer.',
  '“Clack-clack! Not me!” says Lancelot, wriggling. “I am a stork, not a crane! I am a very GOOD stork, and I never ate one single seed!” The farmer folds his arms. “Then why are you in my net?”',
  'In the dark, three crane tummies glow green, stuffed with moonbeans, like lanterns under their feathers! Lancelot’s tummy stays completely dark. REAL FACT: cranes eat seeds and grain, but storks eat frogs, worms and bugs. WRONG GUESS!',
  '“Then why were you here?” asks the farmer. Lancelot droops. “They said I could join their dance club if I kept lookout. Clack-clack means ‘All clear!’ I just wanted to be in the gang.” “Hmph,” says the farmer.',
  '{name} has an idea. “REAL FACT: cranes eat beetles too! What if they dance down the rows eating the bean beetles instead of the seeds? And Lancelot can clack a warning whenever the beetles come!”',
  'So now the cranes dance and gobble beetles, Lancelot clacks for good things, and the farmer plants one wiggly row just for the birds, which nearly makes him faint. “I do not dance,” he says, dancing. CASE CLOSED!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'CASE FILE: Moonbean Farm. Detective {name} is called to the very end of Glimmerglow Lane by Farmer Pennington Mudgeworth, a round brown capybara in very, very ironed overalls, with a crease so sharp it could slice cheese. “Somebody is eating my seeds,” he grumbles. “In ORDER.”',
  'Farmer Mudgeworth measures every row with his long wooden ruler, so they are perfectly, beautifully straight. Now each row has a gap, seed after seed after seed, as neat as a necklace. {name} writes: CLUE ONE: the thieves march in a line, like a lunch queue.',
  'CLUE TWO: footprints in the soft mud. Three long toes point forward, and one tiny toe points backward. REAL FACT: tall wading birds have feet like that, so they can stride through squelchy places without sinking. “A big bird,” the farmer mutters darkly.',
  'CLUE THREE: the footprints go round in circles, with hops, skips and little bows. “Someone was DANCING in my beans!” gasps the farmer, as if dancing were the worst crime of all. REAL FACT: cranes really do dance! They bow, leap, twirl and flap.',
  'CLUE FOUR: a white feather with a black tip, caught on the fence. And every night, a strange sound: clack-clack-clack. “That’s Lancelot Clatterbill, the stork who lives on my barn roof,” huffs the farmer. “Long beak. Shifty legs. Very suspicious. Got him!”',
  'That night the farmer hangs a soft old strawberry net over row seven, measured exactly to the inch, of course. The moonbean seeds glow pale green in the dark, like tiny night-lights. {name} and the farmer wait, very, very still. Shh.',
  'At midnight, the Highstep Sisters arrive: Loulou, Big Marge and little Wadeleen, three grey cranes with red caps, hopping and twirling down row seven, gobbling seeds in a perfect line. Lancelot the stork stands at the very end of the row. Clack-clack-clack!',
  'FWUMP! The farmer pulls the string, and the soft net drops on four birds in one wiggly, feathery, squawking heap. Nobody is hurt, just extremely tangled, and Wadeleen has the hiccups. “Caught together, in trouble together!” declares the farmer.',
  '“Clack-clack! Not me!” says Lancelot, wriggling. “I am a stork, not a crane! I am a very GOOD stork, and I have never eaten one single seed in my whole life!” The farmer folds his arms. “Then why are you in my net?”',
  'In the dark, three crane tummies glow green, stuffed with moonbeans, like lanterns under their feathers! Even Wadeleen’s hiccups glow. But Lancelot’s tummy stays completely dark. REAL FACT: cranes eat seeds and grain, while storks eat frogs, worms and bugs. WRONG GUESS!',
  '“Then why were you here?” asks the farmer. Lancelot droops. “They said I could join their dance club if I kept lookout. Clack-clack means ‘All clear!’ I just wanted to be in the gang.” “Hmph,” says the farmer. “Stand with seed-snatchers, and everyone thinks you’re one.”',
  '{name} looks at the nibbled leaves and has an idea. “REAL FACT: cranes eat beetles too! What if they dance down the rows eating the bean beetles instead of the seeds? And Lancelot can clack a warning whenever the beetles come!”',
  'So now the cranes dance and gobble beetles, Lancelot clacks for good things, and the farmer plants one wiggly, crooked row just for the birds, which very nearly makes him faint. “I do not dance,” he says, dancing. CASE CLOSED!',
];

export default {
  id: 'the-case-of-the-glowing-tummies',
  title: 'The Case of the Glowing Tummies (Clack-Clack!)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'case-file',
  touches: ['animal-detectives', 'grumpy-heart', 'silly-food'],
  source: { tale: 'The Farmer and the Stork', origin: 'Aesop’s Fables (Townsend no. 27)' },
  blurb:
    'Somebody is eating Farmer Mudgeworth’s moonbean seeds in perfectly straight lines, and the very ironed capybara is sure it’s the clacking stork on his barn roof. Detective {name} follows twirly footprints to three dancing cranes, a stork who just wanted to join the gang, and some tummies that glow in the dark.',
  lesson:
    'Choose your friends with care, because people think you are like the friends you go around with.',
  artStyle:
    'Crisp cut-paper collage with pencil and crayon details, laid out like a detective’s case file on squared notebook paper: paper-clipped snapshots, numbered CLUE tags, a dotted map of the rows, REAL FACT boxes with little diagrams, and big rubber stamps (WRONG GUESS, CASE CLOSED). Palette of soil brown, cabbage green, night indigo and glowing moonbean green, with a big lilac moon. Moonbean Farm sits at the end of Glimmerglow Lane: ruler-straight rows of beans, a red barn, a wheelbarrow, a haystack and a scarecrow. Farmer Pennington Mudgeworth is a round brown capybara in pale blue overalls ironed with one razor-sharp crease down each leg, always carrying a long wooden ruler; his face is calm but his eyebrows are grumpy. Lancelot Clatterbill is a tall white stork with black wingtips, long red legs and a long red beak, his clacks drawn as little zigzag lines. The Highstep Sisters are three grey cranes with bright red caps on their heads: Loulou wears a thin silver anklet and always twirls, Big Marge is the tallest and leaps, little Wadeleen is the smallest and has the hiccups. Moonbean seeds glow soft green in the dark, and so do the tummies that ate them. Funny, cosy and clever, nothing scary.',
  scenes: [
    'A case file cover stamped CASE FILE: MOONBEAN FARM, with snapshots of the child holding a notebook and Farmer Mudgeworth in ironed overalls with his ruler, frowning.',
    'Ruler-straight bean rows from above, each with a neat line of empty holes like a necklace; the farmer measuring with his ruler; CLUE ONE tag.',
    'CLUE TWO: a close-up of three-toed footprints in mud with a tiny back toe; a REAL FACT box showing a wading bird’s foot.',
    'CLUE THREE: footprints looping in circles, hops and bows, drawn with dotted dance arrows; the farmer gasping; a REAL FACT doodle of cranes dancing.',
    'CLUE FOUR: a white black-tipped feather on the fence; Lancelot the stork on the barn roof with zigzag clack lines; the farmer pointing, sure of himself.',
    'Night: a soft strawberry net hung over row seven, seeds glowing green; the child and the farmer hiding, the farmer sitting on a hanky to keep his overalls clean.',
    'Midnight under the lilac moon: three red-capped cranes twirling down the row gobbling seeds in a line; Lancelot standing at the end on lookout, clacking.',
    'FWUMP: the net dropping on a wiggly feathery heap of four birds, a red leg and a beak poking out; the farmer holding the string, triumphant.',
    'Lancelot, tangled, clacking his protest, wings spread; the farmer with folded arms; the cranes looking at their feet.',
    'The lantern out: three cranes with glowing green tummies like lanterns, Wadeleen’s hiccups making green puffs, Lancelot’s tummy dark; a REAL FACT box of stork food versus crane food; WRONG GUESS stamp.',
    'Lancelot drooping, explaining; the cranes sheepish; the farmer saying hmph, one eyebrow softer.',
    'Daytime: the child pointing at nibbling beetles on the bean leaves, a lightbulb doodle, a REAL FACT box showing cranes eating beetles.',
    'The finished farm: cranes dancing along the rows gobbling beetles, Lancelot clacking from the barn roof, one wiggly crooked row of bird beans, and the farmer doing a stiff little dance while saying he does not dance; CASE CLOSED stamp.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Where should {name} hide for the night watch: behind the haystack, or under the big cabbages?',
      options: [
        {
          icon: '🌾',
          label: 'Behind the haystack',
          line: '{name} hides behind the haystack with the farmer, who sits on a hanky to keep his overalls neat.',
        },
        {
          icon: '🥬',
          label: 'Under the cabbages',
          line: '{name} hides under the big cabbage leaves with the farmer, who sits on a hanky to keep his overalls neat.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How can {name} find out who really ate the seeds: blow out the lantern, or line the birds up first?',
      options: [
        {
          icon: '🕯️',
          label: 'Blow out the lantern',
          line: '{name} blows out the lantern. Now look closely!',
        },
        {
          icon: '📏',
          label: 'Line them up first',
          line: '{name} lines the birds up, nice and straight, and the farmer blows out the lantern. Now look closely!',
        },
      ],
    },
  ],
} satisfies StarterStory;
