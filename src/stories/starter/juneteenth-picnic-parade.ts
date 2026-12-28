import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Juneteenth! A party!',
  'Freedom day.',
  'Jada’s wagon. A flag!',
  'Squeak! Squeak!',
  'SQUEAK! Dogs howl!',
  'Story time. Shh!',
  'Oh, Jada.',
  '{name} sees butter.',
  'Rub, rub. Quiet!',
  'Listen, listen.',
  'Picnic! Yum!',
  'Lick, lick, Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Juneteenth, a special day in June! There’s a parade in the street and a big picnic in the park. Jada is going to pull a wagon in the parade.',
  'Long ago, some Black people were not free. That was very wrong. On this day, the last of those people, in Texas, heard the news: they were free! So we celebrate.',
  'Here comes Jada with her wagon! It has a flag and a big red cake in it.',
  'But the wheel on her wagon makes a noise when it turns. Squeak, squeak, squeak!',
  'SQUEAK! It is so loud that the dogs howl and the birds fly away!',
  'Now they are at the park. Everyone sits down. Grandpa stands up to tell the story of Juneteenth. Shh!',
  'Jada still has to pull her cake across the park. “But my wagon will squeak,” she says. “Nobody will hear the story!”',
  '{name} looks around. There is some soft butter on the picnic table. Butter is slippery!',
  'They rub butter on the wheel. Now it is slippery, so it turns without a sound. No more squeak!',
  'It is nice and quiet. Everyone can hear Grandpa’s story about how their family became free.',
  'Then they eat watermelon and red cake. Yum!',
  'Lumi sniffs the wheel. Butter! Lumi licks it all off. Slurp! Uh-oh. Now the wheel will squeak again!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Juneteenth, on June 19! There’s a parade down the street and a big picnic in the park, and everyone is smiling.',
  'Juneteenth celebrates the day, long ago, when the last enslaved people in Texas heard the news that they were free. It’s a happy day to celebrate freedom.',
  'Jada gets to pull a wagon in the parade. It carries the Juneteenth flag, with its bright star, and a big red velvet cake.',
  'Off they go! But the wagon wheel goes squeak, squeak, squeak with every turn.',
  'SQUEAK! SQUEAK! The neighborhood dogs start to howl. The birds fly out of the trees. The band plays louder to cover it up!',
  'At the park, everyone sits down on blankets. Grandpa stands up to tell the Juneteenth story. Shh!',
  '“My squeaky wagon will spoil the story,” whispers Jada.',
  'Then {name} notices something small. On the picnic table, there’s a dish of soft yellow butter for the cornbread.',
  '{name} rubs a little butter on the wagon’s wheel. Jada pulls. No squeak! It’s quiet and smooth.',
  'Everyone listens as Grandpa tells how their family remembers, and how freedom is something to treasure and share.',
  'Then they eat watermelon, barbecue, cornbread and red velvet cake, and drink cold red punch. Yum!',
  'Then Lumi sniffs the wheel and licks off all the butter. Slurp, slurp! Everyone laughs. Now it’s Lumi who squeaks with joy!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Juneteenth, on June 19! There’s a parade down the street and a big family picnic in the park, and everyone is smiling and waving.',
  'Juneteenth celebrates June 19, 1865, the day the last enslaved people in Texas heard the news that they were free. It’s a happy day to celebrate freedom and remember the people who came before us.',
  'Jada gets to pull a wagon at the front of the parade. It carries the Juneteenth flag, with its bright white star, and a big red velvet cake for the picnic.',
  'Off they go! But the wagon’s old wheel goes squeak, squeak, squeak with every single turn.',
  'SQUEAK! SQUEAK! The neighborhood dogs start to howl. The birds fly out of the trees. The marching band plays louder and louder to cover it up!',
  'At the park, everyone sits down on picnic blankets. Grandpa stands up to tell the Juneteenth story, the way his grandpa told it to him. Shh!',
  '“My squeaky wagon will spoil Grandpa’s story,” whispers Jada, holding the handle very still.',
  'Then {name} notices something small. On the picnic table, there’s a dish of soft yellow butter, waiting for the cornbread.',
  '{name} rubs a little butter on the wagon’s wheel. Jada gives it a pull. No squeak! It rolls quiet and smooth.',
  'Everyone listens as Grandpa tells how their family has always remembered this day, and how freedom is something to treasure and share with everyone.',
  'Then they eat watermelon, barbecue, cornbread and red velvet cake, and drink cold red punch. It’s the best picnic of the year!',
  'Then Lumi sniffs the wheel and licks off every bit of butter. Slurp, slurp! Everyone laughs. The wagon doesn’t squeak, but Lumi does, with joy!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Juneteenth, on June 19! There’s a parade down the street with a marching band, and a big family picnic in the park, and everyone is smiling and waving.',
  'Juneteenth celebrates June 19, 1865, the day the last enslaved people in Texas heard the news that they were free. It’s a happy day to celebrate freedom, and to remember the people who came before us.',
  'Jada gets to pull a wagon at the very front of the parade. It carries the Juneteenth flag, red, white and blue with a bright white star, and a big red velvet cake for the picnic.',
  'Off they go! But the wagon’s old wheel goes squeak, squeak, squeak with every single turn, like a grumpy mouse.',
  'SQUEAK! SQUEAK! The neighborhood dogs start to howl along. The birds fly out of the trees. The marching band plays louder and louder to cover it up, but the squeak is louder still!',
  'At the park, everyone sits down on picnic blankets. Grandpa stands up to tell the Juneteenth story, the way his grandpa once told it to him. Everyone goes quiet. Shh!',
  '“My squeaky wagon will spoil Grandpa’s story,” whispers Jada, holding the handle very, very still.',
  'Then {name} notices something small. On the picnic table, there’s a dish of soft yellow butter, waiting for the warm cornbread.',
  '{name} rubs a little butter on the wagon’s wheel, right where it squeaks. Jada gives it a gentle pull. No squeak! It rolls quiet and smooth.',
  'Everyone listens as Grandpa tells how their family has always remembered this day, and how freedom is something to treasure, protect and share with everyone.',
  'Then they eat watermelon, barbecue, cornbread and red velvet cake, and drink cold red punch. Red foods are a Juneteenth tradition, and it’s the best picnic of the year!',
  'Then Lumi sniffs the wheel and licks off every bit of butter. Slurp, slurp! Everyone laughs. The wagon doesn’t squeak anymore, but Lumi does, with joy!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Juneteenth, on June 19! There’s a parade down the street with a marching band and decorated bikes, and a big family picnic in the park, and everyone is smiling and waving.',
  'Juneteenth celebrates June 19, 1865, the day the last enslaved people in Galveston, Texas, finally heard the news that they were free. It’s a happy day to celebrate freedom, and to remember the people who came before us.',
  'Jada gets to pull a wagon at the very front of the parade. It carries the Juneteenth flag, red, white and blue with a bright white star, and a big red velvet cake for the picnic, covered in cream cheese frosting.',
  'Off they go! But the wagon’s old wheel goes squeak, squeak, squeak with every single turn, like a very grumpy mouse.',
  'SQUEAK! SQUEAK! The neighborhood dogs start to howl along. The birds fly out of the trees. The marching band plays louder and louder to cover it up, but somehow the squeak is louder still!',
  'At the park, everyone sits down on picnic blankets under the big oak tree. Grandpa stands up to tell the Juneteenth story, the way his grandpa once told it to him. Everyone goes quiet. Shh!',
  '“My squeaky wagon will spoil Grandpa’s story,” whispers Jada, holding the handle very, very still and not even breathing.',
  'Then {name} notices something small. On the picnic table, there’s a dish of soft yellow butter, waiting for the warm cornbread. Grandma always says a little butter fixes everything.',
  '{name} rubs a little butter on the wagon’s wheel, right where it squeaks. Jada gives it a gentle pull. No squeak! It rolls quiet and smooth across the grass.',
  'Everyone listens as Grandpa tells how their family has always remembered this day, and how freedom is something to treasure, protect and share with everyone, everywhere.',
  'Then they eat watermelon, barbecue, cornbread and red velvet cake, and drink cold red punch. Red foods are a Juneteenth tradition, and this is the best picnic of the whole year!',
  'Then Lumi sniffs the wheel and licks off every last bit of butter. Slurp, slurp! Everyone laughs. The wagon doesn’t squeak anymore, but Lumi does, with joy!',
];

export default {
  id: 'juneteenth-picnic-parade',
  title: 'The Juneteenth Picnic Parade',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'On Juneteenth, Jada pulls a wagon at the front of the parade, carrying the flag and a big red velvet cake. But the wagon squeaks so loudly that the dogs start to howl!',
  lesson: 'Freedom is something to remember, treasure and share.',
  artStyle:
    'Bright, warm American picture-book art with sunny gouache colors: a neighborhood street on a summer day with a marching band and decorated bikes, a girl pulling a red wagon carrying a red, white and blue Juneteenth flag with a white star and a big red velvet cake, a park with picnic blankets under a big oak tree, tables of watermelon, barbecue, cornbread and red punch, a grandfather telling a story to a quiet family. Joyful, proud and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A Juneteenth parade and a park picnic on a sunny day.',
    'A family remembering together; a flag with a white star.',
    'Jada pulling a wagon with the flag and a red velvet cake.',
    'The wagon wheel squeaking.',
    'Dogs howling and birds flying off; the band playing louder.',
    'Grandpa standing up to tell the story; everyone on blankets.',
    'Jada holding the wagon handle very still.',
    'A dish of butter on the picnic table.',
    'Rubbing butter on the wagon wheel.',
    'Everyone listening quietly to Grandpa.',
    'Watermelon, cornbread, red cake and red punch.',
    'Lumi licking the buttery wheel.',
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
      ask: 'How should {name} decorate the wagon: with red streamers, or with paper stars?',
      options: [
        {
          icon: '🎀',
          label: 'Red streamers',
          line: '{name} ties red streamers to the wagon. They flutter in the breeze.',
        },
        {
          icon: '⭐',
          label: 'Paper stars',
          line: '{name} sticks paper stars all over the wagon. They sparkle in the sun.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Jada: carry the wagon, or wrap the wheel in a napkin?',
      options: [
        {
          icon: '💪',
          label: 'Carry it',
          line: '{name} tries to lift the wagon. Oof! The cake is much too heavy.',
        },
        {
          icon: '🧻',
          label: 'Wrap the wheel',
          line: '{name} wraps a napkin round the wheel. Squeak! It still squeaks.',
        },
      ],
    },
  ],
} satisfies StarterStory;
