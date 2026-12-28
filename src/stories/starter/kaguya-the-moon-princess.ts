import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bamboo! One stalk glows!',
  'A tiny girl! Kaguya!',
  'She grows and grows!',
  'Shiny gifts? Pretend!',
  'A drawing from {name}. Real!',
  'She looks at the moon.',
  '“I must go home.” Sad.',
  'A glowing cloud! Music!',
  'Hugs. A jar of moonlight.',
  'Up, up. Bye, Kaguya!',
  'Open the jar. Glow!',
  'Goodnight, moon.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Old Taro cuts bamboo in the woods. {name} and Lumi help him. Bamboo is tall and green. But one bamboo is glowing like the moon!',
  'Taro opens it. There’s a tiny girl inside, and she glows! Taro and his wife Yuki take her home. They name her Kaguya. It means “shining light.”',
  'Kaguya grows very fast. Soon she is as tall as {name}. When she walks into a room, the room glows.',
  'Princes come to meet her. They bring gifts and say the gifts are magic. But it isn’t true! Kaguya shakes her head.',
  '{name} gives her a picture of the whole family. “You made this with love,” says Kaguya. “I like it best.”',
  'But every night, Kaguya looks up at the moon and is sad.',
  'One night she cries. “I came here from the moon,” she says. “When the moon is full, I have to go home.”',
  'Now the moon is full. A glowing cloud floats down, with soft music. Kaguya’s moon family is on it. They have come to take her home.',
  'Kaguya hugs everyone. She gives Taro and Yuki a little jar. It’s full of moonlight. “Open it when you miss me,” she says.',
  'Then she steps onto the cloud. It floats up, up, up. She waves and waves, until she is too far away to see.',
  'Taro and Yuki miss her. So they open the jar. Soft moonlight fills their house. It feels like a hug from Kaguya.',
  'Now, when the moon is full and bright, it’s Kaguya saying goodnight. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Old Taro cuts bamboo in the tall green grove, and today {name} and Lumi are helping him. Then they see it: one bamboo stalk is glowing softly, like the moon.',
  'Taro opens the stalk very gently. Inside is a tiny girl, no bigger than a thumb, glowing silver. Taro and his wife Yuki name her Kaguya, which means “shining light.”',
  'Kaguya grows very fast. In just three months, she is as tall as {name}. And wherever she goes, the little house glows with soft moonlight.',
  'Princes come from far away with shiny gifts: a dragon’s jewel, a robe that can’t burn. But the jewel is only glass, and the robe is pretend. Kaguya shakes her head.',
  'Then {name} gives her a drawing of the whole family, with everyone holding hands. “This is real,” says Kaguya. “It was made with love. I like it best of all.”',
  'But every night, Kaguya sits by the window, looks up at the moon and sighs a long, quiet sigh.',
  'One night she begins to cry. “I come from the moon,” she says. “At the next full moon, my moon family will come to take me home.”',
  'On the night of the full moon, a glowing cloud floats down from the sky. On it stand moon people in robes of light, playing soft, sweet music.',
  'Kaguya hugs Taro and Yuki and {name} and Lumi. She gives Taro and Yuki a tiny jar full of moonlight. “Open it whenever you miss me,” she says.',
  'Then she steps onto the cloud and floats up, up, up, waving all the way, until she is just a tiny spark beside the moon.',
  'Taro and Yuki open the little jar. Their whole house fills with soft silver light, warm and gentle, like a hug from Kaguya.',
  'Now, every full moon shines a little brighter over the bamboo grove, and everyone waves. That is Kaguya, saying goodnight. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Old Taro cuts bamboo in the tall green grove, where the wind makes the stalks whisper, and today {name} and Lumi are helping him. Then they see it: one bamboo stalk is glowing softly, just like the moon.',
  'Taro opens the stalk very, very gently. Inside is a tiny girl, no bigger than a thumb, glowing silver. Taro and his wife Yuki have always wished for a child. They name her Kaguya, which means “shining light.”',
  'Kaguya grows very fast. In just three months, she is as tall as {name}. And wherever she goes, the little wooden house glows with soft moonlight, even on the darkest nights.',
  'Princes come from far away with shiny gifts: a jewel from a dragon’s neck, a robe that can never burn. But the jewel is only colored glass, and the robe catches fire at once. Kaguya shakes her head. “I don’t need treasures. I need the truth.”',
  'Then {name} gives her a drawing of the whole family, with everyone holding hands under the moon. “This is real,” says Kaguya, holding it close. “It was made with love. I like it best of all.”',
  'But every night, Kaguya sits by the window, looks up at the moon and sighs a long, quiet sigh. Even Lumi can tell that something is wrong.',
  'One night she begins to cry. “I come from the moon,” she says softly. “I was sent here for a little while. At the next full moon, my moon family will come to take me home.”',
  'On the night of the full moon, a glowing cloud floats slowly down from the sky. On it stand moon people in robes of light, playing soft, sweet music on silver flutes.',
  'Kaguya hugs Taro and Yuki and {name} and Lumi, one by one. She gives Taro and Yuki a tiny jar full of moonlight. “Open it whenever you miss me,” she says. “I will always love you.”',
  'Then she steps onto the cloud and floats up, up, up, waving all the way, until she is just a tiny, twinkling spark beside the big round moon.',
  'Taro and Yuki open the little jar. Their whole house fills with soft silver light, warm and gentle, like a hug from Kaguya. They smile through their tears.',
  'Now, every full moon shines a little brighter over the bamboo grove, and everyone waves up at the sky. That is Kaguya, saying goodnight. Goodnight, Kaguya. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Old Taro cuts bamboo in the tall green grove, where the wind makes the stalks whisper and click, and today {name} and Lumi are helping him. Then they see it: one bamboo stalk is glowing softly, just like the moon.',
  'Taro opens the stalk very, very gently. Inside is a tiny girl, no bigger than a thumb, glowing silver. Taro and his wife Yuki have always wished for a child of their own. They name her Kaguya, which means “shining light.”',
  'Kaguya grows very fast. In just three months, she is as tall as {name}. And wherever she goes, the little wooden house glows with soft moonlight, even on the darkest, cloudiest nights.',
  'Princes come from far away with shiny gifts: a jewel from a dragon’s neck, a robe that can never burn. But the jewel is only colored glass, and the robe catches fire at once. Kaguya shakes her head. “I don’t need treasures. I need the truth.”',
  'Then {name} gives her a drawing of the whole family, with everyone holding hands under the moon. “This is real,” says Kaguya, holding it close to her heart. “It was made with love. I like it best of all.”',
  'But every night, Kaguya sits by the window, looks up at the moon and sighs a long, quiet sigh. Even Lumi can tell that something is wrong, and curls up close beside her.',
  'One night she begins to cry. “I come from the moon,” she says softly. “I was sent here for a little while. At the next full moon, my moon family will come to take me home.”',
  'On the night of the full moon, a glowing cloud floats slowly down from the sky. On it stand moon people in robes of light, playing soft, sweet music on silver flutes.',
  'Kaguya hugs Taro and Yuki and {name} and Lumi, one by one. She gives Taro and Yuki a tiny jar full of moonlight. “Open it whenever you miss me,” she says. “I will always, always love you.”',
  'Then she steps onto the cloud and floats up, up, up, waving all the way, until she is just a tiny, twinkling spark beside the big round moon.',
  'Taro and Yuki open the little jar. Their whole house fills with soft silver light, warm and gentle, like a hug from Kaguya. They smile through their tears and hold each other’s hands.',
  'Now, every full moon shines a little brighter over the bamboo grove, and everyone waves up at the sky. That is Kaguya, saying goodnight. Goodnight, Kaguya. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Old Taro cuts bamboo in the tall green grove, where the wind makes the stalks whisper and click together, and today {name} and Lumi are helping him. Then they see it: one bamboo stalk is glowing softly, just like the moon.',
  'Taro opens the stalk very, very gently with his little knife. Inside is a tiny girl, no bigger than a thumb, glowing silver. Taro and his wife Yuki have always wished for a child of their own. They name her Kaguya, which means “shining light.”',
  'Kaguya grows very fast. In just three months, she is as tall as {name}. And wherever she goes, the little wooden house glows with soft moonlight, even on the darkest, cloudiest nights of the year.',
  'Princes come from far away with shiny gifts: a jewel from a dragon’s neck, a robe that can never burn. But the jewel is only colored glass, and the robe catches fire the moment it touches a candle. Kaguya shakes her head. “I don’t need treasures. I need the truth.”',
  'Then {name} gives her a drawing of the whole family, with everyone holding hands under the moon. “This is real,” says Kaguya, holding it close to her heart. “It was made with love, and nothing is worth more than that. I like it best of all.”',
  'But every night, Kaguya sits by the window, looks up at the moon and sighs a long, quiet sigh. Even Lumi can tell that something is wrong, and curls up close beside her to keep her company.',
  'One night she begins to cry. “I come from the moon,” she says softly. “I was sent here to live with you for a little while. At the next full moon, my moon family will come to take me home.”',
  'On the night of the full moon, a glowing cloud floats slowly down from the sky, lighting up the whole bamboo grove. On it stand moon people in robes of light, playing soft, sweet music on silver flutes.',
  'Kaguya hugs Taro and Yuki and {name} and Lumi, one by one, for a long time. She gives Taro and Yuki a tiny jar full of moonlight. “Open it whenever you miss me,” she says. “Wherever I am, I will always, always love you.”',
  'Then she steps onto the cloud and floats up, up, up, waving all the way, until she is just a tiny, twinkling spark beside the big round moon, and then not even that.',
  'Taro and Yuki open the little jar. Their whole house fills with soft silver light, warm and gentle, like a hug from Kaguya. They smile through their tears and hold each other’s hands, and {name} holds theirs.',
  'Now, every full moon shines a little brighter over the bamboo grove, and everyone waves up at the sky. That is Kaguya, saying goodnight. Goodnight, Kaguya. Goodnight, {name}.',
];

export default {
  id: 'kaguya-the-moon-princess',
  title: 'Kaguya, the Moon Princess',
  mood: 'bedtime',
  genre: 'fairytales',
  source: {
    tale: 'The Tale of the Bamboo Cutter',
    origin: 'Japanese folk tale, about 1,000 years old',
  },
  blurb:
    'In a glowing bamboo stalk, {name}, Lumi and old Taro find a tiny girl made of moonlight. Kaguya grows up loved, but every night she looks up at the moon and sighs.',
  lesson:
    'Things made with love are worth more than treasure, and love stays with us even when someone we love is far away.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow, inspired by delicate watercolor and ink: a tall green bamboo grove at dusk, one stalk glowing silver, a tiny moonlit girl, a cozy wooden house with paper screens and a round window, an old bamboo cutter and his wife, princes with fake shiny treasures, a child’s crayon drawing, a huge full moon, a glowing cloud with gentle moon people in robes of light playing silver flutes, a tiny jar of moonlight, tender and calm. Lumi is a small orange fox with a softly glowing tail.',
  scenes: [
    'Old Taro, the child and Lumi in a bamboo grove; one stalk glowing.',
    'A tiny glowing girl inside the bamboo; Taro and Yuki amazed.',
    'Kaguya grown as tall as the child; the house glowing with moonlight.',
    'Princes offering a glass jewel and a robe; Kaguya shaking her head.',
    'The child giving Kaguya a family drawing; Kaguya holding it close.',
    'Kaguya at the round window looking up at the moon; Lumi curled beside her.',
    'Kaguya crying, telling the family she comes from the moon.',
    'A glowing cloud with moon people playing silver flutes descending.',
    'Kaguya hugging everyone and giving a tiny jar of moonlight.',
    'Kaguya floating up on the cloud, waving, toward the moon.',
    'Taro and Yuki opening the jar; silver light filling the house.',
    'A bright full moon over the bamboo grove; everyone waving goodnight.',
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
      ask: 'What little bed should {name} make for tiny Kaguya: a teacup bed, or a cozy rice-bowl boat?',
      options: [
        {
          icon: '🍵',
          label: 'Teacup bed',
          line: '{name} makes a teacup bed with a silk handkerchief blanket. Kaguya sleeps, and grows…',
        },
        {
          icon: '🥣',
          label: 'Rice-bowl boat',
          line: '{name} makes a rice-bowl boat with a silk handkerchief blanket. Kaguya sleeps, and grows…',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} make so Kaguya always remembers them: a paper lantern, or a friendship bracelet?',
      options: [
        {
          icon: '🏮',
          label: 'Paper lantern',
          line: '{name} folds a little paper lantern for Kaguya to take home. Then the full moon comes.',
        },
        {
          icon: '📿',
          label: 'Friendship bracelet',
          line: '{name} braids a friendship bracelet for Kaguya’s wrist. Then the full moon comes.',
        },
      ],
    },
  ],
} satisfies StarterStory;
