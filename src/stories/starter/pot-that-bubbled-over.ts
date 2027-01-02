import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pongal! Sunny day!',
  'Pretty patterns.',
  'A pot on the fire.',
  '“Watch the pot!”',
  'Bubble, bubble!',
  'Bigger bubbles!',
  'Oh no! Too big!',
  '{name} sees smiles.',
  'Whoosh! Pongal-o Pongal!',
  'Sweet rice. Yum!',
  'Pretty cows! Moo!',
  'Lumi’s milk! Whoosh!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Kavya in India. It’s a happy day called Pongal. People thank the sun for helping the rice grow.',
  'Kavya makes a pretty pattern on the ground by the door. She makes it with white rice flour. It’s called a kolam.',
  'They put a new pot on the fire. They put in rice, milk and brown sugar.',
  '“Watch the pot, Kavya!” says her grandma. “Tell us when it bubbles over!” But Kavya hears it wrong. She thinks she has to STOP it from bubbling over!',
  'Bubble, bubble! The milk gets hot. Kavya blows on it. Lumi fans it with a big leaf.',
  'The bubbles get bigger and bigger! Kavya stirs and stirs.',
  'The bubbles go up to the top of the pot. “Oh no! It’s going to spill!” cries Kavya.',
  '{name} looks around. The whole family is here. They are all looking at the pot and smiling!',
  'Whoosh! It spills over! “Pongal-o Pongal!” everyone shouts. They wanted it to spill! It means the year will be full of good things.',
  'Kavya laughs and laughs. They eat the sweet rice on big leaves. Yum!',
  'The next day, they thank the cows for helping on the farm. The cows get a bath, and their horns get painted!',
  'Then Lumi blows bubbles in some milk. Whoosh! It spills over! “Pongal-o Pongal!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s January in Tamil Nadu, in India, and it’s time for Pongal, the harvest festival! Everyone thanks the sun for helping the rice grow.',
  'Early in the morning, Kavya draws a kolam by the front door, a pattern of white rice flour dots and swirls.',
  'In the yard, a brand-new clay pot sits on a little fire, with sugarcane leaning beside it. In go rice, milk and sweet brown sugar.',
  '“Kavya, watch the pot,” says Paati, her grandma. “Tell us when it bubbles over!” But Kavya thinks Paati said, “Don’t let it bubble over!”',
  'The milk starts to bubble. Blub, blub! Kavya blows on it. Lumi fans it with a big banana leaf.',
  'Blub, blub, blub! The bubbles get bigger. Kavya stirs and stirs. {name} blows too!',
  'The bubbles climb up, up, up to the top of the pot. “Oh no!” cries Kavya. “It’s going to spill!”',
  'Then {name} notices something. The whole family is gathering round the pot, smiling and holding their breath!',
  'Whoosh! The pot bubbles over. “Pongal-o Pongal!” everyone shouts. “Bubbling over means a year full of good things!”',
  'Kavya laughs and laughs. They eat the sweet, sticky Pongal rice from banana leaves, with sugarcane to chew.',
  'The next day, the family thanks the cows that help on the farm. The cows get baths, bells and brightly painted horns.',
  'At snack time, Lumi blows bubbles into a bowl of milk with a straw. Blub, blub… whoosh! “Pongal-o Pongal!” Happy Pongal, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s January in Tamil Nadu, in the south of India, and it’s time for Pongal, the harvest festival! For four days, families give thanks to the sun, the rain and the farm animals that help the rice to grow.',
  'Early in the morning, Kavya kneels by the front door and draws a kolam, a beautiful pattern of white rice-flour dots, loops and swirls. Little ants will nibble the rice flour later, so even they get a festival treat.',
  'In the sunny yard, a brand-new clay pot sits on a small fire, with tall sugarcane stalks leaning beside it and turmeric leaves tied round its neck. In go new rice, milk and sweet brown jaggery.',
  '“Kavya, you watch the pot,” says Paati, her grandma, “and tell us all when it bubbles over!” But in all the noise, Kavya thinks Paati said, “Don’t let it bubble over!”',
  'Soon the milk starts to bubble. Blub, blub! Kavya leans over and blows on it as hard as she can. Lumi waves a big banana leaf like a fan. Flap, flap!',
  'Blub, blub, blub! The bubbles get bigger and foamier. Kavya stirs and stirs with a wooden spoon. {name} blows too, until everybody’s cheeks are pink.',
  'But the white bubbles climb up, up, up to the very top of the pot. “Oh no!” cries Kavya, covering her eyes. “It’s going to spill over!”',
  'Then {name} notices something small. The whole family is hurrying over to stand round the pot, smiling, clapping their hands and holding their breath, as if they’re waiting for a surprise.',
  'Whoosh! The milk bubbles over the top and down the sides. “Pongal-o Pongal!” everyone shouts with joy. “Bubbling over means a whole year overflowing with good things!” says Paati.',
  'Kavya laughs so hard she has to sit down. Then they all eat the sweet, sticky Pongal rice from green banana leaves, with pieces of sugarcane to chew.',
  'The next day is for thanking the cows that help on the farm. The cows get baths, jingling bells, flower garlands and horns painted in bright blue, red and yellow.',
  'At snack time, Lumi blows bubbles into a bowl of milk with a straw. Blub, blub, blub… whoosh! It spills over. “Pongal-o Pongal!” cheers Kavya. Happy Pongal, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s January in Tamil Nadu, in the south of India, and it’s time for Pongal, the harvest festival! For four whole days, families give thanks to the sun, the rain and the farm animals that help the rice grow. Kavya has invited {name} and Lumi to her family’s farmhouse.',
  'Early in the morning, Kavya kneels by the front door and draws a kolam, a beautiful pattern of white rice-flour dots joined by loops and swirls. “Little ants nibble the rice flour later,” she says, “so even the tiniest creatures get a festival treat.”',
  'In the sunny yard, a brand-new clay pot sits on a small fire, with tall sugarcane stalks leaning beside it and fresh turmeric leaves tied round its neck. In go new rice from the harvest, creamy milk and sweet brown jaggery.',
  '“Kavya, you watch the pot,” says Paati, her grandma, “and tell us all the moment it bubbles over!” But the drums are playing and the cousins are laughing, and Kavya thinks Paati said, “Don’t let it bubble over!”',
  'Soon the milk starts to bubble. Blub, blub! Kavya leans over and blows on it as hard as she can. Lumi grabs a big banana leaf and waves it like a fan. Flap, flap, flap!',
  'Blub, blub, blub! The bubbles get bigger and foamier. Kavya stirs and stirs with a wooden spoon. {name} blows too, and so does Lumi, until everybody’s cheeks are pink and puffy.',
  'But the white bubbles climb up, up, up, right to the very top of the pot. “Oh no!” cries Kavya, covering her eyes with both hands. “It’s going to spill over!”',
  'Then {name} notices something small. The whole family is hurrying over to stand round the pot, smiling and holding their breath, with their hands ready to clap, as if they’re waiting for the best surprise ever.',
  'Whoosh! The milk foams over the top and down the sides of the pot. “Pongal-o Pongal!” everyone shouts with joy. “Bubbling over means a whole year overflowing with good things!” Paati explains, hugging Kavya.',
  'Kavya laughs so hard she has to sit down on the step. Then they all eat the sweet, sticky Pongal rice, full of cashews and raisins, from green banana leaves, with pieces of sugarcane to chew.',
  'The next day is Mattu Pongal, for thanking the cows that help on the farm. The cows get baths in the river, jingling bells, flower garlands and horns painted in bright blue, red and yellow.',
  'At snack time, Lumi blows bubbles into a bowl of milk with a straw. Blub, blub, blub… whoosh! It foams right over the top. “Pongal-o Pongal!” cheers Kavya, and everyone laughs. Happy Pongal, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s January in Tamil Nadu, in the south of India, and it’s time for Pongal, the harvest festival! For four whole days, families give thanks to the sun, the rain and the farm animals that help the rice to grow. Kavya has invited {name} and Lumi to stay at her family’s farmhouse, surrounded by green rice fields.',
  'Early in the morning, Kavya kneels by the front door and draws a kolam, a beautiful pattern of white rice-flour dots joined by loops and swirls, all from memory. “Little ants nibble the rice flour later,” she says, “so even the tiniest creatures get a festival treat.”',
  'In the sunny yard, a brand-new clay pot sits on a small fire, with tall sugarcane stalks leaning beside it and fresh turmeric leaves tied round its neck for luck. In go new rice from this year’s harvest, creamy milk and sweet brown jaggery, a sugar made from sugarcane.',
  '“Kavya, you watch the pot,” says Paati, her grandma, “and tell us all the moment it bubbles over!” But the drums are playing and the cousins are laughing, and Kavya thinks Paati said, “Don’t let it bubble over!” She takes her job very seriously.',
  'Soon the milk starts to bubble. Blub, blub! Kavya leans over and blows on it as hard as she can. Lumi grabs a big banana leaf and waves it back and forth like a giant fan. Flap, flap, flap!',
  'Blub, blub, blub! The bubbles get bigger and foamier. Kavya stirs and stirs with a wooden spoon. {name} blows too, and so does Lumi, until everybody’s cheeks are pink and puffy and their eyes are watering from the smoke.',
  'But the white bubbles climb up, up, up, right to the very top of the clay pot, wobbling at the rim. “Oh no!” cries Kavya, covering her eyes with both hands. “It’s going to spill over, and it’s all my fault!”',
  'Then {name} notices something small. The whole family is hurrying over to stand in a circle round the pot. They’re smiling and holding their breath, with their hands ready to clap, as if they’re waiting for the very best surprise in the world.',
  'Whoosh! The milk foams over the top and down the sides of the pot. “Pongal-o Pongal!” everyone shouts with joy, which means “It’s boiling over!” “Bubbling over means a whole year overflowing with good things!” Paati explains, hugging Kavya tight.',
  'Kavya laughs so hard she has to sit down on the step. Then they all eat the sweet, sticky Pongal rice, full of cashews, raisins and ghee, from big green banana leaves, with crunchy pieces of sugarcane to chew.',
  'The next day is Mattu Pongal, for thanking the cows that help on the farm. The cows get baths in the river, jingling bells, flower garlands and horns painted in bright blue, red and yellow. They look very proud indeed.',
  'At snack time, Lumi blows bubbles into a bowl of milk with a straw, very slowly. Blub, blub, blub… whoosh! It foams right over the top and onto Lumi’s nose. “Pongal-o Pongal!” cheers Kavya, and everyone laughs. Happy Pongal, {name}!',
];

export default {
  id: 'pot-that-bubbled-over',
  title: 'The Pot That Bubbled Over',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'It’s Pongal, the harvest festival in South India, and Kavya has one important job: watch the pot of sweet rice. She tries everything to stop it bubbling over. But has she heard the job right?',
  lesson:
    'When you’re not sure, it’s good to ask; and sometimes what looks like a mistake is a happy surprise.',
  artStyle:
    'Sunny, colorful South Indian-inspired picture-book art with warm earthy textures: a farmhouse courtyard in Tamil Nadu with green rice fields behind, a white rice-flour kolam pattern by the door, a new clay pot on a small fire with sugarcane stalks and turmeric leaves tied round it, milk foaming over the rim, a girl and a grandma in bright saris, family members clapping in a circle, sweet rice served on green banana leaves, cows with brightly painted blue, red and yellow horns, bells and flower garlands. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Kavya’s farmhouse among green rice fields on a sunny morning.',
    'Kavya drawing a rice-flour kolam by the door.',
    'The new clay pot on the fire with sugarcane and turmeric leaves.',
    'Paati giving Kavya her job; Kavya mishearing.',
    'Kavya blowing on the pot; Lumi fanning with a banana leaf.',
    'Bigger bubbles; everyone blowing with puffy cheeks.',
    'Kavya covering her eyes as the bubbles reach the top.',
    'The family gathering round, smiling and waiting.',
    'The pot bubbling over; everyone cheering.',
    'Eating sweet rice from banana leaves with sugarcane.',
    'Cows with painted horns, bells and garlands.',
    'Lumi’s bowl of milk foaming over; everyone laughing.',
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
      ask: 'What should {name} add to the kolam pattern: a big flower, or a shining sun?',
      options: [
        {
          icon: '🌸',
          label: 'A big flower',
          line: '{name} adds a big rice-flour flower. “Beautiful!” says Kavya.',
        },
        {
          icon: '☀️',
          label: 'A shining sun',
          line: '{name} adds a shining rice-flour sun, for the sun festival. “Beautiful!” says Kavya.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to stop the bubbles: stir really fast, or blow really hard?',
      options: [
        {
          icon: '🥄',
          label: 'Stir really fast',
          line: '{name} stirs as fast as a whirlwind. But up the bubbles climb!',
        },
        {
          icon: '💨',
          label: 'Blow really hard',
          line: '{name} blows as hard as the wind. But up the bubbles climb!',
        },
      ],
    },
  ],
} satisfies StarterStory;
