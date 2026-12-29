import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lotte spins by the well.',
  'Plop! Down, down, down!',
  'A sparkly meadow!',
  '“Take us out!” Bread!',
  '“Shake me!” Apples!',
  'Hello, Mother Holle!',
  'Shake, shake! Snow!',
  '“I miss home.”',
  'A golden gate.',
  'Gold dust! Sparkle!',
  'Cock-a-doodle-doo!',
  'Snow! Wave to {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Lotte sits by an old stone well. She is turning wool into yarn with a stick called a spindle. {name} and Lumi sit with her.',
  'Oops! Lotte drops her spindle, and it falls into the well. Plop! They lean over to look. Then they fall in too! Down, down, down!',
  'But it’s a magic well! They don’t land in water. They land in a soft meadow, high above the clouds, full of sparkly flowers.',
  'They walk along and find an oven. The bread inside is calling! “Take us out! We are baked!” So they pull out all the bread.',
  'Next, an apple tree calls to them. “Shake me! My apples are ripe!” So they shake the tree, and the apples fall down.',
  'Then they come to a little house. Kind Mother Holle lives there. “Will you help me shake my quilts?” she asks. “When the feathers fall out, they turn into snow!”',
  'So every day, they shake the big quilts out the window. Fluff, fluff! The feathers fly out. They fall down to the ground as snow, and children play in it!',
  'Many happy days go by. But Lotte starts to miss her home. “Thank you, Mother Holle,” she says. “I want to go home now.”',
  'Mother Holle takes them to a big golden gate. “You worked so hard, and you were so kind,” she says. “I have a present for you.”',
  'They walk through the gate. Gold dust falls on them like sparkly rain! That is their present. And Mother Holle gives Lotte her spindle back too.',
  'Now they are back home by the well. The rooster sees their gold dust. “Cock-a-doodle-doo! Our golden friends are back!”',
  'When it snows, Lotte and {name} wave at the sky. They know who is up there, shaking her quilts. Hello, Mother Holle!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Lotte sits by an old stone well every day, spinning soft wool on her spindle. {name} and Lumi like to keep her company and tell her stories.',
  'Oops! The spindle slips out of Lotte’s hand and falls into the well. Plop! They all lean over to look, and whoosh, they tumble down, down, down!',
  'They land softly in a meadow high above the clouds, full of glittering flowers, under a sky with stars that shine even in the daytime.',
  'Soon they find an oven full of bread. “Take us out! Take us out! We’re all baked!” call the loaves. So they pull out every loaf with a long paddle.',
  'Then they find an apple tree. “Shake me! Shake me! My apples are ripe!” So they shake the tree, and apples rain down. They stack them in neat piles.',
  'At the end of the path is a little house. Inside lives Mother Holle, with snowy hair and a kind smile. “Will you help me? When you shake my quilts, it snows down below.”',
  'Every day, they shake the big feather quilts out of the window. Fluff, fluff, fluff! Feathers fly, and far below, it snows, and children cheer.',
  'After many happy days, Lotte feels homesick. “Thank you, Mother Holle,” she says. “I love it here, but I miss my home.”',
  'Mother Holle takes their hands and leads them to a big golden gate. “You worked so hard, and you were always kind,” she says.',
  'As they step through the gate, a shower of gold dust falls all over them, sparkling like sunshine! Mother Holle hands Lotte her spindle.',
  'Then they are back by the stone well. The rooster on the fence crows, “Cock-a-doodle-doo! Our golden friends are home to you!”',
  'Now, whenever it snows, Lotte and {name} wave up at the sky. They know Mother Holle is shaking her quilts. Goodnight, Mother Holle.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Lotte sits by an old stone well every day, spinning soft wool on her wooden spindle. {name} and Lumi like to keep her company, swinging their feet and telling her stories while she spins.',
  'Oops! The spindle slips out of Lotte’s hand and falls into the well. Plop! They all lean over the edge to look for it, and whoosh, they tumble down, down, down, through the dark and into the light!',
  'They land softly in a meadow high above the clouds, full of glittering flowers. The sky is pale blue, and in it twinkle stars that shine even in the daytime.',
  'Soon they find an old brick oven full of bread. “Take us out! Take us out! We’re all baked!” call the loaves. So they pull out every warm, crusty loaf with a long wooden paddle.',
  'Then they find an apple tree heavy with red apples. “Shake me! Shake me! My apples are all ripe!” So they shake the tree together, and apples rain down. They stack them in neat, tidy piles.',
  'At the end of the path is a little house with a crooked chimney. Inside lives Mother Holle, with snowy hair and a kind, crinkly smile. “Will you help me?” she asks. “When you shake my quilts, it snows down below.”',
  'Every day, they shake the big feather quilts out of the window as hard as they can. Fluff, fluff, fluff! Feathers fly everywhere, and far, far below, it snows, and children run out to build snowmen.',
  'After many happy days, Lotte starts to feel homesick. “Thank you, Mother Holle,” she says. “I love it here with you. But I miss my home, and my family.”',
  'Mother Holle nods and takes their hands, and she leads them to a big golden gate. “You worked so hard, and you were always kind,” she says. “Now it’s time for a thank-you.”',
  'As they step through the gate, a shower of gold dust falls all over them, sparkling like sunshine on snow! Then Mother Holle hands Lotte her lost spindle.',
  'Suddenly, they are back by the stone well at home. The rooster on the fence flaps his wings and crows, “Cock-a-doodle-doo! Our golden friends are home to you!”',
  'Now, whenever it snows, Lotte and {name} wave up at the sky. They know Mother Holle is shaking her quilts, high above the clouds. Goodnight, Mother Holle.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Lotte sits by an old stone well every day, spinning soft wool on her wooden spindle. {name} and Lumi like to keep her company, swinging their feet and telling her stories while the spindle twirls and twirls.',
  'Oops! The spindle slips out of Lotte’s hand and falls into the well. Plop! They all lean over the edge to look for it, and whoosh, they tumble down, down, down, through the dark and into the light!',
  'They land softly in a meadow high above the clouds, full of glittering flowers that chime when you touch them. The sky is pale blue, and in it twinkle stars that shine even in the daytime.',
  'Soon they find an old brick oven full of bread. “Take us out! Take us out! We’re all baked!” call the loaves. So they pull out every warm, crusty loaf with a long wooden paddle, before any can burn.',
  'Then they find an apple tree heavy with red apples. “Shake me! Shake me! My apples are all ripe!” So they shake the tree together, and apples rain down, bonk, bonk. They stack them in neat, tidy piles.',
  'At the end of the path is a little house with a crooked chimney. Inside lives Mother Holle, with snowy hair and a kind, crinkly smile. “Will you help me?” she asks. “When you shake my quilts, it snows in the world below.”',
  'Every day, they shake the big feather quilts out of the window as hard as they can. Fluff, fluff, fluff! Feathers fly everywhere, and far, far below, it snows, and children run out to build snowmen and catch snowflakes on their tongues.',
  'After many happy days, Lotte starts to feel homesick. “Thank you, Mother Holle,” she says. “I love it here with you. But I miss my home, and my family, and my old stone well.”',
  'Mother Holle nods and takes their hands, and she leads them to a big golden gate. “You worked so hard, and you were always kind and cheerful,” she says. “Now it’s time for a thank-you.”',
  'As they step through the gate, a shower of gold dust falls all over them, sparkling like sunshine on fresh snow! Then Mother Holle hands Lotte her lost spindle and kisses her forehead.',
  'Suddenly, they are back by the stone well at home. The rooster on the fence flaps his wings and crows, “Cock-a-doodle-doo! Our golden friends are home to you!”',
  'Now, whenever it snows, Lotte and {name} wave up at the sky. They know Mother Holle is shaking her quilts, high above the clouds. Goodnight, Mother Holle. Goodnight, snow.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Lotte sits by an old stone well every day, spinning soft wool on her wooden spindle until her fingers are tired. {name} and Lumi like to keep her company, swinging their feet and telling her stories while the spindle twirls and twirls.',
  'Oops! The spindle slips out of Lotte’s hand and falls into the well. Plop! They all lean over the mossy edge to look for it, and whoosh, they tumble down, down, down, through the cool dark and out into the light!',
  'They land softly in a meadow high above the clouds, full of glittering flowers that chime like little bells when you touch them. The sky is pale blue, and in it twinkle stars that shine even in the daytime.',
  'Soon they find an old brick oven full of bread. “Take us out! Take us out! We’re all baked!” call the loaves. So they pull out every warm, crusty loaf with a long wooden paddle, before a single one can burn.',
  'Then they find an apple tree heavy with red apples. “Shake me! Shake me! My apples are all ripe!” So they shake the tree together, and apples rain down, bonk, bonk, bonk. They stack them in neat, tidy piles for later.',
  'At the end of the path is a little house with a crooked chimney. Inside lives Mother Holle, with snowy hair and a kind, crinkly smile. “Will you help me, my dears?” she asks. “When you shake my quilts, it snows in the world below.”',
  'Every day, they shake the big feather quilts out of the window as hard as they can. Fluff, fluff, fluff! Feathers fly everywhere, and far, far below, it snows, and children run out to build snowmen and catch snowflakes on their tongues.',
  'After many happy days, Lotte starts to feel homesick. “Thank you, Mother Holle,” she says. “I love it here with you, truly. But I miss my home, and my family, and even my old stone well.”',
  'Mother Holle nods, because she understands, and she takes their hands and leads them to a big golden gate. “You worked so hard, and you were always kind and cheerful,” she says. “Now it’s time for a thank-you.”',
  'As they step through the gate, a shower of gold dust falls all over them, sparkling like sunshine on fresh snow! Then Mother Holle hands Lotte her lost spindle and gives each of them a kiss on the forehead.',
  'Suddenly, they are back by the stone well at home, glittering from head to toe. The rooster on the fence flaps his wings and crows, “Cock-a-doodle-doo! Our golden friends are home to you!”',
  'Now, whenever it snows, Lotte and {name} wave up at the sky. They know Mother Holle is shaking her quilts, high above the clouds, and that she is waving back. Goodnight, Mother Holle. Goodnight, snow.',
];

export default {
  id: 'mother-holle-and-the-snow-quilts',
  title: 'Mother Holle and the Snow Quilts',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'Mother Holle', origin: 'The Brothers Grimm, Germany, 1812' },
  blurb:
    'Lotte’s spindle falls down the well, and {name}, Lumi and Lotte tumble after it into a meadow above the clouds, where kind Mother Holle shakes her quilts to make it snow.',
  lesson: 'Helping cheerfully, without being asked twice, is its own kind of magic.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: an old mossy stone well, a girl with a wooden spindle, a glittering meadow above the clouds under a pale sky with daytime stars, a talking brick oven full of crusty bread, an apple tree heavy with red apples, a little house with a crooked chimney, a kind old woman with snowy hair shaking huge feather quilts out of the window, feathers turning into snow over a tiny village far below, a golden gate and a shower of gold dust, a proud rooster on a fence, cozy and calm. Lumi is a small orange fox with a softly glowing tail.',
  scenes: [
    'Lotte spinning wool by an old stone well; the child and Lumi swinging their feet beside her.',
    'The spindle falling; everyone tumbling down the well.',
    'Landing in a glittering meadow above the clouds with daytime stars.',
    'A talking brick oven; the friends pulling out loaves with a paddle.',
    'Shaking an apple tree; apples raining down into neat piles.',
    'Mother Holle at the door of her little house with a crooked chimney.',
    'Shaking feather quilts out of the window; snow falling on a village far below.',
    'Lotte looking homesick by the window.',
    'Mother Holle leading them to a big golden gate.',
    'A shower of gold dust falling on everyone; Lotte receiving her spindle.',
    'Back by the well, glittering; the rooster crowing on the fence.',
    'Snow falling; Lotte and the child waving up at the sky.',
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
      ask: 'How should {name} float down the well: holding hands with everyone, or arms out wide like a bird?',
      options: [
        {
          icon: '🤝',
          label: 'Hold hands',
          line: '{name} holds hands with Lotte and Lumi, and they float down together, gentle as feathers.',
        },
        {
          icon: '🕊️',
          label: 'Like a bird',
          line: '{name} spreads both arms out wide like a bird and floats down, gentle as a feather.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} shake the quilts today: great big flaps, or tiny little wiggles?',
      options: [
        {
          icon: '🌨️',
          label: 'Big flaps',
          line: '{name} shakes with great big flaps. Down below, a snowy blizzard! The days fly by.',
        },
        {
          icon: '❄️',
          label: 'Tiny wiggles',
          line: '{name} shakes with tiny wiggles. Down below, a gentle sprinkle of snow. The days fly by.',
        },
      ],
    },
  ],
} satisfies StarterStory;
