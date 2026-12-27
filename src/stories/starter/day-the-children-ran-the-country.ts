import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Kids’ day!',
  'Elif is the boss!',
  'Rule: umbrellas!',
  'Umbrellas everywhere!',
  'Friends from far away!',
  'Clouds…',
  'Rain! Oh no!',
  '{name} sees umbrellas.',
  'Umbrellas up!',
  'Dance, dance!',
  'A rainbow!',
  'Snore! Nap rule!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Children’s Day in Turkey! For this one day, kids are in charge instead of grown-ups.',
  'Elif is the mayor of the town, just for today! She gets to make the rules. {name} and Lumi help her.',
  'Elif makes her first rule. “Today, everyone must carry an umbrella, because umbrellas are pretty!”',
  'It isn’t raining, but everyone does it. Even the baker has an umbrella! Lumi makes a rule too: nap time after lunch.',
  'Children from all over the world come to the town. They are going to put on a big dance show outside.',
  'Everyone is ready for the show. Then big gray clouds roll in. Oh no!',
  'Pitter, patter. Rain! The dancers will get all wet. “We can’t do the show now,” says Elif sadly.',
  '{name} looks at the crowd. Everyone still has an umbrella, because of Elif’s rule!',
  '“Umbrellas up!” They all hold their umbrellas close together, over the stage. It’s a rainbow roof! Now the rain can’t get in.',
  'The dancers stay dry! They dance and dance under the umbrellas. Then everyone dances with them.',
  'The rain stops, and the sun comes out. Look up! There is a real rainbow in the sky!',
  'Now it’s time for Lumi’s nap rule. Look who is asleep on a bench. It’s the real mayor!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s April 23, Children’s Day in Turkey! It’s the one day of the year when children are in charge.',
  'Elif has been chosen as mayor of her town, just for today! She gets a big chair and a red sash. {name} and Lumi are her helpers.',
  'Elif writes her first rule: “Today, everyone must carry a colorful umbrella. Because umbrellas are pretty!”',
  'The grown-ups laugh, but they do it. The police officer, the baker and the bus driver all carry umbrellas! Lumi adds a rule: nap time after lunch.',
  'In the afternoon, children from all over the world arrive in the square to show their dances. Hooray!',
  'Everyone is ready for the big show. But then big, dark clouds roll across the sky.',
  'Pitter, patter! Rain! “The dancers will get soaked,” says Elif sadly. “The show is ruined!”',
  'Then {name} notices something. Everyone in the crowd is holding a colorful umbrella, because of Elif’s rule!',
  '“Umbrellas up, all together!” calls Elif. The crowd holds them over the stage like a big rainbow roof!',
  'The dancers dance under the umbrellas. Then everyone joins hands in a long line and dances together.',
  'The rain stops, and a real rainbow appears over the square. Elif’s last rule: “Everyone is friends!”',
  'And Lumi’s nap rule? Look! The real mayor has fallen asleep on a bench! Happy Children’s Day, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s April 23, Children’s Day in Turkey! It’s the one day of the year when children take charge. In the capital city, children even sit in the grown-ups’ seats in parliament!',
  'Elif has been chosen to be the mayor of her town, just for today! She gets the mayor’s big leather chair and a red sash. {name} and Lumi are her very important helpers.',
  'Elif thinks hard, then writes her very first rule: “Today, everyone in town must carry a colorful umbrella. Because umbrellas are pretty!”',
  'The grown-ups laugh, but they do it anyway. The police officer, the baker and the bus driver all carry bright umbrellas! Lumi adds one more rule: nap time for everyone after lunch.',
  'In the afternoon, children from all over the world arrive in the town square to show their country’s dances, in swirly skirts, bright hats and jingly costumes. Hooray!',
  'The stage is ready. The music is ready. The crowd is ready. But then big, dark clouds roll across the sky, and the wind begins to blow.',
  'Pitter, patter, pitter, patter! Rain! “The dancers will get soaked,” says Elif, her sash drooping. “The whole show is ruined!”',
  'Then {name} notices something small. All around the square, every single person in the crowd is holding a colorful umbrella, because of Elif’s very first rule!',
  '“Umbrellas up, everybody, all together!” calls Elif. The crowd gathers round and holds their umbrellas high over the stage, like a giant rainbow roof!',
  'The dancers dance under the umbrellas, one country after another. Then Elif’s class shows everyone a Turkish line dance, and soon the whole square is dancing, holding little fingers in a long, wiggly line.',
  'The rain stops, the sun peeks out and a real rainbow appears over the square. Elif signs her very last rule of the day: “Everyone is friends!”',
  'And Lumi’s nap rule? Look over there! The real mayor has fallen fast asleep on a bench, under a polka-dot umbrella! Happy Children’s Day, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s April 23, National Sovereignty and Children’s Day in Turkey! It’s the one day of the year when children take charge. In the capital city, Ankara, children even sit in the grown-ups’ seats in parliament and make speeches!',
  'Elif has been chosen to be the mayor of her town, just for today! She gets the mayor’s big leather chair, a shiny desk and a red sash. {name} and Lumi are her very important helpers, with badges.',
  'Elif thinks very hard, chewing her pencil, then writes her very first rule: “Today, everyone in town must carry a colorful umbrella. Because umbrellas are pretty!”',
  'The grown-ups laugh, but they do it anyway. The police officer, the baker selling sesame bread rings and the bus driver all carry bright umbrellas! Lumi adds one more rule: nap time for everyone after lunch.',
  'In the afternoon, children from all over the world arrive in the town square to show the dances of their countries, in swirly skirts, beaded collars, bright hats and jingly costumes. Hooray!',
  'The stage is ready. The music is ready. The crowd is ready, sipping tea from little tulip-shaped glasses. But then big, dark clouds roll across the sky, and the flags begin to flap in the wind.',
  'Pitter, patter, pitter, patter! Rain! “The dancers will get soaked,” says Elif, her red sash drooping. “The whole show is ruined, and it’s my first day as mayor!”',
  'Then {name} notices something small. All around the square, every single person in the crowd is holding a colorful umbrella, folded up, because of Elif’s very first rule!',
  '“Umbrellas up, everybody, all together!” calls Elif through the microphone. The crowd squeezes round the stage and holds their umbrellas high over it, like a giant rainbow roof!',
  'The dancers dance under the umbrellas, one country after another. Then Elif’s class shows everyone a Turkish line dance called the halay, and soon the whole square is dancing, holding little fingers in a long, wiggly line.',
  'The rain stops, the sun peeks out, and a real rainbow appears over the square. Elif signs her very last rule of the day with a big flourish: “Everyone is friends!”',
  'And Lumi’s nap rule? Look over there! The real mayor has fallen fast asleep on a park bench, under a polka-dot umbrella, snoring gently. Happy Children’s Day, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s April 23, National Sovereignty and Children’s Day in Turkey! It’s the one day of the year when children take charge, because the country’s founder gave this holiday to its children. In the capital city, Ankara, children even sit in the grown-ups’ seats in parliament and make speeches!',
  'Elif has been chosen to be the mayor of her town, just for today! She gets the mayor’s big leather spinning chair, a shiny desk with a little flag and a red sash. {name} and Lumi are her very important helpers, with badges to prove it.',
  'Elif thinks very hard, chewing the end of her pencil, then writes her very first rule in her best handwriting: “Today, everyone in town must carry a colorful umbrella. Because umbrellas are pretty!”',
  'The grown-ups laugh, but they do it anyway. The police officer, the baker selling sesame bread rings called simit and the bus driver all carry bright umbrellas! Lumi adds one more rule, very seriously: nap time for everyone after lunch.',
  'In the afternoon, children from all over the world arrive in the town square to show the dances of their countries, in swirly skirts, beaded collars, bright hats and jingly costumes. Every year, Turkey invites children from many lands to join the celebration. Hooray!',
  'The stage is ready. The music is ready. The crowd is ready, sipping tea from little tulip-shaped glasses. But then big, dark clouds roll across the sky, and the flags along the square begin to flap and snap in the wind.',
  'Pitter, patter, pitter, patter! Rain! “The dancers will get soaked, and their costumes will be ruined,” says Elif, her red sash drooping. “The whole show is ruined, and it’s my one and only day as mayor!”',
  'Then {name} notices something small. All around the square, every single person in the crowd is holding a colorful umbrella, still folded up, because of Elif’s silly first rule!',
  '“Umbrellas up, everybody, all together!” calls Elif through the microphone. The crowd squeezes round the stage and holds their umbrellas high over it, edge to edge, like a giant rainbow roof!',
  'The dancers dance under the umbrellas, one country after another, while the rain drums on top like music. Then Elif’s class shows everyone a Turkish line dance called the halay, and soon the whole square is dancing, holding little fingers in a long, wiggly line.',
  'The rain stops, the sun peeks out, and a real rainbow appears over the square, right above the umbrella rainbow. Elif signs her very last rule of the day with a big flourish: “Everyone is friends!”',
  'And Lumi’s nap rule? Look over there! The real mayor has fallen fast asleep on a park bench, under a polka-dot umbrella, snoring gently, with a simit in one hand. Happy Children’s Day, {name}!',
];

export default {
  id: 'day-the-children-ran-the-country',
  title: 'The Day the Children Ran the Country',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'On Children’s Day in Turkey, kids take charge! Elif is mayor for the day, and her first rule is a silly one: everyone must carry an umbrella. Then the big dance show meets a big rain cloud.',
  lesson:
    'Children’s ideas matter, and even a silly idea can turn out to be just what everyone needs.',
  artStyle:
    'Bright, bustling Turkish-inspired picture-book art with cheerful color: a town square in Turkey with red flags, a clock tower and tea gardens, a girl mayor in a red sash in a huge leather chair, grown-ups carrying colorful umbrellas, a baker with sesame bread rings, children from around the world in folk costumes on a stage, dark rain clouds, a crowd holding a rainbow roof of umbrellas over the dancers, a long line of people dancing hand in hand, a rainbow over the square, a mayor napping on a bench under a polka-dot umbrella. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Children taking over on Children’s Day in Turkey.',
    'Elif in the mayor’s big chair with a red sash.',
    'Elif writing her first rule about umbrellas.',
    'The police officer, baker and bus driver with umbrellas.',
    'Children from around the world arriving in folk costumes.',
    'Dark clouds rolling over the square.',
    'Rain falling; Elif sad.',
    'The child noticing umbrellas everywhere in the crowd.',
    'The crowd holding a rainbow roof of umbrellas over the stage.',
    'Everyone dancing in a long line under the umbrellas.',
    'A real rainbow over the square.',
    'The real mayor asleep on a bench under an umbrella.',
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
      ask: 'What should {name} do as the mayor’s helper: stamp the papers, or spin the big chair?',
      options: [
        {
          icon: '📮',
          label: 'Stamp the papers',
          line: '{name} stamps the papers. Thump, thump! Very official.',
        },
        {
          icon: '🌀',
          label: 'Spin the chair',
          line: '{name} gives the big chair a spin. Wheee! Very official.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} suggest: move the show into the town hall, or wait for the rain to stop?',
      options: [
        {
          icon: '🏛️',
          label: 'Move indoors',
          line: '{name} runs to look. But the town hall is far too small for everyone.',
        },
        {
          icon: '⏳',
          label: 'Wait for the sun',
          line: '{name} looks up. But the clouds look like they’ll stay all day.',
        },
      ],
    },
  ],
} satisfies StarterStory;
