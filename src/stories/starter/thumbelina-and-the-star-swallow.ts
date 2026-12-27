import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A flower opens. A tiny girl!',
  'Hello, Thumbelina! Hi, {name}!',
  'A toad! Hop, hop. Away!',
  'Float, float. Alone.',
  'Snow! Knock, knock. Come in.',
  'Down in the dark. No stars.',
  'A cold bird. Poor bird.',
  'Warm now! Strong now!',
  'Thank you! Goodbye!',
  'Up, up! Fly!',
  'Star flowers! Wings!',
  'Goodnight, little swallow.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A kind woman plants a magic flower. When it opens up, there is a tiny girl inside! She is as small as a thumb, so her name is Thumbelina.',
  '{name} and Lumi want to play with her. They sprinkle magic star dust on themselves. It makes them shrink until they are tiny too!',
  'One night, a big toad hops in the window while Thumbelina is asleep. He picks up her tiny bed and takes her to his pond! “You can stay here with my son!” he says.',
  'Thumbelina doesn’t want to stay. She is on a lily pad. Some kind fish bite the stem, so it floats away down the river. {name} and Lumi follow her.',
  'Now they are far from home, and winter comes. It’s snowing, and they are so cold! They knock on a little door. It’s a field mouse. “Come in, little ones! Get warm!”',
  'A mole lives next door, deep under the ground. “Stay down here with me forever,” he says. But it’s always dark down there. Thumbelina would miss the stars.',
  'In the mole’s tunnel, Thumbelina finds a bird called a swallow. He is cold, and his wing is hurt. “Poor bird,” she says. She puts a blanket of hay on him.',
  'They take care of the swallow all winter long. They keep him warm and bring him food. When spring comes, his wing is all better!',
  '“You helped me. Now I will help you,” says the swallow. “I know a garden full of star flowers. Come with me!” Thumbelina hugs the mouse and says goodbye.',
  'They climb up on the swallow’s back. Up, up, up they fly, over the clouds and into the stars!',
  'In the garden, there are lots of tiny people, just like Thumbelina! They live in the flowers. They give her a pair of shiny wings.',
  'Now Thumbelina can fly! Every night, she flies home to see the kind woman, and the swallow sings to them. Goodnight, Thumbelina.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In a little cottage under the stars, a kind woman plants a moon tulip. It opens with a soft glow, and inside sits a girl no bigger than a thumb. Her name is Thumbelina.',
  '{name} and Lumi sprinkle a pinch of star dust and shrink as tiny as acorns. Thumbelina sleeps in a walnut-shell bed, and she sings them songs.',
  'One night, while Thumbelina is sleeping, a big toad hops through the window. He carries her walnut bed away to his pond. “You can stay with my son!” he croaks.',
  'Thumbelina wakes up on a lily pad, far from home. Kind fish nibble the stem, and the lily pad floats away down the river. {name} and Lumi follow her footprints.',
  'Then autumn comes, and then winter. Snow falls like tiny stars. Cold and shivering, they knock on a field mouse’s door. “Come in, little ones! Get warm!”',
  'The field mouse’s neighbor, the mole, has a velvet coat and a deep, dark house. “Stay down here with me forever,” he says. But no stars ever shine down there.',
  'In the mole’s tunnel, Thumbelina finds a swallow lying very still, with a cold, hurt wing. “Oh, poor bird,” she whispers, and she covers it with a blanket of hay.',
  'All winter long, they keep the swallow warm and bring it seeds and drops of water. By spring, the swallow is strong and ready to fly again.',
  '“Come with me to where the star flowers grow,” says the swallow. Thumbelina hugs the field mouse and thanks her. Even the mole waves goodbye.',
  'Thumbelina, {name} and Lumi climb onto the swallow’s back. Up, up they fly, over the clouds and right into the twinkling stars.',
  'In a garden of glowing star flowers live tiny flower people, just like Thumbelina. They welcome her home and give her a pair of shining wings.',
  'Now Thumbelina flies home to visit her mother every night, and the swallow sings a soft goodnight song from the window. Goodnight, Thumbelina.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In a little cottage under the stars, a kind woman wishes for a child and plants a moon tulip. It opens with a soft silver glow, and inside sits a girl no bigger than a thumb. Her name is Thumbelina.',
  '{name} and Lumi sprinkle a pinch of star dust and shrink as tiny as acorns, so they can visit. Thumbelina sleeps in a walnut-shell bed under a rose-petal blanket, and she sings them songs.',
  'One night, while Thumbelina is sleeping, a big lumpy toad hops through the open window. He carries her walnut bed away to his muddy pond. “You can stay here with my son!” he croaks.',
  'Thumbelina wakes up on a lily pad in the middle of the pond, far from home, and cries. Kind fish nibble through the stem, and the lily pad floats away down the river. {name} and Lumi follow her tiny footprints.',
  'Then autumn comes, and then winter. Snow falls like tiny stars. Cold and shivering, the friends knock on a field mouse’s door. “Oh, come in, little ones!” she says. “Come in and get warm!”',
  'The field mouse’s neighbor, the mole, has a fine velvet coat and a deep, dark house. “Stay down here with me forever,” he says. But no stars ever shine down there, and Thumbelina misses the sky.',
  'In the mole’s long tunnel, Thumbelina finds a swallow lying very still, with a cold, hurt wing. “Oh, poor bird,” she whispers. She tucks it under a blanket of hay and listens. Its heart is still beating!',
  'All winter long, the friends keep the swallow warm and bring it seeds and drops of water. Slowly, slowly it gets better. By spring, the swallow is strong and ready to fly again.',
  '“Come with me to where the star flowers grow,” says the swallow. Thumbelina hugs the field mouse and thanks her for her kindness. Even the grumpy mole waves goodbye.',
  'Thumbelina, {name} and Lumi climb onto the swallow’s soft back and hold on tight. Up, up they fly, over the hills and the clouds, and right into the twinkling stars.',
  'In a garden of glowing star flowers live tiny flower people, just as small as Thumbelina. They welcome her like a sister, and they give her a pair of shining, see-through wings.',
  'Now Thumbelina flies home to visit her mother every evening, and the swallow sings a soft goodnight song from the windowsill. Goodnight, Thumbelina. Goodnight, little swallow.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In a little cottage under the stars, a kind woman wishes for a child of her own and plants a moon tulip. It opens with a soft silver glow, and inside sits a girl no bigger than a thumb. Her name is Thumbelina.',
  '{name} and Lumi sprinkle a pinch of star dust and shrink as tiny as acorns, so they can come and visit. Thumbelina sleeps in a polished walnut-shell bed under a rose-petal blanket, and she sings them sweet songs.',
  'One night, while Thumbelina is sleeping, a big lumpy toad hops through the open window. He carries her walnut bed away to his muddy pond. “You can stay here with my son!” he croaks. “Koax, koax!”',
  'Thumbelina wakes up on a lily pad in the middle of the pond, far from home, and cries. Kind little fish nibble through the stem, and the lily pad floats away down the river. {name} and Lumi follow her tiny footprints.',
  'Then autumn comes, and then winter. Snow falls like tiny stars. Cold and shivering, the friends knock on a field mouse’s door in the stubble field. “Oh, come in, little ones!” she says. “Come in and get warm!”',
  'The field mouse’s neighbor, the mole, has a fine velvet coat and a deep, dark house. “Stay down here with me forever,” he says. But no stars ever shine down there, and Thumbelina misses the sky terribly.',
  'In the mole’s long tunnel, Thumbelina finds a swallow lying very still, with a cold, hurt wing. “Oh, poor bird,” she whispers. She tucks it under a blanket of hay and listens closely. Its heart is still beating!',
  'All winter long, the friends keep the swallow warm and bring it seeds and drops of water. Slowly, slowly it gets better. By spring, the swallow is strong and ready to fly up into the sky again.',
  '“Come with me to where the star flowers grow,” says the swallow. Thumbelina hugs the field mouse and thanks her for all her kindness. Even the grumpy mole waves a velvet paw goodbye.',
  'Thumbelina, {name} and Lumi climb onto the swallow’s soft back and hold on tight. Up, up they fly, over the hills, over the clouds, and right into the twinkling stars.',
  'In a garden of glowing star flowers live tiny flower people, just as small as Thumbelina. They welcome her like a long-lost sister, and they give her a pair of shining, see-through wings of her own.',
  'Now Thumbelina flies home to visit her mother every evening, and the swallow sings a soft goodnight song from the windowsill. Goodnight, Thumbelina. Goodnight, little swallow. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In a little cottage under the stars, a kind woman wishes with all her heart for a child of her own, and plants a moon tulip. It opens with a soft silver glow, and inside sits a girl no bigger than a thumb. Her name is Thumbelina.',
  '{name} and Lumi sprinkle a pinch of star dust and shrink as tiny as acorns, so they can come and visit. Thumbelina sleeps in a polished walnut-shell bed under a rose-petal blanket, and she sings them sweet songs in a voice like a tiny bell.',
  'One night, while Thumbelina is sleeping, a big lumpy toad hops through the open window. He carries her walnut bed away to his muddy pond. “You can stay here with my son! He needs a friend!” he croaks. “Koax, koax!”',
  'Thumbelina wakes up on a lily pad in the middle of the pond, far from home, and cries. Kind little fish who heard her nibble through the stem, and the lily pad floats away down the river. {name} and Lumi follow her tiny footprints along the bank.',
  'Then autumn comes, and then winter. Snow falls like tiny stars, and each flake is as big as a blanket to them. Cold and shivering, the friends knock on a field mouse’s door in the stubble field. “Oh, come in, little ones!” she says. “Come in and get warm!”',
  'The field mouse’s neighbor, the mole, has a fine velvet coat and a deep, dark house. “Stay down here with me forever,” he says. But no stars ever shine down there, and Thumbelina misses the sky so much it aches.',
  'In the mole’s long tunnel, Thumbelina finds a swallow lying very still, with a cold, hurt wing. “Oh, poor bird,” she whispers. She tucks it under a blanket of hay and lays her ear against its feathers. Its heart is still beating!',
  'All winter long, the friends keep the swallow warm and bring it seeds and drops of water in an acorn cup. Slowly, slowly it gets better. By spring, the swallow is strong and ready to fly up into the sky again.',
  '“Come with me to where the star flowers grow,” says the swallow. Thumbelina hugs the field mouse and thanks her for all her kindness through the long winter. Even the grumpy mole waves a velvet paw goodbye.',
  'Thumbelina, {name} and Lumi climb onto the swallow’s soft back and hold on tight to its feathers. Up, up they fly, over the hills, over the clouds, and right into the twinkling stars.',
  'In a garden of glowing star flowers live tiny flower people, just as small as Thumbelina, each one asleep in a blossom. They welcome her like a long-lost sister, and they give her a pair of shining, see-through wings of her own.',
  'Now Thumbelina flies home to visit her mother every evening, and the swallow sings a soft goodnight song from the windowsill. Goodnight, Thumbelina. Goodnight, little swallow. Goodnight, {name}.',
];

export default {
  id: 'thumbelina-and-the-star-swallow',
  title: 'Thumbelina and the Star Swallow',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'Thumbelina', origin: 'Hans Christian Andersen, Denmark, 1835' },
  blurb:
    'A girl no bigger than a thumb is carried far from home. {name} and Lumi shrink as tiny as acorns to help her, and caring for a hurt swallow leads them all to the stars.',
  lesson: 'Kindness to someone small and hurt can carry you farther than you ever dreamed.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: a cottage under a starry indigo sky, a glowing silver moon tulip, a tiny girl in a petal dress sleeping in a walnut-shell bed, a lily pond and river, falling snowflakes as big as blankets, a cozy field-mouse burrow, a velvety mole, a blue swallow with a hurt wing under a hay blanket, a moonlit garden of glowing star flowers with tiny flower people, calm and cozy. Lumi is a small orange fox with a softly glowing tail. The child and Lumi are acorn-sized.',
  scenes: [
    'A moon tulip opening in a cottage window; tiny Thumbelina inside, glowing.',
    'The child and Lumi shrinking with star dust; Thumbelina singing in her walnut bed.',
    'A big toad carrying the walnut bed out the window toward a pond.',
    'Thumbelina floating down the river on a lily pad; the child and Lumi following.',
    'Snowflakes as big as blankets; a field mouse welcoming them in.',
    'The velvet-coated mole in his dark house; Thumbelina gazing up longingly.',
    'Thumbelina tucking hay over a swallow with a hurt wing in a tunnel.',
    'The friends feeding the swallow from an acorn cup; spring light.',
    'Thumbelina hugging the field mouse goodbye; the mole waving.',
    'Everyone riding the swallow up through the clouds into the stars.',
    'A glowing star-flower garden; flower people giving Thumbelina wings.',
    'Thumbelina at her mother’s window; the swallow singing goodnight.',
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
      ask: 'What bedtime gift should {name} give Thumbelina: a dandelion-fluff pillow, or a tiny star nightlight?',
      options: [
        {
          icon: '🌼',
          label: 'Fluff pillow',
          line: '{name} gives her a dandelion-fluff pillow. Thumbelina falls fast asleep…',
        },
        {
          icon: '⭐',
          label: 'Star nightlight',
          line: '{name} gives her a tiny star nightlight. Thumbelina falls fast asleep…',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help the hurt swallow: bring warm flower tea, or sing it a soft song?',
      options: [
        {
          icon: '🍵',
          label: 'Warm tea',
          line: '{name} brings warm flower tea in an acorn cup. The swallow opens one eye.',
        },
        {
          icon: '🎶',
          label: 'Soft song',
          line: '{name} sings a soft song. The swallow opens one eye and listens.',
        },
      ],
    },
  ],
} satisfies StarterStory;
