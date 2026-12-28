import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tidbit! Look!',
  'A giant bone!',
  'Too deep. Hmm.',
  'Drink the pond!',
  'Measure! So many slurps!',
  'SLURP! SLURP!',
  'Slosh, slosh. Hic!',
  '“Our house!” Quack!',
  'Roll, roll, roll!',
  '{name}: “Who can dive?”',
  'Bubbsy! Bloop!',
  'SQUEAK!',
  'A toy?! Best ever!',
  'Sorry, ducks.',
  'Fetch! Slosh, slosh!',
  'Think first!',
  'Go SMART! Squeak.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is by a pond with two dogs. Wallop is big and loud. Tidbit is small and smart. “Tidbit! Look!” yells Wallop.',
  '“There’s a giant bone in the pond!” says Wallop. “Oh! That IS a big bone,” says Tidbit.',
  '“Let’s get it!” “We can’t, Wallop. It’s way down at the bottom, and we can’t dive.”',
  '“I know! We’ll drink up all the water!” “The WHOLE pond?” asks Tidbit. “Yes! Go BIG!” says Wallop.',
  '{name} and Tidbit measure the pond. “That’s nine thousand slurps!” says Tidbit. That’s so many!',
  'SLURP! SLURP! “Is it working?” asks Wallop. “Just a tiny bit,” says Tidbit.',
  'They drink and drink. Now their tummies are so full! Slosh, slosh. “I feel like a water balloon,” says Wallop. Hic!',
  'A mother duck swims up. “Stop that!” she says. “We live here! You’re drinking our house!” Oops!',
  'Now the dogs are so round that they can’t stand up. They just roll! “I can’t see my paws,” says Wallop.',
  '{name} thinks about it. “You can’t dive,” says {name}. “But who can?” A little bird swims by the reeds.',
  '“Bubbsy can!” says the duck. Bubbsy is a little bird who dives for fish. Down she goes! Bloop!',
  'Up she comes with the bone! But it goes SQUEAK! “Is it… a toy?” asks Wallop. It is!',
  '“We drank all that water for a toy?” asks Tidbit. “It’s the best toy EVER!” says Wallop.',
  '“We’re sorry we drank your house,” they tell the duck. “The stream will fill it up again,” she says.',
  'Now they all play with the toy. Wallop runs to get it. Slosh, slosh! The baby ducks cheer.',
  '“Next time, let’s stop and think first,” says Tidbit. “And ask a friend!” says Wallop.',
  'Now they take a nap in the sun with {name}. “Go SMART,” says Wallop. Squeak.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At Gurglebottom Pond, under two warm suns, {name} sits with two dog pals. “Tidbit! TIDBIT! Look!” “Shh, Wallop. I’m measuring a worm.”',
  '“In the pond! At the bottom! A GIANT bone!” “…Wallop. That is the biggest bone I have ever seen.”',
  '“Let’s fetch it!” “We can’t, Wallop. You can’t dive. Your ears float like water wings.” “Then we need a BIG plan.”',
  '“I’ve got it! We drink the pond!” “…Drink. The WHOLE pond?” “Go BIG or go home, Tidbit!”',
  '{name} holds the measuring tape while Tidbit measures. “Wallop, this pond is about nine thousand slurps.” “So… after lunch?”',
  'SLURP! SLURP! SLUUURP! “Tidbit, is it working?” “Hmm. The pond is one whisker lower.” “Told you!”',
  'More slurping. Their tummies grow round and tight. “Tidbit… I feel like a water balloon.” Slosh. Slosh. Hic!',
  'A mother duck paddles up, with six ducklings. “Excuse me. You are drinking our house.” “…Sorry. Hic!”',
  'Now the dogs are too round to stand up. They roll like barrels. “Tidbit, I can’t see my paws.” “You never could.”',
  '“Maybe we go BIGGER?” “Wallop. No.” {name} has a better question. “Who is good at going underwater?”',
  '“Bubbsy the grebe!” quacks Mrs Paddlefoot. Bubbsy, a little bird with a tufty head, dives straight down. Bloop!',
  'Bubbsy pops up, holding the bone. It goes… SQUEAK! “Tidbit… is it a toy?” Tidbit reads the label. “Not for eating.”',
  '“We drank half a pond… for a squeaky toy?” “…Tidbit. This is the best toy EVER.” SQUEAK!',
  '“Sorry for drinking your house, Mrs Paddlefoot.” “Quack. The stream will fill it up again by tea time.”',
  'Then everyone plays fetch. Wallop runs. Slosh, slosh! Tidbit measures. “Thirty-two paws! A new record!”',
  '“Next time a plan is nine thousand slurps long…” “…we stop, think, and ask a friend who can dive.”',
  'Everyone naps in the sun beside {name}. “Tidbit?” “Yes, Wallop?” “Go SMART or go home.” “…That’s my line now.” Squeak.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At Gurglebottom Pond, under two warm suns, {name} is sitting with two dog pals: big, shaggy Wallop Slurpwell and tiny, wiry Tidbit Primwhisk. “Tidbit! TIDBIT! Look!” “Shh, Wallop. I’m measuring a worm.”',
  '“In the pond! At the very bottom! A GIANT bone! It fell off the Snack Rocket!” “…Wallop. That is the biggest bone I have ever seen. It is longer than you.”',
  '“Let’s fetch it!” “We can’t, Wallop. You can’t dive. Your ears float like water wings. Last time, you bobbed for an hour.” “Then we need a BIG plan.”',
  '“I’ve got it! We drink the pond! Then we just walk down and pick up the bone!” “…Drink. The WHOLE pond?” “Go BIG or go home, Tidbit!”',
  '{name} holds one end of the tape while Tidbit measures the pond, twice. “Wallop, this pond is about nine thousand slurps.” “Nine thousand? So… after lunch?”',
  'SLURP! SLURP! SLUUUURP! “Tidbit, is it working?” Tidbit measures the water. “Hmm. The pond is one whisker lower.” “TOLD you! Go BIG!” “It was a very small whisker.”',
  'More slurping. Lots more. Their tummies grow round and tight as drums. “Tidbit… I feel like a water balloon.” “Me too, Wallop.” Slosh. Slosh. Hic!',
  'Mrs Paddlefoot the duck paddles up, with six ducklings in a row. “Excuse me. You are drinking our house.” The dogs look at each other. “…Sorry. Hic!”',
  'Now the dogs are far too round to stand up. They roll like barrels, slosh-slosh, down the bank. “Tidbit, I can’t see my paws.” “Wallop, you never could.”',
  '“Maybe… we go BIGGER?” “Wallop. No. No more slurps.” {name} has a much better question: “Who here is good at going underwater?” All six ducklings point.',
  '“Bubbsy the grebe!” quacks Mrs Paddlefoot. Bubbsy is a little brown diving bird with a tufty crest, and diving is her favourite thing. She tucks in her wings. Bloop!',
  'Up pops Bubbsy, holding the giant bone. It goes… SQUEAK! “Tidbit… why is it squeaking?” Tidbit reads the label. “It says: SQUEAKY TOY. NOT FOR EATING.”',
  '“We drank half a pond… for a squeaky toy?” Wallop looks at the toy for a long time. “…Tidbit. This is the best toy EVER.” SQUEAK! SQUEAK!',
  '“Sorry for drinking your house, Mrs Paddlefoot.” “Quack. That’s all right, dears. The stream will fill it up again by tea time. Just please don’t do it twice.”',
  'Then everyone plays fetch: dogs, ducklings and Bubbsy. Wallop runs, and his tummy goes slosh, slosh! Tidbit measures every throw. “Thirty-two paws! A new record!”',
  '“Wallop, next time a plan is nine thousand slurps long…” “…we stop, we think, and we ask a friend who can dive.” “Exactly. Go BIG is fine. Go SILLY is not.”',
  'Everyone naps in the sun beside {name}, tummies slowly shrinking. “Tidbit?” “Yes, Wallop?” “Go SMART or go home.” “…That’s my line now?” “It’s OUR line.” Squeak.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At Gurglebottom Pond, under two warm suns, {name} is sitting with two dog pals: big, shaggy Wallop Slurpwell in a red bandana, and tiny, wiry Tidbit Primwhisk with a measuring-tape collar. “Tidbit! TIDBIT! Look!” “Shh, Wallop. I’m measuring a worm.”',
  '“In the pond! At the very bottom! A GIANT bone! It fell off the Snack Rocket this morning!” “…Wallop. That is the biggest bone I have ever seen. It is longer than you. And you are long.”',
  '“Let’s fetch it!” “We can’t, Wallop. You can’t dive. Your ears float like water wings. Last time you tried, you bobbed about for an hour.” “Then we need a BIG plan.” “Oh dear.”',
  '“I’ve got it! We drink the pond! All of it! Then we just stroll down and pick up the bone!” “…Drink. The WHOLE pond?” “Go BIG or go home, Tidbit!” “I am home. This is my pond.”',
  '{name} holds one end of the tape while Tidbit measures the pond, then measures it again to be sure. “Wallop, this pond is about nine thousand slurps.” “Nine thousand? Easy. So… after lunch?”',
  'SLURP! SLURP! SLUUUURP! “Tidbit, is it working?” Tidbit checks the water with her tape. “Hmm. The pond is one whisker lower.” “TOLD you! Go BIG!” “It was a very, very small whisker.”',
  'More slurping. Lots and lots more. Their tummies grow round and tight as drums. “Tidbit… I feel like a water balloon.” “Me too, Wallop. A small one.” Slosh. Slosh. Hic!',
  'Mrs Paddlefoot the duck paddles up, with six ducklings bobbing behind her in a row. “Excuse me. You are drinking our house.” The dogs look at each other. “…Sorry, Mrs Paddlefoot. Hic!”',
  'Now the dogs are far too round to stand up. They roll like barrels, slosh-slosh-slosh, down the grassy bank. “Tidbit, I can’t see my paws.” “Wallop, you never could. Your ears are in the way.”',
  '“Maybe… we just go BIGGER?” “Wallop. No. No more slurps. Ever.” {name} has a much better question: “Who here is really good at going underwater?” All six ducklings point the same way.',
  '“Bubbsy the grebe!” quacks Mrs Paddlefoot. Bubbsy Divewell is a little brown diving bird with a tufty crest, and diving is her favourite thing in the world. She tucks in her wings. Bloop!',
  'Up pops Bubbsy, holding the giant bone in her beak. It goes… SQUEAK! “Tidbit… why is the bone squeaking?” Tidbit reads the label out loud. “It says: SQUEAKY TOY. NOT FOR EATING.”',
  '“We drank half a pond… for a squeaky toy?” Wallop stares at the toy for a long, long time. Then his tail starts to wag. “…Tidbit. This is the best toy EVER.” SQUEAK! SQUEAK!',
  '“Sorry for drinking your house, Mrs Paddlefoot.” “Quack. That’s quite all right, dears. The stream will fill it up again by tea time. But please, never do it twice.”',
  'Then everyone plays fetch together: dogs, ducklings and Bubbsy. Wallop runs, and his tummy goes slosh, slosh, slosh! Tidbit measures every single throw. “Thirty-two paws! A brand-new record!”',
  '“Wallop, next time a plan is nine thousand slurps long…” “…we stop, we think, and we ask a friend who can dive.” “Exactly. Going BIG is fine. Going impossible is just soggy.”',
  'Everyone naps in the sunshine beside {name}, tummies slowly shrinking back to normal. “Tidbit?” “Yes, Wallop?” “Go SMART or go home.” “…That’s my line now?” “It’s OUR line.” Squeak.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At Gurglebottom Pond, under two warm suns, {name} is sitting with two dog pals: big, shaggy Wallop Slurpwell in a frayed red bandana, and tiny, wiry Tidbit Primwhisk with eyebrows like scrubbing brushes and a measuring-tape collar. “Tidbit! TIDBIT! Look!” “Shh, Wallop. I’m measuring a worm.”',
  '“In the pond! At the very, very bottom! A GIANT bone! It fell off the Snack Rocket this morning, I saw it go plop!” “…Wallop. That is the biggest bone I have ever seen. It is longer than you. And you are extremely long.”',
  '“Let’s fetch it!” “We can’t, Wallop. You can’t dive. Your ears float like water wings. Last time you tried, you bobbed about like a cork for an hour.” “Then we need a BIG plan.” “Oh dear. Here it comes.”',
  '“I’ve got it! We drink the pond! All of it! Then we just stroll down the dry bottom and pick up the bone!” “…Drink. The WHOLE pond?” “Go BIG or go home, Tidbit!” “Wallop, I am home. This is my pond.”',
  '{name} holds one end of the tape while Tidbit measures the pond, then measures it again, to be absolutely sure. “Wallop, this pond is about nine thousand slurps.” “Nine thousand? Pfff. Easy. So we’ll be finished… after lunch?”',
  'SLURP! SLURP! SLUUUURP! “Tidbit, is it working?” Tidbit dips her tape into the water and squints. “Hmm. The pond is one whisker lower.” “TOLD you! Go BIG!” “Wallop, it was a very, very, very small whisker.”',
  'More slurping. Lots and lots and lots more. Their tummies grow round and tight as drums, and every step makes a gurgle. “Tidbit… I feel like a water balloon.” “Me too, Wallop. A small one.” Slosh. Slosh. Hic!',
  'Mrs Paddlefoot the duck paddles up, with six fluffy ducklings bobbing behind her in a row. “Excuse me, you two. You are drinking our house.” The dogs look at each other, dripping. “…Sorry, Mrs Paddlefoot. Hic!”',
  'Now the dogs are far too round to stand up. They roll like barrels, slosh-slosh-slosh, all the way down the grassy bank. “Tidbit, I can’t see my paws.” “Wallop, you never could. Your ears are always in the way.”',
  '“Maybe… we just go BIGGER?” “Wallop. No. No more slurps. Not one.” {name} has a much better question: “Who here is really, really good at going underwater?” All six ducklings point their wings the same way.',
  '“Bubbsy the grebe!” quacks Mrs Paddlefoot. Bubbsy Divewell is a little brown diving bird with a tufty crest and eyes as red as berries, and diving is her favourite thing in the whole world. She tucks in her wings. Bloop!',
  'Up pops Bubbsy, holding the giant bone in her beak as if it weighs nothing at all. It goes… SQUEAK! “Tidbit… why is the bone squeaking?” Tidbit reads the label out loud. “It says: SQUEAKY TOY. NOT FOR EATING.”',
  '“We drank half a pond… for a squeaky toy?” Wallop stares at the toy for a long, long, long time. Then, slowly, his tail starts to wag. “…Tidbit. This is the best toy EVER.” SQUEAK! SQUEAK! SQUEAK!',
  '“We’re very sorry for drinking your house, Mrs Paddlefoot.” “Quack. That’s quite all right, dears. The stream will fill it up again by tea time. But please, please, never do it twice. My ducklings got seasick.”',
  'Then everyone plays fetch together: two dogs, six ducklings and one grebe. Wallop gallops after every throw, and his tummy goes slosh, slosh, slosh! Tidbit measures every single throw. “Thirty-two paws! A brand-new record!”',
  '“Wallop, next time a plan is nine thousand slurps long…” “…we stop, we think, and we ask a friend who is good at diving.” “Exactly. Going BIG is fine, Wallop. Going impossible just makes you soggy.”',
  'Everyone naps in the warm sunshine beside {name}, tummies slowly shrinking back to their normal size. “Tidbit?” “Yes, Wallop?” “Go SMART or go home.” “…Hang on, is that my line now?” “It’s OUR line.” Squeak.',
];

export default {
  id: 'wallop-slurpwell-will-drink-the-whole-pond',
  title: 'Wallop Slurpwell Will Drink the Whole Pond (Slurp!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'shout-along', 'oops-to-wow'],
  source: { tale: 'The Dogs and the Hides', origin: 'Aesop’s Fables (Townsend no. 267)' },
  blurb:
    'A giant bone is lying at the bottom of Gurglebottom Pond, and big, shaggy Wallop has a BIG plan: drink the pond. Tiny Tidbit has measured it. It is nine thousand slurps. Go BIG or go home… or maybe, with a little help from {name}, go smart.',
  lesson:
    'When a plan is impossible, stop, think, and find a smarter way, or ask a friend who can help.',
  artStyle:
    'Two-color-plus risograph print style with grainy textures and slightly off-register edges, in teal, sunflower yellow, tomato red and soft pink: Gurglebottom Pond, a round blue-green pond with reeds, a little stream trickling in, and two warm suns in a pale sky; a small silver Snack Rocket zooming away overhead. Wallop Slurpwell is a huge, shaggy, sandy-colored hound with enormously long floppy ears that float on the water like water wings, a tongue that is always out, and a frayed red bandana. Tidbit Primwhisk is a tiny, wiry grey terrier with bushy eyebrows like scrubbing brushes and a yellow measuring tape worn as a collar. After drinking, both dogs are drawn round as beach balls with little slosh-wave marks. The giant bone is a bright pink squeaky toy with a white label. Mrs Paddlefoot is a brown mother duck with six fluffy yellow ducklings in a row. Bubbsy Divewell is a small brown grebe with a tufty crest and berry-red eyes. Comic-strip timing: big reaction faces, speech in bold, lots of white space for the dialogue.',
  scenes: [
    'Gurglebottom Pond under two suns: the child on the bank with Wallop the huge shaggy hound pointing excitedly, and tiny Tidbit measuring a worm with her tape collar.',
    'A giant pink bone shape lying on the bottom of the clear pond; a Snack Rocket zooming away overhead; the two dogs staring.',
    'A flashback of Wallop bobbing on the water, his long ears floating like water wings; Tidbit shaking her head.',
    'Wallop striking a heroic pose with a BIG idea; Tidbit’s eyebrows shooting up.',
    'The child holding one end of the yellow measuring tape across the pond; Tidbit doing sums in the air.',
    'Both dogs slurping at the edge; Tidbit checking the water line, one whisker lower.',
    'The dogs with round, tight tummies, slosh lines and a hiccup bubble.',
    'Mrs Paddlefoot the duck and six ducklings looking very unimpressed; the dogs dripping and embarrassed.',
    'Two round dogs rolling down the grassy bank like barrels; Wallop unable to see his paws.',
    'The child asking a question; six ducklings all pointing their wings toward the reeds.',
    'Bubbsy the little grebe with a tufty crest diving straight down; BLOOP bubbles.',
    'Bubbsy popping up with the giant pink bone; a big SQUEAK; Tidbit reading the label.',
    'Wallop staring at the squeaky toy, then his tail wagging wildly.',
    'The dogs apologizing to Mrs Paddlefoot; a little stream trickling into the pond to fill it back up.',
    'Everyone playing fetch: Wallop galloping with slosh lines, ducklings cheering, Tidbit measuring the throw.',
    'The two dogs sitting together, talking it over; Tidbit holding up the tape like a teacher.',
    'Everyone napping in the sunshine by the child, the dogs’ tummies shrinking, the pink squeaky toy between them.',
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
      ask: 'Wallop wants to drink the whole pond! What should {name} do: help Tidbit measure it, or ask Wallop if he is sure?',
      options: [
        {
          icon: '📏',
          label: 'Help measure',
          line: '“I’ll help you measure, Tidbit,” says {name}.',
        },
        {
          icon: '🤔',
          label: 'Ask “Are you sure?”',
          line: '“Are you sure, Wallop?” asks {name}. “SURE!” So out comes the measuring tape.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Who should {name} ask for help: the duck family, or the little bird by the reeds?',
      options: [
        {
          icon: '🦆',
          label: 'The duck family',
          line: '“Do you know a good diver?” {name} asks the ducks.',
        },
        {
          icon: '🐦',
          label: 'The reed bird',
          line: '{name} waves to the little bird bobbing by the reeds.',
        },
      ],
    },
  ],
} satisfies StarterStory;
