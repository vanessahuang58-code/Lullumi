import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the five senses, guided by Hazel the owl, who
// notices everything and sometimes finds it all too much: the pupil lets
// light into the eye and grows bigger in the dark, and the brain turns what
// the eyes see into a picture; owls can't roll their eyes, so they turn
// their heads very far; sounds are vibrations that wiggle the eardrum and
// three tiny bones, including the smallest bone in the body; the nose
// catches tiny bits floating in the air, and smells can bring back memories;
// the tongue has thousands of taste buds, and smell helps taste; skin is the
// body's biggest organ, and fingertips can feel tiny bumps (like braille);
// all the senses send messages to the brain; when it's too much, a quiet
// space, covering ears, dim light and slow breaths help; the 5-4-3-2-1
// noticing game is a calm-down trick.
//
// Facts checked against: KidsHealth (Nemours), "Your Eyes," "Your Ears,"
// "Your Nose," "Your Tongue" and "Your Skin"; National Institute on Deafness
// and Other Communication Disorders, "How Do We Hear?"; Cornell Lab of
// Ornithology, "How do owls turn their heads?"; Britannica, "stapes."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hoo! Hi, {name}. I’m Hazel!',
  'I see with my eyes!',
  'I hear with my ears!',
  'I smell with my nose!',
  'I taste with my tongue!',
  'I touch! Soft! Bumpy!',
  'Too loud! Too bright!',
  'Quiet. Cosy. Breathe.',
  'See, touch, hear!',
  'Lights off. Night-night, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hoo! Hi, {name}. I’m Hazel the owl. I notice everything! Let’s explore our five senses.',
  'You see with your eyes. The little black dot lets the light in. Blink, blink!',
  'You hear with your ears. Sounds are tiny wiggles in the air. Can you hear a bird?',
  'You smell with your nose. Sniff, sniff! Mmm, cookies!',
  'You taste with your tongue. Sweet, salty, sour! Your nose helps you taste too.',
  'You touch with your skin. Your fingers feel soft, bumpy, warm and cold.',
  'Sometimes everything is too loud, too bright and too scratchy. My feathers puff up!',
  'Then I find a quiet spot, cover my ears and take slow breaths. Much better.',
  'Let’s notice one thing at a time: something we see, touch and hear.',
  'At night, the lights go dim and the world gets quiet. Goodnight, senses. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hoo! Hi, {name}. I’m Hazel the owl. I have big eyes and super ears, and I notice everything! Sometimes it’s too much. Today, let’s explore our five senses, one at a time.',
  'You see with your eyes. The little black dot in the middle, the pupil, lets light in. In the dark it gets bigger. We owls can’t roll our eyes, so we turn our heads instead!',
  'You hear with your ears. Sounds are tiny wiggles in the air. They wiggle a little drum inside your ear, and your brain says, “That’s a bird!”',
  'You smell with your nose. Tiny bits float in the air, and your nose catches them. Sniff, sniff! A smell can even remind you of a happy day.',
  'You taste with your tongue. It’s covered in tiny taste buds for sweet, salty, sour and bitter. Your nose helps you taste too!',
  'You touch with your skin, from your head to your toes. Your fingertips can feel the tiniest bumps. Soft, rough, warm, cold, tickly!',
  'All your senses send messages to your brain at once. At a busy party, with loud music, bright lights and a scratchy jumper, it can feel like too much. My feathers puff up!',
  'Then I find a quiet spot, cover my ears and dim the lights. I take slow breaths. It’s okay to need a break, and to tell a grown-up.',
  'Let’s play a calm noticing game: find five things you see, four you can touch, three you hear, two you smell and one you taste.',
  'At night, the lights go dim, the world gets quiet, and your blanket is soft. Your senses can rest. Goodnight, senses. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hoo! Hi, {name}. I’m Hazel the owl. I have big eyes and super ears, and I notice everything: every rustle, every flicker, every itchy feather. Sometimes it’s all too much! Today, let’s explore our five senses, one at a time.',
  'You see with your eyes. The little black dot in the middle is called the pupil. It lets light in, getting bigger in the dark and smaller in bright sun. Your brain turns the light into pictures. We owls can’t roll our eyes, so we turn our heads really far instead!',
  'You hear with your ears. Sounds are tiny wiggles in the air called vibrations. They wiggle a thin drum inside your ear and three teeny bones. One is the smallest bone in your whole body! Then your brain says, “That’s a bird!”',
  'You smell with your nose. Tiny, tiny bits float in the air from flowers, cookies and rain, and your nose catches them. Sniff, sniff! A smell can even bring back a memory, like Grandma’s kitchen or a day at the beach.',
  'You taste with your tongue. It’s covered in thousands of tiny taste buds for sweet, salty, sour, bitter and yummy savoury. Your nose helps you taste too. Hold your nose, and food tastes plain!',
  'You touch with your skin, from your head to your toes. Skin is your body’s biggest part! Your fingertips can feel the tiniest bumps. Some people read with their fingertips, using raised dots called braille. Soft, rough, warm, cold, tickly!',
  'All your senses send messages to your brain at once. At a busy party, with loud music, flashing lights, lots of smells and a scratchy jumper, my brain gets too full. My feathers puff up, and I want to hide!',
  'So I make a calm plan. I find a quiet corner, cover my ears or wear soft earmuffs, and dim the lights. I take slow breaths. It’s okay to need a break, and it’s good to tell a grown-up, “It’s too much.”',
  'When I feel ready, I play a calm noticing game: find five things you see, four you can touch, three you hear, two you smell and one you taste. One sense at a time feels just right.',
  'At night, the lights go dim, the world gets quiet, and your blanket is soft and cosy. Your senses can rest, and so can mine. Big eyes, close. Goodnight, senses. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hoo! Hi, {name}. I’m Hazel the owl. I have big eyes and super ears, and I notice everything: every rustle, every flicker, every itchy feather. Most of the time that’s a superpower. But sometimes it’s all too much! Today, let’s explore our five senses, one at a time.',
  'You see with your eyes. The little black dot in the middle is called the pupil. It lets light in, getting bigger in the dark and smaller in bright sun. Your brain turns that light into pictures. We owls can’t roll our eyes in their sockets, so we turn our heads really, really far instead!',
  'You hear with your ears. Sounds are tiny wiggles in the air called vibrations. They wiggle a thin drum inside your ear, called the eardrum, and three teeny bones. One of them, the stirrup, is the smallest bone in your whole body! Then your brain says, “That’s a bird!”',
  'You smell with your nose. Tiny, tiny bits float in the air from flowers, cookies and rain, and special cells high up in your nose catch them. Sniff, sniff! A smell can even bring back a memory, like Grandma’s kitchen or a day at the beach.',
  'You taste with your tongue. It’s covered in thousands of tiny taste buds for sweet, salty, sour, bitter and yummy savoury, called umami. Your nose helps you taste too. Hold your nose, and a strawberry tastes almost plain!',
  'You touch with your skin, from your head to your toes. Skin is your body’s biggest organ! Your fingertips are packed with feelers that sense the tiniest bumps. Some people read with their fingertips, using raised dots called braille. Soft, rough, warm, cold, tickly!',
  'All your senses send messages to your brain at once, all day long. At a busy party, with loud music, flashing lights, lots of smells and a scratchy jumper, my brain gets too full, like a cup overflowing. My feathers puff up, and I want to hide!',
  'So I make a calm plan. I find a quiet corner, cover my ears or wear soft earmuffs, and dim the lights. I take slow breaths, in through my beak and out again. It’s okay to need a break, and it’s good to tell a grown-up, “It’s too much.”',
  'When I feel ready, I play a calm noticing game: find five things you see, four you can touch, three you hear, two you smell and one you taste. One sense at a time feels just right, and my feathers smooth down.',
  'At night, the lights go dim, the world gets quiet, and your blanket is soft and cosy. Your senses can rest, and so can mine. Big eyes, close. Noticing everything is my superpower, and resting is too. Goodnight, senses. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hoo! Hi, {name}. I’m Hazel the owl. I have big eyes and super ears, and I notice everything: every rustle, every flicker, every itchy feather, every faraway squeak. Most of the time that’s a superpower. But sometimes it’s all too much at once! Today, let’s explore our five senses, one at a time.',
  'You see with your eyes. The little black dot in the middle is called the pupil. It lets light in, getting bigger in the dark and smaller in bright sun. Your eye catches the light, and your brain turns it into pictures. We owls can’t roll our eyes in their sockets, so we turn our heads really, really far instead, about three-quarters of the way round!',
  'You hear with your ears. Sounds are tiny wiggles in the air called vibrations. They wiggle a thin drum inside your ear, called the eardrum, and three teeny bones. One of them, the stirrup, is the smallest bone in your whole body, smaller than a grain of rice! Then your brain says, “That’s a bird!”',
  'You smell with your nose. Tiny, tiny bits float in the air from flowers, cookies and rain, and special cells high up in your nose catch them. Sniff, sniff! Smell is closely linked to memory, so a smell can bring back a whole day, like Grandma’s kitchen or the beach.',
  'You taste with your tongue. It’s covered in thousands of tiny taste buds for sweet, salty, sour, bitter and yummy savoury, called umami. Your nose does a lot of the work too. Hold your nose, and a strawberry tastes almost plain. That’s why food tastes boring when you have a cold!',
  'You touch with your skin, from your head to your toes. Skin is your body’s biggest organ! Your fingertips are packed with tiny feelers that sense the smallest bumps. Some people who are blind read with their fingertips, using raised dots called braille. Soft, rough, warm, cold, tickly, ouch!',
  'All your senses send messages to your brain at once, all day long. At a busy party, with loud music, flashing lights, lots of smells, people talking and a scratchy jumper, my brain gets too full, like a cup overflowing. My feathers puff up, my tummy feels fizzy, and I want to hide!',
  'So I make a calm plan. I find a quiet corner, cover my ears or wear soft earmuffs, and dim the lights. I take slow breaths, in through my beak and out again. It’s okay to need a break, and it’s good to tell a grown-up, “It’s too much. I need a quiet minute.”',
  'When I feel ready, I play a calm noticing game: find five things you see, four you can touch, three you hear, two you smell and one you taste. Choosing one sense at a time tells my busy brain what to focus on, and my feathers smooth down.',
  'At night, the lights go dim, the world gets quiet, and your blanket is soft and cosy. Your senses can rest, and so can mine. Big eyes, close. Noticing everything is my superpower, and knowing when to rest is a superpower too. Goodnight, senses. Goodnight, {name}.',
];

export default {
  id: 'my-five-senses',
  title: 'My Five Senses',
  mood: 'daytime',
  genre: 'learnBody',
  blurb:
    'Hazel the owl notices everything, and sometimes it’s too much, so she and {name} explore the five senses one at a time: pupils, eardrums and the tiniest bone, sniffing noses, taste buds and fingertips. Then Hazel shares her calm plan for when the world gets too loud.',
  lesson:
    'True facts: the pupil lets light into the eye and widens in the dark; the brain turns light into pictures; owls can’t move their eyes in their sockets and turn their heads about 270 degrees instead; sounds are vibrations that move the eardrum and three tiny bones, including the stapes, the smallest bone in the body; the nose catches odour molecules and smell is closely linked to memory; the tongue has thousands of taste buds and smell helps taste; skin is the largest organ and fingertips are very sensitive (used to read braille). Also: when senses feel like too much, a quiet space, ear covers, dim light, slow breaths and the 5-4-3-2-1 noticing game help, and it’s good to tell a grown-up.',
  artStyle:
    'Soft, calm body-science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at bedtime), with a forest-dusk palette: moss green, owl brown, lavender, warm cream and gentle gold, with a little feather border. Hazel is a round brown owl with huge round amber eyes, soft tufted ears and feathers that puff up when things get too loud and smooth down when she is calm. Each sense gets its own uncluttered page: a big friendly eye with a pupil, an ear with sound wiggles, a sniffing nose with drifting cookie smells, a tongue with taste-bud dots, fingertips on soft and bumpy things and braille dots. The busy party page is crowded but never scary, and the calm pages are quiet, dim and spacious.',
  scenes: [
    'Hazel the owl on a branch with huge amber eyes and tufted ears, looking at everything at once; the child waving from below.',
    'A big friendly eye with a black pupil, a little sun on one side and a moon on the other; Hazel turning her head far round.',
    'Sound wiggles from a singing bird drifting into a simple ear, a tiny drum and three teeny bones inside.',
    'The child sniffing a tray of warm cookies, swirly smell ribbons floating up, a memory bubble of a grandma’s kitchen.',
    'A tongue with taste-bud dots and little friends: a lemon, a pretzel, a strawberry and a cup of cocoa.',
    'The child’s fingertips touching a soft feather, a bumpy pine cone and a page of raised braille dots.',
    'A busy party with loud music notes, flashing lights and balloons, Hazel’s feathers puffed up big, wanting to hide.',
    'Hazel in a quiet, dim corner with soft earmuffs, the child beside her taking slow breaths.',
    'Hazel and the child playing a noticing game in a calm garden: five flowers, four leaves to touch, three birds singing.',
    'The child tucked under a soft blanket in a dim, quiet room, Hazel’s big eyes slowly closing on the windowsill.',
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
      ask: 'What should {name} touch: a soft feather, or a bumpy pine cone?',
      options: [
        {
          icon: '🪶',
          label: 'Soft feather',
          line: '{name} strokes a soft feather. Fingertips send a message to the brain: soft and tickly!',
        },
        {
          icon: '🌲',
          label: 'Bumpy pine cone',
          line: '{name} holds a bumpy pine cone. Fingertips send a message to the brain: bumpy and scratchy!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which calm trick should {name} try with Hazel: earmuffs in a quiet corner, or slow breaths with eyes closed?',
      options: [
        {
          icon: '🎧',
          label: 'Quiet earmuffs',
          line: '{name} sits with Hazel in the quiet corner, earmuffs on. Ahh. Soon {name} and Hazel feel ready for a gentle game.',
        },
        {
          icon: '🌬️',
          label: 'Slow breaths',
          line: '{name} closes both eyes and breathes slowly with Hazel. Ahh. Soon {name} and Hazel feel ready for a gentle game.',
        },
      ],
    },
  ],
  voice: 'cool-and-calm',
  touches: ['feelings-strategy', 'slow-down', 'talks-to-reader'],
} satisfies StarterStory;
