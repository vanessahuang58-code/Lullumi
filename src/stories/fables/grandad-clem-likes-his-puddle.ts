import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Let’s be frogs!”',
  'Pool pond. Puddle pond.',
  'Squeak! “Mind out!”',
  '“Move, Grandad!” “Nope.”',
  'Brrm! Splish!',
  '“Nope. I like it.”',
  'SPLAT! Stuck!',
  '“Shoo!” Oh. Sorry.',
  'Squelch… POP!',
  'Splash! “Lovely!”',
  '“You were right, {name}.”',
  'New mug! Ribbit.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It rained, and now the garden is wet. “Let’s play frogs, Grandad!” says {name}. “Ribbit!” says Grandad Clem.',
  '{name} sits in the little pool. That’s a good pond for a frog! Grandad sits in a puddle right in the middle of the path.',
  'Squeak, squeak! Here comes Auntie with her wheelbarrow. She’s coming down the path. “Look out, frogs!”',
  '“Grandad, come to my pond!” says {name}. “It’s safe here!” “No,” says Grandad. “I like my puddle.”',
  'Brrm, brrm! Now baby Pidge drives by on a toy tractor. Splish! Mud goes on Grandad’s boots. “That’s okay,” he says.',
  '“Come on, Grandad!” “No. I like my puddle. I like my sweater. I like my old cup. I like what I like.”',
  'Uh-oh! Here come the wheelbarrow AND the tractor! SPLAT! Now Grandad is muddy all over, and he’s stuck!',
  '{name} and Pidge try to pull him out. “Go away!” says Grandad. Then he stops. “Oh. You’re helping me. I’m sorry.”',
  'They pull and pull. Squelch… squelch… POP! Out comes Grandad, all covered in mud!',
  'Grandad gets in the little pool with {name}. “Oh! It’s so nice in here! Why didn’t I come before?”',
  '“You told me my puddle wasn’t safe,” says Grandad. “You love me, so I should have listened.”',
  'The next day, Grandad doesn’t use his old cup. He tries a new one, with a dinosaur on it! “Ribbit! I like this too!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'After the rain, {name} runs into the garden. “Grandad Clem, let’s play frogs!” “Ribbit,” says Grandad. “Frogs sit still. I’m good at that.”',
  '{name} hops into the paddling pool. “My pond is deep and quiet.” Grandad squats in the puddle on the path. “This one’s mine. Same as always.”',
  'Squeak, squeak! Auntie Loobelle comes down the path with the wheelbarrow. “Mind out, frogs!” Grandad wobbles aside just in time.',
  '“Grandad, come to my pond. It’s safe!” “Nope. I’ve sat in this puddle for forty years.” “It only rained yesterday!”',
  'Brrm, brrm! Baby Pidge zooms by on the red tractor. Splish! Mud on Grandad’s wellies. “Just a sprinkle,” he says. “I like my puddle.”',
  'Grandad sniffs it. “Nope. I like my puddle, my cardigan and my chipped mug. I like what I like.”',
  'Squeak, squeak AND brrm, brrm, both at once! The wheelbarrow hits the puddle. SPLAT! Grandad is muddy from cap to wellies. And stuck.',
  '{name} and Pidge reach for Grandad. “Shoo! Leave me be!” he grumps, flicking mud. Then he stops. “Oh. You’re helping. Sorry, frogs.”',
  'Squelch… squelch… POP! Out comes Grandad, dripping like a chocolate biscuit dunked in tea.',
  'Then Grandad hops into the paddling pool, cardigan and all. “Oh! This is lovely! Why didn’t I come before?” “I DID say,” says {name}.',
  '“You did,” says Grandad. “When someone who loves you warns you, a wise frog listens.” Squeak! The wheelbarrow rolls by. Nobody splashed.',
  'Next morning, Grandad tries Pidge’s dinosaur mug instead of his old one. “Hmm,” he says. “I like what I like. And I like this too. Ribbit.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'After the rain, {name} runs out into Grandad Clem’s garden in wellies. “Grandad, let’s play frogs!” “Ribbit,” says Grandad, buttoning his old green cardigan. “Frogs sit still. I’m very good at that.”',
  '{name} hops into the paddling pool under the apple tree. “My pond is deep and quiet.” Grandad squats down in the big puddle in the middle of the path. “This one’s mine. Same spot as always.”',
  'Squeak, squeak, squeak! Auntie Loobelle comes trundling down the path with the wheelbarrow, full of compost. “Mind out, frogs!” Grandad wobbles out of the way just in time. “Ribbit,” he says crossly.',
  '“Grandad-frog, the path is for wheelbarrows! Come to my pond. It’s safe here.” “Nope,” says Grandad. “I’ve sat in this puddle for forty years.” “It only rained yesterday!” “Forty frog years.”',
  'Brrm, brrm! Baby Pidge zooms by on the little red tractor. Splish! Mud all over Grandad’s wellies. “Just a sprinkle,” says Grandad, not moving an inch. “I like my puddle.”',
  'Grandad sniffs it, slowly. “Nope. I like my puddle. I like my cardigan. I like my chipped mug. I’ve had them all forever. I like what I like.”',
  'Then: squeak, squeak AND brrm, brrm, both at once! The wheelbarrow wheel rolls straight through the puddle. SPLAT! Grandad is muddy from cap to wellies. He sits down with a squelch. Stuck.',
  '{name} and Pidge reach out to pull Grandad up. “Shoo! Leave me be!” grumps Grandad, flicking mud at them. Then he stops and blinks. “Oh. You’re helping me. Sorry, little frogs.”',
  'Squelch… squelch… POP! Out comes Grandad, dripping like a chocolate biscuit dunked in tea. Auntie Loobelle laughs so much that she has to sit down on the wheelbarrow.',
  'Then Grandad hops into the paddling pool, cardigan and all. Splash! “Oh! This is lovely! Nice and deep, and no wheelbarrows! Why didn’t I come before?” “I DID say,” says {name}.',
  '“You did,” says Grandad. “When someone who loves you says ‘move, it’s not safe’, a wise frog listens, even if he likes his spot.” Squeak! The wheelbarrow rolls by. Nobody gets splashed.',
  'Next morning, Grandad tries Pidge’s dinosaur mug instead of his chipped old one. He sips. “Hmm,” he says. “I like what I like. And it turns out I like this too. Ribbit.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'After the rain, {name} runs out into Grandad Clem’s garden in wellies. “Grandad, let’s play frogs!” “Ribbit,” says Grandad, buttoning the same green cardigan he has worn for forty years. “Frogs sit still. I’m very good at that.”',
  '{name} hops into the paddling pool under the apple tree. “My pond is deep and quiet. Ribbit!” Grandad squats down in the big brown puddle in the middle of the garden path. “This one’s mine. Same spot as always.”',
  'Squeak, squeak, squeak! Auntie Loobelle comes trundling down the path with the wheelbarrow, piled high with compost. “Mind out, frogs!” Grandad wobbles out of the way just in time. “Ribbit,” he says, very crossly.',
  '“Grandad-frog, the path is for wheelbarrows! Come and live in my pond. It’s safe here.” “Nope,” says Grandad. “I’ve sat in this puddle for forty years.” “It only rained yesterday!” “Forty frog years, then.”',
  'Brrm, brrm! Baby Pidge zooms by on the little red tractor, honking the horn. Splish! Mud all over Grandad’s wellies. “Just a sprinkle,” says Grandad, not moving one inch. “I like my puddle.”',
  'Grandad sniffs it, very slowly. “Nope. I like my puddle. I like my cardigan. I like my chipped mug called Old Faithful. I’ve had them all forever. I like what I like.”',
  'Then: squeak, squeak AND brrm, brrm, both at once! Auntie Loobelle swerves round Pidge, and the wheelbarrow wheel rolls straight through the puddle. SPLAT! Grandad is muddy from cap to wellies. He sits down with a squelch. Stuck.',
  '{name} and Pidge reach out to pull Grandad up. “Shoo! Leave me be! I’m fine!” grumps Grandad, flicking mud at his helpers. Then he stops and blinks. “Oh. You’re trying to help me. Sorry, little frogs.”',
  'Squelch… squelch… squelch… POP! Out comes Grandad, dripping like a chocolate biscuit dunked in tea. Auntie Loobelle laughs so much that she has to sit down on the wheelbarrow, and Pidge honks the horn.',
  'Then Grandad hops into the paddling pool, cardigan and all. Splash! “Oh! This is lovely! Nice and deep, nice and quiet, and no wheelbarrows! Why didn’t I come before?” “I DID say,” says {name}, folding both arms.',
  '“You did,” says Grandad. “When someone who loves you says ‘move, it’s not safe’, a wise frog listens, even if he likes his spot.” Squeak! The wheelbarrow rolls by again. Nobody gets splashed at all.',
  'Next morning, Grandad tries Pidge’s dinosaur mug instead of Old Faithful. He sips, and thinks, and sips again. “Hmm,” he says. “I like what I like. And it turns out I like this too. Ribbit.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'After the rain, {name} runs out into Grandad Clem’s garden in wellies. “Grandad, let’s play frogs!” “Ribbit,” says Grandad, buttoning the same green cardigan he has worn for forty years, elbow patches and all. “Frogs sit still. I’m very good at that.”',
  '{name} hops into the paddling pool under the apple tree. “My pond is deep and quiet and lovely. Ribbit!” Grandad squats down in the big brown puddle in the middle of the garden path. “This one’s mine. Same spot as always.”',
  'Squeak, squeak, squeak! Auntie Loobelle comes trundling down the path with the wheelbarrow, piled high with compost and one surprised worm. “Mind out, frogs!” Grandad wobbles out of the way just in time. “Ribbit,” he says, very crossly indeed.',
  '“Grandad-frog, the path is for wheelbarrows! Come and live in my pond. It’s safe here.” “Nope,” says Grandad. “I’ve sat in this puddle for forty years.” “It only rained yesterday!” “Forty frog years, then. Very long years, frog years.”',
  'Brrm, brrm! Baby Pidge zooms by on the little red tractor, honking the horn as loudly as possible. Splish! Mud all over Grandad’s wellies. “Just a sprinkle,” says Grandad, not moving one single inch. “I like my puddle.”',
  'Grandad sniffs it, very slowly, like a frog who is not to be rushed. “Nope. I like my puddle. I like my cardigan. I like my chipped mug called Old Faithful. I’ve had them all forever. I like what I like.”',
  'Then: squeak, squeak AND brrm, brrm, both at once! Auntie Loobelle swerves round Pidge, and the wheelbarrow wheel rolls straight through the middle of the puddle. SPLAT! Grandad is muddy from cap to wellies. He sits down with an enormous squelch. Stuck.',
  '{name} and Pidge reach out to pull Grandad up. “Shoo! Leave me be! I’m perfectly fine!” grumps Grandad, flicking mud at his own helpers. Then he stops and blinks through the mud. “Oh. You’re trying to help me. I’m sorry, little frogs.”',
  'Squelch… squelch… squelch… POP! Out comes Grandad, dripping like a chocolate biscuit dunked in tea for far too long. Auntie Loobelle laughs so much that she has to sit down on the wheelbarrow, and Pidge honks the horn three times.',
  'Then Grandad hops into the paddling pool, cardigan and all. Splash! “Oh! This is lovely! Nice and deep, nice and quiet, and not a single wheelbarrow! Why didn’t I come before?” “I DID say,” says {name}, folding both arms, very patiently.',
  '“You did,” says Grandad. “And when someone who loves you says ‘move, it’s not safe’, a wise frog listens, even if he likes his spot, and even if he’s very old and very stubborn.” Squeak! The wheelbarrow rolls by again. Nobody gets splashed at all.',
  'Next morning, Grandad tries Pidge’s dinosaur mug instead of Old Faithful. He sips, and thinks, and sips again, while everybody watches. “Hmm,” he says at last. “I like what I like. And it turns out I like this too. Ribbit.”',
];

export default {
  id: 'grandad-clem-likes-his-puddle',
  title: 'Grandad Clem Likes His Puddle, Thank You (SPLAT!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'grumpy-heart', 'big-little-moments'],
  source: { tale: 'The Two Frogs', origin: "Aesop's Fables (Townsend no. 141)" },
  blurb:
    'In a garden game of frogs, {name} picks the safe, deep paddling pool and Grandad Clem picks the puddle on the wheelbarrow path, because he likes what he likes. Squeak, brrm, SPLAT.',
  lesson:
    'When someone who cares about you warns you, listen, even if you like things just the way they are.',
  artStyle:
    'Chunky wax crayon and torn-paper collage with muddy, happy textures, like a scrapbook of a wet afternoon: grass greens, puddle browns, raincoat yellow, tractor red and a pale, just-rained sky with a faint daytime moon. Grandad Clem’s back garden has an apple tree shading a round blue paddling pool, a long brick path down the middle with one big brown puddle in it, a shed, and a washing line of dripping socks. Grandad Clem is a tall, bony, cheerful old man with bushy white eyebrows, a flat tweed cap, green wellies and a green cardigan with brown elbow patches that he has clearly worn forever; his chipped brown mug, Old Faithful, appears on the windowsill in most pictures. Auntie Loobelle is round and jolly in purple dungarees, pushing a squeaky green wheelbarrow piled with compost. Baby Pidge is a toddler cousin in a striped all-in-one, riding a little red pedal tractor with a big horn. The child wears a yellow raincoat and frog-green wellies. Both “frogs” crouch with knees out and hands down like real frogs. Splashes are big, brown and funny; nobody is ever hurt.',
  scenes: [
    'A just-rained garden; the child in a yellow raincoat bounding out; Grandad Clem crouching like a frog in his green cardigan and cap.',
    'The child splashing in the blue paddling pool under the apple tree; Grandad squatting proudly in the brown puddle in the middle of the brick path.',
    'Auntie Loobelle trundling the squeaky wheelbarrow down the path; Grandad wobbling sideways out of its way, cap tilting.',
    'The child calling from the pool, pointing at the path; Grandad shaking his head, arms folded, still crouching in the puddle.',
    'Baby Pidge zooming by on the red tractor, mud spraying Grandad’s wellies; Grandad looking unbothered.',
    'Grandad sniffing the offered treat suspiciously; small pictures around him of the things he never changes: cardigan, armchair, chipped mug.',
    'Wheelbarrow and tractor arriving at once; a huge brown SPLAT; Grandad covered in mud from cap to wellies, sitting in the puddle.',
    'The child and Pidge reaching for Grandad; Grandad flicking mud in a grump; then his face softening, muddy and sheepish.',
    'Grandad popping out of the puddle with a giant POP; Auntie Loobelle laughing on the upturned wheelbarrow; Pidge honking.',
    'Grandad sitting happily in the paddling pool in his cardigan, cap floating; the child with arms folded, grinning.',
    'Grandad talking seriously to the child, both in the pool; the wheelbarrow rolling past the empty puddle with no splash.',
    'Next morning at the kitchen window: Grandad sipping from a bright dinosaur mug while Old Faithful sits on the sill; the child and Pidge peeking.',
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
      ask: 'What should {name} offer to tempt Grandad-frog into the safe pond: a lily-pad biscuit, or a wiggly jelly fly?',
      options: [
        {
          icon: '🍪',
          label: 'Lily-pad biscuit',
          line: '“Lily-pad biscuit, Grandad?” says {name}, holding out a round green biscuit.',
        },
        {
          icon: '🪰',
          label: 'Wiggly jelly fly',
          line: '“Jelly fly, Grandad?” says {name}, wiggling a black jelly sweet.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} and Pidge pull Grandad out of the mud: one big tug together, or with the garden hose?',
      options: [
        {
          icon: '💪',
          label: 'One big tug',
          line: '“One, two, three, TUG!” shout {name} and Pidge, holding Grandad’s hands.',
        },
        {
          icon: '🪢',
          label: 'The garden hose',
          line: '{name} and Pidge hand Grandad the garden hose and pull, pull, pull.',
        },
      ],
    },
  ],
} satisfies StarterStory;
