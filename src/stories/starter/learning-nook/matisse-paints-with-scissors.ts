import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about Henri Matisse, guided by Bramble the hedgehog,
// who worries a lot, especially about getting things wrong: Matisse was born
// in France in 1869 and first trained to be a lawyer; when he was about
// twenty and ill in bed, his mother gave him a box of paints, and he fell in
// love with painting; he used bold, unexpected colours, such as green
// shadows on faces, and critics called him and his friends "Fauves," wild
// beasts; he painted The Dance, with figures dancing in a ring; when he was
// older he was very ill and often used a wheelchair or worked from bed, so
// standing at an easel was hard; he began "painting with scissors": helpers
// painted large sheets of paper with gouache, he cut shapes freehand, and
// helpers pinned them to the walls where he moved them until they felt
// right; his cut-outs include leaves, stars, birds and swimmers, the book
// Jazz, and The Snail, a spiral of coloured shapes; he designed a chapel in
// Vence, France, whose stained-glass windows came from cut-paper designs.
//
// Facts checked against: Museum of Modern Art, "Henri Matisse: The Cut-Outs";
// Tate, "Henri Matisse: The Cut-Outs" and "The Snail"; Musée Matisse, Nice;
// Britannica, "Henri Matisse" and "Fauvism."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Bramble. Uh-oh, mistakes!',
  'Henri, in France!',
  'In bed. Paints!',
  'Green faces! Wild!',
  'Dance, dance, dance!',
  'Hard to stand. Hmm...',
  'Snip, snip! Scissors!',
  'Shapes on the wall!',
  'A spiral! Windows!',
  'Wobbly is wonderful, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. I worry about making mistakes. Let’s meet an artist who found a new way: Henri Matisse!',
  'Henri grew up in France long ago. At first, he worked in an office.',
  'Once, he was sick in bed. His mum gave him a box of paints. He loved it!',
  'Henri painted with wild colours: green faces and red trees!',
  'He painted people dancing in a big circle, holding hands.',
  'When Henri got older, he was very sick, and standing up to paint was too hard.',
  'So he painted with scissors! He cut shapes out of bright paper. Snip, snip!',
  'Helpers pinned the shapes on his walls. He moved them until they looked just right.',
  'He made a snail spiral, and pretty coloured windows for a little church.',
  'His shapes were wobbly, and they were wonderful. Mine are too! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. I worry a lot, especially about making mistakes. When I worry, my prickles stick up! Today, let’s meet an artist who found a brand-new way to make art: Henri Matisse!',
  'Henri Matisse was born long ago, in 1869, in France. When he grew up, he studied to be a lawyer and worked in an office. He didn’t paint at all!',
  'When Henri was about twenty, he was sick in bed for a long time. His mother gave him a box of paints to cheer him up. He loved it so much, he decided to be an artist!',
  'Henri painted with wild, bright colours. He painted faces with green shadows and trees in red. Some people said he and his friends painted like wild beasts! He didn’t mind.',
  'Henri loved shapes that move. He painted a huge picture of people dancing in a circle, holding hands, called The Dance.',
  'When Henri got older, he was very sick, and he often had to use a wheelchair or stay in bed. Standing up to paint was too hard. Did he stop making art? No!',
  'He painted with scissors! Helpers painted big sheets of paper in bright colours. Henri cut out shapes: leaves, stars, birds and swimmers. Snip, snip!',
  'Helpers pinned the shapes on the walls of his room. Henri moved them around until they looked just right. His room looked like a garden!',
  'He made a big spiral of coloured squares called The Snail, and designed bright glass windows for a little chapel in France.',
  'Henri’s shapes were wobbly, and they were wonderful. A wobbly line can be the best line! My prickles are flat now. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. I worry a lot, especially about making mistakes. What if my drawing goes wrong? What if everyone laughs? When I worry, my prickles stick straight up! Today, let’s meet an artist who found a brand-new way to make art: Henri Matisse!',
  'Henri Matisse was born long ago, in 1869, in the north of France. When he grew up, he studied to be a lawyer and worked in an office, copying out papers. He didn’t paint at all!',
  'When Henri was about twenty, he was sick in bed for a long time. His mother gave him a box of paints to cheer him up. He later said that when he started painting, he felt like he was in paradise. He decided to be an artist!',
  'Henri painted with wild, bright colours that weren’t “real.” He painted faces with green shadows, trees in red and skies in pink. Some critics called him and his friends “Fauves,” which means wild beasts! He didn’t mind. He kept painting his way.',
  'Henri loved shapes that move. He painted a huge picture of people dancing in a ring, holding hands, on green grass under a blue sky. It’s called The Dance, and it looks like it’s spinning!',
  'When Henri got older, he was very sick after an operation, and he often had to use a wheelchair or work from his bed. Standing at an easel to paint was too hard. Did he stop making art? No!',
  'He found a new way: painting with scissors! Helpers painted big sheets of paper in bright colours. Henri cut out shapes freehand, without drawing them first: leaves, stars, birds, fish and swimmers. Snip, snip!',
  'Helpers pinned the shapes on the walls of his room. Henri pointed with a long stick, and they moved the shapes around until they looked just right. His bedroom walls looked like a garden or the sea!',
  'He made a big spiral of coloured shapes called The Snail, a picture book called Jazz, and designed bright stained-glass windows for a little chapel in Vence, in France, from his paper shapes.',
  'Henri’s shapes were wobbly, and they were wonderful. When something got hard, he found a new way, and a wobbly line became the best line! My prickles are flat now. Let’s cut out some shapes. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. I worry a lot, especially about making mistakes. What if my drawing goes wrong? What if everyone laughs? When I worry, my prickles stick straight up, and sometimes I don’t even start. Today, let’s meet an artist who found a brand-new way to make art when things got hard: Henri Matisse!',
  'Henri Matisse was born long ago, in 1869, in the north of France. His family sold grain and seeds. When he grew up, he studied to be a lawyer and worked in an office, copying out papers. He didn’t paint at all!',
  'When Henri was about twenty, he was sick in bed for a long time. His mother gave him a box of paints to cheer him up. He later said that when he started painting, he felt like he was in a kind of paradise. He decided to be an artist, even though his father wasn’t pleased!',
  'Henri painted with wild, bright colours that weren’t “real.” He painted faces with green stripes down the nose, trees in red and skies in pink. Some critics called him and his friends “Fauves,” which means wild beasts! He didn’t mind. He kept painting his way, and soon others copied him.',
  'Henri loved shapes that move. He painted a huge picture of five people dancing in a ring, holding hands, on green grass under a blue sky. It’s called The Dance, and it looks like it’s spinning right off the canvas!',
  'When Henri was in his seventies, he was very sick after an operation, and he often had to use a wheelchair or work from his bed. Standing at an easel to paint for hours was too hard. Did he stop making art? No!',
  'He found a new way: painting with scissors! Helpers painted big sheets of paper in bright colours with a paint called gouache. Henri cut out shapes freehand, without drawing them first: leaves, stars, birds, fish, seaweed and swimmers. Snip, snip! He said it was like carving straight into colour.',
  'Helpers pinned the shapes on the walls of his room. Henri pointed with a long stick, and they moved the shapes around, again and again, until they looked just right. Every pin hole shows that he kept changing his mind. His bedroom walls looked like a garden or the sea!',
  'He made a big spiral of coloured shapes called The Snail, a picture book called Jazz, and designed bright stained-glass windows for a little chapel in Vence, in France, from his paper shapes. The sun shines through them and paints the floor with colour.',
  'Henri’s shapes were wobbly, and they were wonderful. When something got hard, he didn’t give up. He found a new way, and a wobbly line became the best line! My prickles are flat now. Mistakes can turn into new shapes. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. I worry a lot, especially about making mistakes. What if my drawing goes wrong? What if everyone laughs? When I worry, my prickles stick straight up, and sometimes I don’t even start, because not starting feels safer. Today, let’s meet an artist who found a brand-new way to make art when things got hard: Henri Matisse!',
  'Henri Matisse was born long ago, in 1869, in the north of France. His family sold grain and seeds. When he grew up, he studied to be a lawyer and worked in an office, copying out papers. He didn’t paint at all, and nobody thought he would become one of the most famous artists of all time!',
  'When Henri was about twenty, he was sick in bed for a long time. His mother gave him a box of paints to cheer him up. He later said that when he started painting, he felt like he was in a kind of paradise. He decided to be an artist, even though his father wasn’t pleased, and went to Paris to learn.',
  'Henri painted with wild, bright colours that weren’t “real.” He painted faces with green stripes down the nose, trees in red and skies in pink, choosing colours for feelings, not for what things looked like. Some critics called him and his friends “Fauves,” which means wild beasts! He didn’t mind. He kept painting his way, and soon others copied him.',
  'Henri loved shapes that move. He painted a huge picture of five people dancing in a ring, holding hands, on green grass under a blue sky, with just three colours. It’s called The Dance, and it looks like it’s spinning right off the canvas!',
  'When Henri was in his seventies, he was very sick after an operation, and he often had to use a wheelchair or work from his bed. Standing at an easel to paint for hours was too hard. Did he stop making art? No! He called these years his second life.',
  'He found a new way: painting with scissors! Helpers painted big sheets of paper in bright colours with a paint called gouache. Henri cut out shapes freehand, without drawing them first: leaves, stars, birds, fish, seaweed and swimmers. Snip, snip! He said cutting straight into colour reminded him of a sculptor carving stone.',
  'Helpers pinned the shapes on the walls of his room. Henri pointed with a long stick, and they moved the shapes around, again and again, until they looked just right. You can still see the tiny pin holes, which show that he kept changing his mind. His bedroom walls became a garden, a lagoon, a sky full of birds.',
  'He made a big spiral of coloured shapes called The Snail, a picture book called Jazz, and designed a whole little chapel in Vence, in France, with bright stained-glass windows made from his paper shapes. The sun shines through them and paints the white floor with yellow, green and blue.',
  'Henri’s shapes were wobbly, and they were wonderful. When something got hard, he didn’t give up. He found a new way, and some people think his scissors art is his very best. My prickles are flat now. A mistake can turn into a new shape, and a wobbly line can be the best line. Goodnight, {name}.',
];

export default {
  id: 'matisse-paints-with-scissors',
  title: 'Matisse Paints with Scissors',
  mood: 'daytime',
  genre: 'learnArtists',
  blurb:
    'Bramble the hedgehog worries about mistakes, so she and {name} meet Henri Matisse, who started painting in bed, used wild colours that made people call him a wild beast, and, when standing to paint got too hard, picked up scissors and cut out stars, leaves, swimmers and a giant snail.',
  lesson:
    'True facts: Henri Matisse was born in France in 1869 and first trained as a lawyer; he began painting at about 20, when his mother gave him paints while he was ill; he used bold, non-realistic colours, and critics called him and his friends “Fauves” (wild beasts); he painted The Dance, a ring of dancers in three colours; in his seventies, after serious illness and surgery, he often used a wheelchair or worked from bed; he made “cut-outs” by cutting shapes freehand from paper painted with gouache, which assistants pinned and rearranged on his walls; his cut-out works include The Snail and the book Jazz, and he designed the Chapel of the Rosary in Vence with stained-glass windows based on cut-paper designs. Also: when something gets hard, you can find a new way.',
  artStyle:
    'Bold, joyful cut-paper picture-book art in watercolour and ink with a gentle nod to Matisse’s cut-outs (never copying his works exactly), in the Lullumi Storybook Galaxy look (Day mode), with a cut-out palette: cobalt blue, lemon yellow, coral red, leaf green and bright white, with a little border of cut-paper leaves and stars. Bramble is a small brown hedgehog with a soft cream face whose prickles stick up when she worries and lie flat when she is calm. Matisse is shown with warmth and dignity as a kind older man with a white beard and glasses, sometimes in a wheelchair or propped up in bed, always busy making. The pages show Bramble with prickles up, young Henri at an office desk, Henri sick in bed opening a paint box, wild green and red faces, dancers in a ring, Henri in a wheelchair thinking, big scissors snipping painted paper, walls covered in pinned shapes, a spiral snail and colourful chapel windows, and Bramble cutting wobbly shapes with the child.',
  scenes: [
    'Bramble the hedgehog with her prickles sticking up, staring at a blank page; the child sitting beside her with crayons.',
    'Young Henri long ago at an office desk in France, copying papers, looking a little bored.',
    'Henri sick in bed, opening a box of paints his mother has given him, his face lighting up.',
    'Henri painting a portrait with a green stripe down the nose and red trees, critics gasping.',
    'A ring of dancers holding hands, spinning on green grass under a deep blue sky.',
    'Older Henri in a wheelchair by a sunny window, thinking, with big sheets of coloured paper nearby.',
    'Henri cutting shapes freehand with big scissors: a leaf, a star, a bird, a swimmer, coloured scraps falling.',
    'Helpers pinning paper shapes all over the walls of a bright room while Henri points with a long stick.',
    'A big spiral of coloured paper shapes like a snail, and sunlight shining through bright chapel windows onto a white floor.',
    'Bramble and the child snipping wobbly paper stars and leaves, Bramble’s prickles lying flat and happy.',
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
      ask: 'Henri hands {name} a brush. Which wild colour should {name} paint a face: green, or purple?',
      options: [
        {
          icon: '🟢',
          label: 'Green',
          line: '{name} paints a face with a green nose. Henri laughs. Wild and wonderful! Then he starts painting dancers.',
        },
        {
          icon: '🟣',
          label: 'Purple',
          line: '{name} paints a face with purple cheeks. Henri laughs. Wild and wonderful! Then he starts painting dancers.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which shape should {name} cut out for Henri’s wall: a wiggly leaf, or a bright star?',
      options: [
        {
          icon: '🍃',
          label: 'Wiggly leaf',
          line: '{name} snips a wiggly leaf. It’s a bit wobbly. Henri says it’s perfect, and a helper pins it up.',
        },
        {
          icon: '⭐',
          label: 'Bright star',
          line: '{name} snips a bright star with one wonky point. Henri says it’s perfect, and a helper pins it up.',
        },
      ],
    },
  ],
  voice: 'feelings-song',
  touches: ['oops-to-wow', 'feelings-strategy', 'draw-your-way'],
} satisfies StarterStory;
