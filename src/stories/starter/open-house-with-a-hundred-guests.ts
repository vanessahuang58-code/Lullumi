import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Little lamps glow.',
  'New clothes! Hugs!',
  'Rice parcels. Yum!',
  'Hello, hello!',
  'More friends!',
  'More and more!',
  'All gone!',
  '{name} sniffs smoke.',
  'Crack! Rice!',
  'Happy Eid!',
  'Lamps glow.',
  'Pounce! Empty!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are in Malaysia with Aisyah. Today is a happy holiday called Hari Raya, or Eid. They are at her grandma’s house. She calls her Nenek.',
  'Aisyah hugs Nenek. “I’m sorry for any time I wasn’t kind,” she says. On this day, everyone says sorry and starts fresh.',
  'Today is “open house”! That means anyone can come in and eat. There is a big pile of rice, wrapped up in little leaf boxes.',
  'First the neighbors come to eat. Then the cousins come. The pile of rice gets smaller.',
  'Then more friends come, and more, and more!',
  'Then a whole football team comes, and they are very hungry! The pile gets very small.',
  'Oh no! All the rice boxes are gone. And more people are coming! What will they eat?',
  '{name} sees smoke behind the house. It smells yummy! What is it?',
  'It’s Nenek’s other rice! She was cooking it over a fire all morning, inside sticks of bamboo. Then she forgot about it! Now there is food for everyone.',
  'They open the hot bamboo and share the rice. “Selamat Hari Raya!” they say. That means “Happy Eid!”',
  'When it gets dark, they light little lamps by the path. They glow all evening.',
  'Lumi sees one more rice box by the door. Yum! Lumi grabs it. But it’s empty! It was just there to look pretty!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'After a whole month of Ramadan, it’s Hari Raya, the Eid celebration in Malaysia! Aisyah’s family is at Nenek’s village house.',
  'Everyone wears new clothes. Aisyah hugs Nenek and asks her to forgive any unkind things. Then Nenek gives the children green envelopes.',
  'Today is open house! Anyone can come and eat. There’s a big pile of ketupat, rice cooked in little woven leaf boxes.',
  'The neighbors come first. Then the cousins and aunties. The pile of ketupat gets a little smaller.',
  'Then Uncle Raj and his family come, and Auntie Mei Ling and her twins, and Aisyah’s teacher too!',
  'Then the whole village football team comes in, muddy and hungry. The pile gets smaller and smaller.',
  'Oh no! The last ketupat is gone, and more guests are walking up the path. “Nobody leaves an open house hungry!” says Aisyah.',
  'Then {name} notices something. A curl of smoke and a yummy smell are coming from behind the house!',
  '“The lemang!” says Nenek. She’s been cooking sticky coconut rice in bamboo over the fire all morning, and she forgot!',
  'They crack open the bamboo tubes, and there’s enough for everyone. “Selamat Hari Raya!” That means “Happy Eid!”',
  'In the evening, little oil lamps glow along the path, and the children count their green envelopes.',
  'Then Lumi spots one more ketupat hanging by the door. Pounce! It’s empty! It’s just a decoration! Happy Eid, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'After a whole month of Ramadan, when grown-ups fast from sunrise to sunset, it’s Hari Raya, the Eid celebration in Malaysia! Aisyah’s family has come back to Nenek’s wooden house in the village.',
  'Everyone wears beautiful new clothes. Aisyah takes Nenek’s hand and says, “Maaf zahir dan batin,” which means “Please forgive me for anything I did wrong.” Then Nenek gives the children green money envelopes.',
  'Today is open house, when anyone at all can come and eat! On the table is a big pile of ketupat, rice cooked inside little boxes woven from palm leaves, with spicy rendang beside them.',
  'The neighbors come first. Then the cousins, the aunties and the uncles. Everyone says “Selamat Hari Raya!” and the pile of ketupat gets a little bit smaller.',
  'Then Uncle Raj comes with his whole family, and Auntie Mei Ling with her twins, and Aisyah’s teacher, and the man from the fruit stall. Everyone is welcome!',
  'Then the entire village football team bursts in, muddy and hungry after their game. Crunch, munch! The pile of ketupat gets smaller and smaller and smaller.',
  'Oh no! The very last ketupat is gone, and even more guests are walking up the path. “Nobody should leave an open house hungry!” says Aisyah. “What do we do?”',
  'Then {name} notices something small: a curl of smoke and a delicious smell drifting from behind the house. “What’s that?” asks {name}.',
  '“The lemang!” gasps Nenek. Since sunrise, she has been cooking sticky coconut rice inside long bamboo tubes over the fire, and in all the busyness, she forgot!',
  'They crack open the bamboo tubes, and out comes soft, sweet, sticky rice, enough for everyone and more. Friends from every family eat together, laughing.',
  'In the evening, little oil lamps called pelita flicker along the path. The children sit on the steps, counting their green envelopes and sharing cookies.',
  'Then Lumi spots one more ketupat hanging by the door. Pounce! Lumi bites it… and it’s empty! It’s just a woven decoration! Selamat Hari Raya, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'For a whole month of Ramadan, Aisyah’s mom and dad have fasted from sunrise to sunset. Now the new moon has come, and it’s Hari Raya, the Eid celebration in Malaysia! Aisyah’s family has come back to Nenek’s wooden house in the village, and {name} and Lumi are visiting too.',
  'Everyone wears beautiful new clothes: shiny silk tops and long skirts and matching caps. Aisyah takes Nenek’s hand and says, “Maaf zahir dan batin,” which means “Please forgive me for anything I did wrong.” Then Nenek gives the children little green money envelopes.',
  'Today is open house, when anyone at all, from any family, can come and eat! On the long table is a big pile of ketupat, rice cooked inside little boxes woven from palm leaves, with a pot of spicy beef rendang beside them.',
  'The neighbors come first. Then the cousins, the aunties and the uncles. Everyone shakes hands, says “Selamat Hari Raya!” and fills their plates. The pile of ketupat gets a little bit smaller.',
  'Then Uncle Raj comes with his whole family, and Auntie Mei Ling with her twins, and Aisyah’s teacher, and the man from the fruit stall with his grandma. In Malaysia, everyone is welcome at an open house!',
  'Then the entire village football team bursts in, muddy and very hungry after their big game. Crunch, munch, munch! The pile of ketupat gets smaller and smaller and smaller.',
  'Oh no! The very last ketupat is gone, and even more guests are walking up the path, waving. “Nobody should ever leave an open house hungry!” says Aisyah. “What do we do?”',
  'Then {name} notices something small: a curl of gray smoke and a delicious, sweet, coconutty smell drifting from behind the house. “Nenek,” asks {name}, “what’s that smell?”',
  '“The lemang!” gasps Nenek, clapping her hands. Since sunrise, she has been cooking sticky coconut rice inside long tubes of bamboo over a little fire behind the house, and in all the busyness, she forgot all about it!',
  'They crack open the bamboo tubes, and out slide long rolls of soft, sweet, sticky rice, enough for everyone and more. Friends from every family sit together, eating and laughing.',
  'In the evening, little oil lamps called pelita flicker in a long row beside the path. The children sit on the wooden steps, counting their green envelopes and sharing the last butter cookies.',
  'Then Lumi spots one more ketupat hanging by the front door. Pounce! Lumi takes a big bite… and it’s empty! It’s just a woven decoration! Everyone laughs. Selamat Hari Raya, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'For a whole month of Ramadan, Aisyah’s mom and dad have fasted from sunrise to sunset, eating only before dawn and after dark. Now the new moon has been seen, and it’s Hari Raya, the Eid celebration in Malaysia! Aisyah’s family has come all the way back to Nenek’s wooden house in the village, and {name} and Lumi are visiting too.',
  'Everyone wears beautiful new clothes: shiny silk tops, long skirts and matching caps, all in the same bright green. Aisyah takes Nenek’s hand and says, “Maaf zahir dan batin,” which means “Please forgive me for anything I did wrong.” Nenek forgives her with a hug, then gives the children little green money envelopes.',
  'Today is open house, when anyone at all, from any family, can come and eat! On the long table is a big pile of ketupat, rice cooked inside little diamond-shaped boxes woven from young palm leaves, with a pot of spicy beef rendang and bowls of peanut sauce beside them.',
  'The neighbors come first. Then the cousins, the aunties and the uncles from the city. Everyone shakes hands, says “Selamat Hari Raya!” and fills their plates. The pile of ketupat gets a little bit smaller.',
  'Then Uncle Raj comes with his whole family, and Auntie Mei Ling with her twins, and Aisyah’s teacher, and the man from the fruit stall with his grandma. In Malaysia, people of every background visit each other’s open houses, and everyone is welcome!',
  'Then the entire village football team bursts in, muddy and very hungry after their big game. Crunch, munch, munch, munch! The pile of ketupat gets smaller and smaller and smaller, until there are only three left.',
  'Oh no! The very last ketupat disappears, and even more guests are walking up the path, waving and smiling. “Nobody should ever leave an open house hungry!” says Aisyah, looking at the empty plate. “What do we do?”',
  'Then {name} notices something small: a curl of gray smoke and a delicious, sweet, coconutty smell drifting from behind the house. It’s been there all along, under all the other smells. “Nenek,” asks {name}, “what’s that smell?”',
  '“The lemang!” gasps Nenek, clapping her hands to her cheeks. Since sunrise, she has been cooking sticky rice and coconut milk inside long tubes of bamboo, slowly turning them over a little fire behind the house, and in all the busyness, she forgot all about it!',
  'They crack open the long bamboo tubes, and out slide rolls of soft, sweet, sticky rice, still warm and smelling of smoke and coconut. There’s enough for everyone and more. Friends from every family sit together on mats, eating and laughing.',
  'In the evening, little oil lamps called pelita flicker in a long, golden row beside the path. The children sit on the wooden steps, counting their green envelopes, sharing the last butter cookies and watching the stars come out.',
  'Then Lumi spots one more ketupat hanging by the front door and gets very excited. Pounce! Lumi takes a big bite… and it’s empty! It’s just a woven decoration, like the ones on every door in the village! Everyone laughs. Selamat Hari Raya, {name}!',
];

export default {
  id: 'open-house-with-a-hundred-guests',
  title: 'The Open House With a Hundred Guests',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'It’s Hari Raya, the Eid celebration in Malaysia, and Aisyah’s family is having an open house, where everyone is welcome. More and more guests arrive, until the food runs out!',
  lesson:
    'A welcoming home always finds a way to share, and saying sorry and forgiving makes a fresh start.',
  artStyle:
    'Warm, festive Malaysian-inspired picture-book art with rich batik-like patterns: a wooden village house on stilts with a long veranda, a family in matching bright green new clothes, a long table piled with woven diamond-shaped palm-leaf rice parcels and pots of rendang, a crowd of friendly guests of many backgrounds, a muddy village football team, long bamboo tubes cooking over a small fire with curling smoke, a golden row of little oil lamps along a path at dusk, woven decorations hanging by the door. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Nenek’s wooden village house; the family arriving.',
    'Aisyah holding Nenek’s hand; green money envelopes.',
    'A long table piled with woven rice parcels.',
    'Neighbors and cousins arriving with smiles.',
    'More guests of every background coming in.',
    'The muddy football team bursting in.',
    'The empty plate; more guests coming up the path.',
    'The child sniffing a curl of smoke from behind the house.',
    'Nenek remembering the bamboo tubes cooking over the fire.',
    'Everyone sharing sticky rice on mats.',
    'Little oil lamps along the path at dusk.',
    'Lumi biting an empty woven decoration by the door.',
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
      ask: 'How should {name} help Nenek get ready for the guests: set out the cookies, or hang the woven decorations?',
      options: [
        {
          icon: '🍪',
          label: 'Set out the cookies',
          line: '{name} sets out jars of crunchy cookies. Everything is ready!',
        },
        {
          icon: '🎋',
          label: 'Hang decorations',
          line: '{name} hangs woven palm-leaf decorations by the door. Everything is ready!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} offer the new guests while they think: cold drinks, or cookies?',
      options: [
        {
          icon: '🥤',
          label: 'Cold drinks',
          line: '{name} pours glasses of cold pink rose drink. But everyone is still hungry.',
        },
        {
          icon: '🍪',
          label: 'Cookies',
          line: '{name} passes round the cookie jar. But everyone is still hungry.',
        },
      ],
    },
  ],
} satisfies StarterStory;
