import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sugar shack time!',
  'Drip, drip, sap!',
  'Hot syrup. Yum!',
  'Oh no! No snow!',
  'Ice? Slush? Splash!',
  'Syrup is ready!',
  'Oh, Félix.',
  '{name} sees a snowy nose.',
  'Snow! Pour, roll!',
  'Sticky taffy! Yum!',
  'Sweet spring!',
  'Sticky Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are in Canada with Félix. It is spring, so they visit a little house in the woods. This is where people make maple syrup.',
  'Sweet water called sap drips out of the maple trees. They boil the sap in a big pot until it turns into syrup.',
  'Here is the best part! When you pour hot syrup on cold snow, it turns into sticky candy. It’s called maple taffy!',
  'But today it is warm and sunny. All the snow in the yard has melted! How can they make taffy now?',
  'They try ice cubes, but the syrup slides off. They try wet slush. Splash! That doesn’t work either.',
  'Now the hot syrup is ready. Everyone has a stick and is waiting for taffy.',
  '“We have no snow, so we can’t make taffy,” says Félix. He looks sad.',
  'Then {name} sees Lumi, who just had a nap. There is snow on Lumi’s nose! Where did it come from?',
  'They follow Lumi’s paw prints behind the house. The sun can’t get there, so there is still a big pile of clean snow!',
  'They pour the hot syrup on the cold snow. It gets thick and sticky! They roll it up on sticks. Yum!',
  'Everyone eats sweet, sticky taffy. Félix eats three!',
  'Lumi eats some too. Oh no! The taffy is stuck on every whisker!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Quebec, in Canada, when spring comes, families visit a cabane à sucre, a sugar shack in the maple woods.',
  'Sweet sap drips from the maple trees into buckets. In the shack, it boils and bubbles until it turns into golden maple syrup.',
  'The best part is maple taffy! You pour hot syrup on clean snow, and it turns chewy. Then you roll it up on a stick. Félix can’t wait!',
  'But today is the first warm day of spring. The sun is shining, and all the snow in the yard has melted!',
  'They try ice cubes, but the syrup slides off. They try slushy snow from a puddle. Splash! It turns into syrup soup!',
  'The syrup is bubbling and ready. Everyone is holding a stick, waiting.',
  '“No snow, no taffy,” says Félix sadly, holding his empty stick.',
  'Then {name} notices something small. Lumi has just woken up from a nap, and Lumi’s nose is covered in snow!',
  'They follow Lumi’s paw prints behind the shack. In the cool shade of a big pine tree, there’s still a pile of clean snow!',
  'They pour lines of hot syrup on the snow. Wait, wait… now roll it on a stick! Sticky, chewy maple taffy!',
  'Everyone shares taffy in the sunshine. Félix has three, and his cheeks are very sticky.',
  'Then Lumi tries some too, and gets taffy stuck on every single whisker. Everyone laughs!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Quebec, in Canada, when spring begins, families visit a cabane à sucre, a sugar shack in the maple woods, for food, music and fun.',
  'Sweet, clear sap drips from little taps in the maple trees into buckets. In the shack, it boils and bubbles for hours until it turns into golden maple syrup.',
  'The best part is maple taffy! You pour lines of hot syrup on clean, cold snow, and it turns soft and chewy. Then you roll it up on a wooden stick. Félix can’t wait!',
  'But today is the first warm day of spring. The sun is shining, birds are singing, and all the snow in the yard has melted into puddles!',
  'They try a bowl of ice cubes, but the syrup slides right off. They try slushy snow from a puddle. Splash! It turns into syrup soup!',
  'In the shack, the syrup is bubbling and ready. Everyone is holding a wooden stick, waiting and waiting.',
  '“No snow, no taffy,” says Félix sadly, holding his empty stick.',
  'Then {name} notices something small. Lumi has just woken up from a nap, and Lumi’s nose is covered in fresh white snow!',
  'They follow Lumi’s paw prints behind the shack. In the cool shade of a big pine tree, where the sun can’t reach, there’s still a big pile of clean snow!',
  'They pour lines of hot syrup on the snow. Wait, wait… now roll it up on a stick! Sticky, chewy, golden maple taffy!',
  'Everyone shares taffy in the spring sunshine while a fiddler plays. Félix has three, and his cheeks are very, very sticky.',
  'Then Lumi tries some too, and gets taffy stuck on every single whisker. Everyone laughs as Lumi licks and licks!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Quebec, in Canada, when spring begins, families visit a cabane à sucre, a sugar shack in the maple woods, for pancakes, music and lots of maple fun.',
  'Sweet, clear sap drips from little taps in the maple trees into metal buckets. In the shack, it boils and bubbles for hours and hours until it turns into thick, golden maple syrup.',
  'The best part is maple taffy! You pour lines of hot syrup onto clean, cold snow, and it turns soft and chewy. Then you roll it up on a wooden stick, like a lollipop. Félix can’t wait!',
  'But today is the first warm day of spring. The sun is shining, the birds are singing, and all the snow in the yard has melted into muddy puddles!',
  'They try a bowl of ice cubes from the freezer, but the syrup slides right off. They try slushy snow from a puddle. Splash! It turns into syrup soup!',
  'In the shack, the syrup is bubbling and ready, smelling sweet and warm. Everyone is holding a wooden stick, waiting and waiting.',
  '“No snow, no taffy,” says Félix sadly, holding his empty stick. “Spring came too soon.”',
  'Then {name} notices something small. Lumi has just woken up from a nap somewhere, and Lumi’s nose is covered in fresh white snow!',
  'They follow Lumi’s paw prints behind the shack. In the cool shade of a big pine tree, where the sun can’t reach, there’s still a big pile of clean, sparkly snow!',
  'They pour lines of hot syrup on the snow. Wait, wait, wait… now roll it up on a stick! Sticky, chewy, golden maple taffy!',
  'Everyone shares taffy in the spring sunshine while a fiddler plays a bouncy tune. Félix has three, and his cheeks are very, very sticky.',
  'Then Lumi tries some too, and gets taffy stuck on every single whisker, so Lumi’s face looks like a sweet, shiny sun. Everyone laughs as Lumi licks and licks!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Quebec, in Canada, when spring begins, families visit a cabane à sucre, a sugar shack in the maple woods, for pancakes, music and lots of maple fun. It’s called sugaring season.',
  'Sweet, clear sap drips from little taps in the maple trees into metal buckets. In the shack, it boils and bubbles for hours and hours until it turns into thick, golden maple syrup. It takes about forty buckets of sap to make one bucket of syrup!',
  'The best part is maple taffy! You pour lines of hot syrup onto clean, cold snow, and it turns soft and chewy. Then you roll it up on a wooden stick, like a lollipop. Félix has been waiting all year.',
  'But today is the first warm day of spring. The sun is shining, the birds are singing, and all the snow in the yard has melted into big, muddy puddles!',
  'They try a bowl of ice cubes from the freezer, but the syrup slides right off. They try slushy snow from a puddle. Splash! It turns into syrup soup, and Félix’s boots get very wet.',
  'In the shack, the syrup is bubbling and ready, smelling sweet and warm. Everyone is holding a wooden stick, waiting and waiting.',
  '“No snow, no taffy,” says Félix sadly, holding his empty stick. “Spring came too soon this year.”',
  'Then {name} notices something small. Lumi has just woken up from a nap somewhere, and Lumi’s nose is covered in fresh white snow!',
  'They follow Lumi’s paw prints behind the shack. In the cool shade of a big pine tree, where the warm sun can’t reach, there’s still a big pile of clean, sparkly snow!',
  'They pour lines of hot syrup on the snow. Wait, wait, wait… now roll it up on a stick! Sticky, chewy, golden maple taffy, the best they’ve ever tasted!',
  'Everyone shares taffy in the spring sunshine while a fiddler plays a bouncy tune and people tap their feet. Félix has three, and his cheeks are very, very sticky.',
  'Then Lumi tries some too, and gets taffy stuck on every single whisker, so Lumi’s face looks like a sweet, shiny sun. Everyone laughs as Lumi licks and licks and licks!',
];

export default {
  id: 'maple-taffy-on-the-snow',
  title: 'Maple Taffy on the Snow',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'At a sugar shack in Quebec, Félix can’t wait to make maple taffy by pouring hot syrup on snow. But it’s the first warm day of spring, and all the snow has melted!',
  lesson: 'When you’re stuck, a small clue can show you the way.',
  artStyle:
    'Cozy, bright Canadian picture-book art with soft gouache and a spring glow: a wooden sugar shack in a maple forest in Quebec with steam rising from the chimney, metal buckets hanging on maple trees, muddy puddles and patches of grass in a sunny yard, a big pine tree with a pile of sparkly snow in its shade, families in plaid jackets and wool hats, a fiddler, lines of golden syrup on snow rolled onto wooden sticks. Cheerful, sweet and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A wooden sugar shack in a maple forest.',
    'Sap dripping into buckets; syrup boiling in the shack.',
    'Félix with a wooden stick, dreaming of taffy.',
    'A sunny yard full of puddles; no snow.',
    'Syrup sliding off ice cubes; slush turning to syrup soup.',
    'Everyone waiting with sticks by the bubbling pot.',
    'Félix holding an empty stick.',
    'Lumi waking up with a snowy nose.',
    'Snow in the shade of a big pine tree behind the shack.',
    'Pouring syrup on the snow and rolling taffy on sticks.',
    'Everyone sharing taffy while a fiddler plays.',
    'Lumi with taffy stuck on every whisker.',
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
      ask: 'What should {name} have with maple syrup first: fluffy pancakes, or baked beans?',
      options: [
        {
          icon: '🥞',
          label: 'Pancakes',
          line: '{name} eats fluffy pancakes dripping with syrup. Mmm!',
        },
        {
          icon: '🫘',
          label: 'Baked beans',
          line: '{name} tries sweet maple baked beans. Surprisingly yummy!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Where should {name} look for snow: up on the roof, or in the cold car trunk?',
      options: [
        {
          icon: '🏠',
          label: 'On the roof',
          line: '{name} looks up at the roof. Just shiny, wet shingles.',
        },
        {
          icon: '🚗',
          label: 'In the trunk',
          line: '{name} peeks in the trunk. Just boots and a soggy mitten.',
        },
      ],
    },
  ],
} satisfies StarterStory;
