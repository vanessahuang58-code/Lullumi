import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Monday. Beige! Bye!',
  'Monday night. One: hush.',
  'Tuesday. Daisy stripes!',
  'Night. Two: wet sand.',
  'Wednesday. PLOP! Moo?',
  'Night. Three: salty air.',
  'Thursday. Strawberry heart!',
  'Night. NIP! “Ow!”',
  'Friday. Droopy crab.',
  'Night. {name}’s shell. Hush…',
  'Saturday. Basket ride!',
  'Pink! Gold! Home!',
  'Night. Zero. Hush, hush.',
  'Sunday. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Monday. Millicent the crab looks at her beach. “It’s all one color!” she says. “I’m going to live in the meadow.” Off she goes, sideways.',
  '“Welcome!” says {name}. But at night, it’s too quiet in the meadow. Millicent can’t sleep. She misses the sound of the waves.',
  'It’s Tuesday. She wants the meadow to look fancy. So she moves all the flowers. Now the rabbits are lost! Bump!',
  'That night, the grass is dry, and it itches. She misses two things now. The waves, and the cool, wet sand.',
  'It’s Wednesday. She tries to walk like the other animals. But crabs walk sideways! PLOP! Into the cow’s water. “Moo?”',
  'That night, she misses three things. The waves, the sand and the smell of the sea.',
  'It’s Thursday. She picks lots of strawberries, and she makes a big red heart. She’s red too! She sits down right in it.',
  'That night, Grimsby comes. He’s an old fox who can’t see well. He picks up a big strawberry. NIP! It’s Millicent!',
  '“You should live by the sea,” says Grimsby. It’s Friday. Millicent is sad. “What do you miss?” asks {name}.',
  'That night, {name} brings Millicent a big shell. It sounds just like the waves. Hush, hush. Now she misses home even more.',
  'It’s Saturday. “I want to go home,” says Millicent. So Grimsby carries her in his basket. {name} shows the way.',
  'And look! The sun is going down. The sand is pink, and the waves are gold. It’s not all one color! It never was.',
  '“I never really looked at it,” says Millicent. That night, she misses nothing at all! Hush, hush go the waves.',
  'It’s Sunday. Grimsby comes to see her, and he brings strawberries. “This is my home,” she says. Goodnight, Millicent. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Monday, Millicent Clatterclaw looks at the beach. “Beige, beige, beige,” she sighs. “I’m moving to the meadow!” Off she scuttles, sideways.',
  'Monday night, the meadow is far too quiet. Millicent lies awake and counts what she misses. One: the hush-hush of the waves.',
  'On Tuesday, she tidies the daisies into fancy stripes. Now the rabbits can’t find their burrows. They bump noses all afternoon.',
  'Tuesday night, the grass is dry and scratchy. Millicent counts. One: the waves. Two: cool, wet sand to snuggle into.',
  'On Wednesday, she tries to walk straight, like the meadow animals. She goes sideways, PLOP, into the cow’s water trough. “Moo?”',
  'Wednesday night, the meadow smells of cow. Millicent counts. One: the waves. Two: wet sand. Three: the salty sea breeze.',
  'On Thursday, Millicent moves every wild strawberry into one giant red heart. Then she sits right in it. “Perfect,” she says.',
  'That night, old Grimsby the fox comes squinting for red snacks. He picks up the biggest strawberry. NIP! “Strawberries don’t nip!”',
  '“Sea things belong by the sea,” grumbles Grimsby. On Friday, Millicent is dusty and droopy. {name} visits and asks, “What do you miss?”',
  'That night, {name} holds a big curly shell up to Millicent. Hush-hush, it whispers. Four things she misses, five, six…',
  'On Saturday, Millicent wants to go home. Grimsby grumbles, but he carries her down in his berry basket. {name} leads the way.',
  'And look! The sand is pink at sunset, the waves are gold, and the rock pool glows purple and orange. It was never beige!',
  '“I never looked properly,” says Millicent. That night she counts what she misses. Zero. Hush-hush, sing the waves.',
  'On Sunday, Grimsby visits with strawberries and stays to listen. Millicent tucks into the wet sand. “This is where I fit.” Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Monday, Millicent Clatterclaw looks at her beach. “Beige sand, beige rocks, beige everything,” she sighs. “I’m moving to the meadow, where it’s colourful!” Off she scuttles up the cliff path, sideways.',
  'Monday night, Daffodown Meadow is far too quiet. No splash, no swish. Millicent lies awake and counts what she misses. One: the hush-hush of the waves.',
  'On Tuesday, Millicent rearranges the daisies into fancy stripes. It looks lovely. But now the rabbits can’t find their burrows, and they bump noses all afternoon. “Sorry! Sorry!”',
  'Tuesday night, the grass is dry and scratchy. Millicent wriggles and counts. One: the hush-hush of the waves. Two: cool, wet sand to snuggle down into.',
  'On Wednesday, Millicent tries to walk straight, like the meadow animals do. But crabs walk sideways. Sideways, sideways, PLOP, right into the cow’s water trough. “Moo?” says the cow.',
  'Wednesday night, the meadow smells very strongly of cow. Millicent counts. One: the waves. Two: the wet sand. Three: the salty sea breeze that tickles her eyes.',
  'On Thursday, Millicent moves every wild strawberry in the meadow into one giant red heart. Then she sits in the best spot to admire it. “Perfect,” she says. “Finally, some colour.”',
  'That night, old Grimsby the fox comes squinting for red snacks. He only eats red things, and he can’t see very well. He picks up the biggest strawberry. NIP! “Ow! Strawberries don’t nip!”',
  '“And they don’t smell of seaweed,” grumbles Grimsby. “Sea things belong by the sea.” On Friday, Millicent is dusty and droopy. {name} visits and asks, “What do you miss most?”',
  'That night, {name} holds a big curly shell up to Millicent. Hush-hush, it whispers, just like the waves. Millicent counts: four, her rock pool; five, the seagulls; six, her friends.',
  'On Saturday, Millicent wants to go home. But sideways, she keeps missing the path. Grimsby grumbles and huffs, then carries her down in his berry basket. {name} leads the way.',
  'And look! At sunset the sand is pink, the waves are gold, and her rock pool glows with purple anemones and orange starfish. The beach was never beige at all.',
  '“I never looked properly,” whispers Millicent. “I was too busy wishing I was somewhere else.” That night she counts what she misses. Zero. Hush-hush, sing the waves.',
  'On Sunday, Grimsby visits with a basket of strawberries and stays to listen to the waves. Millicent snuggles into the cool, wet sand. “This is where I fit,” she yawns. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Monday, Millicent Clatterclaw looks at her beach and wrinkles her eyestalks. “Beige sand, beige rocks, beige everything,” she sighs. “I’m moving to the meadow, where it’s colourful!” Off she scuttles up the cliff path, sideways, of course.',
  'Monday night, Daffodown Meadow is far too quiet. No splash, no swish, not one single wave. Millicent lies awake in the grass and counts what she misses. One: the hush-hush of the waves.',
  'On Tuesday, Millicent rearranges the daisies into fancy stripes, white, yellow, white, yellow. It looks lovely. But now the rabbits can’t find their burrows, and they bump noses all afternoon. “Sorry! Sorry! Sorry!”',
  'Tuesday night, the grass is dry and scratchy and pokes her in the shell. Millicent wriggles and counts. One: the hush-hush of the waves. Two: cool, wet sand to snuggle down into.',
  'On Wednesday, Millicent tries to walk straight, like the meadow animals do. But crabs always walk sideways. Sideways, sideways, sideways, PLOP, right into the cow’s water trough. “Moo?” says the cow, puzzled.',
  'Wednesday night, the meadow smells very strongly of cow. Millicent counts. One: the hush of the waves. Two: the cool wet sand. Three: the salty sea breeze that tickles her eyestalks.',
  'On Thursday, Millicent moves every wild strawberry in the meadow into one giant red heart. Then she sits in the very best spot to admire it. “Perfect,” she says. “Finally, some proper colour.”',
  'That night, old Grimsby the fox comes squinting for red snacks. He only eats red things, and he can’t see very well in the dark. He picks up the biggest strawberry of all. NIP! “Ow! Strawberries don’t nip!”',
  '“And they don’t smell of seaweed,” grumbles Grimsby, rubbing his nose. “Sea things belong by the sea.” On Friday, Millicent is dusty, stiff and droopy. {name} visits and asks, “What do you miss most?”',
  'That night, {name} holds a big curly shell up to Millicent. Hush-hush, it whispers, just like the waves. Millicent counts, and the list keeps growing: four, her rock pool; five, the seagulls; six, her friends.',
  'On Saturday, Millicent wants to go home. But walking sideways, she keeps missing the path. Grimsby grumbles and huffs, then scoops her into his berry basket and carries her down. {name} leads the way.',
  'And look! At sunset the sand glows pink, the waves shine gold, and her rock pool is full of purple anemones, orange starfish and green seaweed. The beach was never beige at all.',
  '“I never looked properly,” whispers Millicent. “I was too busy wishing I was somewhere else.” That night she counts what she misses. Zero. Not one thing. Hush-hush, sing the waves.',
  'On Sunday, Grimsby visits with a basket of strawberries and stays to listen to the waves. Millicent snuggles deep into the cool, wet sand. “This is where I fit,” she yawns. Goodnight, little crab.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Monday, Millicent Clatterclaw looks at her beach and wrinkles her eyestalks. “Beige sand, beige rocks, beige everything. It’s so boring,” she sighs. “I’m moving to the meadow, where it’s colourful!” Off she scuttles up the cliff path, sideways, of course.',
  'Monday night, Daffodown Meadow is far too quiet. No splash, no swish, not one single wave. Millicent lies awake in the long grass, listening to nothing at all, and counts what she misses. One: the hush-hush of the waves.',
  'On Tuesday, Millicent rearranges the daisies into fancy stripes: white, yellow, white, yellow. It looks lovely. But now the rabbits can’t find their burrows, and they bump noses all afternoon. “Sorry! Sorry! Oh, sorry!”',
  'Tuesday night, the grass is dry and scratchy and keeps poking her shell. Millicent wriggles and counts. One: the hush-hush of the waves. Two: cool, wet sand to snuggle down into, like a soft, damp blanket.',
  'On Wednesday, Millicent decides to walk straight, like the meadow animals do. But crabs always walk sideways, whatever they decide. Sideways, sideways, sideways, PLOP, right into the cow’s water trough. “Moo?” says the cow, very puzzled.',
  'Wednesday night, the meadow smells very strongly of cow. Millicent counts, a little more slowly. One: the hush of the waves. Two: the cool wet sand. Three: the salty sea breeze that tickles her eyestalks in the morning.',
  'On Thursday, Millicent moves every wild strawberry in the meadow into one giant red heart. It takes all day. Then she sits in the very best spot to admire it. “Perfect,” she says. “Finally, some proper colour.”',
  'That night, old Grimsby the fox comes squinting for red snacks. He only eats red things, and he can’t see very well in the dark. He picks up the biggest, reddest strawberry of all. NIP! “Ow! Strawberries don’t nip!”',
  '“And they don’t smell of seaweed,” grumbles Grimsby, rubbing his nose. “Sea things belong by the sea, if you ask me.” On Friday, Millicent is dusty, stiff and droopy. {name} visits and asks, gently, “What do you miss most?”',
  'That night, {name} holds a big curly shell up to Millicent. Hush-hush, it whispers, just like the waves. Millicent closes her eyes and counts, and the list keeps growing: four, her rock pool; five, the seagulls; six, her friends.',
  'On Saturday, Millicent wants to go home. But walking sideways, she keeps missing the path and ending up in a hedge. Grimsby grumbles and huffs, then scoops her into his berry basket and carries her down. {name} leads the way.',
  'And look! At sunset the sand glows pink, the waves shine gold, and her rock pool is crowded with purple anemones, orange starfish, green seaweed and one very surprised blue prawn. The beach was never beige at all.',
  '“I never looked properly,” whispers Millicent. “I was too busy wishing I was somewhere else.” That night she counts what she misses, very slowly. Zero. Not one single thing. Hush-hush, sing the waves.',
  'On Sunday, Grimsby visits with a basket of strawberries, and stays, just this once, to listen to the waves. Millicent snuggles deep into the cool, wet sand. “This is where I fit,” she yawns. Goodnight, little crab. Hush, hush.',
];

export default {
  id: 'millicent-clatterclaw-moves-to-the-meadow',
  title: 'Millicent Clatterclaw Moves to the Meadow (Sideways)',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'counting-days',
  touches: ['counting-along', 'grumpy-heart', 'slow-down'],
  source: { tale: 'The Crab and the Fox', origin: "Aesop's Fables (Townsend no. 177)" },
  blurb:
    'Millicent the crab finds her beach too beige, so she moves to the meadow and redecorates it, until a short-sighted fox mistakes her for a strawberry. A gentle week of counting what she misses, and a sunset surprise when {name} helps her home.',
  lesson:
    'Be happy in the place where you fit; look closely, and it may be lovelier than you thought.',
  artStyle:
    'Soft, sleepy watercolour with coloured-pencil outlines on textured paper, getting duskier through the week: each day page in bright meadow light, each night page in deep blue with a small row of tally marks in the corner counting what Millicent misses (one, two, three... then zero). Early pages paint the beach in deliberately dull sandy beige; the sunset spread bursts into pink sand, gold waves and a jewel-bright rock pool, the big reveal of the book. Daffodown Meadow sits on top of a cliff above Pocketshell Cove, with a lighthouse that has a little star on top and a path of wooden steps down to the sand. Millicent Clatterclaw is a small, bright tomato-red shore crab with tall curious eyestalks, one claw much bigger than the other (she points with it like a paintbrush), and a fan of paint-colour cards tied to her back with string. Old Grimsby Hollowbrush is a skinny, grizzled old fox with a silver muzzle, a squint, a striped woolly jumper with a hole at one elbow, and a wicker berry basket; everything he eats is red. The child wears a yellow raincoat and wellies and carries a big curly cream-and-pink seashell. Gentle and funny: the nip is a tiny pinch, and Grimsby is clearly grumpy, never scary.',
  scenes: [
    'A beige-looking beach; Millicent holding up a paint card that is clearly more fun than the sand, then scuttling sideways up the cliff steps; the child waving from the sand.',
    'Night in Daffodown Meadow, deep blue; Millicent lying wide awake in the grass, one tally mark in the corner; a thought bubble of waves.',
    'Daisies arranged in neat stripes; dizzy rabbits bumping noses; Millicent pointing proudly with her big claw.',
    'Night; Millicent wriggling on scratchy grass; two tally marks; a thought bubble of wet sand.',
    'Millicent marching sideways with determination straight into a water trough, PLOP; a cow peering down with a puzzled face.',
    'Night; Millicent holding her nose at the cow smell; three tally marks; a thought bubble of a sea breeze.',
    'A giant heart made of wild strawberries in the meadow, Millicent sitting proudly in it, as red as any strawberry.',
    'Moonlit; Grimsby squinting and lifting Millicent like a strawberry; NIP; both jumping in surprise, Grimsby holding his nose.',
    'Grimsby grumbling with a little red mark on his nose; next morning Millicent dusty and droopy; the child kneeling beside her.',
    'Night; the child holding the big curly shell to Millicent; little blue wave lines curling out of it; tally marks four, five, six.',
    'Saturday; Grimsby huffing down the cliff steps carrying Millicent in his berry basket; the child leading the way with the shell.',
    'The big sunset reveal: pink sand, gold waves and a glowing rock pool of purple anemones, orange starfish, green seaweed and a surprised blue prawn; Millicent gasping.',
    'Night at the beach; Millicent snug in the wet sand; the tally corner shows a big round zero; waves curling softly.',
    'Sunday dusk; Grimsby sitting on a rock beside his strawberry basket, eyes closed, listening; Millicent tucked into the sand; the child waving goodnight; the lighthouse star glowing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Millicent wants to make a strawberry picture tomorrow. What shape should {name} suggest: a giant heart, or a big round sun?',
      options: [
        {
          icon: '❤️',
          label: 'A giant heart',
          line: '“A heart!” says {name}. And Millicent loves that idea.',
        },
        {
          icon: '☀️',
          label: 'A big round sun',
          line: '“A sun!” says {name}. Millicent tries, but it comes out as a heart.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} bring so the meadow feels a bit like home: a big curly seashell, or a bucket of seawater?',
      options: [
        {
          icon: '🐚',
          label: 'A curly seashell',
          line: '{name} runs to fetch the biggest, curliest seashell on the beach.',
        },
        {
          icon: '🪣',
          label: 'A bucket of seawater',
          line: '{name} carries up a bucket of seawater, with a big shell bobbing in it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
