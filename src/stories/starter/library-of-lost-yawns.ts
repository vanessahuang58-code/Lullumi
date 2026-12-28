import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'It’s bedtime, but {name} can’t yawn. {name} opens wide and tries and tries, but nothing comes out. “Uh-oh,” whispers Teddy. “I think your yawn got lost.”',
  'Tap, tap! A little paper moth flutters at the window. “Lost yawns all go to the same place,” it whispers. “Follow me, up to the clouds!”',
  'High in the clouds is a library full of glass jars. Inside each jar floats a yawn: big lion yawns, tiny kitten yawns, and one grandpa yawn that goes on and on.',
  'The librarian is Mrs. Hush, a very old owl with round glasses. “Shhh,” she says before every word. “Shhh. Lost yawn? Shhh. Look on the shelves.”',
  '{name} and Teddy peek into the jars. A hippo yawn smells like grass. A baby yawn squeaks. A dragon yawn puffs a tiny smoke ring. None of them belong to {name}.',
  'Then Teddy points to the very top shelf. There is a jar with {name}’s name on it! Inside, a small yawn is curled up fast asleep. It got tired of waiting!',
  '{name} opens the jar very gently. The yawn floats out, stretches, and wiggles right back in. Then {name} gives the biggest yawn ever. Mrs. Hush yawns too, and all the jars yawn along.',
  'The paper moth carries {name} and Teddy home to bed. {name} yawns once more, slow and cozy, and snuggles Teddy close. Shhh. Goodnight.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'It’s bedtime, but something is wrong: {name} can’t yawn. {name} opens wide, stretches and tries again, but not even a tiny yawn comes out. “Uh-oh,” whispers Teddy from the pillow. “I think your yawn has gone missing.”',
  'Tap, tap, tap! A little moth made of folded paper flutters at the window. “Lost yawns always float to the same place,” it whispers. “I can show you the way, up past the chimneys and into the clouds.”',
  'High in the clouds stands a quiet library with shelves that go up forever. Instead of books, the shelves hold glass jars, and inside each jar floats a yawn: huge lion yawns, teeny kitten yawns, and one grandpa yawn that never seems to end.',
  'The librarian is Mrs. Hush, a very old owl with round glasses on the tip of her beak. “Shhh,” she says before every single word. “Shhh. A lost yawn? Shhh. Look along the shelves, and please, shhh, don’t rattle the jars.”',
  '{name} and Teddy tiptoe along the shelves, peeking into jar after jar. A hippo yawn smells like river grass. A baby yawn makes a tiny squeak. A dragon yawn puffs out a smoke ring shaped like a heart. But none of them belong to {name}.',
  'Then Teddy points to the very top shelf. There sits a little jar with {name}’s name on the label! Inside, a small yawn is curled up like a sleepy cloud, fast asleep. It waited so long that it got tired all by itself!',
  '{name} climbs the ladder and opens the lid very gently. The yawn floats out, stretches, and wiggles home. Then {name} gives the biggest, slowest yawn ever. Mrs. Hush yawns too, and one by one, every jar in the library yawns along.',
  'The paper moth carries {name} and Teddy home through the soft, dark sky. In bed, {name} yawns once more, slow and cozy, and holds Teddy close. Somewhere above the clouds, Mrs. Hush whispers, “Shhh. Goodnight.”',
];

export default {
  id: 'library-of-lost-yawns',
  title: 'The Library of Lost Yawns',
  mood: 'bedtime',
  blurb:
    'Bedtime, and no yawn will come out. A paper moth leads the way to a library in the clouds, where an owl librarian keeps every yawn ever lost in jars.',
  lesson: 'When it’s time to rest, slowing down helps sleep find you.',
  artStyle:
    'Hushed, dreamy watercolor picture-book art with soft bleeding edges and fine pencil lines: misty lilac, dusty rose and moonlit blue clouds, tall curving bookshelves made of cloud and old wood, softly glowing glass jars each holding a little swirl of colored mist, warm lantern light, a wise round owl in tiny round glasses, a well-loved brown teddy bear, a folded-paper moth. Quiet, cozy and magical, low contrast, nothing bright.',
  scenes: [
    'A dim, cozy bedroom: the child sits up in bed with mouth open wide, trying to yawn; a well-loved brown teddy bear on the pillow looks up, worried; a soft night-light glows.',
    'A small moth made of folded paper flutters at the window, glowing faintly; behind it, a winding staircase of soft pillows leads up into lilac clouds; the child and teddy watch.',
    'A grand, quiet library inside the clouds: curving shelves that rise out of sight, lined with glass jars, each holding a floating swirl of yawn in a different soft color; one long wispy yawn trails out of a jar labeled Grandpa.',
    'Mrs. Hush, a very old round owl with tiny round glasses on the tip of her beak, sits at a carved desk with a finger feather to her beak; the child and teddy stand in front of her.',
    'The child and teddy peek into glowing jars: one holds a big green hippo yawn, one a tiny pink baby yawn, one a warm orange dragon yawn puffing a heart-shaped smoke ring.',
    'Teddy points up to the very top shelf, where a small jar with the child’s name on its label holds a tiny curled-up yawn, asleep like a little cloud.',
    'The child on a rolling ladder opens the jar; the little yawn floats out; the child yawns hugely; Mrs. Hush and all the glowing jars yawn along.',
    'The paper moth flies the child and teddy home across a soft dark sky; below, the child is asleep in bed, hugging teddy, with a peaceful smile.',
  ],
  text: {
    '2-3': {
      simple: [
        '{name} can’t yawn!',
        'A paper moth! Come on!',
        'A library of yawns!',
        'Shhh, says the owl.',
        'Big yawn. Tiny yawn.',
        'There is {name}’s yawn!',
        'Yaaawn! Everybody yawns.',
        'Goodnight, {name}. Goodnight, Teddy.',
      ],
      harder: [
        'It is bedtime, but {name} can’t yawn!',
        'A paper moth taps on the window. “Follow me!”',
        'Up in the clouds is a library full of yawns.',
        'An old owl says, “Shhh! Look on the shelves.”',
        'A hippo yawn, a baby yawn, a dragon yawn!',
        'Teddy finds a jar. It says {name} on it!',
        '{name} opens the jar. Yaaawn! Everyone yawns.',
        '{name} and Teddy fly home to bed. Goodnight!',
      ],
      challenging: [
        'It is bedtime, but {name} can’t yawn. “Your yawn is lost,” says Teddy.',
        'A paper moth taps on the window. “Lost yawns go up to the clouds!”',
        'Up in the clouds is a library. Every jar has a yawn inside!',
        'The librarian is an old owl. “Shhh,” she says. “Look on the shelves.”',
        'A big hippo yawn. A tiny baby yawn. A dragon yawn that puffs smoke!',
        'Teddy finds a jar with {name}’s name on it. The yawn is asleep inside!',
        '{name} opens the jar. Yaaawn! The owl yawns. All the jars yawn too.',
        'The moth flies {name} and Teddy home. One more yawn. Goodnight, {name}.',
      ],
    },
    '4-5': {
      simple: [
        'It’s bedtime, but {name} can’t yawn! {name} opens wide, but nothing comes out. “I think your yawn got lost,” whispers Teddy.',
        'A little paper moth taps on the window. “Lost yawns go up to the clouds,” it says. “Follow me!”',
        'Up in the clouds is a library full of glass jars. Inside every jar floats a yawn!',
        'The librarian is an old owl called Mrs. Hush. “Shhh,” she says. “Look on the shelves.”',
        '{name} and Teddy find a big hippo yawn, a tiny baby yawn and a smoky dragon yawn. But not {name}’s.',
        'Teddy points to the top shelf. There is a jar with {name}’s name on it! Inside, {name}’s yawn is fast asleep.',
        '{name} opens the jar gently, and out comes the yawn. Yaaawn! When one person yawns, everyone yawns. Mrs. Hush yawns, and so do all the jars!',
        'Now {name} is sleepy at last. The moth carries {name} and Teddy home to bed. One more cozy yawn. Shhh. Goodnight.',
      ],
      harder: [
        'It’s bedtime, but {name} can’t yawn. {name} opens wide and tries, but nothing comes out! “Your yawn got lost,” whispers Teddy.',
        'Tap, tap! A little paper moth flutters at the window. “Lost yawns all go up to the clouds,” it whispers. “Follow me!”',
        'High in the clouds is a library full of glass jars. Inside each jar floats a yawn: big ones, tiny ones, long ones.',
        'The librarian is Mrs. Hush, a very old owl with round glasses. “Shhh,” she says. “Lost yawn? Look on the shelves.”',
        '{name} and Teddy peek into the jars. A hippo yawn, a squeaky baby yawn, a dragon yawn with a smoke ring. None are {name}’s.',
        'Then Teddy points to the top shelf. A jar has {name}’s name on it! Inside, a small yawn is curled up, fast asleep.',
        '{name} opens the jar gently. Out floats the yawn, and {name} gives a giant yawn. Mrs. Hush yawns, and all the jars yawn too!',
        'The paper moth carries {name} and Teddy home. {name} yawns once more, slow and cozy, and hugs Teddy tight. Shhh. Goodnight.',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: [
        'It’s bedtime, but something is very wrong: {name} can’t yawn. {name} opens wide, stretches both arms and tries again and again, but not even a teeny yawn comes out. “Uh-oh,” whispers Teddy from the pillow. “I think your yawn has gone missing.”',
        'Tap, tap, tap! A little moth made of folded paper flutters at the window, glowing faintly like a night-light. “Lost yawns always float to the same place,” it whispers. “I can show you the way, up past the chimneys and into the clouds.”',
        'High in the clouds stands a quiet library with shelves that curve up forever. Instead of books, the shelves hold glass jars, and inside each jar floats a yawn: huge lion yawns, teeny kitten yawns, and one grandpa yawn so long that it trails right out of its jar.',
        'The librarian is Mrs. Hush, a very old owl with round glasses balanced on the tip of her beak. “Shhh,” she says before every single word. “Shhh. A lost yawn? Shhh. Look along the shelves, and please, shhh, don’t rattle the jars. They’re resting.”',
        '{name} and Teddy tiptoe along the shelves, peeking into jar after glowing jar. A hippo yawn smells like river grass. A baby yawn makes a tiny squeak. A dragon yawn puffs out a smoke ring shaped like a heart. But none of them belong to {name}.',
        'Then Teddy points to the very top shelf. There sits a little jar with {name}’s name written neatly on the label! Inside, a small yawn is curled up like a sleepy cloud, fast asleep. It waited so long to be found that it got tired all by itself!',
        '{name} climbs the rolling ladder and opens the lid very, very gently. The yawn floats out, stretches, and wiggles home. Then {name} gives the biggest, slowest yawn ever. Mrs. Hush yawns too, and one by one, every jar in the library yawns along.',
        'The paper moth carries {name} and Teddy home through the soft, dark sky. In bed, {name} yawns once more, slow and cozy, and holds Teddy close. Somewhere far above the clouds, Mrs. Hush turns down her lantern and whispers, “Shhh. Goodnight.”',
      ],
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: [
        'It’s bedtime, but something is very wrong: {name} can’t yawn. {name} opens wide, stretches both arms and tries again and again, but not even the smallest yawn appears. “Uh-oh,” whispers Teddy from the pillow. “I think your yawn has wandered off.”',
        'Tap, tap, tap! A little moth made of folded paper flutters at the window, glowing faintly like a night-light. “Lost yawns always drift to the same place,” it whispers. “I can show you the way, up past the chimneys and into the clouds.”',
        'High in the clouds stands a hushed library with shelves that curve upward forever. Instead of books, the shelves hold glass jars, and inside each jar floats a yawn: enormous lion yawns, teeny kitten yawns, and one grandpa yawn so long it trails out of its jar.',
        'The librarian is Mrs. Hush, an ancient owl with round glasses balanced on the tip of her beak. “Shhh,” she says before every single word. “Shhh. A lost yawn? Shhh. Search the shelves, and please, shhh, don’t rattle the jars. They’re resting.”',
        '{name} and Teddy tiptoe along the shelves, peering into jar after glowing jar. A hippo yawn smells of river grass. A baby yawn lets out a tiny squeak. A dragon yawn puffs a smoke ring shaped like a heart. Not one of them belongs to {name}.',
        'Then Teddy points to the very top shelf. There sits a little jar with {name}’s name written neatly on the label! Inside, a small yawn is curled up like a sleepy cloud. It waited so long to be found that it fell asleep all by itself.',
        '{name} climbs the rolling ladder and lifts the lid very, very gently. The yawn floats out, stretches, and wiggles home. Then {name} gives the biggest, slowest yawn in history. Mrs. Hush yawns too, and one by one, every jar in the library joins in.',
        'The paper moth carries {name} and Teddy home through the soft, dark sky. In bed, {name} yawns once more, slow and cozy, and holds Teddy close. Somewhere far above the clouds, Mrs. Hush turns down her lantern and whispers, “Shhh. Goodnight.”',
      ],
      challenging: [
        'It’s bedtime, but something is very wrong: {name} can’t yawn. {name} opens wide, stretches both arms above the pillow and tries again and again, but not even the smallest, wispiest yawn appears. “Uh-oh,” whispers Teddy from the pillow. “I think your yawn has wandered off somewhere.”',
        'Tap, tap, tap! A little moth made of folded paper flutters at the window, glowing faintly like a night-light. “Lost yawns always drift to the same place,” it whispers in a crinkly voice. “I can show you the way, up past the chimneys, beyond the treetops and into the clouds.”',
        'High in the clouds stands a hushed library with shelves that curve upward until they disappear. Instead of books, the shelves hold glass jars, and inside each jar floats a yawn: enormous lion yawns, teeny kitten yawns, and one grandpa yawn so long that it trails out of its jar and across the floor.',
        'The librarian is Mrs. Hush, an ancient owl with round glasses balanced on the very tip of her beak. “Shhh,” she says before every single word. “Shhh. A lost yawn? Shhh. Search the shelves, and please, shhh, don’t rattle the jars. They’re resting, and a startled yawn is very hard to catch.”',
        '{name} and Teddy tiptoe along the shelves, peering into jar after glowing jar. A hippo yawn smells of river grass. A baby yawn lets out a tiny squeak. A dragon yawn puffs a smoke ring shaped like a heart, then looks embarrassed about it. Not one of them belongs to {name}.',
        'Then Teddy points to the very top shelf. There sits a little jar with {name}’s name written neatly on the label! Inside, a small yawn is curled up like a sleepy cloud, rising and falling with each breath. It waited so long to be found that it fell asleep all by itself.',
        '{name} climbs the rolling ladder and lifts the lid very, very gently. The yawn floats out, stretches, and wiggles home where it belongs. Then {name} gives the biggest, slowest yawn in all of history. Mrs. Hush yawns too, and one by one, every jar in the library joins in, like a choir of sleepy whispers.',
        'The paper moth carries {name} and Teddy home through the soft, dark sky, past the drowsy stars. In bed, {name} yawns once more, slow and cozy, and holds Teddy close. Somewhere far above the clouds, Mrs. Hush turns down her lantern, straightens one last jar and whispers, “Shhh. Goodnight.”',
      ],
    },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'How should {name} go up to the clouds: riding the paper moth, or climbing pillow stairs?',
      options: [
        {
          icon: '🦋',
          label: 'Ride the moth',
          line: '{name} and Teddy hold on to the paper moth, which flutters softly upward.',
        },
        {
          icon: '🪜',
          label: 'Climb pillow stairs',
          line: '{name} and Teddy climb a staircase of pillows, one squishy step at a time.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} wake the sleeping yawn: with a gentle tap, or a soft little song?',
      options: [
        {
          icon: '👆',
          label: 'A gentle tap',
          line: '{name} taps the jar, tap, tap, as gently as a raindrop.',
        },
        {
          icon: '🎶',
          label: 'A soft song',
          line: '{name} hums a soft little song, and the sleepy yawn begins to stir.',
        },
      ],
    },
  ],
} satisfies StarterStory;
