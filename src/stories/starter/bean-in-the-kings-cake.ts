import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Three Kings Day!',
  'Presents in shoes!',
  'A big ring cake.',
  'Cut! A bean!',
  'Cut, cut! Crumbs!',
  'No little king!',
  'Oh, Lucía.',
  '{name} sees a bump.',
  'In the crown! Found!',
  'Hooray! A queen!',
  'Grandpa’s bean.',
  'Crumbly Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Lucía in Spain. Today is Three Kings Day!',
  'People say that three kings come in the night. They leave presents by the kids’ shoes. Look! There are presents by Lucía’s shoes!',
  'Then they have a big cake. There’s a tiny toy king hiding in it! If you find him, you get to wear a gold paper crown.',
  'There’s a bean in the cake too. Grandpa gets a slice, and he finds the bean! “Oh no!” he laughs. “If you find the bean, you have to buy the next cake!”',
  'They cut more slices. They look and look. Where is the tiny king?',
  'Now the whole cake is cut up. But nobody has found him!',
  '“He has to be here somewhere,” says Lucía.',
  '{name} looks at the paper crown. It’s folded up in the cake box. There’s a little bump in it!',
  'Lucía opens the crown. The tiny king falls out! He wasn’t in the cake. He was in the crown all along!',
  'Lucía found him, so she wears the gold crown. Hooray for the queen of the day!',
  'And Grandpa will buy the cake next year!',
  'Lumi rolls in the crumbs. Now Lumi has a crown made of cake!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Spain, January 6 is the Day of the Three Kings! The night before, there’s a parade, and the kings throw candy to the crowd.',
  'In the morning, Lucía runs to the window. The Three Kings have left presents by everyone’s shoes!',
  'Then comes the roscón de reyes, a big ring cake with candied fruit like jewels. Hidden inside is a tiny king, and whoever finds it wears the paper crown!',
  'There’s a dried bean in the cake, too. Grandpa cuts the first slice. Crunch! He finds it. “Oh no,” he laughs. “The bean means I buy next year’s cake!”',
  'Everyone cuts a slice, then another, smaller and smaller. Crumbs fly everywhere! But no little king!',
  'Soon the whole cake is in tiny pieces. And still, nobody has found the little king.',
  '“Somebody has to find it,” says Lucía, peering at the crumbs. “Where did it go?”',
  'Then {name} notices something small. In the cake box, the gold paper crown is folded up, and it has a little bump in it.',
  'Lucía unfolds the crown. Out drops the tiny king! The baker wrapped it in the crown by mistake.',
  'So Lucía wears the gold crown. “Hooray for the queen of the day!” everyone cheers.',
  'And Grandpa, who found the bean, promises to buy next year’s cake, with a big smile.',
  'Then Lumi rolls in all the crumbs and wears a crown of cake on that furry head. Everyone laughs!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Spain, January 6 is the Day of the Three Kings, Melchor, Gaspar and Baltasar! The night before, there’s a big parade, and the kings throw candy to the cheering crowd.',
  'In the morning, Lucía runs to the window in her pajamas. The Three Kings have left presents by everyone’s shoes!',
  'Then comes the roscón de reyes, a big ring-shaped cake topped with candied fruit that shines like jewels. Hidden inside is a tiny king, and whoever finds it gets to wear the paper crown!',
  'Grandpa cuts the first slice. Crunch! He finds a dried bean. “Oh no,” he laughs. “Whoever finds the bean has to buy next year’s cake!”',
  'Everyone cuts a slice, then another, smaller and smaller. Crumbs and cream fly everywhere! But no little king!',
  'Soon the whole cake is in tiny pieces all over the table. And still, nobody has found the little king.',
  '“Somebody has to find it,” says Lucía, peering at every crumb. “Where did it go?”',
  'Then {name} notices something small. In the empty cake box, the gold paper crown is folded flat, and it has a little lump in the middle.',
  'Lucía unfolds the crown. Out drops the tiny king! The baker must have wrapped it up in the crown by mistake.',
  'So Lucía wears the shiny gold crown. “Hooray for the queen of the day!” everyone cheers, clapping their sticky hands.',
  'And Grandpa, who found the bean, promises to buy next year’s cake, with a twinkle in his eye.',
  'Then Lumi rolls happily in all the crumbs and ends up with a crown of cake on that furry head. Everyone laughs!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Spain, January 6 is the Day of the Three Kings, Melchor, Gaspar and Baltasar, the wise men from the old story who followed a star! The night before, there’s a big parade, and the kings throw candy to the cheering crowd.',
  'In the morning, Lucía runs to the window in her pajamas. The Three Kings have left presents by everyone’s shoes, and the carrots left for their camels are gone!',
  'Then comes the roscón de reyes, a big ring-shaped cake topped with candied fruit that shines like jewels on a crown. Hidden inside is a tiny king, and whoever finds it gets to wear the paper crown!',
  'Grandpa cuts the first slice. Crunch! He finds a dried bean. “Oh no,” he laughs. “In our family, whoever finds the bean has to buy next year’s cake!”',
  'Everyone cuts a slice, then another, smaller and smaller and smaller. Crumbs and cream fly everywhere! But no little king!',
  'Soon the whole cake is in tiny pieces all over the table, the chairs and the floor. And still, nobody has found the little king.',
  '“Somebody has to find it,” says Lucía, peering at every single crumb. “Where did it go?”',
  'Then {name} notices something small. In the empty cake box, the gold paper crown is folded flat, and it has a little lump right in the middle.',
  'Lucía unfolds the crown very carefully. Out drops the tiny king! The baker must have wrapped it up in the crown by mistake.',
  'So Lucía wears the shiny gold crown. “Hooray for the queen of the day!” everyone cheers, clapping their sticky hands.',
  'And Grandpa, who found the bean, promises to buy next year’s cake, with a twinkle in his eye. “That bean finds me every year,” he says.',
  'Then Lumi rolls happily in all the crumbs and ends up with a crown of cake and candied cherries on that furry head. Everyone laughs!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Spain, January 6 is the Day of the Three Kings, Melchor, Gaspar and Baltasar, the wise men from the old story who followed a star! The night before, there’s a big parade with camels and floats, and the kings throw candy to the cheering crowd.',
  'In the morning, Lucía runs to the window in her pajamas. The Three Kings have left presents by everyone’s shoes, and the carrots left for their camels have been nibbled away!',
  'Then comes the roscón de reyes, a big ring-shaped cake topped with candied fruit that shines like the jewels on a crown. Hidden inside is a tiny king, and whoever finds it gets to wear the gold paper crown!',
  'Grandpa cuts the first slice. Crunch! He finds a dried bean. “Oh no,” he laughs. “In our family, whoever finds the bean has to buy next year’s cake!”',
  'Everyone cuts a slice, then another, smaller and smaller and smaller. Crumbs and whipped cream fly everywhere! Lucía’s little brother even checks under the plates. But no little king!',
  'Soon the whole cake is in tiny pieces all over the table, the chairs and the floor. And still, nobody has found the little king.',
  '“Somebody has to find it,” says Lucía, peering at every single crumb with a magnifying glass. “Where could it have gone?”',
  'Then {name} notices something small. In the empty cake box, the gold paper crown is folded flat, and it has a little lump right in the middle.',
  'Lucía unfolds the crown very carefully. Out drops the tiny king! The baker must have wrapped it up in the crown by mistake when packing the box.',
  'So Lucía wears the shiny gold crown. “Hooray for the queen of the day!” everyone cheers, clapping their sticky, creamy hands.',
  'And Grandpa, who found the bean, promises to buy next year’s cake, with a twinkle in his eye. “That bean finds me every single year,” he says.',
  'Then Lumi rolls happily in all the crumbs and ends up with a crown of cake and candied cherries on that furry head. Everyone laughs until their tummies hurt!',
];

export default {
  id: 'bean-in-the-kings-cake',
  title: 'The Bean in the Kings’ Cake',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'On Three Kings Day in Spain, Lucía’s family shares a ring cake with a tiny king hidden inside. But they cut the whole cake into crumbs, and nobody can find the little king!',
  lesson: 'Sharing and laughing together makes a celebration special.',
  artStyle:
    'Warm, festive Spanish picture-book art with sunny gouache colors: a family kitchen in Spain on a winter morning with tiled walls, presents beside children’s shoes, a big ring-shaped cake topped with red and green candied fruit and sugar, a gold paper crown and a cake box, a tiny king figurine, a grandfather holding up a dried bean, crumbs and whipped cream everywhere, a parade of three kings with camels outside the window. Joyful, funny and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A parade with the Three Kings throwing candy.',
    'Presents beside the children’s shoes in the morning.',
    'A big ring cake shining with candied fruit.',
    'Grandpa holding up a dried bean, laughing.',
    'Slices getting smaller; crumbs flying.',
    'The whole cake in tiny pieces.',
    'Lucía peering at the crumbs.',
    'A folded gold paper crown with a little bump.',
    'The tiny king dropping out of the crown.',
    'Lucía wearing the gold crown; everyone cheering.',
    'Grandpa promising next year’s cake.',
    'Lumi with a crown of cake crumbs.',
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
      ask: 'What did the Three Kings leave by {name}’s shoes: a shiny kite, or a box of paints?',
      options: [
        {
          icon: '🪁',
          label: 'A shiny kite',
          line: '{name} finds a shiny kite by the shoes, with a long ribbon tail.',
        },
        {
          icon: '🎨',
          label: 'A box of paints',
          line: '{name} finds a box of paints by the shoes, every color of the rainbow.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Where should {name} look for the little king: under the table, or in the sugar bowl?',
      options: [
        {
          icon: '🪑',
          label: 'Under the table',
          line: '{name} crawls under the table. Just crumbs and a lost sock.',
        },
        {
          icon: '🍬',
          label: 'In the sugar bowl',
          line: '{name} peeks in the sugar bowl. Just sugar, sweet and sparkly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
