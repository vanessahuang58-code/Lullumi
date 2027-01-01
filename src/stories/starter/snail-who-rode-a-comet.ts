import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shelby the snail. “Look!”',
  'A comet! Zoom!',
  '{name}, Luna, Shelby. Up!',
  'Rings! Wheee!',
  'Shh. A quiet moon.',
  'Slow, slow, silver.',
  'Fwump! Stuck!',
  'Pink, pink, pink.',
  '{name} sees silver!',
  'Slow, slow. Out!',
  'Home again.',
  'Small, slow, far!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Shelby is a snail. She’s very slow, because she stops to look at everything. “Ooh, look!” she says.',
  'One day, a comet flies over the garden. A comet is a ball of ice with a long, bright tail. “Hurry!” he says. “I go fast! I never stop!”',
  '“Can we ride on you?” asks {name}. “Yes, but hurry!” says the comet. So {name}, Luna the star pup and Shelby all climb on. Up they go!',
  'They fly by a planet with rings around it. “Wait! Look!” says Shelby. She slides all the way around on a ring. Wheee!',
  'Then they stop at a very quiet moon. Luna barks, but it comes out very soft. All they can hear is Shelby eating her lettuce. Crunch!',
  'Shelby goes for a slow walk on the comet. She looks at all the ice. Snails leave a shiny line behind them, so now there’s a shiny line!',
  '“Look how fast I can go!” says the comet. He goes faster and faster. Oh no! He flies right into a big pink cloud, and he gets stuck!',
  'The cloud is so thick! Everything is pink. Which way is out? Nobody knows, not even the comet.',
  'Then {name} sees something shiny. “It’s Shelby’s line! She made it all the way here. It will show us the way back!”',
  'Shelby goes first, and they follow the shiny line. They go very slowly so they don’t lose it. And it works! They’re out!',
  'The comet takes them home. This time he goes slowly. “I like going slow,” he says. “I can see things!”',
  'So it’s okay to be small, {name}. It’s okay to be slow. Small, slow Shelby went all the way to the stars!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Shelby the snail lived under a lettuce. She stopped to look at everything: a dewdrop, a beetle, a pebble. “Ooh, look!”',
  'One blue afternoon, a show-off comet called Skedaddle zoomed low over the garden. “Hurry, hurry! I never slow down!”',
  '{name}, Luna and Shelby climbed aboard. Small as a raindrop, slow as a sigh, Shelby the snail went sailing the sky!',
  'They zoomed past a planet with rings like a hat. “Wait! Look!” said Shelby, and she slid all the way round. Wheee!',
  'They came to a moon made of hush. Luna’s bark came out as “mm.” The loudest sound was Shelby crunching her lettuce.',
  'While Skedaddle raced on, Shelby went for a slow crawl from nose to tail, looking at every icy speck. Behind her: a silver trail. That’s what snails leave behind, wherever they go.',
  '“Watch THIS!” said Skedaddle, going faster and faster, and then, fwump! The comet zoomed into a big pink cloud and got stuck. The pink was as thick and sticky as jam.',
  'Pink to the left, pink to the right, pink up and down. “Which way is out?” whimpered Luna. Even Skedaddle went quiet.',
  'Then {name} saw a thin silver line, gleaming in the pink. “Shelby, your trail! It goes all the way back the way we came!”',
  'So they followed it, slowly, slowly, with Shelby in front. Fast was no good here. Slow was the only way to see every bend in the trail. And out they popped!',
  'Skedaddle carried them home, gently, slowly, for the very first time. “Slow is quite nice,” said the comet. “You can see things.”',
  'So if you feel small, {name}, or a little bit slow, remember the snail who went where the comets go.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Under a lettuce in a garden lived a snail called Shelby, who stopped to look at everything. Once she spent a whole Tuesday admiring one pebble. “But I want to see EVERYTHING,” she said.',
  'One blue afternoon, a comet came fizzing down so low it rattled the gate. It was a show-off called Skedaddle. “Hurry, hurry! I never, ever slow down!”',
  '{name} scooped up Shelby (and her packed lunch, one lettuce leaf), and Luna jumped on too. Small as a raindrop, slow as a sigh, Shelby the snail went sailing the sky!',
  'They zoomed past a fat planet with rings like a hat. “Wait! Look!” cried Shelby. Skedaddle sighed and waited, and Shelby slid all the way round the rings. Wheee!',
  'They came to a moon made of nothing but hush, where footsteps were soft as a brush. Luna tried barking. It came out as “mm.” The loudest sound was Shelby crunching her lettuce.',
  'While Skedaddle raced on, Shelby went for a crawl from nose to tail, stopping at every icy speck. “Hurry!” said the comet. But behind Shelby stretched a long silver trail.',
  '“Watch how fast I can go!” shouted Skedaddle, faster and faster, until, fwump! The comet zoomed into a nebula, a cloud as pink and thick as a quilt, and got stuck.',
  'Pink to the left, pink to the right, pink up and down, not a star in sight. “Which way is out?” whimpered Luna. Even Skedaddle had stopped showing off.',
  'Then {name} saw something gleam: a thin silver line, like a thread through the pink. “Shelby, your trail! You crawled the whole comet, so it goes all the way back!”',
  'So they followed the trail, slowly, slowly, with Shelby in front, looking at everything. Rushing would get them lost again. Slow was the only way. And out they popped into the stars!',
  'Skedaddle carried them home gently, for the very first time. “Slow is quite nice,” the comet admitted. “You can see things.” Shelby told the beetles all about it. It took three days.',
  'So if you feel small, {name}, or a little bit slow, remember the snail who went where the comets go. Small as a raindrop, slow as a sigh, you can go far. You can ride the sky.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In a garden of lettuces, under a stone, lived a snail called Shelby who stopped to look at everything. Once she spent a whole Tuesday admiring one pebble. “But I want to see EVERYTHING,” Shelby said.',
  'Then one blue afternoon, with a fizz and a glow, a comet came swooping down ever so low. It rattled the gate. It was a show-off called Skedaddle. “Hurry, hurry! I never, ever slow down!”',
  '{name} scooped up Shelby (and her packed lunch, one lettuce leaf), and Luna leapt on, ears flapping like sails. Small as a raindrop, slow as a sigh, Shelby the snail went sailing the sky!',
  'They passed a fat planet with rings like a hat. “Wait! Look!” cried Shelby. Skedaddle sighed a fizzy sigh and waited, and Shelby slid round the rings, just like that. Wheee!',
  'They came to a moon made of nothing but hush, where even the footsteps were soft as a brush. Luna tried barking. It came out as “mm.” The loudest sound there was Shelby, crunching her lettuce.',
  'While the comet raced on, Shelby went for a crawl, from the nose to the tail, looking at it all. Slow past the sparks and the bright icy rocks. “Hurry!” said Skedaddle. But behind her stretched a silver line, thin as a thread.',
  '“Watch how fast I can go!” shouted Skedaddle, faster and faster, until, fwump! The comet flew into a cloud, pink and enormous and puffy and proud. It was a nebula, thick as a quilt, and the comet got stuck.',
  'Pink to the left and pink to the right, pink up and down, not a star in sight. “Which way is out?” Luna whimpered and spun. Even Skedaddle had stopped showing off. Even Skedaddle had stopped having fun.',
  'Then {name} saw something that shimmered and gleamed: a thin silver line, like a long silver seam. “Shelby, your trail! You crawled all along the comet, so it leads all the way back the way we came!”',
  'So they followed the trail, slow, slower, slow, with Shelby in front, looking at everything. Rushing would only get them lost. Slow was the only way to go. And out they popped, into the dark and the stars!',
  'Skedaddle carried them home gently, for the very first time. “Slow is quite nice,” the comet admitted. “You can see things.” Back under her stone, Shelby told the beetles all about it. It took three days.',
  'So if you feel small, {name}, or you feel a bit slow, remember the snail who went where the comets go. Small as a raindrop, slow as a sigh, you can go far. You can sail the sky.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In a garden of lettuces, under a stone, lived a snail called Shelby who stopped to look at everything: a dewdrop, a beetle, a crumb on a leaf. Once she spent a whole Tuesday admiring one pebble. “But I want to see EVERYTHING,” Shelby said.',
  'Then one blue afternoon, with a fizz and a glow, a comet came swooping down ever so low. It brushed the tall sunflowers. It rattled the gate. It was a show-off called Skedaddle. “Hurry, hurry! I never, ever slow down!”',
  '{name} scooped up Shelby (and her packed lunch, one lettuce leaf, folded twice), and Luna leapt on, ears flapping like two little sails. Up through the clouds and the blue went the three. Small as a raindrop, slow as a sigh, Shelby the snail went sailing the sky!',
  'They passed a fat planet with rings like a hat. “Wait! Look!” cried Shelby. Skedaddle sighed a fizzy, impatient sigh and waited, and Shelby slid round the rings, just like that. Wheee! They passed a red planet with dust in a swirl, and a small purple moon with a ring like a curl.',
  'They came to a moon made of nothing but hush, where even the footsteps were soft as a brush. Luna tried barking. It came out as “mm.” And the loudest sound on the whole silent moon was Shelby, crunching her lettuce. Crunch. Crunch. “Sorry,” whispered Shelby.',
  'While the comet raced on, Shelby went for a crawl, from the nose to the tail, looking at it all: slow past the sparks and the bright icy rocks, stopping to admire each speck. “Hurry!” said Skedaddle. But behind her stretched a silver line, thin as the thread of a sock.',
  '“Watch how fast I can go!” shouted Skedaddle, faster and faster and faster still, until, fwump! The comet flew into a cloud, pink and enormous and puffy and proud. It was a nebula, a nursery where new stars are born, thick as a quilt, and the comet got stuck.',
  'Pink to the left and pink to the right, pink up and down, not a star in sight. “Which way is out?” Luna whimpered and spun. Even Skedaddle had stopped showing off. Even Skedaddle had stopped having fun. The comet’s fizz went down to a fizzle.',
  'Then {name} saw something that shimmered and gleamed: a thin silver line, like a long silver seam. “Shelby, look! It’s your trail! You stopped to see every little speck, so you crawled the whole comet, and your trail leads all the way back the way we came!”',
  'So they followed the trail, slow, slower, slow, with Shelby in front, still looking at everything. Rushing would only get them lost again. Slow was the only way to go. And out they popped, into the velvet dark, where the stars were waiting like old friends.',
  'Skedaddle carried them home gently, for the very first time, and set them down in the garden at teatime. “Slow is quite nice,” the comet admitted. “You can actually see things.” Back under her stone, Shelby told the beetles all about it. It took three days.',
  'So if you feel small, {name}, or you feel a bit slow, remember the snail who went where the comets go. Small as a raindrop, slow as a sigh, you can go far, farther than far. You can sail the whole sky.',
];

export default {
  id: 'snail-who-rode-a-comet',
  title: 'The Snail Who Rode a Comet',
  mood: 'daytime',
  genre: 'magic',
  voice: 'rhyme-chant',
  touches: ['slow-down', 'you-can-be'],
  blurb:
    'Shelby the snail stops to look at everything, which drives a show-off comet bananas, until her slow silver trail is the only way out of a giant pink star cloud. A lilting space voyage for {name} and Luna.',
  lesson: 'Small and slow can still go far, and slowing down helps you find your way.',
  artStyle:
    'Dreamy, lilting space voyage in soft wax crayon over deep blue watercolor washes, with the gentle sweep of a sea-journey picture book: a cottage vegetable garden with sunflowers and a wooden gate, then velvet indigo space full of crayon-scribble stars. Shelby is a tiny snail with a pale apricot shell swirled in cream, long curious eye-stalks and a lettuce leaf packed like a bedroll; her trail is drawn in real silver ink. Skedaddle is a bright lemon-white comet with a long fizzing tail and a cheeky grin. Luna is a small grey wolf pup with a glowing gold star on her head. A planet with rings like a hat brim, a hush moon drawn in pale lilac with sound marks fading to nothing, and a huge candy-floss-pink nebula. Wonder-filled and calm, nothing scary.',
  scenes: [
    'Shelby under a lettuce, gazing at a single pebble with deep admiration.',
    'A grinning comet swooping low over the garden gate and sunflowers.',
    '{name}, Luna and Shelby climbing aboard the comet’s glowing back.',
    'Shelby sliding round the rings of a big hatted planet.',
    'A pale lilac moon of hush; Luna barking a tiny “mm”; Shelby crunching lettuce.',
    'Shelby crawling along the comet, a silver line behind her.',
    'The comet plunging into a huge pink nebula cloud. Fwump!',
    'Everything pink; Luna spinning; the comet fizzling and glum.',
    '{name} pointing at a thin silver thread shining through the pink.',
    'Shelby leading the way out along her trail, everyone following slowly.',
    'The comet setting everyone gently down in the evening garden.',
    'Shelby on her stone telling the beetles, the sky full of stars above.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Where should {name} sit on the comet: up on its icy nose, or back in its glowing tail?',
      options: [
        {
          icon: '🧊',
          label: 'On the icy nose',
          line: '{name} sits up front on the cold, icy nose.',
        },
        {
          icon: '✨',
          label: 'In the glowing tail',
          line: '{name} sits back in the warm, glowing tail.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} do in the pink cloud: look very closely, or listen very carefully?',
      options: [
        {
          icon: '👀',
          label: 'Look closely',
          line: '{name} looks very, very closely.',
        },
        {
          icon: '👂',
          label: 'Listen carefully',
          line: '{name} listens very carefully. Shh. Then looks.',
        },
      ],
    },
  ],
} satisfies StarterStory;
