import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A comet! Hi, {name}!',
  'Monday. “Doxley! Not ready?”',
  'Glasses? On his head!',
  'Tuesday. A piano?',
  'Too heavy. “Doxley!”',
  'Wednesday. Map? Back!',
  'Upside down. Home!',
  'Thursday. SQUELCH! Stuck!',
  'A moose! “Push first!”',
  'Heave, {name}! POP!',
  'Friday. List. List. List.',
  'Saturday. Snore… “Doxley!”',
  'Who was ready, {name}?',
  '“Sorry, Doxley.”',
  'Sunday. Doxley sleeps. Shh.',
  'Up, up the crag!',
  'Wow! The comet!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A comet is like a star with a tail. One will fly by on Sunday! Ambrose the walrus wants to see it. {name} does too!',
  'It’s Monday. Doxley the dog sits by the door with his bag. “Doxley!” yells Ambrose. “Why aren’t you ready?”',
  '“I AM ready,” says Doxley. But Ambrose can’t find his glasses. He looks all day. They’re on his head!',
  'It’s Tuesday. Ambrose packs a tent, a bathtub and a piano! That’s way too much. “Doxley! Why aren’t you ready?”',
  '“I AM ready,” says Doxley. But now the cart is so heavy that it won’t move! They have to unpack it.',
  'It’s Wednesday. They go! But Ambrose forgot the map. So they go back home. “You made us late, Doxley!”',
  'They try again. But Ambrose holds the map upside down! They walk in a big circle. Now they’re home again.',
  'It’s Thursday. Squelch! The cart gets stuck in the mud. Ambrose just sits down. “Somebody help me!”',
  'A big moose comes by. His name is Mossbert. “Did you try to push it?” he asks. They didn’t!',
  'So Ambrose pushes. Doxley pushes, and {name} pushes. Then Mossbert helps too. POP! Out it comes!',
  'It’s Friday. Ambrose stops to make a list. Then he stops to make another one. And another one!',
  'It’s Saturday. Ambrose sleeps too late. “Doxley! Why aren’t you ready?” But Doxley IS ready.',
  '“Ambrose, who was ready every day?” asks {name}. Ambrose thinks about it. He looks at Doxley.',
  '“It was you, Doxley,” says Ambrose. “I’m the one who made us late. I’m so sorry.”',
  'It’s Sunday. Ambrose gets up first! Doxley is still asleep. So Ambrose makes breakfast. Shh!',
  'They each take just one small bag. Up the hill they go! Mossbert helps them pull the cart.',
  'The sun goes down. Look, there’s the comet! They got here in time, and they’re all friends. Wow!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The Silver Comet flies over Comet Crag on Sunday! “We leave Monday!” says Ambrose the walrus. {name} is coming too.',
  'On Monday, Doxley the sausage dog sits by the door with his little backpack. “Doxley!” shouts Ambrose. “Why aren’t you ready?”',
  '“I am ready,” says Doxley. But Ambrose spends all Monday hunting for his glasses. They are on his head.',
  'On Tuesday, Ambrose packs two tents, a bathtub, a piano and a very long list. “Doxley! Why aren’t you ready?”',
  '“I’ve been ready since Monday,” says Doxley. But the cart is too heavy to move. Unpack, repack. Tuesday is gone.',
  'On Wednesday, off they go! Ten steps later, Ambrose stops. No map! Back they go. “Doxley, you made us late!”',
  'With the map, they walk all afternoon. But the map is upside down. By night, they are home again.',
  'On Thursday, SQUELCH! The cart sinks in the mud on Squelch Lane. Ambrose sits on a log. “Somebody, help!”',
  'Along comes Mossbert, a huge, helpful moose. “Hello,” says Mossbert. “Have you tried pushing it yourself first?”',
  'Ambrose pushes. Doxley pushes. {name} pushes. Then Mossbert gives one little nudge, and POP! Out rolls the cart.',
  'On Friday, Ambrose stops every mile to write a new list. One list, two lists, three, four. Doxley sighs.',
  'On Saturday, Ambrose oversleeps until lunch. “Doxley! Why didn’t you wake me? Why aren’t you ready?” Doxley is ready.',
  '{name} has a question. “Ambrose, who has been ready every single day?” Ambrose looks at Doxley. Then at himself.',
  '“Oh,” says Ambrose. “It wasn’t you that made us late. It was me. I’m sorry, Doxley.”',
  'On Sunday, Ambrose is up first! And Doxley, for once, is fast asleep. Ambrose smiles and makes breakfast. Shh.',
  'Up Comet Crag they march, with one small bag each. Mossbert pulls the cart up the steepest bit.',
  'Sunset. Here comes the Silver Comet, right over their heads! One comet, three friends, and nobody blaming anybody.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A postcard arrives: the Silver Comet will fly over Comet Crag on Sunday! “Three days’ walk,” says Sir Ambrose Fogbottom the walrus. “We leave Monday!” {name} is coming too.',
  'On Monday, Doxley the sausage dog sits by the door with his little red backpack on, tail thumping. “Doxley!” shouts Ambrose, flapping his very long list. “Why aren’t you ready?”',
  '“I am ready,” says Doxley. But Ambrose spends all of Monday hunting for his glasses: under the bed, in the teapot, in the bath. They are on his head.',
  'On Tuesday, Ambrose packs two tents, three hats, a bathtub, a piano and a fishing net. “Doxley!” he shouts from under the pile. “Why aren’t you ready?”',
  '“I’ve been ready since Monday,” says Doxley. But the cart is so heavy it won’t move an inch. Ambrose unpacks. Ambrose repacks. And Tuesday is gone.',
  'On Wednesday, off they go at last! Ten steps later, Ambrose stops. “The map! I forgot the map!” Back they go. “Doxley, you’ve made us late again!”',
  'With the map, they march all afternoon, very fast. But the map is upside down. By bedtime, they are standing outside their own front door.',
  'On Thursday, SQUELCH! The cart sinks deep in the mud on Squelch Lane. Ambrose sits down on a log and folds his flippers. “Somebody! Come and fix this!”',
  'Along ambles Mossbert, a huge, helpful moose with a bird’s nest in his antlers. “Hello,” says Mossbert kindly. “Have you tried pushing it yourself first?”',
  'So Ambrose pushes. Doxley pushes. {name} pushes too. Then Mossbert gives one little nudge with his nose. POP! Out it rolls. “Try first,” says Mossbert, “and help comes easier.”',
  'On Friday, Ambrose stops every mile to write a new list. One list, two lists, three lists, four. Doxley lies down in the grass and sighs.',
  'On Saturday, Ambrose oversleeps until lunchtime. “Doxley! Why didn’t you wake me? Why aren’t you ready?” Doxley is sitting by the tent door. Backpack on. Of course.',
  '{name} has a question. “Ambrose, who has been ready every single day?” Ambrose counts: Monday, Doxley. Tuesday, Doxley. Wednesday, Doxley. Thursday, Friday, Saturday… Doxley.',
  'Ambrose’s moustache droops. “Oh dear. It wasn’t you who made us late. It was me, and I kept blaming you. I’m sorry, Doxley.” Doxley wags his tail.',
  'On Sunday, Ambrose is up first for the very first time! And Doxley, for once, is fast asleep. “Doxley, why aren’t…” Ambrose stops, smiles, and makes breakfast instead.',
  'Up Comet Crag they march, with one small bag each and no piano. Mossbert trots by and pulls the cart up the steepest bit.',
  'Sunset. Here comes the Silver Comet, right over their heads! {name} points. Ambrose finds his glasses on his head, just in time. One comet, three friends, and no blaming at all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A postcard arrives: the Silver Comet will fly over Comet Crag on Sunday at sunset! “It’s three days’ walk,” says Sir Ambrose Fogbottom, a walrus with an enormous moustache. “We leave Monday!” {name} is coming too.',
  'On Monday, Doxley the sausage dog sits by the door with his little red backpack on, tail thumping. “Doxley!” shouts Ambrose, flapping a list as long as a scarf. “Why aren’t you ready?”',
  '“I am ready,” says Doxley. But Ambrose spends all of Monday hunting for his glasses: under the bed, in the teapot, inside his bobble hat, in the bath. They are on his head.',
  'On Tuesday, Ambrose packs two tents, three hats, a bathtub, a piano, a fishing net and a spare moustache comb. “Doxley!” he shouts from under the pile. “Why aren’t you ready?”',
  '“I’ve been ready since Monday,” says Doxley patiently. But the cart is so heavy it won’t move an inch. Ambrose unpacks. Ambrose repacks. Ambrose unpacks again. And Tuesday is gone.',
  'On Wednesday, off they go at last! Ten steps later, Ambrose stops. “The map! I forgot the map!” Back they go to get it. “Doxley, you’ve made us late again!” Doxley says nothing.',
  'With the map, they march all afternoon, very fast and very proud. But the map is upside down. By bedtime, they are standing outside their very own front door. Doxley raises one eyebrow.',
  'On Thursday, SQUELCH! The cart sinks deep in the mud on Squelch Lane. Ambrose sits down on a log and folds his flippers. “Somebody! Anybody! Come and fix this at once!”',
  'Along ambles Mossbert, a huge, helpful moose with a bird’s nest in his antlers. “Hello,” says Mossbert kindly. “I’d love to help. Have you tried pushing it yourself first?”',
  'So Ambrose pushes. Doxley pushes. {name} pushes too. Then Mossbert gives one little nudge with his big soft nose. POP! Out it rolls. “Try first,” says Mossbert, “and help comes easier.”',
  'On Friday, Ambrose stops every mile to write a new list. One list, two lists, three lists, four. Doxley lies down in the grass, rests his chin on his paws and sighs.',
  'On Saturday, Ambrose oversleeps until lunchtime. “Doxley! Why didn’t you wake me? Why aren’t you ready?” But Doxley is sitting by the tent door, backpack on, as always. Of course he is.',
  '{name} has a question. “Ambrose, who has been ready every single day?” Ambrose counts on his flippers. Monday, Doxley. Tuesday, Doxley. Wednesday, Doxley. Thursday, Friday, Saturday… Doxley. Every time, Doxley.',
  'Ambrose’s moustache droops. “Oh dear. It wasn’t you who made us late. It was me, and I kept blaming you. I’m sorry, Doxley.” Doxley wags his tail and licks his flipper.',
  'On Sunday, Ambrose is up first for the very first time, with one list that says just “Go.” And Doxley, for once, is fast asleep. “Doxley, why aren’t…” Ambrose stops, smiles, and makes breakfast.',
  'Up Comet Crag they march, with one small bag each and no piano at all. Mossbert trots by and pulls the cart up the steepest bit, humming to the bird in his antlers.',
  'Sunset. Here comes the Silver Comet, right over their heads, trailing silver sparks! {name} points. Ambrose finds his glasses on his head, just in time. One comet, three friends, and no blaming at all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A postcard arrives: the Silver Comet will fly over Comet Crag on Sunday at sunset! “It’s three days’ walk,” says Sir Ambrose Fogbottom, a walrus with an enormous moustache and a stripy bobble hat. “We leave first thing Monday!” {name} is coming too.',
  'On Monday, Doxley the sausage dog sits by the door with his little red backpack on and a compass on his collar, tail thumping. “Doxley!” shouts Ambrose, flapping a list as long as a scarf. “Why aren’t you ready?”',
  '“I am ready,” says Doxley. But Ambrose spends all of Monday hunting for his glasses: under the bed, in the teapot, inside his bobble hat and down the bath plughole. They are on his head, the whole time.',
  'On Tuesday, Ambrose packs two tents, three hats, a bathtub, a piano, a fishing net, a rubber duck and a spare moustache comb. “Doxley!” he shouts from somewhere under the pile. “Why aren’t you ready?”',
  '“I’ve been ready since Monday,” says Doxley patiently. But the cart is so heavy it won’t move an inch. Ambrose unpacks. Ambrose repacks. Ambrose unpacks again, and finds the rubber duck in his hat. And Tuesday is gone.',
  'On Wednesday, off they go at last! Ten steps later, Ambrose stops short. “The map! I forgot the map!” Back they go to get it. “Doxley, you’ve made us late again!” Doxley says nothing at all. He just waits.',
  'With the map, they march all afternoon, very fast and very proud, past three windmills and a duck pond. But the map is upside down. By bedtime, they are standing outside their very own front door. Doxley raises one eyebrow.',
  'On Thursday, SQUELCH! The cart sinks deep in the mud on Squelch Lane, right up to its wheels. Ambrose sits down on a log and folds his flippers. “Somebody! Anybody! Come and fix this at once!”',
  'Along ambles Mossbert, a huge, helpful moose with a bird’s nest in his antlers and a very calm face. “Hello,” says Mossbert kindly. “I’d love to help. But tell me, have you tried pushing it yourself first?”',
  'So Ambrose pushes, puffing. Doxley pushes with his little paws. {name} pushes too. Then Mossbert gives one gentle nudge with his big soft nose. POP! Out it rolls. “Try first,” says Mossbert, “and help always comes easier.”',
  'On Friday, Ambrose stops every mile to write a new list about how to walk faster. One list, two lists, three lists, four. Doxley lies down in the grass, rests his chin on his paws and sighs.',
  'On Saturday, Ambrose oversleeps until lunchtime, snoring like a foghorn. “Doxley! Why didn’t you wake me? Why aren’t you ready?” But Doxley is sitting by the tent door, backpack on, compass shining, as always. Of course he is.',
  '{name} has a question. “Ambrose, who has been ready every single day?” Ambrose counts slowly on his flippers. Monday, Doxley. Tuesday, Doxley. Wednesday, Doxley. Thursday, Friday, Saturday… Doxley. Every single time, Doxley. His moustache twitches.',
  'Ambrose’s moustache droops right down to his tummy. “Oh dear. It wasn’t you who made us late. It was me, dawdling, and I kept blaming you. I’m sorry, Doxley.” Doxley wags his tail and gives Ambrose’s flipper a lick.',
  'On Sunday, Ambrose is up first for the very first time, with one short list that says just “Go.” And Doxley, for once, is fast asleep. “Doxley, why aren’t…” Ambrose stops himself, smiles, and makes breakfast instead.',
  'Up Comet Crag they march, with one small bag each and no piano at all. Mossbert trots by and pulls the cart up the steepest bit, humming to the bird in his antlers, because this time they tried first.',
  'Sunset. Here comes the Silver Comet, right over their heads, trailing a long tail of silver sparks! {name} points. Ambrose finds his glasses on his head, just in time. One comet, three friends, and no blaming anybody at all.',
];

export default {
  id: 'sir-ambrose-fogbottom-is-nearly-ready',
  title: 'Sir Ambrose Fogbottom Is Nearly Ready',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'counting-days',
  touches: ['counting-along', 'opposite-pals'],
  source: { tale: 'The Traveler and His Dog', origin: "Aesop's Fables (Townsend no. 10)" },
  blurb:
    'Monday: Sir Ambrose the walrus can’t find his glasses. Tuesday: he packs a piano. Wednesday: the map is upside down. And every single day, he asks his sausage dog why HE isn’t ready. {name} counts the days, and asks who really was.',
  lesson:
    'Don’t blame others when you are the one running late. Try first, own up, and off you go.',
  artStyle:
    'Warm, sunny colored-pencil and watercolor illustration with a vintage travel-poster feel and a little day-of-the-week banner in the corner of every page. The countryside rolls with patchwork fields, three windmills, a duck pond, a very muddy Squelch Lane and, far away, Comet Crag, a tall purple hill with a flat top under a big sky. Sir Ambrose Fogbottom is a large, round, brown walrus with a huge droopy white moustache, small tusks, a red-and-cream stripy bobble hat and little round gold glasses that are pushed up on his head on almost every page (readers can spot them); he always carries a list that grows longer on each page, trailing on the ground. Doxley is a small, long, chestnut sausage dog with floppy ears, a tiny red backpack and a brass compass on his collar, always sitting neatly, ready, by the door or the cart. Their wooden cart has two big yellow wheels. Mossbert is a huge, gentle, brown moose with soft eyes and a little bird’s nest (with one blue bird) in his antlers. Palette: meadow greens, sunflower yellow, sky blue, cart red, deepening to sunset orange and violet on the last page, with the Silver Comet a bright white-silver streak.',
  scenes: [
    'A postcard of the Silver Comet in Ambrose’s flipper; the child reading it over his shoulder; Doxley’s tail wagging.',
    'Monday: Doxley sitting by the front door with his red backpack on; Ambrose flapping a list as long as a scarf.',
    'Ambrose searching under the bed, in the teapot and in the bath; his gold glasses on top of his bobble hat the whole time.',
    'Tuesday: a cart piled sky-high with tents, hats, a bathtub, a piano and a fishing net; Ambrose shouting from under the pile.',
    'Ambrose unpacking and repacking in a mess across the lawn; Doxley still waiting by the door; the sun setting.',
    'Wednesday: setting off down the lane; Ambrose stopped short ten steps later, slapping his forehead.',
    'Marching proudly with an upside-down map past windmills and a duck pond; ending back at their own front door at dusk; Doxley raising one eyebrow.',
    'Thursday: the cart sunk up to its yellow wheels in mud on Squelch Lane; Ambrose sitting on a log, flippers folded.',
    'Mossbert the huge moose with a bird’s nest in his antlers ambling up, asking kindly.',
    'Ambrose, Doxley and the child pushing the cart; Mossbert nudging it with his nose; the cart popping out with a splatter.',
    'Friday: Ambrose writing list after list at every milestone; Doxley lying with his chin on his paws.',
    'Saturday: a tent at noon, Ambrose snoring like a foghorn; Doxley sitting by the tent door, backpack on.',
    'The child asking the question; Ambrose counting on his flippers; little picture bubbles of Doxley waiting each day.',
    'Ambrose’s moustache drooping to his tummy as he says sorry; Doxley licking his flipper.',
    'Sunday dawn: Ambrose up first, frying pancakes, a list that says only “Go.”; Doxley curled up asleep.',
    'Marching up Comet Crag with small bags; Mossbert pulling the cart up the steep bit, humming to his bird.',
    'Sunset on the crag top: the Silver Comet streaking overhead; the child pointing; Ambrose finally putting on his glasses; Doxley howling happily.',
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
      ask: 'What should {name} pack for the trip: a torch, or a big bag of biscuits?',
      options: [
        {
          icon: '🔦',
          label: 'A torch',
          line: 'One torch, packed in a minute. Easy!',
        },
        {
          icon: '🍪',
          label: 'A bag of biscuits',
          line: 'One bag of biscuits, packed in a minute. Easy!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Where should {name} push: at the back of the cart, or on the muddy wheel?',
      options: [
        {
          icon: '🛒',
          label: 'The back of the cart',
          line: 'Hands on the back of the cart. Ready, steady… heave!',
        },
        {
          icon: '🛞',
          label: 'The muddy wheel',
          line: 'Hands on the muddy wheel. Ready, steady… heave!',
        },
      ],
    },
  ],
} satisfies StarterStory;
