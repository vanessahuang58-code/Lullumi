import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A singing garden.',
  'Shh. No song.',
  'Glowing notes!',
  'Gurgle. A note.',
  'Hoo. A note.',
  'Chirp. A note.',
  'One more note?',
  'Zzz. Not that one.',
  'What sound is sleepy?',
  'Hmmm. {name} hums!',
  'Now, the whole lullaby.',
  'Everyone sleeps.',
  'Eyes closed.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There is a garden where the flowers sing. They sing a sleepy song every night.',
  'But tonight it’s quiet. The flowers aren’t singing.',
  '“The wind blew our song away,” say the flowers. The notes from the song are all over the garden! {name}, Lumi and Dream go to find them.',
  '{name} finds a glowing note in the water. It goes gurgle, gurgle.',
  'Lumi finds a note in the owl’s tree. It goes hoo, hoo.',
  'Dream finds a note in the grass. It goes chirp, chirp.',
  'The flowers try to sing. But one note is still missing.',
  'They look for the last note. Listen! Zzz, zzz. Is that it? No. It’s only a hedgehog, snoring under a leaf. “Shh,” says Dream, and they tiptoe away.',
  '{name} sits down on a stone, and thinks. At home, at bedtime, there’s a soft, warm sound. Somebody makes it when they tuck you in. What is it?',
  '{name} listens, and then hums very softly. Hmmm. That’s the missing note!',
  'Now the flowers can sing the whole lullaby.',
  'The owl goes to sleep. The crickets go to sleep.',
  'Lumi and Dream curl up. They are so sleepy.',
  'The song floats to {name}’s window. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Behind the hedge is the Lullaby Garden, where the flowers sing the night to sleep.',
  'But tonight the garden is quiet. “The wind blew our song away,” sigh the flowers.',
  'Little glowing notes are scattered everywhere. {name}, Lumi and Dream go to find them.',
  'One note is bobbing in the brook. It goes gurgle, gurgle. {name} scoops it up.',
  'One note is in the owl’s tree. It goes hoo, hoo. Lumi reaches up for it.',
  'One note is in the grass with the crickets. It goes chirp, chirp. Dream finds it.',
  'The flowers try the song again. But there is a gap. One note is still missing.',
  'They go to look for the last note. Listen! Zzz, zzz. Could that be it? They lift up a leaf. No, it’s only a very small hedgehog, snoring. They put the leaf back and tuck him in.',
  '{name} sits down on a mossy stone, and thinks about bedtime at home. There’s the lamp, and the blanket. And there’s a soft, warm sound that somebody makes when they tuck you in. What is it?',
  '{name} listens carefully, and hums softly. Hmmm. That’s it! That was the missing note.',
  'Now the flowers sing the whole lullaby. Their petals sway, slowly, side to side.',
  'The owl closes its eyes. The crickets go quiet. The brook flows slow and soft.',
  'Lumi and Dream curl up among the petals. {name}’s eyes grow heavy and warm.',
  'And every night, the flowers’ song floats to {name}’s window. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Behind the tall green hedge is a secret place called the Lullaby Garden. Every night, the flowers there sing a soft song that helps the whole world fall asleep.',
  'But tonight the garden is strangely quiet. “The wind blew our lullaby away,” sigh the flowers. “Now all our notes are lost, and we can’t remember how it goes.”',
  'Little glowing music notes are scattered all over, like fallen stars. So {name}, Lumi the fox and Dream the bunny tiptoe out to find them, one by one.',
  'The first note is bobbing in the brook, going gurgle, gurgle, gurgle. {name} kneels down and lifts it out gently, cool and shining.',
  'The second note is caught high in the old owl’s tree, going hoo, hoo, hoo. Lumi stretches up on tiptoe and carefully lifts it down from the branch.',
  'The third note is hiding in the grass with the crickets, going chirp, chirp, chirp. Dream finds it by listening with those long, soft ears.',
  'They bring the notes back, and the flowers try their song again. It is lovely, but there is a gap in the middle. One note is still missing.',
  'So they tiptoe out to look for the last note. Listen! Zzz, zzz, zzz. Could that be it? Lumi lifts up a big, soft leaf. But it’s only a very small hedgehog, snoring in his sleep. They put the leaf back over him, like a blanket.',
  '{name} sits down on a mossy stone, and thinks about bedtime at home. There’s the small yellow lamp. There’s the blanket, pulled up to your chin. And there’s a soft, warm sound that somebody makes, without any words, when they tuck you in. Now, what is it?',
  '{name} closes both eyes and listens carefully. Then {name} hums, very softly. Hmmm. “That’s it!” the flowers whisper. The missing note was a hum all along.',
  'Now the flowers sing the whole lullaby from beginning to end. Their petals sway slowly, side to side, and they glow softly, pink and blue and gold.',
  'The owl closes its big round eyes. The crickets stop chirping and snuggle down. Even the brook flows slower and softer, as if it’s nearly asleep.',
  'Lumi and Dream curl up together among the soft petals. {name} lies down in the cool grass, and {name}’s eyes grow heavy and warm.',
  'And from that night on, the flowers’ lullaby floats all the way to {name}’s window at bedtime, with {name}’s own hum right in the middle. Hmmm. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Behind the tall green hedge at the bottom of the lane is a secret place called the Lullaby Garden. Every single night, the flowers there sing a soft, slow song that helps the whole world fall asleep.',
  'But tonight the garden is strangely quiet. “The wind came rushing through and blew our lullaby away,” sigh the flowers. “Now all our notes are lost, and we can’t remember how it goes.”',
  'Little glowing music notes are scattered all over the garden, like fallen stars. So {name}, Lumi the fox and Dream the bunny tiptoe out in their slippers to find them, one by one.',
  'The first note is bobbing along in the brook, going gurgle, gurgle, gurgle. {name} kneels down on the mossy bank and lifts it out gently, cool and shining.',
  'The second note is caught high in the old owl’s tree, going hoo, hoo, hoo, very softly. Lumi stretches up on tiptoe and carefully lifts it down from the highest branch.',
  'The third note is hiding deep in the grass with the crickets, going chirp, chirp, chirp. Dream finds it by listening very carefully with those long, soft, twitchy ears.',
  'They carry the notes back, and the flowers try their song again. It is lovely, but there is a gap right in the middle, like a missing step on a staircase. One note is still lost.',
  'So they tiptoe out once more to look for the very last note. Listen! Zzz, zzz, zzz. Could that be it? Lumi lifts up the corner of a big, soft leaf. But it’s only a very small hedgehog, snoring in his sleep. They put the leaf back over him, like a blanket, and tuck in the edges.',
  '{name} sits down on a mossy stone, and thinks about bedtime at home. There’s the small yellow lamp. There’s the blanket, pulled right up to your chin. And there’s a soft, warm sound that somebody makes, without any words at all, when they tuck you in and think you’re nearly asleep. Now, what is it?',
  '{name} closes both eyes and listens carefully to the gap. Then {name} hums, very softly. Hmmm. “That’s it!” the flowers whisper. The missing note was a gentle hum all along.',
  'Now the flowers sing the whole lullaby, from the very beginning to the very end. Their petals sway slowly, side to side, and they glow softly in the dark, pink and blue and gold.',
  'The owl closes its big round eyes. The crickets stop chirping and snuggle down in the grass. Even the brook begins to flow slower and softer, as if it’s nearly asleep too.',
  'Lumi and Dream curl up together among the fallen petals, warm and soft. {name} lies down in the cool grass to listen, and {name}’s eyes grow heavy and warm and slow.',
  'And from that night on, the flowers’ lullaby floats all the way to {name}’s window at bedtime, with {name}’s very own hum right in the middle of it. Hmmm. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Behind the tall green hedge at the bottom of the lane, where hardly anybody goes, is a secret place called the Lullaby Garden. Every single night, the flowers there sing a soft, slow song that helps the whole wide world fall asleep.',
  'But tonight the garden is strangely, worryingly quiet. “The wind came rushing through this evening and blew our lullaby away,” sigh the flowers, drooping. “Now all our notes are lost, and we can’t remember how the song goes.”',
  'Little glowing music notes are scattered all over the garden and beyond, like fallen stars. So {name}, Lumi the fox and Dream the bunny tiptoe out in their slippers and dressing gowns to find them, one by one.',
  'The first note is bobbing along in the brook, going gurgle, gurgle, gurgle, like a little boat. {name} kneels down on the soft mossy bank and lifts it out gently, cool and shining.',
  'The second note is caught high in the branches of the old owl’s tree, going hoo, hoo, hoo, very softly, so as not to wake anyone. Lumi stretches up on tiptoe and carefully lifts it down from the highest branch.',
  'The third note is hiding deep in the long grass with the crickets, going chirp, chirp, chirp, in time with them. Dream finds it by sitting very still and listening very carefully with those long, soft, twitchy ears.',
  'They carry all the notes back to the garden, and the flowers try their song once more. It is lovely, truly lovely, but there is a gap right in the middle, like a missing step on a staircase. One note is still lost.',
  'So they tiptoe out once more into the moonlight to look for the very last note. Listen! Zzz, zzz, zzz. Could that be it? Lumi lifts up the corner of a big, soft, silvery leaf. But it’s only a very small hedgehog, snoring peacefully in his sleep. They put the leaf back over him, like a blanket, and they tuck in the edges.',
  '{name} sits down on a cool, mossy stone, and thinks about bedtime at home. There’s the small yellow lamp, turned down low. There’s the blanket, pulled right up to your chin. And there’s a soft, warm sound that somebody makes, without any words at all, when they tuck you in and think you’re nearly asleep. Now, what is it?',
  '{name} closes both eyes and listens very carefully to the quiet gap in the song. Then, without even thinking, {name} hums, very softly. Hmmm. “That’s it!” the flowers whisper together. The missing note was a gentle hum all along.',
  'Now the flowers sing the whole lullaby, from the very beginning right to the very end. Their petals sway slowly, side to side, side to side, and they glow softly in the dark, pink and blue and gold, like little lamps.',
  'The old owl closes its big round eyes. The crickets stop chirping and snuggle down deep in the grass. Even the brook begins to flow slower and softer, gurgling more and more quietly, as if it’s nearly asleep too.',
  'Lumi and Dream curl up together among the fallen petals, warm and soft and breathing slowly. {name} lies down in the cool, sweet-smelling grass to listen, and {name}’s eyes grow heavy and warm and slow.',
  'And from that night on, the flowers’ lullaby floats softly all the way down the lane to {name}’s window at bedtime, with {name}’s very own hum right there in the middle of it. Hmmm. Goodnight, garden. Goodnight, {name}.',
];

export default {
  id: 'lullaby-garden',
  title: 'The Lullaby Garden',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'Every night the flowers in the Lullaby Garden sing the world to sleep. But tonight the wind has blown their song away, and glowing notes are scattered everywhere, from the brook to the owl’s tree.',
  lesson:
    'Listening carefully helps us find what’s missing, and everyone’s voice belongs in the song.',
  artStyle:
    'Soft, enchanted bedtime picture-book art in luminous watercolor: a secret moonlit garden behind a tall hedge, tall flowers with gentle faces glowing pink, blue and gold, little glowing music notes scattered like fallen stars, a burbling brook, an old owl in a tree, crickets in long grass, flowers swaying as they sing, friends curled among fallen petals. Deep blue night, soft rose, periwinkle and warm gold. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny with long ears. Dreamy, musical and serene.',
  scenes: [
    'A secret moonlit garden behind a tall hedge, full of tall glowing flowers with gentle faces.',
    'The flowers drooping and quiet; wind swirling a few glowing notes away.',
    'Glowing music notes scattered like fallen stars; the child, Lumi the orange fox and Dream the white bunny setting out.',
    'The child kneeling by a brook, scooping up a glowing note.',
    'Lumi on tiptoe lifting a glowing note down from an old owl’s tree.',
    'Dream with long ears listening in the grass, finding a note among crickets.',
    'The flowers trying to sing, with a visible gap in a ribbon of glowing notes.',
    'A tiny round hedgehog asleep under a leaf, snoring little silver puffs; the child, Lumi and Dream bent over it, hopeful and then smiling.',
    'The child sitting very still on a mossy stone in the moonlight with a soft, faraway look; above, like a dream, a picture of home: a warm lamp, a bed, and a loving hand smoothing the blanket.',
    'The child with eyes closed, humming; a soft glowing note filling the gap.',
    'The flowers singing and swaying, glowing pink, blue and gold.',
    'The owl asleep, crickets snuggled down, the brook flowing slow.',
    'Lumi and Dream curled among petals; the child lying in the grass, eyes heavy.',
    'A ribbon of glowing notes floating down the lane to the child’s window; the child asleep.',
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
      ask: 'What should {name} carry the notes in: a little basket, or a pocket full of moss?',
      options: [
        {
          icon: '🧺',
          label: 'A little basket',
          line: '{name} carries a little basket, lined with soft leaves, ready for the notes.',
        },
        {
          icon: '🌿',
          label: 'A mossy pocket',
          line: '{name} fills a pocket with soft moss, so the notes will have a cozy place to rest.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} listen to the lullaby: lying in the grass, or swaying with the flowers?',
      options: [
        {
          icon: '🌾',
          label: 'Lying in the grass',
          line: '{name} sits quietly in the grass to listen, looking up at the stars.',
        },
        {
          icon: '🌸',
          label: 'Swaying with flowers',
          line: '{name} sways slowly with the flowers, side to side, until it’s time to lie down.',
        },
      ],
    },
  ],
} satisfies StarterStory;
