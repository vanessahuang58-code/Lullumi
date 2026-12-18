import type { PageTexts, StarterStory } from '../types';

// Spare and gentle, with lots of white space: short lines, slow beats, and a
// panda whose quiet minute turns out to be exactly what the busy night needs.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Mochi likes quiet.',
  'Lantern Night! Busy, busy!',
  'Zoom. Hurry. Count.',
  'Mochi sits. {name} sits.',
  'Chew. Chew.',
  'Dew. A moth. A star.',
  'The lanterns are dark.',
  '“FIREFLIES!” Nobody comes.',
  'Pebble sits.',
  'Everyone sits. Shh.',
  'Blink! A firefly!',
  'Glow. Glow. Glow.',
  'Golden light.',
  '“We did nothing!” “Yes.”',
  'A long minute.',
  'Breathe. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mochi the panda likes quiet minutes.',
  'Tonight is Lantern Night. Everyone is busy, busy, busy.',
  'Pebble zooms. Liberty shouts, “Hurry!” Storm counts the lanterns. Twice.',
  '“Hurry, Mochi!” But Mochi sits down. {name} sits down too.',
  'Mochi chews bamboo. Slowly. Pandas eat bamboo almost all day long.',
  'In the quiet, Mochi sees a drop of dew. A moth. The first star.',
  'The lanterns are all hung up. But they are dark.',
  'Only the fireflies can light them. “FIREFLIES!” calls Pebble. Nobody comes.',
  'Pebble flops down next to Mochi. “Can I have a quiet minute too?” “Yes.”',
  'Liberty sits. Storm sits. Nobody counts. Nobody shouts. Shh.',
  'Then, a tiny blink. Lulu the firefly peeks out of the grass.',
  'One by one, the fireflies float into the lanterns. Glow, glow, glow.',
  'The whole meadow lights up, soft and golden.',
  '“We didn’t do anything,” whispers Liberty. “Exactly,” says Mochi.',
  'Mochi’s quiet minute took about an hour. Nobody minded.',
  'Here’s a quiet minute for you. Breathe in. Breathe out. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Mochi the panda. Mochi likes quiet minutes. Just sitting. Just breathing. Just being.',
  'Tonight is Lantern Night in the meadow. Everyone is busy. Busy, busy, busy.',
  'Pebble zooms by with an armful of lanterns. Liberty shouts, “Hurry, everyone!” Storm counts the strings. Then counts them again.',
  '“Hurry up, Mochi!” But Mochi sits down on a soft patch of moss. “One quiet minute,” says Mochi. {name} sits down too.',
  'Mochi chews a piece of bamboo. Slowly. Pandas eat bamboo for up to fourteen hours a day. So Mochi’s quiet minutes can take a while.',
  'In the quiet, Mochi notices things. A drop of dew on a leaf. A moth with soft, dusty wings. The very first star.',
  'Soon the lanterns are all hung up in the trees. But there’s a problem. They are dark. Every single one.',
  'Only the fireflies can light them, and the fireflies are shy. “Where are they?” says Liberty, loudly. “FIREFLIES!” calls Pebble. Nobody comes.',
  'Pebble flops down next to Mochi, all puffed out. “What are you doing?” “A quiet minute,” says Mochi. “Can I have one too?” “Yes.”',
  'Liberty sits down. Storm sits down, and doesn’t count anything. Everyone is very, very quiet.',
  'Then: a blink. A tiny light. Lulu the firefly peeks out of the grass. Then another light. Fireflies only come out when everything is calm.',
  'One by one, the fireflies float up into the lanterns. Glow. Glow. Glow.',
  'The whole meadow lights up, soft and golden, like a sky full of warm stars.',
  '“We did it,” whispers Pebble. “We didn’t do anything,” whispers Liberty. “Exactly,” says Mochi, and keeps chewing.',
  'Mochi’s quiet minute is over now. It took about an hour. Nobody minded at all.',
  'Here is a quiet minute for you, too. Breathe in, slow. Breathe out, slow. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Mochi the panda. Mochi likes quiet minutes. Just sitting. Just breathing. Just being, round and soft, in one place.',
  'Tonight is Lantern Night in the meadow, the prettiest night of the year. And everyone is busy. Busy, busy, busy.',
  'Pebble the otter zooms by with an armful of paper lanterns. Liberty the eagle shouts, “Hurry, everyone!” Storm the wolf pup counts the strings. Then counts them all again.',
  '“Hurry up, Mochi!” they call. But Mochi sits down on a soft patch of moss. “One quiet minute,” says Mochi. {name} sits down too, right beside Mochi.',
  'Mochi chews a piece of bamboo. Slowly. Very slowly. Pandas eat bamboo for up to fourteen hours a day. So Mochi’s quiet minutes can take quite a while.',
  'In the quiet, Mochi notices things. A drop of dew, shining on a leaf. A moth with soft, dusty wings. The very first star, peeking out.',
  'Soon the lanterns are all hung up in the trees, swaying on their strings. But there’s a problem. They are dark. Every single one of them.',
  'Only the fireflies can light them, and the fireflies are very shy. “Where are they?” says Liberty, loudly. “FIREFLIES!” calls Pebble, even louder. Nobody comes.',
  'Pebble flops down next to Mochi, all puffed out and tired. “What are you doing?” he asks. “A quiet minute,” says Mochi. “Can I have one too?” “Yes.”',
  'Liberty sits down. Storm sits down, and for once doesn’t count anything at all. Everyone is very, very quiet. The meadow is quiet too.',
  'Then: a blink. A tiny light. Lulu the firefly peeks out of the long grass. Then another light, and another. Fireflies only come out when everything is calm.',
  'One by one, the fireflies float up, up, up into the lanterns. Glow. Glow. Glow.',
  'The whole meadow lights up, soft and golden, like a sky full of warm, friendly stars that came down to visit.',
  '“We did it,” whispers Pebble. “We didn’t do anything,” whispers Liberty. “Exactly,” says Mochi, and keeps on chewing her bamboo.',
  'Mochi’s quiet minute is over now. It took about an hour. Nobody minded at all. Nobody even noticed.',
  'Here is a quiet minute for you, too. Breathe in, slow, like smelling a flower. Breathe out, slow. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Mochi the panda. Mochi likes quiet minutes. Just sitting. Just breathing. Just being, round and soft and still, in one cozy place.',
  'Tonight is Lantern Night in the meadow, the prettiest night of the whole year. And everyone is busy getting ready. Busy, busy, busy.',
  'Pebble the otter zooms by with an armful of paper lanterns. Liberty the eagle shouts, “Hurry, everyone! Faster!” Storm the wolf pup counts the strings. Then counts them all again, just to be sure.',
  '“Hurry up, Mochi!” they call. But Mochi sits down on a soft patch of moss. “One quiet minute,” says Mochi. {name} sits down too, right beside Mochi, on the moss.',
  'Mochi chews a piece of bamboo. Slowly. Very, very slowly. Pandas eat bamboo for up to fourteen hours a day. So Mochi’s quiet minutes can take quite a while.',
  'In the quiet, Mochi notices things that busy friends miss. A drop of dew, shining on a leaf. A moth with soft, dusty wings. The very first star, peeking out of the dark blue sky.',
  'Soon the lanterns are all hung up in the trees, swaying gently on their strings. But there’s a problem. They are dark. Every single one of them.',
  'Only the fireflies can light them, and the fireflies are very shy. “Where are they?” says Liberty, loudly. “FIREFLIES!” calls Pebble, even louder. Nobody comes. Not one blink.',
  'Pebble flops down next to Mochi, all puffed out and tired from zooming. “What are you doing?” he asks. “A quiet minute,” says Mochi. “Can I have one too?” “Yes,” says Mochi. “There are plenty.”',
  'Liberty sits down. Storm sits down, and for once doesn’t count anything at all. Everyone is very, very quiet. Soon the whole meadow is quiet too.',
  'Then: a blink. A tiny light. Lulu the firefly peeks out of the long grass. Then another light, and another, and another. Fireflies only come out when everything is calm.',
  'One by one, the fireflies float up, up, up into the paper lanterns. Glow. Glow. Glow.',
  'The whole meadow lights up, soft and golden, like a sky full of warm, friendly stars that came down to visit for the night.',
  '“We did it,” whispers Pebble. “But we didn’t do anything,” whispers Liberty. “Exactly,” says Mochi, and keeps on chewing her bamboo, very slowly.',
  'Mochi’s quiet minute is over now. It took about an hour. Nobody minded at all. Nobody even noticed. Quiet minutes are like that.',
  'Here is a quiet minute for you, too. Breathe in, slow, like smelling a flower. Breathe out, slow, like blowing on a dandelion. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is Mochi the panda. Mochi likes quiet minutes. Just sitting. Just breathing. Just being, round and soft and still, in one cozy place, while the world goes by.',
  'Tonight is Lantern Night in the meadow, the prettiest night of the whole year. And everyone is busy getting ready for it. Busy, busy, busy, busy.',
  'Pebble the otter zooms by with an armful of paper lanterns. Liberty the eagle shouts, “Hurry, everyone! Faster!” Storm the wolf pup counts the lantern strings. Then counts them all again, just to be completely sure.',
  '“Hurry up, Mochi!” they call. But Mochi sits down on a soft, cool patch of moss. “One quiet minute,” says Mochi. {name} sits down too, right beside Mochi, on the moss.',
  'Mochi chews a piece of bamboo. Slowly. Very, very slowly. Pandas eat bamboo for up to fourteen hours a day, one bite at a time. So Mochi’s quiet minutes can take quite a while.',
  'In the quiet, Mochi notices things that busy friends miss. A drop of dew, shining on a leaf. A moth with soft, dusty wings. The very first star, peeking shyly out of the dark blue sky.',
  'Soon the lanterns are all hung up in the trees, swaying gently on their strings in the evening breeze. But there’s a problem. They are dark. Every single one of them.',
  'Only the fireflies can light them, and the fireflies are very, very shy. “Where are they?” says Liberty, loudly. “FIREFLIES!” calls Pebble, even louder. Nobody comes. Not one single blink.',
  'Pebble flops down next to Mochi, all puffed out and tired from zooming. “What are you doing?” he asks. “A quiet minute,” says Mochi. “Can I have one too?” “Yes,” says Mochi. “There are plenty to go around.”',
  'Liberty sits down. Storm sits down, and for once doesn’t count anything at all, not even the stars. Everyone is very, very quiet. Soon the whole meadow is quiet too.',
  'Then: a blink. A tiny light. Lulu the firefly peeks out of the long grass. Then another light, and another, and another. Fireflies only come out when everything is calm and still.',
  'One by one, the fireflies float up, up, up into the paper lanterns, as gently as soap bubbles. Glow. Glow. Glow.',
  'The whole meadow lights up, soft and golden, like a sky full of warm, friendly stars that came down to visit for the night and decided to stay a while.',
  '“We did it,” whispers Pebble. “But we didn’t do anything,” whispers Liberty, puzzled. “Exactly,” says Mochi, and keeps on chewing her bamboo, very, very slowly.',
  'Mochi’s quiet minute is over now. It took about an hour. Nobody minded at all. Nobody even noticed the time going by. Quiet minutes are like that.',
  'Here is a quiet minute for you, too. Breathe in, slow, like smelling a flower. Breathe out, slow, like blowing on a dandelion. And once more. Goodnight, {name}.',
];

export default {
  id: 'mochis-quiet-minute',
  title: 'Mochi’s Quiet Minute',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Everyone is rushing to get ready for Lantern Night, but Mochi the panda sits down for a quiet minute with {name}. When the shy fireflies won’t come, it turns out quiet is exactly what the night needs.',
  lesson: 'Slowing down and being quiet can help, even when everyone else is in a hurry.',
  artStyle:
    'Spare, calm night picture-book art in soft watercolour and ink with lots of empty space, in the Lullumi Storybook Galaxy look (Night mode). Mochi is a round black-and-white panda, always sitting, holding a piece of bamboo. Small figures on big quiet pages; text set in short lines with plenty of white space. A twilight meadow with paper lanterns strung in the trees, dark at first and then glowing gold with fireflies inside. Pebble (a brown otter, motion lines), Liberty (a young eagle, mid-shout), Storm (a grey wolf pup counting), Lulu (a tiny firefly with a soft yellow glow).',
  scenes: [
    'Mochi sitting alone on a big, quiet page.',
    'A busy meadow at dusk with friends carrying lanterns.',
    'Pebble zooming, Liberty shouting, Storm counting.',
    'Mochi and the child sitting on moss while the others rush.',
    'Close-up: Mochi slowly chewing bamboo.',
    'A drop of dew, a soft moth, the first star.',
    'Dark paper lanterns hanging in the trees.',
    'Pebble and Liberty calling loudly; no fireflies.',
    'Pebble flopping down next to Mochi.',
    'Everyone sitting quietly in a row on the moss.',
    'One tiny firefly light blinking in the grass.',
    'Fireflies floating up into the lanterns.',
    'The whole meadow glowing gold.',
    'The friends whispering, Mochi still chewing.',
    'The moon high above the glowing meadow.',
    'Mochi with eyes closed, breathing slowly.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'In the quiet, what should {name} listen to: the crickets, or the wind in the trees?',
      options: [
        {
          icon: '🦗',
          label: 'The crickets',
          line: '{name} listens to the crickets. Creak, creak, creak.',
        },
        {
          icon: '🍃',
          label: 'The wind',
          line: '{name} listens to the wind in the trees. Hushhh.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Which lantern should Lulu light first, {name}: the round one, or the star-shaped one?',
      options: [
        {
          icon: '🏮',
          label: 'The round one',
          line: 'Lulu floats into the round lantern first. It glows like a little moon.',
        },
        {
          icon: '⭐',
          label: 'The star one',
          line: 'Lulu floats into the star-shaped lantern first. It twinkles.',
        },
      ],
    },
  ],
} satisfies StarterStory;
