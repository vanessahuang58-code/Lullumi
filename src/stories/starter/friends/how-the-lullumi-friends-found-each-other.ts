import type { PageTexts, StarterStory } from '../types';

// A cumulative arrival story that counts up: each friend arrives because of
// the friend before, all the way back to one wish.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '{name} wished: “I wish for friends.”',
  'Lumi glows! One!',
  'Luna tumbles down! Two!',
  'Dream hops in! Three!',
  'Cheddar sniffs! Four!',
  'Barnaby yawns! Storm howls! Six!',
  'Nova comes! Seven!',
  'Dot, Dash, Dusk! Ten!',
  'Lulu! Hazel! Twelve!',
  'Mossy, Bramble, Gumdrop, Mochi!',
  'Maple, Pip, Pebble, Liberty!',
  'Rory, Lotti, Ripple, Nori. BOOM: Tiny!',
  'Sparky and Opal too!',
  'How? The wish!',
  '“You did it, {name}!”',
  'Goodnight, friends. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Lantern Meadow was dark and empty. {name} made a wish: “I wish for friends.”',
  'The wish landed on a fox. Lumi’s tail glowed and lit a lantern. One!',
  'The glow made Luna lean down from the sky, and tumble! Two!',
  'Luna’s starlight made a path, and Dream hopped along it. Three!',
  'Dream spilled cheese crumbs. Sniff, sniff! Here came Cheddar. Four!',
  'Cheddar’s squeak woke Barnaby. His yawn made Storm howl and come. Six!',
  'The howl brought Nova down from the rooftops. Seven!',
  'Nova’s tail tickled the moonflowers. Out flew Dot, Dash and Dusk. Ten!',
  'Their glow called Lulu. Hazel heard the fireflies and came. Twelve!',
  'Then came Mossy, Bramble, Gumdrop and Mochi, slowly and quietly. Sixteen!',
  'Then Maple, Pip, Pebble and Liberty, quickly and loudly. Twenty!',
  'Rory’s roar called Lotti, Ripple and Nori. BOOM! That was Tiny. Twenty-five!',
  'Then two rare visitors: Sparky the dragon, PLOMP, and Opal the unicorn.',
  '“How did we all get here?” They traced it back, to the very first wish.',
  'Everyone turned to {name}. “You wished for friends,” said Luna. “Here we are.”',
  'Now they sleep under the lanterns, one big pile of friends. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Long ago, Lantern Meadow was dark and quiet, and nobody lived there at all. One night, {name} came to the meadow and made a wish: “I wish for friends.”',
  'The wish floated up like a dandelion seed and landed on a sleeping fox. Lumi’s tail began to glow, and Lumi lit the very first lantern. And then there was one.',
  'The lantern glowed so warm that a little star pup leaned down from the sky to see, leaned too far, and tumbled down. Hello, Luna! And then there were two.',
  'Luna’s starlight made a silver path all the way to the Jade Moon Garden, and Dream the bunny came hopping along it. And then there were three.',
  'Dream did a happy binky, and moon-cheese crumbs spilled from her pocket. Sniff, sniff: here came Cheddar the mouse. And then there were four.',
  'Cheddar squeaked so loud that Barnaby the bear woke up with an enormous yawn. It echoed to the mountains, and Storm thought it was a howl. She howled back and came running. Five, six!',
  'Storm’s howl rattled the rooftops, and down came Nova the cat to see who was making that racket. She stayed. (She pretended she wasn’t staying.) Seven!',
  'Nova’s tail swished through the moonflowers, and out fluttered Dot, Dash and Dusk, all talking at once. “That’s three of us…” “…not one!” Ten!',
  'The Moonmoths’ glow called Lulu the firefly, who lit up the lanterns. Far away, Hazel the owl heard the tiny hum of firefly wings and came to listen. Twelve!',
  'Hazel heard Mossy the turtle humming on the long way. Mossy brought Bramble, riding on his shell. Bramble’s what-ifs woke Gumdrop and Mochi, who came because it was a quiet sort of party. Sixteen!',
  'Then Maple arrived with a clinking bag. Pip waddled in early, in a bow tie. Pebble zoomed in with ten ideas. And Liberty swooped in to be in charge. Twenty!',
  'Rory’s roar of joy rolled down to the sea, where Lotti, Ripple and Nori popped up to see. Then the ground went BOOM. That was Tiny. Twenty-five!',
  'Then, from the clouds, a little green dragon with a backpack landed with a PLOMP: Sparky! And out of the moonlight stepped Opal the unicorn, flowers opening at every step. Two very rare visitors.',
  'Everyone looked at everyone. “How did we all get here?” asked Lumi. They traced it back: the dinosaur, the roar, the owl, the moths, the howl, the cheese, the star pup, the lantern… and the wish.',
  'Everyone turned to {name}. “It was you,” said Luna. “You wished for friends.” And Lantern Meadow was never dark, or quiet, or empty again.',
  'And every night, they all curl up together under the lanterns, one big, sleepy pile of friends. Count them if you like. Or just say goodnight. Goodnight, friends. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Long, long ago, Lantern Meadow was dark and quiet, and nobody lived there at all. One night, {name} came to the meadow, looked up at the sky and made a wish: “I wish for friends.”',
  'The wish floated up like a dandelion seed, drifted across the sky, and landed on a sleeping fox. Lumi’s tail began to glow, and Lumi lit the very first lantern. And then there was one.',
  'The lantern glowed so warm and golden that a little star pup leaned down from the sky to see it, leaned a bit too far, and tumbled all the way down. Hello, Luna! And then there were two.',
  'Luna’s starlight made a silver path across the hills, all the way to the Jade Moon Garden, and Dream the bunny came hopping along it. And then there were three.',
  'Dream did a happy binky, twisting in the air, and moon-cheese crumbs spilled out of her pocket. Sniff, sniff, sniff: here came Cheddar the mouse. And then there were four.',
  'Cheddar squeaked so loud that Barnaby the bear woke up with an enormous yawn. It echoed all the way to the Howling Peaks, and Storm the wolf pup thought it was a howl. She howled back and came running. Five, six!',
  'Storm’s howl rattled the rooftops of Lantern Town, and down came Nova the cat to see who was making all that racket. She stayed. (She pretended she wasn’t staying.) Seven!',
  'Nova’s tail swished through the moonflowers, and out fluttered Dot, Dash and Dusk, the Moonmoths, all talking at once. “That’s three of us…” “…not one…” “…so count properly!” Ten!',
  'The Moonmoths’ glow called Lulu the firefly, who lit up all the lanterns. Far away in the Whispering Woods, Hazel the owl heard the tiny hum of firefly wings and came to listen. Twelve!',
  'Hazel heard Mossy the turtle humming on the long way. Mossy brought Bramble the hedgehog, riding on his shell. Bramble’s what-ifs woke Gumdrop the koala and Mochi the panda, who came because it was a quiet sort of party. Sixteen!',
  'Then Maple the red panda arrived with a clinking bag. Pip the penguin waddled in early, in a bow tie. Pebble the otter zoomed in with ten ideas. And Liberty the eagle swooped in to be in charge. Twenty!',
  'Rory the lion let out a roar of joy that rolled all the way down to the sea, where Lotti, Ripple and Nori popped up to see. Then the ground went BOOM. BOOM. That was Tiny. Twenty-five!',
  'Then, out of the clouds, a little green dragon with a backpack landed with a PLOMP: Sparky! And out of the moonlight stepped Opal the unicorn, with flowers opening at every step. Two very rare visitors.',
  'Everyone looked at everyone. “How did we all get here?” asked Lumi. So they traced it back: the dinosaur, the roar, the owl, the moths, the howl, the cheese, the star pup, the lantern… and the wish.',
  'Everyone turned to look at {name}. “It was you,” said Luna softly. “You wished for friends.” And from that night on, Lantern Meadow was never dark, or quiet, or empty again.',
  'And every night, they all curl up together under the glowing lanterns, one big, warm, sleepy pile of friends. Count them if you like. Or just say goodnight. Goodnight, friends. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Long, long ago, Lantern Meadow was dark and quiet, and nobody lived there at all, not even a beetle. One night, {name} came to the meadow, looked up at the biggest, brightest star and made a wish: “I wish for friends.”',
  'The wish floated up like a dandelion seed, drifted across the sky, and landed softly on a sleeping fox. Lumi’s tail began to glow, brighter and brighter, and Lumi lit the very first lantern. And then there was one.',
  'The lantern glowed so warm and golden that a little star pup leaned down from the sky to see it, leaned a bit too far, and tumbled all the way down into the grass. Hello, Luna! And then there were two.',
  'Luna’s starlight made a silver path across the hills, all the way to the Jade Moon Garden, and Dream the bunny came hopping along it, curious and kind. And then there were three.',
  'Dream did a happy binky, twisting in the air, and moon-cheese crumbs spilled out of her pocket. Sniff, sniff, sniff: here came Cheddar the mouse, following his nose. And then there were four.',
  'Cheddar squeaked so loud that Barnaby the bear woke up with an enormous yawn. It echoed all the way to the Howling Peaks, and Storm the wolf pup thought it was a howl. She howled back and came running down the mountain. Five, six!',
  'Storm’s howl rattled the rooftops of Lantern Town, and down came Nova the cat to see who on earth was making all that racket. She stayed. (She pretended very hard that she wasn’t staying.) Seven!',
  'Nova’s tail swished through the moonflowers, and out fluttered Dot, Dash and Dusk, the Moonmoths, all talking at once. “That’s three of us…” “…not one…” “…so count properly, please!” Ten!',
  'The Moonmoths’ soft glow called Lulu the firefly, who lit up every lantern in the meadow. Far away in the Whispering Woods, Hazel the owl heard the tiny hum of firefly wings and came to listen. Twelve!',
  'Hazel heard Mossy the turtle humming on the long way. Mossy brought Bramble the hedgehog, riding on his shell and worrying. Bramble’s what-ifs woke Gumdrop the koala and Mochi the panda, who came because it sounded like a quiet sort of party. Sixteen!',
  'Then Maple the red panda arrived with a clinking, clanking bag. Pip the penguin waddled in forty minutes early, in a bow tie. Pebble the otter zoomed in with ten ideas. And Liberty the eagle swooped in to be in charge. Twenty!',
  'Rory the lion let out a roar of joy that rolled all the way down the meadow to the sea, where Lotti the axolotl, Ripple the dolphin and Nori the narwhal popped up to see. Then the ground went BOOM. BOOM. That was Tiny. Twenty-five!',
  'Then, out of the clouds, a little green dragon with a backpack landed with a PLOMP: Sparky! And out of the moonlight stepped Opal the unicorn, with flowers opening at every step. Two very rare visitors, who never stay long, but always come back.',
  'Everyone looked at everyone. “How did we all get here?” asked Lumi. So they traced it back, step by step: the dinosaur, the roar, the owl, the moths, the howl, the cheese, the star pup, the lantern… and, at the very beginning, the wish.',
  'Everyone turned to look at {name}. “It was you,” said Luna softly. “You wished for friends, and here we are.” And from that night on, Lantern Meadow was never dark, or quiet, or empty again.',
  'And every night, they all curl up together under the glowing lanterns, one big, warm, sleepy pile of friends. Count them if you like. Or just say goodnight to every one. Goodnight, friends. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Long, long ago, Lantern Meadow was dark and quiet, and nobody lived there at all, not even a beetle, not even a breeze. One night, {name} came to the meadow, looked up at the biggest, brightest star and made a wish: “I wish for friends.”',
  'The wish floated up like a dandelion seed, drifted across the sky over hills and rivers, and landed softly on a sleeping fox. Lumi’s tail began to glow, brighter and brighter, and Lumi lit the very first lantern. And then there was one.',
  'The lantern glowed so warm and golden that a little star pup leaned down from the sky to get a better look, leaned a bit too far, and tumbled all the way down into the soft grass. Hello, Luna! And then there were two.',
  'Luna’s starlight made a silver path across the hills, all the way to the Jade Moon Garden, and Dream the bunny came hopping along it, curious and kind, ears up. And then there were three.',
  'Dream did a happy binky, twisting high in the air, and moon-cheese crumbs spilled out of her pocket onto the path. Sniff, sniff, sniff: here came Cheddar the mouse, following his nose. And then there were four.',
  'Cheddar squeaked so loud that Barnaby the bear woke up with an enormous yawn. It echoed all the way to the Howling Peaks, and Storm the wolf pup thought it was a howl. She howled back and came running down the mountain to find it. Five, six!',
  'Storm’s howl rattled the rooftops of Lantern Town, and down came Nova the cat to see who on earth was making all that racket at this hour. She stayed. (She pretended very, very hard that she wasn’t staying.) Seven!',
  'Nova’s tail swished through the moonflowers, and out fluttered Dot, Dash and Dusk, the Moonmoths, all talking at once, as usual. “That’s three of us…” “…not one…” “…so please count properly!” Ten!',
  'The Moonmoths’ soft glow called Lulu the firefly, who lit up every lantern in the meadow, one by one. Far away in the Whispering Woods, Hazel the owl heard the tiny hum of firefly wings and came to listen. Twelve!',
  'Hazel heard Mossy the turtle humming on the long way. Mossy brought Bramble the hedgehog, riding on his shell and worrying about everything. Bramble’s what-ifs woke Gumdrop the koala and Mochi the panda, who came because it sounded like a quiet sort of party. Sixteen!',
  'Then Maple the red panda arrived with a clinking, clanking bag, just in case. Pip the penguin waddled in forty minutes early, in a bow tie. Pebble the otter zoomed in with ten ideas. And Liberty the eagle swooped in to be in charge of everyone. Twenty!',
  'Rory the lion let out a roar of pure joy that rolled all the way down the meadow to the sea, where Lotti the axolotl, Ripple the dolphin and Nori the narwhal popped up out of the waves to see. Then the ground went BOOM. BOOM. That was Tiny. Twenty-five!',
  'Then, out of the clouds, a little green dragon with a backpack landed with a PLOMP: Sparky! And out of the moonlight stepped Opal the unicorn, with flowers opening at every step. Two very rare visitors, who never stay for long, but always, always come back.',
  'Everyone looked at everyone. “How did we all get here?” asked Lumi. So they traced it back, step by step: the dinosaur, the roar, the owl, the moths, the howl, the cheese, the star pup, the lantern… and, at the very, very beginning, the wish.',
  'Everyone turned to look at {name}. “It was you,” said Luna softly. “You wished for friends, and here we all are.” And from that night on, Lantern Meadow was never dark, or quiet, or empty, ever again.',
  'And every night, they all curl up together under the glowing lanterns, one big, warm, sleepy pile of friends, tails and wings and paws all tangled up. Count them if you like. Or just say goodnight to every one. Goodnight, friends. Goodnight, {name}.',
];

export default {
  id: 'how-the-lullumi-friends-found-each-other',
  title: 'How the Lullumi Friends Found Each Other',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Long ago, Lantern Meadow was dark and empty, until {name} made a wish. One friend brings the next, and the next, and the count goes up and up, all the way to twenty-five friends and two rare visitors.',
  lesson: 'One small kind wish can bring a whole family of friends together.',
  artStyle:
    'Rich, glowing night picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode), growing fuller page by page: the first page is a dark, empty meadow; each page adds a new lantern and the new friends, with a small hand-lettered running count in the corner (1, 2, 3… 25). The whole Lullumi crew, each in their usual look: Lumi the glowing-tailed fox, Luna the lavender star pup, Dream the white bunny, Cheddar the mouse, Barnaby the bear in a nightcap, Storm the grey wolf pup, Nova the blue-grey cat, the three Moonmoths, Lulu the firefly, Hazel the owl, Mossy the turtle, Bramble the hedgehog, Gumdrop the koala, Mochi the panda, Maple the red panda, Pip the penguin in a bow tie, Pebble the otter, Liberty the eagle, Rory the lion, Lotti the axolotl, Ripple the dolphin, Nori the narwhal, Tiny the long-necked dinosaur, and the rare visitors Sparky the small green dragon with a backpack and Opal the white unicorn with a sunrise mane.',
  scenes: [
    'The child alone in a dark, empty meadow, wishing on a bright star.',
    'The wish landing on a sleeping fox; the first lantern lit.',
    'Luna tumbling down from the sky.',
    'A silver path; Dream hopping along it.',
    'Dream’s binky; Cheddar sniffing cheese crumbs.',
    'Barnaby yawning; Storm howling back from the peaks.',
    'Nova arriving from the rooftops, pretending not to stay.',
    'Three Moonmoths fluttering out of the moonflowers.',
    'Lulu lighting lanterns; Hazel arriving to listen.',
    'Mossy with Bramble on his shell; Gumdrop and Mochi arriving.',
    'Maple, Pip, Pebble and Liberty arriving all at once.',
    'Rory roaring; Lotti, Ripple and Nori waving from the sea; Tiny’s giant foot.',
    'Sparky landing with a PLOMP; Opal stepping out of the moonlight.',
    'A chain of pictures tracing back to the wish.',
    'All the friends turning to the child.',
    'Everyone asleep in one big pile under the lanterns.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'How should {name} send the wish: whisper it to the star, or blow it like a dandelion?',
      options: [
        {
          icon: '⭐',
          label: 'Whisper it',
          line: '{name} whispered the wish up to the brightest star.',
        },
        {
          icon: '🌬️',
          label: 'Blow it',
          line: '{name} took a big breath and blew the wish into the sky like a dandelion.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'So many friends! How should {name} welcome everyone: a lantern parade, or one giant group hug?',
      options: [
        {
          icon: '🏮',
          label: 'A lantern parade',
          line: '{name} led a lantern parade all the way around the meadow.',
        },
        {
          icon: '🤗',
          label: 'A giant group hug',
          line: '{name} opened both arms, and everyone piled into one giant hug.',
        },
      ],
    },
  ],
} satisfies StarterStory;
