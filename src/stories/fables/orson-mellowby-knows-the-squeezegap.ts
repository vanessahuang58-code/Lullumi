import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Orson and {name}!',
  'PEEP! Junebug!',
  'Hens! Moo-ve along.',
  'Rain! Moo-ve along.',
  'Munch! Moo-ve along.',
  'A tiny gap!',
  'PEEP! Go fast!',
  'Hop! Bump! Oops.',
  'Tilt… and through!',
  'I knew it first.',
  'Droop.',
  'Junebug is stuck!',
  '{name} says, “Ask!”',
  'Tilt… pop!',
  'Clover! Yum.',
  'Two daisies! Wow.',
  'Ask first.',
  'Moo-ve along, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} goes for a walk with Orson. He’s a very big bull, and he never gets mad. “Moo-ve along,” he sings.',
  'Here comes Junebug. She’s a baby cow with a whistle and a long tube. PEEP! “I’ll tell you what to do!” she says.',
  'PEEP! The whistle scares the hens. One jumps on Orson’s head! He’s not mad. “Moo-ve along.”',
  'Now it rains hard, right on him. He’s so wet! He’s still not mad. “Free bath! Moo-ve along.”',
  'Orson has flowers on his horn. A goat comes and eats them. Munch! He’s still not mad. “Moo-ve along.”',
  'They come to a stone wall. It has a small gap, called the Squeezegap. But Orson’s horns are so big! How will he fit?',
  'PEEP! “I know!” says Junebug. “Run at it! Hold your breath! Go backwards!” “Mm,” says Orson.',
  '“Look, I’ll show you!” She runs at the gap. Bump! She misses it, and she falls in the hay.',
  'Orson turns his head to the side. One horn goes in first. Then the other one. Step, step. He’s through!',
  '“How did you know what to do?” asks Junebug. “I came here before you were born,” says Orson.',
  '“Oh,” says Junebug. “You knew all along.” She feels a little bad. She stops blowing her whistle.',
  'She runs after him. But now she’s stuck! It’s her long tube. It’s too long to go through the gap.',
  '“Ask Orson!” says {name}. Junebug never asks. She just tells! But this time, she asks. “How do you do it?”',
  '“Turn it to the side, like I did,” says Orson. So she turns the tube. Pop! It goes right through!',
  'Then Orson shows them the sweetest clover on the farm. He knew where it was all along.',
  'Junebug knows something too! She shows Orson a fast way to tie flowers together. “Huh!” he says. “That’s new to me.”',
  '“Next time, I’ll ask what you know first,” she says. “Then I’ll help you.” “Good plan,” says Orson.',
  'They eat clover in the sun. Junebug makes him new flowers for his horn. “Moo-ve along,” sings {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} is walking with Orson Mellowby, the biggest, calmest bull on the farm. “Moo-ve along, nothing’s wrong,” he sings.',
  'Here comes Junebug, a speckled calf with a whistle and a cardboard tube. PEEP! “Advice! I’ll show you the way!”',
  'PEEP! The whistle scares the hens. Feathers fly. One hen lands on Orson’s head. “Moo-ve along, nothing’s wrong.”',
  'Then a rain cloud bursts right over him. Orson drips. “Free bath,” he says. “Moo-ve along, nothing’s wrong.”',
  'Then a goat munches his daisy chain right off his horn. Munch, munch. “Moo-ve along, nothing’s wrong.”',
  'At last, they reach Squeezegap, a narrow gap in the old stone wall. Orson’s horns are as wide as a sofa.',
  'PEEP! “Advice!” says Junebug, through her tube. “Run at it fast! Breathe in! Walk backwards!” Orson just says, “Mm.”',
  '“Watch me!” Junebug hops at the gap to show him. Boing… bump! She bounces off and lands in the hay.',
  'Orson tilts his big head sideways, one horn first, like a key in a lock. Step, step, step. He’s through!',
  '“How did you KNOW?” gasps Junebug. Orson smiles. “Little one, I came through this gap before you were born.”',
  'Junebug’s tube droops. Her whistle stays in her pocket. “Oh,” she says. “You knew all along.”',
  'She trots after him, and gets stuck! Not her tummy. Her long cardboard tube is stuck sideways across the gap.',
  '{name} spots the tube and whispers, “Junebug, ask Orson!” So for the first time ever, Junebug asks, “How do you do it?”',
  '“Tilt it, like a key,” says Orson. Junebug tilts her tube. Pop! She tumbles through into the meadow.',
  'Orson shows them the sweetest clover patch on the farm. He has known about it for years and years.',
  'Then Junebug shows Orson something new: a quick way to make daisy chains, two daisies at a time. “Huh,” he says. “New one.”',
  '“Next time,” says Junebug, “I’ll ask what you know first. Then I’ll help.” Orson nods. “Good plan.”',
  'They munch clover as the sun goes down. Junebug hangs her whistle on Orson’s new daisy chain. “Moo-ve along,” sings {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is walking across Buttercup Farm with Orson Mellowby, the biggest, slowest, calmest bull for miles. He wears a patchwork waistcoat and a daisy chain on one horn. “Moo-ve along, nothing’s wrong,” he sings.',
  'Here comes Junebug, a speckled calf with a whistle and a cardboard tube for shouting through. PEEP! “Advice! Orson, I’ll show you the way to Clover Meadow!” Orson nods. “Kind of you.”',
  'PEEP! The whistle scares the hens. Feathers fly everywhere, and one fat brown hen lands right on top of Orson’s head and settles down. Orson doesn’t mind. “Moo-ve along, nothing’s wrong.”',
  'Then a rain cloud bursts right over Orson, and only Orson. He drips from his horns to his hooves. “Free bath,” he says calmly. “Moo-ve along, nothing’s wrong.”',
  'Then a goat leans over a fence and munches his daisy chain right off his horn. Munch, munch, gulp. “Tasty?” asks Orson. “Moo-ve along, nothing’s wrong.”',
  'At last, they reach Squeezegap, a narrow gap in the old stone wall, with Clover Meadow on the other side. Orson’s horns are as wide as a sofa. The gap is as wide as a door.',
  'PEEP! “Advice!” says Junebug, through her tube. “Run at it really fast! Breathe in! Walk backwards! Close your eyes and hope!” Orson just chews slowly and says, “Mm.”',
  '“Watch me, I’ll show you!” Junebug hops at the gap to demonstrate. Boing… bump! She bounces off the wall and lands bottom-first in a pile of hay. The hen clucks.',
  'Orson tilts his big head sideways, one horn first, like a key turning in a lock. Step, step, step. He’s through, without brushing a single stone. The hen is still asleep on top.',
  '“How did you KNOW how to do that?” gasps Junebug. Orson smiles a slow smile. “Little one, I walked through this gap many, many times before you were born.”',
  'Junebug’s tube droops. Her whistle goes back in her pocket. “Oh,” she says in a small voice. “You knew all along. And I was telling you how.”',
  'She trots after him, and gets stuck! Not her ears. Not her tummy. Her long cardboard advice tube is stuck sideways right across the gap. “Um,” says Junebug. “Help?”',
  '{name} spots what’s wrong and whispers, “Junebug, why not ask Orson?” So, for the very first time, Junebug doesn’t tell. She asks. “Orson, how do you do it?”',
  '“Tilt it, like a key,” says Orson. Junebug tilts her tube. Pop! She tumbles through into Clover Meadow and rolls three times in the soft grass. “Oh! That really works!”',
  'Then Orson shows them the sweetest, purplest clover patch on the whole farm, hidden behind the big oak. He has known about it for years and years, since he was a calf himself.',
  'Then Junebug shows Orson something new: a quick way to make daisy chains, two daisies at a time. His hooves are clumsy, but he gets it. “Huh,” he says. “New one. Thank you.”',
  '“Next time,” says Junebug, “I’ll ask what you know first. Then I’ll help with what you don’t.” Orson nods slowly. “Good plan,” he says. “Very good plan.”',
  'They munch clover as the sun goes down. Junebug hangs her whistle on Orson’s new daisy chain, for emergencies only. The hen snores. “Moo-ve along, nothing’s wrong,” sings {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is strolling across Buttercup Farm with Orson Mellowby, the biggest, slowest, calmest bull for miles. He wears a patchwork waistcoat and a daisy chain looped over one horn. “Moo-ve along, nothing’s wrong,” he sings, low and slow.',
  'Here comes Junebug, a speckled calf with a whistle round her neck and a cardboard tube for shouting advice through. PEEP! “Advice! Orson, I’ll show you the way to Clover Meadow!” Orson nods. “Kind of you.”',
  'PEEP! The whistle scares the hens. Feathers fly everywhere, and one fat brown hen lands right on top of Orson’s head, fluffs herself up and settles down for a nap. Orson doesn’t mind a bit. “Moo-ve along, nothing’s wrong.”',
  'Then a little rain cloud bursts right over Orson, and only Orson. He drips from the tips of his horns to the bottoms of his hooves. “Free bath,” he says calmly. “Moo-ve along, nothing’s wrong.”',
  'Then a goat leans over a fence and munches his daisy chain right off his horn. Munch, munch, gulp. Orson watches it go. “Tasty?” he asks politely. “Moo-ve along, nothing’s wrong.”',
  'At last, they reach Squeezegap, a narrow gap in the old stone wall, with Clover Meadow waiting on the other side. Orson’s horns are as wide as a sofa. The gap is only as wide as a door.',
  'PEEP! “Advice!” says Junebug, through her tube. “Run at it really fast! Breathe in! Walk backwards! Close your eyes and hope for the best!” Orson just chews slowly and says, “Mm.”',
  '“Watch me, I’ll show you how it’s done!” Junebug hops at the gap to demonstrate. Boing… bump! She bounces off the wall and lands bottom-first in a pile of hay. The hen opens one eye and clucks.',
  'Orson tilts his big head sideways, one horn first, like a key turning in a lock. Step, step, step. He’s through, without brushing a single stone. The hen is still asleep on top, snoring gently.',
  '“How did you KNOW how to do that?” gasps Junebug, with hay in her ears. Orson smiles a slow, kind smile. “Little one, I walked through this gap many, many times before you were even born.”',
  'Junebug’s tube droops. Her whistle goes back in her pocket. “Oh,” she says in a very small voice. “You knew all along. And I was the one telling you how.”',
  'She trots after him, and gets stuck! Not her ears. Not her tummy. Her long cardboard advice tube is stuck sideways right across the gap, and she won’t let go of it. “Um,” says Junebug. “Help?”',
  '{name} spots exactly what’s wrong and whispers, “Junebug, why not ask Orson?” So, for the very first time in her whole life, Junebug doesn’t tell. She asks. “Orson, how do you do it?”',
  '“Tilt it, like a key,” says Orson. Junebug tilts her tube. Pop! She tumbles through into Clover Meadow and rolls over three times in the soft green grass. “Oh! That really, truly works!”',
  'Then Orson shows them the sweetest, purplest clover patch on the whole farm, hidden behind the big old oak. He has known about it for years and years, ever since he was a wobbly calf himself.',
  'Then Junebug shows Orson something new: a quick way to make daisy chains, two daisies at a time. His big hooves are clumsy, but he gets there. “Huh,” he says, amazed. “New one. Thank you.”',
  '“Next time,” says Junebug, “I’ll ask what you know first. Then I’ll help with the bits you don’t.” Orson nods slowly, the hen nodding with him. “Good plan,” he says. “Very good plan.”',
  'They munch clover as the sun goes down, pink and gold. Junebug hangs her whistle on Orson’s brand-new daisy chain, for emergencies only. The hen snores. “Moo-ve along, nothing’s wrong,” sings {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} is strolling across Buttercup Farm, under a sky with two small moons, with Orson Mellowby, the biggest, slowest, calmest bull for miles. He wears a patchwork waistcoat and a daisy chain looped over one horn. “Moo-ve along, nothing’s wrong,” he sings, low and slow.',
  'Here comes Junebug, a speckled calf with a whistle round her neck and a cardboard tube for shouting advice through. PEEP! “Advice! Orson, I’ll show you the way to Clover Meadow! I know everything about gates!” Orson nods. “Kind of you.”',
  'PEEP! The whistle scares the hens. Feathers fly everywhere like a pillow fight, and one fat brown hen lands right on top of Orson’s head, fluffs herself up and settles down for a nap. Orson doesn’t mind a bit. “Moo-ve along, nothing’s wrong.”',
  'Then a little grey rain cloud drifts over and bursts right above Orson, and only Orson. He drips from the tips of his horns to the bottoms of his hooves. “Free bath,” he says calmly. “Moo-ve along, nothing’s wrong.”',
  'Then a nosy goat leans over a fence and munches his daisy chain right off his horn. Munch, munch, gulp. Orson watches it disappear. “Tasty?” he asks politely. The goat burps. “Moo-ve along, nothing’s wrong.”',
  'At last, they reach Squeezegap, a narrow gap in the crumbly old stone wall, with Clover Meadow waiting on the other side. Orson’s horns are as wide as a sofa. The gap is only as wide as a door. A small door.',
  'PEEP! “Advice!” says Junebug, through her tube. “Run at it really fast! Breathe in! Walk backwards! Wiggle! Close your eyes and hope for the best!” Orson just chews slowly, thinks it over, and says, “Mm.”',
  '“Watch me, I’ll show you how it’s done!” Junebug hops at the gap to demonstrate. Boing… bump! She bounces off the wall and lands bottom-first in a pile of hay, legs in the air. The hen opens one eye and clucks.',
  'Orson tilts his big head sideways, one horn first, like a key turning in a lock. Step, step, step. He’s through, smooth as butter, without brushing a single stone. The hen is still asleep on top, snoring gently.',
  '“How did you KNOW how to do that?” gasps Junebug, with hay sticking out of both ears. Orson smiles a slow, kind smile. “Little one, I walked through this gap many, many times before you were even born.”',
  'Junebug’s tube droops. Her whistle goes back in her pocket. “Oh,” she says in a very small voice. “You knew all along. You knew before I knew anything. And I was the one telling you how.”',
  'She trots after him, and gets stuck! Not her ears. Not her tummy. Her long cardboard advice tube is stuck sideways right across the gap, and she simply won’t let go of it. “Um,” says Junebug. “Help? Please?”',
  '{name} spots exactly what’s wrong and whispers, “Junebug, why not ask Orson?” So, for the very first time in her whole life, Junebug doesn’t tell anybody anything. She asks. “Orson, how do you do it?”',
  '“Tilt it, like a key,” says Orson. Junebug tilts her tube. Pop! She tumbles through into Clover Meadow and rolls over three times in the soft green grass. “Oh! That really, truly works! Who knew?” Orson raises an eyebrow.',
  'Then Orson shows them the sweetest, purplest clover patch on the whole farm, hidden behind the big old oak where nobody looks. He has known about it for years and years, ever since he was a wobbly little calf himself.',
  'Then Junebug shows Orson something new: a speedy way to make daisy chains, two daisies at a time. His big hooves are clumsy, and it takes eleven tries, but he gets there. “Huh,” he says, amazed. “New one. Thank you.”',
  '“Next time,” says Junebug, “I’ll ask what you know first. Then I’ll help with the bits you don’t.” Orson nods slowly, and the hen on his head nods with him. “Good plan,” he says. “Very good plan indeed.”',
  'They munch clover as the sun goes down, pink and gold over the wall. Junebug hangs her whistle on Orson’s brand-new daisy chain, for real emergencies only. The hen snores. “Moo-ve along, nothing’s wrong,” sings {name}, low and slow.',
];

export default {
  id: 'orson-mellowby-knows-the-squeezegap',
  title: 'Orson Mellowby Knows the Squeezegap',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'cool-and-calm',
  touches: ['opposite-pals', 'cheeky-and-patient'],
  source: {
    tale: 'The Bull and the Calf',
    origin: 'Aesop’s Fables (Townsend no. 184)',
  },
  blurb:
    'Junebug the calf has a whistle, a cardboard tube and LOTS of advice for Orson the very calm bull. Orson has hens on his head, rain on his nose and a secret about the narrow gap. {name} suggests trying a question.',
  lesson:
    'Before you tell someone how to do something, ask what they already know. You might learn something too.',
  artStyle:
    'Sunny, chunky gouache with thick brush texture and loose pencil lines, like a relaxed farmyard picture book; lots of open sky and soft rolling fields. Palette of buttercup yellow, clover purple, warm hay gold, sage green and a creamy sky with two small pale moons. Orson Mellowby is an enormous sandy-brown bull with half-closed, sleepy eyes, very wide curved cream horns, a pink nose and a patchwork waistcoat in faded red and blue squares; a daisy chain hangs over his left horn (until the goat eats it), and from page three a plump brown hen sleeps on top of his head for the rest of the book. Junebug is a small, bouncy calf with white fur and black speckles, a red whistle on a string round her neck and a long cardboard tube with ADVICE painted on it in wobbly letters. Squeezegap is a narrow, door-shaped gap in an old, mossy stone wall.',
  scenes: [
    'Buttercup Farm under two small moons: the child strolling beside huge, calm Orson in his patchwork waistcoat, daisy chain on one horn.',
    'Junebug the speckled calf bounding up, blowing her red whistle, cardboard ADVICE tube under one leg.',
    'Hens exploding into feathers at the PEEP; one plump hen landing on Orson’s head and settling in; Orson unbothered.',
    'A tiny rain cloud pouring only on Orson; Orson dripping with a peaceful smile; the hen squinting.',
    'A goat leaning over the fence munching Orson’s daisy chain; Orson politely watching.',
    'Squeezegap: a door-sized gap in a mossy stone wall, Orson’s sofa-wide horns beside it for comparison.',
    'Junebug shouting through her tube, little speech marks flying; Orson chewing slowly.',
    'Junebug bouncing off the wall and landing bottom-first in a hay pile, legs in the air.',
    'Orson tilting his head sideways and stepping through the gap like a key; the hen still asleep on top.',
    'Junebug with hay in her ears, mouth open; Orson smiling a slow, kind smile.',
    'Junebug’s tube drooping like a wilted flower; the whistle tucked away.',
    'Junebug stuck at the gap, her long ADVICE tube jammed sideways across it.',
    'The child whispering to Junebug; Junebug looking up and asking Orson a question for the first time.',
    'Junebug tilting the tube and tumbling through, rolling in soft grass.',
    'Orson leading them behind a big oak to a patch of tall purple clover.',
    'Junebug showing Orson how to make a daisy chain two daisies at a time; Orson’s big clumsy hooves trying.',
    'Junebug and Orson nodding together, the hen on his head nodding too.',
    'Sunset over the wall: all three munching clover, the whistle hanging on Orson’s new daisy chain, the hen snoring.',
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
      ask: 'There’s a hen on Orson’s head! Should {name} lift her off, or let her stay?',
      options: [
        {
          icon: '🐔',
          label: 'Lift her off',
          line: '{name} tries, but the hen just flaps back up.',
        },
        {
          icon: '😌',
          label: 'Let her stay',
          line: '{name} lets the hen stay. She looks very comfy.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Junebug looks sad. Should {name} give her a pat, or say “Let’s go see the clover”?',
      options: [
        {
          icon: '🤗',
          label: 'Give her a pat',
          line: '{name} pats Junebug, and Junebug perks up a little.',
        },
        {
          icon: '🍀',
          label: 'Let’s see the clover',
          line: '“Let’s go see the clover!” says {name}. Junebug perks up a little.',
        },
      ],
    },
  ],
} satisfies StarterStory;
