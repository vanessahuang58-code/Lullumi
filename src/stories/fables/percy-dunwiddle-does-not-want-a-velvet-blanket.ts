import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Percy. It is fine.',
  'Velvet blanket. (He wants it.)',
  'Chalk tally. Hmph.',
  'Thistles. Again. Yum.',
  'Cakes? No. Thistle.',
  'Curtain. Mop. Oops.',
  'Toot! A parade!',
  'Rain. Clank. Drip.',
  'Straw. Warm. Hmph.',
  'Clank… clank… drip.',
  'Towel, {name}! Pebble out!',
  '“Lucky Percy.” “Hmph.”',
  'Chalk. Straw. Thistles. {name}.',
  'Thistle? Yuck! More for Percy.',
  'Shove over. Room.',
  'Two moons. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Percy. He’s a donkey who works at a castle. He carries turnips up the hill. “It’s fine,” he says.',
  'This is Velveteen. He’s the king’s horse. He has a soft, fancy blanket. Percy says he doesn’t want one. (But he does!)',
  'Percy counts all the nice things they each have. He writes it on the wall. Velveteen has 47. Percy has just 1.',
  '{name} takes care of Percy. For supper, {name} brings him thistles. “Thistles again,” says Percy. They’re prickly, but they taste so good!',
  'Percy carries cakes and carrots up the hill. They’re all for Velveteen! Percy eats a thistle. “I like these more,” he says.',
  'Percy tries to be fancy too. He puts on a curtain for a blanket. He trips on it, and he falls down. “It’s fine.”',
  'Toot! There’s a big parade today! So Velveteen has to wear armour. That’s a metal suit. It’s shiny, but so heavy.',
  'Then it rains. Velveteen has to walk around the castle forty times! He’s all wet.',
  'Where’s Percy? He’s in the barn, on his dry straw. He hears the rain on the roof. It’s nice here!',
  'Velveteen comes back very late. He’s wet and cold, and he’s limping.',
  '{name} takes the heavy suit off Velveteen. There’s a little stone stuck in his foot. {name} gets that out too. Percy holds the towel.',
  '“You’re so lucky, Percy,” says Velveteen. “You don’t have to walk in the rain.” Percy never thought about that. “Hmph,” he says.',
  'Percy goes back to his wall. He has more nice things than he thought! Warm straw. Quiet nights. And {name}.',
  'He gives Velveteen a thistle. Velveteen tries it. “Yuck!” “Then there’s more for me,” says Percy.',
  'Velveteen’s room is big and cold. So Percy moves over. Now there’s room in the warm straw for two.',
  'Percy doesn’t want a fancy blanket. (This time, it’s true!) Goodnight, Velveteen. Goodnight, Percy. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Percy Dunwiddle. Percy is a donkey at Drizzlemoor Castle. He carries turnips up the hill. It is fine.',
  'This is Lord Velveteen, the royal horse. He has a velvet blanket and honey oats. Percy does not want any. (He does.)',
  'Percy keeps score in chalk on the stable wall. Velveteen: forty-seven nice things. Percy: one. He looks at it a lot.',
  'At supper time {name}, the stable helper, brings Percy thistles. “Thistles,” says Percy. “Again.” They are delicious. This is annoying.',
  'Percy carries Velveteen’s picnic: cakes, honey oats, golden carrots. He does not eat one. He eats a roadside thistle. “Better anyway.”',
  'Percy tries being grand. A curtain for a blanket. A mop for a brush. It goes the way you think. It is fine.',
  'TOOT! The Grand Twilight Parade! Velveteen must wear shiny armour, very heavy, with a tall feather on top.',
  'Then it rains. Velveteen marches round the castle forty times. Trumpets toot in his ear. His feather droops. Clank. Drip.',
  'Percy is in his stable. Warm straw. Thistles. Rain on the roof. He does not look at his tally. (He looks.)',
  'Very late, Velveteen comes clanking back. Dripping. Squeaking. Limping. Shivering. Percy says nothing.',
  'Then {name} unbuckles the armour and pulls a pebble from Velveteen’s hoof. Percy holds the towel. Nobody asked. He just did.',
  '“You are lucky, Percy,” says Velveteen, teeth chattering. “Nobody makes you march in the rain.” “Hmph,” says Percy.',
  'Percy goes to the wall. He adds: warm straw. Quiet nights. Thistles. A friend called {name}. Then he stops counting.',
  'Percy offers Velveteen a thistle. Velveteen tries it and makes a face. “More for me,” says Percy. That is nearly a smile.',
  'Velveteen’s grand stall is cold and echoey. Percy shoves over. There is room in the straw. Velveteen lies down.',
  'The rain stops. Two moons rise. Percy does not want a velvet blanket. (He really doesn’t.) Goodnight, Percy. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Percy Dunwiddle. Percy is a donkey at Drizzlemoor Castle. Every day he carries turnips up the hill and down again. His ears point in two directions. It is fine.',
  'This is Lord Velveteen Prancewell, the royal horse. He has a velvet blanket, a brush with a silver handle and oats with honey on top. Percy does not want a velvet blanket. (He does.)',
  'Percy keeps score in chalk on the stable wall. Velveteen: forty-seven nice things. Percy: one nice thing, and it was a sunny Tuesday. Percy looks at the wall a lot.',
  'At supper time {name}, the stable helper, brings Percy a bucket of thistles. “Thistles,” says Percy. “Again.” He eats them. They are delicious. This is very annoying.',
  'Percy carries Velveteen’s picnic: little cakes, honey oats, golden carrots. He does not eat one. By the road he eats a prickly thistle instead. “Better anyway,” he says. Nobody hears.',
  'Percy tries being grand. He wears a curtain for a blanket. He brushes his mane with a mop. It goes the way you think it goes. Velveteen: forty-eight. It is fine.',
  'TOOT-TOOT! The Grand Twilight Parade! Velveteen must wear shiny armour, very heavy, very squeaky, with a tall feather on top and ribbons everywhere. He stands very still.',
  'Then it rains. Velveteen marches round the castle forty times. Trumpets toot right in his ear. Confetti sticks to his nose. His feather droops. Clank. Drip. Clank. Drip.',
  'Percy is in his stable. There is warm straw and a bucket of thistles, and rain drums on the roof. Percy does not look at his tally. (He looks.)',
  'Very late, Velveteen comes clanking back. Dripping. Squeaking. Limping a bit. Shivering a lot. His feather is flat as a pancake. Percy watches. Percy says nothing.',
  'Then {name} unbuckles the heavy armour and gently pulls a pebble from Velveteen’s hoof. Percy holds the towel. Nobody asked Percy to hold the towel. He just did.',
  '“You are lucky, Percy,” says Velveteen, teeth chattering. “Nobody makes you march in the rain. Nobody toots trumpets in your ear.” “Hmph,” says Percy. He hadn’t noticed. Now he does.',
  'Percy goes to the wall with the chalk. He adds: warm straw. Quiet nights. Rain on the roof. Thistles. A friend called {name}. Then Percy stops counting.',
  'Percy offers Velveteen a thistle. Velveteen tries it and makes a very royal face. “More for me,” says Percy, and crunches it. That is very nearly a smile.',
  'Velveteen’s grand stall is cold and echoey and full of mirrors. Percy shoves over. There is room in the straw. Velveteen lies down, with no armour at all.',
  'The rain stops. Two moons rise over Drizzlemoor. Percy does not want a velvet blanket. (He really, truly doesn’t.) Goodnight, Velveteen. Goodnight, Percy. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Percy Dunwiddle. Percy is a donkey at Drizzlemoor Castle. Every day he carries turnips up the hill and back down again. One of his ears points left and one points nowhere. It is fine.',
  'This is Lord Velveteen Prancewell, the royal horse. He has a velvet blanket, a brush with a silver handle and oats with honey drizzled on top. Percy does not want a velvet blanket. (He does.)',
  'Percy keeps score in chalk on the stable wall. Velveteen: forty-seven nice things. Percy: one nice thing, and that was a sunny Tuesday. Percy looks at the wall quite a lot.',
  'At supper time {name}, the stable helper, brings Percy a bucket of thistles. “Thistles,” says Percy. “Again.” He eats them. They are delicious. This is extremely annoying.',
  'Percy carries Velveteen’s royal picnic: little cakes, honey oats, golden carrots. He does not eat one, not even a crumb. By the road he munches a prickly thistle instead. “Better anyway,” he says. Nobody hears.',
  'Percy tries being grand. He wears a curtain for a blanket. He brushes his mane with a mop. It goes exactly the way you think it goes. Velveteen: forty-eight. It is fine.',
  'TOOT-TOOT! The Grand Twilight Parade! Velveteen must wear shiny armour, very heavy and very squeaky, with a tall feather on top and ribbons absolutely everywhere. He stands very, very still.',
  'Then it rains. Velveteen marches round the castle forty times. Trumpets toot right in his ear. Confetti sticks to his nose. His tall feather droops. Clank. Drip. Clank. Drip.',
  'Percy is in his stable. There is warm straw and a bucket of thistles, and rain drums softly on the roof above him. Percy does not look at his tally. (He looks.)',
  'Very late, Velveteen comes clanking back. Dripping. Squeaking. Limping a little. Shivering a lot. His feather is as flat as a pancake. Percy watches from his straw. Percy says nothing.',
  'Then {name} unbuckles the heavy armour, piece by piece, and gently pulls a pebble from Velveteen’s hoof. Percy holds the towel. Nobody asked Percy to hold the towel. He just did.',
  '“You are lucky, Percy,” says Velveteen, teeth chattering. “Nobody makes you march in the rain. Nobody toots trumpets in your ear.” “Hmph,” says Percy. He hadn’t noticed. Now he does.',
  'Percy goes to the wall with the chalk. He adds: warm straw. Quiet nights. Rain on the roof. Delicious, annoying thistles. A friend called {name}. Then Percy stops counting altogether.',
  'Percy offers Velveteen a thistle. Velveteen tries it, very politely, and makes a very royal face. “More for me,” says Percy, and crunches it. That is very nearly a smile.',
  'Velveteen’s grand stall is cold and echoey and full of mirrors. Percy shoves over. There is room in the straw for two. Velveteen lies down, with no armour and no ribbons at all.',
  'The rain stops. Two moons rise over Drizzlemoor. Percy does not want a velvet blanket. (He really, truly doesn’t.) Goodnight, Velveteen. Goodnight, Percy. Goodnight, sleepy {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Percy Dunwiddle. Percy is a donkey at Drizzlemoor Castle. Every day he carries turnips up the hill, and every evening he carries them back down again. One of his ears points left and the other points nowhere in particular. It is fine.',
  'This is Lord Velveteen Prancewell, the royal horse. He has a velvet blanket, a brush with a silver handle and oats with honey drizzled on top. Percy does not want a velvet blanket. Percy does not want honey oats. (He does.)',
  'Percy keeps score in chalk on the stable wall. Velveteen: forty-seven nice things. Percy: one nice thing, and that was a sunny Tuesday in spring. Percy looks at the wall quite a lot. More than is good for him.',
  'At supper time {name}, the stable helper, brings Percy a bucket of thistles. “Thistles,” says Percy. “Again.” He eats them. They are crunchy and delicious. This is extremely annoying.',
  'Percy carries Velveteen’s royal picnic: little iced cakes, honey oats, golden carrots. He does not eat one, not even a crumb. By the road he munches a prickly thistle instead. “Better anyway,” he says. Nobody hears.',
  'Percy tries being grand. He wears a curtain for a velvet blanket. He brushes his mane with a mop. It goes exactly the way you think it goes. The tally now says Velveteen: forty-eight. It is fine.',
  'TOOT-TOOT! The Grand Twilight Parade! Velveteen must wear shiny armour, very heavy and very squeaky, with a tall feather on top and ribbons absolutely everywhere. He stands very, very still while they buckle it on.',
  'Then it rains. Velveteen marches round the castle forty times. Trumpets toot right in his ear. Wet confetti sticks to his nose. His tall feather droops, then flops. Clank. Drip. Clank. Drip.',
  'Percy is in his stable. There is warm straw and a bucket of thistles, and the rain drums softly on the roof above him. Percy does not look at his tally on the wall. (He looks.)',
  'Very late, Velveteen comes clanking back. Dripping. Squeaking. Limping a little. Shivering a lot. His feather is as flat as a pancake and his ribbons are soup. Percy watches from his straw. Percy says nothing.',
  'Then {name} unbuckles the heavy armour, piece by piece, and gently pulls a pebble out of Velveteen’s hoof. Percy holds the towel. Nobody asked Percy to hold the towel. He just did.',
  '“You are lucky, Percy,” says Velveteen, teeth chattering. “Nobody makes you march in the rain. Nobody toots trumpets in your ear.” “Hmph,” says Percy. He had not noticed that before. He notices now.',
  'Percy goes to the wall with the chalk. He adds: warm straw. Quiet nights. Rain on the roof, not on me. Delicious, annoying thistles. A friend called {name}. Then Percy stops counting altogether.',
  'Percy offers Velveteen a thistle. Velveteen tries it, very politely, and makes a very royal face. “More for me,” says Percy, and crunches it slowly. That is very nearly a smile. Do not tell anyone.',
  'Velveteen’s grand stall is cold and echoey and full of mirrors. Percy shoves over. There is room in the straw for two. Velveteen lies down beside him, with no armour and no ribbons at all.',
  'The rain stops. Two moons rise over Drizzlemoor. Percy does not want a velvet blanket. (He really, truly doesn’t.) Goodnight, Velveteen. Goodnight, Percy. And goodnight, sleepy {name}, warm and dry and just right.',
];

export default {
  id: 'percy-dunwiddle-does-not-want-a-velvet-blanket',
  title: 'Percy Dunwiddle Does Not Want a Velvet Blanket (He Does)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'slow-down'],
  source: {
    tale: 'The Ass and the Charger',
    origin: 'Aesop’s Fables (Townsend no. 288)',
  },
  blurb:
    'Percy the donkey keeps score in chalk: the royal horse has forty-seven nice things and Percy has one. Then comes the Grand Twilight Parade, in the rain, in heavy armour. A dry, deadpan bedtime story about a grump, a bucket of thistles and {name} holding the towel.',
  lesson:
    'Don’t wish for someone else’s life. You only see their shiny side, and yours has good things too.',
  artStyle:
    'Quiet, deadpan ink-and-wash with a limited palette, flat calm compositions, lots of empty space and small, dry details for the reader to find, like a picture where nobody is moving but something is definitely happening. Palette: stable brown, straw gold, rain grey-blue, castle slate and one pop of royal velvet crimson. Drizzlemoor Castle is a tall, grey, many-towered castle on a hill under a dark blue sky with two moons; the stable has a sloping roof, a lantern, a chalk tally on the wall that changes on every page, and two stalls: Percy’s low, cosy one full of straw, and Velveteen’s grand, cold one with mirrors and a gold nameplate. Percy Dunwiddle is a small, shaggy grey donkey with a pale muzzle, half-closed unimpressed eyes, one ear pointing left and one flopping nowhere in particular, and a stick of white chalk often held in his teeth; he never smiles until the very end, and even then only slightly. Lord Velveteen Prancewell is a tall, glossy chestnut horse with a long white blaze, a braided mane, a crimson velvet blanket with gold tassels, and, at the parade, heavy silver armour with a very tall white feather on top and ribbons everywhere; by night the feather hangs flat and the ribbons are soggy. The child wears a stable helper’s apron and carries a bucket of purple thistles. The pictures often contradict the words: when Percy says it is fine, it clearly is not.',
  scenes: [
    'Percy the shaggy grey donkey trudging up the castle hill under a big sack of turnips, mismatched ears, completely expressionless; the grey castle and two moons above.',
    'Lord Velveteen in his crimson velvet blanket being brushed with a silver-handled brush, a bowl of honey oats beside him; Percy staring at the blanket from the next stall.',
    'Percy at the stable wall with chalk in his teeth: a long tally of forty-seven marks under Velveteen, one lonely mark under Percy with a little sun drawn next to it.',
    'The child in a stable apron holding out a bucket of purple thistles; Percy chewing with a flat face, tiny crunch marks, one eyebrow slightly raised.',
    'Percy carrying a huge picnic hamper overflowing with iced cakes and golden carrots, munching a single roadside thistle; a tiny speech bubble no one notices.',
    'Percy wearing a window curtain as a blanket and brushing his mane with a mop, tangled up and fallen over; the tally behind him now reads forty-eight.',
    'Trumpeters on the castle wall; Velveteen standing very still while helpers buckle on heavy silver armour with a very tall white feather and ribbons everywhere.',
    'The parade in the rain: Velveteen marching around the castle, trumpets at his ear, wet confetti on his nose, feather drooping, a long line of soggy umbrellas watching.',
    'Percy in warm golden straw with a bucket of thistles, lantern glowing, rain drawn as soft lines on the roof; his eyes sliding sideways toward the tally.',
    'Late at night: Velveteen clanking through the stable door, dripping, feather flat as a pancake, ribbons soggy, shivering; Percy watching from his straw.',
    'The child unbuckling the armour and gently pulling a pebble from Velveteen’s hoof; Percy holding a towel in his teeth, looking the other way.',
    'Velveteen wrapped in a towel, teeth chattering; Percy, flat-faced, with one ear turning slightly toward him.',
    'Percy at the chalk wall adding new marks under his own name, little drawings of straw, a roof with rain on it, a thistle and the child; the chalk lying down.',
    'Percy offering a thistle; Velveteen chewing it with a very royal face of disgust; Percy crunching, the corner of his mouth lifting just slightly.',
    'Velveteen’s grand, cold, mirrored stall standing empty; Velveteen lying in Percy’s straw beside him, no armour, no ribbons.',
    'The rain stopped; two moons over Drizzlemoor; Percy and Velveteen asleep in the straw, the crimson blanket unused on its hook, and the child asleep on a hay bale by the lantern.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'How should {name} help Velveteen get ready for the parade: polish the armour, or tie on one more ribbon?',
      options: [
        {
          icon: '✨',
          label: 'Polish the armour',
          line: '{name} polishes the armour. Shine. Squeak.',
        },
        {
          icon: '🎀',
          label: 'One more ribbon',
          line: '{name} ties on one more ribbon. Velveteen sighs.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Velveteen is soaking wet. What should {name} fetch: a big fluffy towel, or Percy’s old scratchy blanket?',
      options: [
        {
          icon: '🛁',
          label: 'Fluffy towel',
          line: '{name} fetches the biggest, fluffiest towel.',
        },
        {
          icon: '🧺',
          label: 'Scratchy blanket',
          line: '{name} fetches Percy’s old scratchy blanket.',
        },
      ],
    },
  ],
} satisfies StarterStory;
