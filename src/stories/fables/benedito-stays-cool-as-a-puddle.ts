import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'To the fair, {name}!',
  'Splash! Cool puddle!',
  'Rain! Cool puddle!',
  'Gull! Bluffington flies!',
  'Benedito stays. Calm.',
  'Look, {name}! String!',
  'Unwind, unwind. Free!',
  'Bye, gull!',
  '“Let me at him!”',
  'Too late, Bluffington.',
  'Catch! He stays!',
  'Cool as a puddle!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is going to a fair with two friends. Benedito is always calm. Bluffington is a bird who is always loud.',
  'The bridge wobbles. Splash! Benedito’s feet get wet. But he isn’t mad. “Cool as a puddle,” he sings.',
  'Now it rains and rains. Bluffington hides under a leaf. But Benedito just sings, “Cool as a puddle!”',
  'Swoop! A seagull grabs their basket of buns! “RUN!” shouts Bluffington. He flies up a tree and hides.',
  'Benedito doesn’t run. He sits down and holds on to the basket. The gull tugs! But Benedito is very calm.',
  '{name} looks at the bird. There’s string all around his foot! So he can’t catch any fish. He must be hungry!',
  '“Hold still, friend,” says Benedito. He takes off the string, very gently. Now the bird is free! “I’m sorry,” he says.',
  'Benedito gives him a bun. The bird is so happy! Then he flies away.',
  'Now Bluffington comes down from the tree. “Where is he?” he shouts. “I’m not scared of him! Let me at him!”',
  '“It’s easy to be brave now,” says Benedito. “He’s gone! I needed you when he was here.”',
  'Uh-oh! The basket rolls to the water! This time, Bluffington doesn’t fly away. He stays, and he catches it!',
  'They get to the fair, and the lights glow. The seagull comes too! They all sing, “Cool as a puddle!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} walks to the Tidelight Fair with Benedito the calm capybara and Bluffington the very loud, very boastful cockatoo.',
  'A plank wobbles. SPLASH! Benedito’s feet are soaked. He sings, “Cool as a puddle, no need to muddle.”',
  'Rain pours down. Bluffington hides under a leaf. Benedito sings, “Cool as a puddle, no need to muddle.”',
  'Then a gull swoops down and grabs the bun basket! “RUN!” squawks Bluffington, and flaps up a tree.',
  'The gull tugs and tugs. Benedito doesn’t run. He sits down and holds the other side of the basket, calm as can be.',
  '{name} looks closely. The gull’s foot is tangled in fishing string, round and round. So he can’t fish for his dinner. That’s why he grabbed the buns!',
  '“Hold still, friend,” says Benedito, and gently unwinds the string. The gull is free. “Sorry,” he sniffs.',
  'Benedito gives Snatchley the gull a mango bun anyway. Off he flies. “Cool as a puddle,” sings Benedito.',
  'THUMP! Bluffington lands, crest fluffed up. “Where is he? Let me at him! I’d have chased him away!”',
  '“Brave words are easy when the trouble’s gone,” says Benedito. “I needed you when it was here.”',
  'Bump! The basket rolls towards the water. This time Bluffington doesn’t fly away. He stays and catches it!',
  'At the Tidelight Fair, Snatchley brings seaweed crisps to share. Everyone sings, “Cool as a puddle!” with {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} walks to the Tidelight Fair with two friends. Benedito the calm capybara balances a tangerine on his head. Bluffington the cockatoo boasts, “Any trouble, I’ll handle it!”',
  'A plank on Mangrove Boardwalk wobbles. SPLASH! Benedito’s feet are soaked. The tangerine doesn’t move. He sings, “Cool as a puddle, no need to muddle.”',
  'Rain pours down. Bluffington dives under a big leaf. “I’m not scared, I’m keeping the leaf dry.” Benedito sings, “Cool as a puddle, no need to muddle.”',
  'Then a big grey gull swoops down and grabs the basket of mango buns! “RUN!” squawks Bluffington. His crest goes flat, and he flaps straight up a tree.',
  'Benedito doesn’t run. He sits down on the boardwalk and holds the other side of the basket, calm as a pond. The gull tugs. Benedito hums.',
  '{name} looks closely at the gull. His foot is tangled in old fishing string, wound round and round. He can’t open his toes. He can’t fish!',
  '“Hold still, friend,” says Benedito, and gently unwinds the string while {name} strokes the gull’s wing. The gull is free. “Sorry,” sniffs Snatchley. “I was so hungry.”',
  'Benedito gives Snatchley a mango bun anyway. Off he flies, wiggling his free toes. Benedito sings, “Cool as a puddle, no need to muddle.”',
  'THUMP! Bluffington lands, his crest fluffed up like fireworks. “Where is he? Let me at him! I’d have chased him all the way to the moon!”',
  'Benedito smiles. “Brave words are easy when the trouble’s flown away, friend. I needed you when it was here.” Bluffington’s crest droops, slowly, feather by feather.',
  'Bump! The basket rolls towards the edge of the boardwalk. This time Bluffington doesn’t fly away. He stays, stretches out his wings and catches it. Not one bun drops.',
  'At the Tidelight Fair, Snatchley brings seaweed crisps to share. The lanterns glow, the tangerine still sits on Benedito’s head, and everyone sings with {name}, “Cool as a puddle!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} walks to the Tidelight Fair with two friends. Benedito the calm capybara balances a tangerine on his head. Bluffington the cockatoo has a crest that puffs up when he boasts. “Any trouble, I’ll handle it!”',
  'A plank on Mangrove Boardwalk wobbles. SPLASH! Benedito’s feet are soaked right through. The tangerine doesn’t even move. He sings, “Cool as a puddle, no need to muddle.”',
  'Rain pours down. Bluffington dives under a big leaf. “I’m not scared. I’m keeping the leaf dry.” Benedito lets the rain drip off his nose and sings, “Cool as a puddle, no need to muddle.”',
  'Then a big grey gull swoops down and grabs the basket of mango buns! “RUN!” squawks Bluffington. His crest goes flat as a pancake, and he flaps straight up a mangrove tree.',
  'Benedito doesn’t run. He sits down on the boardwalk and holds the other side of the basket, calm as a pond. The gull tugs and flaps. Benedito just hums.',
  '{name} looks closely at the gull. His foot is tangled in old fishing string, wound round and round, tight. He can’t open his toes. He can’t catch a single fish!',
  '“Hold still, friend,” says Benedito, and gently unwinds the string while {name} strokes the gull’s wing. At last the gull is free. “Sorry,” sniffs Snatchley. “I couldn’t fish for three whole days. I was just so hungry.”',
  'Benedito gives Snatchley a mango bun anyway. Off he flies, wiggling his free toes and shouting thank you. Benedito sings, “Cool as a puddle, no need to muddle.”',
  'THUMP! Bluffington lands, his crest fluffed up like fireworks. “Where is he? Let me at him! I’d have chased that gull all the way to the moon and back!”',
  'Benedito smiles kindly. “Brave words are easy when the trouble’s flown away, friend. I needed you when it was here.” Bluffington’s crest droops, slowly, feather by feather.',
  'Bump! The basket rolls towards the edge of the boardwalk. This time Bluffington doesn’t fly away. He stays put, stretches out his wings and catches it. Not one bun drops.',
  'At the Tidelight Fair, Snatchley swoops in with seaweed crisps to share. The lanterns glow, the tangerine still sits on Benedito’s head, and everyone sings with {name}, “Cool as a puddle!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} walks to the Tidelight Fair with two friends and a basket of mango buns. Benedito the calm capybara always balances a tangerine on his head. Bluffington the cockatoo has a yellow crest that puffs up like fireworks whenever he boasts. “Any trouble, I’ll handle it!”',
  'A plank on Mangrove Boardwalk wobbles. SPLASH! Benedito’s feet are soaked right through, and a little crab looks up, surprised. The tangerine on his head doesn’t even move. He sings, “Cool as a puddle, no need to muddle.”',
  'Rain pours down. Bluffington dives under a big leaf. “I’m not scared. I’m just keeping the leaf dry.” Benedito lets the rain drip off the end of his nose and sings, “Cool as a puddle, no need to muddle.”',
  'Then a big grey gull swoops down and grabs the basket of mango buns! “RUN!” squawks Bluffington, forgetting every brave word. His crest goes as flat as a pancake, and he flaps straight up the tallest mangrove tree.',
  'Benedito doesn’t run. He sits down on the boardwalk and holds the other side of the basket, as calm as a pond on a still day. The gull tugs and flaps and squawks. Benedito just hums.',
  '{name} looks closely at the gull. His foot is tangled in old green fishing string, wound round and round, very tight. He can’t open his toes at all. That means he can’t catch a single fish!',
  '“Hold still, friend,” says Benedito, and gently unwinds the string while {name} strokes the gull’s ruffled wing. At last the gull is free. “Sorry,” sniffs Snatchley. “I couldn’t fish for three whole days. I was just so hungry.”',
  'Benedito gives Snatchley the biggest mango bun anyway. Off he flies, wiggling his free toes and shouting thank you over his shoulder, twice. Benedito sings, “Cool as a puddle, no need to muddle.”',
  'THUMP! Bluffington lands on the boardwalk, his crest fluffed up like fireworks. “Where is he? Let me at him! I would have chased that gull all the way to the moon and back again! Probably twice!”',
  'Benedito smiles kindly and straightens his tangerine. “Brave words are easy when the trouble’s flown away, friend. I needed you when it was right here.” Bluffington’s crest droops, slowly, one feather at a time.',
  'Bump! The basket rolls towards the edge of the boardwalk. This time Bluffington doesn’t fly away. He stays put, stretches out his wings as wide as they go, and catches it. Not one bun drops.',
  'At the Tidelight Fair, Snatchley swoops in with a bag of seaweed crisps to share. The paper lanterns glow, the tangerine still sits on Benedito’s head, and everyone sings with {name}, “Cool as a puddle!”',
];

export default {
  id: 'benedito-stays-cool-as-a-puddle',
  title: 'Benedito Stays Cool as a Puddle',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'cool-and-calm',
  touches: ['shout-along', 'kind-heroes'],
  source: { tale: 'The Two Soldiers and the Robber', origin: "Aesop's Fables (Townsend no. 271)" },
  blurb:
    'Benedito the capybara keeps a tangerine on his head and his cool in every splash. Bluffington the cockatoo talks very brave, right up until a gull grabs the mango buns. Then {name} spots why the gull is so hungry, and Bluffington finds out what brave really means.',
  lesson: 'Brave words after the trouble is over don’t count; a true friend stays when it matters.',
  artStyle:
    'Loose watercolor and colored-pencil illustration with lots of white space, warm and breezy, on smooth paper. Palette of mangrove green, warm wood brown, sunny tangerine orange, sky blue, soft grey for the gull and glowing lantern pinks and yellows for the ending. Mangrove Boardwalk is a winding wooden walkway on stilts over shallow green water, between twisty mangrove trees, with a few loose planks and little crabs peeping out; at the end, the Tidelight Fair hangs round paper lanterns over the water under a pale twin moon. Benedito is a round, sleepy-eyed brown capybara with a calm half smile and a small tangerine that never leaves the top of his head. Bluffington is a white cockatoo with a big yellow crest that fans up like fireworks when he boasts and lies flat when he is scared; he carries a little blue satchel. Snatchley is a big grey-and-white gull with ruffled feathers, a yellow beak and, until he is freed, a tangle of green fishing string wound around one foot. The child carries one side of the mango bun basket. Each “Cool as a puddle” line floats on a small wavy ribbon in the picture.',
  scenes: [
    'Mangrove Boardwalk: the child, Benedito the capybara with a tangerine on his head and Bluffington the cockatoo, crest fanned up, carrying a basket of mango buns.',
    'A plank tipping, a big splash, Benedito’s soaked feet; the tangerine perfectly still; a song ribbon.',
    'Rain pouring: Bluffington under a big leaf, chin up; Benedito with rain dripping off his nose, singing.',
    'A grey gull grabbing the basket handle; Bluffington flapping up a mangrove tree, crest flat as a pancake.',
    'Benedito sitting calmly holding the other side of the basket; the gull tugging and flapping; music notes from Benedito.',
    'Close up: the gull’s foot wrapped in tangled green fishing string; the child pointing.',
    'Benedito unwinding the string; the child gently stroking the gull’s wing; Snatchley looking sorry.',
    'Snatchley flying away with a mango bun, wiggling free toes; Benedito waving.',
    'Bluffington landing with a thump, crest fanned like fireworks, wings up as if ready for action, nobody there.',
    'Benedito talking kindly; Bluffington’s crest drooping one feather at a time.',
    'The basket rolling to the boardwalk edge; Bluffington with wings spread wide catching it, not one bun falling.',
    'The Tidelight Fair at dusk under glowing paper lanterns: everyone singing, Snatchley with seaweed crisps, the tangerine still on Benedito’s head.',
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
      ask: 'What should {name} do while the gull tugs: hold the basket too, or say hello to the gull?',
      options: [
        {
          icon: '🧺',
          label: 'Hold the basket',
          line: '{name} holds the basket too, nice and calm.',
        },
        {
          icon: '👋',
          label: 'Say hello',
          line: '“Hello, gull,” says {name}, nice and calm.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should Bluffington say now, {name}: “I’m sorry,” or “Next time, I’ll stay”?',
      options: [
        {
          icon: '🙏',
          label: 'I’m sorry',
          line: '“I’m sorry,” says Bluffington, very quietly.',
        },
        {
          icon: '🤝',
          label: 'Next time, I’ll stay',
          line: '“Next time, I’ll stay,” says Bluffington, very quietly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
