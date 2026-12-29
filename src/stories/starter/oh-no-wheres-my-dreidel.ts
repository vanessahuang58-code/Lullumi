import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Candles glow!',
  'Yum! Fried treats!',
  'Oh no! My dreidel!',
  'Look, look!',
  'Sugar! Achoo!',
  'Under the sofa?',
  'Gone.',
  '{name} sees a latke spin!',
  'The dreidel!',
  'Spin, spin! Gimel!',
  'Glow, glow.',
  'Lumi spins a latke!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Hanukkah, the festival of lights! {name} and Lumi are visiting Noa in Jerusalem. {name} brought a dreidel from home. A dreidel is a little toy that spins.',
  'There are potato pancakes, called latkes, and doughnuts with jelly inside. Yum!',
  'Now it’s time to play with the dreidel. {name} looks in one pocket, and then the other. “Oh no! I lost my dreidel!”',
  'They look under the table. They look in Grandpa’s slippers. It’s not there!',
  'Lumi looks in the bowl of sugar. Achoo! Poof! The sugar flies up. Now Lumi is all white!',
  'Noa’s cousins look under every cushion. They find a sock, but no dreidel.',
  '“It was my special dreidel from home,” says {name} sadly.',
  'Then {name} looks at the big pile of latkes. One latke is spinning around, all by itself! How can a latke spin?',
  'They pick it up. The dreidel is under it! It was still spinning, and it made the latke spin too.',
  'Noa has a dreidel too. Now they can play with two! Spin, spin!',
  'Outside, there are candles in all the windows. The whole city glows.',
  'Lumi tries to spin a latke like a dreidel. Round and round it goes! Then Lumi eats it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Hanukkah, and {name} and Lumi are visiting Noa in Jerusalem! {name} has brought a dreidel from home.',
  'Noa tells the story. Long ago, a tiny bit of oil lasted for eight whole days! So now there are eight nights of candles, and treats fried in oil.',
  'After dinner, it’s time to play dreidel. {name} reaches into a pocket… “Oh no! I lost my dreidel!”',
  'They look under the table, behind the curtains and even inside Grandpa’s slippers. No dreidel!',
  'Lumi sniffs in the bowl of powdered sugar for the doughnuts. Achoo! Poof! Now Lumi is all white!',
  'The cousins look under every sofa cushion. They find a sock and a crayon, but no dreidel.',
  '“It was my special dreidel from home,” says {name}, feeling sad.',
  'Then {name} notices something. On the tall pile of potato latkes, one latke is spinning slowly all by itself!',
  'Noa lifts it up, and there’s the dreidel underneath! It must have spun onto the plate when the latkes came out.',
  'Now they play with two dreidels, {name}’s and Noa’s. The letters are different! Noa’s means “A great miracle happened here.”',
  'All along the street, candles glow in every window, and all of Jerusalem shines.',
  'Then Lumi tries to spin a latke like a dreidel. Round and round it goes… and then Lumi eats it! Happy Hanukkah, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Hanukkah, the Festival of Lights, and {name} and Lumi are visiting Noa’s family in Jerusalem, in Israel! {name} has brought along a special wooden dreidel from home.',
  'Noa tells the old story: long ago, a tiny jar of oil was only enough for one day, but it lasted for eight whole days! That’s why Hanukkah has eight nights of candles, and lots of yummy foods fried in oil.',
  'After dinner, it’s time to play dreidel with chocolate coins. {name} reaches into one pocket, then the other… “Oh no!” says {name}. “I lost my dreidel!”',
  'They look under the table, behind the curtains, in the toy basket and even inside Grandpa’s fluffy slippers. No dreidel anywhere!',
  'Lumi sniffs round the kitchen and pokes a nose into the big bowl of powdered sugar for the doughnuts. Achoo! Poof! Now Lumi is completely white, like a snow fox!',
  'The cousins pull every cushion off the sofa. They find a sock, a crayon and a lost chocolate coin. But no dreidel!',
  '“It was my special dreidel from home,” says {name}, sitting down sadly. Noa gives {name} a hug.',
  'Then {name} notices something small. On the tall pile of crispy potato latkes, one latke is turning round slowly, all by itself!',
  'Noa lifts up the wobbly latke, and there’s the dreidel underneath! It must have spun onto the plate while the latkes were cooling.',
  'Now they play with two dreidels, {name}’s and Noa’s. The letters are different! {name}’s says “A great miracle happened there.” Noa’s, from Israel, says “A great miracle happened here.”',
  'Later, Grandpa lights all the candles, and they look out of the window. Candles glow in every window along the street, and all of Jerusalem shines.',
  'Then Lumi tries to spin a latke like a dreidel. Round and round it goes, wobble, wobble… and then Lumi eats it! Happy Hanukkah, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Hanukkah, the Festival of Lights, and {name} and Lumi are visiting Noa’s family in Jerusalem, in Israel! {name} has brought along a special wooden dreidel from home, the spinning top for the Hanukkah game.',
  'Noa tells the old story: long ago, when the Temple in Jerusalem needed light, there was only enough oil for one day. But it lasted for eight whole days! That’s why Hanukkah has eight nights of candles, and lots of yummy foods fried in oil, like potato latkes and jelly doughnuts.',
  'After dinner, it’s time to play dreidel with chocolate coins called gelt. {name} reaches into one pocket, then the other, then the first one again… “Oh no!” says {name}. “I lost my dreidel!”',
  'They look under the table, behind the curtains, in the toy basket and even inside Grandpa’s fluffy slippers. They look everywhere they can think of. No dreidel anywhere!',
  'Lumi sniffs round the kitchen and pokes a curious nose into the big bowl of powdered sugar for the doughnuts. Achoo! Poof! Now Lumi is completely white from nose to tail, like a snow fox!',
  'The cousins pull every single cushion off the sofa. They find a sock, a crayon, a hair clip and a lost chocolate coin. But no dreidel!',
  '“It was my special dreidel from home,” says {name}, sitting down sadly on the bare sofa. Noa sits down too and gives {name} a hug.',
  'Then {name} notices something small. On the tall pile of crispy potato latkes, one latke near the top is turning round slowly, all by itself!',
  'Noa lifts up the wobbly latke, and there’s the dreidel underneath, still spinning a tiny bit! It must have spun right onto the plate while the latkes were cooling.',
  'Now they play with two dreidels, {name}’s and Noa’s. The letters are different! The letters on {name}’s stand for “A great miracle happened there.” The ones on Noa’s, from Israel, stand for “A great miracle happened here.”',
  'Later, Grandpa lights all eight candles with the helper candle, and they look out of the window. Candles glow in every window along the street, and all of Jerusalem shines in the dark.',
  'Then Lumi tries to spin a latke like a dreidel. Round and round it goes, wobble, wobble, wobble… and then Lumi eats it in one bite! Happy Hanukkah, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Hanukkah, the Festival of Lights, and {name} and Lumi are visiting Noa’s family in Jerusalem, in Israel, where the old stone houses glow golden at sunset. {name} has brought along a special wooden dreidel from home, the little spinning top for the Hanukkah game.',
  'Noa tells the old story: long ago, when the Temple in Jerusalem needed light, there was only enough oil for one day. But the light kept burning for eight whole days! That’s why Hanukkah has eight nights of candles, one more each night, and lots of yummy foods fried in oil, like crispy potato latkes and jelly doughnuts called sufganiyot.',
  'After dinner, it’s time to play dreidel with chocolate coins called gelt. {name} reaches into one pocket, then the other, then the first one again, just in case… “Oh no!” says {name}. “I lost my dreidel!”',
  'They look under the table, behind the curtains, in the toy basket and even inside Grandpa’s fluffy slippers, while Grandpa is still wearing them. They look everywhere they can think of. No dreidel anywhere!',
  'Lumi sniffs round the kitchen and pokes a curious nose deep into the big bowl of powdered sugar for the doughnuts. Achoo! Poof! A sugary cloud fills the kitchen, and now Lumi is completely white from nose to tail, like a snow fox!',
  'The cousins pull every single cushion off the sofa and pile them into a tower. They find a sock, a crayon, a hair clip and a lost chocolate coin from last year. But no dreidel!',
  '“It was my special dreidel from home,” says {name}, sitting down sadly on the bare sofa. “Grandma gave it to me.” Noa sits down too and gives {name} a hug.',
  'Then {name} notices something small. On the tall pile of crispy potato latkes on the counter, one latke near the top is turning round slowly, all by itself!',
  'Noa carefully lifts up the wobbly latke, and there’s the dreidel underneath, still spinning a tiny bit! It must have spun off the table and right onto the plate while the latkes were cooling.',
  'Now they play with two dreidels, {name}’s and Noa’s. The letters are different! The four letters on {name}’s stand for “A great miracle happened there.” But on Noa’s, from Israel, one letter is changed, so they stand for “A great miracle happened here.”',
  'Later, Grandpa uses the helper candle to light all eight candles, and they look out of the window. Candles glow in every window along the street, and some families have little glass boxes of oil lamps by their doors. All of Jerusalem shines in the dark.',
  'Then Lumi tries to spin a latke like a dreidel. Round and round it goes, wobble, wobble, wobble… and then Lumi eats it in one big bite! Everyone laughs. Happy Hanukkah, {name}!',
];

export default {
  id: 'oh-no-wheres-my-dreidel',
  title: 'Oh No, Where’s My Dreidel?',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    '{name} is spending Hanukkah with Noa’s family in Jerusalem, and has brought a special dreidel from home. But when it’s time to play, the dreidel is gone!',
  lesson:
    'Friends help each other look for what is lost, and the same holiday can be told in different ways in different places.',
  artStyle:
    'Warm, glowing picture-book art with soft golden light: an old stone house in Jerusalem at night, a menorah with candles glowing in the window, a kitchen with a tall stack of crispy potato latkes and a plate of powdered-sugar jelly doughnuts, chocolate coins, a small wooden dreidel, children searching under cushions and in fluffy slippers, a fox covered head to tail in white powdered sugar, a street of stone houses with candles glowing in every window. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Noa’s stone house in Jerusalem; the child holding a dreidel from home.',
    'Noa telling the story by the menorah; latkes and doughnuts.',
    'The child checking empty pockets: “Oh no!”',
    'Searching under the table and inside Grandpa’s slippers.',
    'Lumi covered in powdered sugar.',
    'The cousins piling up sofa cushions.',
    'Noa hugging the sad child.',
    'One latke spinning on top of the pile.',
    'The dreidel found under the latke.',
    'Playing with two dreidels; chocolate coins.',
    'Candles glowing in every window along the street.',
    'Lumi spinning a latke like a dreidel.',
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
      ask: 'Which Hanukkah treat should {name} try first: a crispy potato latke, or a jelly doughnut?',
      options: [
        {
          icon: '🥔',
          label: 'A potato latke',
          line: '{name} crunches a crispy latke with applesauce. Delicious!',
        },
        {
          icon: '🍩',
          label: 'A jelly doughnut',
          line: '{name} bites a jelly doughnut. Jam everywhere! Delicious!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to find the dreidel: think back step by step, or ask everyone at the table?',
      options: [
        {
          icon: '👣',
          label: 'Think back',
          line: '{name} thinks back: dinner, then the candles, then… hmm. Still no dreidel.',
        },
        {
          icon: '🙋',
          label: 'Ask everyone',
          line: '{name} asks everyone. Nobody has seen it. Still no dreidel.',
        },
      ],
    },
  ],
} satisfies StarterStory;
