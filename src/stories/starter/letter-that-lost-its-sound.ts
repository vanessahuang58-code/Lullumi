import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Yaaawn. Bubble! “…Ee?”',
  '“Ee! EE!” “Uh-oh.”',
  '“Us.” HONK!',
  '“All.” “Ee.” Bzzz?',
  'Sss! T-t-t! Zzz!',
  '“Anana!” “Mmm.”',
  '“Ig. Lue. Oat.” What?',
  'Buh! Buh! Buh, {name}!',
  'Nothing. Bubbles!',
  'Puh! Buh! Feel it?',
  'Bubbles… hmm!',
  'That one wobbles!',
  'POP! BUH!',
  'Bus! Ball! Bee!',
  'Tub! Crab! Web! Buh!',
  'b! d! Look: bed!',
  'Big blue bubbles bounce!',
  'M yawns. Bubble. Oh no!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is the letter B. One morning, B yawned and blew a big bubble. Then B said hello to M. “Good morning, M! I’m… ee?”',
  '“Ee!” says B. “EE!” That’s not right! B can’t say its own sound! “Mmm,” says M. “That’s not a buh.”',
  '“Try to say bus,” says M. “Us,” says B. The bus honks. That’s not its name!',
  '“Try to say ball.” “All.” “Try to say bee.” “Ee.” Now the bee doesn’t know who you mean!',
  'The other letters come out of their houses. Every letter has a sound! S says, “Sss!” T says, “T-t-t!” Z says, “Zzz!” But B has no sound at all.',
  '“My sound is gone!” cries B. “Now my banana is an ANANA!” M takes a bite. “Mmm. It’s still yummy.”',
  'There’s a boat on the pond. Its name is BIG BLUE BOAT. B reads it. “Ig! Lue! Oat!” What’s missing? Can you say it the right way?',
  '“I know that sound!” says {name}. “Put your lips together. Now pop them open. Buh! Buh! Buh!” Can you say it too?',
  'B tries. B’s lips pop open, but no sound comes out. B is so worried that B blows more bubbles.',
  'P comes to help. “My lips pop too!” says P. “Puh! Puh!” But that’s not the sound. Put your hand on your neck and say “buh.” Can you feel it buzz? P doesn’t buzz.',
  'Bubbles! That makes {name} think. “B, did you blow a bubble this morning?” “Yes,” says B. “When I yawned.” Maybe the sound is in the bubble!',
  'They look up. There are lots of bubbles in the sky. They listen. One bubble says, “Buh-buh-buh-buh!” That’s the one!',
  'POP! The bubble breaks, and the sound comes out. It goes right back to B. “BUH!” says B. It’s back!',
  '“Bus! Ball! Bee! BANANA!” shouts B. Say it with B! Buh! Buh! Buh!',
  '“Look! I can be at the end of a word too!” says B. Tub! Crab! Web! Listen for the “buh” at the end. Can you hear it?',
  'This is d. Little b and little d look almost the same! How can you tell? Make two fists with your thumbs up. Put them together. It looks like a bed! b is first, and d is last.',
  'Now let’s say something silly! “Big blue bubbles bounce by a bear in a boat.” Say it fast! How many times do you hear “buh”?',
  'Then M gets sleepy. M yawns, right into a bubble. “…Nnn?” says M. Oh no! Not again!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Morning on Letter Lane. B stretches and yawns into a big bubble, as B always does. “Good morning, M!” says B. “I am… ee?”',
  '“Ee,” says B. “Ee! EEE!” M stops humming. “Mmm,” says M. “That… is not a buh.” B’s eyes go very wide.',
  '“Let’s test it,” says M. “Say bus.” “Us,” says B. HONK! The bus does not like being called “us.”',
  '“Say ball.” “All.” The ball rolls away, sulking. “Say bee.” “Ee.” The bee buzzes in a circle. Bzzz?',
  'The other letters come out to look. Every letter has its own sound. S hisses, “Sss!” T taps, “T-t-t!” Z buzzes, “Zzz!” Everybody’s sound works. Everybody’s but B’s.',
  '“Without my sound,” wails B, “my bed is an ED! My banana is an ANANA!” M sniffs it. “Mmm. Still yummy.”',
  'B tries to read the name on a boat: BIG BLUE BOAT. “Ig. Lue. Oat!” says B. A duck looks puzzled. Can you help? Put the sound back and say all three words!',
  '{name} comes along. “I know that sound! Lips together, then pop them open.” Say it with {name}: Buh! Buh! Buh!',
  'B squeezes both lips together and pops them open. Nothing. Not a buh. B gets nervous and blows bubbles. Lots of bubbles.',
  'Then P comes to help. “My lips pop, too. Puh! Is that it?” Not quite. Put your hand on your throat and say “buh.” It buzzes! Now say “puh.” No buzz. B’s sound is the buzzy one.',
  '{name} watches the bubbles. “B,” says {name}, “did you blow a bubble this morning?” “I always do,” sniffs B. “When I yawn.”',
  'They look up. Bubbles float all over Letter Lane. One hums “sss.” One hums “mmm.” And one wobbles: “b-b-b-b.”',
  'POP! The wobbly bubble bursts, and out jumps a sound. BUH! It zips straight back to B. B opens up… “BUH!”',
  '“Bus! Ball! Bee! BANANA!” shouts B. The bus honks hello. Everyone on Letter Lane cheers: Buh! Buh! Buh!',
  '“And I’m not only at the front!” says B. “I can be at the end.” Tub. Crab. Web. Can you hear the “buh” hiding there? “I can even be in the middle!” Rab-bit!',
  'Then little d walks by. Little b and little d look almost the same! Here’s a trick. Hold up two fists, thumbs up, and put them together. They make a bed! The b is at the front, and the d is at the end.',
  'To celebrate, B makes up a tongue twister. “Big blue bubbles bounce by Bunny’s boat!” Say it slowly. Now say it fast! Did your lips get tired?',
  '“No more yawning into bubbles,” says B. Then M yawns, right into a bubble. “Mmm… nnn?” says M. B and {name} look at each other.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Morning on Letter Lane. B stretches, wiggles, and yawns into a big round bubble, the way B always does. “Good morning, M!” says B. “I am… ee?”',
  '“Ee,” says B. “Ee! EEE!” M stops humming and puts down a muffin. “Mmm,” says M. “That… is not a buh.” B’s eyes go very, very wide.',
  '“Let’s test it,” says M calmly. “Say bus.” B tries. “Us.” HONK! HONK! The bus does not like being called “us” one bit.',
  '“Say ball.” “All.” The ball rolls away, sulking. “Say bee.” “Ee.” The bee buzzes around in a confused little circle. Bzzz? Bzzz?',
  'All along Letter Lane, doors open. Every letter has its own sound, so they each check that it’s still there. “Sss!” hisses S. “T-t-t!” taps T. “Zzz!” buzzes Z. Phew! Everybody’s sound is working. Everybody’s but B’s.',
  '“This is a disaster!” wails B. “Without my sound, my bed is an ED! My banana is an ANANA!” M takes a bite. “Mmm. Still yummy, though.”',
  'B tries to read the name painted on a little boat: BIG BLUE BOAT. “Ig. Lue. Oat!” says B. “Oats?” says a duck, hopefully. No oats here! Can you help? Put the missing sound back at the front, and say all three words.',
  'Then {name} comes along. “I know that sound! Press your lips together, then pop them open.” Everybody, say it with {name}: Buh! Buh! Buh!',
  'B squeezes both lips together, tight, and pops them open. Nothing. Not one tiny buh. B gets nervous and blows bubbles. Lots and lots of bubbles.',
  'Then P hurries over to help. “My lips pop, too. Puh! Puh! Want to borrow mine?” It’s kind, but it isn’t right. Put your hand on your throat and say “buh.” Feel the buzz? Now whisper “puh.” It’s only a puff of air. B needs a sound with a buzz in it. And still, the bubbles float up.',
  '{name} watches all those bubbles. “B,” says {name}, slowly, “did you blow a bubble this morning?” “I always do,” sniffs B. “Every time I yawn.”',
  'They all look up. Bubbles float all over Letter Lane. One bubble hums “sss.” One bubble hums “mmm.” And one bubble wobbles and wiggles: “b-b-b-b-b.”',
  'POP! The wobbly bubble bursts, and out jumps a little round sound. BUH! It zips straight back to B, like a dog running home. B opens up… “BUH!”',
  '“Bus! Ball! Bee! BED! BANANA!” shouts B, hopping. The bus honks hello. The ball rolls back. Everyone on Letter Lane cheers: Buh! Buh! Buh!',
  '“And I don’t only live at the front of words,” says B. “Listen for me at the end!” Tub. Crab. Web. “And in the middle!” Rabbit. Robot. Zebra. Where can you find a “buh” in your house?',
  'Then little d walks by, and everybody has to look twice. Little b and little d are like a letter and its mirror! {name} knows a trick. Hold up two fists, thumbs up, knuckles touching. They make a bed! Your left hand is the b at the front, and your right hand is the d at the end.',
  'To celebrate, B makes up a tongue twister. “Big blue bubbles bounce by Bunny’s broken boat!” Say it slowly with {name}. Now say it three times, fast! Everybody laughs so much that they have to sit down.',
  '“I will never yawn into a bubble again,” says B. Then M stretches and yawns, right into a bubble. “Mmm… nnn?” says M. B and {name} look at each other.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Morning on Letter Lane. B stretches, wiggles both bumps, and yawns into a big round bubble, the way B always does. “Good morning, M!” says B. “I am… ee?”',
  '“Ee,” says B. “Ee! EEE!” M stops humming and puts down a blueberry muffin. “Mmm,” says M, very slowly. “That… is not a buh.” B’s eyes go very, very wide.',
  '“Let’s test it,” says M calmly, the way M says everything. “Say bus.” B tries hard. “Us.” HONK! HONK! The bus does not like being called “us” one little bit.',
  '“Say ball.” “All.” The ball rolls off behind a hedge, sulking. “Say bee.” “Ee.” The bee buzzes around in a confused little circle. Bzzz? Bzzz? Bzzz?',
  'All along Letter Lane, doors open. Every letter has its own sound, so they each check that it’s still there. “Sss!” hisses S. “T-t-t!” taps T. “Zzz!” buzzes Z, who has only just woken up. Phew! Everybody’s sound is working. Everybody’s but B’s.',
  '“This is a DISASTER!” wails B, flopping onto the ground. “Without my sound, my bed is an ED! My banana is an ANANA!” M takes a bite. “Mmm. Still yummy, though.”',
  'B tries to read the name painted on a little boat: BIG BLUE BOAT. “Ig. Lue. Oat!” says B. “Oats?” says a duck, hopefully, and swims closer. No oats here! Can you help? Put the missing sound back at the front, and say all three words.',
  'Then {name} comes walking down Letter Lane. “I know that sound! Press your lips together, then pop them open.” Everybody, say it with {name}: Buh! Buh! Buh!',
  'B squeezes both lips together, tight as a zipper, and pops them open. Nothing. Not one tiny buh. B gets nervous and blows bubbles, the way B always does. Lots and lots of bubbles.',
  'Then P hurries over to help. “My lips pop, too. Puh! Puh! Want to borrow mine?” It’s kind, but it isn’t right. Put your hand on your throat and say “buh.” Feel the buzz? Now whisper “puh.” It’s only a puff of air. The two letters move their lips in just the same way. B needs a sound with a buzz in it. And still, the bubbles float up.',
  '{name} watches all those bubbles drifting up. “B,” says {name}, slowly, “did you blow a bubble this morning?” “I always do,” sniffs B. “Every single time I yawn.”',
  'They all look up. Bubbles float all over Letter Lane, catching the sun. One bubble hums “sss.” One bubble hums “mmm.” And one bubble wobbles and wiggles: “b-b-b-b-b.”',
  'POP! The wobbly bubble bursts, and out jumps a little round sound. BUH! It zips straight back to B, like a puppy running home. B opens up, takes a breath… “BUH!”',
  '“Bus! Ball! Bee! BED! BANANA!” shouts B, hopping up and down. The bus honks hello. The ball rolls back from behind the hedge. Everyone on Letter Lane cheers: Buh! Buh! Buh!',
  '“And I don’t only live at the front of words,” says B. “Listen for me at the end!” Tub. Crab. Web. “And in the middle!” Rabbit. Robot. Zebra. B runs from word to word, jumping in and out. Where can you find a “buh” in your house?',
  'Then little d walks by, and everybody has to look twice. Little b and little d are like a letter and its mirror! {name} knows a trick. Hold up two fists, thumbs up, knuckles touching. They make a bed! Your left hand is the b at the front, and your right hand is the d at the end. Now you’ll never mix them up.',
  'To celebrate, B makes up a tongue twister. “Big blue bubbles bounce by Bunny’s broken boat!” Say it slowly with {name}. Now say it three times, fast! M tries, and it comes out as “Mig mlue mubbles.” Everybody laughs so much that they have to sit down.',
  '“I will never, ever yawn into a bubble again,” says B. Then M stretches and yawns, right into a big bubble. “Mmm… nnn?” says M. B and {name} look at each other. Here we go again.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Morning on Letter Lane. B stretches, wiggles both round bumps, and yawns into a big shimmering bubble, the way B always, always does. “Good morning, M!” says B cheerfully. “I am… ee?”',
  '“Ee,” says B. “Ee! EEE!” M stops humming and carefully puts down a blueberry muffin. “Mmm,” says M, very slowly. “That… is not a buh.” B’s eyes go very, very, very wide.',
  '“Let’s test it,” says M calmly, the way M says absolutely everything. “Say bus.” B tries hard. “Us.” HONK! HONK! The yellow bus does not like being called “us” one little bit.',
  '“Say ball.” “All.” The red ball rolls off behind a hedge, sulking. “Say bee.” “Ee.” The bee buzzes around in a confused little circle, checking its own stripes. Bzzz? Bzzz? Bzzz?',
  'All along Letter Lane, doors open. Every letter has its own sound, so they each check that it’s still there. “Sss!” hisses S. “T-t-t!” taps T. “Zzz!” buzzes Z, who has only just woken up. Phew! Everybody’s sound is working. Everybody’s but B’s. “Ee,” says B, in a very small voice.',
  '“This is a DISASTER!” wails B, flopping dramatically onto the pavement. “Without my sound, my bed is an ED! My banana is an ANANA!” M takes a thoughtful bite. “Mmm. Still yummy, though.”',
  'B tries to read the name painted on a little boat: BIG BLUE BOAT. “Ig. Lue. Oat!” says B. “Oats?” says a duck, hopefully, and swims closer. No oats here! Can you help? Put the missing sound back at the front, and say all three words. One small sound makes a very big difference.',
  'Then {name} comes walking down Letter Lane. “I know that sound! You press your lips together, then pop them open with a puff.” Everybody, say it with {name}, nice and loud: Buh! Buh! Buh!',
  'B squeezes both lips together, tight as a zipper, and pops them open. Nothing. Not one tiny buh. B gets nervous and starts blowing bubbles, the way B always does when worried. Lots and lots of bubbles.',
  'Then P hurries over to help. “My lips pop, too. Puh! Puh! Want to borrow mine?” It’s kind, but it isn’t right. Put your hand on your throat and say “buh.” Feel the buzz? Now whisper “puh.” It’s only a puff of air. The two letters move their lips in just the same way. B needs a sound with a buzz in it. “Thank you anyway,” says B’s face. And still, the bubbles float up.',
  '{name} watches all those bubbles drifting up and up. “B,” says {name}, slowly, “did you happen to blow a bubble this morning?” “I always do,” sniffs B. “Every single time I yawn. Why?”',
  'They all look up. Bubbles float all over Letter Lane, catching the sun. One bubble hums “sss,” like a snake. One bubble hums “mmm,” like M. And one bubble wobbles and wiggles and stutters: “b-b-b-b-b.”',
  'POP! The wobbly bubble bursts, and out jumps a little round sound. BUH! It zips straight back to B, like a puppy running home for dinner. B opens up, takes a big breath, and… “BUH!”',
  '“Bus! Ball! Bee! BED! BANANA! BUBBLE!” shouts B, hopping up and down. The bus honks hello. The ball rolls back from behind the hedge. Everyone on Letter Lane cheers along: Buh! Buh! Buh!',
  '“And I don’t only live at the front of words,” says B. “Listen for me at the end!” Tub. Crab. Web. “And in the middle!” Rabbit. Robot. Zebra. B runs from word to word, jumping in and out. Where can you find a “buh” in your house? Try the kitchen first. There’s butter. There are cupboards.',
  'Then little d walks by, and everybody has to look twice. Little b and little d are like a letter and its mirror! {name} knows a trick. Hold up two fists, thumbs up, knuckles touching. They make a bed! Your left hand is the b at the front, and your right hand is the d at the end. Now you’ll never mix them up. Well, hardly ever. Even B says “good morning” to the wrong one sometimes.',
  'To celebrate, B makes up a tongue twister. “Big blue bubbles bounce by Bunny’s broken boat!” Say it slowly with {name}. Now say it three times, fast! M tries, and it comes out as “Mig mlue mubbles.” Everybody laughs so much that they have to sit down, and it’s been a very long day, so sitting down feels nice.',
  '“I will never, ever, EVER yawn into a bubble again,” promises B. Then M stretches, and yawns, right into a big shiny bubble. “Mmm… nnn?” says M, puzzled. B and {name} look at each other. Here we go again.',
];

export default {
  id: 'letter-that-lost-its-sound',
  title: 'The Letter That Lost Its Sound',
  mood: 'daytime',
  genre: 'learn',
  voice: 'pals-dialogue',
  touches: ['ask-why', 'shout-along'],
  blurb:
    'B wakes up and can’t say “buh”! Now the bus is just “us” and the banana is an “anana.” {name} helps B and calm, muffin-loving M find the missing sound, with lots of “Buh! Buh! Buh!” to shout along.',
  lesson: 'Every sound matters, and friends help you find what you lost.',
  artStyle:
    'Bold, bouncy screen-print style art with thick black outlines, flat bright color and lots of white space, like a funny early-reader comic with speech bubbles: Letter Lane is a street of tiny letter-shaped houses. B is a big, round, bright-red letter B with two bumps for a belly, skinny legs and very expressive eyebrows, always holding a bubble wand. M is a wide, calm purple letter M with sleepy eyelids and a muffin in hand. A grumpy yellow bus, a sulking red ball and a puzzled striped bee. Floating bubbles carry tiny wobbly letter sounds inside them. Big sound words are lettered huge for kids to shout. Palette: tomato red, grape purple, school-bus yellow and soap-bubble rainbow sheen.',
  scenes: [
    'B yawning into a big bubble outside a letter-shaped house.',
    'B saying “Ee!” with wide eyes; M holding a muffin.',
    'The yellow bus honking, offended at being called “us.”',
    'A sulking ball rolling away and a confused bee buzzing.',
    'S, T and Z, three letter friends, each saying their own sound in front of their houses; B looking worried.',
    'B flopped on the ground holding an “anana”; M taking a bite.',
    'A little sign by the pond reading BIG BLUE BOAT, B trying to read it to a puzzled duck.',
    '{name} showing lips together and popping: BUH! in big letters.',
    'B trying hard, then blowing a cloud of nervous bubbles.',
    'P popping its lips with a puff of air; {name} touching a hand to the throat; bubbles drifting up.',
    '{name} looking thoughtfully at the bubbles.',
    'Bubbles over Letter Lane, one with a wobbly “b-b-b” inside.',
    'The bubble popping; a round BUH zooming back to B.',
    'B shouting BUS! BALL! BEE! with everyone cheering.',
    'B dancing at the end of a tub, a crab and a spider web, looking delighted.',
    'Lowercase b and d standing face to face like mirror twins, {name} making two thumbs-up fists into a bed shape.',
    'B, {name}, a bear and a bunny bouncing in a boat under big blue bubbles.',
    'M yawning into a bubble; B and {name} looking at each other.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'How should {name} show B the sound: big and loud or soft and slow?',
      options: [
        {
          icon: '📢',
          label: 'Big and loud',
          line: '{name} says it big and loud: BUH! B watches very closely.',
        },
        {
          icon: '🤫',
          label: 'Soft and slow',
          line: '{name} says it soft and slow: b-u-h. B watches very closely.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} reach the wobbly bubble: on tiptoes or with a jump?',
      options: [
        {
          icon: '🩰',
          label: 'Tiptoes',
          line: '{name} stretches up on tiptoes, higher, higher, and taps it…',
        },
        {
          icon: '🦘',
          label: 'A big jump',
          line: '{name} crouches down and jumps as high as can be, and taps it…',
        },
      ],
    },
  ],
} satisfies StarterStory;
