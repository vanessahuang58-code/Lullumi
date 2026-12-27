import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Gulliver, {name}.',
  'Bones! Yum!',
  'Bigger! Measure it!',
  'NEVER the bridge!',
  'Late! Bridge! Uh-oh.',
  'Another dog!',
  'Woof! PLOP!',
  'Aroooooo.',
  'Heavy net! Heave!',
  'Stones. Just stones.',
  'Sniff… the bone!',
  '“That dog was me!”',
  'Share. Yum!',
  'Wave! Just right.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, here are the rules about Gulliver. He’s a big dog with long ears, and he lives next door to you.',
  'Rule one! Gulliver LOVES his bone. He gets one from the bakery every Saturday.',
  'Rule two! Gulliver always wants the BIGGEST one. He even measures {name}’s sandwich to see if it’s bigger than his!',
  'Rule three! Gulliver must NEVER walk over the bridge at noon. That’s when the Other Dog comes!',
  'It’s Saturday. Gulliver measures all the bones, and it takes a long time. Bong! It’s noon! He’s late, so he takes the bridge.',
  'Gulliver looks down at the water. There’s the Other Dog! He has a bone too. It looks bigger!',
  '“Give me that one!” barks Gulliver. He opens his mouth to bark, and… PLOP! His own bone falls in the water!',
  'Now he has no bone. The Other Dog is gone too. Poor Gulliver! Aroooooo!',
  'Two otters are pulling a net out of the water. It’s so heavy! “Maybe BOTH bones are in there!” says Gulliver.',
  'They all pull. Heave! What’s in the net? Stones, stones and a teapot. “Big and heavy isn’t always good,” say the otters.',
  'Sniff, sniff! {name} smells something in the rocks. It’s Gulliver’s own bone! It’s wet and muddy, but it’s okay!',
  '“I looked in the water, and I saw a dog,” says Gulliver. “But that was ME! It was just my own bone!”',
  'Gulliver breaks his bone into three parts. There’s one for him and one for each otter. He wants to share.',
  'Now there’s a new rule! At noon, Gulliver walks over the bridge and waves. The Other Dog waves back. It’s him!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is everything you need to know about Gulliver Droolsworth, the bloodhound who lives next door to {name} in Puddingford.',
  'Rule One: Gulliver LOVES bones. Most of all, his Saturday bone from Mrs Crustwell’s bakery. It’s gravy flavour and as long as a loaf.',
  'Rule Two: Gulliver must have the BIGGEST. He keeps a tape measure on his collar and measures everything. Even {name}’s sandwiches!',
  'Rule Three: Gulliver must NEVER cross Wobblebottom Bridge at noon on a sunny day. Why? That is when the Other Dog appears.',
  'On Saturday, Gulliver measures every bone at the bakery, twice. Now he’s late. Bong! Noon! The sun is blazing. He heads for the bridge.',
  'Gulliver looks down. There’s the Other Dog, holding a bone. It looks bigger! Out comes the tape measure.',
  'Gulliver leans over. The Other Dog leans too. “Give me THAT one!” barks Gulliver. PLOP! His bone drops in. The Other Dog wobbles away.',
  'No bone. No Other Dog. Just ripples. Gulliver sits down and howls a very long howl. Aroooooo!',
  'Here come Winkle and Splashkin, the fishing otters, tugging a heavy net. “Best catch ever!” Gulliver perks up. “Maybe BOTH bones are in there!”',
  'Everyone pulls. Heave! Up comes the net. Stones, stones, and one teapot. “Heavy isn’t always good,” laugh the otters. “Some days you catch stones.”',
  'But {name} sniffs something gravy-ish between the stones. It’s Gulliver’s very own bone, soggy and muddy, but safe!',
  'Gulliver holds it gently. “There never was a bigger bone,” he says slowly. “That dog was ME. I dropped a real bone for a pretend one.”',
  'Then Gulliver measures his bone into three fair pieces. One for him, one for Winkle, one for Splashkin. The otters only caught stones, after all.',
  'And here is the new rule. At noon, Gulliver crosses the bridge and waves at the Other Dog. The Other Dog waves back. His bone is just right.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about Gulliver Droolsworth, the droopy bloodhound who lives next door to {name} in Puddingford. {name} knows it all, because {name} walks Gulliver every Saturday.',
  'Rule One: Gulliver LOVES bones. Most of all, he loves his Saturday bone from Mrs Crustwell’s bakery. It is gravy flavour, as long as a loaf, and smells like a hug.',
  'Rule Two: Gulliver must have the BIGGEST. He keeps a yellow tape measure on his collar and measures everything: biscuits, puddles, sticks. Even {name}’s sandwiches! He ties his ears in a bow to measure better.',
  'Rule Three: Gulliver must NEVER, EVER cross Wobblebottom Bridge at noon on a sunny day. Why? Because that is when the Other Dog appears in the river. Everyone in Puddingford knows this.',
  'On Saturday, Gulliver measures every single bone at the bakery, twice, to be sure he has the biggest. Now he is late. Bong! The clock strikes noon. The sun is blazing. He heads straight for the bridge.',
  'Gulliver looks down into the water. There is the Other Dog, droopy ears in a bow, holding a bone. And it looks BIGGER. Out comes the tape measure, of course.',
  'Gulliver leans over to measure. The Other Dog leans too. “Give me THAT one!” Gulliver barks. PLOP! His bone drops into the river. The Other Dog wobbles and is gone.',
  'No bone. No Other Dog. Just ripples, going round and round. Gulliver sits down on the bridge and howls the longest, saddest bloodhound howl in Puddingford. Aroooooooo!',
  'Here come Winkle and Splashkin, the fishing otters, tugging and puffing at a heavy net. “It’s our best catch ever!” Gulliver’s ears untie themselves. “Maybe my bone is in there! And the BIGGER one!”',
  'Everyone pulls. {name} pulls. Gulliver pulls. Heave! Up comes the net. Stones. Stones, stones, and one chipped teapot. “Heavy isn’t always good,” laugh the otters. “Some days you catch fish, some days stones.”',
  'But {name} notices a smell. Something gravy-ish, down between the stones. {name} reaches in and pulls it out. It’s Gulliver’s very own bone, soggy and muddy, but safe and sound!',
  'Gulliver holds it gently. “There never was a bigger bone,” he says slowly. “That dog was ME. I dropped a real bone to grab a pretend one.” He puts the tape measure away.',
  'Well, almost away. He uses it one last time, to measure his bone into three fair pieces. One for him, one for Winkle, one for Splashkin. The otters only caught stones today, after all.',
  'And here is the brand-new rule. At noon, Gulliver crosses Wobblebottom Bridge and waves at the Other Dog. The Other Dog waves back. “Nice bone,” says Gulliver. “Mine is just right.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about Gulliver Droolsworth, the droopy, wrinkly bloodhound who lives next door to {name} in the village of Puddingford. {name} knows all of it, because {name} walks Gulliver every Saturday.',
  'Rule One: Gulliver LOVES bones. Most of all, he loves his Saturday bone from Mrs Crustwell’s bakery. It is gravy flavour, as long as a loaf of bread, and it smells like a warm hug.',
  'Rule Two: Gulliver must always have the BIGGEST. He keeps a yellow tape measure on his collar and measures everything: biscuits, puddles, other dogs’ sticks. Even {name}’s sandwiches! He ties his long ears in a bow so they don’t get in the way.',
  'Rule Three: Gulliver must NEVER, EVER cross Wobblebottom Bridge at noon on a sunny day. Why not? Because that is exactly when the Other Dog appears down in the river. Everyone in Puddingford knows this.',
  'On Saturday, Gulliver measures every single bone at the bakery, twice, to be sure he has the biggest. Mrs Crustwell sighs. Now he is late. Bong! The clock strikes noon. The sun is blazing. He heads straight for the bridge.',
  'Gulliver looks down into the shiny water. There is the Other Dog, with droopy ears tied in a bow, holding a bone. And that bone looks BIGGER. Out comes the tape measure, of course.',
  'Gulliver leans right over to measure it. The Other Dog leans too. “Give me THAT one!” Gulliver barks. PLOP! His own bone drops into the river. The Other Dog wobbles, ripples and is gone.',
  'No bone. No Other Dog. Just ripples, going round and round. Gulliver sits down in the middle of the bridge and howls the longest, saddest bloodhound howl ever heard in Puddingford. Aroooooooo!',
  'Here come Winkle and Splashkin, the fishing otters, tugging and puffing at a very heavy net. “It’s our best catch ever!” they shout. Gulliver’s ears untie themselves. “Maybe my bone is in there! And the BIGGER one too!”',
  'Everyone pulls. {name} pulls. Gulliver pulls. Heave! Up comes the net with a squelch. Stones. Stones, stones, and one chipped teapot. “Heavy isn’t always good,” laugh the otters. “Some days you catch fish, some days stones.”',
  'But {name} notices a smell. Something gravy-ish, down between the stones and the teapot. {name} reaches in carefully and pulls it out. It’s Gulliver’s very own bone, soggy and muddy, but safe and sound!',
  'Gulliver holds it very gently. “There never was a bigger bone,” he says slowly. “That dog was ME, in the water. I dropped a real bone to grab a pretend one.” He puts the tape measure away.',
  'Well, almost away. He uses it one last time, to measure his bone into three perfectly fair pieces. One for him, one for Winkle, one for Splashkin. The otters only caught stones today, after all, and they did help.',
  'And here is the brand-new rule. At noon, Gulliver trots over Wobblebottom Bridge and waves at the Other Dog. The Other Dog waves back. “Nice bone,” says Gulliver, munching. “Mine is just right, thank you.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is everything you need to know about Gulliver Droolsworth, the droopy, wrinkly, extremely sniffy bloodhound who lives next door to {name} in the little village of Puddingford. {name} knows all of it, because {name} walks Gulliver every single Saturday.',
  'Rule One: Gulliver LOVES bones. Most of all, he loves his Saturday bone from Mrs Crustwell’s bakery on Custard Lane, under the lemon-yellow moon that stays up all day. It is gravy flavour, as long as a loaf, and it smells exactly like a warm hug.',
  'Rule Two: Gulliver must always have the BIGGEST. He keeps a yellow tape measure clipped to his collar and measures everything: biscuits, puddles, other dogs’ sticks. Even {name}’s sandwiches! He ties his long ears up in a bow so they don’t flop on the numbers.',
  'Rule Three: Gulliver must NEVER, EVER, under any circumstances, cross Wobblebottom Bridge at noon on a sunny day. Why not? Because that is exactly when the Other Dog appears down in the river. Everyone in Puddingford knows this. Even the ducks.',
  'On Saturday, Gulliver measures every single bone at the bakery, twice, to be quite sure he has the biggest. Mrs Crustwell sighs a floury sigh. Now he is late. Bong! The clock strikes noon. The sun is blazing. He heads straight for the bridge.',
  'Gulliver peers down into the shiny water. There is the Other Dog, wrinkly, with droopy ears tied in a bow, holding a bone in his mouth. And that bone looks BIGGER. Much bigger. Out comes the tape measure, of course.',
  'Gulliver leans right over the edge to measure it. The Other Dog leans too, rather rudely. “Give me THAT one!” Gulliver barks. PLOP! His own bone drops into the river. The Other Dog wobbles, ripples and vanishes.',
  'No bone. No Other Dog. Just ripples, going round and round and round. Gulliver sits down in the very middle of the bridge and howls the longest, saddest, droopiest bloodhound howl ever heard in Puddingford. Aroooooooooo!',
  'Along come Winkle and Splashkin, the fishing otters, one in a rainbow waistcoat and one in yellow wellies, tugging and puffing at a very heavy net. “It’s our best catch ever!” they shout. Gulliver’s ears untie themselves. “Maybe my bone is in there! And the BIGGER one too!”',
  'Everyone pulls. {name} pulls. Gulliver pulls with his teeth. Heave! Up comes the net with a squelch. Stones. Stones, stones, and one chipped teapot. “Heavy isn’t always good,” laugh the otters. “Some days you catch fish, and some days you catch stones.”',
  'But {name} notices a smell. Something gravy-ish, deep down between the stones and the teapot. {name} reaches in carefully and pulls it out. It’s Gulliver’s very own bone, soggy and muddy and a little bit fishy, but safe and sound!',
  'Gulliver holds it very gently, as if it might float away. “There never was a bigger bone,” he says slowly. “That dog was ME, in the water. I dropped a real bone to grab a pretend one.” He puts the tape measure away.',
  'Well, almost away. He uses it one last time, to measure his bone into three perfectly fair pieces. One for him, one for Winkle, one for Splashkin. The otters only caught stones and a teapot today, after all, and they did help.',
  'And here is the brand-new rule. Every noon, Gulliver trots over Wobblebottom Bridge and waves at the Other Dog. The Other Dog waves back. “Nice bone,” says Gulliver, munching happily. “Mine is just right, thank you.” And it is.',
];

export default {
  id: 'gulliver-droolsworth-must-never-cross-the-bridge-at-noon',
  title: 'Gulliver Droolsworth Must NEVER Cross the Bridge at Noon',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'silly-rules',
  touches: ['silly-food', 'oops-to-wow'],
  source: { tale: 'The Dog and the Shadow', origin: "Aesop's Fables (Townsend no. 16)" },
  blurb:
    'Rule One: Gulliver the bloodhound loves bones. Rule Two: he must have the biggest, so he measures everything. Rule Three: NEVER cross the bridge at noon, because the Other Dog lives in the river… Plus two fishing otters, a very heavy net and one surprising teapot.',
  lesson:
    'If you grab for more, you can lose what you already have. What you’ve got can be just right.',
  artStyle:
    'Cheerful, chunky risograph-style prints in three inks (tomato red, mustard yellow and teal) on warm cream paper, with slightly offset colors and speckled grain, like a handmade village poster. Puddingford is a tumbledown riverside village of crooked cottages, a striped bakery awning on Custard Lane and a big clock on the church; a pale lemon-yellow moon hangs in the daytime sky. Wobblebottom Bridge is a humpbacked stone bridge with a slightly wobbly railing over a slow, shiny river. Gulliver Droolsworth is a big, droopy, tan-and-brown bloodhound with heavy wrinkles, sad-looking eyes that are actually cheerful, a red collar with a yellow tape measure clipped to it, and very long ears that he ties up in a bow on top of his head whenever he measures something. The Other Dog is his exact upside-down reflection, wobbly with ripple lines. Mrs Crustwell is a round, floury hen in a striped apron. Winkle and Splashkin are sleek brown otters; Winkle wears a knitted rainbow waistcoat, Splashkin wears yellow wellies, and they share a big rope net. The Saturday bone is a huge, glossy, gravy-brown bone as long as a loaf. The child walks Gulliver on a long red lead.',
  scenes: [
    'A cosy village street in Puddingford with a daytime moon; the child holding Gulliver’s red lead; Gulliver with a tape measure on his collar.',
    'Mrs Crustwell’s bakery on Custard Lane; Gulliver gazing lovingly at a giant gravy bone as long as a loaf.',
    'Gulliver, ears tied in a bow, measuring a biscuit, a puddle, a stick and the child’s sandwich, with numbers floating around.',
    'Wobblebottom Bridge at noon with a big sun and a warning sign on a post; a duck shaking its head.',
    'Gulliver measuring every bone at the bakery while Mrs Crustwell sighs; then the church clock striking twelve as he heads for the bridge.',
    'Gulliver peering over the bridge railing at the Other Dog in the shiny water, both holding bones, tape measures out.',
    'PLOP! The bone dropping into the river with a big splash, the reflection breaking into ripples.',
    'Gulliver sitting in the middle of the bridge, head back, howling a long wavy howl; the child patting his back.',
    'Winkle in a rainbow waistcoat and Splashkin in yellow wellies hauling a bulging net; Gulliver’s ears flying up out of their bow.',
    'Everyone heaving on the net; it lands with a squelch, full of stones and one chipped flowery teapot; the otters laughing.',
    'The child reaching between the stones and pulling out the soggy, muddy gravy bone, smell lines curling up.',
    'Gulliver holding his bone gently, looking at his own reflection with a sheepish smile.',
    'Gulliver measuring his bone into three fair pieces with the tape measure; the otters cheering.',
    'Noon on the bridge: Gulliver waving down at the Other Dog, who waves back; the child and otters smiling; the teapot now a flowerpot on the railing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Uh-oh, it’s noon! What should {name} call out to Gulliver: “Go the long way!” or “Remember Rule Three!”?',
      options: [
        {
          icon: '🛤️',
          label: 'Go the long way!',
          line: '“Go the long way!” calls {name}. But Gulliver is already on the bridge.',
        },
        {
          icon: '☝️',
          label: 'Remember Rule Three!',
          line: '“Remember Rule Three!” calls {name}. But Gulliver is already on the bridge.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'The net is full of stones. What should {name} look for: something shiny, or something smelly?',
      options: [
        {
          icon: '✨',
          label: 'Something shiny',
          line: '{name} looks for something shiny, and finds only wet pebbles.',
        },
        {
          icon: '👃',
          label: 'Something smelly',
          line: '{name} sniffs and sniffs, just like a bloodhound.',
        },
      ],
    },
  ],
} satisfies StarterStory;
