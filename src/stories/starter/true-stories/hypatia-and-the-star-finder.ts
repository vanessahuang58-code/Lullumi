import type { PageTexts, StarterStory } from '../types';

// A true story told by Hypa the dolphin, who blurts out answers and is learning
// to wait: how Hypatia of Alexandria grew up asking why and became a teacher of
// math, stars and big ideas. Hypa never gets a pronoun. The first and last pages
// are the namesake star notes.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A star! Hypa is named after a teacher!',
  'Hi, {name}! I’m Hypa. Splash!',
  'Long ago, a girl named Hypatia.',
  'Her papa loved numbers.',
  'Why stars? Why shapes?',
  'She grew up. A teacher!',
  'Students came on ships.',
  'Shapes! Numbers! Stars!',
  'A star-finder! Shiny!',
  'A letter for Hypatia!',
  'Her name is on the moon!',
  'A star for you! A star-finder necklace!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Fun star! Hypa the dolphin is named after a real teacher. Let’s find out who!',
  'Hi, {name}! I’m Hypa. I shout answers fast. I’m learning to wait.',
  'Long ago in Egypt, by the sea, lived a girl named Hypatia.',
  'Her papa, Theon, taught math. He taught Hypatia too.',
  'Hypatia asked why about numbers, shapes and stars.',
  'Hypatia grew up and became a teacher, just like her papa.',
  'Students came from far away to learn with her.',
  'She taught them about numbers, shapes and the stars.',
  'People say Hypatia knew all about star-finders, called astrolabes.',
  'A student named Synesius went home and wrote her letters.',
  'People still remember Hypatia. A spot on the moon has her name!',
  'Now you know! Hypa earns a star-finder necklace!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Fun star! Did you know? Hypa the dolphin was named after a real teacher named Hypatia. Let’s find out why!',
  'Hi, {name}! I’m Hypa. That’s short for Hypatia. When I know an answer, I shout it out! I’m learning to wait my turn.',
  'More than sixteen hundred years ago, a girl named Hypatia was born in Alexandria, a city in Egypt with a giant lighthouse by the sea.',
  'Hypatia’s papa, Theon, was a math teacher who studied the stars. He taught Hypatia everything he knew.',
  'Hypatia wanted to know why. How do numbers work? How do shapes fit together? How do the stars move? I know! I know! Oops. Waiting.',
  'Hypatia grew up and became a teacher too. She wore a plain cloak and explained big ideas to people who wanted to learn.',
  'Soon students sailed to Alexandria from far away, just to learn with Hypatia.',
  'She taught them math and the stars. She taught them to think carefully about big questions. Careful thinking takes time!',
  'People say Hypatia knew all about star-finders. A star-finder is a flat metal tool called an astrolabe. It can find a star or tell the time!',
  'One student, Synesius, sailed home and wrote Hypatia letters. He had a star-finder made as a gift. Synesius wrote to his teacher for help with instruments.',
  'People still remember Hypatia, one of the first women in math we know about. A crater on the moon has her name!',
  'Now you know why I’m called Hypa! Hypatia loved to wonder why. You earned me an astrolabe necklace, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Fun star! Did you know? Hypa the dolphin was named after a real teacher named Hypatia, who loved math and the stars. Turn the page to find out why Hypatia was so amazing!',
  'Hi, {name}! I’m Hypa. That’s short for Hypatia. When I know an answer, it pops out of me like a bubble: “I know! I know!” I’m learning to wait my turn. This true story helps.',
  'More than sixteen hundred years ago, a girl named Hypatia was born in Alexandria, a busy city in Egypt. By the sea stood a giant lighthouse, one of the wonders of the world.',
  'Hypatia’s papa, Theon, was a math teacher who studied the stars. He wrote books about shapes and numbers, and he taught his daughter everything he knew.',
  'Hypatia wanted to know why. How do numbers work? How do shapes fit together? How do the stars move across the sky? I know! I know! Oops. Fins still. Waiting.',
  'Hypatia grew up and became a teacher too. Not many women were teachers then. She wore a plain scholar’s cloak and explained big ideas to people who wanted to learn.',
  'The news spread across the sea. Soon students sailed to Alexandria from faraway cities, past the great lighthouse, just to learn with Hypatia.',
  'She taught them math and the stars. She also taught philosophy, which means thinking carefully about big questions. Careful thinking takes time. That’s the part I’m practicing!',
  'People say Hypatia knew all about star-finders. A star-finder is a flat metal tool called an astrolabe. It measures how high a star is in the sky. Then you can find stars and even tell the time!',
  'One student, Synesius, sailed home and wrote Hypatia letters for years. He had a silver star-finder made as a gift for a friend. Synesius also wrote to his teacher for help with instruments.',
  'People still remember Hypatia today. She is one of the first women in math that we know about. A crater on the moon is named Hypatia. Look up tonight and wave!',
  'Now you know why I’m called Hypa! Hypatia never stopped asking why. I waited for the whole story, {name}, and waiting was worth it. You earned me an astrolabe necklace!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Fun star! Did you know? Hypa the dolphin was named after a real teacher named Hypatia, who lived in Egypt long ago and loved math, the stars and big ideas. Turn the page to find out why people still remember Hypatia!',
  'Hi, {name}! I’m Hypa. That’s short for Hypatia. When I know an answer, it pops out of me like a bubble: “I know! I know!” Sometimes I pop right in the middle of someone else’s sentence. I’m learning to wait my turn, and this true story helps me.',
  'More than sixteen hundred years ago, a girl named Hypatia was born in Alexandria, a busy city in Egypt. By the sea stood a giant lighthouse, one of the wonders of the world. The city had also been famous for hundreds of years for its great library of scrolls.',
  'Hypatia’s papa, Theon, was a math teacher who studied the stars. He wrote books about shapes and numbers, and he taught his daughter everything he knew. Soon she was helping him with his books!',
  'Hypatia wanted to know why. How do numbers work? How do shapes fit together? How do the sun, the moon and the stars move across the sky? I know! I know! Oops. Fins still. Waiting. A good why deserves a slow, careful answer.',
  'Hypatia grew up and became a teacher too. Not many women were teachers then, but that did not stop her. She wore a plain scholar’s cloak and explained big ideas to people who wanted to learn.',
  'The news spread across the sea. Soon students sailed to Alexandria from faraway cities, past the great lighthouse, just to learn with Hypatia. Some of them became her friends for the rest of their lives.',
  'She taught them math and the stars. She studied curvy shapes you get by slicing a cone, like circles and ovals. She also taught philosophy, which means thinking carefully about big questions. Careful thinking takes time. That’s the part I’m practicing!',
  'People say Hypatia knew all about star-finders. A star-finder is a flat metal tool called an astrolabe. It measures how high a star is in the sky. Try it, {name}: point one arm at where the sky meets the ground, and one arm at a star. The gap between your arms is what an astrolabe measures!',
  'One student, Synesius, sailed home and wrote Hypatia letters for years. He had a silver star-finder made as a gift for a friend. Synesius also wrote to his teacher for help with instruments: in one letter, he asked her to have a measuring tool made for him.',
  'People still remember Hypatia today. Her own books are lost, but her students’ letters tell us about her. She is one of the first women in math that we know about. A crater on the moon is named Hypatia. Look up tonight and wave!',
  'Now you know why I’m called Hypa! Hypatia never stopped asking why, and she helped other people ask why too. I waited for the whole story, {name}, and waiting was worth it. And look: you earned me an astrolabe necklace!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Fun star! Did you know? Hypa the dolphin was named after a real teacher named Hypatia, who lived in Egypt long ago and loved math, the stars and big ideas. Students crossed the sea just to sit in Hypatia’s lessons. Turn the page to find out why people still remember Hypatia, more than sixteen hundred years later!',
  'Hi, {name}! I’m Hypa. That’s short for Hypatia. When I know an answer, it pops out of me like a bubble: “I know! I know!” Sometimes I pop right in the middle of someone else’s sentence, and then nobody gets to finish. I’m learning to wait my turn. This true story helps me, because it is about Hypatia, who took plenty of time with every question.',
  'More than sixteen hundred years ago, a girl named Hypatia was born in Alexandria, a busy city in Egypt, where ships came and went all day. By the sea stood a giant lighthouse, one of the wonders of the world, with a fire at the top to guide sailors home at night. The city had also been famous for hundreds of years for its great library of scrolls.',
  'Hypatia’s papa, Theon, was a math teacher who studied the stars. He wrote books about shapes and numbers, and he taught his daughter everything he knew. Soon she was helping him with his books! In one of them, Theon wrote a proud little note saying that his daughter Hypatia had checked it over. Imagine your name in your papa’s book!',
  'Hypatia wanted to know why. How do numbers work? How do shapes fit together? How do the sun, the moon and the stars move across the sky, night after night? I know! I know! Oops. Fins still. Waiting. A good why deserves a slow, careful answer, and Hypatia was happy to spend a long time on one question. I am still working on that part.',
  'Hypatia grew up and became a teacher too. Not many women were teachers then, but that did not stop her. She wore a plain scholar’s cloak, the kind that thinkers wore, and she explained big ideas to people who wanted to learn. Old writers tell us that the people of Alexandria admired her for being wise and calm.',
  'The news spread across the sea. Soon students sailed to Alexandria from faraway cities, past the great lighthouse, just to learn with Hypatia. They came from different places and believed different things, and they all sat down to learn together. Some of them became her friends for the rest of their lives.',
  'She taught them math and the stars. She studied curvy shapes you get by slicing a cone, like circles and ovals, and she wrote books to make hard math easier to understand. She also taught philosophy, which means thinking carefully about big questions, like what is true and how to live well. Careful thinking takes time. That’s the part I’m practicing!',
  'People say Hypatia knew all about star-finders. A star-finder is a flat metal tool called an astrolabe, like a map of the sky you can hold in one hand. It measures how high a star is. Then you can find other stars and even tell the time at night! Try it, {name}: point one arm at where the sky meets the ground, and one arm at a star. The gap between your arms is what an astrolabe measures!',
  'One student, Synesius, sailed home across the sea and wrote Hypatia letters for years. He had a silver star-finder made as a gift for a friend. Synesius also wrote to his teacher for help with instruments: in one letter, he asked her to have a measuring tool made for him. He called her his teacher, and he addressed one letter simply “To the Philosopher.” Everybody knew who that was.',
  'People still remember Hypatia today. Her own books are lost, but her students’ letters and other old writings tell us about her. She is one of the first women in math that we know about, and she showed that anyone who loves to ask why can be a thinker. A crater on the moon is named Hypatia. Look up tonight and wave!',
  'Now you know why I’m called Hypa! Hypatia never stopped asking why, and she helped other people ask why too. I waited for the whole story, {name}, without popping in once. Well, hardly once. Waiting was worth it, because the best answers come after the best questions. And look: you earned me an astrolabe necklace! Now I can find my star.',
];

export default {
  id: 'hypatia-and-the-star-finder',
  title: 'Hypatia and the Star-Finder: The True Story of Hypatia of Alexandria',
  mood: 'daytime',
  genre: 'trueWriters',
  namesake: {
    friend: 'Hypa the dolphin',
    person:
      'Hypatia of Alexandria (born about 1,650 years ago), teacher of math, astronomy and philosophy in Egypt',
    unlocks: 'astrolabe-necklace',
  },
  blurb:
    'Hypa the dolphin tells the true story behind the name Hypa: Hypatia of Alexandria, who asked why about numbers, shapes and stars and became a teacher whose students sailed from far away. {name} learns what a star-finder measures.',
  lesson:
    'True facts: Hypatia of Alexandria learned math and astronomy from her father, Theon, became a famous teacher, and her student Synesius wrote her letters asking for help with instruments, and people say she knew all about astrolabes; asking why, and thinking before answering, is how learning grows.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Hypa is a small, bright-eyed blue-grey dolphin with a quick, eager smile, who narrates from the harbour water at the edge of each page; when Hypa is about to blurt out an answer, a little burst of bubbles pops up, and when Hypa waits, the bubbles float calmly. The history pages show the city of Alexandria in Egypt about sixteen hundred years ago: a sunlit harbour with sailing ships, palm trees, pale stone buildings with columns, and the tall lighthouse with a small flame at the top. Hypatia is drawn as a calm, kind teacher with dark curly hair tied back and a plain scholar’s cloak over a long dress; her father, Theon, has a grey beard and ink on his fingers. Scrolls, not modern books; geometry shapes drawn in sand and on wax tablets; a round brass astrolabe with star pointers. Friendly night skies with big soft stars. The first and last pages are glowing star cards: a big golden star frame with Hypa’s picture inside and sparkles.',
  scenes: [
    'Star note: a big glowing golden star card with Hypa the dolphin leaping inside it, sparkles all around, and a small sketch of Hypatia in her scholar’s cloak holding a scroll beside the dolphin.',
    'Hypa the dolphin popping out of the harbour water with a burst of bubbles, waving a flipper at the child.',
    'The harbour of Alexandria long ago: sailing ships, palm trees, pale stone houses and the tall lighthouse; a little girl, Hypatia, on the harbour wall looking up at it.',
    'Hypatia as a girl beside her father, Theon, at a table covered in scrolls, the two of them drawing circles and triangles together.',
    'Young Hypatia on a flat rooftop at dusk pointing up at the first stars, question marks drawn as tiny sparkles; Hypa the dolphin in the corner with a flipper over a bubbling mouth, trying to wait.',
    'Grown-up Hypatia in her plain scholar’s cloak, standing in a sunny square with a scroll, people of all ages gathering to listen.',
    'Ships arriving in the harbour past the lighthouse, young students with travel bags stepping onto the dock and looking around in wonder.',
    'Hypatia and her students sitting in a circle; she draws a cone and a curve in a tray of sand while the students lean in.',
    'A big close-up of a round brass astrolabe with star pointers, held up toward a friendly night sky; the child with one arm pointing at the horizon and one at a star.',
    'Synesius at a desk in a faraway seaside home, writing a letter by a window; a little ship carrying the letter across the sea toward the lighthouse.',
    'A soft night sky with a big moon, one small crater glowing gently with a tiny label-star; below, children of today doing math and looking through a telescope.',
    'Star note: the golden star card again with Hypa the dolphin wearing a new little brass astrolabe necklace, bubbles floating calmly, the child cheering beside the dolphin.',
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
      ask: 'Hypatia asked why about everything. What would {name} ask about first: the stars, or shapes?',
      options: [
        {
          icon: '⭐',
          label: 'The stars',
          line: '“The stars!” says {name}. Hypatia wondered about those too!',
        },
        { icon: '🔺', label: 'Shapes', line: '“Shapes!” says {name}. Hypatia loved shapes too!' },
      ],
    },
    {
      afterPage: 9,
      ask: 'A star-finder can find a star or tell the time. What would {name} do with one first: find a star, or tell the time?',
      options: [
        {
          icon: '🌟',
          label: 'Find a star',
          line: '“Find a star!” says {name}. One of Hypatia’s students wanted that too!',
        },
        {
          icon: '⏰',
          label: 'Tell the time',
          line: '“Tell the time!” says {name}. Clever! One of Hypatia’s students loved clever tools too!',
        },
      ],
    },
  ],
  voice: 'curious-why',
  touches: ['ask-why', 'talks-to-reader', 'feelings-strategy'],
} satisfies StarterStory;
