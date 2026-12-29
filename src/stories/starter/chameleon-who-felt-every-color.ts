import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, Coco! Hi, {name}!',
  'Yellow! Happy!',
  'Pop! White!',
  'Green! Grr!',
  'Flash, flash!',
  'Stripes! Spots!',
  'Hide, Coco!',
  'One at a time.',
  'Soft colors.',
  'Disco Coco!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream go to a birthday party. They meet a little lizard named Coco.',
  'Coco is a chameleon. When he has a feeling, he changes color! Now he is happy, so he turns yellow!',
  'BANG! A balloon pops. Coco is scared, so he turns white!',
  'The birthday girl opens a big present. Coco wants it too! He feels jealous, so he turns green!',
  'Now Coco has lots of feelings, one after another. He flashes every color!',
  'Then he feels everything at the same time! Now he has stripes and spots and squares!',
  'Everyone looks at him. Coco feels shy. He hides under the table.',
  '{name} goes under the table too. “All your colors are okay,” says {name}. “Let’s name your feelings, one at a time.”',
  '“Happy. Scared. Jealous,” says Coco. Each time he names one, he feels better. Now he is soft green.',
  'The music starts. Coco flashes all his colors on purpose. Now he’s the party light, and everyone dances!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny go to a birthday party. There they meet Coco, a little chameleon.',
  'Coco changes color with his feelings. When he sees the balloons, he’s so happy that he turns sunny yellow!',
  'Then a balloon goes BANG! Coco gets such a fright that he turns white as a cloud.',
  'The birthday girl opens a shiny present. Coco wishes it was his. He turns jealous green, then sorry pink!',
  'Excited, worried, silly, shy! Coco feels so many things that he flashes every color, like a traffic light.',
  'Then he feels everything all at once. Coco turns stripy and spotty and checkered, all over!',
  'Everyone stares at him. Coco feels embarrassed, turns bright red and hides under the table.',
  '{name} crawls under too. “All your colors are okay,” says {name}. “Let’s name the feelings one at a time.”',
  '“Happy. Nervous. Jealous. Sorry.” With each name, Coco breathes slower, until he’s a soft, calm green.',
  'Then the music starts. Coco flashes all his colors on purpose, and he becomes the party’s disco light!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny go to a birthday party in the garden. There’s cake and balloons, and a little chameleon named Coco hiding behind a flowerpot.',
  'Coco changes color with his feelings. When he sees all the balloons bobbing about, he’s so happy that he turns sunny yellow, from his nose to his curly tail!',
  'Then a balloon floats onto a rose bush and goes BANG! Coco gets such a fright that he turns as white as a cloud. His eyes spin in different directions.',
  'The birthday girl opens a big shiny present: a red scooter. Coco wishes it were his, and he turns jealous green. Then he feels bad about it, and turns sorry pink.',
  'Excited, worried, silly, shy, hungry, happy! Coco feels so many things so fast that he flashes every color, blink-blink-blink, like a very confused traffic light.',
  'Then he feels everything at once. Coco turns stripy and spotty and checkered and zigzagged, all at the same time. He looks like a crazy patchwork quilt!',
  'All the guests stop and stare. Coco feels so embarrassed that he turns tomato red, then dives under the table, behind the tablecloth.',
  '{name} crawls under the table too. “All your colors are okay,” says {name} softly. “They’re just feelings. Let’s say their names, one at a time.”',
  '“Happy,” says Coco, and a yellow patch glows. “Scared. Jealous. Sorry. Embarrassed.” With each name, he breathes slower, until he’s a soft, calm, leafy green.',
  'Then the music starts for the dance. Coco climbs onto the table and flashes all his colors on purpose, swirling and blinking. He’s the best disco light the party has ever had!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny go to a birthday party in a sunny garden. There’s a huge cake, bunches of balloons and fairy lights in the trees. And behind a flowerpot hides a little chameleon named Coco.',
  'Coco changes color with his feelings, like a mood ring with legs. When he sees all the balloons bobbing about, he’s so happy that he turns sunny yellow, from the tip of his nose to the end of his curly tail!',
  'Then a balloon floats onto a prickly rose bush and goes BANG! Coco gets such a fright that he turns as white as a cloud. His googly eyes spin round in two different directions.',
  'The birthday girl opens a big, shiny present. It’s a red scooter with sparkly handles. Coco wishes it were his, and he turns jealous green. Then he feels bad for being jealous, and turns sorry pink.',
  'Excited, worried, silly, shy, hungry, happy! Coco feels so many things so quickly that he starts flashing every color, blink-blink-blink, like a very confused traffic light.',
  'And then he feels everything all at once. Coco turns stripy and spotty and checkered and zigzagged, all at the same time. He looks like a crazy patchwork quilt that’s been through the washing machine!',
  'All the party guests stop and stare at him. Coco feels so embarrassed that he turns tomato red, right to his toes, then dives under the table and hides behind the tablecloth.',
  '{name} crawls under the table too, and sits beside him. “All your colors are okay,” says {name} softly. “They’re just feelings, and everyone has them. Let’s say their names, one at a time.”',
  '“Happy,” says Coco, and a yellow patch glows on his back. “Scared. Jealous. Sorry. Embarrassed.” With each name, he breathes a little slower, until he’s a soft, calm, leafy green all over.',
  'Then the music starts for the dance. Coco climbs right up onto the table and flashes all his colors on purpose, swirling, blinking and twinkling in time to the beat. He’s the best disco light the party has ever had!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny go to a birthday party in a sunny garden. There’s a huge three-layer cake, bunches of balloons and fairy lights strung through the trees. And behind a flowerpot, trying very hard not to be noticed, hides a little chameleon named Coco.',
  'Coco changes color with his feelings, like a mood ring with legs. When he sees all the balloons bobbing about in the breeze, he’s so happy that he turns sunny yellow, from the tip of his nose to the very end of his curly tail!',
  'Then a balloon drifts onto a prickly rose bush and goes BANG! Coco gets such a fright that he turns as white as a cloud, all in one blink. His googly eyes spin round and round in two completely different directions.',
  'The birthday girl opens a big, shiny present. It’s a red scooter with sparkly handles and streamers. Coco wishes it were his, and he turns jealous green. Then he feels bad for being jealous on somebody’s birthday, and turns sorry pink.',
  'Excited, worried, silly, shy, hungry, happy! Coco feels so many things so quickly that he starts flashing every color, blink-blink-blink, like a very confused traffic light that can’t decide whether you should stop or go.',
  'And then he feels everything all at once. Coco turns stripy and spotty and checkered and zigzagged and polka-dotted, all at the same time. He looks like a crazy patchwork quilt that has been through the washing machine twice!',
  'All the party guests stop chatting and stare at him. Coco feels so embarrassed that he turns tomato red, right down to his toes, then dives under the table and hides behind the long tablecloth, hoping everyone will forget about him.',
  '{name} crawls under the table too, and sits down beside him in the quiet. “All your colors are okay,” says {name} softly. “They’re just feelings, and everybody has them. Maybe they’re too loud because they’re all talking at once. Let’s say their names, one at a time.”',
  '“Happy,” says Coco, and a yellow patch glows warmly on his back. “Scared. Jealous. Sorry. Embarrassed.” With each name, he breathes a little slower, and each color settles down, until he’s a soft, calm, leafy green all over.',
  'Then the music starts for the dance. Coco climbs right up onto the table and flashes all his colors on purpose, swirling, blinking and twinkling perfectly in time to the beat. Everybody cheers. He’s the best disco light the party has ever had!',
];

export default {
  id: 'chameleon-who-felt-every-color',
  title: 'The Chameleon Who Felt Every Color',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Coco the chameleon changes color with every feeling. At a birthday party he feels so much, so fast, that he turns stripy, spotty and checkered all at once!',
  lesson: 'All feelings are okay, and naming them one at a time helps big feelings calm down.',
  artStyle:
    'Vivid, joyful picture-book art in saturated gouache and colored pencil with bold patterns: a sunny garden birthday party with a three-layer cake, bunches of balloons and fairy lights, a small round-eyed chameleon who changes color (sunny yellow, cloud white, jealous green, sorry pink, tomato red) and at the climax becomes stripes, spots, checks and zigzags all at once like a patchwork quilt, hiding under a long tablecloth, then flashing rainbow colors as a disco light on a party table. Rich greens and every rainbow color. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Bright, warm and clear.',
  scenes: [
    'A garden birthday party with cake, balloons and fairy lights; the child, Lumi the orange fox and Dream the white bunny spotting a little chameleon behind a flowerpot.',
    'Coco the chameleon turning sunny yellow with happiness at the balloons.',
    'A balloon popping on a rose bush; Coco turned cloud white, eyes spinning.',
    'A birthday girl unwrapping a red scooter; Coco turning green, then pink.',
    'Coco flashing many colors quickly, like a confused traffic light.',
    'Coco covered in stripes, spots, checks and zigzags all at once; guests staring.',
    'Coco, tomato red, diving under the long tablecloth.',
    'The child sitting with Coco under the table in the soft light, talking gently.',
    'Coco naming feelings as colored patches glow and settle into calm leafy green.',
    'Coco on the table flashing rainbow colors as a disco light; everyone dancing.',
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
      ask: 'How should {name} help Coco after the BANG: give him a gentle pat, or a balloon to hold?',
      options: [
        {
          icon: '🤲',
          label: 'A gentle pat',
          line: '{name} gives Coco a gentle pat. Slowly, a little yellow comes back into his cheeks.',
        },
        {
          icon: '🎈',
          label: 'A balloon',
          line: '{name} ties a balloon to Coco’s tail. He turns the very same color as the balloon!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} bring under the table for Coco: a slice of cake, or a quiet song?',
      options: [
        {
          icon: '🍰',
          label: 'A slice of cake',
          line: '{name} brings a slice of cake. Coco peeks out from behind the tablecloth.',
        },
        {
          icon: '🎵',
          label: 'A quiet song',
          line: '{name} hums a quiet song. Coco peeks out from behind the tablecloth.',
        },
      ],
    },
  ],
} satisfies StarterStory;
