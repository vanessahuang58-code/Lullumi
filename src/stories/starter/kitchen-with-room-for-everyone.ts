import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Golden wheat! Boom, boom!',
  'A big kitchen.',
  'Roll, roll. A star!',
  'A duck! A dinosaur!',
  'So many people!',
  'Slow, slow.',
  'More, please!',
  '{name} sees helpers.',
  'Everyone rolls!',
  'Dinosaur, please!',
  'Dance, dance!',
  'A fox! Munch!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Simran in India. The wheat is ready to pick, so there’s a big party! It’s called Vaisakhi.',
  'Simran’s family helps in a big kitchen. Anyone can come in and eat for free!',
  'Grandma shows {name} how to make roti. That’s bread that’s flat and round. But {name}’s roti looks like a star!',
  'The next one looks like a duck. The next one looks like a dinosaur!',
  'More and more hungry people come in and sit down. They all need bread!',
  '{name} tries to make each one nice and round. But that takes too long!',
  '“We need lots more!” says Simran.',
  '{name} looks at the people. One man stands up to help! Then a grandma stands up too!',
  'Now everyone helps! They roll and flip and stack. Soon there’s a tall pile of bread!',
  'It doesn’t have to be round. A little boy asks, “Can I have a dinosaur one, please?”',
  'Then they all go outside and dance to a big drum. Boom, boom!',
  'Lumi makes a bread that looks like a fox. Then Lumi eats the ears! Happy Vaisakhi, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Vaisakhi in Punjab, in India! The wheat is golden and ready, and drums go boom, boom for the harvest.',
  'Simran’s family helps at the langar, a big kitchen where anyone can come and eat for free. Everyone sits together on the floor, as equals.',
  'Dadi, Simran’s grandma, shows {name} how to roll a flatbread called a roti. {name} rolls and rolls… and it comes out shaped like a star!',
  'The next one is shaped like a duck. Then a dinosaur! And Lumi leaves floury paw prints everywhere.',
  'More and more hungry people come in and sit down in long rows. They all need rotis!',
  '{name} tries very hard to make each one perfectly round. But it takes so long! The pile is tiny.',
  '“We need hundreds more!” says Simran, looking at the long rows.',
  'Then {name} notices something. A man in one of the rows is rolling up his sleeves, and a grandma is standing up to help!',
  'At a langar, anyone can help! Soon guests are rolling, flipping and stacking. The pile of rotis grows tall!',
  'Everyone eats lentils, rotis and sweet rice pudding. A little boy giggles. “Can I have a dinosaur one, please?”',
  'Then everyone goes outside to dance bhangra to the big drum, jumping and shaking their shoulders!',
  'Last of all, Lumi rolls a roti shaped like a fox, and eats the ears first. Happy Vaisakhi, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Vaisakhi in Punjab, in India! The fields of wheat are golden and ready to harvest, and everywhere the big dhol drums go boom, boom, boom.',
  'Simran’s family is helping at the langar at the gurdwara: a big kitchen where anyone at all can come and eat for free. Everyone covers their hair with a scarf, and everyone sits together on the floor, as equals.',
  'Dadi, Simran’s grandma, shows {name} how to make a flatbread called a roti: roll a little ball of dough, then roll it flat and round. {name} rolls and rolls… and it comes out shaped like a star!',
  'The next one comes out shaped like a duck. The one after that looks like a dinosaur! And Lumi has left floury paw prints all over the table.',
  'Meanwhile, more and more hungry people are coming in and sitting down in long, long rows on the floor. Every one of them will need rotis!',
  '{name} tries very, very hard to make each roti perfectly round. But it takes so long! The pile beside the hot pan is still tiny.',
  '“We need hundreds more,” says Simran, looking at the long rows of people waiting patiently. “How will we ever make enough?”',
  'Then {name} notices something small. In the very first row, a tall man with a blue turban is rolling up his sleeves, and a grandma in a yellow scarf is getting up to help!',
  'At a langar, anyone can help! Soon guests are rolling, flipping and stacking, side by side with the cooks. The pile of rotis grows taller and taller.',
  'Then everyone eats together: warm lentils called dal, soft rotis and sweet rice pudding. A little boy giggles and holds out his plate. “Can I have a dinosaur one, please?”',
  'Afterward, everyone goes out into the sunshine to dance bhangra to the big drum, jumping, kicking and shaking their shoulders, just like farmers celebrating the harvest.',
  'Last of all, Lumi rolls a roti shaped exactly like a fox, with pointy ears, and eats the ears first. Happy Vaisakhi, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Vaisakhi in Punjab, in India, a happy spring festival when the wheat is ready to harvest. The fields shine gold in the sunshine, and everywhere the big dhol drums go boom, boom, boom.',
  'Simran’s family is helping at the langar at the gurdwara, the Sikh place of worship: a big kitchen where anyone at all, from anywhere, can come and eat for free. Everyone covers their hair with a scarf, and everyone sits together on the floor in long rows, as equals.',
  'Dadi, Simran’s grandma, shows {name} how to make a flatbread called a roti: roll a little ball of dough, press it flat, then roll it thin and round. {name} rolls and rolls and rolls… and it comes out shaped like a star!',
  'The next one comes out shaped like a duck. The one after that looks just like a dinosaur, with a long tail! And Lumi has somehow left floury paw prints all over the table, and on Simran’s nose.',
  'Meanwhile, more and more hungry people are coming in and sitting down in long, long rows on the floor: families, farmers, students and travelers. Every one of them will need rotis!',
  '{name} tries very, very hard to make each roti perfectly round, rolling and checking and rolling again. But it takes so long! The pile beside the hot pan is still tiny.',
  '“We need hundreds more,” says Simran, looking at the long rows of people waiting so patiently. “How will we ever make enough in time?”',
  'Then {name} notices something small. In the very first row, a tall man with a blue turban is rolling up his sleeves, and a grandma in a yellow scarf is getting up to help, smiling at them!',
  'At a langar, anyone can help, and helping is part of the joy! Soon guests are rolling, flipping and stacking, side by side with the cooks. The pile of rotis grows taller and taller and taller.',
  'Then everyone eats together, sitting side by side: warm lentils called dal, soft rotis with butter and sweet rice pudding called kheer. A little boy giggles and holds out his plate. “Can I have a dinosaur one, please?”',
  'Afterward, everyone goes out into the sunshine to dance bhangra to the big drum, jumping, kicking and shaking their shoulders, just like farmers have celebrated the harvest for hundreds of years.',
  'Last of all, Lumi carefully rolls a roti shaped exactly like a fox, with two pointy ears and a bushy tail, and then eats the ears first. Everyone laughs. Happy Vaisakhi, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Vaisakhi in Punjab, in the north of India, a happy spring festival when the wheat is ready to harvest. The fields shine gold in the sunshine, families wear their brightest clothes, and everywhere the big dhol drums go boom, boom, boom.',
  'Simran’s family is helping at the langar at the gurdwara, the Sikh place of worship. A langar is a big kitchen where anyone at all, from anywhere, can come and eat for free. Everyone covers their hair with a scarf, and everyone sits together on the floor in long rows, so nobody is higher or lower than anyone else.',
  'Dadi, Simran’s grandma, shows {name} how to make a flatbread called a roti: roll a little ball of dough between your hands, press it flat, then roll it thin and round with a little rolling pin. {name} rolls and rolls and rolls… and it comes out shaped like a star!',
  'The next one comes out shaped like a duck. The one after that looks just like a dinosaur, with a long tail and spikes! And Lumi has somehow left floury paw prints all over the table, all over the rolling pins and right on the end of Simran’s nose.',
  'Meanwhile, more and more hungry people are coming in and sitting down in long, long rows on the floor: families, farmers, students, travelers and people who just need a meal. Every single one of them will need rotis!',
  '{name} tries very, very hard to make each roti perfectly round, rolling and checking and rolling it again. But it takes so long! The pile of rotis beside the hot iron pan is still tiny.',
  '“We need hundreds more,” says Simran, looking at the long rows of people waiting so patiently. “How will we ever make enough in time?”',
  'Then {name} notices something small. In the very first row, a tall man with a blue turban is rolling up his sleeves, and a grandma in a yellow scarf is getting up to help, smiling at them as if this were the most normal thing in the world.',
  'At a langar, anyone can help, and helping is part of the joy! Soon guests are rolling, flipping and stacking, side by side with the cooks, chatting as they work. The pile of rotis grows taller and taller and taller, until Simran has to stand on tiptoe to add one more.',
  'Then everyone eats together, sitting side by side: warm lentils called dal, soft rotis with a little butter, and sweet rice pudding called kheer. Volunteers walk along the rows with buckets, offering more. A little boy giggles and holds out his plate. “Can I have a dinosaur one, please?”',
  'Afterward, everyone goes out into the sunshine to dance bhangra to the big drum, jumping, kicking, waving their arms and shaking their shoulders, the way farmers in Punjab have celebrated the harvest for hundreds of years.',
  'Last of all, Lumi carefully rolls a roti shaped exactly like a fox, with two pointy ears and a big bushy tail, admires it for a long time and then eats the ears first. Everyone laughs. Happy Vaisakhi, {name}!',
];

export default {
  id: 'kitchen-with-room-for-everyone',
  title: 'The Kitchen With Room for Everyone',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'For Vaisakhi, the harvest festival in Punjab, Simran’s family helps in a big free kitchen where anyone can eat. {name} is making the flatbreads. But they keep coming out as stars, ducks and dinosaurs!',
  lesson: 'Everyone is equal at the table, and many helping hands make big jobs easy.',
  artStyle:
    'Warm, sunny Punjabi-inspired picture-book art with golden light: fields of golden wheat and big barrel dhol drums, a bright, busy community kitchen with a huge iron pan, children in headscarves rolling dough at a long table dusted with flour, flatbreads in funny shapes like stars, ducks and dinosaurs, long rows of people of all ages sitting together on the floor, a tall man in a blue turban and a grandma in a yellow scarf rolling up their sleeves to help, bhangra dancers jumping in the sunshine. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Golden wheat fields and dhol drums for Vaisakhi.',
    'Simran’s family in the big community kitchen.',
    'Dadi teaching the child to roll a roti; a star-shaped roti.',
    'Duck and dinosaur rotis; floury paw prints.',
    'Long rows of people sitting on the floor, waiting.',
    'The child carefully rolling; a tiny pile of rotis.',
    'Simran looking at the long rows, worried.',
    'A guest in a blue turban rolling up his sleeves.',
    'Guests and cooks rolling together; a tall pile of rotis.',
    'Everyone eating in rows; a boy asking for a dinosaur roti.',
    'Bhangra dancing in the sunshine.',
    'Lumi eating the ears off a fox-shaped roti.',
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
      ask: 'Which scarf should {name} wear in the kitchen: a bright orange one, or a sky-blue one?',
      options: [
        {
          icon: '🧡',
          label: 'Bright orange',
          line: '{name} ties on a bright orange scarf. Ready to cook!',
        },
        {
          icon: '💙',
          label: 'Sky blue',
          line: '{name} ties on a sky-blue scarf. Ready to cook!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to make rotis faster: roll really fast, or make them extra big?',
      options: [
        {
          icon: '⚡',
          label: 'Roll really fast',
          line: '{name} rolls as fast as lightning. Whoops, a squiggle! The pile is still tiny.',
        },
        {
          icon: '🫓',
          label: 'Extra big ones',
          line: '{name} rolls one as big as a pillow. It won’t fit in the pan! The pile is still tiny.',
        },
      ],
    },
  ],
} satisfies StarterStory;
