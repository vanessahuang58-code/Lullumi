import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is the hill.',
  'Here is Owl. Hoo… hoo…',
  'Here is {name}. Yawn.',
  'SCREE-DEE-DEE!',
  '“Shh, please?” SCREE!',
  '“Soft?” asks {name}. No!',
  'Louder! SCREEE!',
  '“What a voice!”',
  '“Come up. Honey!”',
  'Hop! Clink! A cup.',
  '“A trick!” Shh.',
  'Here is a bee. Bzz.',
  'Hum… hum…',
  'Sunset. Sorry, sorry.',
  'Hello, {name}. Shh.',
  'Soft song… lovely.',
  'Goodnight, teacup.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s a hill with an old oak tree on it. There are two pink suns in the sky. It’s a sleepy, warm day.',
  'Here’s Prudence the owl. She works all night, so she sleeps in the day. Hoo… hoo…',
  'Here’s {name}, taking a nap under the tree. The flowers are soft and smell sweet.',
  'And here’s Fidget. He’s a grasshopper, and he plays the fiddle. He plays it so LOUD! SCREE-DEE-DEE!',
  'Prudence wakes up. “Can you play a little softer, please?” she asks. “Never!” says Fidget. SCREE!',
  '{name} wakes up too. “Can you play a soft song, like for bedtime?” “Soft? Never!” says Fidget.',
  'Prudence asks him again. She asks very nicely. But Fidget plays even louder! SCREE-DEE-DEE!',
  'Prudence is so tired. So she thinks of a trick. “What pretty music!” she says. “You’re the best!”',
  '“Come up to my home in the tree,” says Prudence. “I have sweet honey for you, because you’re a star!”',
  'Fidget hops right up. He doesn’t stop to think. Clink! Prudence puts a teacup over him! Now he can’t get out.',
  '“You tricked me!” says Fidget. “I did,” says Prudence. “I said sweet things so you’d come. Now please be quiet. I’ll let you out tonight.”',
  'It’s so quiet under the cup. Fidget hears a bee. He hears water far away. He never heard those before!',
  'He was always too loud to hear them. Now Fidget hums a very soft song. It’s nice!',
  'The suns go down. Prudence lifts up the cup. “I’m sorry I was so loud,” says Fidget. “I’m sorry I tricked you,” says Prudence.',
  '{name} wakes up and yawns. “I made a new song for you,” says Fidget. “It’s a soft one!”',
  'He plays it, slow and soft. “I love it,” says Prudence. “And this time, I mean it.” Then she flies off to work.',
  'Goodnight, old tree. Goodnight, teacup. Goodnight, little fiddle.',
  'Goodnight, Fidget. Goodnight, Prudence. Goodnight, {name}. Shh. It’s all quiet now.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is Lullaby Hill, under two slow pink suns. Here is the old oak. Here is the round, dark hollow.',
  'Here is Prudence Featherdown, the night owl, asleep in her lace nightcap. She lights the lanterns all night, so she sleeps all day. Hoo… hoo…',
  'Here is {name}, napping in the warm clover under the oak, with one clover flower tickling a nose.',
  'And here is Fidget Hopwick, a grasshopper with a walnut fiddle and a bow tie bigger than his head. SCREE-DEE-DEE! Big finish!',
  'Prudence’s eye mask pops up. “A little quieter, please?” “Quieter?” says Fidget. “Musicians don’t DO quieter!” SCREE!',
  '{name} sits up. “Could you play it soft, like a lullaby?” “Soft?” says Fidget. “Never!” And he does a big finish, with a cartwheel.',
  'Prudence asks again, very nicely. Fidget climbs a mushroom and plays even louder. SCREEE-DEE-DEE-DEE!',
  'Prudence thinks. She smiles a slow smile. “What a voice!” she says. “The best in the whole meadow!”',
  '“Come up to my hollow,” she says. “I keep starflower honey for the very best musicians.” Fidget’s bow tie spins.',
  'Up he hops, without a single think. There is a drop of honey in a teacup. He hops in. Clink! Over goes the cup.',
  '“Hey! It was a trick!” “Sweet words can be a trick, little fiddler,” says Prudence. “Think before you hop. Now, shh. Until sunset.”',
  'Under the cup, it is quiet. Here is the drop of honey. Here is a bee, humming. Here is the stream, far away.',
  'Fidget has never heard them before. He was always too loud. So he hums, very softly. It is small. It is nice.',
  'The two suns go down. Prudence wakes and lifts the cup. “Sorry I was so loud,” says Fidget. “Sorry about the cup,” says Prudence.',
  '{name} wakes up in the clover, yawning. Fidget hops over and whispers, “I made something new for you, {name}. A soft song.”',
  'He plays it, slow and soft. “That is the loveliest wake-up song,” says Prudence. “And this time, I mean it.” Off she flies.',
  'Goodnight, old oak. Goodnight, teacup. Goodnight, walnut fiddle. Goodnight, bow tie. Here are the lanterns, one, two, three.',
  'Goodnight, Fidget. Goodnight, Prudence, up in the sky. Goodnight, {name}, in the clover. Shh. Everything is still.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is Lullaby Hill, under two slow pink suns. Here is the old oak tree on top. Here is the round, dark hollow in the oak, with a little curtain made of a leaf.',
  'Here is Prudence Featherdown, the night owl, asleep in her lace nightcap and her eye mask. She lights the lanterns all night, so she sleeps all day. Hoo… hoo…',
  'Here is {name}, napping in the warm clover under the oak. A bee drifts by. A clover flower tickles a nose. Everything is drowsy and golden.',
  'And here is Fidget Hopwick, a grasshopper with a walnut-shell fiddle and a bow tie bigger than his head. SCREE-DEE-DEE! Every song he plays ends with a big finish.',
  'Prudence’s eye mask pops up. “A little quieter, please, dear?” “Quieter?” says Fidget. “Musicians don’t DO quieter!” And he plays the next song even louder. SCREE!',
  '{name} sits up and rubs both eyes. “Could you play it soft, like a lullaby?” “Soft?” says Fidget. “Never!” He does a big finish, with a cartwheel.',
  'Prudence asks again, very nicely. Fidget climbs onto a spotty mushroom and plays even louder. SCREEE-DEE-DEE-DEE! The clover shakes. The bee falls over.',
  'Prudence thinks for a while. Then she smiles a slow, sleepy smile. “What a voice!” she says. “The finest fiddler in the whole meadow! Perhaps the whole sky!”',
  '“Come up to my hollow,” she says, sweet as honey. “I keep starflower honey, only for the very best musicians.” Fidget’s bow tie spins around with pride.',
  'Up he hops, without a single think. In the hollow, there is a drop of honey in a teacup. He hops right in. Clink! Over goes the cup.',
  '“Hey! That was a trick!” says Fidget. “Sweet words can be a trick, little fiddler,” says Prudence. “Think before you hop. Now, shh. Just until sunset.”',
  'Under the teacup, it is quiet. Here is the drop of honey. Here is the little chip in the cup, where the light comes in. Here is a bee, humming. Here is the stream.',
  'Fidget has never heard these sounds before. He was always much too loud. So he hums, very softly, just for himself. It is small. It is nice.',
  'The two suns go down, pink and slow. Prudence wakes and lifts the cup. “Sorry I was so loud,” says Fidget. “Sorry about the cup,” says Prudence.',
  '{name} wakes up in the clover, yawning a big yawn. Fidget hops over and whispers, “I made something new for you, {name}. A soft song. Nice and quiet.”',
  'He plays it, slow and soft, with no big finish at all. “That is the loveliest wake-up song I ever heard,” says Prudence. “And this time, I mean it.”',
  'Prudence flies off to light the lanterns. Here they are, one, two, three, glowing down the hill. Goodnight, old oak. Goodnight, teacup. Goodnight, bow tie.',
  'Goodnight, Fidget, playing softer and softer. Goodnight, Prudence, up in the dark. Goodnight, {name}, in the clover. Shh. The fiddle rests. Everything is still.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is Lullaby Hill, under two slow pink suns. Here is the old oak tree on top, knobbly and wide. Here is the round, dark hollow in the oak, with a little curtain made of a leaf.',
  'Here is Prudence Featherdown, the night owl, asleep in her lace nightcap and her eye mask with stars on it. She lights the lanterns all night long, so she sleeps all day. Hoo… hoo…',
  'Here is {name}, napping in the warm clover under the oak. A bee drifts by. A clover flower tickles a nose. Everything is drowsy and golden and very, very quiet.',
  'And here is Fidget Hopwick, a grasshopper with a walnut-shell fiddle and a polka-dot bow tie bigger than his head. SCREE-DEE-DEE! Every single song he plays ends with a big finish.',
  'Prudence’s eye mask pops up. “A little quieter, please, dear?” “Quieter?” says Fidget. “Musicians don’t DO quieter!” And he plays the very next song twice as loud, with stamping. SCREE-DEE!',
  '{name} sits up and rubs both eyes. “Could you play it soft, like a lullaby?” “Soft?” says Fidget, shocked. “Never!” And he does a big finish, with a cartwheel and a bow.',
  'Prudence asks again, very nicely, with a yawn in the middle. Fidget climbs onto a spotty mushroom and plays even louder. SCREEE-DEE-DEE-DEE! The clover shakes. The bee falls over.',
  'Prudence thinks for a long while. Then she smiles a slow, sleepy smile. “What a voice!” she says. “The finest fiddler in the whole meadow! Perhaps in the whole sky!”',
  '“Come up to my hollow, you clever thing,” she says, sweet as honey. “I keep starflower honey, only for the very best musicians.” Fidget’s bow tie spins right around with pride.',
  'Up he hops, without a single think. In the hollow, there is a drop of golden honey in a flowery teacup. He hops right in. Clink! Over goes the cup.',
  '“Hey! That was a trick!” says Fidget. “Sweet words can be a trick, little fiddler,” says Prudence, pulling down her mask. “Think before you hop. Now, shh. Just until sunset.”',
  'Under the teacup, it is quiet. Here is the drop of honey. Here is the little chip in the cup, where the light comes in. Here is a bee, humming. Here is the stream, far away.',
  'Fidget has never heard these sounds before. He was always much too loud to hear anything. So he hums, very softly, just for himself. It is small. It is nice. It is new.',
  'The two suns go down, pink and slow. Prudence wakes up and lifts the cup. “I’m sorry I was so loud,” says Fidget. “And I’m sorry about the cup,” says Prudence.',
  '{name} wakes up in the clover, yawning a big yawn. Fidget hops over and whispers, “I made something new for you, {name}. A soft song. Nice and quiet, like you said.”',
  'He plays it, slow and soft, with no big finish at all. “That is the loveliest wake-up song I ever heard,” says Prudence. “And this time, little fiddler, I really mean it.”',
  'Then Prudence flies off to light the lanterns. Here they are, one, two, three, glowing all the way down the hill. Goodnight, old oak. Goodnight, teacup. Goodnight, bow tie.',
  'Goodnight, Fidget, playing softer and softer. Goodnight, Prudence, up in the dark. Goodnight, {name}, curled in the clover. Shh. The fiddle rests. The hill is still. Everything is still.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is Lullaby Hill, under two slow pink suns. Here is the old oak tree on top, knobbly and wide. Here is the round, dark hollow in the oak, with a little curtain made of a leaf, tied back with grass.',
  'Here is Prudence Featherdown, the night owl, asleep in her lace nightcap and her eye mask with stars on it. She lights the lanterns all night long, so she sleeps all day long. Hoo… hoo… she snores, very politely.',
  'Here is {name}, napping in the warm clover under the oak. A bee drifts by. A ladybird sleeps on a leaf. A clover flower tickles a nose. Everything on the hill is drowsy and golden and very, very quiet. For now.',
  'And here is Fidget Hopwick, a grasshopper with a walnut-shell fiddle and a polka-dot bow tie bigger than his head. SCREE-DEE-DEE! Every single song he plays ends with a big finish, and the bigger the better.',
  'Prudence’s eye mask pops up. “A little quieter, please, dear?” “Quieter?” says Fidget, horrified. “Musicians don’t DO quieter!” And he plays the very next song twice as loud, with stamping and a twirl. SCREE-DEE-DEE!',
  '{name} sits up and rubs both eyes. “Could you play it soft, like a lullaby?” “Soft?” says Fidget, shocked right down to his antennae. “Never!” And he does an enormous big finish, with a cartwheel, a twirl and a bow.',
  'Prudence asks again, very nicely, with a yawn in the middle. Fidget climbs onto a spotty mushroom and plays even louder. SCREEE-DEE-DEE-DEE! The clover shakes. The ladybird wakes. The bee falls right over.',
  'Prudence thinks for a long, long while. Then she smiles a slow, sleepy smile. “Goodness, what a voice!” she says. “The finest fiddler in the whole meadow! Perhaps the finest in the whole sky!”',
  '“Do come up to my hollow, you clever, clever thing,” she says, sweet as honey. “I keep starflower honey, only for the very best musicians.” Fidget’s bow tie spins right around, twice, with pride.',
  'Up he hops, without a single think. In the hollow, there is one drop of golden starflower honey in a flowery teacup. He hops right in to taste it. Clink! Over goes the cup, upside down.',
  '“Hey! That was a trick!” says Fidget, his voice small and muffled. “Sweet words can be a trick, little fiddler,” says Prudence, pulling down her mask. “Think before you hop. Now, shh. Just until sunset.”',
  'Under the teacup, it is quiet. Here is the drop of honey. Here is the little chip in the cup, where a thread of light comes in. Here is a bee, humming. Here is the stream, far away, going hush, hush.',
  'Fidget has never heard these sounds before. He was always much too loud to hear anything at all. So he hums, very softly, just for himself. A soft song, the way {name} said. It is small. It is nice. It is new.',
  'The two suns go down, pink and slow. Prudence wakes up, stretches her wings and lifts the cup. “I’m sorry I was so loud,” says Fidget. “And I’m sorry about the cup,” says Prudence. “Truly.”',
  '{name} wakes up in the clover, yawning a big, wide yawn. Fidget hops over on tiptoe and whispers, “I made something new for you, {name}. A soft song. Nice and quiet, just like you said.”',
  'He plays it, slow and soft, with no big finish at all. Prudence closes her eyes to listen. “That is the loveliest wake-up song I ever heard,” she says. “And this time, little fiddler, I really mean it.”',
  'Then Prudence flies off to light the lanterns. Here they are, one, two, three, glowing all the way down the hill like a necklace. Goodnight, old oak. Goodnight, teacup. Goodnight, walnut fiddle and big bow tie.',
  'Goodnight, Fidget, playing softer, and softer, and softer. Goodnight, Prudence, a shadow up in the dark. Goodnight, {name}, curled up in the clover. Shh. The fiddle rests. The hill is still. Everything is still.',
];

export default {
  id: 'fidget-hopwick-plays-it-loud',
  title: 'Fidget Hopwick Plays It Loud (Until the Teacup)',
  mood: 'bedtime',
  genre: 'fablesClever',
  voice: 'hushed-list',
  touches: ['slow-down', 'grumpy-heart'],
  source: { tale: 'The Grasshopper and the Owl', origin: "Aesop's Fables (Townsend no. 222)" },
  blurb:
    'Fidget Hopwick, a grasshopper in an enormous bow tie, only plays songs with a big finish, right under the nose of a sleeping owl. Then the owl says he’s the best fiddler in the sky. Hmm. A hushed, soft goodnight story for {name}.',
  lesson:
    'Be careful when sweet words come just when someone wants something from you, and be kind about other people’s quiet.',
  artStyle:
    'Soft, dreamy colored-pencil and watercolor on warm grainy paper, with lots of gentle space: Lullaby Hill under two slow pink suns that sink into lilac dusk, then deep blue night with a string of little round lanterns glowing down the hillside. Palette of honey gold, clover green, rose pink and lavender, ending in indigo and lantern amber. Prudence Featherdown is a round, soft barn owl with a heart-shaped white face, a cream lace nightcap with a pom-pom, and a navy eye mask with tiny stars, pushed up on her forehead whenever she is awake. Fidget Hopwick is a slim bright-green grasshopper with long springy legs, a fiddle made from half a walnut shell with a grass-stem bow, and a red polka-dot bow tie much bigger than his head that spins when he is proud. The teacup is cream with blue forget-me-nots and one small chip in the rim. The oak hollow has a leaf curtain tied back with grass. A plump bee and a red ladybird appear on most pages. The child naps in the clover on a dandelion puff or a mossy root.',
  scenes: [
    'A wide, quiet view of Lullaby Hill under two pink suns, the old oak on top and its round hollow with a leaf curtain.',
    'Prudence asleep in the hollow in her lace nightcap and starry eye mask, tiny “hoo” letters floating up.',
    'The child napping in the clover under the oak, a bee drifting past and a clover flower tickling a nose.',
    'Fidget striking a dramatic pose with his walnut fiddle, sound lines everywhere, bow tie flapping.',
    'Prudence peeking out with her mask pushed up; Fidget stamping and playing louder.',
    'The child sitting up, rubbing both eyes and asking; Fidget mid-cartwheel with fiddle held high.',
    'Fidget on a red spotty mushroom, playing so loud the clover bends; the bee tipped over on its back.',
    'Prudence smiling a slow, sly, sleepy smile, one wing raised in pretend applause.',
    'Prudence beckoning from the hollow, a honey pot glowing behind her; Fidget’s bow tie spinning with pride.',
    'Inside the hollow: Fidget hopping into a flowery teacup toward a drop of honey; the cup tipping over him, “clink”.',
    'The upside-down teacup with Fidget’s indignant face peeping through the chip; Prudence pulling her mask back down.',
    'A close, hushed view from under the teacup: the honey drop, a thread of light through the chip, the bee and a far stream outside.',
    'Fidget sitting cross-legged under the cup, eyes closed, humming softly to himself, fiddle in his lap.',
    'The two suns sinking into lilac dusk; Prudence lifting the cup; Fidget and the owl both looking sheepish and saying sorry.',
    'The child waking in the clover; Fidget on tiptoe, whispering, holding the fiddle close.',
    'Fidget playing softly with eyes closed; Prudence listening with her eyes shut and a gentle smile.',
    'Prudence flying off into the indigo sky, lanterns lighting one by one down the hill; the teacup and fiddle resting in the hollow.',
    'Night: Fidget playing very softly beside the sleeping child in the clover, lanterns glowing, everything still.',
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
      ask: 'What should {name} use as a nap pillow: a soft dandelion puff or a big mossy root?',
      options: [
        {
          icon: '🌼',
          label: 'Dandelion puff',
          line: '{name} snuggles onto a soft dandelion puff. Mmm.',
        },
        {
          icon: '🌳',
          label: 'Mossy root',
          line: '{name} snuggles onto a big mossy root. Mmm.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'Which soft song should Fidget play for {name}: a raindrop song or a moonbeam song?',
      options: [
        {
          icon: '🌧️',
          label: 'A raindrop song',
          line: 'Fidget plays a tiny raindrop song: pit, pat, pit.',
        },
        {
          icon: '🌙',
          label: 'A moonbeam song',
          line: 'Fidget plays a slow moonbeam song, soft and silver.',
        },
      ],
    },
  ],
} satisfies StarterStory;
