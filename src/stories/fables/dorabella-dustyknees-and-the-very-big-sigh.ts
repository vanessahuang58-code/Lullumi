import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Two moons. Hush, {name}.',
  'Ozzwald yawns. Grump.',
  'A big shape! HOOOO!',
  'Ding! Hide!',
  'Nibble. “Excuse me.”',
  '{name} listens. HOOOO…',
  'Hello, big one.',
  '“I’m Dorabella.”',
  'One star, two stars…',
  'Peep! Peep!',
  'Up we go!',
  '“You watch!” Ding.',
  'Not scary. Friend.',
  'Fffff… goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Look, {name}. You’re in a little town in the sand. There are two moons in the sky, and it’s almost bedtime.',
  'Ozzwald the tortoise stays up at night. He keeps the town safe. “Nothing ever happens here,” he says. “Good!”',
  'But look! Something very big is coming over the sand! It’s as tall as a house. HOOOOO!',
  'Ding, ding! Ozzwald rings his bell. “MONSTER!” he shouts. Everyone runs away and hides.',
  'The next night, the big shape comes back. It’s so dark! It eats one little plant. “Excuse me,” it says to a bug.',
  'You listen to it, {name}. HOOOOO! It isn’t a roar. It’s a big, sad sigh! That’s the sound you make when you’re lonely.',
  'So you walk out on the sand, and your lantern shines. Now you can see her. She’s a very big camel with long, long eyelashes!',
  '“I’m Dorabella,” she says. “I’m so big that everyone runs away from me. It makes me sad. So I sigh.”',
  'You sit with her, and you count the stars together. She isn’t so lonely now. Her sighs get smaller and smaller.',
  'The others look out to see. “She’s still a monster,” says Ozzwald. “But she has nice eyelashes.”',
  'Now everyone comes out to play! They slide down her long neck. They ride on her back.',
  'Dorabella is so tall that she can see everything. “You can keep the town safe now,” says Ozzwald. He gives her his bell.',
  'You knew it first, {name}. New things can look scary. But sometimes they turn out to be a friend.',
  'Dorabella gives one last sigh. It’s a happy one! It blows out all the lights. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Oh, {name}, look. Two moons rise over Thimble Dune, and every lantern glows like a warm peach.',
  'Ozzwald Pebbleshell, the night-watch tortoise, wears a lantern on his shell. “Nothing ever happens here,” he grumbles. “Good.”',
  'But tonight, a shape comes over the dune, tall as a house, with two humps and stilty legs. HOOOOOO!',
  'Ding-ding! “MONSTER!” shouts Ozzwald. The meerkats hide in a pot. Ozzwald hides in his shell, but his lantern sticks out.',
  'Next night, the shape nibbles one thistle, very politely. It says “excuse me” to a beetle. Then: HOOOOOO!',
  'But you are listening, {name}. Each time a shutter slams, the sound grows bigger. It isn’t a roar. It’s a lonely sigh, the kind you make when nobody will play.',
  'So on the third night, you carry your lantern across the sand. Up close, the shape has eyelashes like broom bristles.',
  '“I’m Dorabella Dustyknees,” she whispers. “I’m too big. Everyone runs. So I sigh, and they run faster.”',
  'Then you count the stars together, slowly. She isn’t so lonely now, and each of her sighs comes out a little smaller.',
  'The meerkats peep out of a teapot. “Still a monster,” says Ozzwald. “A monster with lovely eyelashes.”',
  'Soon the meerkats slide down her neck. Dorabella carries water from the well and gives rides between her humps.',
  'Dorabella can see the whole desert. “Tall ones should keep watch,” says Ozzwald, handing her his bell. “Not that I’m tired.”',
  'You knew it first, {name}. Something new can look big and strange, but it might turn out to be a friend.',
  'One last happy sigh. Fffff. Out go the lanterns. Goodnight, Dorabella. Goodnight, Ozzwald, asleep at last. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Oh, {name}, look up. Two moons are rising over Thimble Dune, round as dinner plates, and every lantern in the little desert village glows like a warm peach. Nearly bedtime.',
  'Ozzwald Pebbleshell, the night-watch tortoise, carries a lantern on his shell and a bell on a string. “Nothing ever happens in Thimble Dune,” he grumbles. “Exactly how I like it.”',
  'But tonight, a shape comes over the dune, tall as a house, with two lumpy humps and long, stilty legs. And it makes a sound. HOOOOOO! The shutters rattle.',
  'Ding-ding-ding! “MONSTER!” shouts Ozzwald. The Scrabbleton meerkats dive into a cooking pot. Ozzwald pulls his head into his shell, but the lantern sticks out like a little moon.',
  'The next night, the shape comes closer. It nibbles one thistle, very politely, and says “excuse me” to a beetle. Then, HOOOOOO! The meerkats hide in a basket.',
  'But you are listening, {name}. Every time a shutter slams, the sound grows bigger. It isn’t a roar at all. It sounds like the loneliest sigh in the desert.',
  'So on the third night, you carry your lantern across the cool sand. Up close, the shape has knobbly knees, a blanket stitched with moons, and eyelashes like broom bristles.',
  '“I’m Dorabella Dustyknees,” she whispers. “I’m a camel, and I’m too big. Everyone runs away. Then I feel lonely, so I sigh, and they run even faster.”',
  'Then you count the stars out loud together, slowly. Dorabella counts along. Each of her sighs comes out a little smaller, and a little softer.',
  'Pop, pop, pop! The meerkats peep out of a teapot. “Still a monster,” says Ozzwald, peeping out of his shell. “A monster with very nice eyelashes. But still.”',
  'Soon the meerkats are sliding down Dorabella’s long neck. She carries the water jars from the well and gives everyone rides between her humps. “Monsters don’t carry water,” Ozzwald mutters.',
  'From way up there, Dorabella can see the whole desert. “Somebody that tall ought to keep watch,” says Ozzwald, and he hands her his bell. “Not that I’m tired. At all.”',
  'You knew it first, {name}. Something new can look big and strange and scary. But when you get to know it, it can turn out to be the gentlest friend.',
  'Then Dorabella gives one last happy sigh. Fffffff. Out go the lanterns, one by one. Goodnight, Dorabella, our new lookout. Goodnight, Ozzwald, asleep at last. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Oh, {name}, look up. Two moons are rising over Thimble Dune, round as dinner plates, and every lantern in the little desert village glows like a warm peach. It is nearly time for bed.',
  'Ozzwald Pebbleshell, the night-watch tortoise, carries a lantern on his shell and a bell on a string. “Nothing ever happens in Thimble Dune,” he grumbles. “And that is exactly how I like it.”',
  'But tonight, something happens. A shape comes over the top of the dune, tall as a house, with two lumpy humps and long, stilty legs. And it makes a sound. HOOOOOO! The shutters rattle.',
  'Ding-ding-ding! “MONSTER!” shouts Ozzwald. The Scrabbleton meerkats dive into a cooking pot. Ozzwald pulls his head into his shell, but he forgets the lantern, which sticks out like a little moon.',
  'The next night, the shape comes closer. It nibbles one thistle, very politely. It says “excuse me” to a beetle and steps carefully around it. Then, HOOOOOO! This time the meerkats hide in a basket.',
  'But you are listening, {name}. You notice that every time a shutter slams, the sound grows bigger. And bigger. It isn’t a roar at all. It sounds like the loneliest sigh in the whole desert.',
  'So on the third night, you carry your lantern out across the cool sand. Up close, the shape has knobbly knees, a patchwork blanket stitched with tiny moons, and eyelashes as long as broom bristles.',
  '“I’m Dorabella Dustyknees,” she whispers. “I’m a camel. I’m much too big. Everyone runs away. Then I feel lonely, so I sigh, and my sigh is big too, and they run even faster.”',
  'Then you count the stars out loud together, slowly, one by one. Dorabella counts along. And each of her sighs comes out a little smaller, and a little softer, than the one before.',
  'Pop, pop, pop! The meerkats peep out of a teapot. “Still a monster,” says Ozzwald, peeping out of his shell. Then, more quietly: “A monster with very nice eyelashes. But still.”',
  'Soon the meerkats are sliding down Dorabella’s long neck like a slide. She carries the heavy water jars up from the well, and gives everyone rides between her humps. “Monsters don’t carry water,” Ozzwald mutters.',
  'From way up there, Dorabella can see the whole desert, all the way to the moon market. “Somebody that tall ought to keep watch,” says Ozzwald, and hands her his brass bell. “Not that I’m tired. At all.”',
  'You knew it first, {name}. Something new can look big and strange and scary. But when you are brave enough to get to know it, it can turn out to be the gentlest friend of all.',
  'Then Dorabella gives one last sigh, a happy, sleepy one. Fffffff. Out go the lanterns of Thimble Dune, one by one. Goodnight, Dorabella, our new lookout. Goodnight, Ozzwald, asleep at last. And goodnight to you, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Oh, {name}, look up. Two moons are rising over Thimble Dune, round as dinner plates, and every lantern in the little desert village glows like a warm peach. The sand is cooling. It is nearly time for bed.',
  'Ozzwald Pebbleshell, the night-watch tortoise, carries a lantern on his shell and a brass bell on a string. “Nothing ever happens in Thimble Dune,” he grumbles, every single night. “And that is exactly how I like it.”',
  'But tonight, something happens. A shape comes over the top of the dune, tall as a house, with two lumpy humps and long, stilty legs. And it makes a sound. HOOOOOO! Every shutter in the village rattles.',
  'Ding-ding-ding! “MONSTER!” shouts Ozzwald. The Scrabbleton meerkats dive into a cooking pot, all seven of them. Ozzwald pulls his head into his shell, but he forgets about the lantern, which sticks out like a tiny, worried moon.',
  'The next night, the shape comes closer. It nibbles one thistle, very politely. It says “excuse me” to a beetle and steps carefully around it on tiptoe. Then, HOOOOOO! This time the meerkats hide in a laundry basket.',
  'But you are listening, {name}, the way you always do. You notice that every time a shutter slams, the sound grows bigger. And bigger. It isn’t a roar at all. It sounds like the loneliest sigh in the whole wide desert.',
  'So on the third night, you carry your lantern out across the cool sand. Up close, the shape has knobbly knees, a patchwork blanket stitched with tiny silver moons, and eyelashes as long as broom bristles. Blink. Blink.',
  '“I’m Dorabella Dustyknees,” she whispers. “I’m a camel, and I’m much too big. Everyone runs away. Then I feel lonely, so I sigh, and my sigh is big too, so they run away even faster. It goes round and round.”',
  'Then you count the stars out loud together, slowly, one by one. Dorabella counts along in her deep, wobbly voice. And each of her sighs comes out a little smaller, and a little softer, and a little less lonely.',
  'Pop, pop, pop! The meerkats peep out of a teapot. “Still a monster,” says Ozzwald, peeping out of his shell. Then, much more quietly: “A monster with very nice eyelashes. But a monster. Probably.”',
  'Soon the meerkats are sliding down Dorabella’s long neck like a playground slide. She carries the heavy water jars up from the well, and gives everyone rides between her humps. “Monsters don’t usually carry water,” Ozzwald mutters, frowning.',
  'From way up there, Dorabella can see the whole desert, all the way to the moon market. “Somebody that tall ought to keep watch,” says Ozzwald, and he hands her his brass bell. “Not that I’m tired. At all. Not even a yawn.” Then he yawns.',
  'You knew it first, {name}. Something new can look big and strange and even scary. But when you are brave enough to sit beside it and get to know it, it can turn out to be the gentlest friend in the world.',
  'Then Dorabella gives one last sigh, a happy, sleepy, see-you-in-the-morning sigh. Fffffff. Out go the lanterns of Thimble Dune, one after another. Goodnight, Dorabella, our new lookout. Goodnight, Ozzwald, asleep at last. And goodnight to you, {name}.',
];

export default {
  id: 'dorabella-dustyknees-and-the-very-big-sigh',
  title: 'Dorabella Dustyknees and the Very Big Sigh',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'tender-lyrical',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Camel', origin: 'Aesop’s Fables (Townsend no. 176)' },
  blurb:
    'A shape as tall as a house is sighing on the dunes, and grumpy Ozzwald the night-watch tortoise has rung the MONSTER bell twice. Only {name} notices that the sound gets bigger every time a shutter slams. A soft, starry bedtime story about getting to know someone big and new.',
  lesson:
    'Something new can look big and scary, but when you get to know it, it can turn out to be a friend.',
  artStyle:
    'Soft, glowing gouache with dry-brush sand textures and gentle candlelight, under a deep indigo desert sky with two round moons (one creamy white, one pale rose) and scattered stars. Thimble Dune is a cluster of round, sand-pink mud houses with blue shutters, palm trees, a stone well and peach-glowing lanterns. Dorabella Dustyknees is a very tall, gentle camel with pale toffee fur, two lumpy humps, big knobbly knees, enormous eyelashes as long as broom bristles and a patchwork saddle blanket stitched with tiny silver moons; she is first seen only as a huge dark silhouette on the dune. Ozzwald Pebbleshell is a small, wrinkly old tortoise with bushy white eyebrows, a little brass lantern strapped to the top of his shell and a brass bell on a string; when he hides, the lantern still sticks out. The Scrabbleton meerkats are seven small sandy meerkats who hide in a different thing on every page (cooking pot, laundry basket, teapot). The child carries a round paper lantern. Warm oranges and peaches against cool blues and violets; calm, tender, a little funny, never scary: the "monster" should look shy, not fierce.',
  scenes: [
    'Two moons rising over a little desert village of round pink houses with glowing lanterns; the child at a window.',
    'Ozzwald the old tortoise on night watch, lantern on his shell, bell on a string, looking bored and grumpy.',
    'A huge two-humped silhouette on the top of a dune against the moons; shutters rattling with sound lines.',
    'Ozzwald ringing his bell; seven meerkats diving into a cooking pot; Ozzwald tucked in his shell with the lantern sticking out.',
    'The shape closer, politely nibbling one thistle and stepping around a tiny beetle on tiptoe; meerkat tails poking out of a laundry basket.',
    'The child at a window listening carefully as a shutter slams and the sigh lines grow bigger.',
    'The child walking across moonlit sand with a lantern; up close, a camel’s knobbly knees and enormous eyelashes.',
    'Dorabella the camel lying down shyly, eyelashes lowered, whispering to the child; her patchwork blanket of moons.',
    'The child and Dorabella side by side counting stars, Dorabella’s sigh puffs getting smaller and smaller.',
    'Seven meerkats peeping out of a teapot; Ozzwald peeping out of his shell with one suspicious eye.',
    'Meerkats sliding down Dorabella’s neck; Dorabella carrying water jars from the well; Ozzwald frowning with arms folded.',
    'Ozzwald handing his brass bell up to tall Dorabella, who can see across the whole moonlit desert; meerkats perched on her humps.',
    'Close-up of the child resting a cheek on Dorabella’s soft neck, everyone around them calm and smiling.',
    'One last sleepy sigh blowing out the lanterns in a row; Dorabella standing watch with the bell, Ozzwald fast asleep in his shell at her feet.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'What should {name} carry out to the lonely shape: just a lantern, or a sticky date cake too?',
      options: [
        {
          icon: '🏮',
          label: 'Just a lantern',
          line: 'You take your lantern, held up high like a small, brave sun.',
        },
        {
          icon: '🍰',
          label: 'A date cake too',
          line: 'You take your lantern, and a sticky date cake, just in case.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help Dorabella feel less lonely: lean on her warm leg, or stroke her soft nose?',
      options: [
        {
          icon: '🤗',
          label: 'Lean on her leg',
          line: 'You lean against her warm leg. Very gently, she leans back.',
        },
        {
          icon: '🐪',
          label: 'Stroke her nose',
          line: 'You stroke her soft nose. Her long eyelashes flutter shut.',
        },
      ],
    },
  ],
} satisfies StarterStory;
