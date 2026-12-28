import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Flip-flop, tummy.',
  'PARP! Hide!',
  '“Find one thing you know.”',
  'A drum! Boom-boom.',
  'Boom, boom. Better.',
  'So many faces.',
  'Same boots!',
  'Stomp, stomp!',
  'Shh-shh. Like rain.',
  'A band! Smile.',
  'Next week? Something new.',
  'Dream knows {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Today Dream the bunny goes to her first music class. She feels nervous. Flip-flop goes her tummy! She has two boots named Splish and Splosh. “Be brave, boots,” she whispers.',
  'Everything in the class is new to her. A mole blows into a big, shiny horn. PARP! It’s so loud that Dream hides.',
  '{name} sings a little song to help her. “When something new is coming near, find one thing you know right here.”',
  'So Dream looks for something she knows. There! It’s a little round drum. She has one just like it at home!',
  'Dream plays the drum. Boom, boom. Now she doesn’t feel so nervous. Her tummy flips a little slower.',
  'Then they all sit in a circle. There are so many new faces! Oh no. Flip-flop! There goes her tummy again.',
  'Dream sings the song to her boots. Then she looks for one thing she knows. A goat named Marlo has yellow boots, just like hers!',
  '“My boots have names too,” says Marlo. “They’re Left and Right!” Now Dream has a new friend. Stomp, stomp!',
  'Dream shakes a shaker. Shh-shh. She knows that sound! It sounds like the rain at home.',
  'They all play at the same time. Drums, boots and shakers! What a band! Dream has a big smile.',
  '“Next week we will try something new,” says Miss Oona, the teacher. Dream’s tummy flips. But it’s just a tiny flip.',
  '“That’s okay,” says Dream. “I’ll find one thing I know. And I know YOU, {name}!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Today is Dream the bunny’s very first music class, behind the blue door on Fiddle Street. Flip-flop goes her tummy. Dream whispers to her boots: “Be brave, Splish. Be brave, Splosh.”',
  'Inside, everything is new: a new room, new faces, and a big shiny horn, played by a very small mole, that goes PARP! Dream hides behind {name}.',
  '{name} sings a soft little song: “When something new is coming near, find one thing you know right here.”',
  'Dream peeks out and looks around. There, in the corner, is a little round drum. Just like her biscuit-tin drum at home!',
  'Miss Oona, a tall heron in round glasses, smiles. “Would you like to play it?” Boom, boom. Dream’s tummy flips slower.',
  'Then it’s circle time. Everyone sits on the rug. So many new faces looking at her! Flip-flop, flip-flop.',
  'Dream sings the song to her boots in a tiny whisper. And right next to them she sees it: a little goat called Marlo has yellow boots, just like hers!',
  '“Same boots!” says Marlo. “Mine are called Left and Right.” They stomp their boots together on the wooden floor. Stomp, stomp, stomp!',
  'Then Miss Oona hands Dream a shaker. Shh-shh, shh-shh. It sounds like the rain on her window at home.',
  'Drum, boots, shakers and {name}, all together. What a real band! Dream is smiling the whole time.',
  '“Next week, we’ll try something new,” says Miss Oona. “A triangle.” Dream’s tummy does one tiny flip… and then she smiles.',
  '“I’ll find one thing I know,” says Dream. She holds on tight to {name}. “And the thing I know best is you.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Today is Dream the bunny’s very first music class, behind the blue door on Fiddle Street. Her ears are up. Her paws are cold. Flip-flop goes her tummy. Dream always talks to her boots when she’s nervous. “Be brave, Splish. Be brave, Splosh.”',
  'Inside, everything is new: a new room, new faces, new smells, and a big shiny horn, played by a very small mole, that goes PARP! Dream hides behind {name}. Have you ever had a flip-flop tummy?',
  '{name} kneels down and sings a soft little song: “When something new is coming near, find one thing you know right here.” Can you sing it too?',
  'Dream peeks out and looks around, slowly. There, in the corner, is a little round drum with a red rim. Just like her biscuit-tin drum at home!',
  'Miss Oona, a tall heron in round glasses, smiles. “Would you like to play it?” Boom, boom, boom. Dream knows how to do this. Her tummy flips a little slower.',
  'Then it’s circle time. Everyone sits on the big rug. So many new faces, all looking at her! Flip-flop, flip-flop, goes her tummy, fast again.',
  'Dream sings the song down to her boots in a tiny whisper. And right next to her boots she sees it: a little goat called Marlo is wearing yellow boots with frog faces, just like hers!',
  '“Same boots!” says Marlo, and grins. “Mine are called Left and Right.” They stomp their boots together on the wooden floor, in time with the music. Stomp, stomp, stomp!',
  'Then Miss Oona hands Dream a shaker full of rice. Dream has never shaken one before. Shh-shh, shh-shh. It sounds just like the rain on her window at home.',
  'Drum, boots, shakers and {name}, all together. Boom, stomp, shh, play! It’s a real band, and Dream is playing in it, smiling the whole time.',
  '“Next week, we’ll try something new,” says Miss Oona. “A triangle.” Dream’s tummy does one tiny flip… and then, this time, she smiles.',
  '“That’s okay,” says Dream. “I’ll find one thing I know.” She holds on tight to {name}’s hand. “And the thing I know best of all is you.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Today is Dream the bunny’s very first music class, behind the blue door on Fiddle Street. Her ears are up. Her paws are cold. Flip-flop, flip-flop goes her tummy, like a pancake in a pan. Dream always talks to her boots when she’s nervous. “Be brave, Splish. Be brave, Splosh.”',
  'Inside, everything is new: a new room, new faces, new smells of polish and old wood, and a big shiny horn, played by a very small mole, that goes PARP! Dream hides behind {name}. Have you ever had a flip-flop tummy?',
  '{name} kneels down beside her and sings a soft little song: “When something new is coming near, find one thing you know right here.” Can you sing it too?',
  'Dream peeks out and looks around, slowly, one corner at a time. There, by the window, is a little round drum with a red rim. Just like her biscuit-tin drum at home!',
  'Miss Oona, a tall heron in round glasses, smiles down at her. “Would you like to play it?” Boom, boom, boom. Dream knows exactly how to do this. Her tummy flips a little slower.',
  'Then it’s circle time. Everyone sits on the big stripy rug. So many new faces, all turning to look at her! Flip-flop, flip-flop, goes her tummy, fast again.',
  'Dream sings the song down to her boots in a tiny whisper, and looks. And right next to her boots she sees it: a little goat called Marlo is wearing yellow boots with frog faces on the toes, just like hers!',
  '“Same boots!” says Marlo, and grins a gappy grin. “Mine are called Left and Right.” They stomp their boots together on the wooden floor, right in time with the music. Stomp, stomp, stomp!',
  'Then Miss Oona hands Dream a shaker full of rice. Dream has never shaken one before. She tries it. Shh-shh, shh-shh. It sounds just like the rain on her bedroom window at home.',
  'Drum, boots, shakers and {name}, all together. Boom, stomp, shh, play! It’s a real band, and Dream is playing in it, ears high, smiling the whole time.',
  '“Next week, we’ll try something new,” says Miss Oona, holding up a shiny silver triangle. Ting! Dream’s tummy does one tiny flip… and then, this time, she smiles.',
  '“That’s okay,” says Dream. “I’ll find one thing I know.” She holds on tight to {name}’s hand all the way down Fiddle Street. “And the thing I know best of all is you.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Today is Dream the bunny’s very first music class, behind the blue door on Fiddle Street. Her ears are up. Her paws are cold. Flip-flop, flip-flop goes her tummy, like a pancake in a pan that can’t keep still. Dream always talks to her boots when she’s nervous. “Be brave, Splish. Be brave, Splosh.”',
  'Inside, everything is new: a new room, new faces, new smells of polish and old wood, and a big shiny horn, played by a very small mole, that suddenly goes PARP! Dream hides behind {name}’s legs. Have you ever had a flip-flop tummy?',
  '{name} kneels down beside her and sings a soft little song, the kind you can carry in your pocket: “When something new is coming near, find one thing you know right here.” Can you sing it too?',
  'Dream peeks out and looks around, slowly, one corner at a time. There, by the window, is a little round drum with a red rim and a scuffed top. Just like her biscuit-tin drum at home!',
  'Miss Oona, a tall heron in round glasses and a long green scarf, smiles down at her. “Would you like to play it?” Boom, boom, boom. Dream knows exactly how to do this. Her tummy flips a little slower.',
  'Then it’s circle time. Everyone sits on the big stripy rug, knees touching. So many new faces, all turning to look at the new bunny! Flip-flop, flip-flop, goes her tummy, fast again.',
  'Dream sings the song down to her boots in a tiny whisper, and looks, and looks. And right next to her boots she sees it: a little goat called Marlo is wearing yellow boots with frog faces on the toes, exactly like hers!',
  '“Same boots!” says Marlo, and grins a gappy grin. “Mine are called Left and Right. I was scared too, last week.” They stomp their boots together on the wooden floor, right in time with the music. Stomp, stomp, stomp!',
  'Then Miss Oona hands Dream a shaker full of rice. Dream has never shaken one before, not ever. She tries it, very gently. Shh-shh, shh-shh. It sounds just like the rain on her bedroom window at home.',
  'Drum, boots, shakers and {name}, all together, loud and then soft. Boom, stomp, shh, play! It’s a real band, and Dream is playing in it, ears high, smiling the whole time.',
  '“Next week, we’ll try something new,” says Miss Oona, holding up a shiny silver triangle. Ting! Dream’s tummy does one tiny flip… and then, this time, she smiles. New things are a little less scary now.',
  '“That’s okay,” says Dream. “I’ll find one thing I know.” She holds on tight to {name}’s hand all the way home down Fiddle Street, swinging it. “And the thing I know best of all, every single time, is you.”',
];

export default {
  id: 'when-something-new-happens',
  title: 'When Something New Happens',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'feelings-song',
  touches: ['feelings-strategy'],
  blurb:
    'Dream the bunny’s tummy flips on her first day at music class. {name} teaches her a little song: when something new is near, find one thing you know right here.',
  lesson: 'When something is new, finding one thing you already know helps you feel brave.',
  artStyle:
    'Quiet, cozy watercolor and colored-pencil picture-book art with lots of soft paper texture: a music room with a wooden floor, tall windows, a stripy rug, a shiny brass horn played by a very small mole in a bow tie, a little drum with a red rim, rice shakers, jingle bells and a silver triangle. Warm honey, dusty blue and buttercup yellow. Dream is a small white bunny with long soft ears and yellow rain boots with frog faces on the toes; her flip-flop tummy is shown as a tiny pancake doing somersaults in a little dotted circle. Miss Oona is a tall, kind grey heron in round glasses and a long green scarf. Marlo is a little brown-and-white goat in matching yellow frog boots. Gentle, close-up, tender moments.',
  scenes: [
    'Dream at the blue door on Fiddle Street, ears up, with {name}.',
    'A big shiny horn going PARP; Dream hiding behind {name}’s legs.',
    '{name} kneeling and singing to Dream; a little song floating between them.',
    'A little round drum with a red rim by the window.',
    'Miss Oona the heron watching Dream play the drum.',
    'Circle time on a stripy rug; many friendly new faces.',
    'Dream noticing Marlo’s yellow frog boots, just like hers.',
    'Dream and Marlo stomping their boots together.',
    'Dream shaking a rice shaker; a small picture of rain on her window at home.',
    'The whole class playing as a band.',
    'Miss Oona holding up a silver triangle; Dream smiling.',
    'Dream and {name} walking home hand in hand down Fiddle Street.',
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
      ask: 'How can {name} help Dream feel safe: hold her paw, or give her a hug?',
      options: [
        {
          icon: '🤝',
          label: 'Hold her paw',
          line: '{name} holds Dream’s paw, warm and steady.',
        },
        {
          icon: '🤗',
          label: 'Give a hug',
          line: '{name} gives Dream a hug, warm and steady.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which instrument should {name} play in the band: jingle bells, or wooden sticks?',
      options: [
        {
          icon: '🔔',
          label: 'Jingle bells',
          line: '{name} picks the jingle bells. Jingle, jingle!',
        },
        {
          icon: '🥢',
          label: 'Wooden sticks',
          line: '{name} picks the wooden sticks. Tock, tock!',
        },
      ],
    },
  ],
} satisfies StarterStory;
