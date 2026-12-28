import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Catch the star-ball, {name}!',
  'Plop! It falls in the pond.',
  'A frog! “I can help.”',
  '“I promise!” Then she runs.',
  'Knock, knock! It’s the frog.',
  '“A promise is a promise.”',
  'Be a good friend.',
  'Share supper. Yum!',
  'Hop, hop! Ribbit!',
  '“I’m sorry, Frog.”',
  'Sparkle! A prince!',
  'Friends keep promises. Goodnight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Princess Marigold, {name} and Lumi play catch by a pond. Their ball is made of starlight, so it glows!',
  'Oops! The ball bounces too high. Plop! It falls into the deep pond. Marigold starts to cry.',
  'A little frog pops up. “I can get your ball,” he says. “But you have to promise to be my friend and share your dinner with me.”',
  '“I promise!” says Marigold. So the frog dives down and gets the ball. But Marigold takes it and runs away! She forgets all about her promise.',
  'That night, they are eating dinner in the castle. Knock, knock! Who is at the door? It’s the frog! “Princess, you promised!”',
  'The King says, “A promise is a promise. You have to do what you said.” But Marigold makes a face. “He’s all wet!”',
  '{name} whispers, “How would you feel if a friend forgot about you?” Marigold thinks. She would feel sad.',
  'So Marigold lets the frog sit at the table and shares her dinner. He is funny! He catches peas in the air with his long tongue!',
  'After dinner, the frog shows them how to hop like frogs. Ribbit! Marigold laughs and laughs.',
  'At bedtime, Marigold says to the frog, “I’m sorry I ran away. You really are my friend.”',
  'Sparkle! The frog turns into a prince! “A magic spell made me a frog,” he says. “You kept your promise, and that broke the spell!”',
  'Now they all play by the pond every day. And Marigold always keeps her promises. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Princess Marigold, {name} and Lumi the fox play catch by the moon pond with a glowing star-ball. The ball is made of starlight.',
  'Oops! The ball bounces too high, and plop! It sinks into the deep moon pond. Marigold starts to cry.',
  'A little green frog pops up. “I can fetch your ball, if you promise to be my friend and share your supper.”',
  '“I promise!” says Marigold quickly. The frog dives and brings it back. But Marigold grabs it and runs off. She forgets all about her promise.',
  'That night, at supper, there’s a knock at the castle door. Knock, knock! “Princess, you promised!” It’s the frog.',
  'The King says, “A promise is a promise. You have to do what you said.” But Marigold frowns. “He’s wet and slimy!”',
  '{name} whispers, “How would you feel if a friend forgot all about you?” Marigold thinks about that. She would feel very sad.',
  'So she lets the frog sit at the table and shares her supper. He catches peas in the air with his long tongue!',
  'After supper, the frog teaches everyone to hop and sing croaky songs. Ribbit! Marigold laughs until her crown falls off.',
  'At bedtime, Marigold reads the frog a story. “I’m sorry I ran away,” she says. “You really are my friend.”',
  'Sparkle! The frog turns into a prince! “I was under a spell,” he says. “You kept your promise, and that broke it!”',
  'Now they play by the moon pond every day, and Marigold always keeps her promises. Goodnight!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In a castle on the moon, Princess Marigold, {name} and Lumi the fox play catch beside the moon pond with a ball that glows like a star.',
  'Oops! Marigold throws the ball too high. Plop! It sinks down, down, down into the deep, dark moon pond. Marigold sits on the grass and starts to cry.',
  'A little green frog with big golden eyes pops up. “I can fetch your ball,” he says. “But first you must promise to be my friend, share your supper and read me a bedtime story.”',
  '“Yes, yes, I promise!” says Marigold quickly. The frog dives and brings the ball back. But Marigold grabs it and runs off to the castle, without even saying thank you.',
  'That night, at supper, there’s a knock at the castle door. Knock, knock, splish! “Princess Marigold, you promised!” It’s the little frog, dripping on the doormat.',
  'The King puts down his spoon. “A promise is a promise, my dear.” But Marigold frowns. “He’s wet and slimy, and he’s only a frog!”',
  '{name} leans over and whispers, “How would you feel if a friend made you a promise and then forgot all about you?” Marigold thinks about that for a long time.',
  'So she lets the frog sit at the table and shares her supper. He catches peas in the air with his long tongue, thwip, thwip, thwip, and everyone giggles.',
  'After supper, the frog teaches everyone to hop like frogs and sing croaky songs. Ribbit, ribbit! Marigold laughs so hard her crown falls off.',
  'At bedtime, Marigold reads the frog a story, just like she promised. Then she says, “I’m sorry I ran away. You’re not only a frog. You’re my friend.”',
  'Sparkle! In a swirl of stardust, the frog turns into a prince with a big grin. “I was under a spell,” he says. “A kept promise was the only thing that could break it!”',
  'Now Marigold, the prince, {name} and Lumi play by the moon pond every day, and the prince still hops everywhere for fun. And Marigold always keeps her promises. Goodnight!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In a castle on the moon, Princess Marigold, {name} and Lumi the fox play catch beside the moon pond with a ball that glows like a little star.',
  'Oops! Marigold throws the ball much too high. Plop! It sinks down, down, down into the deep, dark moon pond. Marigold sits down on the grass and starts to cry.',
  'A little green frog with big golden eyes pops up between the lily pads. “I can fetch your ball,” he says. “But first you must promise to be my friend, share your supper and read me a bedtime story.”',
  '“Yes, yes, I promise!” says Marigold quickly, not really thinking. The frog dives and brings the ball back. But Marigold grabs it and runs off to the castle, without even saying thank you.',
  'That night, at supper, there’s a knock at the castle door. Knock, knock, splish! “Princess Marigold, you promised!” It’s the little frog, dripping all over the doormat.',
  'The King puts down his spoon. “A promise is a promise, my dear.” But Marigold folds her arms and frowns. “He’s wet and slimy, and he’s only a frog!”',
  '{name} leans over and whispers, “How would you feel if a friend made you a promise and then forgot all about you?” Marigold thinks about that for a long, quiet time.',
  'So she lets the frog sit at the table and shares her supper. He catches peas in the air with his long tongue, thwip, thwip, thwip, and soon everyone at the table is giggling.',
  'After supper, the frog teaches everyone to hop like frogs and sing croaky songs. Ribbit, ribbit! Even the King joins in. Marigold laughs so hard her crown falls off.',
  'At bedtime, Marigold reads the frog a story, just like she promised. Then she says, “I’m sorry I ran away. You’re not only a frog. You’re a really good friend.”',
  'Sparkle! In a swirl of stardust, the frog turns into a prince with a big grin. “I was under a spell,” he says. “A kept promise was the only thing in the world that could break it!”',
  'Now Marigold, the prince, {name} and Lumi play by the moon pond every day, and the prince still hops everywhere just for fun. And Marigold always, always keeps her promises. Goodnight!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In a castle on the moon, Princess Marigold, {name} and Lumi the fox play catch beside the moon pond with a ball that glows like a little star, leaving trails of light as it flies.',
  'Oops! Marigold throws the ball much too high. Plop! It sinks down, down, down into the deep, dark moon pond and disappears. Marigold sits down on the grass and starts to cry.',
  'A little green frog with big golden eyes pops up between the lily pads. “I can fetch your ball,” he says politely. “But first you must promise to be my friend, share your supper and read me a bedtime story.”',
  '“Yes, yes, I promise!” says Marigold quickly, not really thinking about it. The frog dives and brings the ball back. But Marigold grabs it and runs off to the castle, without even saying thank you.',
  'That night, at supper, there’s a knock at the castle door. Knock, knock, splish! “Princess Marigold, you promised!” It’s the little frog, dripping all over the royal doormat.',
  'The King puts down his spoon. “A promise is a promise, my dear.” But Marigold folds her arms and frowns. “He’s wet and slimy, and he’s only a frog! Why should I keep a promise to a frog?”',
  '{name} leans over and whispers, “How would you feel if a friend made you a promise and then forgot all about you?” Marigold thinks about that for a long, quiet time, while the frog waits.',
  'So she lets the frog sit at the table and shares her supper. He catches peas in the air with his long tongue, thwip, thwip, thwip, and soon everyone at the table is giggling into their napkins.',
  'After supper, the frog teaches everyone to hop like frogs and sing croaky songs. Ribbit, ribbit! Even the King joins in, very badly. Marigold laughs so hard her crown falls off and rolls under the table.',
  'At bedtime, Marigold reads the frog a story, just like she promised. Then she says, “I’m sorry I ran away. You’re not only a frog. You’re a really good friend, and I should have kept my word.”',
  'Sparkle! In a swirl of stardust, the frog turns into a prince with a big, froggy grin. “I was under a spell,” he says. “A kept promise was the only thing in the whole world that could break it!”',
  'Now Marigold, the prince, {name} and Lumi play by the moon pond every day, and the prince still hops everywhere just for fun. And Marigold always, always keeps her promises, even the small ones. Goodnight!',
];

export default {
  id: 'princess-and-the-moon-pond-frog',
  title: 'The Princess and the Moon-Pond Frog',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'The Frog King', origin: 'The Brothers Grimm, Germany, 1812' },
  blurb:
    'A little frog fetches Princess Marigold’s glowing star-ball from the moon pond, and {name} helps her learn why a promise, even to a frog, is worth keeping.',
  lesson: 'Keep your promises, and be kind to everyone, even when they are different from you.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: deep indigo and violet skies, a little castle on the moon, a silver moon pond with glowing lily pads, a ball that shines like a star, warm candlelit rooms, rounded friendly shapes and a calm, cozy mood. Lumi is a small orange fox with a softly glowing tail. The frog is small and green with big golden eyes and a cheeky smile.',
  scenes: [
    'Princess Marigold, the child and Lumi playing catch with a glowing star-ball beside a silver moon pond.',
    'The ball plopping into the dark pond; Marigold crying on the grass.',
    'A little green frog with golden eyes popping up between glowing lily pads.',
    'The frog bringing the ball back; Marigold running off to the castle; the child looking back at the frog.',
    'A dripping frog at the castle door at supper time.',
    'The King with his spoon down; Marigold frowning with folded arms.',
    'The child whispering to Marigold; the frog waiting patiently.',
    'The frog at the supper table catching peas with his tongue; everyone giggling.',
    'Everyone hopping and singing; Marigold’s crown falling off.',
    'Marigold reading a bedtime story to the frog on her pillow.',
    'A swirl of stardust; the frog becoming a grinning prince.',
    'Marigold, the prince, the child and Lumi hopping beside the moon pond; the child yawning.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'How should {name} help the little frog feel welcome at supper: give him a teacup to sit in, or a tiny napkin?',
      options: [
        {
          icon: '☕',
          label: 'A teacup seat',
          line: '{name} pulls a teacup up to the table. It’s just the right size for a frog.',
        },
        {
          icon: '🧻',
          label: 'A tiny napkin',
          line: '{name} folds a tiny napkin, just the right size for a frog, and sets it by Marigold’s plate.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} and the frog play before bedtime: leapfrog, or a croaky singing contest?',
      options: [
        {
          icon: '🐸',
          label: 'Leapfrog',
          line: '{name} plays leapfrog with the real frog, who wins every single time.',
        },
        {
          icon: '🎤',
          label: 'Croaky singing',
          line: '{name} sings the croakiest song ever, and the frog says it’s the best he’s ever heard.',
        },
      ],
    },
  ],
} satisfies StarterStory;
