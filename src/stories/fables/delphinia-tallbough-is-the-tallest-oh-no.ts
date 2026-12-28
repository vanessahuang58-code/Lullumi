import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I’m tall! You’re… not.',
  'Twelve birds! One bird.',
  'Snag! A sock.',
  'Oops, {name}! Snag!',
  'I see the sea!',
  'Tallest tree? ME!',
  'Careful, Delphinia.',
  'Lanterns! Comet! Wow!',
  'Heavy… FINE.',
  'Oompah! No sleep.',
  'How? Practice.',
  'Creak! Help! Rope!',
  'SNAG! Steady.',
  'Sorry, Nettleby.',
  'Lanterns down. Phew!',
  'Tall spots. Small snags.',
  'Just right. Snag-tastic!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Delphinia is a tall, tall tree on a hill. “I’m so tall!” she says. Nettleby is a little bush with thorns. “Hmm,” he says.',
  '“Twelve birds came to see me today!” says Delphinia. “One bird came to see me,” says Nettleby. “It got stuck.”',
  '“What can YOU do?” asks Delphinia. “I grab things!” says Nettleby. His thorns have a sock, a mitten and a spoon on them!',
  '{name} walks up the hill. SNAG! Nettleby’s thorns grab {name}’s sleeve. “Sorry, sorry!” says Nettleby.',
  '“I’m so tall, I can see the ocean!” says Delphinia. “I can see your feet,” says Nettleby.',
  'Two beavers come up the hill. “We need the TALLEST tree for our party!” they say. “ME! Pick ME!” says Delphinia.',
  '“Be careful,” says Nettleby. “You might not like it.” “Hmph!” says Delphinia.',
  'The beavers put lots of lanterns on her. Lanterns are little lights. They put on flags and frogs and a big paper star! “I look so GREAT!” she says.',
  '“Ooh,” says Delphinia. “It’s so heavy.” “Are you okay up there?” asks Nettleby. “I’m FINE!” But she’s starting to lean.',
  'The frogs sing all night long. “I can’t sleep!” says Delphinia. “Do you want a berry?” asks Nettleby.',
  'Some rabbits are asleep under Nettleby. It’s nice and quiet there. “How do you like being small?” asks Delphinia. “I like it a lot,” he says.',
  'WHOOO! The wind pushes the big paper star. CREAK! “Help! I’m falling over!” {name} grabs a rope. “Nettleby can hold on to this!”',
  'They tie the rope to Nettleby. SNAG! His thorns hold it tight. Now Delphinia can’t fall down!',
  '“You saved me,” says Delphinia. “I’m sorry I said you can’t do anything.” “That’s okay,” says Nettleby.',
  'In the morning, the beavers take everything off. “Phew!” says Delphinia. “That feels so much better!”',
  'Now they work together. Delphinia looks far away to see who lost a mitten. Nettleby gives it back!',
  '“I’m tall, and you’re small,” says Delphinia. “And that’s just right.” {name} waves goodbye to them both.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Bracken Brow hill, a tall fir tree stretches. “Good morning! I’m forty feet tall today!” “You were forty yesterday,” says the bramble.',
  '“I’m Delphinia Tallbough, and twelve birds visited me!” “I’m Nettleby Snaggs. One visited me.” “Just one?” “It got stuck.”',
  '“Nettleby, you’re short and scratchy. What are you even FOR?” “Snagging!” He shows his lost things: a sock, a mitten, a spoon.',
  'Up the hill comes {name}. SNAG! “Sorry, sorry!” cries Nettleby. “It’s a bramble thing.” Delphinia sniffs. “{name} came to see ME.”',
  '“I give shade. I hold nests. I can see the sea!” boasts Delphinia. Nettleby squints up. “I can see your roots.”',
  'Two busy beavers puff up the hill with a tape measure. “We need the TALLEST tree for the Starlight Festival!” “ME! Measure ME!”',
  '“Careful what you wish for,” says Nettleby. “Jealous?” asks Delphinia. “Prickly,” says Nettleby. “Never jealous.”',
  'Up go four hundred lanterns, a band of frogs, flags and a giant paper comet on top. “Look at me! I’m MAGNIFICENT!”',
  '“Ooh,” says Delphinia. “Heavy. And the comet is leaning.” “You okay up there?” “FINE. Totally fine.” Creak.',
  'All night the frogs play the same song. Oompah! “I can’t sway. I can’t sleep. A frog is in my ear!” “Berry?” says Nettleby.',
  'Rabbits snooze under Nettleby, warm and hidden. “Nettleby,” whispers Delphinia, “how do you DO it?” “Being small? Lots of practice.”',
  'WHOOO! A huge gust. The comet tips. CREAK! “Help! I’m tipping!” {name} grabs the comet’s rope. “Nettleby can hold this!”',
  'Nettleby wraps his tangly arms round the rope. SNAG! Delphinia stops tipping and stands steady. “Finally,” says Nettleby, “a snag that counts.”',
  '“You held me up,” says Delphinia quietly. “I’m sorry I called you short and scratchy.” “I AM short and scratchy. It’s my thing.”',
  'In the morning, the beavers take everything down. “Same tree next year?” “No, thank you! Pick the lighthouse!”',
  '“Whose mitten is this?” asks Nettleby. Delphinia peers over the hill. “The rabbit by the pond!” Tall spots, small snags.',
  '“Good morning! I’m exactly as tall as yesterday,” says Delphinia, “and that’s plenty.” “Snag-tastic,” says Nettleby. {name} waves goodbye.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Bracken Brow, the hill above the Moon Pier, a tall fir tree stretches her branches. “Good morning! I’m forty feet tall today!” “You were forty feet yesterday,” mutters the bramble below.',
  '“I am Delphinia Tallbough, and twelve birds visited me this morning!” “I’m Nettleby Snaggs. One bird visited me.” “Only one?” “It’s still here. It got stuck.” “Sorry,” he tells the sparrow.',
  '“Nettleby, you’re short. You’re scratchy. What are you even FOR?” “Snagging!” says Nettleby proudly, and shows his lost property: a sock, a mitten, a kite tail and a spoon.',
  'Up the hill comes {name}. SNAG! A sleeve catches. “Sorry, sorry, sorry!” cries Nettleby. “It’s a bramble thing.” Delphinia sniffs. “Obviously {name} came to visit ME.”',
  '“I give shade. I hold nests. I can see all the way to the sea!” boasts Delphinia, swaying grandly. Nettleby squints up. “I can see… your roots. They’re lovely.”',
  'Two busy beavers puff up the hill with a tape measure. “We are the Gnawburys! We need the TALLEST tree for the Starlight Festival!” “ME! Me, me, me! Measure ME!”',
  '“Careful what you wish for,” says Nettleby. “Ha! Jealous, Nettleby?” “Prickly,” says Nettleby. “Never jealous.” The beavers unroll the tape. Forty feet. Delphinia wins.',
  'Up go four hundred lanterns, a brass band of frogs, strings of flags and a giant paper comet right on top. “Look at me!” sings Delphinia. “I am MAGNIFICENT!”',
  '“Ooh,” says Delphinia. “It’s quite heavy. And the comet is… leaning a bit.” “You okay up there?” calls Nettleby. “FINE. Totally, completely fine.” Creeeak.',
  'All night the frogs play the same song, thirty-one times. Oompah! Oompah! “I can’t sway. I can’t sleep. There’s a frog in my ear!” “Berry?” offers Nettleby from below.',
  'Three rabbits snooze under Nettleby, warm and hidden. “Nettleby,” whispers Delphinia, “how do you DO it? Nobody hangs things on you.” “Being small? Lots of practice.”',
  'WHOOO! A huge gust of wind. The giant comet tips. CREAK! “Help! I’m tipping!” {name} spots the comet’s long rope dangling down. “Nettleby can hold it! Nettleby is grippy!”',
  'Nettleby wraps his tangly arms round the rope and holds on tight. SNAG! Delphinia stops tipping and stands up straight and steady. “Finally,” says Nettleby, “a snag that counts.”',
  '“You held me up,” says Delphinia quietly. “Being the biggest isn’t always best. I’m sorry I called you short and scratchy.” “I AM short and scratchy. It’s my thing.”',
  'In the morning, the Gnawburys take everything down, frogs and all. “Same tree next year?” Delphinia shakes her branches. “No, thank you! Try the lighthouse. It loves attention.”',
  '“Whose mitten is this?” asks Nettleby. Delphinia peers over the hill. “The rabbit by the pond!” “And the kite tail?” “The squirrel on the pier!” Tall spots. Small snags.',
  '“Good morning! I am exactly as tall as yesterday,” says Delphinia, “and that’s plenty.” “Snag-tastic,” says Nettleby. {name} waves goodbye, and this time, nothing gets snagged. Well. Almost nothing.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Bracken Brow, the windy hill above the Moon Pier, a tall fir tree stretches her branches. “Good morning, world! I’m forty feet tall today!” “You were forty feet yesterday,” mutters the scruffy bramble below.',
  '“I am Delphinia Tallbough, and twelve birds visited me this morning!” “I’m Nettleby Snaggs. One bird visited me.” “Only one?” “It’s still here. It got stuck.” “Sorry,” he whispers to the sparrow.',
  '“Nettleby, you’re short. You’re scratchy. You’re tangly. What are you even FOR?” “Snagging!” says Nettleby proudly, and shows his lost property: a sock, a mitten, a kite tail and one shiny spoon.',
  'Up the hill comes {name}. SNAG! A sleeve catches on a prickle. “Sorry, sorry, sorry!” cries Nettleby. “It’s a bramble thing.” Delphinia sniffs. “Obviously {name} came all this way to visit ME.”',
  '“I give shade. I hold nests. I can see all the way to the sea!” boasts Delphinia, swaying grandly from side to side. Nettleby squints up. “I can see… your roots. They’re very lovely roots.”',
  'Two busy beavers puff up the hill with a long yellow tape measure. “We are the Gnawburys! We need the TALLEST tree for the Starlight Festival!” “ME! Me, me, me! Measure ME!”',
  '“Careful what you wish for,” says Nettleby. “Ha! Jealous, Nettleby?” “Prickly,” says Nettleby. “Never jealous.” The beavers unroll the tape, up and up. Forty feet. Delphinia wins.',
  'Up go four hundred lanterns, a brass band of frogs, strings of flags and a giant paper comet right on the very top. “Look at me!” sings Delphinia. “I am MAGNIFICENT! I am a STAR!”',
  '“Ooh,” says Delphinia. “It’s quite heavy. And the comet is… leaning a little bit.” “You okay up there?” calls Nettleby. “FINE. Totally, completely, perfectly fine.” Creeeak.',
  'All night the frogs play the same song, thirty-one times. Oompah! Oompah! “I can’t sway. I can’t sleep. There’s a frog in my ear and a kite in my hair!” “Berry?” offers Nettleby from below.',
  'Three rabbits snooze under Nettleby, warm and hidden, nibbling blackberries. “Nettleby,” whispers Delphinia, “how do you DO it? Nobody hangs things on you.” “Being small? Lots of practice.”',
  'WHOOO! A huge gust of wind roars up the hill. The giant comet tips. CREAK! “Help! I’m tipping!” {name} spots the comet’s long rope dangling down. “Nettleby can hold it! Nettleby is grippy!”',
  'Nettleby wraps every tangly arm round the rope and holds on tight. SNAG! Slowly, Delphinia stops tipping and stands up straight and steady. “Finally,” says Nettleby, “a snag that really counts.”',
  '“You held me up,” says Delphinia quietly. “Being the biggest and fanciest isn’t always best. I’m sorry I called you short and scratchy.” “But I AM short and scratchy. It’s my thing.”',
  'In the morning, the Gnawburys take everything down, frogs and all. “Same tree next year?” Delphinia shakes her branches so hard her pinecones rattle. “No, thank you! Try the lighthouse. It loves attention.”',
  '“Whose mitten is this?” asks Nettleby. Delphinia peers over the hill. “The rabbit by the pond!” “And the kite tail?” “The squirrel on the pier!” Tall spots. Small snags. A very good team.',
  '“Good morning! I am exactly as tall as yesterday,” says Delphinia, “and that’s plenty.” “Snag-tastic,” says Nettleby. {name} waves goodbye, and this time nothing at all gets snagged. Well. Almost nothing.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Bracken Brow, the windy hill above the Moon Pier, a tall fir tree stretches her branches and rattles her pinecone necklace. “Good morning, world! I’m forty feet tall today!” “You were forty feet yesterday,” mutters the scruffy bramble below, without looking up.',
  '“I am Delphinia Tallbough, and twelve birds visited me this morning! I counted.” “I’m Nettleby Snaggs. One bird visited me.” “Only one?” “It’s still here. It got stuck.” “Sorry about that,” he whispers to the sparrow, gently untangling its tail.',
  '“Nettleby, you’re short. You’re scratchy. You’re tangly. What are you even FOR?” “Snagging!” says Nettleby proudly, and shows off his lost property collection: a stripy sock, a red mitten, a long kite tail and one shiny spoon.',
  'Up the hill comes {name}, on the way to the pier. SNAG! A sleeve catches on a prickle. “Sorry, sorry, sorry!” cries Nettleby. “It’s a bramble thing, I can’t help it.” Delphinia sniffs. “Obviously {name} came all this way to visit ME.”',
  '“I give shade. I hold nests. I can see all the way to the sea and back!” boasts Delphinia, swaying grandly from side to side like a queen at a ball. Nettleby squints up. “I can see… your roots. They’re very lovely roots.”',
  'Two busy beavers puff up the hill, dragging a long yellow tape measure. “We are the Gnawburys, Festival Committee! We need the TALLEST tree on the hill for the Starlight Festival!” “ME! Me, me, me! Oh, measure ME!”',
  '“Careful what you wish for,” says Nettleby. “Ha! Jealous, Nettleby?” “Prickly,” says Nettleby. “Never jealous.” The beavers unroll the tape, up and up and up, until they are both wobbling on tiptoe. Forty feet. Delphinia wins.',
  'Up go four hundred paper lanterns, a brass band of frogs, three strings of flags and a giant paper comet right on the very top. “Look at me!” sings Delphinia. “I am MAGNIFICENT! I am a STAR! Somebody paint me!”',
  '“Ooh,” says Delphinia, in a smaller voice. “It’s quite heavy, actually. And the comet is… leaning a little bit.” “You okay up there?” calls Nettleby. “FINE. Totally, completely, perfectly fine.” Creeeeeak.',
  'All night long the frogs play the same song, thirty-one times in a row. Oompah! Oompah! “I can’t sway. I can’t sleep. There’s a frog in my ear and a kite in my hair!” “Berry?” offers Nettleby kindly from below.',
  'Three rabbits snooze under Nettleby, warm and hidden, nibbling blackberries in their sleep. “Nettleby,” whispers Delphinia, “how do you DO it? Nobody ever hangs things on you.” “Being small and scratchy? Lots of practice.”',
  'WHOOO! A huge gust of wind roars up the hill. The giant comet tips sideways. CREAK! “Help! Help! I’m tipping!” {name} spots the comet’s long rope dangling down to the grass. “Nettleby can hold it! Nettleby is the grippiest thing on the hill!”',
  'Nettleby wraps every tangly, prickly arm round the rope and holds on tight. SNAG! Slowly, slowly, Delphinia stops tipping and stands up straight and steady again. “Finally,” says Nettleby, puffing, “a snag that really counts.”',
  '“You held me up,” says Delphinia quietly. “Being the biggest and fanciest isn’t always best. It comes with a lot of frogs. I’m sorry I called you short and scratchy.” “But I AM short and scratchy. It’s my thing.”',
  'In the morning, the Gnawburys take everything down, frogs and all, very carefully. “Same tree next year?” Delphinia shakes her branches so hard her pinecones rattle. “No, thank you! Try the lighthouse. It loves attention.”',
  '“Now, whose mitten is this?” asks Nettleby. Delphinia peers over the whole hill. “The rabbit by the pond!” “And the kite tail?” “The squirrel on the pier!” Tall spots. Small snags. It turns out they make a very good team.',
  '“Good morning! I am exactly as tall as yesterday,” says Delphinia, “and that’s plenty.” “Snag-tastic,” says Nettleby. {name} waves goodbye and skips down the hill, and this time nothing at all gets snagged. Well. Almost nothing.',
];

export default {
  id: 'delphinia-tallbough-is-the-tallest-oh-no',
  title: 'Delphinia Tallbough Is the Tallest (Oh No)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'small-outsmarts-big', 'oops-to-wow'],
  source: { tale: 'The Fir-Tree and the Bramble', origin: "Aesop's Fables (Townsend no. 89)" },
  blurb:
    'Delphinia the fir announces her height every morning. Nettleby the bramble just snags socks. When the Festival beavers pick the tallest tree for four hundred lanterns and a frog band, Delphinia gets her wish, and {name} finds out what a bramble is really for.',
  lesson: 'Being the biggest isn’t always best, so never look down on the small, plain ones.',
  artStyle:
    'Textured gouache with loose crayon scribbles for prickles and wind, big simple shapes and lots of sky, like a comic strip about two very different neighbours. Bracken Brow is a round green hill above a wooden Moon Pier and a red-and-white lighthouse, by a silver sea, with a big pale moon visible even by day. Delphinia Tallbough is a tall, elegant, dark-green fir with an expressive face in her trunk, long eyelash-like needles, branches she uses like arms, and a necklace of pinecones; from page 8 she is crammed with round paper lanterns, frogs in tiny red band jackets with tubas, bunting and a huge yellow paper comet on top, leaning more each page. Nettleby Snaggs is a low, round, tangly bramble with a cheerful grumpy face, purple blackberries, curly grippy arms and a “lost property” collection hanging off him: a stripy sock, a red mitten, a kite tail and a spoon. The Gnawburys are two chubby brown beavers in festival sashes with a yellow tape measure. Palette: fir green, berry purple, lantern gold, sea blue. The pictures always show Delphinia’s “FINE” face looking very much not fine.',
  scenes: [
    'Morning on Bracken Brow: tall Delphinia stretching proudly, pinecone necklace rattling; little Nettleby below, not looking up.',
    'Twelve birds lined up on Delphinia’s branches; one sparrow tangled in Nettleby while he apologises.',
    'Nettleby proudly showing his lost property: a stripy sock, a red mitten, a kite tail and a spoon.',
    'The child’s sleeve snagged on Nettleby; Nettleby apologising wildly; Delphinia striking a pose for the visitor.',
    'Delphinia swaying grandly, the sea far off; Nettleby squinting up at her roots.',
    'Two beavers puffing up the hill with a yellow tape measure; Delphinia waving every branch, “ME!”',
    'The beavers wobbling on tiptoe with the tape at forty feet; Nettleby raising one prickly eyebrow.',
    'Delphinia covered in lanterns, flags, a frog brass band and a giant paper comet; very pleased.',
    'Dusk: Delphinia bending under the load, the comet leaning, her face strained but smiling “FINE”.',
    'Night: frogs oompahing in her branches, a kite in her top needles, a frog in her ear; Nettleby offering a berry.',
    'Three rabbits asleep under Nettleby among the berries; Delphinia whispering down, tired.',
    'A big gust: the comet tipping, Delphinia creaking sideways; the child grabbing the dangling rope and pointing at Nettleby.',
    'Nettleby gripping the rope with every tangly arm; Delphinia upright and steady again.',
    'Dawn: Delphinia bowing her top a little to Nettleby, both smiling.',
    'The beavers carrying lanterns and frogs downhill; Delphinia pointing a branch at the lighthouse.',
    'Teamwork: Delphinia spotting owners across the hill, Nettleby handing back the mitten to a rabbit and the kite tail to a squirrel.',
    'The child skipping down the hill, waving; one tiny thread from a sock trailing back to Nettleby.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'What should {name} add to Delphinia’s decorations: one more lantern, or a tiny silver bell?',
      options: [
        {
          icon: '🏮',
          label: 'One more lantern',
          line: '{name} hangs one more lantern. Then the wind starts to blow.',
        },
        {
          icon: '🔔',
          label: 'A tiny bell',
          line: '{name} ties on a tiny silver bell. Then the wind starts to blow.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} tie the rope round Nettleby: a big floppy bow, or a triple knot?',
      options: [
        {
          icon: '🎀',
          label: 'A big floppy bow',
          line: '{name} ties a big floppy bow round Nettleby. Quick!',
        },
        {
          icon: '🪢',
          label: 'A triple knot',
          line: '{name} ties a triple knot round Nettleby. Quick!',
        },
      ],
    },
  ],
} satisfies StarterStory;
