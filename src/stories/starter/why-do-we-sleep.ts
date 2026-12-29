import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Why sleep, {name}?',
  'Dark. Sleepy.',
  'Tidy brain.',
  'Grow, grow.',
  'Get strong.',
  'Dream time.',
  'Half asleep dolphin!',
  'Sleepy koala.',
  'Night, night.',
  'Shh… zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime. {name} asks, “Why do we have to sleep?” Luna the star pup curls up on the bed. “I’ll tell you!” she says.',
  '“When it gets dark, your brain tells your body that it’s time to rest,” says Luna. “Then your eyes feel heavy, and you yawn.”',
  '“When you sleep, your brain cleans up, like you put toys back in the toy box. It puts away all the things you did today. That helps you remember them!”',
  '“You grow when you sleep! Your body does a lot of its growing at night.”',
  '“Sleep helps your body fix little cuts and fight germs. Then you wake up strong!”',
  '“When you dream, your eyes are shut, but they wiggle around! That’s when most dreams come.”',
  '“Animals sleep too,” says Luna. “Dolphins sleep with just half of their brain. The other half stays awake, so they can keep swimming!”',
  '“Koalas sleep most of the day and most of the night! And flamingos can sleep standing on one leg!”',
  '“Kids need more sleep than grown-ups do,” says Luna. “That’s because you are busy growing and learning.”',
  '{name} yawns. Lumi yawns too. And look at Dream the bunny. She’s already asleep! Zzz. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At bedtime, {name} asks, “Why do we have to sleep?” Luna the star pup curls up on the blanket. “Let me tell you a secret.”',
  '“When it gets dark,” says Luna, “your brain tells your body that it’s time to rest. Your eyes get heavy. Yawn!”',
  '“While you sleep, your brain tidies up the day, like putting toys back in the box. It puts away what you learned, and that helps you remember it!”',
  '“You grow while you sleep! Your body makes a special growing helper, mostly when you’re in deep sleep. So every night, you get a tiny bit bigger.”',
  '“Sleep helps your body fix little scrapes and fight off germs. You wake up strong!”',
  '“Most dreams happen when your eyes wiggle under your eyelids. That’s called dream sleep.”',
  '“Animals sleep too. Dolphins sleep with only half their brain at a time. The other half stays awake, so they can keep swimming!”',
  '“Koalas sleep most of the day and night. Giraffes sleep only a little. Flamingos can sleep on one leg!”',
  '“Kids need more sleep than grown-ups, because they’re busy growing and learning,” says Luna softly.',
  '{name} yawns. Lumi the fox yawns. Dream the bunny is already fast asleep. Goodnight, growing brain. Zzz.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At bedtime, {name} snuggles under the blanket and asks, “Why do we have to sleep, anyway?” Luna the star pup curls up at the end of the bed, glowing softly. “Let me tell you some sleepy secrets,” she whispers.',
  '“When the sky gets dark,” says Luna, “your brain notices and makes a special sleepy signal. Your body gets cozy and heavy, and your eyelids start to droop. Yaaawn!”',
  '“While you sleep, your brain is busy tidying up the day,” says Luna. “It sorts everything you learned and saw, like putting toys back in the right boxes. That’s why sleep helps you remember things!”',
  '“And here’s a good one,” says Luna. “You grow while you sleep! In deep sleep, your body makes a special growing helper. Every night, you get a tiny bit taller.”',
  '“Sleep helps your body fix little scrapes and bruises, and it helps fight off germs, too,” says Luna. “That’s why you feel stronger and brighter after a good night’s sleep.”',
  '“Sleep comes in waves, deep and light, deep and light, all night long. Most dreams happen in a light part, when your eyes wiggle quickly under your eyelids. It’s called dream sleep.”',
  '“Animals sleep too, in funny ways,” says Luna. “Dolphins sleep with only half of their brain at a time, so the other half can keep them swimming and breathing!”',
  '“Koalas sleep for most of the day and night. Giraffes sleep for only a little while. And flamingos can sleep standing on one leg, like a pink question mark!”',
  '“Kids need more sleep than grown-ups,” says Luna softly, “because they’re busy growing, and learning, and having adventures. That’s hard work.”',
  '{name} yawns a big yawn. Lumi the fox yawns too, tail curled over nose. And Dream the bunny is already fast asleep, her ears flopped over her eyes. Goodnight, busy brain. Goodnight, growing body. Zzz.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At bedtime, {name} snuggles down under the blanket and asks, “Why do we have to sleep, anyway? There’s so much to do!” Luna the star pup curls up at the end of the bed, glowing softly. “Let me tell you some sleepy secrets,” she whispers.',
  '“When the sky gets dark,” says Luna, “your brain notices and starts making a special sleepy signal called melatonin. Your body gets cozy and heavy, and your eyelids start to droop. Yaaawn!”',
  '“While you sleep, your brain is busy tidying up the whole day,” says Luna. “It sorts out everything you learned and saw, like putting toys back in the right boxes. That’s why sleeping helps you remember things!”',
  '“And here’s a good one,” says Luna. “You grow while you sleep! In deep sleep, your body makes a special growing helper. Every night, while you’re dreaming, you get a tiny bit bigger.”',
  '“Sleep also helps your body fix little scrapes and bruises, and it helps you fight off germs,” says Luna. “That’s why you wake up feeling stronger and brighter after a good night’s sleep.”',
  '“Sleep comes in waves, deep and light, deep and light, all night long. Most dreams happen in a light part, when your eyes wiggle quickly under your closed eyelids. Scientists call it dream sleep.”',
  '“Animals sleep too, in all sorts of funny ways,” says Luna. “Dolphins sleep with only half of their brain at a time, so the other half can keep them swimming and coming up to breathe!”',
  '“Koalas sleep for most of the day and night, snoozing in the trees. Giraffes sleep for only a little while, in short naps. And flamingos can sleep standing on one leg, like a pink question mark!”',
  '“Kids need more sleep than grown-ups,” says Luna softly, her glow getting dimmer, “because they’re busy growing, and learning, and having big adventures. That’s very hard work.”',
  '{name} yawns an enormous yawn. Lumi the fox yawns too, tail curled over nose. And Dream the bunny is already fast asleep, her long ears flopped over her eyes like a sleep mask. Goodnight, busy brain. Goodnight, growing body. Zzz.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At bedtime, {name} snuggles down under the blanket and asks, “Why do we have to sleep, anyway? There’s so much to do, and sleeping just wastes time.” Luna the star pup curls up at the end of the bed, glowing softly. “Let me tell you some sleepy secrets,” she whispers.',
  '“When the sky gets dark,” says Luna, “your brain notices and starts making a special sleepy signal called melatonin. Your body gets cozy and heavy, your thoughts slow down and your eyelids start to droop. Yaaawn!”',
  '“While you sleep, your brain is busy tidying up the whole day,” says Luna. “It sorts out everything you learned and saw and heard, like putting toys back in the right boxes. That’s why sleeping after you learn something helps you remember it!”',
  '“And here’s a good one,” says Luna. “You grow while you sleep! In deep sleep, your body makes a special growing helper called growth hormone. Every night, while you’re dreaming, you get a tiny bit bigger.”',
  '“Sleep also helps your body fix little scrapes and bruises, and it helps your body fight off germs,” says Luna. “That’s why you wake up feeling stronger and brighter after a good night’s sleep, and grumpy after a bad one.”',
  '“Sleep comes in waves, deep and light, deep and light, all night long, like a slow sea. Most dreams happen in a light part, when your eyes dart about quickly under your closed eyelids. Scientists call it dream sleep, or REM sleep.”',
  '“Animals sleep too, in all sorts of funny ways,” says Luna. “Dolphins sleep with only half of their brain at a time. The other half stays awake to keep them swimming and coming up to the surface to breathe!”',
  '“Koalas sleep for most of the day and night, snoozing in the forks of trees. Giraffes sleep for only a little while, in short naps, often standing up. And flamingos can sleep standing on one leg, like a pink question mark!”',
  '“Kids need much more sleep than grown-ups,” says Luna softly, her glow getting dimmer and dimmer, “because they’re busy growing, and learning, and having big adventures all day long. That’s very hard work, you know.”',
  '{name} yawns an enormous yawn. Lumi the fox yawns too, curling a fluffy tail over nose. And Dream the bunny is already fast asleep, her long ears flopped over her eyes like a sleep mask. Goodnight, busy brain. Goodnight, growing body. Zzz.',
];

export default {
  id: 'why-do-we-sleep',
  title: 'Why Do We Sleep?',
  mood: 'bedtime',
  genre: 'learn',
  blurb:
    '“Why do we have to sleep?” asks {name}. Luna the star pup whispers some sleepy secrets: you grow while you sleep, your brain tidies up the day, and dolphins sleep with half their brain!',
  lesson:
    'True facts: sleep helps you grow, remember and heal; most dreams come in dream sleep; dolphins sleep half a brain at a time; kids need more sleep than grown-ups.',
  artStyle:
    'Soft, dreamy bedtime picture-book art in muted watercolor and glowing pastel with a calm night palette: a cozy bedroom with a glowing star pup curled on the blanket, a gentle picture of a brain as a tidy toy room with memories put into boxes, a child gently stretching taller on a growth chart under the moon, sleep drawn as slow rolling waves, a dolphin sleeping with one eye closed in moonlit water, a koala asleep in a tree fork, a giraffe napping, a flamingo asleep on one leg, a bunny asleep with ears over her eyes. Deep blues, lavender, soft silver and warm lamplight. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Calm, cozy and accurate.',
  scenes: [
    'A cozy bedroom at bedtime; the child under a blanket asking; Luna the star pup curled up glowing.',
    'A darkening window; the child’s eyelids drooping; a soft sleepy glow.',
    'A gentle picture of a brain as a tidy toy room, memories going back into boxes.',
    'The child asleep beside a growth chart, a little taller in the moonlight.',
    'A small scrape on a knee healing; tiny friendly helpers chasing germs away.',
    'Sleep as slow waves, deep and light; a dreaming child with a dream bubble.',
    'A dolphin sleeping with one eye closed, gently swimming in moonlit water.',
    'A koala in a tree fork, a giraffe napping, a flamingo asleep on one leg.',
    'Luna’s glow dimming as she speaks softly.',
    'The child yawning; Lumi the orange fox curled with tail over nose; Dream the white bunny asleep, ears over her eyes.',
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
      ask: 'What memory should {name}’s brain tidy away first tonight: something fun, or something new {name} learned?',
      options: [
        {
          icon: '🎈',
          label: 'Something fun',
          line: '{name} thinks of something fun from today and tucks it away in the memory box.',
        },
        {
          icon: '📚',
          label: 'Something new',
          line: '{name} thinks of something new from today and tucks it away in the memory box.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which sleepy animal should {name} pretend to be: a gently swimming dolphin, or a tree-hugging koala?',
      options: [
        {
          icon: '🐬',
          label: 'A dolphin',
          line: '{name} wiggles like a dolphin, swimming slowly under the blanket. Then still and cozy.',
        },
        {
          icon: '🐨',
          label: 'A koala',
          line: '{name} hugs the pillow like a koala hugging a tree. So cozy.',
        },
      ],
    },
  ],
} satisfies StarterStory;
