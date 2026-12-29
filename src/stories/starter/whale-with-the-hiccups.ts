import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'Every night, a big blue whale named Mabel swims slowly through the sky above {name}’s seaside town. She hums a soft song, “Hmmm, hmmm,” and everyone falls asleep.',
  'But tonight her song goes, “Hmmm, hmmm, HIC!” Mabel has the hiccups! Each hiccup makes the stars jiggle and the boats bob, and the whole town wakes up.',
  '{name} climbs into a little rowboat on the beach. A path of moonbeams stretches up into the sky, and the boat floats up and up, all the way to Mabel.',
  '“Hold your breath!” calls the lighthouse keeper. Mabel holds her breath until she puffs up round like a balloon. One, two, three… HIC! It didn’t work.',
  'Three seagulls fly up behind her. “BOO!” they squawk. Mabel laughs so hard that her tail flaps and the clouds swirl. Then… HIC! That didn’t work either.',
  '{name} pats Mabel’s big blue nose. “Let’s breathe slowly together,” {name} says. “In through the nose, out like a whisper. We can count the stars.”',
  'In and out. One star, two stars, three stars, four. By the fifth star, the hiccups float away like little bubbles. Pop, pop, pop. Mabel smiles.',
  'Mabel hums the softest song she has ever hummed. The town closes its eyes. {name} rows home on the moonbeams, climbs into bed, and breathes slow and sleepy.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'Every night, a great blue whale named Mabel swims slowly through the sky above {name}’s seaside town. She hums a deep, soft song, “Hmmm, hmmm,” and one by one, every window goes dark as the whole town falls asleep.',
  'But tonight her lullaby goes, “Hmmm, hmmm, HIC!” Mabel has the hiccups! Every hiccup makes the stars jiggle and the fishing boats bob, and all over town, people sit up in bed wondering what that noise could be.',
  '{name} pulls on a warm sweater and climbs into a little rowboat on the beach. A path of moonbeams stretches from the waves up into the sky, and the boat glides up and up along it, all the way to Mabel.',
  '“Hold your breath!” calls the lighthouse keeper from far below. Mabel holds her breath until she puffs up as round as a party balloon. One, two, three, four… HIC! It didn’t work, and now she feels a bit dizzy.',
  'Three seagulls sneak up behind her. “BOO!” they squawk. Mabel laughs so hard that her tail splashes the clouds into swirls and the seagulls tumble head over tail. Then… HIC! That didn’t work either.',
  '{name} gently pats Mabel’s big, smooth nose. “Let’s try something quiet,” {name} says. “We’ll breathe slowly together. In through the nose, then out like a whisper. And we can count the stars while we do it.”',
  'In and out, slow and steady. One star, two stars, three stars, four. By the fifth star, the hiccups float away from Mabel like little silver bubbles. Pop, pop, pop. Mabel smiles a huge, sleepy smile.',
  'Mabel hums the softest lullaby she has ever hummed. All over town, eyes close and lights go out. {name} rows home along the moonbeams, climbs into bed, and keeps breathing slow and sleepy, in and out, until dreams arrive.',
];

export default {
  id: 'whale-with-the-hiccups',
  title: 'The Whale With the Hiccups',
  mood: 'bedtime',
  blurb:
    'Every night a sky whale hums the seaside town to sleep, but tonight her lullaby keeps going HIC! Holding her breath fails, a seagull BOO fails, and then the child has a quieter idea.',
  lesson: 'Slow, calm breaths can settle a wobbly body.',
  artStyle:
    'Calm, painterly night seascape in soft acrylic and pastel with gentle grain: a huge friendly blue-gray whale with a pale belly, freckles and a small, kind smile floating among the stars; a little seaside town of white cottages with blue roofs on a hill, a striped lighthouse, small fishing boats on a quiet sea; deep navy and teal sky with soft swirls, round pale-gold moon, silvery moonbeam paths, tiny silver bubbles. Rounded shapes, soft edges, cozy and slow, never stormy or dark.',
  scenes: [
    'A sleepy seaside town at night: a huge friendly blue whale named Mabel floats slowly through the starry sky above the cottages, humming with eyes half closed; little musical swirls drift down; the child watches from a bedroom window.',
    'Mabel in mid-hiccup, eyes wide, cheeks puffed, little stars jiggling around her; below, fishing boats bob and cottage windows light up one by one; the child in pajamas looks up from the beach.',
    'The child in a warm sweater sits in a small wooden rowboat gliding up a glowing path of moonbeams from the waves into the sky toward Mabel.',
    'Mabel holding her breath, puffed up perfectly round like a balloon with her fins out; far below, a lighthouse keeper with a lantern calls up; the child in the rowboat beside her counts on fingers.',
    'Three mischievous seagulls flying up behind Mabel shouting BOO; Mabel laughing with her tail splashing the clouds into swirls; the child in the rowboat giggling.',
    'The child gently pats Mabel’s big smooth nose, both of them calm, eyes on the stars; the rowboat floats beside her cheek.',
    'Mabel and the child breathing slowly together; tiny silver hiccup bubbles float away and pop; five stars glow a little brighter, as if being counted.',
    'Mabel humming softly over the town as every window goes dark; the child back in bed by the window, eyes closed, the empty rowboat resting on the moonlit beach.',
  ],
  text: {
    '2-3': {
      simple: [
        'Mabel the whale hums. Hmmm.',
        'HIC! Oh no, hiccups!',
        '{name} floats up, up, up.',
        'Hold your breath. HIC!',
        'BOO! HIC!',
        'Slow breaths, {name}. In. Out.',
        'Pop, pop! All gone!',
        'Hmmm. Goodnight, {name}.',
      ],
      harder: [
        'Mabel the sky whale hums the town to sleep.',
        'But tonight, she goes HIC! She has hiccups!',
        '{name} rows a boat up a path of moonbeams.',
        'Mabel holds her breath. She puffs up big. HIC!',
        'The seagulls shout BOO! Mabel laughs. HIC!',
        '{name} says, “Let’s breathe slowly. In and out.”',
        'One, two, three stars. The hiccups float away!',
        'Mabel hums a soft song. Goodnight, {name}.',
      ],
      challenging: [
        'Every night, Mabel the sky whale hums the town to sleep. Hmmm, hmmm.',
        'But tonight, her song goes, “Hmmm, HIC!” Mabel has the hiccups!',
        '{name} gets in a little boat. It floats up a path of moonbeams.',
        '“Hold your breath!” Mabel puffs up like a big balloon. Then… HIC!',
        'Three seagulls shout, “BOO!” Mabel laughs and laughs. Then… HIC!',
        '{name} pats Mabel’s nose. “Let’s breathe slowly together. In and out.”',
        'One star, two stars, three stars. Pop, pop! The hiccups are gone!',
        'Mabel hums her softest song. {name} breathes slowly. Goodnight.',
      ],
    },
    '4-5': {
      simple: [
        'Mabel is a big blue whale who swims in the sky. Every night, she hums a soft song, and it helps everyone in {name}’s town fall asleep.',
        'But tonight her song goes, “Hmmm, HIC!” Mabel has the hiccups! They are so loud that everyone wakes up!',
        '{name} wants to help. {name} gets into a little boat. The moon shines down and makes a path of light. The boat floats up the path, all the way to Mabel!',
        '“Hold your breath!” calls a man in the lighthouse. That can stop hiccups. Mabel takes in so much air that she puffs up like a balloon. HIC! It didn’t work.',
        '“BOO!” shout three seagulls. Sometimes a surprise can stop hiccups. But Mabel just laughs and laughs. HIC! That didn’t work either.',
        '{name} pats Mabel’s big nose. “Let’s breathe very slowly,” says {name}. “We can count the stars while we do it.”',
        'They breathe in and out. One star, two stars, three, four, five. No hic! They breathed so slowly that the hiccups went away!',
        'Now Mabel can hum her soft song again. Hmmm. Everyone in the town falls asleep. {name} floats home and goes to bed too. Goodnight.',
      ],
      harder: [
        'Every night, a big blue whale named Mabel swims through the sky above {name}’s town. She hums a soft song that helps everyone fall asleep.',
        'But tonight her song goes, “Hmmm, hmmm, HIC!” Mabel has the hiccups! The stars jiggle and the whole town wakes up.',
        '{name} wants to help, and climbs into a little rowboat. The moon shines down and makes a path of light. The boat floats up and up, all the way to Mabel.',
        '“Hold your breath!” calls the lighthouse keeper. That can stop hiccups. Mabel takes in so much air that she puffs up round like a balloon. One, two, three… HIC!',
        'Three seagulls sneak up and squawk, “BOO!” Sometimes a surprise works too. But Mabel just laughs so hard her tail flaps. Then… HIC! Still hiccups.',
        '{name} pats Mabel’s big nose. “Let’s breathe very slowly together,” {name} says. “In and out, and we’ll count the stars while we do it.”',
        'In and out, slow and soft. One star, two stars, three, four, five. No hic! They breathed so slowly that the hiccups floated away.',
        'Mabel hums the softest song ever. The town falls asleep, and {name} rows home to bed, breathing slow and sleepy.',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: [
        'Every night, a great blue whale named Mabel swims slowly through the sky above {name}’s seaside town. She hums a deep, soft song, “Hmmm, hmmm,” that rolls over the rooftops like a warm blanket, and one by one, every window goes dark as the whole town falls asleep.',
        'But tonight her lullaby goes, “Hmmm, hmmm, HIC!” Mabel has the hiccups! Every hiccup makes the stars jiggle like jelly and the fishing boats bob in the harbor, and all over town, people sit up in bed, wondering what on earth that noise could be.',
        '{name} pulls on a warm sweater, tiptoes down to the beach and climbs into a little wooden rowboat. A path of moonbeams stretches from the waves up into the sky, and the boat glides up and up along it, all the way to Mabel’s enormous, freckled cheek.',
        '“Hold your breath!” calls the lighthouse keeper from far below, waving his lantern. Mabel holds her breath until she puffs up as round as a party balloon. One, two, three, four, five… HIC! It didn’t work, and now she feels a little dizzy, too.',
        'Three cheeky seagulls sneak up behind her. “BOO!” they squawk. Mabel laughs so hard that her tail splashes the clouds into swirls and the seagulls tumble head over tail feathers. For a moment, everything is quiet. Then… HIC! That didn’t work either.',
        '{name} gently pats Mabel’s big, smooth nose. “Let’s try something quiet,” {name} says. “We’ll breathe slowly together. In through the nose, like smelling a flower, then out like a whisper. And we can count the stars while we do it.”',
        'In and out, slow and steady, like waves on the sand. One star, two stars, three stars, four. By the fifth star, the hiccups float away from Mabel like little silver bubbles. Pop, pop, pop. Mabel smiles a huge, sleepy smile that goes on for ages.',
        'Mabel hums the softest lullaby she has ever hummed. All over town, eyes close and lights go out. {name} rows home along the moonbeams, climbs into bed, and keeps breathing slow and sleepy, in and out, in and out, until the dreams arrive.',
      ],
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: [
        'Every night, a great blue whale named Mabel drifts slowly through the sky above {name}’s seaside town. She hums a deep, soft song, “Hmmm, hmmm,” that rolls over the rooftops like a warm blanket, and one by one, every window goes dark as the town falls asleep.',
        'But tonight her lullaby goes, “Hmmm, hmmm, HIC!” Mabel has the hiccups! Every hiccup makes the stars jiggle like jelly and the fishing boats bob in the harbor. All over town, people sit up in bed, wondering what on earth that noise could be.',
        '{name} pulls on a warm sweater, tiptoes down to the beach and climbs into a little wooden rowboat. A path of moonbeams stretches from the waves into the sky, and the boat glides up along it, all the way to Mabel’s enormous, freckled cheek.',
        '“Hold your breath!” calls the lighthouse keeper from far below, waving his lantern. Mabel holds her breath until she swells up as round as a party balloon. One, two, three, four, five… HIC! It didn’t work, and now she feels rather dizzy as well.',
        'Three cheeky seagulls sneak up behind her. “BOO!” they squawk. Mabel laughs so hard that her tail splashes the clouds into swirls and the seagulls tumble head over tail feathers. For a moment, all is quiet. Then… HIC! That didn’t work either.',
        '{name} gently pats Mabel’s big, smooth nose. “Let’s try something quiet,” {name} suggests. “We’ll breathe slowly together. In through the nose, like smelling a flower, then out like a whisper. And we can count the stars as we go.”',
        'In and out, slow and steady, like waves on the sand. One star, two stars, three stars, four. By the fifth star, the hiccups drift away from Mabel like little silver bubbles. Pop, pop, pop. Mabel smiles a huge, sleepy smile.',
        'Mabel hums the softest lullaby she has ever hummed. All over town, eyes close and lights go out. {name} rows home along the moonbeams, climbs into bed, and keeps breathing slow and sleepy, in and out, until the dreams arrive.',
      ],
      challenging: [
        'Every night, a great blue whale named Mabel drifts slowly through the sky above {name}’s seaside town. She hums a deep, soft song, “Hmmm, hmmm,” that rolls over the rooftops like a warm blanket being shaken out, and one by one, every window goes dark as the whole town settles down to sleep.',
        'But tonight her lullaby goes, “Hmmm, hmmm, HIC!” Mabel has the hiccups! Every hiccup makes the stars jiggle like jelly on a plate and the fishing boats bob in the harbor. All over town, people sit up in bed in their nightcaps, wondering what on earth that noise could possibly be.',
        '{name} pulls on a warm sweater, tiptoes down to the beach and climbs into a little wooden rowboat that smells of salt and seaweed. A path of moonbeams stretches from the waves into the sky, and the boat glides up along it, all the way to Mabel’s enormous, freckled cheek.',
        '“Hold your breath!” calls the lighthouse keeper from far below, waving his lantern in wide circles. Mabel holds her breath until she swells up as round as a party balloon, her fins sticking out at the sides. One, two, three, four, five… HIC! It didn’t work, and now she feels rather dizzy as well.',
        'Three cheeky seagulls sneak up behind her, nudging each other and trying not to giggle. “BOO!” they squawk. Mabel laughs so hard that her tail splashes the clouds into swirls and the seagulls tumble head over tail feathers. For a moment, all is quiet. Then… HIC! That didn’t work either.',
        '{name} gently pats Mabel’s big, smooth nose, which is cool and rubbery, like a dolphin’s. “Let’s try something quiet,” {name} suggests. “We’ll breathe slowly together. In through the nose, like smelling a flower, then out like a whisper. And we can count the stars as we go.”',
        'In and out, slow and steady, like waves rolling onto the sand and sliding back again. One star, two stars, three stars, four. By the fifth star, the hiccups drift away from Mabel like little silver bubbles. Pop, pop, pop. Mabel smiles a huge, sleepy smile that seems to stretch across half the sky.',
        'Mabel hums the softest lullaby she has ever hummed, so gentle that even the waves seem to tiptoe. All over town, eyes close and lights go out. {name} rows home along the moonbeams, climbs into bed, and keeps breathing slow and sleepy, in and out, in and out, until the dreams arrive.',
      ],
    },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'How should {name} say hello to Mabel: with a big wave, or a tiny whisper?',
      options: [
        {
          icon: '👋',
          label: 'A big wave',
          line: '{name} waves both arms, and Mabel waves a giant fin back. Whoosh!',
        },
        {
          icon: '🤫',
          label: 'A tiny whisper',
          line: '“Hello, Mabel,” {name} whispers, and Mabel whispers back, “Hello… HIC!”',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Which stars should {name} and Mabel count: the twinkly ones, or the sleepy ones?',
      options: [
        {
          icon: '✨',
          label: 'Twinkly stars',
          line: '{name} picks the twinkliest stars, the ones that wink and blink.',
        },
        {
          icon: '😴',
          label: 'Sleepy stars',
          line: '{name} picks the sleepiest stars, the ones that glow soft and slow.',
        },
      ],
    },
  ],
} satisfies StarterStory;
