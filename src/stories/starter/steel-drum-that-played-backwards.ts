import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Carnival! Feathers!',
  'Ping! Pong! Steel drums!',
  'Devon’s drum.',
  'Oops! Wrong song!',
  'Dancing backwards!',
  'Everyone backwards!',
  'Oh, Devon.',
  '{name} sees a star.',
  'Turn! Right song!',
  'Dance, dance!',
  'Happy Carnival!',
  'Lumi, still backwards!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are on an island called Trinidad. It’s time for Carnival, a big street party with music, dancing and feathers!',
  'These are steel drums. They are made from big metal cans. They go ping and pong, like rain and bells.',
  'This is Devon. He will play his steel drum in the big parade today.',
  'The parade starts, and Devon starts to play. But the song comes out all wrong! It sounds like it’s going backwards!',
  'The dancers hear the backwards song. So they start to dance backwards too!',
  'Soon the whole parade is going backwards down the street! Beep, beep, beep! Even the truck is backing up.',
  '“My drum is broken,” says Devon. He puts down his sticks. He is sad.',
  '{name} looks at the drum. There is a little star painted on the far side. “The star is always next to me when I play,” says Devon.',
  'The drum isn’t broken. Someone just turned it around! They turn it back, so the star is next to Devon. Ping, pong! Now the song is right!',
  'Now everyone dances forwards again. They wiggle and wave, and the truck rolls on.',
  'Devon plays and plays, and he smiles the whole way. It’s the best Carnival ever!',
  'But Lumi liked dancing backwards. So Lumi keeps on going backwards, tail first, all the way down the street!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Trinidad, an island in the Caribbean, it’s Carnival! There are costumes with feathers and sparkles, and music fills every street.',
  'The steel drum, or steelpan, was invented right here in Trinidad. It’s made from a big metal barrel, and it goes ping, pong, ting, like rain and bells.',
  'Devon is playing his steel drum in the big parade for the very first time. His band rides on a truck, and the dancers follow behind.',
  'The parade starts. Devon taps his drum… but his song comes out all wrong, like it’s playing backwards!',
  'The dancers hear the backwards song, and they start dancing backwards! Wiggle, wiggle, step, step, back!',
  'Soon the whole parade is going backwards down the street, and the truck has to back up too! Beep, beep, beep!',
  '“My drum is broken,” says Devon, putting down his sticks.',
  'Then {name} notices something small. A little painted star is on the far side of the drum. Devon always plays with the star facing him!',
  'Someone turned the drum around on its stand. They turn it back, so the star faces Devon. Ping, pong! The right song!',
  'Now everyone dances forwards, wiggling, waving and twirling their feathers. The truck rolls on.',
  'Devon plays and plays, smiling the whole way. It’s the best Carnival ever!',
  'But Lumi likes dancing backwards, so Lumi keeps going, tail first, all the way down the street. Everyone laughs!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Trinidad, an island in the Caribbean Sea, it’s Carnival! There are costumes with feathers, sparkles and wings, and happy music fills every single street.',
  'The steel drum, or steelpan, was invented right here in Trinidad. It’s made from a big metal barrel, hammered into shape, and it goes ping, pong, ting, like rain and bells.',
  'Devon is playing his steel drum in the big parade for the very first time. His band rides on a big, slow truck, and hundreds of dancers follow behind.',
  'The parade starts. Devon taps his drum with his rubber-tipped sticks… but his song comes out all wrong, as if it’s playing backwards!',
  'The dancers hear the backwards song, and they start dancing backwards! Wiggle, wiggle, step, step, back! Feathers bump into feathers.',
  'Soon the whole parade is going backwards down the street, and the truck has to back up too! Beep, beep, beep! The people watching can’t stop laughing.',
  '“My drum is broken,” says Devon, putting down his sticks. “I spoiled the parade.”',
  'Then {name} notices something small. A little painted star is on the far side of the drum. Devon always plays with the star facing him!',
  'Someone must have turned the drum around on its stand when they loaded the truck. They turn it back, so the star faces Devon. Ping, pong, ting! The right song!',
  'Now everyone dances forwards, wiggling, waving and twirling their bright feathers. The truck rolls on down the street.',
  'Devon plays and plays, smiling the whole way. It’s the best Carnival he’s ever had!',
  'But Lumi likes dancing backwards, so Lumi keeps going, tail first, all the way down the street. Everyone laughs and cheers!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Trinidad, an island in the Caribbean Sea, it’s Carnival! There are costumes with feathers, sparkles and giant wings, and happy music fills every single street from morning till night.',
  'The steel drum, or steelpan, was invented right here in Trinidad. It’s made from a big metal barrel, hammered and tuned so each little bump makes a different note. It goes ping, pong, ting, like rain and bells.',
  'Devon is playing his steel drum in the big parade for the very first time. His steel band rides on a big, slow truck, and hundreds of dancers in costumes follow behind.',
  'The parade starts. Devon taps his drum with his rubber-tipped sticks… but his song comes out all wrong, as if it’s playing backwards! The high notes are low and the low notes are high.',
  'The dancers hear the backwards song, and they start dancing backwards! Wiggle, wiggle, step, step, back! Feathers bump into feathers, and wings tickle noses.',
  'Soon the whole parade is going backwards down the street, and the truck has to back up too! Beep, beep, beep! The people watching from the sidewalk can’t stop laughing.',
  '“My drum is broken,” says Devon, putting down his sticks. “I spoiled the whole parade.”',
  'Then {name} notices something small. A little painted star is on the far side of the drum, facing away. And Devon always plays with the star facing him!',
  'Someone must have turned the drum around on its stand when they loaded the truck, so every note was in the wrong place. They turn it back, so the star faces Devon. Ping, pong, ting! The right song!',
  'Now everyone dances forwards, wiggling, waving and twirling their bright feathers. The truck rolls on down the street, and the music bounces off the houses.',
  'Devon plays and plays, smiling the whole way. It’s the best Carnival he’s ever had, and his band gives him a big cheer.',
  'But Lumi has decided dancing backwards is much more fun, so Lumi keeps going, tail first, all the way down the street. Everyone laughs and cheers!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Trinidad, an island in the Caribbean Sea, it’s Carnival! There are costumes with feathers, sparkles and giant shimmering wings, and happy music fills every single street from early morning till late at night.',
  'The steel drum, or steelpan, was invented right here in Trinidad, about a hundred years ago. It’s made from a big metal barrel, hammered and tuned so each little bump makes a different note. It goes ping, pong, ting, like rain and bells.',
  'Devon is playing his steel drum in the big parade for the very first time. His steel band rides on a big, slow truck with a roof of flags, and hundreds of dancers in costumes follow behind.',
  'The parade starts. Devon taps his drum with his rubber-tipped sticks… but his song comes out all wrong, as if it’s playing backwards! The high notes are low, the low notes are high, and the tune is upside down.',
  'The dancers hear the backwards song, and they start dancing backwards! Wiggle, wiggle, step, step, back! Feathers bump into feathers, and giant wings tickle everybody’s noses.',
  'Soon the whole parade is going backwards down the street, and the truck has to back up too! Beep, beep, beep! The people watching from the sidewalk laugh so hard they have to hold their tummies.',
  '“My drum is broken,” says Devon, putting down his sticks with a sigh. “I spoiled the whole parade.”',
  'Then {name} notices something small. A little painted star is on the far side of the drum, facing away. And Devon always plays with the star facing him, so he knows where every note is!',
  'Someone must have turned the drum around on its stand when they loaded the truck, so every note was in the wrong place. They turn it back, so the star faces Devon. Ping, pong, ting! The right song rings out!',
  'Now everyone dances forwards, wiggling, waving and twirling their bright feathers in the sunshine. The truck rolls on down the street, and the music bounces off the colorful houses.',
  'Devon plays and plays, smiling the whole way. It’s the best Carnival he’s ever had, and his whole band gives him a big cheer and a sweet coconut drink.',
  'But Lumi has decided dancing backwards is much more fun, so Lumi keeps going, tail first, all the way down the street, bumping gently into a giant butterfly costume. Everyone laughs and cheers!',
];

export default {
  id: 'steel-drum-that-played-backwards',
  title: 'The Steel Drum That Played Backwards',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'At Carnival in Trinidad, Devon plays his steel drum in the parade for the first time. But his song comes out backwards, and soon the whole parade is dancing backwards too!',
  lesson: 'When something goes wrong, look closely: the fix might be simple.',
  artStyle:
    'Bright, joyful Caribbean-inspired picture-book art with bold, sunny colors: a Carnival street in Trinidad lined with colorful houses and palm trees, a slow truck carrying a steel band under a roof of flags, shiny silver steel drums on stands, a boy with rubber-tipped sticks, a small painted star on the rim of his drum, hundreds of dancers in costumes with feathers, sequins and giant butterfly wings, laughing crowds on the sidewalk. Joyful, bouncy and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A Carnival street full of feathers and sparkles.',
    'Shiny steel drums on their stands.',
    'Devon on the band truck with his drum and sticks.',
    'Devon playing; the notes coming out jumbled.',
    'Dancers in feathers dancing backwards.',
    'The whole parade and the truck going backwards.',
    'Devon putting down his sticks.',
    'A small painted star on the far side of the drum.',
    'Turning the drum so the star faces Devon.',
    'Dancers twirling forwards down the street.',
    'Devon playing and smiling; the band cheering.',
    'Lumi dancing backwards, tail first.',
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
      ask: 'Which costume should {name} wear in the parade: shimmering butterfly wings, or a hat of bright feathers?',
      options: [
        {
          icon: '🦋',
          label: 'Butterfly wings',
          line: '{name} puts on shimmering butterfly wings that flutter with every step.',
        },
        {
          icon: '🪶',
          label: 'A feather hat',
          line: '{name} puts on a tall hat of bright feathers that bounces with every step.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Devon: play the drum softer, or play it louder?',
      options: [
        {
          icon: '🤫',
          label: 'Softer',
          line: '{name} taps the drum very softly. The song is quiet, but still backwards.',
        },
        {
          icon: '📢',
          label: 'Louder',
          line: '{name} taps the drum loudly. The song is big, but still backwards.',
        },
      ],
    },
  ],
} satisfies StarterStory;
