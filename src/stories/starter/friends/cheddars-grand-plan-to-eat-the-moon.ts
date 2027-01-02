import type { PageTexts, StarterStory } from '../types';

// Told as Cheddar's own numbered plan, in his voice: big, sure and a step
// behind the pictures, which show the friends secretly planning a party.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Cheddar. The moon is CHEESE!',
  'My plan! Helper: {name}!',
  'Step one: spoons. Wobble. Crash!',
  'Step two: a kite. Whoosh. Bump!',
  'Step three: boing! Splash!',
  'Psst, psst. Friends are hiding.',
  'Step four: Luna! Star stairs!',
  'Up, up, up. Hold tails!',
  'A sleepy cloud. Shh!',
  'Bye, cloud! The moon! CHOMP!',
  'Crunch. Rock! No cheese!',
  'Sad Cheddar. Oh no.',
  'SURPRISE!',
  'Cheese! Grapes! Berries!',
  'Friends are the best part.',
  'That star looks like a tomato…',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I am Cheddar. I’m a mouse. Do you know what the moon is made of? I do. It’s made of cheese!',
  'I want to eat the moon. But it’s so high up! I have a big plan to get there. {name} will help me.',
  'First, we make a ladder out of spoons. We put one spoon on top of another. Wobble, wobble, CRASH! That didn’t work.',
  'Next, I hold on to a kite. Lumi the fox holds the string and runs. Up I go! Then, bump! Down I come.',
  'Next, I jump on a big, bouncy mushroom. Boing! Boing! I go up high. Then I fall in the pond. Splash!',
  'Now my friends are whispering behind a log. When they see me, they stop and run away. What are they hiding?',
  'Then I ask Luna the star pup for help. She puts the stars in a row to make stairs. They go all the way to the moon!',
  '{name} and I go up the star stairs. It’s a long way, and my legs are tired. “Hold my hand,” says {name}.',
  'Oh no! A big cloud is asleep on the stairs. We can’t get past! “Don’t push it,” says {name}. “Let’s be nice.”',
  'The cloud smiles and floats away. And there’s the moon! I open my mouth very wide. CHOMP!',
  'Crunch. Ow! This isn’t cheese. It’s rock! I look all over the moon. There’s no cheese here at all.',
  'I sit down and cry. I came all this way to eat cheese, and there isn’t any. My plan didn’t work.',
  '“SURPRISE!” My friends jump out from behind a rock! Barnaby the bear fell asleep back there, so he’s late. “…Surprise?”',
  'They have a party for me! They brought cheese, grapes and berries. That’s what they were hiding!',
  'I eat and eat until I’m full. The moon isn’t made of cheese. But I have the best friends in the world.',
  'Now we’re back home. I look up and see a little red star. Hmm. It looks like a tomato! {name}, I have a new plan…',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'My name is Cheddar. I am a mouse. I live under the old windmill. And I know something nobody else knows: the moon is a giant cheese.',
  'Grandma says mice like seeds and berries best. Grandma is WRONG. So here is my Grand Plan, and every grand plan needs a helper. I pick {name}.',
  'Step one: build a ladder of spoons to the moon. We stack a hundred spoons. Wobble, wobble… CRASH! Step one did not work. That is fine. Great plans have lots of steps.',
  'Step two: fly up on a kite. Lumi holds the string and runs. Whoosh! Up I go… and bump, down into Dream’s carrot patch.',
  'Step three: bounce up on the big mushroom. Boing! Boing! BOING! Splash! Into the pond. A frog stares at me. I stare back.',
  'Then a funny thing. Lumi, Dream and Barnaby whisper behind a log: psst, psst. When they see me, they hop away fast. I make a note: friends are being sneaky. Also, the log is snoring. Note: logs do not usually snore.',
  'Step four: ask an expert. Luna the star pup knows the night sky. She joins the stars together into a long, twinkly staircase. “It’s a big climb,” says Luna.',
  'Up we go, {name} and me. The stars wobble. The wind blows. My legs get tired. “Hold my tail,” says {name}, “and we’ll count the steps together.”',
  'A big, sleepy cloud is snoring across the stairs. I want to push it. “Pushing isn’t kind,” says {name}. “Let’s be gentle.”',
  'The cloud smiles and floats away. And there it is. The moon! Big and round and yellow. Step five, the best step: EAT THE MOON. I open wide and take the biggest bite of my life. CHOMP!',
  'Crunch. Crunch. It’s… rock. Dusty, gray rock. I look everywhere. “Where’s the CHEESE?!” There is no cheese. Not one crumb.',
  'I sit down in a crater. There is no step six. I did not plan for no cheese. My whiskers droop, and a tear rolls down my nose.',
  '“SURPRISE!” Out jump Lumi, Dream and Barnaby from behind a moon rock! They are holding platters and platters of food. Barnaby, who fell asleep behind the rock while they were waiting, pops up last with a yawn. “…Surprise?”',
  'A cheese party! Round cheese, holey cheese, crumbly cheese, plus grapes and strawberries and tiny crackers. “We planned it since step one,” laughs Lumi.',
  'I eat until my tummy is round as the moon. Note: the moon is not cheese. Note: Grandma was right. Do not tell Grandma. Note: the best part was my friends.',
  'Back home under the windmill, we wave at the moon. Then I see a little red star. Hmm. It looks a lot like a tomato. Time for a new plan, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'My name is Cheddar. I am a mouse, and I live under the old windmill by the wheat field. And I know something that nobody else in the whole world knows. The moon is a giant cheese.',
  'Grandma says mice actually like seeds and berries more than cheese. Grandma is WRONG. So I wrote a plan. It is called Cheddar’s Grand Plan to Eat the Moon, and every grand plan needs a helper. I pick {name}.',
  'Step one: build a ladder of spoons all the way to the moon. {name} and I stack a hundred and three spoons. Wobble. Wobble. CRASH! Step one did not work. That is fine. Great plans have lots of steps.',
  'Step two: fly up on a kite. I tie myself on with string, and Lumi runs across the field as fast as a fox can go. Whoosh! Up I go, higher and higher… and bump. I land in Dream’s carrot patch.',
  'Step three: bounce up on the big spotty mushroom. Boing! Boing! BOING! I bounce so high I can see the windmill roof, and then, splash, I land in the pond. A frog stares at me. I stare back. Neither of us says anything.',
  'Then something funny happens. Lumi, Dream and Barnaby the bear are whispering behind a log: psst, psst, psst. When they see me, they stop and hop away very fast. I write a note in my plan. Note: friends are being sneaky. Also, the log is snoring. Note: logs do not usually snore.',
  'Step four: ask an expert. Luna the star pup knows the night sky better than anyone. She looks up, hums, and joins the stars together, one by one, into a long, twinkly staircase. “It’s a very big climb,” says Luna.',
  'Up we go, {name} and me. The star steps wobble. The wind whistles. My little legs get tired, and I want to stop. “Hold on to my finger,” says {name}, “and we’ll count the steps together.” So we count. Ninety-nine, one hundred, one hundred and one.',
  'A big, sleepy cloud is snoring right across the stairs. I want to push it out of the way. “Pushing isn’t kind,” says {name}. “Let’s wake it gently.”',
  'The cloud smiles in its sleep, rolls over and floats away. And there it is. The moon! Big and round and glowing yellow. Now for step five, the best step in the whole plan: EAT THE MOON. I open my mouth as wide as it goes and take the biggest bite of my life. CHOMP!',
  'Crunch. Crunch. Crunch. It is… rock. Dusty, gray, crunchy rock. I run all around and look in every crater. “Where’s the CHEESE?!” I shout. There is no cheese. Not one single crumb.',
  'I sit down in a crater. There is no step six. I did not plan for a moon with no cheese. My whiskers droop. My tail droops. A big tear rolls all the way down my nose and plops onto the moon dust.',
  '“SURPRISE!” Out jump Lumi, Dream and Barnaby from behind a moon rock! Dream hopped up moon-high, Barnaby carried the heavy things, and Lumi brought the plates. They are holding platters and platters of food. Barnaby, who fell asleep behind the rock while they were waiting, pops up last with a yawn. “…Surprise?”',
  'It is a cheese party! Round cheese, holey cheese, crumbly cheese and stringy cheese, with grapes and strawberries and tiny crackers. “We’ve been planning it since your step one,” laughs Lumi. So that’s what the whispering was!',
  'I eat until my tummy is as round as the moon. Then I write three notes. Note: the moon is not cheese. Note: Grandma was right, but do not tell Grandma. Note: the best part of the whole plan was my friends.',
  'Back home under the windmill, we all wave goodnight to the moon. Then I spot a little red star, low in the sky. Hmm. It looks a lot like a tomato. Get your pencil, {name}. I have a new plan.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'My name is Cheddar. I am a mouse, and I live under the old windmill at the edge of the wheat field. And I know something that nobody else in the whole wide world knows. Look up. See that big, round, yellow thing? The moon is a giant cheese.',
  'Grandma says that mice actually like seeds and berries more than cheese. Grandma is WRONG. So I wrote a plan on the back of a cracker box. It is called Cheddar’s Grand Plan to Eat the Moon, and every grand plan needs a helper. I pick {name}, because {name} is very good at holding things.',
  'Step one: build a ladder of spoons all the way to the moon. {name} and I collect spoons from every kitchen in the meadow and stack a hundred and three of them. Wobble. Wobble. Wobble. CRASH! Step one did not work. That is fine. Great plans have lots of steps.',
  'Step two: fly up on a kite. I tie myself on with a string, and Lumi runs across the field as fast as a fox can possibly go. Whoosh! Up I go, higher than the wheat, higher than the trees… and bump. I land in Dream’s carrot patch, upside down.',
  'Step three: bounce up on the big spotty mushroom by the pond. Boing! Boing! BOING! I bounce so high I can see the top of the windmill, and then, splash, I land right in the pond. A frog stares at me. I stare back at the frog. Neither of us says anything.',
  'Then something very funny happens. Lumi, Dream and Barnaby the bear are whispering behind a log: psst, psst, psst. When they see me, they stop at once and hop away very fast, and Barnaby is hiding something behind his back. I write a note in my plan. Note: my friends are being sneaky. Also, the log is snoring. Note: logs do not usually snore.',
  'Step four: ask an expert. Luna the star pup knows the night sky better than anybody. She looks up, hums her sleepy little hum, and joins the stars together, one by one, into a long, twinkly staircase that curls all the way up to the moon. “It’s a very big climb,” says Luna.',
  'Up we go, {name} and me. The star steps wobble under our feet. The wind whistles in my ears. My little legs get so tired that I want to sit down and give up. “Hold on to my finger,” says {name}, “and we’ll count the steps together.” So we count out loud. Ninety-nine, one hundred, one hundred and one.',
  'Then a big, fluffy, sleepy cloud is snoring right across the stairs. I want to push it out of the way with both paws. “Pushing isn’t kind,” says {name}. “Let’s wake it up gently.”',
  'The cloud smiles in its sleep, rolls over like a cat in the sun, and floats away. And there it is. The moon! Big and round and glowing yellow, right in front of my nose. Now for step five, the best step in the whole entire plan: EAT THE MOON. I open my mouth as wide as it will go and take the biggest bite of my whole life. CHOMP!',
  'Crunch. Crunch. Crunch. It is… rock. Dusty, gray, crunchy, not-at-all-delicious rock. I run all around and look in every single crater, under every single stone. “Where’s the CHEESE?!” I shout, and my voice echoes back. There is no cheese. Not one single crumb.',
  'I sit down in a crater. There is no step six. I never planned for a moon with no cheese on it. My whiskers droop. My ears droop. My tail droops. A big, fat tear rolls all the way down my nose and plops onto the moon dust.',
  '“SURPRISE!” Out jump Lumi, Dream and Barnaby from behind a big moon rock! Dream hopped up moon-high, the way only bunnies can, Barnaby carried all the heavy things, and Lumi brought the plates. They are holding platters and platters and platters of food. Barnaby, who fell asleep behind the rock while they were waiting, pops up last with a yawn. “…Surprise?”',
  'It is a cheese party! Round cheese, holey cheese, crumbly cheese and stringy cheese, with bunches of grapes, piles of strawberries and towers of tiny crackers. “We’ve been planning it ever since your step one,” laughs Lumi. So that is what all the whispering was about!',
  'I eat until my tummy is as round as the moon itself. Then I take out my pencil and write three notes. Note: the moon is not made of cheese. Note: Grandma was right, but do not tell Grandma. Note: the very best part of the whole plan was my friends.',
  'Back home under the windmill, we all wave goodnight to the moon. Then I spot a little red star, glowing low in the sky. Hmm. Look at it, {name}. It looks a lot like a tomato, doesn’t it? Get your pencil. I have a brand-new plan.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'My name is Cheddar. I am a mouse, and I live in a cozy hole under the old windmill, at the very edge of the wheat field. And I know something that nobody else in the whole wide world seems to know. Look up tonight. See that big, round, yellow thing? The moon is a giant cheese. Obviously.',
  'Grandma says that mice actually like seeds and berries much more than cheese, and that the moon is made of rock. Grandma is WRONG. So I wrote a plan on the back of a cracker box. It is called Cheddar’s Grand Plan to Eat the Moon, and every grand plan needs a helper. I pick {name}, because {name} is very good at holding things and only a little bit good at saying “Are you sure?”',
  'Step one: build a ladder of spoons all the way to the moon. {name} and I collect spoons from every kitchen in the meadow, big soup spoons and tiny teaspoons, and stack a hundred and three of them into a tower. Wobble. Wobble. Wobble. CRASH! Step one did not work. That is fine. Great plans have lots of steps.',
  'Step two: fly up on a kite. I tie myself on with a piece of string, and Lumi runs across the field as fast as a fox can possibly go, tail glowing like a torch. Whoosh! Up I go, higher than the wheat, higher than the trees, higher than the windmill… and bump. I land in Dream’s carrot patch, upside down, with a carrot in each paw.',
  'Step three: bounce up on the big spotty mushroom by the pond. Boing! Boing! BOING! I bounce so high that I can see the top of the windmill and the roofs of Lantern Town, and then, splash, I land right in the middle of the pond. A frog stares at me. I stare back at the frog. Neither of us says anything at all.',
  'Then something very funny happens. Lumi, Dream and Barnaby the bear are whispering behind a log: psst, psst, psst. When they see me, they stop at once and hop away very fast, and Barnaby is hiding something round and lumpy behind his back. I write a note in my plan, underlined twice. Note: my friends are being extremely sneaky. Also, the log is snoring. Note: logs do not usually snore.',
  'Step four: ask an expert. Luna the star pup knows the night sky better than anybody in the meadow. She looks up, hums her sleepy little hum, and joins the stars together, one by one, like dot-to-dot, into a long, twinkly staircase that curls all the way up to the moon. “It’s a very, very big climb,” says Luna kindly. “Take your time.”',
  'Up we go, {name} and me. The star steps wobble and tinkle under our feet. The wind whistles in my ears. My little legs get so tired that I want to sit down on a star and give up on the whole plan. “Hold on to my finger,” says {name}, “and we’ll count the steps together.” So we count out loud, all the way. Ninety-nine, one hundred, one hundred and one.',
  'Then we find a big, fluffy, sleepy cloud snoring right across the stairs. I want to push it out of the way with both paws and both feet. “Pushing isn’t kind,” says {name}. “It’s only having a nap. Let’s wake it up gently.”',
  'The cloud smiles in its sleep, rolls over like a cat in a patch of sunshine, and floats away. And there it is. The moon! Big and round and glowing yellow, right in front of my nose. I can almost smell it. Now for step five, the very best step in the whole entire plan: EAT THE MOON. I open my mouth as wide as it will go, close my eyes, and take the biggest bite of my whole life. CHOMP!',
  'Crunch. Crunch. Crunch. It is… rock. Dusty, gray, crunchy, not-at-all-delicious rock. I spit it out and run all around, looking in every single crater and under every single stone. “Where’s the CHEESE?!” I shout, and my voice echoes back across the empty moon. There is no cheese. Not one single crumb.',
  'I sit down in the bottom of a crater. There is no step six. I never once planned for a moon with no cheese on it. My whiskers droop. My ears droop. My tail droops. A big, fat tear rolls all the way down my nose and plops onto the moon dust, making a tiny gray puddle.',
  '“SURPRISE!” Out jump Lumi, Dream and Barnaby from behind a big moon rock! Dream hopped up moon-high, the way only bunnies can, Barnaby carried all the heavy things on his back without dropping a single grape, and Lumi brought the plates and the napkins. They are holding platters and platters and platters of food. Barnaby, who fell asleep behind the rock while they were waiting, pops up last with a yawn. “…Surprise?”',
  'It is a cheese party! Round cheese, holey cheese, crumbly cheese and stringy cheese, with bunches of grapes, piles of strawberries, slices of apple and towers of tiny crackers. “We’ve been planning it ever since your step one,” laughs Lumi. “We knew you’d want cheese when you got here.” So that is what all the whispering was about!',
  'I eat until my tummy is as round as the moon itself. Then I take out my pencil and write three last notes. Note: the moon is not made of cheese. Note: Grandma was right, but nobody needs to tell Grandma that. Note: the very best part of the whole Grand Plan was not the moon. It was my friends.',
  'Back home under the windmill, we all lie in the grass and wave goodnight to the moon. Then I spot a little red star, glowing low in the sky. Hmm. Look at it, {name}. It is round and red and shiny. It looks a lot like a tomato, doesn’t it? Get your pencil. I have a brand-new plan.',
];

export default {
  id: 'cheddars-grand-plan-to-eat-the-moon',
  title: 'Cheddar’s Grand Plan to Eat the Moon',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Cheddar the mouse is sure the moon is a giant cheese, and {name} is the helper for his Grand Plan to eat it. Spoon ladders, kites and bouncy mushrooms later, will there be cheese at the top?',
  lesson:
    'Plans don’t always work out the way we hoped, and the best part of any adventure is the friends who come along.',
  artStyle:
    'Bright, warm, comic picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look: big expressive faces, lots of small background jokes. Cheddar is a small round tan mouse with big pink ears, a pencil behind one ear and a cracker-box plan he holds up on every page, with numbered steps scribbled on it. Lumi is a small orange fox with a white-tipped glowing tail; Dream is a white bunny with a pink nose; Barnaby is a big sleepy brown bear wearing only a striped nightcap; Luna is a small grey wolf pup with a glowing gold star on her head. The old windmill by a golden wheat field; a starry staircase curling up to a big glowing yellow moon. In the background of the middle pages, the friends can be spotted sneaking party things (a platter, a bunch of grapes, a cheese wheel) behind logs and rocks.',
  scenes: [
    'Cheddar outside his hole under the old windmill, pointing up at the moon, the cracker-box plan in his other paw.',
    'Cheddar showing the plan to the child; Grandma mouse in the doorway shaking her head, holding a bowl of seeds and berries.',
    'A wobbly tower of spoons collapsing; Cheddar and the child ducking.',
    'Lumi running across the field with a kite; Cheddar tied on; then Cheddar upside down in Dream’s carrot patch.',
    'Cheddar bouncing high off a spotty mushroom; a frog staring from the pond.',
    'Lumi, Dream and Barnaby whispering behind a log, Barnaby hiding a cheese wheel behind his back.',
    'Luna joining stars into a twinkly staircase curling up to the moon.',
    'The child and Cheddar climbing the star steps in the wind, holding on and counting.',
    'A big sleepy cloud snoring across the star stairs; Cheddar wanting to push it; the child holding him back kindly.',
    'The cloud floating away; Cheddar at the moon, mouth wide open for an enormous bite.',
    'Cheddar with a mouthful of gray moon rock, searching the empty craters.',
    'Cheddar sitting sadly in a crater, a tear on his nose; the child coming to sit beside him.',
    'Lumi, Dream and Barnaby leaping out from behind a moon rock shouting SURPRISE, holding platters.',
    'A moon picnic: cheeses of every kind, grapes, strawberries, crackers; everyone laughing.',
    'Cheddar with a full round tummy writing his last three notes on the plan.',
    'Back home in the grass under the windmill, everyone waving at the moon; Cheddar eyeing a small red star.',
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
      ask: 'Every helper needs gear. Should {name} wear a safety helmet, or swimming goggles?',
      options: [
        {
          icon: '⛑️',
          label: 'A safety helmet',
          line: '{name} puts on a safety helmet. Good thinking.',
        },
        {
          icon: '🥽',
          label: 'Swimming goggles',
          line: '{name} puts on swimming goggles. I do not know why. We will see.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} wake the sleepy cloud: hum a lullaby, or tickle it with a feather?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a lullaby',
          line: '{name} hums a lullaby, soft and slow.',
        },
        {
          icon: '🪶',
          label: 'Tickle it',
          line: '{name} tickles the cloud with a feather, very gently.',
        },
      ],
    },
  ],
} satisfies StarterStory;
