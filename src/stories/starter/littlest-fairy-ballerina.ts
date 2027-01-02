import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Fern the fairy. Dance!',
  'Twirl! Wobble. Trip!',
  '“I’m scared,” says Fern.',
  'Hum, hum. Perfect!',
  'The moon is up. Ballet!',
  'Music! Twirl, leap…',
  'Oh no. Fern forgets.',
  'Hum, hum, says {name}.',
  'Fern dances again!',
  'The flowers open! Glow!',
  'A flower crown! Thank you!',
  'Hum, hum. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'When the moon is full, the fairies dance the Moonflower Ballet. Their dance makes the moonflowers open. Fern is the littlest fairy. {name} and Luna the star pup come to see her practice.',
  'Fern spins and jumps. She’s good! But when someone looks at her, she gets scared. Her wings shake, and she falls down. Oops!',
  '“What if I forget my dance?” asks Fern. “Everyone will be looking at me! What if the flowers don’t open?”',
  'Then Fern dances alone, and she hums a song. Now she doesn’t fall at all! “What’s that song?” asks {name}. “My grandma sings it to me,” says Fern.',
  'Now it’s the night of the Moonflower Ballet. The moon is up. The fairies will dance on a big leaf in the pond, and fireflies light it up.',
  'The music starts, and all the fairies dance. Fern jumps up high. Then she stops! She forgot what to do next.',
  'Everyone looks at Fern. The flowers don’t open. Fern is so sad that her wings hang down.',
  '{name} remembers the song that helps Fern dance. So {name} starts to hum it, very softly. Luna hums, too. Hmm, hmm, hmm.',
  'Fern hears her grandma’s song. She’s not scared now! She smiles and starts to dance again. She remembers it all!',
  'Now everyone hums the song. And look! The moonflowers are opening, one by one. They glow in the moonlight!',
  'Fern flies to {name}. “Thank you! You helped me remember!” Then the Fairy Queen puts a crown made of flowers on Fern’s head.',
  'Now Fern always hums her grandma’s song before she dances. And everyone hums it with her. Goodnight, Fern. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the Moonflower Garden, the fairies dance the Moonflower Ballet every full moon, to help the moonflowers open. Fern is the littlest fairy, and this will be her very first time. {name} and Luna the star pup come to watch her practice.',
  'Fern practices hard: twirl, leap, flutter. But whenever anyone watches, her wings start to wobble, and she trips over a petal. Oops!',
  '“What if I forget my steps in front of everyone?” Fern worries, hugging her knees. “What if the moonflowers don’t open because of me?”',
  'Then {name} notices something. When Fern practices all alone, she hums a little tune, and she dances perfectly. “What’s that song?” asks {name}. “My grandma’s lullaby,” says Fern.',
  'At last, the night of the ballet comes. The full moon rises. The whole garden gathers, and fireflies light up the big lily-pad stage.',
  'The music begins. The fairies twirl and flutter. Fern leaps into the air… and freezes. She can’t remember what comes next!',
  'The audience whispers. The moonflowers stay tightly closed. Fern’s wings droop, and she looks like she might cry.',
  'Then {name} remembers. {name} starts to hum Grandma’s lullaby, very softly. Luna hums too. Hmm, hmm, hmm.',
  'Fern hears the tune. She closes her eyes, smiles and begins to dance again: twirl, leap, flutter, more beautifully than ever before.',
  'Soon the whole audience is humming along. And one by one, the moonflowers open wide, glowing silver-white in the moonlight.',
  'After the ballet, Fern flies straight to {name}. “Thank you! You helped me remember!” Then the Fairy Queen places a moonflower crown on Fern’s head.',
  'Now, before every ballet, Fern hums her grandma’s lullaby, and everyone in the garden hums with her. Goodnight, little Fern.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the Moonflower Garden, the fairies dance the Moonflower Ballet every full moon, because the moonflowers only open when they dance. Fern is the littlest fairy, and this will be her very first time. {name} and Luna the star pup come to watch her practice.',
  'Fern practices very hard: twirl, leap, flutter, bow. But whenever anyone watches her, her wings start to wobble like jelly, and she trips right over a rose petal. Oops!',
  '“What if I forget my steps in front of everyone?” Fern worries, hugging her knees on a toadstool. “What if the moonflowers don’t open, all because of me?”',
  'Then {name} notices something. When Fern practices all alone, she hums a little tune under her breath, and she dances perfectly. “What’s that song?” asks {name}. “My grandma’s lullaby,” says Fern shyly.',
  'At last, the night of the ballet comes. The full moon rises, big and round. The whole garden gathers, beetles and bunnies and birds, and fireflies light up the big lily-pad stage.',
  'The music begins. The fairies twirl and flutter in their petal tutus. Fern leaps high into the air… and then she freezes. She can’t remember what comes next!',
  'The audience starts to whisper. The moonflowers stay tightly closed. Fern’s wings droop down, and her chin wobbles, and she looks like she might cry.',
  'Then {name} remembers the little tune. {name} starts to hum Grandma’s lullaby, very softly, from the front row. Luna wags her glowing tail and hums too. Hmm, hmm, hmm.',
  'Fern hears the tune. She closes her eyes, takes a breath and smiles. Then she begins to dance again: twirl, leap, flutter, bow, more beautifully than ever before.',
  'Soon the whole audience is humming along, the beetles and the bunnies and the birds. And one by one, the moonflowers open wide, glowing silver-white in the moonlight.',
  'After the ballet, Fern flies straight to {name} and gives a big fairy hug. “Thank you! You helped me remember!” Then the Fairy Queen places a crown of moonflowers on Fern’s head.',
  'Now, before every ballet, Fern hums her grandma’s lullaby, and everyone in the garden hums with her, very softly. Goodnight, little Fern. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the Moonflower Garden, the fairies dance the Moonflower Ballet every full moon, because the moonflowers only open when they dance. Fern is the littlest fairy, and this will be her very first time. {name} and Luna the star pup come to watch her practice every evening.',
  'Fern practices very hard: twirl, leap, flutter, bow. But whenever anyone watches her, her wings start to wobble like jelly, and she trips right over a rose petal. Oops! Again!',
  '“What if I forget my steps in front of everyone?” Fern worries, hugging her knees on top of a toadstool. “What if the moonflowers don’t open, all because of me?”',
  'Then {name} notices something. When Fern practices all alone, she hums a little tune under her breath, and she dances perfectly, every single step. “What’s that song?” asks {name}. “My grandma’s lullaby,” says Fern shyly.',
  'At last, the night of the ballet comes. The full moon rises, big and round and silver. The whole garden gathers, beetles and bunnies and birds, and fireflies light up the big lily-pad stage.',
  'The music begins. The fairies twirl and flutter in their petal tutus. Fern leaps high into the air… and then she freezes in the middle of the stage. She can’t remember what comes next!',
  'The audience starts to whisper. The moonflowers stay tightly closed. Fern’s wings droop down, and her chin wobbles, and she looks like she might cry right there on the stage.',
  'Then {name} remembers the little tune. {name} starts to hum Grandma’s lullaby, very softly, from the front row. Luna wags her glowing tail and hums too. Hmm, hmm, hmm.',
  'Fern hears the tune drifting up to the stage. She closes her eyes, takes a breath and smiles. Then she begins to dance again: twirl, leap, flutter, bow, more beautifully than ever before.',
  'Soon the whole audience is humming along, the beetles and the bunnies and the birds. And one by one, the moonflowers open wide, glowing silver-white in the moonlight.',
  'After the ballet, Fern flies straight to {name} and gives a big fairy hug. “Thank you! You helped me remember!” Then the Fairy Queen places a crown of moonflowers on Fern’s head, and everyone cheers.',
  'Now, before every ballet, Fern hums her grandma’s lullaby, and everyone in the garden hums with her, very softly, under the moon. Goodnight, little Fern. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the Moonflower Garden, the fairies dance the Moonflower Ballet every full moon, because the moonflowers only open when they dance. Fern is the littlest fairy, and this will be her very first time. {name} and Luna the star pup come to watch her practice every evening after supper.',
  'Fern practices very hard: twirl, leap, flutter, bow. But whenever anyone watches her, even a ladybug, her wings start to wobble like jelly, and she trips right over a rose petal. Oops! Again!',
  '“What if I forget my steps in front of everyone?” Fern worries, hugging her knees on top of a spotted toadstool. “What if the moonflowers don’t open, all because of me?”',
  'Then {name} notices something. When Fern practices all alone, she hums a little tune under her breath, and she dances perfectly, every single step. “What’s that song?” asks {name}. “My grandma’s lullaby,” says Fern shyly. “She used to hum it to me.”',
  'At last, the night of the ballet comes. The full moon rises, big and round and silver. The whole garden gathers, beetles and bunnies and birds, and a thousand fireflies light up the big lily-pad stage.',
  'The music begins. The fairies twirl and flutter in their petal tutus, light as dandelion fluff. Fern leaps high into the air… and then she freezes in the middle of the stage. She can’t remember what comes next!',
  'The audience starts to whisper. The moonflowers stay tightly closed. Fern’s wings droop down, and her chin wobbles, and she looks like she might cry right there in front of everyone.',
  'Then {name} remembers the little tune. {name} starts to hum Grandma’s lullaby, very softly, from the front row. Luna wags her glowing tail and hums too, a little off-key. Hmm, hmm, hmm.',
  'Fern hears the tune drifting up to the stage. She closes her eyes, takes a slow breath and smiles. Then she begins to dance again: twirl, leap, flutter, bow, more beautifully than she ever has before.',
  'Soon the whole audience is humming along, the beetles and the bunnies and the birds. And one by one, the moonflowers open wide, glowing silver-white in the moonlight, filling the air with a sweet smell.',
  'After the ballet, Fern flies straight to {name} and gives a big fairy hug. “Thank you! You helped me remember!” Then the Fairy Queen places a crown of moonflowers on Fern’s head, and everyone cheers and claps their paws and wings.',
  'Now, before every ballet, Fern hums her grandma’s lullaby, and everyone in the garden hums with her, very softly, under the moon. Goodnight, little Fern. Goodnight, moonflowers. Goodnight, {name}.',
];

export default {
  id: 'littlest-fairy-ballerina',
  title: 'The Littlest Fairy Ballerina',
  mood: 'bedtime',
  genre: 'sparkle',
  blurb:
    'Fern the fairy is dancing in her very first Moonflower Ballet, but what if she forgets her steps? {name} notices a little secret that helps her remember.',
  lesson:
    'Everyone gets nervous; a friend’s help and something that makes you feel safe can help you be brave.',
  artStyle:
    'Dreamy, sparkly picture-book art in glowing watercolor with a soft galaxy shimmer: a moonlit fairy garden of giant silver-white moonflowers, tiny fairies in petal tutus with dragonfly wings, a big lily-pad stage lit by a thousand fireflies, an audience of beetles, bunnies and birds, spotted toadstools and rose petals, a fairy queen, a crown of moonflowers, soft lilacs, silvers and pinks, calm and magical. Luna is a small grey wolf pup with a glowing gold star on her head and a softly glowing tail.',
  scenes: [
    'Little Fern the fairy practicing; the child and Luna watching in the Moonflower Garden.',
    'Fern’s wings wobbling; Fern tripping over a rose petal.',
    'Fern worrying on a spotted toadstool, hugging her knees.',
    'Fern dancing perfectly alone, humming; the child noticing.',
    'The full moon rising; fireflies lighting the lily-pad stage; the audience gathering.',
    'Fairies twirling; Fern frozen mid-stage.',
    'The audience whispering; closed moonflowers; Fern’s wings drooping.',
    'The child humming softly from the front row; Luna humming too.',
    'Fern dancing beautifully with her eyes closed.',
    'Moonflowers opening wide and glowing; the audience humming.',
    'Fern hugging the child; the Fairy Queen giving her a moonflower crown.',
    'The garden humming softly under the moon; goodnight.',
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
      ask: 'How should {name} help Fern practice: count the steps out loud, or dance right beside her?',
      options: [
        {
          icon: '🔢',
          label: 'Count the steps',
          line: '{name} counts the steps out loud. “One, two, twirl!” It helps, but Fern still looks worried.',
        },
        {
          icon: '🩰',
          label: 'Dance beside her',
          line: '{name} dances right beside Fern. It helps, but Fern still looks worried.',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'What should {name} wear to the Moonflower Ballet: a sparkly tutu, or a crown of daisies?',
      options: [
        {
          icon: '✨',
          label: 'Sparkly tutu',
          line: '{name} sits in the front row in a sparkly tutu. Shh! The ballet is starting.',
        },
        {
          icon: '🌼',
          label: 'Daisy crown',
          line: '{name} sits in the front row in a crown of daisies. Shh! The ballet is starting.',
        },
      ],
    },
  ],
} satisfies StarterStory;
