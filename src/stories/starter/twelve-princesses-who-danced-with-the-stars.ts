import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Twelve princesses. Goodnight!',
  'Holes in the shoes! Why?',
  'Shh. Pretend to sleep.',
  'A secret stair! Sparkle!',
  'Silver trees! Crack!',
  'Gold trees! Glass trees!',
  'Twelve boats. Row, row.',
  'Dance with the stars!',
  'Run home! Shh!',
  '“They love to dance,” says {name}.',
  'The king dances too!',
  'Dance night! Goodnight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'King Alder has twelve princess daughters. Every night he says goodnight and locks their door.',
  'But every morning their dancing shoes have holes! “Please find out why,” the king asks {name} and Lumi.',
  'That night, {name} and Lumi lie in the princesses’ room and pretend to sleep. Snore, snore.',
  'At midnight, a bed slides away. There is a secret stair, sparkling with stars! Down go the princesses.',
  '{name} and Lumi follow, under a magic cloak. They pass trees with silver leaves. Crack! goes a twig.',
  'Then come trees with gold leaves, and trees with glass leaves that ring like bells.',
  'At a glowing lake wait twelve little boats. {name} and Lumi hop into the last one.',
  'Across the lake is a ballroom of starlight. The princesses dance with the stars all night!',
  'At dawn, everyone hurries home. {name} and Lumi get back first and pretend to sleep.',
  '{name} shows the king the leaves. “They aren’t being naughty. They just love to dance!”',
  'The king laughs. “I love dancing too!” That night, he dances with the stars as well.',
  'Now there is a star dance every Friday, with no more secrets. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the Cloud Kingdom, King Alder has twelve daughters, the twelve princesses. Every night he kisses them goodnight and locks their bedroom door.',
  'But every morning, their dancing shoes are worn through with holes! “Please, {name} and Lumi, find out where they go,” asks the king. The old gardener gives them a cloak made of moth wings.',
  'That night, {name} and Lumi lie down in a corner of the princesses’ room and pretend to be asleep. Snore, snore, snore.',
  'At midnight, Rosalind, the eldest princess, taps her bed. It slides away, and there is a secret stair, sparkling with stars! The princesses tiptoe down in their gowns.',
  '{name} and Lumi wrap the moth-wing cloak around them and follow, quiet as shadows. They walk through trees with silver leaves. CRACK! goes a twig. “What was that?” asks Ivy.',
  'Next come trees with golden leaves, and then trees with glass leaves that ring like tiny bells. {name} picks one leaf from each, very gently.',
  'At a glowing lake, twelve little boats are waiting. {name} and Lumi hop into Ivy’s boat. “This boat feels heavy tonight,” she says.',
  'Across the lake is a ballroom made of starlight. The princesses dance and dance with the stars all night long, until their shoes wear through.',
  'At dawn, everyone hurries home. {name} and Lumi race ahead and are lying in their corner, snoring, when the tired princesses tiptoe back in.',
  'In the morning, {name} shows the king the silver, gold and glass leaves. “They aren’t being naughty,” says {name}. “They just love to dance.”',
  'The princesses look worried. But the king laughs. “I love dancing too!” That night, the whole family dances with the stars, the king in his slippers.',
  'Now there is a star dance every Friday, the shoemaker makes extra-strong shoes, and there are no more secrets. Goodnight, twelve princesses.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the Cloud Kingdom, King Alder has twelve daughters, the twelve princesses, from tall Rosalind down to little Ivy. Every night he kisses them goodnight and locks their bedroom door, click.',
  'But every morning, their twelve pairs of dancing shoes are worn through with holes! “Please, {name} and Lumi, find out where they go,” asks the puzzled king. The old gardener gives them a cloak made of moth wings that makes them quiet as shadows.',
  'That night, {name} and Lumi lie down on cushions in a corner of the princesses’ room and pretend to be fast asleep. Snore, snore, snore, they go, very convincingly.',
  'At midnight, Rosalind, the eldest princess, taps her bed three times. It slides away, and underneath is a secret stair, sparkling with stars! The princesses tiptoe down in their silky gowns.',
  '{name} and Lumi wrap the moth-wing cloak around them and follow, quiet as shadows. They walk through a forest of trees with silver leaves. CRACK! goes a twig. “What was that?” asks little Ivy. “Just an owl,” says Rosalind.',
  'Next comes a forest of trees with golden leaves, and then a forest of trees with glass leaves that ring like tiny bells in the breeze. {name} picks one leaf from each, very gently.',
  'At the edge of a glowing lake, twelve little boats are waiting. {name} and Lumi hop into the last boat, with little Ivy. “That’s funny,” says Ivy, rowing. “This boat feels heavy tonight.”',
  'Across the lake is a ballroom made of starlight, with a ceiling of real stars. The princesses dance and twirl with the stars all night long, until their shoes wear right through.',
  'At dawn, everyone hurries home. {name} and Lumi race ahead up the sparkling stair and are lying in their corner, snoring away, when the tired princesses tiptoe back in.',
  'In the morning, {name} shows the king the silver, gold and glass leaves and tells him everything. “They aren’t being naughty,” says {name}. “They just love to dance, and they were afraid you would say no.”',
  'The princesses look very worried. But the king laughs a big, warm laugh. “Say no? I LOVE dancing!” That night, the whole family goes down the stair and dances with the stars, the king in his slippers.',
  'Now there is a star dance every Friday night, the shoemaker makes extra-strong shoes, and there are no more secrets in the Cloud Kingdom. Goodnight, twelve princesses. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the Cloud Kingdom, King Alder has twelve daughters, the twelve princesses, from tall Rosalind all the way down to little Ivy. Every night he kisses them each goodnight and locks their bedroom door, click.',
  'But every morning, their twelve pairs of dancing shoes are worn through with holes! “Please, {name} and Lumi, find out where they go,” asks the puzzled king. The old gardener gives them a cloak made of soft moth wings that makes them quiet as shadows.',
  'That night, {name} and Lumi lie down on cushions in a corner of the princesses’ room and pretend to be fast asleep. Snore, snore, snore, they go, very convincingly. Lumi even adds a little whistle.',
  'At midnight, Rosalind, the eldest princess, taps her bed three times. It slides away, and underneath is a secret stair, sparkling with stars! The princesses tiptoe down, one by one, in their silky gowns.',
  '{name} and Lumi wrap the moth-wing cloak around them and follow, quiet as shadows. They walk through a forest of trees with silver leaves. CRACK! goes a twig. “What was that?” asks little Ivy. “Just an owl,” says Rosalind.',
  'Next comes a forest of trees with golden leaves, and then a forest of trees with glass leaves that ring like tiny bells in the breeze. {name} picks one leaf from each forest, very, very gently.',
  'At the edge of a glowing lake, twelve little boats are waiting. {name} and Lumi hop into the last boat, with little Ivy. “That’s funny,” says Ivy, rowing hard. “This boat feels so heavy tonight.”',
  'Across the lake is a ballroom made of starlight, with a ceiling of real stars and a floor like a mirror. The princesses dance and twirl with the stars all night long, until their shoes wear right through.',
  'At dawn, everyone hurries home. {name} and Lumi race ahead up the sparkling stair and are lying in their corner, snoring away, when the twelve tired princesses tiptoe back in.',
  'In the morning, {name} shows the king the silver, gold and glass leaves and tells him everything. “They aren’t being naughty,” says {name}. “They just love to dance, and they were afraid you would say no.”',
  'The princesses look very worried. But the king laughs a big, warm laugh. “Say no? I LOVE dancing!” That night, the whole family goes down the stair together and dances with the stars, the king in his slippers.',
  'Now there is a star dance every Friday night, the shoemaker makes extra-strong shoes, and there are no more secrets in the Cloud Kingdom. Goodnight, twelve princesses. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the Cloud Kingdom, King Alder has twelve daughters, the twelve princesses, from tall Rosalind all the way down to little Ivy. Every night he kisses them each goodnight on the forehead and locks their bedroom door, click.',
  'But every morning, their twelve pairs of dancing shoes are worn through with holes, as if they had danced all night! “Please, {name} and Lumi, find out where they go,” asks the puzzled king. The old gardener gives them a cloak made of soft moth wings that makes them quiet as shadows.',
  'That night, {name} and Lumi lie down on cushions in a corner of the princesses’ room and pretend to be fast asleep. Snore, snore, snore, they go, very convincingly. Lumi even adds a little whistle at the end of each snore.',
  'At midnight, Rosalind, the eldest princess, taps her bed three times. It slides away, and underneath is a secret stair, sparkling with stars! The princesses tiptoe down, one by one, in their silky gowns, holding their shoes.',
  '{name} and Lumi wrap the moth-wing cloak around them and follow, quiet as shadows. They walk through a forest of trees with silver leaves. CRACK! goes a twig under Lumi’s paw. “What was that?” asks little Ivy. “Just an owl,” says Rosalind.',
  'Next comes a forest of trees with golden leaves, and then a forest of trees with glass leaves that ring like tiny bells in the breeze. {name} picks one leaf from each forest, very, very gently, to show the king.',
  'At the edge of a glowing lake, twelve little boats are waiting, each with a lantern. {name} and Lumi hop into the last boat, with little Ivy. “That’s funny,” says Ivy, rowing hard. “This boat feels so heavy tonight.”',
  'Across the lake is a ballroom made of starlight, with a ceiling of real stars and a floor like a mirror. The princesses dance and twirl with the stars all night long, until their shoes wear right through at the toes.',
  'At dawn, everyone hurries home. {name} and Lumi race ahead up the sparkling stair and are lying in their corner, snoring away, when the twelve tired princesses tiptoe back in with their shoes in their hands.',
  'In the morning, {name} shows the king the silver, gold and glass leaves and tells him everything. “They aren’t being naughty,” says {name}. “They just love to dance, and they were afraid you would say it was too silly.”',
  'The princesses look very worried. But the king laughs a big, warm laugh. “Too silly? I LOVE dancing!” That night, the whole family goes down the stair together and dances with the stars, the king in his slippers and his crown.',
  'Now there is a star dance every Friday night, the shoemaker makes extra-strong shoes, and there are no more secrets in the Cloud Kingdom. Goodnight, twelve princesses. Goodnight, dancing stars. Goodnight, {name}.',
];

export default {
  id: 'twelve-princesses-who-danced-with-the-stars',
  title: 'The Twelve Princesses Who Danced with the Stars',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'The Twelve Dancing Princesses', origin: 'The Brothers Grimm, Germany, 1812' },
  blurb:
    'Every morning, twelve princesses have holes in their dancing shoes. {name} and Lumi follow them down a secret stair, through silver, gold and glass forests, to a ballroom of stars.',
  lesson: 'Share the things you love with your family; you don’t need to keep them secret.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: a cloud kingdom castle, twelve princesses in pastel silky gowns, a bed sliding aside to reveal a sparkling star staircase, forests of silver leaves, golden leaves and glass leaves, a glowing lake with twelve little lantern boats, a ballroom of starlight with a ceiling of real stars and a mirror floor, a kind king in slippers, dreamy and calm. Lumi is a small orange fox with a softly glowing tail. The child and Lumi share a cloak of soft moth wings.',
  scenes: [
    'King Alder kissing twelve princesses goodnight in a long row of beds.',
    'Twelve pairs of worn-out dancing shoes; the king asking the child and Lumi; the gardener with a moth-wing cloak.',
    'The child and Lumi pretending to snore on cushions in the corner.',
    'A bed sliding aside to reveal a sparkling star staircase; princesses tiptoeing down.',
    'A silver-leaf forest; a twig cracking; little Ivy looking back.',
    'Golden-leaf and glass-leaf forests chiming; the child gently picking a leaf.',
    'Twelve lantern boats on a glowing lake; Ivy rowing the “heavy” boat.',
    'A ballroom of starlight; princesses twirling with dancing stars.',
    'Everyone hurrying home up the stair at dawn; the child and Lumi “asleep”.',
    'The child showing the king silver, gold and glass leaves.',
    'The whole family dancing with the stars, the king in slippers.',
    'A Friday-night star dance; new sturdy shoes lined up; goodnight.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'How should {name} stay awake to watch the princesses: hold a cool moon pebble, or count stars out the window?',
      options: [
        {
          icon: '🪨',
          label: 'Moon pebble',
          line: '{name} holds a cool moon pebble to stay awake. Night falls…',
        },
        {
          icon: '✨',
          label: 'Count stars',
          line: '{name} counts stars out the window to stay awake. Night falls…',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} dance with the stars: a spinning twirl, or a bouncy moon hop?',
      options: [
        {
          icon: '💫',
          label: 'Spinning twirl',
          line: '{name} twirls and twirls under the cloak until the sky turns pink.',
        },
        {
          icon: '🌙',
          label: 'Moon hop',
          line: '{name} does a bouncy moon hop under the cloak until the sky turns pink.',
        },
      ],
    },
  ],
} satisfies StarterStory;
