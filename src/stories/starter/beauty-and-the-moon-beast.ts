import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Beauty loves books and stars.',
  'Papa picks a star-rose.',
  'ROAR! A big Beast!',
  'The Beast is grumbly.',
  'He feeds the birds. Kind!',
  '{name} says please. Thank you!',
  'Beauty goes home.',
  'The roses droop. Oh no!',
  'The Beast is sad.',
  '“You are my friend.”',
  'Sparkle! The roses bloom!',
  'Friends forever. Goodnight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Beauty loves books and stars. Her friends {name} and Lumi love them too.',
  'Papa gets lost. He finds a castle on the moon and picks one star-rose.',
  'ROAR! A big, shaggy Beast. “That is my only rose!”',
  'Beauty comes to keep the Beast company. He is very grumbly.',
  'But the Beast feeds the moon birds. He is kind, just shy.',
  '{name} shows him how to say please and thank you.',
  'Beauty misses Papa. The Beast lets her go home for a visit.',
  'In a magic mirror, she sees the star-roses drooping.',
  'They hurry back. The Beast sits in the garden, very sad.',
  '“You are my dear friend,” says Beauty. “Just as you are.”',
  'Sparkle! The roses bloom, and the castle glows!',
  'Now nobody is lonely. Friends forever. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Beauty loves books and stargazing. Her best friends {name} and Lumi the fox love them too.',
  'One night, Papa gets lost in a starry fog. He finds a castle on a lonely moon and picks one glowing star-rose for Beauty.',
  'ROAR! Out comes a big, shaggy Beast. “That is my only rose! Please, someone come and keep me company.”',
  'So Beauty, {name} and Lumi go to the castle. The Beast is grumbly. He slurps his soup and hides in corners.',
  'But they see him feeding the moon birds and singing to the roses. He isn’t mean. He’s just very shy.',
  '{name} shows the Beast how to say please and thank you, and how to use a napkin. The Beast laughs a big, rumbly laugh.',
  'One day, Beauty misses Papa. “Go and visit,” says the Beast. “Take this magic mirror. Come back if you want to.”',
  'At home, Beauty looks in the mirror. Oh no! The star-roses are drooping, and the Beast looks so lonely.',
  'They hurry back to the moon. The Beast is sitting in the garden, with his big head in his paws.',
  'Beauty hugs him. “You are my dear friend. I like you just as you are, fur and all.”',
  'Sparkle! The star-roses bloom, the castle glows, and the Beast smiles the biggest smile on the moon.',
  'Papa visits, and so do all their friends. Nobody on the moon is lonely anymore. Goodnight!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Beauty loves two things most in the world: books and stargazing. Her best friends {name} and Lumi the fox love them too, and they spend every evening reading under the stars together.',
  'One night, Beauty’s papa gets lost in a thick starry fog. He finds a castle on a lonely moon, where a warm supper is waiting for him, and on his way out he picks one glowing star-rose for Beauty.',
  'ROAR! Out stomps a big, shaggy Beast with horns and enormous paws. “That is my only rose! I share my supper and you take my rose? Please, someone must come and keep me company.”',
  'So Beauty, {name} and Lumi go to live at the castle for a while. At first the Beast is very grumbly. He slurps his soup, wipes his mouth on his fur, and hides in dark corners.',
  'But slowly they notice things. The Beast feeds the moon birds every morning. He sings softly to his roses every night. He isn’t mean at all. He’s just shy, because everyone always runs away from him.',
  '{name} teaches the Beast to say please and thank you, and how to use a napkin instead of his fur. They read stories together, and the Beast laughs a big, rumbly laugh that shakes the teacups.',
  'One day, Beauty feels homesick for her papa. “Go and visit him,” says the Beast. “Take this magic mirror to look at the castle. And come back, if you want to.”',
  'At home, Beauty looks into the magic mirror. Oh no! The star-roses are drooping, and the Beast is sitting all alone, looking very lonely.',
  'They hurry back to the moon as fast as they can. They find the Beast in the garden among the drooping roses, with his big head resting in his paws.',
  'Beauty hugs him tight. “You are my dear friend. I don’t care that you are big and shaggy. I like you just as you are, fur and all.”',
  'Sparkle! The star-roses lift their heads and bloom, the whole castle glows with golden light, and the Beast smiles the biggest, happiest smile on the moon.',
  'Papa comes to visit, and so do all their friends. They read stories in the garden every evening, and nobody on that moon is ever lonely again. Goodnight!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Beauty loves two things most in the world: books and stargazing. Her best friends {name} and Lumi the fox love them too, and they spend every evening reading under the stars together, wrapped in a big blanket.',
  'One night, Beauty’s papa gets lost in a thick starry fog. He finds a castle on a lonely moon, where a warm supper is waiting just for him, and on his way out he picks one glowing star-rose to bring home for Beauty.',
  'ROAR! Out stomps a big, shaggy Beast with curly horns and enormous paws. “That is my only rose! I share my supper and you take my rose? Please, someone must come and keep me company.”',
  'So Beauty, {name} and Lumi go to live at the castle for a while. At first the Beast is very grumbly. He slurps his soup, wipes his mouth on his fur, and hides in dark corners whenever they look at him.',
  'But slowly they notice things. The Beast feeds the moon birds every morning. He sings softly to his roses every night. He isn’t mean at all. He’s just very shy, because everyone always runs away from him.',
  '{name} teaches the Beast to say please and thank you, and how to use a napkin instead of his fur. They read stories together by the fire, and the Beast laughs a big, rumbly laugh that shakes the teacups.',
  'One day, Beauty feels homesick for her papa. “Go and visit him,” says the Beast quietly. “Take this magic mirror, so you can look at the castle. And come back, if you want to.”',
  'At home, Beauty looks into the magic mirror. Oh no! The star-roses are drooping, the windows are dark, and the Beast is sitting all alone, looking lonelier than ever.',
  'They hurry back to the moon as fast as they can. They find the Beast in the garden among the drooping roses, with his big head resting sadly in his paws.',
  'Beauty hugs him tight. “You are my dear friend. I don’t care that you are big and shaggy and slurp your soup. I like you just as you are, fur and all.”',
  'Sparkle! The star-roses lift their heads and bloom, the whole castle glows with golden light, and the Beast smiles the biggest, happiest smile on the moon. He doesn’t need to be anyone else.',
  'Papa comes to visit, and so do all their friends. They read stories in the garden every evening, and nobody on that moon is ever lonely again. The Beast always says please. Goodnight!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Beauty loves two things most in the world: books and stargazing. Her best friends {name} and Lumi the fox love them too, and they spend every evening reading under the stars together, wrapped in a big patchwork blanket.',
  'One night, Beauty’s papa gets lost in a thick starry fog. He finds a castle on a lonely moon, where a warm supper is waiting just for him, and on his way out he picks one glowing star-rose to bring home as a present for Beauty.',
  'ROAR! Out stomps a big, shaggy Beast with curly horns and enormous paws. “That is my only rose! I share my supper and you take my rose? Please, someone must come and keep me company, at least for a while.”',
  'So Beauty, {name} and Lumi go to live at the castle for a while. At first the Beast is very grumbly. He slurps his soup, wipes his mouth on his fur, and hides in dark corners whenever anyone looks at him.',
  'But slowly they notice things. The Beast feeds the moon birds every morning. He sings softly to his roses every night. He isn’t mean at all. He’s just very shy, because everyone he has ever met has run away from him.',
  '{name} teaches the Beast to say please and thank you, and how to use a napkin instead of his fur. They read stories together by the crackling fire, and the Beast laughs a big, rumbly laugh that shakes all the teacups.',
  'One day, Beauty feels homesick for her papa. “Go and visit him,” says the Beast quietly. “Take this magic mirror, so you can look at the castle whenever you like. And come back, if you want to.”',
  'At home, Beauty looks into the magic mirror. Oh no! The star-roses are drooping, the windows are dark, and the Beast is sitting all alone in the garden, looking lonelier than ever before.',
  'They hurry back to the moon as fast as they can. They find the Beast in the garden among the drooping roses, with his big shaggy head resting sadly in his paws.',
  'Beauty hugs him tight. “You are my dear friend. I don’t care that you are big and shaggy and slurp your soup. What matters is your kind heart. I like you just as you are, fur and all.”',
  'Sparkle! The star-roses lift their heads and bloom, the whole castle glows with golden light, and the Beast smiles the biggest, happiest smile on the moon. He doesn’t need to be anyone else at all.',
  'Papa comes to visit, and so do all their friends. They read stories in the garden every evening, and nobody on that moon is ever lonely again. The Beast always says please, and almost never slurps. Goodnight!',
];

export default {
  id: 'beauty-and-the-moon-beast',
  title: 'Beauty and the Moon Beast',
  mood: 'bedtime',
  genre: 'fairytales',
  source: {
    tale: 'Beauty and the Beast',
    origin: 'Jeanne-Marie Leprince de Beaumont, France, 1756',
  },
  blurb:
    'A big, grumbly Beast lives alone on a moon with his star-roses, until Beauty, {name} and Lumi discover the shy, gentle friend hiding under all that fur.',
  lesson: 'Look for the kind heart inside; being yourself is enough to be loved.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: deep indigo and violet skies, a cozy old castle on a small lonely moon, a garden of glowing star-roses, warm candlelight, rounded friendly shapes and a calm, cozy mood. Lumi is a small orange fox with a softly glowing tail. The Beast is big, shaggy and brown with curly horns and soft, shy eyes: huggable, never scary.',
  scenes: [
    'Beauty, the child and Lumi reading books under the stars on a patchwork blanket.',
    'Papa in a starry fog, finding a castle on a lonely moon and picking one glowing star-rose.',
    'The big shaggy Beast stomping out, holding up a paw; Papa looking sorry.',
    'Beauty, the child and Lumi at a long table; the Beast slurping soup and peeking from a corner.',
    'The Beast gently feeding moon birds and singing to his roses.',
    'The child showing the Beast how to use a napkin; everyone laughing by the fire.',
    'The Beast handing Beauty a magic mirror at the castle door.',
    'Beauty at home looking into the mirror, seeing drooping roses and a lonely Beast.',
    'The friends hurrying into the garden; the Beast sitting among drooping roses.',
    'Beauty hugging the Beast; the child and Lumi joining in.',
    'The star-roses blooming, the castle glowing gold, the Beast smiling.',
    'Everyone reading stories in the glowing garden; Papa visiting; the child yawning.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'How should {name} help the shy Beast feel welcome: give him a big friendly wave, or save him a seat at the table?',
      options: [
        {
          icon: '👋',
          label: 'A friendly wave',
          line: '{name} gives the Beast a big, friendly wave. A huge furry paw waves back, just a little.',
        },
        {
          icon: '🪑',
          label: 'Save him a seat',
          line: '{name} pulls out a chair and pats it. After a long while, the Beast sits down.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Which book should {name} read with the Beast next: a funny one about a dancing pig, or one about the stars?',
      options: [
        {
          icon: '🐷',
          label: 'The dancing pig',
          line: '{name} reads about a dancing pig, and the Beast gets up and does a twirl. The teacups rattle.',
        },
        {
          icon: '🔭',
          label: 'The stars',
          line: '{name} reads about the stars, and the Beast points out his favourite one through the window.',
        },
      ],
    },
  ],
} satisfies StarterStory;
