import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Twirl, twirl! Sparkle!',
  'Click, click sticks!',
  'Boom! Dance time!',
  'Oh no! Sticks gone!',
  'Look, look, look.',
  'Not here.',
  'Poor Riya.',
  '{name} hears clicks.',
  'The drummer! Spoons!',
  'Click, click, spin!',
  'Round and round!',
  'Dizzy Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Navratri! That is a big party in India, with nine nights of dancing. Riya spins in her sparkly skirt.',
  'Riya shows {name} her painted dance sticks. When you dance, you click your sticks with a friend’s sticks.',
  'Everyone makes a big circle around a glowing lamp. Boom, boom! The big drum starts. It’s time to dance!',
  'Riya looks in her bag for her sticks. But the bag is empty. Her sticks are gone!',
  'They look for the sticks. They look under the chairs. They look under the snack table. No sticks!',
  'Lumi sniffs and finds something under a bench. Is it a stick? No, it’s just a snack called a samosa! Crunch.',
  'Everyone else is dancing. Riya has no sticks, so she can only sit and watch. She is sad.',
  '{name} listens to the drum. It used to go boom, boom. Now it goes boom, click! That sounds like Riya’s sticks!',
  'The drummer has them! His own stick broke, so he used hers. “I’m sorry,” he says, and gives them back. Now he drums with spoons.',
  'Riya has her sticks again. Now she and {name} can dance! Click, click, spin!',
  'Everyone dances round and round in circles.',
  'Lumi spins and spins, and gets so dizzy! Plop! Lumi sits down, and everyone dances around Lumi. Happy Navratri!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Navratri in Gujarat, in India: nine whole nights of dancing! Riya twirls in her skirt, covered in tiny sparkly mirrors.',
  'Riya shows {name} her dandiya sticks, painted with stripes and tassels. “You click them with a partner as you dance,” she says.',
  'In the courtyard, a clay lamp glows in the middle and the dancers make a big circle round it. Boom, boom! The drum starts.',
  'Riya reaches into her bag for her sticks. But they’re gone!',
  'They look under the chairs, behind the flowers and under the snack table. No sticks!',
  'Lumi sniffs and sniffs and finds something under a bench. It’s a samosa! Crunch. Still no sticks.',
  'All around, everyone is dancing, click, click, spin. Riya sits on the step and watches sadly.',
  'Then {name} notices something. The drum sounds different: boom, click, boom, click! And tassels are flying from the drummer’s hands!',
  'The drummer’s stick broke, so he borrowed the ones in the bag! He laughs and says sorry, and the snack man lends him two wooden spoons.',
  'Now Riya and {name} dance with the sticks. Click, click, spin! Click, click, spin!',
  'Late into the night, everyone dances garba in big circles, clapping three times and turning round and round the lamp.',
  'Lumi spins so much that Lumi gets dizzy and flops down. So everyone dances in a circle round Lumi! Happy Navratri, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Navratri in Gujarat, in India: nine whole nights of music and dancing! Riya twirls round and round in her swirly skirt, which is covered in tiny mirrors that sparkle like stars.',
  'Then Riya shows {name} her dandiya sticks, painted with bright stripes and topped with tassels. “In the dandiya dance, you click your sticks with a partner’s sticks,” she explains, “then spin, then click again!”',
  'In the big courtyard, a glowing lamp sits in a clay pot in the middle, and the dancers form a huge circle round it. Boom, boom, boom! The big dhol drum begins.',
  'Riya reaches into her bag for her sticks… and feels around… and turns the bag upside down. They’re gone!',
  'They search everywhere: under the chairs, behind the flower pots, round the drinks stall and under the long snack table. No sticks anywhere!',
  'Lumi sniffs and sniffs and dives under a bench. Lumi has found something! It’s… a crispy samosa. Crunch. Still no sticks.',
  'All around them, everyone is dancing, click, click, spin, click, click, spin. Riya sits down on the step to watch, feeling very left out.',
  'Then {name} listens and notices something small. The drum sounds different now: boom, clickety, boom, clickety! And bright tassels are flying from the drummer’s hands!',
  'The drummer’s stick broke, so he borrowed the ones he saw in the bag, thinking they were spares! He laughs and says sorry, and the snack man lends him two big wooden spoons to drum with instead.',
  'Now Riya and {name} face each other with the dandiya sticks. Click, click, spin! Click, click, spin! Their mirrors sparkle, and their tassels fly.',
  'Late into the night, everyone dances garba in big, swirling circles, clapping three times and turning round and round the glowing lamp, until the circles look like flowers opening.',
  'Lumi spins so many times that Lumi gets dizzy and flops down right in the middle. So everyone just dances in a big circle round Lumi! Happy Navratri, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Navratri in Gujarat, in India, a festival of nine whole nights of music and dancing! Riya twirls round and round in her swirly skirt, which is covered in tiny round mirrors that sparkle like stars when she spins.',
  'Then Riya shows {name} her pair of dandiya sticks, painted with bright stripes and topped with fluffy tassels. “In the dandiya dance, you click your sticks with your partner’s sticks,” she explains, “then spin around, then click again!”',
  'In the big courtyard, a lamp glows inside a clay pot with little holes in it, right in the middle, and the dancers form a huge circle round it. Boom, boom, boom! The big dhol drum begins, and everyone cheers.',
  'Riya reaches into her bag for her dandiya sticks… and feels around… and feels around again… and turns the whole bag upside down. They’re gone!',
  'They search everywhere: under the chairs, behind the flower pots, round the lemonade stall and under the long table piled with snacks. No sticks anywhere!',
  'Lumi sniffs and sniffs, follows a very good smell and dives under a bench. Lumi has found something! It’s… a crispy golden samosa. Crunch, crunch. Still no sticks.',
  'All around them, everyone is dancing, click, click, spin, click, click, spin, their clothes shining in every color. Riya sits down on the step to watch, feeling very left out.',
  'Then {name} listens carefully and notices something small. The drum sounds different now: boom, clickety, boom, clickety! And bright, fluffy tassels are flying from the drummer’s hands as he plays!',
  'The drummer’s stick broke, so he borrowed the ones he saw sticking out of the bag, thinking they were spares! He laughs and says sorry, and the snack man lends him two big wooden spoons to drum with instead. They work perfectly!',
  'Now Riya and {name} face each other with the dandiya sticks. Click, click, spin! Click, click, spin! Their mirrors sparkle, their tassels fly, and they laugh every time they bump.',
  'Late into the night, everyone dances garba in big, swirling circles, clapping three times and turning round and round the glowing lamp, until the circles look like giant flowers opening and closing.',
  'Lumi spins so many times that Lumi gets very, very dizzy and flops down right in the middle of the courtyard. So everyone just dances in a big, happy circle round Lumi! Happy Navratri, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Navratri in Gujarat, in the west of India, a festival of nine whole nights of music and dancing that families look forward to all year! Riya twirls round and round in her swirly skirt, which is covered in tiny round mirrors and embroidered flowers that sparkle like stars when she spins.',
  'Then Riya shows {name} her pair of dandiya sticks, painted with bright stripes and topped with fluffy tassels. “In the dandiya dance, you face a partner and click your sticks with theirs,” she explains, “then you spin around, move on to a new partner and click again!”',
  'In the big courtyard, a lamp glows inside a clay pot with little holes in it, scattering spots of light, right in the middle. The dancers form a huge circle round it. Boom, boom, boom! The big dhol drum begins, and everyone cheers.',
  'Riya reaches into her bag for her dandiya sticks… and feels around… and feels around again… and finally turns the whole bag upside down. A comb, a hair clip and a hanky fall out. But the sticks are gone!',
  'They search everywhere: under the chairs, behind the flower pots, round the lemonade stall and under the long table piled with snacks. They even ask the aunties sitting on the benches. No sticks anywhere!',
  'Lumi sniffs and sniffs, follows a very good smell and dives under a bench. Lumi has found something! It’s… a crispy golden samosa, still warm. Crunch, crunch. Very tasty, but still no sticks.',
  'All around them, everyone is dancing, click, click, spin, click, click, spin, their clothes shining in every color of the rainbow. Riya sits down on the step to watch, with her chin in her hands, feeling very left out.',
  'Then {name} listens carefully and notices something small. The drum sounds different now: boom, clickety, boom, clickety! And bright, fluffy tassels, exactly like Riya’s, are flying from the drummer’s hands as he plays!',
  'The drummer’s own stick snapped in half, so he borrowed the ones he saw sticking out of the bag, thinking they were spares! He laughs and says sorry, and the snack man lends him two big wooden spoons to drum with instead. They work perfectly, and sound even louder!',
  'Now Riya and {name} face each other with the dandiya sticks. Click, click, spin! Click, click, spin! Their mirrors sparkle, their tassels fly, and they giggle every time they bump into each other by mistake.',
  'Late into the night, everyone dances garba in big, swirling circles, clapping three times, stepping and turning round and round the glowing lamp, until the circles inside circles look like giant flowers opening and closing.',
  'Lumi spins so many times that Lumi gets very, very dizzy and flops down right in the middle of the courtyard, smiling. So everyone just dances in a big, happy circle round Lumi, like a fox-shaped lamp! Happy Navratri, {name}!',
];

export default {
  id: 'dandiya-sticks-that-danced-away',
  title: 'The Dandiya Sticks That Danced Away',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'It’s Navratri in Gujarat, India: nine nights of twirling, clicking, spinning dances! Riya can’t wait to dance with her painted dandiya sticks. But when the music starts, they’ve disappeared!',
  lesson: 'Listen closely and stay kind: a mix-up is easier to fix with a laugh than with a frown.',
  artStyle:
    'Vibrant, swirling Gujarati-inspired picture-book art with rich jewel tones and mirror-work sparkle: a big courtyard at night strung with lights, a glowing clay lamp pot with little holes in the center, huge circles of dancers in bright skirts covered in tiny mirrors and embroidery, painted striped dandiya sticks with fluffy tassels, a cheerful drummer with a big barrel drum playing with tasseled sticks and then wooden spoons, a snack table with samosas, motion swirls of spinning skirts. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Riya twirling in her mirror skirt.',
    'Riya showing the child her painted dandiya sticks.',
    'The courtyard with a glowing lamp pot and a circle of dancers.',
    'Riya turning her bag upside down; no sticks.',
    'Searching under chairs and the snack table.',
    'Lumi under a bench with a samosa.',
    'Riya sitting on the step, watching the dancers.',
    'The drummer playing with tasseled sticks.',
    'The drummer laughing, swapping to wooden spoons.',
    'Riya and the child clicking sticks and spinning.',
    'Big swirling circles of dancers round the lamp.',
    'Everyone dancing round a dizzy Lumi.',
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
      ask: 'What should {name} wear for dancing: a twirly mirror outfit, or jingly ankle bells?',
      options: [
        {
          icon: '🪞',
          label: 'A twirly mirror outfit',
          line: '{name} puts on a twirly outfit full of tiny mirrors. Sparkle, sparkle!',
        },
        {
          icon: '🔔',
          label: 'Jingly ankle bells',
          line: '{name} puts on jingly ankle bells. Jingle, jingle!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} cheer Riya up: clap along to the drum, or try a garba step together?',
      options: [
        {
          icon: '👏',
          label: 'Clap along',
          line: '{name} and Riya clap along. She smiles, but she still misses her sticks.',
        },
        {
          icon: '💃',
          label: 'A garba step',
          line: '{name} and Riya try a step together. She smiles, but she still misses her sticks.',
        },
      ],
    },
  ],
} satisfies StarterStory;
