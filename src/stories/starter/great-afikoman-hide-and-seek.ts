import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A special dinner!',
  'Flat bread. Crunch!',
  'Why is tonight different?',
  'Hide the matzah!',
  'Seek, seek!',
  'Grandpa forgot!',
  'No dessert yet!',
  '{name} hears crunch!',
  'Under the pillow!',
  'Sing, sing!',
  'Yawn. Cozy.',
  'Lumi’s hiding place: yum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Passover! Maya’s family has a special dinner.',
  'There’s flat bread called matzah. Crunch, crunch!',
  'Maya asks, “Why is this night different?”',
  'Grandpa hides a piece of matzah. Eyes closed!',
  'Time to seek! Under the table? No!',
  '“I hid it so well, I forgot!” laughs Grandpa.',
  'Nobody can have dessert till it’s found!',
  '{name} hears a crunch when Grandpa leans back!',
  'It’s under Grandpa’s pillow! Everyone laughs!',
  'Everyone gets a piece and a prize. They sing!',
  'The candles burn low. Everyone is cozy.',
  'Lumi hides a piece too. In Lumi’s tummy!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Passover, in the spring! Maya’s family gathers for the seder, a special dinner that tells the old story of how people became free.',
  'On the table is matzah, a flat, crunchy bread. “When they left in a hurry, there was no time for the bread to rise,” says Maya.',
  'Maya is the youngest, so she asks the special questions. “Why is this night different from all other nights?”',
  'Then Grandpa breaks a matzah and wraps the big half in a napkin. “The afikoman!” he says, and hides it while the children close their eyes.',
  'After dinner, it’s time to seek! They look under the table, behind the books and inside the piano. No afikoman!',
  'Lumi digs in a plant pot. The cousins check the closets. “Where did you hide it, Grandpa?” Grandpa laughs. “I hid it so well that I forgot!”',
  'Uh-oh. The dinner can’t end until the afikoman is found and eaten. And nobody can have dessert!',
  'Then {name} notices something. Tonight, Grandpa is leaning back on a big fluffy pillow. And every time he leans back… crunch!',
  'The afikoman is under Grandpa’s pillow! He’s been sitting on it all along! Now it’s in lots of little pieces.',
  'That means enough for everyone! Every child gets a piece and a prize. Then they all sing a happy song.',
  'The candles burn low, and everyone eats sweet coconut cookies. The children are cozy and sleepy.',
  'Then Lumi hides one last piece in the best hiding place of all: Lumi’s tummy! Crunch! Happy Passover, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Passover, in the springtime! Maya’s whole family gathers round the table for the seder, a special dinner that tells the old story of how the Jewish people left Egypt and became free.',
  'On the seder plate are special foods: bitter herbs, sweet apple-and-nut charoset, green parsley and salt water. And there’s matzah, a flat, crunchy bread. “When the people left in a hurry, there was no time for the bread to rise,” Maya explains.',
  'Maya is the youngest, so she gets to ask the Four Questions. She’s been practicing all week! “Why is this night different from all other nights?” she asks, and everyone smiles.',
  'Then Grandpa breaks the middle matzah in two and wraps the bigger half in a napkin. “This is the afikoman,” he says. “Close your eyes!” And he hides it somewhere in the house.',
  'After dinner, it’s time to seek! Whoever finds the afikoman wins a prize. They look under the table, behind the books, inside the piano bench and in the umbrella stand. No afikoman!',
  'Lumi digs in a plant pot. The cousins check every closet. “Where did you hide it, Grandpa?” Grandpa scratches his head and laughs. “I hid it so well that I forgot where!”',
  'Uh-oh. The seder can’t end until everyone eats a piece of the afikoman. And that means nobody can have dessert!',
  'Then {name} notices something small. Tonight, everyone leans back on pillows, like free people relaxing. And every time Grandpa leans back on his big fluffy pillow… crunch!',
  'They lift the pillow, and there’s the afikoman! Grandpa has been sitting on it the whole time! Now it’s broken into lots of little pieces.',
  '“Well,” laughs Grandpa, “that means there’s a piece for everyone!” Every child gets a prize. Then they all sing “Dayenu,” a happy song with a big, bouncy chorus.',
  'The candles burn low. Everyone eats sweet coconut cookies and grape juice, and the children curl up, cozy and sleepy.',
  'Then Lumi hides one last piece of afikoman in the best hiding place of all: Lumi’s tummy! Crunch, crunch! Happy Passover, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Passover, in the springtime! Maya’s whole family gathers round the long table for the seder, a special dinner that tells the old story of how the Jewish people left Egypt, where they had been slaves, and became free.',
  'On the seder plate are special foods that help tell the story: bitter herbs for the hard times, sweet apple-and-nut charoset, green parsley and salty water. And there’s matzah, a flat, crunchy bread. “When the people left in a hurry, there was no time for their bread to rise,” Maya explains.',
  'Maya is the youngest, so she gets to ask the Four Questions. She’s been practicing all week, and her voice wobbles just a little. “Why is this night different from all other nights?” she asks, and everyone smiles proudly.',
  'Then Grandpa breaks the middle matzah in two and wraps the bigger half in a white napkin. “This is the afikoman,” he says with a twinkle. “Close your eyes, everyone!” And off he goes to hide it somewhere in the house.',
  'After dinner, it’s time to seek! Whoever finds the afikoman wins a prize. They look under the table, behind the books, inside the piano bench and in the umbrella stand by the door. No afikoman anywhere!',
  'Lumi digs in a plant pot. The cousins check every closet and every coat pocket. “Where did you hide it, Grandpa?” they beg. Grandpa scratches his head and laughs. “I hid it so well that I forgot where!”',
  'Uh-oh. The seder can’t end until everyone eats a little piece of the afikoman. And that means nobody can have dessert, not even the coconut cookies!',
  'Then {name} notices something small. Tonight, everyone leans back on pillows to eat, like free people relaxing. And every time Grandpa leans back on his big fluffy pillow… crunch!',
  'They lift Grandpa’s pillow, and there’s the afikoman, still wrapped in its napkin! Grandpa has been sitting on it the whole time! Now it’s broken into lots and lots of little pieces.',
  '“Well,” laughs Grandpa, wiping his eyes, “that means there’s a piece for everyone!” Every child gets a prize. Then they all sing “Dayenu,” a happy song with a big, bouncy chorus that gets louder and louder.',
  'The candles burn low. Everyone eats sweet coconut cookies and drinks grape juice, and the children curl up on the sofa, cozy and sleepy, listening to the grown-ups talk.',
  'Then Lumi hides one last piece of afikoman in the very best hiding place of all: Lumi’s tummy! Crunch, crunch! Nobody will ever find that one. Happy Passover, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Passover, in the springtime! Maya’s whole family, grandparents, aunts, uncles and cousins, gathers round the long table for the seder, a special dinner that tells the old story of how the Jewish people left Egypt, where they had been slaves, and became free.',
  'On the seder plate are special foods that help tell the story: bitter herbs for the hard times, sweet apple-and-nut charoset, green parsley for spring and salty water for tears. And there’s matzah, a flat, crunchy bread. “When the people left in a hurry, there was no time for their bread to rise,” Maya explains to {name}.',
  'Maya is the youngest at the table, so she gets to ask the Four Questions. She’s been practicing all week, and her voice wobbles just a little. “Why is this night different from all other nights?” she asks, and everyone smiles proudly as the grown-ups answer.',
  'Then Grandpa breaks the middle matzah in two and wraps the bigger half in a white napkin. “This is the afikoman,” he says with a twinkle in his eye. “Close your eyes, everyone, and no peeking!” And off he goes to hide it somewhere in the house.',
  'After dinner, it’s time to seek! Whoever finds the afikoman wins a prize. They look under the table, behind the books, inside the piano bench, in the umbrella stand by the door and even in the bathtub. No afikoman anywhere!',
  'Lumi digs in a plant pot and gets soil on Lumi’s nose. The cousins check every closet and every coat pocket. “Where did you hide it, Grandpa?” they beg. Grandpa scratches his head and laughs. “I hid it so well that I forgot where!”',
  'Uh-oh. The seder can’t end until everyone eats a little piece of the afikoman, as the very last thing. And that means nobody can have dessert, not even the coconut cookies waiting on the counter!',
  'Then {name} notices something small. Tonight, everyone leans back on pillows to eat, the way free people relax, with nobody to hurry them. And every time Grandpa leans back on his big fluffy pillow… crunch!',
  'They lift Grandpa’s pillow, and there’s the afikoman, still wrapped in its napkin! Grandpa has been sitting on it the whole time! Now it’s broken into lots and lots of little pieces, like a jigsaw puzzle.',
  '“Well,” laughs Grandpa, wiping his eyes, “that means there’s a piece for everyone!” Every child gets a prize, because they all searched together. Then they all sing “Dayenu,” a happy song with a big, bouncy chorus that gets louder and louder each time.',
  'The candles burn low. Everyone eats sweet coconut cookies and drinks grape juice, and the children curl up on the sofa together, cozy and sleepy, listening to the grown-ups tell stories of Passovers long ago.',
  'Then Lumi quietly hides one last piece of afikoman in the very best hiding place of all: Lumi’s tummy! Crunch, crunch! Nobody will ever find that one, not even Grandpa. Happy Passover, {name}!',
];

export default {
  id: 'great-afikoman-hide-and-seek',
  title: 'The Great Afikoman Hide-and-Seek',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'At the Passover seder, Grandpa hides a piece of matzah called the afikoman, and the children search for it. But this year, Grandpa hid it so well that even he can’t remember where!',
  lesson:
    'Freedom is worth remembering and celebrating, and searching together is more fun than winning alone.',
  artStyle:
    'Warm, homey picture-book art with candlelight and spring colors: a long family table set for a Passover seder with a decorated seder plate, flat matzah, wine glasses of grape juice and white candles, a little girl asking a question, a grandpa with a twinkle in his eye hiding a napkin-wrapped matzah, children searching inside a piano bench, an umbrella stand and closets, a fox with soil on its nose, a big fluffy pillow on a chair hiding the crumbly afikoman, children curled up sleepy on a sofa. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Maya’s family gathered round the seder table.',
    'The seder plate and matzah; Maya explaining.',
    'Maya asking the Four Questions.',
    'Grandpa hiding the napkin-wrapped afikoman; children covering their eyes.',
    'Children searching under the table and inside the piano bench.',
    'Lumi digging in a plant pot; Grandpa scratching his head.',
    'Dessert waiting on the counter; everyone stuck.',
    'Grandpa leaning back on a big fluffy pillow: crunch!',
    'The crumbly afikoman under the pillow; everyone laughing.',
    'Every child with a prize; everyone singing.',
    'Children cozy and sleepy on the sofa.',
    'Lumi crunching the last piece.',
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
      ask: 'What should {name} taste from the seder plate: the sweet apple-and-nut mix, or green parsley dipped in salt water?',
      options: [
        {
          icon: '🍎',
          label: 'Sweet apple mix',
          line: '{name} tastes the sweet apple-and-nut mix. Yum, crunchy!',
        },
        {
          icon: '🌿',
          label: 'Salty parsley',
          line: '{name} dips parsley in salt water. Crunchy and salty!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Where should {name} search next: the cookie jar, or the coat closet?',
      options: [
        {
          icon: '🍪',
          label: 'The cookie jar',
          line: '{name} peeks in the cookie jar. Just cookies. No afikoman!',
        },
        {
          icon: '🧥',
          label: 'The coat closet',
          line: '{name} rummages through the coats. Just scarves. No afikoman!',
        },
      ],
    },
  ],
} satisfies StarterStory;
